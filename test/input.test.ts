// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest';
import { canvasToRemote, keyMessage, mouseMessage, KeyTracker, specialKeyMessage } from '../src/input.js';
import { hbb } from '../src/proto.js';

describe('mouse', () => {
  it('packs (button << 3) | type and adds the display origin', () => {
    expect(mouseMessage({ type: 'move', x: 10.4, y: 20.6 }, { x: 0, y: 0 }).mouse_event).toMatchObject({ mask: 0, x: 10, y: 21 });
    expect(mouseMessage({ type: 'down', button: 'left', x: 1, y: 2 }, { x: 100, y: -50 }).mouse_event).toMatchObject({ mask: (1 << 3) | 1, x: 101, y: -48 });
    expect(mouseMessage({ type: 'up', button: 'right', x: 0, y: 0 }, { x: 0, y: 0 }).mouse_event?.mask).toBe((2 << 3) | 2);
    expect(mouseMessage({ type: 'down', button: 'middle', x: 0, y: 0 }, { x: 0, y: 0 }).mouse_event?.mask).toBe((4 << 3) | 1);
  });
  it('does not add the origin to wheel ticks', () => {
    expect(mouseMessage({ type: 'wheel', x: 0, y: -1 }, { x: 500, y: 500 }).mouse_event).toMatchObject({ mask: 3, x: 0, y: -1 });
  });
  it('does NOT compensate the host\'s constant -1 px read-back offset', () => {
    expect(mouseMessage({ type: 'move', x: 200, y: 150 }, { x: 0, y: 0 }).mouse_event).toMatchObject({ x: 200, y: 150 });
  });
  it('maps canvas coordinates to remote pixels, clamped', () => {
    const rect = { left: 10, top: 20, width: 512, height: 384 };
    expect(canvasToRemote(rect, 10 + 256, 20 + 192, { width: 1024, height: 768 })).toEqual({ x: 512, y: 384 });
    expect(canvasToRemote(rect, -50, 9999, { width: 1024, height: 768 })).toEqual({ x: 0, y: 767 });
    expect(canvasToRemote({ ...rect, width: 0 }, 0, 0, { width: 10, height: 10 })).toBeNull();
  });
});
describe('keys', () => {
  it('named keys use ControlKey, down and up separately', () => {
    const d = keyMessage({ key: 'Enter', down: true })!.key_event!, u = keyMessage({ key: 'Enter', down: false })!.key_event!;
    expect(d).toMatchObject({ down: true, control_key: hbb.ControlKey.Return }); expect(u.down).toBe(false);
    expect(keyMessage({ key: 'F5', down: true })!.key_event?.control_key).toBe(hbb.ControlKey.F5);
  });
  it('printable ASCII goes as chr, down and up, so hotkeys work; Shift is already in the character', () => {
    expect(keyMessage({ key: 'a', down: true, modifiers: ['Control'] })!.key_event).toMatchObject({ chr: 97, down: true, press: false, modifiers: [hbb.ControlKey.Control] });
    expect(keyMessage({ key: 'a', down: false, modifiers: ['Control'] })!.key_event).toMatchObject({ chr: 97, down: false });
    expect(keyMessage({ key: 'A', down: true, modifiers: ['Shift'] })!.key_event).toMatchObject({ chr: 65, modifiers: [] });
    // a hotkey keeps Shift and uses the base letter
    expect(keyMessage({ key: 'T', down: true, modifiers: ['Control', 'Shift'] })!.key_event).toMatchObject({ chr: 116, modifiers: [hbb.ControlKey.Control, hbb.ControlKey.Shift] });
  });
  it('anything else is typed as text on key down only: non-ASCII, emoji, AltGr results', () => {
    expect(keyMessage({ key: 'é', down: true })!.key_event).toMatchObject({ seq: 'é', press: true });
    expect(keyMessage({ key: '😀', down: true })!.key_event).toMatchObject({ seq: '😀' });
    expect(keyMessage({ key: '@', down: true, altGraph: true, modifiers: [] })!.key_event).toMatchObject({ seq: '@' });
    expect(keyMessage({ key: 'é', down: false })).toBeNull();
  });
  it('keys with no meaning are dropped', () => {
    for (const key of ['Dead', 'Process', 'Unidentified', 'AltGraph', 'MediaPlayPause']) expect(keyMessage({ key, down: true })).toBeNull();
  });
  it('special keys are one event each', () => {
    expect(specialKeyMessage('ctrl-alt-del')).toHaveLength(1);
    expect(specialKeyMessage('ctrl-alt-del')[0]!.key_event).toMatchObject({ control_key: hbb.ControlKey.CtrlAltDel, down: true });
    expect(specialKeyMessage('lock-screen')[0]!.key_event!.control_key).toBe(hbb.ControlKey.LockScreen);
    expect(specialKeyMessage('alt-tab')[0]!.key_event).toMatchObject({ control_key: hbb.ControlKey.Tab, modifiers: [hbb.ControlKey.Alt] });
  });
});
describe('KeyTracker', () => {
  it('releases a key with what it pressed, even when the key changed meaning before the release (Shift let go first)', () => {
    const t = new KeyTracker();
    t.event({ key: 'A', code: 'KeyA', down: true, modifiers: ['Shift'] });
    const up = t.event({ key: 'a', code: 'KeyA', down: false, modifiers: [] })!;
    expect(up.key_event).toMatchObject({ chr: 65, down: false });
    expect(t.heldCount).toBe(0);
  });
  it('drops a release for a key that never went down, and does not track typed text', () => {
    const t = new KeyTracker();
    expect(t.event({ key: 'a', code: 'KeyA', down: false })).toBeNull();
    t.event({ key: 'é', code: 'KeyE', down: true }); expect(t.heldCount).toBe(0);
  });
  it('releaseAll frees every held key, plain keys before modifiers, and clears', () => {
    const t = new KeyTracker();
    t.event({ key: 'Control', code: 'ControlLeft', down: true });
    t.event({ key: 'c', code: 'KeyC', down: true, modifiers: ['Control'] });
    const rel = t.releaseAll();
    expect(rel.map((m) => m.key_event!.control_key ?? m.key_event!.chr)).toEqual([99, hbb.ControlKey.Control]);
    expect(rel.every((m) => m.key_event!.down === false)).toBe(true);
    expect(t.releaseAll()).toEqual([]);
  });
});
