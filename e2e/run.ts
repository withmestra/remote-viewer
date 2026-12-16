// SPDX-License-Identifier: AGPL-3.0-only
// The hosted page against a fake host, in real Chrome, with the real headers. Modes: shots (every state, 1280 and 390, light and dark, axe on each),
// perf (page load to first frame), probe (what the page requests, and that no fragment survives).
import { chromium, type Page } from 'playwright-core';
import { createServer, type Server } from 'node:http';
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync, mkdirSync, writeFileSync, readdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import { FakeHost } from '../test/fakeHost.js';
import { makeTicket } from '../test/ticketHelper.js';
// @ts-expect-error plain .mjs
import { headersFor } from '../page/headers.mjs';

const MODE = process.argv[2] ?? 'shots';
const OUT = process.env.E2E_OUT ?? '.scratch/shots';
const AXE = process.env.AXE_JS ?? `${process.env.HOME}/dev/mestra-site/node_modules/axe-core/axe.min.js`;
const THEME_DIR = process.env.PAGE_DIST ?? 'dist-page';
mkdirSync(OUT, { recursive: true }); mkdirSync('.scratch', { recursive: true });

// ---- a real H.264 test stream (ffmpeg), looped by the fake host
function accessUnits(file: string) {
  const b = readFileSync(file); const starts: number[] = [];
  for (let i = 0; i + 4 < b.length; i++) if (b[i] === 0 && b[i + 1] === 0 && (b[i + 2] === 1 || (b[i + 2] === 0 && b[i + 3] === 1))) { starts.push(i); i += b[i + 2] === 1 ? 2 : 3; }
  const nal = (i: number) => b[i + (b[i + 2] === 1 ? 3 : 4)]! & 31;
  const aus: { data: Uint8Array; key: boolean }[] = []; let cur: number[] = [];
  const flush = (end: number) => { if (!cur.length) return; aus.push({ data: b.subarray(cur[0], end), key: cur.some((s) => nal(s) === 5) }); cur = []; };
  for (const s of starts) { if (nal(s) === 9) flush(s); cur.push(s); }
  flush(b.length); return aus;
}
const FPS = 30;
const stream = (size: string) => {
  const f = size.endsWith('.h264') ? size : `.scratch/page-${size}.h264`;
  if (!existsSync(f)) execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', `testsrc2=size=${size}:rate=${FPS}:duration=4`, '-c:v', 'libx264', '-preset', 'veryfast', '-tune', 'zerolatency', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-crf', '30',
  '-x264-params', `aud=1:repeat-headers=1:keyint=${FPS * 2}:min-keyint=${FPS * 2}:scenecut=0:bframes=0`, '-f', 'h264', f]);
  return accessUnits(f);
};
const SIZE = process.env.RIG_SIZE ?? '1280x720';
const STREAMS: Record<string, { data: Uint8Array; key: boolean }[]> = {};
const aus = (size: string) => (STREAMS[size] ??= stream(size));

