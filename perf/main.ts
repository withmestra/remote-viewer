// SPDX-License-Identifier: AGPL-3.0-only
// Performance harness for the remote viewer against a real relay and host (opt-in, needs Google Chrome). See README.md.
import { chromium, type Page } from 'playwright-core';
import { createServer } from 'node:http';
import { readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { extname, join } from 'node:path';
import { TerminalCursor } from '../tools/terminal-cursor.js';
// @ts-expect-error plain .mjs helpers
import { startImpairment } from './impair.mjs';
// @ts-expect-error plain .mjs helpers
import { summary } from './stats.mjs';

const env = (k: string, d?: string) => process.env[k] ?? d ?? (() => { throw new Error(`set ${k}`); })();
const base = { idUrl: env('RD_ID', 'ws://127.0.0.1:8099/ws/id'), relayUrl: env('RD_RELAY', 'ws://127.0.0.1:8099/ws/relay'), hostId: env('RD_HOST'), serverKey: env('RD_KEY'), password: env('RD_PASS'),
  codecs: process.env.RD_CODEC ? process.env.RD_CODEC.split(',') : undefined, fps: process.env.RD_FPS ? Number(process.env.RD_FPS) : undefined, quality: process.env.RD_QUALITY ? Number(process.env.RD_QUALITY) : undefined,
  warmDecoder: process.env.RD_WARM === '0' ? false : undefined, earlyRefresh: process.env.RD_EARLY_REFRESH === '0' ? false : undefined };
const MODES = env('PERF_MODES', 'view,control').split(',') as ('view' | 'control')[];
const N = Number(env('PERF_N', '20'));                 // first-frame and input-latency runs per profile
const FPS_N = Number(env('PERF_FPS_N', '20'));         // 30 s static + 30 s sweep sessions, baseline
const FPS_N_IMP = Number(env('PERF_FPS_IMPAIRED_N', '5'));
const WINDOW_MS = Number(env('PERF_WINDOW_MS', '30000'));
const PROFILES: Record<string, { delay?: number; bw?: number; stall?: string }> = {
  baseline: {}, delay20: { delay: 20 }, delay50: { delay: 50 }, delay100: { delay: 100 }, bw5: { bw: 5 }, bw2: { bw: 2 }, stall: { stall: '3000:600' },
};
const profiles = env('PERF_PROFILES', Object.keys(PROFILES).join(',')).split(',');
const tests = new Set(env('PERF_TESTS', 'first,fps,input').split(','));
const out = env('PERF_OUT', 'perf/out'); mkdirSync(out, { recursive: true });
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const log = (...a: unknown[]) => console.log(new Date().toISOString().slice(11, 19), ...a);

// --- static server for the bundle and the page ---
const types: Record<string, string> = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html' };
const web = createServer((q, r) => {
  const u = (q.url ?? '/').split('?')[0]; const f = u.startsWith('/perf/') ? join('perf', u.slice(6)) : u === '/page' ? 'perf/page.html' : join('dist', u);
  if (!existsSync(f) || f.includes('..')) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': types[extname(f)] ?? 'application/octet-stream' }); r.end(readFileSync(f));
});
await new Promise<void>((res) => web.listen(0, '127.0.0.1', () => res()));
const pageUrl = `http://127.0.0.1:${(web.address() as { port: number }).port}/page`;
const browser = await chromium.launch({ channel: env('RD_CHANNEL', 'chrome'), headless: true });

type Cfg = typeof base & { mode: string };
async function newPage(): Promise<{ page: Page; close: () => Promise<void> }> {
  const ctx = await browser.newContext({ viewport: { width: 1300, height: 760 } });   // fresh context: bundle is not cached
  const page = await ctx.newPage(); await page.goto(pageUrl);
  return { page, close: () => ctx.close() };
}
async function startSession(page: Page, cfg: Cfg) {
  return page.evaluate((c) => (window as any).perf.start(c), cfg) as Promise<{ clickToFirstFrame: number; importMs: number; stages: Record<string, number>; info: any }>;
}

function shaped(p: { delay?: number; bw?: number; stall?: string }, port: number): typeof base {
  const u = (s: string) => { const x = new URL(s); x.hostname = '127.0.0.1'; x.port = String(port); return x.toString(); };
  return { ...base, idUrl: u(base.idUrl), relayUrl: u(base.relayUrl) };
}

const results: Record<string, any> = { date: new Date().toISOString(), base: { idUrl: base.idUrl, relayUrl: base.relayUrl, host: base.hostId }, N, profiles: {} };
const save = () => writeFileSync(`${out}/results.json`, JSON.stringify(results, null, 1));

async function firstFrameRuns(cfgBase: typeof base, mode: 'view' | 'control') {
  const rows: any[] = []; let failed = 0;
  for (let i = 0; i < N; i++) {
    const { page, close } = await newPage();
    try { const r = await startSession(page, { ...cfgBase, mode }); rows.push(r); }
    catch (e: any) { failed++; log(`  ${mode} run ${i} failed: ${e?.code ?? e?.message ?? e}`); }
    await page.evaluate(() => (window as any).perf.stop()).catch(() => {}); await close(); await sleep(1500);
  }
  const stageKeys = ['importMs', 't_connect_start', 't_ws_open', 't_signed_key', 't_relay_paired', 't_login', 't_first_frame'];
  const get = (r: any, k: string) => (k === 'importMs' ? r.importMs : r.stages[k]);
  const stages = Object.fromEntries(stageKeys.map((k) => [k, summary(rows.map((r) => get(r, k)))]));
  // time between consecutive stages, for the table
  const seq = ['t_ws_open', 't_signed_key', 't_relay_paired', 't_login', 't_first_frame'];
  const deltas = Object.fromEntries(seq.map((k, j) => [k, summary(rows.map((r) => r.stages[k] - r.stages[j ? seq[j - 1] : 't_connect_start']))]));
  return { failed, clickToFirstFrame: summary(rows.map((r) => r.clickToFirstFrame)), stages, deltas, codec: rows[0]?.info, raw: rows.map((r) => ({ c2f: r.clickToFirstFrame, firstDecodeMs: (r as any).firstDecodeMs, firstFrameBytes: (r as any).firstFrameBytes, import: r.importMs, ...r.stages })) };
}

async function keyframeRuns(cfgBase: typeof base, n: number) {
  const { page, close } = await newPage(); let rows: ({ ms: number; bytes: number; decodeMs: number } | null)[] = [];
  try { await startSession(page, { ...cfgBase, mode: 'control' }); await sleep(4000); rows = await page.evaluate(([k, g]) => (window as any).perf.keyframes(k, g), [n, Number(env('PERF_KEY_GAP_MS', '2000'))]); }
  finally { await page.evaluate(() => (window as any).perf.stop()).catch(() => {}); await close(); }
  const ok = rows.filter((r): r is NonNullable<typeof r> => !!r);
  return { n: ok.length, missed: rows.length - ok.length, ms: summary(ok.map((r) => r.ms)), kb: summary(ok.map((r) => r.bytes / 1024)), decodeMs: summary(ok.map((r) => r.decodeMs)), raw: rows };
}

async function fpsRuns(cfgBase: typeof base, n: number) {
  const runs: any[] = []; let failed = 0;
  for (let i = 0; i < n; i++) {
    const { page, close } = await newPage();
    try {
      await startSession(page, { ...cfgBase, mode: 'control' }); await sleep(Number(env('PERF_SETTLE_MS', '6000')));
      const win = async (kind: 'static' | 'sweep') => {
        const m0 = await page.evaluate(() => (window as any).perf.mark()); const t0 = Date.now();
        if (kind === 'sweep') await page.evaluate((ms) => (window as any).perf.sweep(ms), WINDOW_MS); else await sleep(WINDOW_MS);
        const t1 = Date.now();
        const fr: number[][] = await page.evaluate((m) => (window as any).perf.framesSince(m), m0);
        const f = fr.filter((x) => x[0] >= t0 && x[0] <= t1);
        const secs = (t1 - t0) / 1000; const bytes = f.reduce((s, x) => s + x[4], 0);
        const gaps = f.slice(1).map((x, j) => x[0] - f[j][0]);
        const perSec = Array.from({ length: Math.floor(secs) }, (_, k) => f.filter((x) => x[0] >= t0 + k * 1000 && x[0] < t0 + (k + 1) * 1000).length);
        return { perSec, t0, t1, bytesTotal: bytes, fps: f.length / secs, kbps: (bytes * 8) / secs / 1000, frames: f.length, keys: f.filter((x) => x[3]).length, decode: f.map((x) => x[2]),
          maxGapMs: gaps.length ? Math.max(...gaps) : secs * 1000, gapsOver500: gaps.filter((g) => g > 500).length };
      };
      { const st = await win('static'); runs.push({ static: st, sweep: env('PERF_SKIP_SWEEP', '') ? st : await win('sweep') }); }
      log(`  fps run ${i + 1}/${n}: static ${runs.at(-1).static.fps.toFixed(1)} fps ${runs.at(-1).static.kbps.toFixed(0)} kbps; sweep ${runs.at(-1).sweep.fps.toFixed(1)} fps ${runs.at(-1).sweep.kbps.toFixed(0)} kbps`);
    } catch (e: any) { failed++; log(`  fps run ${i} failed: ${e?.code ?? e?.message ?? e}`); }
    await page.evaluate(() => (window as any).perf.stop()).catch(() => {}); await close(); await sleep(1500);
  }
  const agg = (k: 'static' | 'sweep') => ({
    fps: summary(runs.map((r) => r[k].fps)), kbps: summary(runs.map((r) => r[k].kbps)), keys: summary(runs.map((r) => r[k].keys)),
    decodeMs: summary(runs.flatMap((r) => r[k].decode)), maxGapMs: summary(runs.map((r) => r[k].maxGapMs)), runsWithGapOver500: runs.filter((r) => r[k].gapsOver500 > 0).length,
  });
  return { failed, n: runs.length, windowMs: WINDOW_MS, static: agg('static'), sweep: agg('sweep'), perRun: runs.map((r) => ({ static: { ...r.static, decode: undefined }, sweep: { ...r.sweep, decode: undefined } })) };
}

// Input latency: MouseEvent move sent from the viewer page; the host's cursor is watched by a PowerShell loop in a terminal
// session on an UNSHAPED connection that prints POS<x,y> on every change. latency = arrival of that line - send time.
const PS_LOOP = "Add-Type -AssemblyName System.Windows.Forms; $l=''; while($true){ $p=[System.Windows.Forms.Cursor]::Position; $s=\"$($p.X),$($p.Y)\"; if($s -ne $l){ $l=$s; [Console]::Out.Write(\"POS<$s>`n\") }; [Threading.Thread]::Sleep(1) }";
async function inputRuns(cfgBase: typeof base, direct: typeof base, n: number) {
  const { page, close } = await newPage();
  let term: TerminalCursor | null = null;
  try {
    await startSession(page, { ...cfgBase, mode: 'control' });
    term = await TerminalCursor.connect(direct, { raw: true });
    const seen: { t: number; x: number; y: number }[] = []; const echoes: Record<string, number> = {};
    let carry = '';
    term.onText = (text) => { const t = Date.now(); carry = (carry + text).slice(-400);
      for (const m of text.matchAll(/POS<(-?\d+),(-?\d+)>/g)) seen.push({ t, x: +m[1], y: +m[2] });
      for (const m of text.matchAll(/\nECHO(\d+)(?=[\x1b\r\n])/g)) echoes[m[1]] ??= t; };
    await sleep(3000);
    // read-back's own overhead: round trip of a trivial command through the same terminal (typed -> output seen)
    const echoRtt: number[] = [];
    for (let i = 1; i <= 15; i++) { const t0 = Date.now(); term.line(`'ECHO' + ${i}`); for (let k = 0; k < 400 && !echoes[i]; k++) await sleep(5); if (echoes[i]) echoRtt.push(echoes[i] - t0); await sleep(150); }
    term.line(PS_LOOP); await sleep(2500);
    const { width: w, height: h } = await page.evaluate(() => (window as any).perf.size());
    const lat: number[] = []; let missed = 0;
    for (let i = 0; i < n; i++) {
      const x = Math.round(w * (i % 2 ? 0.25 : 0.7) + (i * 13) % 40), y = Math.round(h * (i % 2 ? 0.3 : 0.65) + (i * 7) % 40);
      const before = seen.length;
      const tSend: number | null = await page.evaluate(([a, b]) => (window as any).perf.move(a, b), [x, y]);
      let hit: { t: number } | undefined;
      for (let k = 0; k < 600 && !hit; k++) { hit = seen.slice(before).find((s) => s.t >= tSend! && Math.abs(s.x - x) <= 2 && Math.abs(s.y - y) <= 2); if (!hit) await sleep(5); }
      if (hit && tSend) lat.push(hit.t - tSend); else missed++;
      await sleep(500);
    }
    term.raw('\x03'); await sleep(300); term.line('exit');
    const echoP50 = summary(echoRtt).p50 ?? 0;
    return { n: lat.length, missed, raw: summary(lat), echoRtt: summary(echoRtt),
      adjusted_minus_half_echo: summary(lat.map((l) => l - echoP50 / 2)), samples: lat, pollSleepMs: 1, note: 'adjusted = raw - p50(echo RTT)/2 (one-way host->Mac terminal path); host loop adds up to one timer tick (~1-16 ms) not subtracted' };
  } finally { term?.close(); await page.evaluate(() => (window as any).perf.stop()).catch(() => {}); await close(); }
}

process.on('unhandledRejection', (e: any) => log('unhandled:', e?.code ?? e?.message ?? e));
try {
  for (const name of profiles) {
    const prof = PROFILES[name]; if (!prof) throw new Error('unknown profile ' + name);
    log(`== profile ${name} ${JSON.stringify(prof)}`);
    const t = new URL(base.idUrl); const proxy = name === 'baseline' ? null : await startImpairment({ target: `${t.hostname}:${t.port || 80}`, ...prof });
    const cfg = proxy ? shaped(prof, proxy.port) : base; const r: any = (results.profiles[name] = { impairment: prof });
    try {
      if (tests.has('first')) { log(' click-to-first-frame, view'); if (MODES.includes('view')) { r.firstView = await firstFrameRuns(cfg, 'view'); save(); } if (MODES.includes('control')) { log(' control'); r.firstControl = await firstFrameRuns(cfg, 'control'); save(); } }
      if (tests.has('input')) { log(' input latency'); r.input = await inputRuns(cfg, base, N).catch((e: any) => ({ error: String(e?.code ?? e?.message ?? e) })); save(); }
      if (tests.has('keyframe')) { log(' keyframes'); r.keyframes = await keyframeRuns(cfg, N); save(); }
      if (tests.has('fps')) { log(' frame rate and bitrate'); r.fps = await fpsRuns(cfg, name === 'baseline' ? FPS_N : FPS_N_IMP); save(); }
    } finally { proxy?.close(); }
  }
} finally {
  save(); await browser.close(); web.close(); console.log(`wrote ${out}/results.json`); setTimeout(() => process.exit(0), 300);
}
