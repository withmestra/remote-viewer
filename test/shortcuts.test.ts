// SPDX-License-Identifier: AGPL-3.0-only
// Ready-made shortcuts: the keys each one sends, that every key pressed is released, and how the window switcher holds and lets go of Alt.
import { describe, expect, it } from 'vitest';
import { hbb } from '../src/proto.js';
import { KeyTracker, SHORTCUTS, shortcutSteps, type ShortcutId, type SwitchStep } from '../src/keys.js';
import { attachCanvasInput } from '../src/attach.js';
import type { Session } from '../src/session.js';

const CK = hbb.ControlKey;
const run = (id: ShortcutId | SwitchStep) => { const t = new KeyTracker(); const out = shortcutSteps(id).events.map((e) => t.event(e)).filter((m) => m !== null); return { out, held: t.heldCount }; };
const tag = (m: hbb.IMessage | null) => `${m!.key_event!.down ? '+' : '-'}${m!.key_event!.control_key ?? String.fromCharCode(m!.key_event!.chr!)}`;

describe('shortcut steps', () => {
  const plain = SHORTCUTS.map((s) => s.id).filter((id) => id !== 'ctrl-alt-del' && id !== 'alt-tab');
  it.each(plain)('%s: every key it presses is released, in reverse order, and nothing stays down', (id) => {
    const { out, held } = run(id); expect(held).toBe(0);
    const downs = out.filter((m) => m!.key_event!.down).map((m) => m!.key_event!.control_key ?? m!.key_event!.chr);
    const ups = out.filter((m) => !m!.key_event!.down).map((m) => m!.key_event!.control_key ?? m!.key_event!.chr);
    expect([...ups].reverse()).toEqual(downs);
  });
  it('the keys of each one, as the host reads them', () => {
    expect(run('task-manager').out.map(tag)).toEqual([`+${CK.Control}`, `+${CK.Shift}`, `+${CK.Escape}`, `-${CK.Escape}`, `-${CK.Shift}`, `-${CK.Control}`]);
    expect(run('windows').out.map(tag)).toEqual([`+${CK.Meta}`, `-${CK.Meta}`]);
    for (const [id, c] of [['run', 'r'], ['explorer', 'e'], ['desktop', 'd'], ['settings', 'i'], ['lock', 'l']] as const) expect(run(id).out.map(tag), id).toEqual([`+${CK.Meta}`, `+${c}`, `-${c}`, `-${CK.Meta}`]);
    expect(run('alt-f4').out.map(tag)).toEqual([`+${CK.Alt}`, `+${CK.F4}`, `-${CK.F4}`, `-${CK.Alt}`]);
  });
  it('the main key carries the modifiers held at that moment', () => {
    const k = run('task-manager').out.find((m) => m!.key_event!.control_key === CK.Escape && m!.key_event!.down)!.key_event!;
    expect(k.modifiers).toEqual([CK.Control, CK.Shift]);
    expect(run('lock').out[1]!.key_event!.modifiers).toEqual([CK.Meta]);
  });
  it('Lock is Windows+L as plain keys, never the host\'s lock-screen key', () => {
    for (const s of SHORTCUTS) for (const m of run(s.id).out) expect(m!.key_event!.control_key).not.toBe(CK.LockScreen);
  });
  it('the window switcher holds Alt (and says so) until it is let go; stepping needs it open', () => {
    expect(shortcutSteps('alt-tab').holds).toEqual(['Alt']); expect(run('alt-tab').held).toBe(1);
    expect(shortcutSteps('alt-tab-next').holds).toEqual(['Alt']); expect(shortcutSteps('alt-tab-done').holds).toEqual([]);
    const t = new KeyTracker(); for (const id of ['alt-tab', 'alt-tab-next', 'alt-tab-prev'] as const) for (const e of shortcutSteps(id).events) t.event(e);
    expect(t.heldCount).toBe(1); // only Alt
    const rel = t.releaseAll(); expect(rel).toHaveLength(1); expect(rel[0]!.key_event).toMatchObject({ control_key: CK.Alt, down: false });
  });
  it('every shortcut is named by what it does, with its keys beside it', () => {
    expect(SHORTCUTS.map((s) => s.id)).toEqual(['ctrl-alt-del', 'task-manager', 'windows', 'run', 'explorer', 'desktop', 'settings', 'alt-tab', 'alt-f4', 'lock']);
    for (const s of SHORTCUTS) { expect(s.label.length).toBeGreaterThan(2); expect(s.keys.length).toBeGreaterThan(2); }
    expect(SHORTCUTS.filter((s) => s.caution).map((s) => s.id)).toEqual(['ctrl-alt-del', 'alt-f4', 'lock']);
    for (const s of SHORTCUTS.filter((x) => x.caution)) expect(s.risk, s.id).toMatch(/can /);
  });
});

