// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest';
import { traffic, type Got } from '../tools/still.js';

/** A change every second, 33 ms apart when there are two, then the picture again every 100 ms, `again` times. */
const session = (secs: number, again: number): Got[] => Array.from({ length: secs }, (_, s) => [
  { at: 0, bytes: 400 }, { at: 33, bytes: 100 }, ...Array.from({ length: again }, (_, i) => ({ at: 133 + i * 100, bytes: 1000 })),
].map((f, i) => ({ t: 0, pts: 5000 + s * 1000 + f.at, bytes: f.bytes, key: s === 0 && i === 0 }))).flat();

describe('what a still screen costs', () => {
  it('tells the clock from the same picture sent again', () => {
    const r = traffic(session(31, 8));
    expect(r.settled).toEqual({ seconds: 15, kbps: 68, fps: 10, keyFrames: 0, changedOrOwed: { fps: 1 + 1, kbps: 4 }, sentAgain: { fps: 8, kbps: 64 } });
    expect(r.perSecondKbps).toEqual(Array(30).fill(68));
  });
  it('counts a key frame only once it is settled', () => {
    const got = session(31, 8); got[3]!.key = true; expect(traffic(got).settled!.keyFrames).toBe(0);
    got.find((f) => f.pts >= 5000 + 20_000)!.key = true; expect(traffic(got).settled!.keyFrames).toBe(1);
  });
  it('has nothing to say about a session that is too short, or empty', () => {
    expect(traffic(session(10, 3)).settled).toBeNull(); expect(traffic([])).toEqual({ perSecondKbps: [], settled: null });
  });
});
