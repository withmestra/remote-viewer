// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it, vi } from 'vitest';
import { DECODER_HANG_MS, MAX_DECODE_QUEUE, REFRESH_COOLDOWN_MS, KEYFRAME_WAIT_REFRESH_MS, VideoPipeline, type FrameStat } from '../src/decoder.js';
import type { CodecSupport } from '../src/codecs.js';
import type { ViewerError } from '../src/errors.js';
import { FakeDecoders, flush, frame } from './helpers.js';

const support: CodecSupport = { supported: [
  { codec: 'h264', codecString: 'avc1.640033', hardwareAcceleration: 'prefer-hardware' },
  { codec: 'vp9', codecString: 'vp09.00.41.08', hardwareAcceleration: 'no-preference' }] };

function setup() {
  const d = new FakeDecoders();
  const refresh = vi.fn(); const stats: FrameStat[] = []; const fatal: ViewerError[] = [];
  const p = new VideoPipeline(d.deps(), support, { requestRefresh: refresh, onFrame: (s) => stats.push(s), onFatal: (e) => fatal.push(e) });
  return { d, p, refresh, stats, fatal };
}

describe('video pipeline', () => {
  it('decodes a key frame, paints it, reports decode time and size', async () => {
    const { d, p, stats } = setup();
    d.clock = 100; p.push({ h264s: { frames: [frame(true, 10)] } });
    d.clock = 107; await flush();
    expect(d.created[0]!.config).toMatchObject({ codec: 'avc1.640033', optimizeForLatency: true, hardwareAcceleration: 'prefer-hardware' });
    expect((d.created[0]!.config as { description?: unknown }).description).toBeUndefined(); // Annex B
    expect(stats[0]).toMatchObject({ codec: 'h264', key: true, bytes: 10, decodeMs: 7, width: 64, height: 48 });
    expect(d.painted).toEqual([64]);
  });
  it('drops delta frames until the first key frame and asks for one only after the wait', () => {
    const { d, p, refresh } = setup();
    d.clock = 0; p.push({ h264s: { frames: [frame(false)] } });
    expect(d.chunks).toHaveLength(0); expect(refresh).not.toHaveBeenCalled();
    d.clock = KEYFRAME_WAIT_REFRESH_MS + 1; p.push({ h264s: { frames: [frame(false)] } });
    expect(refresh).toHaveBeenCalledTimes(1);
    d.clock += 10; p.push({ h264s: { frames: [frame(false)] } });
    expect(refresh).toHaveBeenCalledTimes(1); // cooldown
    d.clock += REFRESH_COOLDOWN_MS; p.push({ h264s: { frames: [frame(false)] } });
    expect(refresh).toHaveBeenCalledTimes(2);
  });
  it('on a stalled decoder drops deltas to the next key frame and requests a refresh', async () => {
    const { d, p, refresh, stats } = setup();
    p.push({ h264s: { frames: [frame(true)] } }); await flush();
    d.stall = true;
    for (let i = 0; i < MAX_DECODE_QUEUE + 3; i++) p.push({ h264s: { frames: [frame(false)] } });
    const queued = d.chunks.length;
    expect(queued).toBeLessThanOrEqual(1 + MAX_DECODE_QUEUE + 1);
    expect(refresh).toHaveBeenCalledTimes(1);
    p.push({ h264s: { frames: [frame(false)] } });
    expect(d.chunks.length).toBe(queued); // still dropping
    d.stall = false; d.created[0]!.decodeQueueSize = 0;
    p.push({ h264s: { frames: [frame(true)] } }); p.push({ h264s: { frames: [frame(false)] } }); await flush();
    expect(d.chunks.length).toBe(queued + 2); // key accepted, deltas flow again
    expect(stats.at(-1)!.dropped).toBeGreaterThan(0);
  });
  it('recovers from a decoder error with a new decoder on the next key frame', async () => {
    const { d, p, refresh } = setup();
    p.push({ h264s: { frames: [frame(true)] } }); await flush();
    d.created[0]!.fail();
    expect(d.created[0]!.state).toBe('closed'); expect(refresh).toHaveBeenCalledTimes(1);
    p.push({ h264s: { frames: [frame(false)] } }); expect(d.created).toHaveLength(1);
    p.push({ h264s: { frames: [frame(true)] } }); await flush();
    expect(d.created).toHaveLength(2);
    expect(d.painted.length).toBe(2);
  });
  it('gives up with DECODER after repeated failures', async () => {
    const { d, p, fatal } = setup();
    for (let i = 0; i < 7 && !fatal.length; i++) { p.push({ h264s: { frames: [frame(true)] } }); d.created.at(-1)!.fail(); }
    expect(fatal[0]).toMatchObject({ code: 'DECODER' });
  });
  it('reconfigures when the host changes codec mid-stream', async () => {
    const { d, p } = setup();
    p.push({ h264s: { frames: [frame(true)] } }); await flush();
    p.push({ vp9s: { frames: [frame(false)] } }); expect(d.created).toHaveLength(1); // cannot start VP9 on a delta
    p.push({ vp9s: { frames: [frame(true)] } }); await flush();
    expect(d.created).toHaveLength(2); expect(d.created[0]!.state).toBe('closed');
    expect(d.created[1]!.config).toMatchObject({ codec: 'vp09.00.41.08' });
  });
  it('treats a codec we did not offer (H.265) as fatal, never decodes it', () => {
    const { d, p, fatal } = setup();
    p.push({ h265s: { frames: [frame(true)] } });
    expect(fatal[0]).toMatchObject({ code: 'DECODER' }); expect(d.created).toHaveLength(0);
  });
  it('paints only the latest of frames decoded in one tick and closes the rest', async () => {
    const { d, p } = setup();
    p.push({ h264s: { frames: [frame(true), frame(false), frame(false)] } }); await flush();
    expect(d.painted).toHaveLength(1);
    expect(d.created[0]!.closedFrames).toBe(3);
  });
  it('ignores empty payloads and frames after close', async () => {
    const { d, p } = setup();
    p.push({ h264s: { frames: [{ data: new Uint8Array(0), key: true }] } }); p.push({});
    expect(d.created).toHaveLength(0);
    p.close(); p.push({ h264s: { frames: [frame(true)] } }); expect(d.created).toHaveLength(0);
  });
});

