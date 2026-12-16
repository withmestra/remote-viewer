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
  it('a paste waiting on the clipboard prompt sends nothing after the input is detached', async () => {
    const r = rig({ clipboard: true, slowSync: true });
    r.key('keydown', { key: 'v', code: 'KeyV', ctrlKey: true }); r.detach();
    r.finishSync(); await new Promise((x) => setTimeout(x, 0));
    expect(r.log.filter((l) => l.startsWith('key:'))).toEqual([]);
  });
  it('Ctrl+V without the clipboard is just a key', () => {
    const r = rig({ clipboard: false }); r.key('keydown', { key: 'v', ctrlKey: true }); expect(r.log).toEqual(['key:v:true']); expect(r.synced).toBe(0);
  });
  it('blur and detach release held keys', () => {
    const r = rig({ clipboard: false }); r.handlers.get('blur')!({}); expect(r.released).toBe(1);
    r.detach(); expect(r.released).toBe(2); expect(r.handlers.size).toBe(0);
  });
});

describe('attachCanvasInput pointer', () => {
  function prig() {
    const handlers = new Map<string, (e: any) => void>(); const mouse: any[] = []; const keys: KeyInput[] = []; let focused = 0, captured = 0;
    const canvas = { addEventListener: (t: string, h: (e: any) => void) => handlers.set(t, h), removeEventListener: (t: string) => handlers.delete(t), getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }), tabIndex: -1,
      focus: () => { focused++; }, setPointerCapture: () => { captured++; } } as unknown as HTMLCanvasElement;
    const session = { capabilities: { input: true, clipboard: false }, remoteSize: () => ({ width: 100, height: 100 }), sendMouse: (m: any) => { mouse.push(m); return true; },
      sendKey: (k: KeyInput) => { keys.push(k); return true; }, releaseKeys: () => {}, syncClipboard: async () => true } as unknown as Session;
    const detach = attachCanvasInput(canvas, session, { macCommand: false });
    const ev = (type: string, e: any) => handlers.get(type)!({ preventDefault() {}, pointerId: 1, button: 0, clientX: 10, clientY: 10, ...e });
    return { mouse, keys, ev, detach, handlers, get focused() { return focused; }, get captured() { return captured; } };
  }
  it('a press focuses the picture and captures the pointer', () => {
    const r = prig(); r.ev('pointerdown', {}); expect(r.focused).toBe(1); expect(r.captured).toBe(1);
  });
  it('a release outside the picture (captured) still sends the button up, at the last position when outside', () => {
    const r = prig(); r.ev('pointerdown', { clientX: 50, clientY: 50 }); r.ev('pointerup', { clientX: 500, clientY: 500 });
    expect(r.mouse.map((m) => m.type)).toEqual(['down', 'up']);
  });
  it('pointercancel, lost capture, blur and detach release every held button once', () => {
    for (const how of ['pointercancel', 'lostpointercapture', 'blur', 'detach']) {
      const r = prig(); r.ev('pointerdown', { button: 0 }); r.ev('pointerdown', { button: 2 });
      if (how === 'detach') r.detach(); else r.ev(how, {});
      expect(r.mouse.filter((m) => m.type === 'up').map((m) => m.button).sort(), how).toEqual(['left', 'right']);
      if (how !== 'detach') { r.ev('lostpointercapture', {}); expect(r.mouse.filter((m) => m.type === 'up'), how).toHaveLength(2); }
    }
  });
  it('a button already released is not released again', () => {
    const r = prig(); r.ev('pointerdown', {}); r.ev('pointerup', {}); r.ev('lostpointercapture', {}); expect(r.mouse.filter((m) => m.type === 'up')).toHaveLength(1);
  });
});

describe('attachCanvasInput on a Mac', () => {
  function mrig() {
    const handlers = new Map<string, (e: any) => void>(); const keys: KeyInput[] = [];
    const canvas = { addEventListener: (t: string, h: (e: any) => void) => handlers.set(t, h), removeEventListener: () => {}, getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }), tabIndex: -1 } as unknown as HTMLCanvasElement;
    const session = { capabilities: { input: true, clipboard: false }, remoteSize: () => ({ width: 1, height: 1 }), sendMouse: () => true, sendKey: (k: KeyInput) => { keys.push(k); return true; }, releaseKeys() {}, syncClipboard: async () => true } as unknown as Session;
    attachCanvasInput(canvas, session, { macCommand: true });
    const key = (type: string, k: any) => handlers.get(type)!({ code: 'KeyX', ctrlKey: false, altKey: false, metaKey: false, shiftKey: false, isComposing: false, getModifierState: () => false, preventDefault() {}, ...k });
    return { keys, key };
  }
  it('Command is sent as Control, and a letter held under it is released with it', () => {
    const r = mrig();
    r.key('keydown', { key: 'Meta', code: 'MetaLeft', metaKey: true });
    r.key('keydown', { key: 'c', code: 'KeyC', metaKey: true });
    r.key('keyup', { key: 'Meta', code: 'MetaLeft', metaKey: false });
    expect(r.keys[0]).toMatchObject({ key: 'Control', code: 'ControlLeft', down: true });
    expect(r.keys[1]).toMatchObject({ key: 'c', down: true, modifiers: ['Control'] });
    expect(r.keys.filter((k) => k.down === false).map((k) => k.code).sort()).toEqual(['ControlLeft', 'KeyC']);
  });
});