function rig(opts: Parameters<typeof attachCanvasInput>[2] = {}, mac = false, switcher = !mac) {
  const handlers = new Map<string, (e: any) => void>(); const keys: any[] = []; const shortcuts: string[] = []; const mouse: any[] = []; const held = switcher ? ['Alt'] : [];
  const docHandlers = new Map<string, (e: any) => void>(); const winHandlers = new Map<string, (e: any) => void>();
  (globalThis as any).document = { visibilityState: 'visible', addEventListener: (t: string, h: any) => docHandlers.set(t, h), removeEventListener: () => {} };
  (globalThis as any).window = { addEventListener: (t: string, h: any) => winHandlers.set(t, h), removeEventListener: () => {} };
  const canvas = { addEventListener: (t: string, h: (e: any) => void) => handlers.set(t, h), removeEventListener: (t: string) => handlers.delete(t), getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }), focus() {}, tabIndex: 0 } as unknown as HTMLCanvasElement;
  let released = 0;
  const session = { capabilities: { input: true, clipboard: false }, remoteSize: () => ({ width: 100, height: 100 }), sendMouse: (m: any) => { mouse.push(m); return true; }, sendKey: (k: any) => { keys.push(k); return true; }, releaseKeys() { released++; },
    sendShortcut: (id: string) => { shortcuts.push(id); if (id === 'alt-tab-done') held.length = 0; return true; }, switcherHeld: () => held } as unknown as Session;
  attachCanvasInput(canvas, session, { macCommand: mac, ...opts });
  const key = (type: 'keydown' | 'keyup', k: any) => { const e = { code: 'KeyX', ctrlKey: false, altKey: false, metaKey: false, shiftKey: false, isComposing: false, getModifierState: () => false, preventDefault() { this.prevented = true; }, prevented: false, ...k }; handlers.get(type)!(e); return e; };
  return { keys, shortcuts, mouse, held, key, handlers, docHandlers, winHandlers, get released() { return released; } };
}

describe('typed keys while the window switcher holds Alt', () => {
  it('Tab carries the held Alt, so the screen does not let go of it', () => {
    const r = rig(); r.key('keydown', { key: 'Tab', code: 'Tab' });
    expect(r.keys[0]).toMatchObject({ key: 'Tab', modifiers: ['Alt'] });
  });
  it('Enter chooses: Alt is let go, Enter itself is not sent, and the page is told', () => {
    let closed = 0; const r = rig({ onSwitcherClosed: () => { closed++; } }); const e = r.key('keydown', { key: 'Enter', code: 'Enter' });
    expect(r.shortcuts).toEqual(['alt-tab-done']); expect(r.keys).toHaveLength(0); expect(e.prevented).toBe(true); expect(closed).toBe(1);
  });
  it('Escape cancels: it is sent (with Alt), then Alt is let go', () => {
    const r = rig(); r.key('keydown', { key: 'Escape', code: 'Escape' });
    expect(r.keys.map((k) => [k.key, k.down, k.modifiers])).toEqual([['Escape', true, ['Alt']], ['Escape', false, ['Alt']]]); expect(r.shortcuts).toEqual(['alt-tab-done']);
  });
  it('a click on the picture chooses the window (Alt is let go) and is not sent at all', () => {
    const r = rig(); r.handlers.get('pointerdown')!({ preventDefault() {}, pointerId: 1, button: 0, clientX: 5, clientY: 5 });
    r.handlers.get('pointerup')!({ preventDefault() {}, pointerId: 1, button: 0, clientX: 5, clientY: 5 });
    expect(r.shortcuts).toEqual(['alt-tab-done']); expect(r.mouse).toEqual([]);
  });
  it('holding Enter to choose sends no Enter to the window chosen, and its key-up is swallowed too', () => {
    const r = rig(); r.key('keydown', { key: 'Enter', code: 'Enter' });
    r.held.length = 0; // Alt is let go: the switcher is closed
    for (let i = 0; i < 3; i++) r.key('keydown', { key: 'Enter', code: 'Enter', repeat: true });
    const up = r.key('keyup', { key: 'Enter', code: 'Enter' });
    expect(r.keys).toHaveLength(0); expect(up.prevented).toBe(true);
    r.key('keydown', { key: 'Enter', code: 'Enter' }); expect(r.keys.map((k) => [k.key, k.down])).toEqual([['Enter', true]]); // the next press is an ordinary Enter
  });
  it('the bar goes whenever Alt is let go: lost focus, a hidden tab, leaving the page', () => {
    for (const [ev, target] of [['blur', 'canvas'], ['visibilitychange', 'document'], ['pagehide', 'window']] as const) {
      let closed = 0; const r = rig({ onSwitcherClosed: () => { closed++; } });
      if (target === 'canvas') r.handlers.get('blur')!({});
      else if (target === 'document') { (globalThis as any).document = { visibilityState: 'hidden', addEventListener: () => {}, removeEventListener: () => {} }; r.docHandlers.get('visibilitychange')?.({}); }
      else r.winHandlers.get('pagehide')?.({});
      expect(closed, ev).toBe(1);
    }
  });
});

