// SPDX-License-Identifier: AGPL-3.0-only
// Message stream over one WebSocket. Pattern from suijiafeng/rustdesk-web-client
// src/lib/directWss/stream.ts (AGPL-3.0-only), see NOTICE; rewritten around push handlers and bounded queues.
//  - hbbs `/ws/id`: one binary frame = one RendezvousMessage
//  - hbbr `/ws/relay`: one binary frame = one Message, NaCl-sealed once a key is set
import { ViewerError } from './errors.js';
import { StreamCipher, type KxTranscript } from './crypto.js';
import { MAX_FRAME_BYTES, MAX_RECEIVE_QUEUE_BYTES, MAX_RECEIVE_QUEUE_FRAMES, MAX_SEND_QUEUE_BYTES } from './framing.js';

export type WebSocketCtor = new (url: string) => WebSocket;

const SEND_HIGH_WATER = 1024 * 1024;

export class WsStream {
  private queue: Uint8Array[] = [];
  private queueBytes = 0;
  private waiter: { resolve: (v: Uint8Array) => void; reject: (e: Error) => void } | null = null;
  private error: ViewerError | null = null;
  private cipher: StreamCipher | null = null;
  private closed = false;
  /** Called with each frame instead of queueing, once set (the video phase). Return false to pause is not supported: the consumer must be fast or drop. */
  onFrame: ((frame: Uint8Array) => void) | null = null;
  onClose: ((e: ViewerError) => void) | null = null;

  private constructor(private readonly ws: WebSocket) {
    ws.binaryType = 'arraybuffer';
    ws.onmessage = (ev) => {
      if (this.closed) return;
      try {
        if (!(ev.data instanceof ArrayBuffer)) throw new ViewerError('PROTOCOL', 'non-binary WebSocket frame');
        if (ev.data.byteLength > MAX_FRAME_BYTES) throw new ViewerError('LIMIT', `frame of ${ev.data.byteLength} bytes exceeds the limit`);
        // The host's one-byte keepalive is not sealed and is not activity: only frames that open count.
        if (this.cipher && ev.data.byteLength <= 1) return;
        let payload: Uint8Array = new Uint8Array(ev.data);
        if (this.cipher) payload = this.cipher.open(payload);
        if (this.onFrame) return this.onFrame(payload);
        if (this.waiter) { const w = this.waiter; this.waiter = null; return w.resolve(payload); }
        if (this.queueBytes + payload.byteLength > MAX_RECEIVE_QUEUE_BYTES || this.queue.length >= MAX_RECEIVE_QUEUE_FRAMES) {
          throw new ViewerError('LIMIT', 'receive queue is full');
        }
        this.queue.push(payload); this.queueBytes += payload.byteLength;
      } catch (e) { this.fail(e); }
    };
    ws.onerror = () => this.fail(new ViewerError('CONNECTION_CLOSED', 'WebSocket error', true));
    ws.onclose = (ev) => this.fail(ev.code === 1008 || ev.code >= 3000
      ? new ViewerError('REFUSED', `refused by the server (code ${ev.code})`)
      : new ViewerError('CONNECTION_CLOSED', 'WebSocket closed', true));
  }

  static open(url: string, timeoutMs: number, signal?: AbortSignal, Ctor: WebSocketCtor = WebSocket): Promise<WsStream> {
    return new Promise((resolve, reject) => {
      if (signal?.aborted) return reject(new ViewerError('CANCELLED', 'cancelled'));
      const ws = new Ctor(url);
      ws.binaryType = 'arraybuffer';
      let done = false;
      const finish = (fn: () => void) => { if (done) return; done = true; clearTimeout(timer); signal?.removeEventListener('abort', onAbort); fn(); };
      const fail = (e: ViewerError) => finish(() => { try { ws.close(); } catch { /* closed */ } reject(e); });
      const onAbort = () => fail(new ViewerError('CANCELLED', 'cancelled'));
      const timer = setTimeout(() => fail(new ViewerError('TIMEOUT', 'WebSocket did not open in time', true)), timeoutMs);
      signal?.addEventListener('abort', onAbort, { once: true });
      ws.onopen = () => finish(() => resolve(new WsStream(ws)));
      ws.onerror = () => fail(new ViewerError('UNREACHABLE', 'WebSocket endpoint is unreachable', true));
      ws.onclose = () => fail(new ViewerError('UNREACHABLE', 'WebSocket closed before it opened', true));
    });
  }

  setKey(key: Uint8Array, isInitiator: boolean, t: KxTranscript): void { this.cipher = StreamCipher.fromNegotiated(key, isInitiator, t); }
  get encrypted(): boolean { return this.cipher !== null; }
  /** Bytes waiting to leave this end; the pipeline reads it as send pressure. */
  get sendBacklog(): number { return this.ws.bufferedAmount ?? 0; }

  fail(e: unknown): void {
    if (this.closed) return;
    this.error = e instanceof ViewerError ? e : new ViewerError('PROTOCOL', 'stream failed');
    this.close();
  }

  close(): void {
    if (this.closed) return;
    this.closed = true;
    this.queue = []; this.queueBytes = 0;
    const err = this.error ?? new ViewerError('CONNECTION_CLOSED', 'closed');
    const w = this.waiter; this.waiter = null; w?.reject(err);
    if (this.ws.readyState === 0 || this.ws.readyState === 1) { try { this.ws.close(); } catch { /* closed */ } }
    this.onClose?.(err);
  }

  /** Next frame; rejects on timeout or close. One reader at a time. */
  next(timeoutMs: number): Promise<Uint8Array> {
    if (this.queue.length) { const m = this.queue.shift()!; this.queueBytes -= m.byteLength; return Promise.resolve(m); }
    if (this.closed) return Promise.reject(this.error ?? new ViewerError('CONNECTION_CLOSED', 'closed', true));
    if (this.waiter) return Promise.reject(new ViewerError('PROTOCOL', 'concurrent readers'));
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => { this.waiter = null; reject(new ViewerError('TIMEOUT', 'timed out waiting for the host', true)); }, timeoutMs);
      this.waiter = { resolve: (v) => { clearTimeout(timer); resolve(v); }, reject: (e) => { clearTimeout(timer); reject(e); } };
    });
  }

  /** Seals (if keyed) and sends. Fails the stream if the socket is stalled or the backlog is beyond the cap. */
  send(payload: Uint8Array): void {
    if (this.closed || this.ws.readyState !== 1) throw this.error ?? new ViewerError('CONNECTION_CLOSED', 'closed', true);
    const wire = this.cipher ? this.cipher.seal(payload) : payload;
    if (this.sendBacklog + wire.byteLength > MAX_SEND_QUEUE_BYTES) {
      const e = new ViewerError('LIMIT', 'send queue is full', true); this.fail(e); throw e;
    }
    this.ws.send(wire as Uint8Array<ArrayBuffer>);
  }

  /** True when the socket has a backlog large enough that input should be coalesced or dropped. */
  get congested(): boolean { return this.sendBacklog > SEND_HIGH_WATER; }
}
