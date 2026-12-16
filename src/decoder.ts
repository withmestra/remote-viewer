// SPDX-License-Identifier: AGPL-3.0-only
// Video path: host VideoFrame -> WebCodecs VideoDecoder -> canvas.
// Approach from the reference client's decoder.ts (AGPL-3.0-only, see NOTICE), rewritten around
// injected browser pieces so it is unit-testable. Bounded: when the decoder falls behind or errors
// the pipeline drops frames until the next key frame and asks the host for one (refresh_video).
import { hbb } from './proto.js';
import { ViewerError } from './errors.js';
import type { CodecChoice, CodecName, CodecSupport } from './codecs.js';

export const MAX_DECODE_QUEUE = 6;
/** Delta frames dropped while waiting for a key frame this long trigger a refresh request. */
export const KEYFRAME_WAIT_REFRESH_MS = 800;
export const REFRESH_COOLDOWN_MS = 2000;
/** Chunks sent to the decoder with no output for this long mean it is hung: it is rebuilt on the next key frame. */
export const DECODER_HANG_MS = 3000;
/** Larger than any real desktop; a frame header beyond this is hostile or corrupt. */
export const MAX_DIMENSION = 16384;
const MAX_CONSECUTIVE_ERRORS = 5;

export interface FrameLike { displayWidth: number; displayHeight: number; close(): void }
export interface DecoderLike { readonly decodeQueueSize: number; readonly state: string; configure(c: unknown): void; decode(chunk: unknown): void; close(): void }
export interface DecoderDeps {
  createDecoder(init: { output: (f: FrameLike) => void; error: (e: unknown) => void }): DecoderLike;
  createChunk(init: { type: 'key' | 'delta'; timestamp: number; data: Uint8Array }): unknown;
  /** Paint a frame; returns after drawing. The pipeline closes the frame. */
  draw(frame: FrameLike): void;
  /** Schedule a paint (requestAnimationFrame in a browser). */
  schedule(cb: () => void): void;
  now(): number;
}

export interface FrameStat { codec: CodecName; key: boolean; bytes: number; decodeMs: number; width: number; height: number; dropped: number }

export function codecOf(vf: hbb.IVideoFrame): { codec: string; frames: hbb.IEncodedVideoFrame[] } | null {
  const pairs: [string, hbb.IEncodedVideoFrames | null | undefined][] = [['h264', vf.h264s], ['vp9', vf.vp9s], ['av1', vf.av1s], ['h265', vf.h265s], ['vp8', vf.vp8s]];
  for (const [codec, v] of pairs) if (v?.frames?.length) return { codec, frames: v.frames };
  return null;
}

export class VideoPipeline {
  private decoder: DecoderLike | null = null;
  private current: CodecChoice | null = null;
  private waitingForKey = true;
  private waitSince: number | null = null;
  private lastRefresh = -Infinity;
  private seq = 0;
  private arrival = new Map<number, { t: number; key: boolean; bytes: number; codec: CodecName }>();
  private pending: FrameLike | null = null;
  private painting = false;
  private errors = 0;
  private dropped = 0;
  private closed = false;

  constructor(private deps: DecoderDeps, private support: CodecSupport,
    private hooks: { requestRefresh(): void; onFrame(s: FrameStat): void; onFatal(e: ViewerError): void; onPaint?(): void }) {}

  /** Create and configure the decoder for the preferred codec before any frame arrives. */
  prewarm(): void { if (!this.decoder && !this.closed && this.support.supported[0]) this.reset(this.support.supported[0]); }

  /**
   * Timer-driven recovery, called about twice a second by the session. Everything else here reacts to a frame
   * arriving, so when the host goes quiet while we wait for a key frame (a static screen after a freeze) nothing
   * would ever ask again: this is that ask. Also rebuilds a decoder that has taken input but never answers.
   */
  tick(): void {
    if (this.closed) return;
    const now = this.deps.now();
    if (this.waitingForKey) {
      this.waitSince ??= now;
      if (now - this.waitSince >= KEYFRAME_WAIT_REFRESH_MS) this.requestRefresh(now);
    }
    let oldest = Infinity;
    for (const a of this.arrival.values()) if (a.t < oldest) oldest = a.t;
    if (oldest !== Infinity && now - oldest >= DECODER_HANG_MS) this.onDecoderError();
  }

