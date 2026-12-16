// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest';
import { canvasToRemote, keyMessage, mouseMessage } from '../src/input.js';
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
  it('printable characters type on key down only; modifiers map', () => {
    expect(keyMessage({ key: 'a', down: true, modifiers: ['Control'] })!.key_event).toMatchObject({ seq: 'a', press: true, modifiers: [hbb.ControlKey.Control] });
    expect(keyMessage({ key: 'a', down: false })).toBeNull();
    expect(keyMessage({ key: 'Dead', down: true })).toBeNull();
  });
});
