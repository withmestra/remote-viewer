// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest';
import { attachCanvasInput } from '../src/attach.js';
import type { Session } from '../src/session.js';
import type { KeyInput } from '../src/keys.js';

function rig(caps: { clipboard: boolean; slowSync?: boolean }) {
  let finish!: () => void; const gate = new Promise<void>((r) => { finish = r; });
  const handlers = new Map<string, (e: any) => void>(); const keys: KeyInput[] = []; const log: string[] = []; let released = 0, synced = 0;
  const canvas = { addEventListener: (t: string, h: (e: any) => void) => handlers.set(t, h), removeEventListener: (t: string) => handlers.delete(t), getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }), tabIndex: -1 } as unknown as HTMLCanvasElement;
  const session = { capabilities: { input: true, clipboard: caps.clipboard }, remoteSize: () => ({ width: 100, height: 100 }), sendMouse: () => true,
    sendKey: (k: KeyInput) => { keys.push(k); log.push(`key:${k.key}:${k.down}`); return true; }, releaseKeys: () => { released++; log.push('release'); },
    syncClipboard: async () => { synced++; log.push('sync'); if (caps.slowSync) await gate; return true; } } as unknown as Session;
  const detach = attachCanvasInput(canvas, session);
  const key = (type: 'keydown' | 'keyup', k: Partial<KeyboardEvent> & { key: string }) => { const e = { code: 'KeyX', ctrlKey: false, altKey: false, metaKey: false, shiftKey: false, isComposing: false, getModifierState: () => false, preventDefault() { (e as any).prevented = true; }, ...k }; handlers.get(type)!(e); return e as any; };
  return { finishSync: () => finish(), handlers, keys, log, key, detach, get released() { return released; }, get synced() { return synced; } };
}

describe('attachCanvasInput keys', () => {
  it('passes the physical key code and the modifiers, and swallows the event the screen took', () => {
    const r = rig({ clipboard: false });
    const e = r.key('keydown', { key: 'c', code: 'KeyC', ctrlKey: true });
    expect(r.keys[0]).toMatchObject({ key: 'c', code: 'KeyC', down: true, modifiers: ['Control'], altGraph: false }); expect(e.prevented).toBe(true);
  });
  it('AltGr: the character is sent as the layout produced it, without Control and Alt', () => {
    const r = rig({ clipboard: false });
    r.key('keydown', { key: '@', ctrlKey: true, altKey: true, getModifierState: (m: string) => m === 'AltGraph' } as any);
    expect(r.keys[0]).toMatchObject({ key: '@', altGraph: true, modifiers: [] });
  });
  it('IME composition events are left to the composed text', () => {
    const r = rig({ clipboard: false }); r.key('keydown', { key: 'a', isComposing: true }); expect(r.keys).toHaveLength(0);
  });
  it('Ctrl+V with the clipboard on: the local text goes first, then the key', async () => {
    const r = rig({ clipboard: true }); const e = r.key('keydown', { key: 'v', ctrlKey: true });
    expect(e.prevented).toBe(true); await new Promise((x) => setTimeout(x, 0));
    expect(r.log).toEqual(['sync', 'key:v:true']);
  });
  it('a key released before the clipboard hand-off finishes still goes after the paste key, so V is not left held', async () => {
    const r = rig({ clipboard: true, slowSync: true });
    r.key('keydown', { key: 'v', code: 'KeyV', ctrlKey: true });
    const up = r.key('keyup', { key: 'v', code: 'KeyV', ctrlKey: true });
    expect(up.prevented).toBe(true); expect(r.log).toEqual([]);
    r.finishSync(); await new Promise((x) => setTimeout(x, 0));
    expect(r.log).toEqual(['sync', 'key:v:true', 'key:v:false']);
  });
  it('Ctrl+V without the clipboard is just a key', () => {
    const r = rig({ clipboard: false }); r.key('keydown', { key: 'v', ctrlKey: true }); expect(r.log).toEqual(['key:v:true']); expect(r.synced).toBe(0);
  });
  it('blur and detach release held keys', () => {
    const r = rig({ clipboard: false }); r.handlers.get('blur')!({}); expect(r.released).toBe(1);
    r.detach(); expect(r.released).toBe(2); expect(r.handlers.size).toBe(0);
  });
});