  /** Feed one VideoFrame message. */
  push(vf: hbb.IVideoFrame): void {
    if (this.closed) return;
    const found = codecOf(vf);
    if (!found) return;
    const choice = this.support.supported.find((c) => c.codec === found.codec);
    if (!choice) {
      // We never advertise H.265 or VP8; a host sending them anyway is not something we can show.
      this.closed = true;
      this.hooks.onFatal(new ViewerError('DECODER', `the host sent ${found.codec}, which this viewer did not offer`));
      return;
    }
    for (const f of found.frames) this.pushFrame(choice, f);
  }

  private pushFrame(choice: CodecChoice, f: hbb.IEncodedVideoFrame): void {
    const data = f.data ?? new Uint8Array();
    if (!data.byteLength) return;
    const key = Boolean(f.key);
    const now = this.deps.now();
    if (!this.decoder || this.current?.codec !== choice.codec) {
      if (!key) return this.dropDelta(now); // cannot start a codec on a delta frame
      this.reset(choice);
    }
    if (this.waitingForKey && !key) return this.dropDelta(now);
    if (this.decoder!.decodeQueueSize > MAX_DECODE_QUEUE && !key) {
      this.waitingForKey = true; this.waitSince = now;
      this.requestRefresh(now);
      return this.dropDelta(now);
    }
    if (key) { this.waitingForKey = false; this.waitSince = null; }
    const ts = ++this.seq;
    this.arrival.set(ts, { t: now, key, bytes: data.byteLength, codec: choice.codec });
    try {
      this.decoder!.decode(this.deps.createChunk({ type: key ? 'key' : 'delta', timestamp: ts, data }));
    } catch { this.onDecoderError(); }
  }

  private dropDelta(now: number): void {
    this.dropped++;
    this.waitSince ??= now;
    if (now - this.waitSince >= KEYFRAME_WAIT_REFRESH_MS) this.requestRefresh(now);
  }

  private requestRefresh(now: number): void {
    if (now - this.lastRefresh < REFRESH_COOLDOWN_MS) return;
    this.lastRefresh = now;
    this.hooks.requestRefresh();
  }

  private reset(choice: CodecChoice): void {
    this.closeDecoder();
    this.current = choice;
    this.waitingForKey = true; this.waitSince = null;
    const d = this.deps.createDecoder({ output: (f) => this.onOutput(f), error: () => this.onDecoderError() });
    // H.264 arrives as Annex B: no `description`, so WebCodecs reads start codes.
    d.configure({ codec: choice.codecString, hardwareAcceleration: choice.hardwareAcceleration, optimizeForLatency: true });
    this.decoder = d;
  }

  private onOutput(frame: FrameLike): void {
    if (this.closed) { frame.close(); return; }
    this.errors = 0;
    const ts = (frame as FrameLike & { timestamp?: number }).timestamp ?? 0;
    const a = this.arrival.get(ts);
    this.arrival.delete(ts);
    // Entries older than this timestamp never produced output (decoder skipped them): forget them.
    for (const k of this.arrival.keys()) if (k < ts) this.arrival.delete(k);
    if (a) this.hooks.onFrame({ codec: a.codec, key: a.key, bytes: a.bytes, decodeMs: this.deps.now() - a.t, width: frame.displayWidth, height: frame.displayHeight, dropped: this.dropped });
    this.pending?.close();
    this.pending = frame;
    if (!this.painting) { this.painting = true; this.deps.schedule(() => this.paint()); }
  }

  private paint(): void {
    this.painting = false;
    const f = this.pending; this.pending = null;
    if (!f) return;
    try {
      if (f.displayWidth > 0 && f.displayHeight > 0 && f.displayWidth <= MAX_DIMENSION && f.displayHeight <= MAX_DIMENSION && !this.closed) { this.deps.draw(f); this.hooks.onPaint?.(); }
    } finally { f.close(); }
  }

  private onDecoderError(): void {
    if (this.closed) return;
    if (++this.errors > MAX_CONSECUTIVE_ERRORS) {
      this.close();
      this.hooks.onFatal(new ViewerError('DECODER', 'the video decoder keeps failing'));
      return;
    }
    // Recover: new decoder on the next key frame, ask the host for one.
    const choice = this.current;
    this.closeDecoder();
    this.decoder = null; this.current = null;
    this.waitingForKey = true; this.waitSince = this.deps.now();
    this.arrival.clear();
    if (choice) this.requestRefresh(this.deps.now());
  }

  private closeDecoder(): void {
    try { if (this.decoder && this.decoder.state !== 'closed') this.decoder.close(); } catch { /* already closed */ }
    this.decoder = null;
  }

  close(): void {
    this.closed = true;
    this.closeDecoder();
    this.pending?.close(); this.pending = null;
    this.arrival.clear();
  }
}