// ---- one rig: a fake host, and the page served beside it with the real headers and a config naming only that host
const types: Record<string, string> = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
interface Rig { host: FakeHost; base: string; cfg: any; close(): Promise<void>; pump: { stop: boolean }; requests: string[]; }
async function rig(o: { dist?: string; configFails?: boolean; relays?: string[]; pump?: boolean; size?: string; maxFrames?: number } = {}): Promise<Rig> {
  const AUS = aus(o.size ?? SIZE);
  const host = await new FakeHost().ready(); host.greedyH265 = false; host.frame = { data: AUS[0]!.data, key: true, pts: 0 };
  const dist = o.dist ?? THEME_DIR;
  const cfg = JSON.parse(readFileSync(join(dist, 'config.json'), 'utf8'));
  cfg.product = process.env.E2E_PRODUCT ?? 'Remote'; cfg.operator = cfg.operator ?? 'the service';
  cfg.relays = [{ idUrl: host.idUrl, relayUrl: host.relayUrl, serverKey: host.serverKey }];
  cfg.returnOrigins = ['https://app.example.org'];
  cfg.links.support = 'https://example.org/support';
  const requests: string[] = [];
  const headers = headersFor(cfg);
  const web: Server = createServer((q, r) => {
    const u = (q.url ?? '/').split('?')[0]!; requests.push(q.url ?? '');
    if (u === '/config.json') { if (o.configFails) { r.writeHead(404); r.end(); return; } r.writeHead(200, { ...headers, 'content-type': 'application/json' }); r.end(JSON.stringify(cfg)); return; }
    const f = join(dist, u === '/' ? 'index.html' : u);
    if (u.includes('..') || !existsSync(f)) { r.writeHead(404, headers); r.end(); return; }
    r.writeHead(200, { ...headers, 'content-type': types[extname(f)] ?? 'application/octet-stream' }); r.end(readFileSync(f));
  });
  await new Promise<void>((res) => web.listen(0, '127.0.0.1', () => res()));
  // the CSP must allow this host's websockets: they are on another port, so rebuild the headers with them listed (done above through cfg.relays)
  const pump = { stop: false };
  if (o.pump !== false) void (async () => {
    while (!host.live.size && !pump.stop) await new Promise((r) => setTimeout(r, 5));
    const t0 = performance.now();
    for (let n = 0; !pump.stop && n < (o.maxFrames ?? Infinity); n++) {
      const wait = t0 + (n * 1000) / FPS - performance.now(); if (wait > 1) await new Promise((r) => setTimeout(r, wait - 1));
      const au = AUS[n % AUS.length]!; host.pushVideo('h264s', [{ data: au.data, key: au.key, pts: n }]);
    }
  })();
  return { host, cfg, requests, pump, base: `http://127.0.0.1:${(web.address() as { port: number }).port}/`, close: async () => { pump.stop = true; web.close(); await host.close(); } };
}
let nonce = 100;
function ticket(r: Rig, o: { perms?: number; flags?: number; expires?: number; register?: boolean } = {}) {
  const now = Math.floor(Date.now() / 1000);
  const t = makeTicket({ perms: o.perms ?? 3, flags: o.flags ?? 1, nonce: ++nonce, notBefore: now - 10, expires: o.expires ?? now + 300 });
  if (o.register !== false) r.host.tickets.add(t); return t;
}
const b64u = (b: Uint8Array) => Buffer.from(b).toString('base64url');
function frag(r: Rig, o: Record<string, string | number | undefined> & { ticketOpts?: Parameters<typeof ticket>[1] } = {}) {
  const { ticketOpts, ...rest } = o;
  const p = new URLSearchParams({ ticket: ticket(r, ticketOpts), host: r.host.hostId, mode: 'view', relay: r.host.relayUrl, hostKey: b64u(r.host.hostSign.publicKey), name: 'Kingsway L1 lobby landscape', org: 'Harbour & Vine Outdoor', session: '0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d' });
  for (const [k, v] of Object.entries(rest)) if (v === undefined) p.delete(k); else p.set(k, String(v));
  return p.toString();
}

