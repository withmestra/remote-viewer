// SPDX-License-Identifier: AGPL-3.0-only
// Keyboard. Legacy mode: named keys by ControlKey, printable ASCII as `chr` (down and up, so hotkeys such as Ctrl+C
// work), anything else (non-ASCII, several code points, AltGr results, IME output) as `seq` typed on key down.
// Held keys are remembered by physical key so a key that changes meaning before release (Shift let go first)
// still gets the release it needs, and releaseAll() frees every key on blur, hide or disconnect.
import { hbb } from './proto.js';

export interface KeyInput {
  /** KeyboardEvent.key */
  key: string;
  down: boolean;
  /** KeyboardEvent.code: identifies the physical key between its down and up. Falls back to `key`. */
  code?: string;
  modifiers?: string[];
  /** AltGr is held: the character is the result of a layout, send it as text. */
  altGraph?: boolean;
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
const IGNORED = new Set(['Dead', 'Process', 'Unidentified', 'Compose', 'AltGraph', 'Hyper', 'Super', 'OS', 'Fn', 'FnLock']);

const mods = (m: string[] | undefined) => (m ?? []).map((x) => NAMED[x]).filter((x): x is number => x !== undefined);
const L = hbb.KeyboardMode.Legacy;

/** Legacy-mode key event for one browser key event, or null if the key has no meaning on the screen. */
export function keyMessage(i: KeyInput): hbb.IMessage | null {
  if (IGNORED.has(i.key)) return null;
  const named = NAMED[i.key];
  if (named !== undefined) return { key_event: { mode: L, down: i.down, press: false, control_key: named, modifiers: mods(i.modifiers) } };
  const cps = [...i.key];
  if (cps.length !== 1) return null;
  const cp = i.key.codePointAt(0)!;
  const hotkey = (i.modifiers ?? []).some((m) => m === 'Control' || m === 'Alt' || m === 'Meta');
  if (cp >= 0x21 && cp <= 0x7e && !i.altGraph) {
    // Host side (legacy_keyboard_mode, process_chr): on Windows and macOS a plain chr is typed as text on key down whatever Shift
    // does, and an event whose modifier list lacks a held Shift releases it first; with Ctrl, Alt or Meta held it is a real key press.
    // Read from the host source, not yet seen on a running screen.
    // Shift is already in the character; keep it as a modifier only when a hotkey needs it (Ctrl+Shift+T).
    const chr = hotkey && /[A-Z]/.test(i.key) ? i.key.toLowerCase().codePointAt(0)! : cp;
    const m = (i.modifiers ?? []).filter((x) => hotkey || x !== 'Shift');
    return { key_event: { mode: L, down: i.down, press: false, chr, modifiers: mods(m) } };
  }
  if (!i.down || cp < 0x20 || cp === 0x7f) return null;
  return { key_event: { mode: L, down: true, press: true, seq: i.key, modifiers: [] } };
}

export type SpecialKey = 'ctrl-alt-del' | 'alt-tab' | 'windows' | 'escape';
/** Keys the browser cannot capture or must not: sent as one event, never as a held key. */
export function specialKeyMessage(k: SpecialKey): hbb.IMessage[] {
  const one = (control_key: number, modifiers: number[] = []): hbb.IMessage => ({ key_event: { mode: L, down: true, press: true, control_key, modifiers } });
  switch (k) {
    // The host runs these on any event for the key, so exactly one event goes out.
    case 'ctrl-alt-del': return [{ key_event: { mode: L, down: true, press: false, control_key: CK.CtrlAltDel, modifiers: [] } }];
    case 'alt-tab': return [one(CK.Tab, [CK.Alt])];
    case 'windows': return [one(CK.Meta)];
    case 'escape': return [one(CK.Escape)];
  }
}

/**
 * Ready-made shortcuts, sent as the key events a real keyboard would make: each modifier goes down, the key is clicked, each modifier comes up.
 * Windows+L is sent as plain keys (Windows, then L): the host refuses only its own dedicated lock key, never these. Ctrl+Alt+Del cannot be typed
 * (Windows takes it from the keyboard driver), so it goes as the host's own Ctrl+Alt+Del key.
 */
export type ShortcutId = 'ctrl-alt-del' | 'task-manager' | 'windows' | 'run' | 'explorer' | 'desktop' | 'settings' | 'alt-tab' | 'alt-f4' | 'lock';
/** Steps of a window switcher that stays open: Alt is held until `alt-tab-done`. */
export type SwitchStep = 'alt-tab-next' | 'alt-tab-prev' | 'alt-tab-done';
export interface Shortcut { id: ShortcutId; label: string; keys: string; /** Can take the screen off air or close what it is showing: marked in the menu with a warning icon and said in words. */ caution?: boolean; risk?: string }
export const SHORTCUTS: readonly Shortcut[] = [
  { id: 'ctrl-alt-del', label: 'Security screen', keys: 'Ctrl+Alt+Del', caution: true, risk: 'can take the screen off air' },
  { id: 'task-manager', label: 'Task Manager', keys: 'Ctrl+Shift+Esc' },
  { id: 'windows', label: 'Start menu', keys: 'Windows' },
  { id: 'run', label: 'Run', keys: 'Win+R' },
  { id: 'explorer', label: 'File Explorer', keys: 'Win+E' },
  { id: 'desktop', label: 'Show desktop', keys: 'Win+D' },
  { id: 'settings', label: 'Settings', keys: 'Win+I' },
  { id: 'alt-tab', label: 'Switch window', keys: 'Alt+Tab' },
  { id: 'alt-f4', label: 'Close window', keys: 'Alt+F4', caution: true, risk: 'can close what the screen is showing' },
  { id: 'lock', label: 'Lock', keys: 'Win+L', caution: true, risk: 'can take the screen off air' },
];
type Press = { key: string; mods: string[]; chr?: boolean };
const SHORTCUT_PRESS: Partial<Record<ShortcutId | SwitchStep, Press>> = {
  'task-manager': { key: 'Escape', mods: ['Control', 'Shift'] }, run: { key: 'r', mods: ['Meta'] }, explorer: { key: 'e', mods: ['Meta'] }, desktop: { key: 'd', mods: ['Meta'] },
  settings: { key: 'i', mods: ['Meta'] }, lock: { key: 'l', mods: ['Meta'] }, 'alt-f4': { key: 'F4', mods: ['Alt'] },
};
const code = (k: string) => `sc:${k}`;
/**
 * The key events for one shortcut, in order. `held` is what stays down afterwards (only the window switcher holds Alt, so Tab can step on).
 * Tracked like typed keys: a release for each is always sent, also when the session ends halfway.
 */
export function shortcutSteps(id: ShortcutId | SwitchStep): { events: KeyInput[]; holds: string[] } {
  const ev: KeyInput[] = []; const down: string[] = [];
  const press = (key: string, down_: boolean, mods: string[]) => ev.push({ key, code: code(key), down: down_, modifiers: [...mods] });
  const withMods = (mods: string[], key: string) => { const on: string[] = []; for (const m of mods) { press(m, true, on); on.push(m); } press(key, true, on); press(key, false, on); for (const m of [...mods].reverse()) { on.pop(); press(m, false, on); } };
  if (id === 'windows') { withMods([], 'Meta'); return { events: ev, holds: down }; }
  if (id === 'alt-tab') { press('Alt', true, []); press('Tab', true, ['Alt']); press('Tab', false, ['Alt']); return { events: ev, holds: ['Alt'] }; }
  if (id === 'alt-tab-next') { press('Tab', true, ['Alt']); press('Tab', false, ['Alt']); return { events: ev, holds: ['Alt'] }; }
  if (id === 'alt-tab-prev') { press('Shift', true, ['Alt']); press('Tab', true, ['Alt', 'Shift']); press('Tab', false, ['Alt', 'Shift']); press('Shift', false, ['Alt']); return { events: ev, holds: ['Alt'] }; }
  if (id === 'alt-tab-done') { press('Alt', false, []); return { events: ev, holds: [] }; }
  const p = SHORTCUT_PRESS[id]; if (p) withMods(p.mods, p.key);
  return { events: ev, holds: down };
}

/** Remembers what each physical key sent on press so its release always matches, and can free all of them. */
export class KeyTracker {
  private held = new Map<string, hbb.IKeyEvent>();
  /** The message to send for this event, or null. */
  event(i: KeyInput): hbb.IMessage | null {
    const id = i.code || i.key;
    if (!i.down) {
      const h = this.held.get(id);
      if (h) { this.held.delete(id); return { key_event: { ...h, down: false } }; }
      // A release for a key we never saw go down is dropped: it could only confuse the screen.
      return null;
    }
    const m = keyMessage(i);
    if (!m?.key_event) return null;
    if (!m.key_event.seq) this.held.set(id, m.key_event);
    return m;
  }
  get heldCount(): number { return this.held.size; }
  /** Releases for every held key, plain keys first and modifiers last. */
  releaseAll(): hbb.IMessage[] {
    const isMod = (k: hbb.IKeyEvent) => k.control_key !== undefined && k.control_key !== null && [CK.Control, CK.Alt, CK.Shift, CK.Meta].includes(k.control_key);
    const all = [...this.held.values()].reverse();
    this.held.clear();
    return [...all.filter((k) => !isMod(k)), ...all.filter(isMod)].map((k) => ({ key_event: { ...k, down: false } }));
  }
}
