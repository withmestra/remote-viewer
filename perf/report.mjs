// SPDX-License-Identifier: AGPL-3.0-only
import { readFileSync } from 'node:fs';
const r = JSON.parse(readFileSync(process.argv[2] ?? 'perf/out/results.json', 'utf8'));
const f = (x, d = 0) => (x == null ? '-' : x.toFixed(d));
const t = (s, d = 0) => (s ? `${f(s.p50, d)} / ${f(s.p95, d)} / ${f(s.max, d)}` : '-');
const L = [];
L.push('### Click to first frame (ms, p50 / p95 / max)', '', '| profile | view | control | n ok (view/control) |', '|---|---|---|---|');
for (const [k, p] of Object.entries(r.profiles)) if (p.firstView) L.push(`| ${k} | ${t(p.firstView.clickToFirstFrame)} | ${t(p.firstControl?.clickToFirstFrame)} | ${p.firstView.clickToFirstFrame.n}/${p.firstControl?.clickToFirstFrame.n ?? '-'} (failed ${p.firstView.failed}/${p.firstControl?.failed ?? '-'}) |`);
L.push('', '### Per-stage time since the previous stage (ms, p50 / p95 / max), baseline view', '', '| stage | ms |', '|---|---|');
const b = r.profiles.baseline?.firstView; if (b) { L.push(`| bundle import | ${t(b.stages.importMs, 1)} |`); for (const [k, v] of Object.entries(b.deltas)) L.push(`| ${k} | ${t(v, 1)} |`); }
L.push('', '### Frame rate and bitrate (30 s windows; p50 / p95 / max across sessions)', '', '| profile | window | fps | kbps | decode ms (all frames) | longest gap ms | sessions with a gap >500 ms | sessions |', '|---|---|---|---|---|---|---|---|');
for (const [k, p] of Object.entries(r.profiles)) if (p.fps) for (const w of ['static', 'sweep']) { const a = p.fps[w]; L.push(`| ${k} | ${w} | ${t(a.fps, 1)} | ${t(a.kbps)} | ${t(a.decodeMs, 1)} | ${t(a.maxGapMs)} | ${a.runsWithGapOver500} | ${p.fps.n} |`); }
L.push('', '### Input latency (ms, p50 / p95 / max)', '', '| profile | raw | adjusted | read-back echo RTT | n (missed) |', '|---|---|---|---|---|');
for (const [k, p] of Object.entries(r.profiles)) if (p.input) L.push(`| ${k} | ${t(p.input.raw)} | ${t(p.input.adjusted_minus_half_echo)} | ${t(p.input.echoRtt)} | ${p.input.n} (${p.input.missed}) |`);
console.log(L.join('\n'));