// ---- scenarios
interface Scenario { name: string; wait: string; end?: string; hash?: (r: Rig) => string | null; setup?: (r: Rig) => void; init?: (p: Page) => Promise<void>; act?: (p: Page, r: Rig) => Promise<void>; configFails?: boolean; harness?: object; pump?: boolean; settle?: number }
const now = () => Math.floor(Date.now() / 1000);
const live = (extra: Record<string, string | number | undefined> = {}) => (r: Rig) => frag(r, { mode: 'control', ends: now() + 3300, limit: 3600, idle: 600, ...extra });
const waitFrame = (p: Page) => p.waitForFunction(() => performance.getEntriesByName('first-frame').length > 0, null, { timeout: 20000 });
const S: Scenario[] = [
  { name: 'connecting', wait: 'connecting', setup: (r) => { r.host.loginDelayMs = 60000; }, hash: (r) => frag(r, { mode: 'view' }) },
  { name: 'approval', wait: 'approval', setup: (r) => { r.host.loginDelayMs = 60000; }, hash: (r) => frag(r, { mode: 'view', approval: 60 }) },
  { name: 'view', wait: 'view', hash: (r) => frag(r, { mode: 'view', ends: now() + 3300, limit: 3600 }), act: waitFrame },
  { name: 'viewonly', wait: 'viewonly', hash: (r) => frag(r, { mode: 'control', ticketOpts: { perms: 1, flags: 0 }, ends: now() + 3300, limit: 3600 }), act: waitFrame },
  { name: 'control-hint', wait: 'control-hint', hash: live(), act: waitFrame },
  { name: 'control', wait: 'control-hint', hash: live({ session: undefined }), act: async (p) => { await waitFrame(p); await p.click('[data-act=got-it]'); await p.waitForFunction(() => document.getElementById('root')!.dataset.state === 'control'); } },
  { name: 'long', wait: 'control-hint', hash: live({ name: 'Kingsway Arcade level 1 north lobby beside the lifts, landscape, facing the food court entrance (replacement unit 2)', org: 'Harbour & Vine Outdoor Advertising and Wayfinding (Australia and New Zealand) Pty Ltd' }), act: waitFrame },
  { name: 'slow', wait: 'control-hint', end: 'slow', hash: live(), act: async (p, r) => { await waitFrame(p); r.pump.stop = true; } },
  { name: 'idle', wait: 'idle', hash: live({ idle: 45 }), act: waitFrame },
  { name: 'limit', wait: 'limit', hash: live({ ends: now() + 100 }), act: waitFrame },
  { name: 'fullscreen', wait: 'control-hint', hash: live(), act: async (p) => { await waitFrame(p); await p.click('[data-act=got-it]'); await p.click('[data-act=fs]'); await p.waitForFunction(() => document.getElementById('root')!.dataset.state === 'fullscreen'); } },
  { name: 'licences', wait: 'view', hash: (r) => frag(r, { mode: 'view' }), act: async (p) => { await waitFrame(p); await p.click('#open-lic'); await p.waitForFunction(() => document.getElementById('root')!.dataset.state === 'licences'); } },
  { name: 'end-confirm', wait: 'view', hash: (r) => frag(r, { mode: 'view' }), act: async (p) => { await waitFrame(p); await p.click('#end'); await p.waitForFunction(() => document.getElementById('root')!.dataset.state === 'end-confirm'); } },
  { name: 'ended-you', wait: 'view', hash: (r) => frag(r, { mode: 'view' }), act: async (p) => { await waitFrame(p); await p.click('#end'); await p.click('[data-act=confirm-end]'); await p.waitForFunction(() => document.getElementById('root')!.dataset.state === 'ended-you'); } },
  { name: 'ended-you-back', wait: 'view', hash: (r) => frag(r, { mode: 'view', back: 'https://app.example.org/screens/123' }), act: async (p) => { await waitFrame(p); await p.click('#end'); await p.click('[data-act=confirm-end]'); await p.waitForFunction(() => document.getElementById('root')!.dataset.state === 'ended-you'); const a = await p.getAttribute('[data-act=back]', 'href'); const t = await p.textContent('[data-act=back]'); if (a !== 'https://app.example.org/screens/123' || !/Back to the screen/.test(t ?? '')) throw new Error(`back link wrong: ${a} ${t}`); } },
  { name: 'ended-screen', wait: 'view', hash: (r) => frag(r, { mode: 'view' }), act: async (p, r) => { await waitFrame(p); r.pump.stop = true; r.host.push({ misc: { close_reason: 'ended at the screen' } }); await p.waitForFunction(() => document.getElementById('root')!.dataset.state === 'ended-screen'); } },
  { name: 'ended-idle', wait: 'ended-idle', hash: live({ idle: 2 }), act: async (p) => { await p.waitForFunction(() => document.getElementById('root')!.dataset.state === 'ended-idle', null, { timeout: 15000 }); } },
  { name: 'ended-limit', wait: 'ended-limit', hash: live({ ends: now() + 2, limit: 3600, idle: undefined }) },
  { name: 'err-lost', wait: 'control-hint', end: 'err-lost', hash: live(), act: async (p, r) => { await waitFrame(p); r.pump.stop = true; for (const s of r.host.sockets) s.terminate(); } },
  { name: 'err-declined', wait: 'err-declined', setup: (r) => { r.host.loginRefusal = 'No permission'; }, hash: (r) => frag(r, { mode: 'view' }) },
  { name: 'err-noanswer', wait: 'err-noanswer', setup: (r) => { r.host.loginDelayMs = 60000; }, hash: (r) => frag(r, { mode: 'view', approval: 1 }) },
  { name: 'err-unreachable', wait: 'err-unreachable', setup: (r) => { r.host.mode = 'offline'; }, hash: (r) => frag(r, { mode: 'view' }) },
  { name: 'err-identity', wait: 'err-identity', hash: (r) => frag(r, { mode: 'view', hostKey: b64u(new Uint8Array(32).fill(5)) }), act: async (_p, r) => { if (r.host.logins.length || r.host.ticketLogins.length) throw new Error('the ticket was sent to a host with the wrong key'); } },
  { name: 'err-used', wait: 'err-used', hash: (r) => frag(r, { mode: 'view', ticketOpts: { register: false } }) },
  { name: 'err-used-reload', wait: 'view', end: 'err-used', hash: (r) => frag(r, { mode: 'view' }), act: async (p) => { await waitFrame(p); await p.reload(); await p.waitForFunction(() => document.getElementById('root')!.dataset.state === 'err-used'); } },
  { name: 'err-expired', wait: 'err-expired', hash: (r) => frag(r, { mode: 'view', ticketOpts: { expires: now() - 600 } }) },
  { name: 'err-nolink', wait: 'err-nolink', hash: () => null },
  { name: 'err-badlink', wait: 'err-badlink', hash: () => 'ticket=abc&host=1&mode=view' },
  { name: 'err-relay', wait: 'err-relay', hash: (r) => frag(r, { mode: 'view', relay: 'wss://evil.example/ws/relay' }) },
  { name: 'err-browser', wait: 'err-browser', hash: (r) => frag(r, { mode: 'view' }), init: (p) => p.addInitScript(() => { delete (window as any).VideoDecoder; }) },
  { name: 'err-config', wait: 'err-config', configFails: true, hash: (r) => frag(r, { mode: 'view' }) },
  { name: 'more-open', wait: 'control-hint', hash: live(), act: async (p) => { await waitFrame(p); await p.click('[data-act=got-it]'); await p.click('[data-act=more]'); await p.waitForSelector('#more:popover-open'); } },
  { name: 'actual-size', wait: 'control-hint', hash: live(), act: async (p) => { await waitFrame(p); await p.click('[data-act=got-it]'); await p.click('[data-act=more]'); await p.click('[data-act=size]'); await p.waitForFunction(() => document.getElementById('stage')!.dataset.size === 'actual'); } },
  { name: 'reconnecting', wait: 'reconnecting', harness: { phase: 'live', mode: 'control', name: 'Kingsway L1 lobby landscape', org: 'Harbour & Vine Outdoor', elapsed: 252, limit: 3600, reconnecting: { attempt: 2, of: 5, left: 24 } } },
];

