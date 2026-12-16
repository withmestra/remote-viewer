// SPDX-License-Identifier: AGPL-3.0-only
// Input messages. Mask layout: (button << 3) | type, from RustDesk's input_service.rs.
import { hbb } from './proto.js';

export const MouseType = { move: 0, down: 1, up: 2, wheel: 3 } as const;
export const MouseButton = { left: 0x01, right: 0x02, middle: 0x04 } as const;
export interface MouseInput { type: keyof typeof MouseType; x: number; y: number; button?: keyof typeof MouseButton }
export interface KeyInput { key: string; down: boolean; modifiers?: string[] }

/**
 * Absolute mouse event. (x, y) are pixels of the remote display; the display's origin is added
 * for multi-display hosts. NOTE: on the Windows test host a move to (x, y) reads back as
 * (x-1, y-1) (a constant -1 px offset in the host's absolute mapping, measured by reading the host's real
 * cursor position back through a terminal connection). It is deliberately NOT compensated here: it is not
 * confirmed to be the same on other hosts or DPI scales.
 */
export function mouseMessage(i: MouseInput, origin: { x: number; y: number }): hbb.IMessage {
  const button = i.type === 'down' || i.type === 'up' ? MouseButton[i.button ?? 'left'] : 0;
  const mask = (button << 3) | MouseType[i.type];
  const isWheel = i.type === 'wheel';
  return { mouse_event: { mask, x: Math.round(i.x) + (isWheel ? 0 : origin.x), y: Math.round(i.y) + (isWheel ? 0 : origin.y) } };
}

const CK = hbb.ControlKey;
const NAMED: Record<string, number> = {
  Alt: CK.Alt, Backspace: CK.Backspace, CapsLock: CK.CapsLock, Control: CK.Control, Delete: CK.Delete,
  ArrowDown: CK.DownArrow, End: CK.End, Escape: CK.Escape, Home: CK.Home, ArrowLeft: CK.LeftArrow,
  Meta: CK.Meta, PageDown: CK.PageDown, PageUp: CK.PageUp, Enter: CK.Return, ArrowRight: CK.RightArrow,
  Shift: CK.Shift, ' ': CK.Space, Tab: CK.Tab, ArrowUp: CK.UpArrow, Insert: CK.Insert, Pause: CK.Pause,
  NumLock: CK.NumLock, ScrollLock: CK.Scroll, ContextMenu: CK.Apps, PrintScreen: CK.Snapshot,
  ...Object.fromEntries(Array.from({ length: 12 }, (_, n) => [`F${n + 1}`, (CK as unknown as Record<string, number>)[`F${n + 1}`]!])),
};

/** Legacy-mode key event: named keys by ControlKey, printable characters as typed text on key down. Returns null if unmappable. */
export function keyMessage(i: KeyInput): hbb.IMessage | null {
  const modifiers = (i.modifiers ?? []).map((m) => NAMED[m]).filter((m): m is number => m !== undefined);
  const named = NAMED[i.key];
  if (named !== undefined) return { key_event: { mode: hbb.KeyboardMode.Legacy, down: i.down, press: false, control_key: named, modifiers } };
  const cp = [...i.key];
  if (cp.length === 1 && i.down) return { key_event: { mode: hbb.KeyboardMode.Legacy, down: true, press: true, seq: i.key, modifiers } };
  return null;
}

/** Maps a pointer position over the canvas to remote display pixels. */
export function canvasToRemote(rect: { left: number; top: number; width: number; height: number }, cx: number, cy: number, remote: { width: number; height: number }): { x: number; y: number } | null {
  if (rect.width <= 0 || rect.height <= 0 || remote.width <= 0 || remote.height <= 0) return null;
  const x = Math.floor(((cx - rect.left) / rect.width) * remote.width);
  const y = Math.floor(((cy - rect.top) / rect.height) * remote.height);
  return { x: Math.min(remote.width - 1, Math.max(0, x)), y: Math.min(remote.height - 1, Math.max(0, y)) };
}
