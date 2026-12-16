// SPDX-License-Identifier: AGPL-3.0-only
export const pct = (xs, p) => { if (!xs.length) return null; const s = [...xs].sort((a, b) => a - b); const i = (s.length - 1) * p; const lo = Math.floor(i), hi = Math.ceil(i); return s[lo] + (s[hi] - s[lo]) * (i - lo); };
/** p50 / p95 / max / n of a list of numbers. */
export const summary = (xs) => { const v = xs.filter((x) => Number.isFinite(x)); return { n: v.length, p50: pct(v, 0.5), p95: pct(v, 0.95), max: v.length ? Math.max(...v) : null }; };
