// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest';
import { traffic, type Got, mbits } from '../tools/still.js';

/** A change every second, 33 ms apart when there are two, then the picture again every 100 ms, `again` times. */
const session = (secs: number, again: number): Got[] => Array.from({ length: secs }, (_, s) => [
  { at: 0, bytes: 400 }, { at: 33, bytes: 100 }, ...Array.from({ length: again }, (_, i) => ({ at: 133 + i * 100, bytes: 1000 })),
].map((f, i) => ({ t: 100_000 + s * 1000 + f.at, pts: 5000 + s * 1000 + f.at, bytes: f.bytes, key: s === 0 && i === 0 }))).flat();

describe('what a still screen costs', () => {
  it('tells the clock from the same picture sent again', () => {
    const r = traffic(session(30, 8), 100_000, 30);
    expect(r.settled).toEqual({ seconds: 15, kbps: 68, fps: 10, keyFrames: 0, changedOrOwed: { fps: 1 + 1, kbps: 4 }, sentAgain: { fps: 8, kbps: 64 } });
    expect(r.perSecondKbps).toEqual(Array(30).fill(68));
  });
  it('counts a key frame only once it is settled', () => {
    const got = session(31, 8); got[3]!.key = true; expect(traffic(got, 100_000, 30).settled!.keyFrames).toBe(0);
    got.find((f) => f.pts >= 5000 + 20_000)!.key = true; expect(traffic(got, 100_000, 30).settled!.keyFrames).toBe(1);
  });
  it('counts the seconds in which nothing came', () => {
    const first = session(3, 8); // and then nothing until a minute has passed
    const r = traffic([...first, { t: 160_000, pts: 65_000, bytes: 500, key: false }], 100_000, 75);
    expect(r.perSecondKbps.slice(0, 4)).toEqual([68, 68, 68, 0]); expect(r.perSecondKbps).toHaveLength(75);
    expect(r.settled).toMatchObject({ seconds: 60, kbps: 0.1, keyFrames: 0 });
    expect(traffic([], 100_000, 20).settled).toMatchObject({ seconds: 5, kbps: 0, fps: 0 });
    // The first frame counted came late.
    expect(traffic([{ t: 117_000, pts: 5, bytes: 1000, key: false }], 100_000, 20).perSecondKbps[17]).toBe(8);
  });
  it('has nothing to say about a session that is too short', () => {
    expect(traffic(session(10, 3), 100_000, 10).settled).toBeNull();
  });
});
describe('mbits', () => {
  it('gives the average and the busiest second of a session', () => {
    expect(mbits([{ t: 1000, bytes: 250_000 }, { t: 1999, bytes: 250_000 }, { t: 5000, bytes: 125_000 }], 1000, 11_000)).toEqual({ average: 0.5, busiestSecond: 4 });
    expect(mbits([], 0, 1000)).toEqual({ average: 0, busiestSecond: 0 });
  });
});
