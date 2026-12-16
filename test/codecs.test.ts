// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest';
import { buildSupportedDecoding, detectCodecs, type ProbeFn } from '../src/codecs.js';
import { hbb } from '../src/proto.js';

const all: ProbeFn = async () => true;
const only = (...prefix: string[]): ProbeFn => async (c) => prefix.some((p) => c.codec.startsWith(p));

describe('codec choice', () => {
  it('never advertises H.265 (or VP8), even when the browser reports everything supported', async () => {
    const seen: string[] = [];
    const s = await detectCodecs(async (c) => { seen.push(c.codec); return true; });
    const d = buildSupportedDecoding(s);
    expect(d.ability_h265).toBe(0);
    expect(d.ability_vp8).toBe(0);
    expect(seen.some((c) => c.startsWith('hev') || c.startsWith('hvc'))).toBe(false); // H.265 is not even probed
    expect([d.ability_h264, d.ability_vp9, d.ability_av1]).toEqual([1, 1, 1]);
  });
  it('puts H.264 first and asks the host to prefer it', async () => {
    const s = await detectCodecs(all);
    expect(s.supported.map((c) => c.codec)).toEqual(['h264', 'vp9', 'av1']);
    expect(buildSupportedDecoding(s).prefer).toBe(hbb.SupportedDecoding.PreferCodec.H264);
  });
  it('advertises only what the browser decodes', async () => {
    const d = buildSupportedDecoding(await detectCodecs(only('vp09')));
    expect([d.ability_h264, d.ability_vp9, d.ability_av1, d.ability_h265]).toEqual([0, 1, 0, 0]);
    expect(d.prefer).toBe(hbb.SupportedDecoding.PreferCodec.VP9);
    const a = buildSupportedDecoding(await detectCodecs(only('av01')));
    expect([a.ability_h264, a.ability_vp9, a.ability_av1]).toEqual([0, 0, 1]);
    expect(a.prefer).toBe(hbb.SupportedDecoding.PreferCodec.AV1);
  });
  it('tries hardware first, then falls back to any decoder', async () => {
    const calls: string[] = [];
    const s = await detectCodecs(async (c) => { calls.push(c.hardwareAcceleration); return c.hardwareAcceleration === 'no-preference'; }, ['h264']);
    expect(calls[0]).toBe('prefer-hardware');
    expect(s.supported[0]).toMatchObject({ codec: 'h264', hardwareAcceleration: 'no-preference' });
    const hw = await detectCodecs(all, ['h264']);
    expect(hw.supported[0]!.hardwareAcceleration).toBe('prefer-hardware');
  });
  it('a browser that decodes only H.265 gets NO_DECODER, not an H.265 advert', async () => {
    await expect(detectCodecs(only('hev1', 'hvc1'))).rejects.toMatchObject({ code: 'NO_DECODER' });
  });
  it('NO_DECODER without WebCodecs at all', async () => {
    await expect(detectCodecs(async () => false)).rejects.toMatchObject({ code: 'NO_DECODER' });
  });
  it('honours a restriction list', async () => {
    const s = await detectCodecs(all, ['vp9']);
    expect(s.supported.map((c) => c.codec)).toEqual(['vp9']);
  });
  it('the default probe is false (not a crash) where VideoDecoder does not exist', async () => {
    await expect(detectCodecs()).rejects.toMatchObject({ code: 'NO_DECODER' });
  });
});
