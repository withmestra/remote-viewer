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
    expect(SHORTCUTS.filter((s) => s.caution).map((s) => s.id)).toEqual(['ctrl-alt-del', 'lock']);
  });
});

function rig(opts: Parameters<typeof attachCanvasInput>[2] = {}, mac = false, switcher = !mac) {
  const handlers = new Map<string, (e: any) => void>(); const keys: any[] = []; const shortcuts: string[] = []; let held = switcher ? ['Alt'] : [];
  const canvas = { addEventListener: (t: string, h: (e: any) => void) => handlers.set(t, h), removeEventListener: (t: string) => handlers.delete(t), getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }), focus() {}, tabIndex: 0 } as unknown as HTMLCanvasElement;
  const session = { capabilities: { input: true, clipboard: false }, remoteSize: () => ({ width: 100, height: 100 }), sendMouse: () => true, sendKey: (k: any) => { keys.push(k); return true; }, releaseKeys() {},
    sendShortcut: (id: string) => { shortcuts.push(id); if (id === 'alt-tab-done') held = []; return true; }, switcherHeld: () => held } as unknown as Session;
  attachCanvasInput(canvas, session, { macCommand: mac, ...opts });
  const key = (type: 'keydown' | 'keyup', k: any) => { const e = { code: 'KeyX', ctrlKey: false, altKey: false, metaKey: false, shiftKey: false, isComposing: false, getModifierState: () => false, preventDefault() { this.prevented = true; }, prevented: false, ...k }; handlers.get(type)!(e); return e; };
  return { keys, shortcuts, key, handlers, close: () => { held = []; } };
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
  it('a click on the picture lets go of Alt first', () => {
    const r = rig(); r.handlers.get('pointerdown')!({ preventDefault() {}, pointerId: 1, button: 0, clientX: 5, clientY: 5 });
    expect(r.shortcuts).toEqual(['alt-tab-done']);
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
