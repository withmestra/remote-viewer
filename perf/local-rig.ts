// SPDX-License-Identifier: AGPL-3.0-only
// Viewer capacity without a real screen: a fake host streams a real H.264 stream (made with ffmpeg) at a chosen
// frame rate into the built bundle running in real Chrome, and the page reports decoded and PAINTED frame rates,
// decode time, and main-thread load. It measures what the viewer can sustain, not what a screen sends.
//   node perf/local-rig.mjs  (env: RIG_FPS=30,60  RIG_SIZE=1920x1080  RIG_SECONDS=20  RIG_OUT=perf/out/local)
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { FakeHost } from '../test/fakeHost.js';
// @ts-expect-error plain .mjs helpers
import { summary } from './stats.mjs';

const env = (k: string, d: string) => process.env[k] ?? d;
const SIZE = env('RIG_SIZE', '1920x1080'), SECONDS = Number(env('RIG_SECONDS', '20')), OUT = env('RIG_OUT', 'perf/out/local');
const FPS = env('RIG_FPS', '30,60').split(',').map(Number);
const CODEC = env('RIG_CODEC', 'h264');
mkdirSync(OUT, { recursive: true });
const log = (...a: unknown[]) => console.log(new Date().toISOString().slice(11, 19), ...a);

/** Annex B access units: each starts at an access unit delimiter (aud=1); key when it holds an IDR slice. */
function accessUnits(file: string): { data: Uint8Array; key: boolean }[] {
  const b = readFileSync(file); const starts: number[] = [];
  for (let i = 0; i + 4 < b.length; i++) if (b[i] === 0 && b[i + 1] === 0 && (b[i + 2] === 1 || (b[i + 2] === 0 && b[i + 3] === 1))) { starts.push(i); i += b[i + 2] === 1 ? 2 : 3; }
  const nal = (i: number) => b[i + (b[i + 2] === 1 ? 3 : 4)]! & 31;
  const aus: { data: Uint8Array; key: boolean }[] = []; let cur: number[] = [];
  const flush = (end: number) => { if (!cur.length) return; aus.push({ data: b.subarray(cur[0], end), key: cur.some((s) => nal(s) === 5) }); cur = []; };
  for (const s of starts) { if (nal(s) === 9) flush(s); cur.push(s); }
  flush(b.length);
  return aus;
}
function encode(fps: number): { data: Uint8Array; key: boolean }[] {
  if (CODEC !== 'h264') throw new Error('only h264 in this rig');
  const f = `.scratch/rig-${SIZE}-${fps}-${env('RIG_CRF', '30')}.h264`; mkdirSync('.scratch', { recursive: true });
  if (!existsSync(f)) {
    log(`encoding ${SIZE} @ ${fps} fps test stream`);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', `testsrc2=size=${SIZE}:rate=${fps}:duration=${Math.min(SECONDS, 10)}`, '-c:v', 'libx264', '-preset', 'veryfast', '-tune', 'zerolatency',
      '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-crf', env('RIG_CRF', '30'), '-x264-params', `aud=1:repeat-headers=1:keyint=${fps * 5}:min-keyint=${fps * 5}:scenecut=0:bframes=0`, '-f', 'h264', f]);
  }
  return accessUnits(f);
}

const types: Record<string, string> = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html' };
const web = createServer((q, r) => {
  const u = (q.url ?? '/').split('?')[0]; const f = u.startsWith('/perf/') ? join('perf', u.slice(6)) : u === '/page' ? 'perf/page.html' : join('dist', u);
  if (!existsSync(f) || f.includes('..')) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': types[extname(f)] ?? 'application/octet-stream' }); r.end(readFileSync(f));
});
await new Promise<void>((res) => web.listen(0, '127.0.0.1', () => res()));
const pageUrl = `http://127.0.0.1:${(web.address() as { port: number }).port}/page`;
const browser = await chromium.launch({ channel: env('RD_CHANNEL', 'chrome'), headless: true });
const results: any = { date: new Date().toISOString(), size: SIZE, seconds: SECONDS, runs: {} };

for (const fps of FPS) {
  const aus = encode(fps); const bytes = aus.reduce((n, a) => n + a.data.length, 0);
  log(`fps ${fps}: ${aus.length} access units, ${aus.filter((a) => a.key).length} key, ${(bytes * 8 / (aus.length / fps) / 1e6).toFixed(1)} Mbit/s`);
  const host = await new FakeHost().ready(); host.greedyH265 = false; host.frame = { data: aus[0]!.data, key: true, pts: 0 };
  // Pace by wall clock (not setInterval drift): AU n is due at t0 + n / fps. Loops the stream; every loop restarts at its key frame.
  let stop = false, sent = 0, late = 0;
  const pump = async () => {
    while (!host.live.size && !stop) await new Promise((r) => setTimeout(r, 5));
    const t0 = performance.now();
    for (let n = 0; !stop; n++) {
      const due = t0 + (n * 1000) / fps; const wait = due - performance.now();
      if (wait > 1) await new Promise((r) => setTimeout(r, wait - 1)); else if (wait < -20) late++;
      const au = aus[n % aus.length]!;
      host.pushVideo('h264s', [{ data: au.data, key: au.key, pts: n }]); sent++;
    }
  };
  const pumping = pump();
  const ctx = await browser.newContext({ viewport: { width: 1300, height: 760 } }); const page = await ctx.newPage(); await page.goto(pageUrl);
  const cfg = { idUrl: host.idUrl, relayUrl: host.relayUrl, hostId: host.hostId, serverKey: host.serverKey, password: host.password, mode: 'view' };
  const first = await page.evaluate((c) => (window as any).perf.start(c), cfg) as any;
  await new Promise((r) => setTimeout(r, 2000)); // settle
  const i0 = await page.evaluate(() => (window as any).perf.mark()); const c0 = await page.evaluate(() => (window as any).perf.counts()); const s0 = sent;
  const probe = await page.evaluate((ms) => (window as any).perf.probe(ms), SECONDS * 1000) as any;
  const c1 = await page.evaluate(() => (window as any).perf.counts());
  const frames = await page.evaluate((i) => (window as any).perf.framesSince(i), i0) as number[][];
  const secs = probe.ms / 1000; const gaps = frames.slice(1).map((f, i) => f[0]! - frames[i]![0]!);
  const row = {
    sentFps: (sent - s0) / secs, decodedFps: (c1.frames - c0.frames) / secs, paintedFps: (c1.painted - c0.painted) / secs, droppedFrames: c1.dropped - c0.dropped,
    rafFps: probe.raf / secs, decodeMs: summary(frames.map((f) => f[2]!)), maxGapMs: Math.max(0, ...gaps), longTasks: probe.long, longTaskMs: probe.longMs, maxLongTaskMs: probe.maxLong,
    mbit: ((c1.bytes - c0.bytes) * 8) / secs / 1e6, lateSends: late, codec: first.info.codec, firstFrameMs: first.clickToFirstFrame,
  };
  results.runs[`${SIZE}@${fps}`] = row; log(`fps ${fps}`, JSON.stringify(row));
  stop = true; await pumping; await page.evaluate(() => (window as any).perf.stop()); await ctx.close(); await host.close();
}
writeFileSync(`${OUT}/results.json`, JSON.stringify(results, null, 1));
await browser.close(); web.close(); process.exit(0);
