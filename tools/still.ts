// SPDX-License-Identifier: AGPL-3.0-only
/** One frame of a session: when it came here, the host's own clock when it was taken (both ms), its size. */
export interface Got { t: number; pts: number; bytes: number; key: boolean }

/** The host feeds an unchanged picture again 100 ms after the frame before, on its next turn (33 ms). Sooner
 * is a change on the screen, or a frame the encoder still owed for one; later is a change after a quiet spell. */
const AGAIN = [90, 145] as const;
/** The notice folds at 10 s, and the host sharpens for at most 4 s after that. */
export const SETTLED = 15;

/**
 * What a still screen costs, by the host's clock: kbps in each whole second, and from 15 s on how much of it is the picture being sent again to sharpen it.
 * Key frames are counted from 15 s on too: a second viewer joining restarts the encoder, up to twice, which is as it should be.
 * It counts for `secs` from `began` (this computer's clock), and a second with no frame is a 0: a still screen has many.
 */
export function traffic(got: Got[], began: number, secs: number) {
  const t0 = got[0] ? got[0].pts - (got[0].t - began) : 0, rows = got.map((f, i) => ({ at: (f.pts - t0) / 1000, bytes: f.bytes, key: f.key, again: i > 0 && f.pts - got[i - 1]!.pts >= AGAIN[0] && f.pts - got[i - 1]!.pts < AGAIN[1] }));
  const kbps = (r: typeof rows, s: number) => s > 0 ? Math.round(r.reduce((n, f) => n + f.bytes, 0) * 8 / 1000 / s * 10) / 10 : null;
  const late = rows.filter((f) => f.at >= SETTLED && f.at < secs), over = secs - SETTLED, again = late.filter((f) => f.again), other = late.filter((f) => !f.again);
  return {
    perSecondKbps: Array.from({ length: secs }, (_, s) => kbps(rows.filter((f) => f.at >= s && f.at < s + 1), 1)),
    settled: over > 0 ? { seconds: over, kbps: kbps(late, over), fps: late.length / over, keyFrames: late.filter((f) => f.key).length, changedOrOwed: { fps: other.length / over, kbps: kbps(other, over) }, sentAgain: { fps: again.length / over, kbps: kbps(again, over) } } : null,
  };
}

/** A session's pictures in Mbit/s from `began` to `ended` (this computer's clock): on average, and in its busiest whole second. The relay allows 15. */
export function mbits(got: { t: number; bytes: number }[], began: number, ended: number) {
  const each = new Map<number, number>(); for (const f of got) { const s = Math.floor((f.t - began) / 1000); each.set(s, (each.get(s) ?? 0) + f.bytes); }
  const of = (bytes: number) => Math.round(bytes * 8 / 1e4) / 100, secs = (ended - began) / 1000;
  return { average: secs > 0 ? of(got.reduce((n, f) => n + f.bytes, 0) / secs) : null, busiestSecond: of(Math.max(0, ...each.values())) };
}
