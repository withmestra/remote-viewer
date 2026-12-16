// SPDX-License-Identifier: AGPL-3.0-only
import type { DecoderDeps, DecoderLike, FrameLike } from '../src/decoder.js';

/** A decoder double: outputs a frame per chunk on a microtask, can be stalled or made to fail. */
export class FakeDecoders {
  created: FakeDecoder[] = [];
  chunks: { type: string; timestamp: number; bytes: number }[] = [];
  painted: number[] = [];
  clock = 0;
  stall = false;
  deps(): DecoderDeps {
    return {
      createDecoder: (init) => { const d = new FakeDecoder(init, this); this.created.push(d); return d; },
      createChunk: (i) => { const c = { type: i.type, timestamp: i.timestamp, bytes: i.data.byteLength }; this.chunks.push(c); return c; },
      draw: (f) => this.painted.push(f.displayWidth),
      schedule: (cb) => queueMicrotask(cb),
      now: () => this.clock,
    };
  }
}
export class FakeDecoder implements DecoderLike {
  state = 'unconfigured'; decodeQueueSize = 0; config: unknown; closedFrames = 0; frames: FrameLike[] = [];
  constructor(public init: { output: (f: FrameLike) => void; error: (e: unknown) => void }, private owner: FakeDecoders) {}
  configure(c: unknown) { this.config = c; this.state = 'configured'; }
  decode(chunk: unknown) {
    if (this.owner.stall) { this.decodeQueueSize++; return; }
    const ts = (chunk as { timestamp: number }).timestamp;
    queueMicrotask(() => { if (this.state === 'closed') return; const f = { timestamp: ts, displayWidth: 64, displayHeight: 48, close: () => { this.closedFrames++; } }; this.frames.push(f); this.init.output(f); });
  }
  fail() { this.init.error(new Error('boom')); }
  close() { this.state = 'closed'; }
}
export const flush = () => new Promise<void>((r) => setTimeout(r, 0));
export const frame = (key: boolean, n = 4) => ({ data: new Uint8Array(n).fill(1), key, pts: 0 });
