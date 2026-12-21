// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest';
import { describe as view, initial, type Failure, type Model } from '../../page/src/state.js';

const W = { product: 'Product', operator: 'the service' };
const live = (x: Partial<Model> = {}): Model => ({ ...initial(), phase: 'live', mode: 'control', elapsed: 252, limit: 3600, left: 3348, ...x });

describe('page states', () => {
  it('connecting: four steps, the finished ones with their milliseconds', () => {
    const v = view({ ...initial(), steps: { link: 4, found: 212 } }, W);
    expect(v.state).toBe('connecting'); expect(v.bar).toBe('connecting'); expect(v.picture).toBe('none');
    expect(v.card!.steps!.map((s) => s.state)).toEqual(['done', 'done', 'now', 'todo']);
    expect(v.card!.steps![1]!.ms).toBe(212);
  });
  it('waiting for Allow shows the countdown', () => {
    const v = view({ ...initial(), approval: 48 }, W);
    expect(v.state).toBe('approval'); expect(v.card!.text).toContain('0:48'); expect(v.card!.text).toContain('view');
  });
  it('control: frame, switch, keys; clipboard only when the ticket allows it', () => {
    const v = view(live(), W);
    expect(v).toMatchObject({ state: 'control', mode: 'switch', modePressed: 'control', keys: true, clipboard: false, controlFrame: true, capturing: true, timer: '04:12 of 60:00' });
    expect(view(live({ clipboard: true }), W).clipboard).toBe(true);
  });
  it('first moment in control carries the hint, including how to leave the picture by keyboard', () => {
    const v = view(live({ hint: true }), W);
    expect(v.state).toBe('control-hint'); expect(v.toast!.text).toContain('Escape twice');
  });
  it('view: no keys, no clipboard, no frame, even if clipboard was granted', () => {
    const v = view(live({ mode: 'view', clipboard: true }), W);
    expect(v).toMatchObject({ state: 'view', mode: 'viewing', keys: false, clipboard: false, controlFrame: false, capturing: false });
  });
  it('letting go of control in the page behaves as view and the switch stays', () => {
    const v = view(live({ letGo: true, clipboard: true }), W);
    expect(v).toMatchObject({ state: 'view', mode: 'switch', modePressed: 'view', keys: false, clipboard: false, controlFrame: false });
  });
  it('control asked for but not granted: view only, no switch', () => {
    const v = view(live({ mode: 'view', viewOnly: true }), W);
    expect(v).toMatchObject({ state: 'viewonly', mode: 'viewing', keys: false });
  });
  it('stalled: slow link and a toast, special keys off', () => {
    const v = view(live({ stalled: true }), W);
    expect(v).toMatchObject({ state: 'slow', quality: 'slow', keys: false }); expect(v.toast!.tone).toBe('warn');
  });
  it('reconnecting: dim picture, no input, one card with the attempt', () => {
    const v = view(live({ reconnecting: { attempt: 2, of: 5, left: 24 } }), W);
    expect(v).toMatchObject({ state: 'reconnecting', picture: 'dim', keys: false, controlFrame: false, quality: 'none' });
    expect(v.card!.text).toContain('attempt 2 of 5'); expect(v.card!.text).toContain('0:24');
  });
  it('idle warning, then limit warning, in that precedence', () => {
    const i = view(live({ idleLeft: 52, idleSeconds: 600 }), W).toast!; expect(i).toMatchObject({ id: 'idle', action: 'stay', role: 'alert' }); expect(i.text).toContain('No activity for 9 minutes. This ends in 0:52.');
    const l = view(live({ left: 118 }), W); expect(l.state).toBe('limit'); expect(l.toast!.strong).toBe('2 minutes left.'); expect(l.toast!.text).toContain('Sessions end at 60 minutes.');
    expect(view(live({ left: 40 }), W).toast!.strong).toBe('1 minute left.');
  });
  it('dialogs', () => {
    expect(view(live({ endConfirm: true }), W).card).toMatchObject({ id: 'end-confirm', role: 'dialog', actions: ['keep', 'end'] });
    expect(view(live({ licences: true }), W).card).toMatchObject({ id: 'licences', role: 'dialog', actions: ['close'] });
  });
  it('full screen shows the pill', () => expect(view(live({ fullscreen: true }), W)).toMatchObject({ state: 'fullscreen', fullscreenPill: true }));
  it.each([
    ['you', 'Session ended'], ['screen', 'Ended at the screen or by the service'], ['idle', 'Ended after 10 minutes without activity'], ['limit', 'Ended at the 60 minute limit'],
  ] as const)('ended %s', (ending, title) => {
    const v = view({ ...initial(), phase: 'ended', ending, idleSeconds: 600, limitSeconds: 3600, summary: 'View · 1 s' }, W);
    expect(v.card).toMatchObject({ kind: 'ended', title, role: 'status' }); expect(v.bar).toBe('none'); expect(v.state).toBe(`ended-${ending}`);
  });
  const failures: Failure[] = ['declined', 'noanswer', 'unreachable', 'busy', 'identity', 'used', 'refused', 'untrusted', 'unsigned', 'nopicture', 'expired', 'nolink', 'badlink', 'relay', 'browser', 'lost', 'config', 'generic'];
  it.each(failures)('failure %s is one alert card with a way out', (f) => {
    const v = view({ ...initial(), phase: 'failed', failure: f }, W);
    expect(v.card).toMatchObject({ kind: 'error', role: 'alert' }); expect(v.card!.title).not.toBe(''); expect(v.card!.actions).toContain('back');
  });
  it('a reload gets a plain explanation that a new session must be started from the screen\'s page', () => {
    const v = view({ ...initial(), phase: 'failed', failure: 'used' }, W);
    expect(v.card!.text).toMatch(/one session, once/); expect(v.card!.text).toMatch(/Start a new session from the screen's page/);
  });
  it('an identity stop says nothing was sent and offers support', () => {
    const c = view({ ...initial(), phase: 'failed', failure: 'identity' }, W).card!;
    expect(c.text).toContain('nothing was sent'); expect(c.actions).toEqual(['support', 'back']);
  });
  it('wording: no end to end, no model names, no vendor names anywhere in the copy', () => {
    const all: string[] = [];
    for (const f of failures) { const c = view({ ...initial(), phase: 'failed', failure: f }, W).card!; all.push(c.title, c.text ?? ''); }
    for (const e of ['you', 'screen', 'idle', 'limit'] as const) { const c = view({ ...initial(), phase: 'ended', ending: e }, W).card!; all.push(c.title, c.text ?? ''); }
    const t = view(live({ hint: true }), W).toast!; all.push(t.strong, t.text);
    expect(all.join(' ')).not.toMatch(/end[- ]to[- ]end|claude|gpt|gemini|rustdesk|anthropic|openai/i);
  });
});

describe('source and licences in every state', () => {
  const states: Model[] = [
    { ...initial() },
    { ...initial(), phase: 'failed', failure: 'badlink' },
    { ...initial(), phase: 'failed', failure: 'config' },
    { ...initial(), phase: 'ended', ending: 'you' },
    { ...initial(), phase: 'connecting', approval: 30, approvalTotal: 60 },
  ];
  it('the dialog draws over each of them', () => {
    for (const st of states) expect(view({ ...st, licences: true }, W).card, st.phase).toMatchObject({ id: 'licences', role: 'dialog', actions: ['close'] });
  });
  it('closing it returns to the state underneath', () => {
    for (const st of states) expect(view({ ...st, licences: false }, W).card?.id).not.toBe('licences');
  });
});

describe('refusal wording', () => {
  it("a refused session does not claim someone pressed Don't allow", () => {
    const t = (f: Failure) => { const c = view({ ...initial(), phase: 'failed', failure: f }, W).card!; return `${c.title} ${c.text}`; };
    expect(t('refused')).toMatch(/refused the session/); expect(t('declined')).not.toMatch(/Don't allow/);
    expect(t('refused')).not.toMatch(/^This link has been used/);
  });
  const refusal = (word?: string) => view({ ...initial(), phase: 'failed', failure: 'refused', refusal: word }, W).card!;
  it.each(['used', 'expired', 'clock', 'screen', 'invalid', 'hold', 'busy', 'nouser', 'noplayer', 'nonotice', 'ended'])('refusal word %s has its own plain title and no code', (w) => {
    const c = refusal(w);
    expect(c.title).not.toMatch(/refused the session/); expect(c.text).toMatch(/\S/); expect(c.code).toBeUndefined(); expect(c.actions).toContain('back');
    expect(`${c.title} ${c.text}`).not.toMatch(/R-\d|nouser|noplayer|nonotice/);
  });
  it('nobody signed in says so and says what to do', () => {
    const c = refusal('nouser'); expect(c.title).toBe("Nobody is signed in at the screen's PC"); expect(c.text).toMatch(/Sign in at the PC/);
  });
  it('a used link does not blame the screen being on hold, and a held screen does not blame the link', () => {
    expect(refusal('used').text).not.toMatch(/hold/); expect(refusal('hold').text).not.toMatch(/link/);
  });
  it.each([undefined, 'whatever'])('no word or an unknown word (%s) keeps the catch-all, says the cause is unknown, lists nobody signed in, and keeps a support code', (w) => {
    const c = refusal(w);
    expect(c.title).toBe('The screen refused the session'); expect(c.text).toMatch(/didn't say why/); expect(c.text).toMatch(/nobody is signed in/);
    expect(c.text).toMatch(/already used/); expect(c.text).toMatch(/on hold/); expect(c.code).toBe(w ? 'Code R-203 · whatever' : 'Code R-203');
  });
  it('shows the reason the screen gave when it closed the session', () => {
    expect(view({ ...initial(), phase: 'ended', ending: 'screen', reason: 'Closed by operator' }, W).card?.text).toContain('Closed by operator');
  });
});

describe('endings and the signed link', () => {
  it('a host timeout does not read as someone ending the session', () => {
    const c = view({ ...initial(), phase: 'ended', ending: 'timeout' }, W).card!; expect(`${c.title} ${c.text}`).toMatch(/lost contact/); expect(`${c.title} ${c.text}`).not.toMatch(/pressed End|ended it/);
  });
  it('an ending at the screen no longer claims someone pressed End', () => {
    const c = view({ ...initial(), phase: 'ended', ending: 'screen' }, W).card!; expect(c.text).not.toMatch(/pressed End now/);
  });
  it('an untrusted or unsigned link shows no name bar', () => {
    for (const f of ['untrusted', 'unsigned'] as const) expect(view({ ...initial(), phase: 'failed', failure: f, name: 'Spoofed' }, W).bar).toBe('none');
  });
});
