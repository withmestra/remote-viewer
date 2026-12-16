// SPDX-License-Identifier: AGPL-3.0-only
/** One frame of a session: when it came here, the host's own clock when it was taken (both ms), its size. */
export interface Got { t: number; pts: number; bytes: number; key: boolean }

/** The host feeds an unchanged picture again 100 ms after the frame before, on its next turn (33 ms). Sooner or later than that is a change on the screen. */
const AGAIN = [90, 145] as const;
/** The notice folds at 10 s, and the host sharpens for at most 4 s after that. */
export const SETTLED = 15;

/** What a still screen costs, by the host's clock: kbps in each whole second, and from 15 s on how much of it is the picture being sent again. */
export function traffic(got: Got[]) {
  const t0 = got[0]?.pts ?? 0, rows = got.map((f, i) => ({ at: (f.pts - t0) / 1000, bytes: f.bytes, key: f.key, again: i > 0 && f.pts - got[i - 1]!.pts >= AGAIN[0] && f.pts - got[i - 1]!.pts < AGAIN[1] }));
  // The seconds run to the last frame, so quiet seconds after it are not seen here: the notice's clock makes one every second.
  const secs = Math.floor(rows.at(-1)?.at ?? 0), kbps = (r: typeof rows, s: number) => s > 0 ? Math.round(r.reduce((n, f) => n + f.bytes, 0) * 8 / 1000 / s * 10) / 10 : null;
  const late = rows.filter((f) => f.at >= SETTLED && f.at < secs), over = secs - SETTLED, again = late.filter((f) => f.again), changed = late.filter((f) => !f.again);
  return {
    perSecondKbps: Array.from({ length: secs }, (_, s) => kbps(rows.filter((f) => f.at >= s && f.at < s + 1), 1)),
    keyFramesAfterFirst: rows.slice(1).filter((f) => f.key).length,
    settled: over > 0 ? { seconds: over, kbps: kbps(late, over), fps: late.length / over, changed: { fps: changed.length / over, kbps: kbps(changed, over) }, sentAgain: { fps: again.length / over, kbps: kbps(again, over) } } : null,
  };
}
