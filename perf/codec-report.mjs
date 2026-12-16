// SPDX-License-Identifier: AGPL-3.0-only
// Tables for RESULTS-codec.md from perf/out-codec/<cond>/ (a/results.json: first+input, b/results.json: fps, typeperf.csv: host).
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { summary, pct } from './stats.mjs';
const root = process.argv[2] ?? 'perf/out-codec';
const f1 = (x) => (x == null ? '-' : x.toFixed(1)), f0 = (x) => (x == null ? '-' : Math.round(x));
const parseCsv = (txt) => {
  const lines = txt.split(/\r?\n/).filter((l) => l.startsWith('"'));
  if (lines.length < 3) return null;
  const head = lines[0].split('","').map((s) => s.replace(/"/g, '')); const rows = lines.slice(1).filter((l) => /^"\d\d\//.test(l)).map((l) => l.split('","').map((s) => s.replace(/"/g, '')));
  return { head, rows };
};
const ts = (s) => { const m = s.match(/(\d\d)\/(\d\d)\/(\d{4}) (\d\d):(\d\d):(\d\d)\.(\d+)/); return new Date(+m[3], +m[1] - 1, +m[2], +m[4], +m[5], +m[6], +m[7].slice(0, 3)).getTime(); };
const offset = (dir) => { // PC clock minus Mac clock, ms (ssh latency ~ +-0.3 s)
  const pc = readFileSync(`${dir}/pc-clock-start.txt`, 'utf8').match(/LocalDateTime=(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)/); const mac = +readFileSync(`${dir}/mac-clock-start.txt`, 'utf8') * 1000;
  return new Date(+pc[1], +pc[2] - 1, +pc[3], +pc[4], +pc[5], +pc[6]).getTime() - mac;
};
const out = [];
for (const name of readdirSync(root).sort()) {
  const d = `${root}/${name}`; if (!existsSync(`${d}/b/results.json`)) continue;
  const a = JSON.parse(readFileSync(`${d}/a/results.json`, 'utf8')).profiles.baseline, b = JSON.parse(readFileSync(`${d}/b/results.json`, 'utf8')).profiles.baseline.fps;
  const fc = a.firstControl, inp = a.input;
  const row = { name, codec: fc.codec?.codec, size: `${fc.codec?.width}x${fc.codec?.height}`, failed: fc.failed + b.failed, nFirst: fc.clickToFirstFrame.n, nFps: b.n };
  row.c2f = fc.clickToFirstFrame; row.login = fc.stages.t_login; row.ff = fc.deltas.t_first_frame; row.inp = inp.raw; row.inpAdj = inp.adjusted_minus_half_echo; row.inpN = inp.n;
  row.decode0 = summary(fc.raw.map((r) => r.firstDecodeMs)); row.bytes0 = summary(fc.raw.map((r) => r.firstFrameBytes));
  for (const k of ['static', 'sweep']) { row[k] = { fps: b[k].fps, kbps: b[k].kbps, keys: b[k].keys, dec: b[k].decodeMs, gap: b[k].maxGapMs };
    // steady-state fps: seconds 6.. of each window (the window starts after the settle)
    const sec = b.perRun ? null : null; }
  // steady fps = whole window fps; also first-3-seconds of each window vs the rest
  row.perSecStatic = summary(b.perRun?.flatMap((r) => r.static.perSec ?? []) ?? []);
  // host CPU from typeperf over the fps windows
  const csv = existsSync(`${d}/typeperf.csv`) ? parseCsv(readFileSync(`${d}/typeperf.csv`, 'utf8')) : null;
  if (csv) {
    const off = offset(d); const h = csv.head; const col = (re) => h.map((n, i) => [n, i]).filter(([n]) => re.test(n)).map(([, i]) => i);
    const rd = col(/rustdesk.*% Processor/), mp = col(/mestra-player.*% Processor/), sb = col(/mestra-standby.*% Processor/), tot = col(/_Total/), mem = col(/rustdesk.*Working Set/), avail = col(/Available/);
    const wins = []; for (const r of b.perRun) for (const k of ['static', 'sweep']) wins.push([r[k].t0 + off, r[k].t1 + off, k]);
    const acc = { rd: [], mp: [], sb: [], tot: [], mem: [], avail: [] }; const idle = { rd: [], mp: [], sb: [], tot: [] };
    for (const r of csv.rows) { const t = ts(r[0]); const sum = (c) => c.reduce((s, i) => s + (parseFloat(r[i]) || 0), 0);
      const inWin = wins.some(([t0, t1]) => t >= t0 + 1000 && t <= t1);
      const tgt = inWin ? acc : null; if (tgt) { tgt.rd.push(sum(rd) / 4); tgt.mp.push(sum(mp) / 4); tgt.sb.push(sum(sb) / 4); tgt.tot.push(sum(tot)); tgt.mem.push(sum(mem) / 1048576); tgt.avail.push(sum(avail)); } }
    row.cpu = Object.fromEntries(Object.entries(acc).map(([k, v]) => [k, summary(v)]));
  }
  out.push(row);
}
const s = (x, p = 'p50') => f1(x?.[p]); const pp = (x, d = 0) => `${(d ? f1 : f0)(x?.p50)} / ${(d ? f1 : f0)(x?.p95)}`;
console.log('| condition | codec | n first / fps | fps static | fps sweep | kbps static | kbps sweep | first frame p50 / p95 ms | login to 1st frame p50 / p95 | 1st-frame decode ms | 1st-frame KB | input raw p50 / p95 | host CPU % of PC (rustdesk, p50 / p95) | PC total CPU p50 / p95 | player+standby CPU % p50 / p95 | rustdesk mem MB |');
console.log('|' + '---|'.repeat(16));
for (const r of out) console.log(`| ${r.name} | ${r.codec} ${r.size} | ${r.nFirst} / ${r.nFps} | ${s(r.static.fps)} | ${s(r.sweep.fps)} | ${f0(r.static.kbps.p50)} | ${f0(r.sweep.kbps.p50)} | ${pp(r.c2f)} | ${pp(r.ff)} | ${s(r.decode0)} | ${f1((r.bytes0.p50 ?? 0) / 1024)} | ${pp(r.inp)} | ${r.cpu ? pp(r.cpu.rd, 1) : '-'} | ${r.cpu ? pp(r.cpu.tot, 1) : '-'} | ${r.cpu ? f1((r.cpu.mp.p50 ?? 0) + (r.cpu.sb.p50 ?? 0)) + ' / ' + f1((r.cpu.mp.p95 ?? 0) + (r.cpu.sb.p95 ?? 0)) : '-'} | ${r.cpu ? f0(r.cpu.mem.p50) : '-'} |`);