const axeSrc = existsSync(AXE) ? readFileSync(AXE, 'utf8') : '';
let axeRuns = 0, axePasses = 0;
const state = (p: Page) => p.evaluate(() => document.getElementById('root')!.dataset.state);

async function runShot(browser: import('playwright-core').Browser, sc: Scenario, w: number, theme: 'light' | 'dark', findings: string[]) {
  const r = await rig({ configFails: sc.configFails, dist: sc.harness ? '.scratch/harness-dist' : undefined, pump: sc.pump });
  try {
    sc.setup?.(r);
    const ctx = await browser.newContext({ viewport: { width: w, height: w > 600 ? 800 : 780 }, colorScheme: theme, reducedMotion: 'reduce', permissions: [] });
    const p = await ctx.newPage(); await sc.init?.(p);
    const errors: string[] = []; p.on('pageerror', (e) => errors.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    const url = sc.harness ? `${r.base}?m=${encodeURIComponent(JSON.stringify(sc.harness))}` : r.base + (sc.hash ? (() => { const h = sc.hash!(r); return h === null ? '' : `#${h}`; })() : '');
    await p.goto(url);
    try { await p.waitForFunction((s) => document.getElementById('root')!.dataset.state === s, sc.wait, { timeout: 30000 }); } catch (e) { findings.push(`${sc.name} ${w} ${theme}: wanted ${sc.wait}, page is in ${await state(p)}`); await p.screenshot({ path: `${OUT}/FAIL-${sc.name}-${w}-${theme}.png` }); throw e; }
    await sc.act?.(p, r);
    if (sc.end) await p.waitForFunction((x) => document.getElementById('root')!.dataset.state === x, sc.end, { timeout: 20000 });
    await p.waitForTimeout(sc.settle ?? 350);
    const got = await state(p);
    await p.screenshot({ path: `${OUT}/viewer--${sc.name}--${w}-${theme}.png` });
    if (axeSrc) {
      await p.evaluate(axeSrc);
      const res = await p.evaluate(() => (window as any).axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })) as any;
      axeRuns++; axePasses += res.passes.length;
      for (const v of res.violations) for (const n of v.nodes) findings.push(`${sc.name} ${w} ${theme}: ${v.id} ${n.target.join(' ')} ${(n.any[0]?.message ?? '').slice(0, 120)}`);
    }
    if (errors.length && !sc.configFails) findings.push(`${sc.name} ${w} ${theme}: page errors: ${errors.slice(0, 3).join(' | ')}`);
    await ctx.close();
    return got;
  } finally { await r.close(); }
}