describe('watchdog tick (recovery without any frame arriving)', () => {
  it('keeps asking for a key frame while the host is silent, once per cooldown (the freeze that never recovered)', () => {
    const { d, p, refresh } = setup();
    d.clock = 0; p.push({ h264s: { frames: [frame(false)] } }); // waiting for a key frame, then the host goes quiet
    for (let t = 100; t <= 10_000; t += 500) { d.clock = t; p.tick(); }
    // first ask once 800 ms have passed, then one per 2 s cooldown: no frame arrives in all of this
    expect(refresh.mock.calls.length).toBeGreaterThanOrEqual(4);
    expect(refresh.mock.calls.length).toBeLessThanOrEqual(6);
  });
  it('starts the wait on the first tick when a pre-warmed decoder never gets a key frame', () => {
    const { d, p, refresh } = setup(); p.prewarm();
    d.clock = 5000; p.tick(); expect(refresh).not.toHaveBeenCalled();
    d.clock = 5000 + KEYFRAME_WAIT_REFRESH_MS; p.tick(); expect(refresh).toHaveBeenCalledTimes(1);
  });
  it('asks nothing while healthy', async () => {
    const { d, p, refresh } = setup();
    p.push({ h264s: { frames: [frame(true)] } }); await flush();
    for (let t = 0; t < 20_000; t += 500) { d.clock = t; p.tick(); }
    expect(refresh).not.toHaveBeenCalled();
  });
  it('rebuilds a decoder that took input and never answered', () => {
    const { d, p, refresh } = setup();
    d.stall = true; d.clock = 0; p.push({ h264s: { frames: [frame(true)] } });
    d.clock = DECODER_HANG_MS - 1; p.tick(); expect(d.created[0]!.state).not.toBe('closed');
    d.clock = DECODER_HANG_MS; p.tick();
    expect(d.created[0]!.state).toBe('closed'); expect(refresh).toHaveBeenCalledTimes(1);
  });
  it('counts painted frames', async () => {
    const d = new FakeDecoders(); let painted = 0;
    const p = new VideoPipeline(d.deps(), support, { requestRefresh() {}, onFrame() {}, onFatal() {}, onPaint: () => painted++ });
    p.push({ h264s: { frames: [frame(true)] } }); await flush(); expect(painted).toBe(1);
  });
});


describe('codec behaviour with a host that has its own H.264 encoder', () => {
  it('switches codec mid-session at the next key frame: the old decoder is closed and a new one configured, deltas of the new codec wait for a key', async () => {
    const { d, p } = setup();
    p.push({ h264s: { frames: [frame(true)] } }); await flush();
    p.push({ vp9s: { frames: [frame(false)] } }); await flush(); // a delta of a new codec cannot start it
    expect(d.created).toHaveLength(1);
    p.push({ vp9s: { frames: [frame(true)] } }); await flush();
    expect(d.created).toHaveLength(2);
    expect(d.created[0]!.state).toBe('closed');
    expect(d.created[1]!.config).toMatchObject({ codec: 'vp09.00.41.08', optimizeForLatency: true });
    p.push({ h264s: { frames: [frame(true)] } }); await flush();
    expect(d.created[2]!.config).toMatchObject({ codec: 'avc1.640033', optimizeForLatency: true });
  });
  it('every decoder is configured with optimizeForLatency and H.264 Annex B has no description', async () => {
    const { d, p } = setup();
    p.push({ h264s: { frames: [frame(true)] } }); p.push({ vp9s: { frames: [frame(true)] } }); await flush();
    for (const c of d.created) expect(c.config).toMatchObject({ optimizeForLatency: true });
    expect((d.created[0]!.config as { description?: unknown }).description).toBeUndefined();
  });
});