describe('Command on a Mac', () => {
  it('is Control by default, so copy and paste stay natural', () => {
    const r = rig({}, true); r.key('keydown', { key: 'c', code: 'KeyC', metaKey: true });
    expect(r.keys[0]).toMatchObject({ key: 'c', modifiers: ['Control'] });
  });
  it('is the Windows key when the person chose that', () => {
    const r = rig({ commandAsWindows: () => true }, true); r.key('keydown', { key: 'Meta', code: 'MetaLeft', metaKey: true });
    expect(r.keys[0]).toMatchObject({ key: 'Meta', code: 'MetaLeft' }); r.key('keydown', { key: 'r', code: 'KeyR', metaKey: true });
    expect(r.keys[1]).toMatchObject({ key: 'r', modifiers: ['Meta'] });
  });
});

describe('S1: a letter let go under Command is released whichever key Command is sent as', () => {
  it('with Command sent as the Windows key, Cmd+R then letting go of Command frees R', () => {
    const r = rig({ commandAsWindows: () => true }, true);
    r.key('keydown', { key: 'Meta', code: 'MetaLeft', metaKey: true }); r.key('keydown', { key: 'r', code: 'KeyR', metaKey: true });
    r.key('keyup', { key: 'Meta', code: 'MetaLeft' }); // a Mac browser sends no key-up for R
    expect(r.keys.filter((k) => !k.down).map((k) => k.code).sort()).toEqual(['KeyR', 'MetaLeft']);
  });
  it('with Command sent as Control (the default) it still does', () => {
    const r = rig({}, true);
    r.key('keydown', { key: 'Meta', code: 'MetaLeft', metaKey: true }); r.key('keydown', { key: 'c', code: 'KeyC', metaKey: true }); r.key('keyup', { key: 'Meta', code: 'MetaLeft' });
    expect(r.keys.filter((k) => !k.down).map((k) => k.code).sort()).toEqual(['ControlLeft', 'KeyC']);
  });
});

describe('releaseAll clears what was swallowed', () => {
  it('a key swallowed to choose the switcher does not stay swallowed after focus is lost', () => {
    const r = rig(); r.key('keydown', { key: 'Enter', code: 'Enter' }); r.handlers.get('blur')!({});
    r.key('keydown', { key: 'Enter', code: 'Enter' }); expect(r.keys.map((k) => k.key)).toEqual(['Enter']);
  });
});

describe('S6: Ctrl held while the clipboard question is open', () => {
  it('losing focus lets go at once, and the waiting paste key is never sent afterwards', async () => {
    let finish!: () => void; const gate = new Promise<void>((x) => { finish = x; });
    const handlers = new Map<string, (e: any) => void>(); const keys: any[] = []; let released = 0;
    (globalThis as any).document = { visibilityState: 'visible', addEventListener() {}, removeEventListener() {} }; (globalThis as any).window = { addEventListener() {}, removeEventListener() {} };
    const canvas = { addEventListener: (t: string, h: any) => handlers.set(t, h), removeEventListener() {}, getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }), focus() {}, tabIndex: 0 } as unknown as HTMLCanvasElement;
    const session = { capabilities: { input: true, clipboard: true }, remoteSize: () => ({ width: 1, height: 1 }), sendMouse: () => true, sendKey: (k: any) => { keys.push(k); return true; }, releaseKeys() { released++; }, syncClipboard: async () => { await gate; return true; } } as unknown as Session;
    attachCanvasInput(canvas, session, { macCommand: false });
    const key = (type: string, k: any) => handlers.get(type)!({ code: 'KeyX', ctrlKey: true, altKey: false, metaKey: false, shiftKey: false, isComposing: false, getModifierState: () => false, preventDefault() {}, ...k });
    key('keydown', { key: 'Control', code: 'ControlLeft' }); key('keydown', { key: 'v', code: 'KeyV' }); // the clipboard question opens
    await new Promise((r) => setTimeout(r, 0)); // the paste task has started and waits for the clipboard, as in a real browser
    handlers.get('blur')!({}); expect(released).toBe(1); // let go now, not when the question is answered
    finish(); await new Promise((r) => setTimeout(r, 20));
    expect(keys.map((k) => k.key)).toEqual(['Control']); // the paste's V was dropped with it
  });
});
