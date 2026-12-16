// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest';
import { MAX_FRAME_BYTES, decodeMessage, decodeRendezvous, encodeMessage, encodeRendezvous } from '../src/framing.js';
import { WsStream } from '../src/stream.js';

describe('message envelope', () => {
  it('round-trips Message and RendezvousMessage', () => {
    const m = decodeMessage(encodeMessage({ mouse_event: { mask: 0, x: -5, y: 300 } }));
    expect(m.mouse_event?.x).toBe(-5); expect(m.mouse_event?.y).toBe(300);
    expect(decodeRendezvous(encodeRendezvous({ punch_hole_request: { id: '1', force_relay: true } })).punch_hole_request?.force_relay).toBe(true);
  });
  it('rejects garbage and oversize payloads with typed errors', () => {
    expect(() => decodeMessage(new Uint8Array([0xff, 0xff, 0xff, 0xff, 0xff]))).toThrow(expect.objectContaining({ code: 'PROTOCOL' }));
    expect(() => decodeMessage(new Uint8Array(MAX_FRAME_BYTES + 1))).toThrow(expect.objectContaining({ code: 'LIMIT' }));
    expect(() => decodeRendezvous(new Uint8Array(MAX_FRAME_BYTES + 1))).toThrow(expect.objectContaining({ code: 'LIMIT' }));
  });
});

class FakeWs {
  binaryType = ''; readyState = 1; bufferedAmount = 0; sent: Uint8Array[] = []; closed = false;
  onopen: ((e?: unknown) => void) | null = null; onmessage: ((e: { data: unknown }) => void) | null = null;
  onerror: (() => void) | null = null; onclose: ((e: { code: number }) => void) | null = null;
  constructor(public url: string) { queueMicrotask(() => this.onopen?.()); }
  send(b: Uint8Array) { this.sent.push(b); }
  close() { this.closed = true; this.readyState = 3; }
}
const open = () => WsStream.open('ws://x', 1000, undefined, FakeWs as never);
const deliver = (s: WsStream, data: unknown) => ((s as unknown as { ws: FakeWs }).ws).onmessage!({ data });

describe('stream bounds', () => {
  it('fails on a frame above the cap and on non-binary frames', async () => {
    const s = await open(); const done = s.next(1000).catch((e) => e);
    deliver(s, new ArrayBuffer(MAX_FRAME_BYTES + 1));
    expect(await done).toMatchObject({ code: 'LIMIT' });
    const s2 = await open(); const d2 = s2.next(1000).catch((e) => e);
    deliver(s2, 'text'); expect(await d2).toMatchObject({ code: 'PROTOCOL' });
  });
  it('bounds the receive queue by frame count', async () => {
    const s = await open();
    for (let i = 0; i < 300; i++) deliver(s, new ArrayBuffer(1));
    await expect(s.next(10)).rejects.toMatchObject({ code: 'LIMIT' });
  });
  it('bounds the send backlog', async () => {
    const s = await open(); const ws = (s as unknown as { ws: FakeWs }).ws;
    ws.bufferedAmount = 5 * 1024 * 1024;
    expect(() => s.send(new Uint8Array(10))).toThrow(expect.objectContaining({ code: 'LIMIT' }));
    expect(ws.closed).toBe(true);
  });
  it('reports congestion above the high-water mark', async () => {
    const s = await open(); ((s as unknown as { ws: FakeWs }).ws).bufferedAmount = 2 * 1024 * 1024;
    expect(s.congested).toBe(true);
  });
  it('times out and cancels while opening', async () => {
    class Never { binaryType = ''; readyState = 0; onopen = null; onerror = null; onclose = null; close() {} constructor(public url: string) {} }
    await expect(WsStream.open('ws://x', 20, undefined, Never as never)).rejects.toMatchObject({ code: 'TIMEOUT' });
    const ac = new AbortController(); ac.abort();
    await expect(WsStream.open('ws://x', 20, ac.signal, Never as never)).rejects.toMatchObject({ code: 'CANCELLED' });
  });
});