const browser = await chromium.launch({ channel: process.env.RD_CHANNEL ?? 'chrome', headless: true });
if (MODE === 'shots') {
  // the harness dist: the page's files with the harness bundle in place of viewer.js
  mkdirSync('.scratch/harness-dist', { recursive: true });
  for (const f of readdirSync(THEME_DIR, { withFileTypes: true }).filter((x) => x.isFile() && x.name !== 'viewer.js').map((x) => x.name)) writeFileSync(`.scratch/harness-dist/${f}`, readFileSync(join(THEME_DIR, f)));
  writeFileSync('.scratch/harness-dist/viewer.js', readFileSync('.scratch/harness/viewer.js'));
  const only = process.env.ONLY?.split(','); const findings: string[] = []; const done: string[] = [];
  const list = S.filter((s) => !only || only.includes(s.name));
  for (const w of [1280, 390]) for (const theme of ['light', 'dark'] as const) {
    await Promise.all(list.map(async (sc) => { try { const got = await runShot(browser, sc, w, theme, findings); done.push(`${sc.name} ${w} ${theme} -> ${got}`); } catch (e) { findings.push(`${sc.name} ${w} ${theme}: FAILED ${(e as Error).message.split('\n')[0]}`); } }));
  }
  console.log(`${done.length} screenshots in ${OUT}`);
  console.log(findings.length ? `findings (${findings.length}):\n${[...new Set(findings)].join('\n')}` : `axe WCAG 2.2 AA (${axeRuns} runs, ${axePasses} rule passes): no violations; no page errors`);
} else if (MODE === 'perf') {
  const N = Number(process.env.PERF_N ?? 20); const rows: number[][] = [];
  for (let i = 0; i < N; i++) {
    const r = await rig();
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } }); const p = await ctx.newPage();
    await p.goto(r.base + '#' + frag(r, { mode: 'view' }), { waitUntil: 'commit' });
    await waitFrame(p);
    const t = await p.evaluate(() => { const n = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming; return [performance.getEntriesByName('first-frame')[0]!.startTime, n.domContentLoadedEventEnd, n.responseEnd, performance.getEntriesByType('paint').find((e) => e.name === 'first-contentful-paint')?.startTime ?? 0]; });
    rows.push(t); await ctx.close(); await r.close();
  }
  const q = (k: number, f: number) => { const a = rows.map((x) => x[k]!).sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.floor(a.length * f))]!.toFixed(0); };
  console.log(`runs ${N}  first frame p50 ${q(0, .5)} ms  p95 ${q(0, .95)} ms  | first paint p50 ${q(3, .5)} ms | DOMContentLoaded p50 ${q(1, .5)} ms | html responseEnd p50 ${q(2, .5)} ms`);
} else if (MODE === 'lag') {
  // Does the browser decoder hold frames back? Send exactly K frames at 30 fps (key first), stop, and count how many were drawn.
  // A stream whose SPS declares no reordering (x264 zerolatency) against one with no VUI at all (a hardware/Media Foundation style SPS).
  const K = 30;
  for (const [label, file] of [['SPS declares no reordering (x264 zerolatency)', '.scratch/x-aud.h264'], ['SPS has no VUI at all (hardware-encoder style)', '.scratch/page-vt.h264']] as const) {
    const r = await rig({ size: file, maxFrames: K }); const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } }); const p = await ctx.newPage();
    await p.addInitScript(() => { (window as any).__draws = 0; const o = CanvasRenderingContext2D.prototype.drawImage; (CanvasRenderingContext2D.prototype as any).drawImage = function (...a: any[]) { (window as any).__draws++; return (o as any).apply(this, a); }; });
    await p.goto(r.base + '#' + frag(r, { mode: 'view' })); await waitFrame(p); await p.waitForTimeout(2500);
    const draws = await p.evaluate(() => (window as any).__draws as number);
    console.log(`${label}: sent ${K}, drawn ${draws}, held back ${K - draws}`);
    await ctx.close(); await r.close();
  }
} else if (MODE === 'click') {
  // Where a click lands on the screen, for a landscape and a portrait screen, fitted and full screen: the canvas box must be exactly the picture.
  for (const size of ['1280x720', '720x1280']) for (const [w, h] of [[1280, 800], [390, 780]]) {
    const r = await rig({ size }); const ctx = await browser.newContext({ viewport: { width: w, height: h } }); const p = await ctx.newPage();
    await p.goto(r.base + '#' + frag(r, { mode: 'control' })); await waitFrame(p); await p.click('[data-act=got-it]');
    for (const fs of [false, true]) {
      if (fs) { await p.click('[data-act=fs]'); await p.waitForFunction(() => document.getElementById('root')!.hasAttribute('data-fs')); await p.waitForTimeout(300); }
      const box = (await p.locator('#screen').boundingBox())!; const [sw, sh] = size.split('x').map(Number) as [number, number];
      r.host.received.length = 0;
      const fx = 0.25, fy = 0.75; await p.mouse.move(box.x + box.width * fx, box.y + box.height * fy); await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(300);
      const m = r.host.received.map((x: any) => x.mouse_event).filter(Boolean).at(-1) as { x: number; y: number } | undefined;
      const ratio = (box.width / box.height) / (sw / sh);
      console.log(`${size} viewport ${w}x${h}${fs ? ' full screen' : ''}: canvas ${box.width.toFixed(0)}x${box.height.toFixed(0)} (aspect vs stream ${ratio.toFixed(3)}), click at 25%/75% reached the screen at ${m ? `${m.x},${m.y} (want ${Math.floor(sw * fx)},${Math.floor(sh * fy)})` : 'nothing'}`);
      if (fs) { await p.keyboard.press('Escape'); await p.evaluate(() => document.exitFullscreen()); }
    }
    await ctx.close(); await r.close();
  }
} else if (MODE === 'keys') {
  // Keyboard: every control reachable, a dialog keeps focus inside and returns it, Escape twice leaves the picture, Ctrl+Alt+Del and clipboard only in control.
  const r = await rig(); const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } }); const p = await ctx.newPage();
  await p.goto(r.base + '#' + frag(r, { mode: 'control' })); await waitFrame(p);
  const id = () => p.evaluate(() => { const a = document.activeElement as HTMLElement; return a?.dataset?.act ?? a?.dataset?.m ?? a?.id ?? a?.tagName; });
  const order: string[] = []; await p.keyboard.press('Tab');
  for (let i = 0; i < 12; i++) { order.push(String(await id())); await p.keyboard.press('Tab'); }
  console.log('tab order:', order.join(' > '));
  await p.focus('#screen'); await p.keyboard.press('Escape'); await p.keyboard.press('Escape');
  console.log('after Escape twice, focus is on:', await id());
  await p.click('#open-lic'); const inside = await p.evaluate(() => document.getElementById('card')!.contains(document.activeElement)); await p.keyboard.press('Escape');
  console.log('licences dialog focus inside:', inside, '| after Escape focus on:', await id(), '| dialog open:', await p.evaluate(() => !document.getElementById('over')!.hidden));
  await p.click('[data-m=view]');
  console.log('view mode: ctrl-alt-del button present:', await p.locator('[data-act=ctrl-alt-del]').count(), '| clipboard button:', await p.locator('[data-act=clipboard]').count());
  await p.click('[data-m=control]');
  console.log('control mode: ctrl-alt-del buttons:', await p.locator('[data-act=ctrl-alt-del]').count(), '| clipboard button:', await p.locator('[data-act=clipboard]').count());
  await r.close();
} else if (MODE === 'probe') {
  const r = await rig(); const ctx = await browser.newContext(); const p = await ctx.newPage();
  const reqs: string[] = []; p.on('request', (q) => reqs.push(q.url().replace(/ticket=[^&]*/, 'ticket=...')));
  await p.goto(r.base + '#' + frag(r, { mode: 'view' })); await waitFrame(p);
  const after = await p.evaluate(() => ({ href: location.href, hash: location.hash, hist: history.length, referrerPolicy: document.querySelector('meta[name=referrer]')?.getAttribute('content'), ls: localStorage.length, ss: sessionStorage.length, cookie: document.cookie, logo: (() => { const i = document.getElementById('logo') as HTMLImageElement; return [i.getAttribute('src'), i.hidden, i.naturalWidth, JSON.stringify(i.getBoundingClientRect())]; })() }));
  console.log(JSON.stringify({ requests: reqs, after, hostSawTicketOnce: r.host.ticketLogins.length }, null, 1));
  await r.close();
}
await browser.close(); process.exit(0);
