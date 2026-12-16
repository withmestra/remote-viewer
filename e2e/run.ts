// SPDX-License-Identifier: AGPL-3.0-only
// The hosted page against a fake host, in real Chrome, with the real headers. Modes: shots (every state, 1280 and 390, light and dark, axe on each),
// perf (page load to first frame), probe (what the page requests, and that no fragment survives).
import { chromium, firefox, webkit, type Page } from 'playwright-core';
import { createServer, type Server } from 'node:http';
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync, mkdirSync, writeFileSync, readdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import { FakeHost } from '../test/fakeHost.js';
import { hbb } from '../src/proto.js';
import { makeTicket } from '../test/ticketHelper.js';
import { SIGN_PUBLIC, signDetails } from '../test/page/vectors.js';
import { ticketHash } from '../page/src/signed.js';
// @ts-expect-error plain .mjs
import { headersFor } from '../page/headers.mjs';

const MODE = process.argv[2] ?? 'shots';
const OUT = process.env.E2E_OUT ?? '.scratch/shots';
const AXE = process.env.AXE_JS ?? 'node_modules/axe-core/axe.min.js';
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
async function rig(o: { unsigned?: boolean; dist?: string; configFails?: boolean; relays?: string[]; pump?: boolean; size?: string; maxFrames?: number } = {}): Promise<Rig> {
  const AUS = aus(o.size ?? SIZE);
  const host = await new FakeHost().ready(); host.greedyH265 = false; host.frame = { data: AUS[0]!.data, key: true, pts: 0 };
  const dist = o.dist ?? THEME_DIR;
  const cfg = JSON.parse(readFileSync(join(dist, 'config.json'), 'utf8'));
  cfg.product = process.env.E2E_PRODUCT ?? 'Remote'; cfg.operator = cfg.operator ?? 'the service';
  cfg.relays = [{ idUrl: host.idUrl, relayUrl: host.relayUrl, serverKey: host.serverKey }];
  cfg.returnOrigins = ['https://app.example.org'];
  if (o.unsigned) cfg.allowUnsigned = true; else cfg.linkKeys = [{ id: 'e2e', key: SIGN_PUBLIC }];
  cfg.links.support = 'https://example.org/support';
  cfg.links.hostBuilds = [{ version: '1.5.5', commit: 'abcdef0123456789abcdef0123456789abcdef01', source: 'source/host/1.5.5-abcdef0.tar.gz', licences: 'source/host/1.5.5-abcdef0-LICENCES.txt' }]; cfg.links.hostVersions = 'source/host/versions.txt';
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
function frag(r: Rig, o: Record<string, string | number | undefined> & { ticketOpts?: Parameters<typeof ticket>[1]; unsigned?: boolean; origin?: string } = {}) {
  const { ticketOpts, unsigned, origin, ...rest } = o;
  const p = new URLSearchParams({ ticket: ticket(r, ticketOpts), host: r.host.hostId, mode: 'view', relay: r.host.relayUrl, hostKey: b64u(r.host.hostSign.publicKey), name: 'Kingsway L1 lobby landscape', org: 'Harbour & Vine Outdoor', session: '0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d' });
  for (const [k, v] of Object.entries(rest)) if (v === undefined) p.delete(k); else p.set(k, String(v));
  if (unsigned) return p.toString();
  // A signed link, as the server makes it: only ticket, details and sig; the details carry the facts and are bound to this origin and this ticket.
  const d: Record<string, unknown> = { v: 1, host: p.get('host'), hostKey: p.get('hostKey'), relay: p.get('relay'), mode: p.get('mode'), origin: origin ?? new URL(r.base).origin, ticketHash: ticketHash(p.get('ticket')!) };
  for (const k of ['name', 'org', 'session', 'back']) if (p.get(k)) d[k] = p.get(k);
  for (const k of ['ends', 'limit', 'idle', 'approval']) if (p.get(k)) d[k] = Number(p.get(k));
  const bytes = Buffer.from(JSON.stringify(d));
  return `ticket=${p.get('ticket')}&details=${bytes.toString('base64url')}&sig=${signDetails(bytes)}`;
}

// ---- scenarios
interface Scenario { size?: [number, number]; name: string; wait: string; end?: string; hash?: (r: Rig) => string | null; setup?: (r: Rig) => void; init?: (p: Page) => Promise<void>; act?: (p: Page, r: Rig) => Promise<void>; configFails?: boolean; unsigned?: boolean; harness?: object; pump?: boolean; settle?: number }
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
  { name: 'licences-error', wait: 'err-badlink', end: 'licences', hash: () => 'ticket=abc&host=1&mode=view', act: async (p) => { await p.click('#open-lic'); } },
  { name: 'licences-connecting', wait: 'connecting', end: 'licences', setup: (r) => { r.host.loginDelayMs = 60000; }, hash: (r) => frag(r, { mode: 'view' }), act: async (p) => { await p.click('#open-lic'); } },
  { name: 'end-confirm', wait: 'view', hash: (r) => frag(r, { mode: 'view' }), act: async (p) => { await waitFrame(p); await p.click('#end'); await p.waitForFunction(() => document.getElementById('root')!.dataset.state === 'end-confirm'); } },
  { name: 'ended-you', wait: 'view', hash: (r) => frag(r, { mode: 'view' }), act: async (p) => { await waitFrame(p); await p.click('#end'); await p.click('[data-act=confirm-end]'); await p.waitForFunction(() => document.getElementById('root')!.dataset.state === 'ended-you'); } },
  { name: 'ended-you-back', wait: 'view', hash: (r) => frag(r, { mode: 'view', back: 'https://app.example.org/screens/123' }), act: async (p) => { await waitFrame(p); await p.click('#end'); await p.click('[data-act=confirm-end]'); await p.waitForFunction(() => document.getElementById('root')!.dataset.state === 'ended-you'); const a = await p.getAttribute('[data-act=back]', 'href'); const t = await p.textContent('[data-act=back]'); if (a !== 'https://app.example.org/screens/123' || !/Back to the screen/.test(t ?? '')) throw new Error(`back link wrong: ${a} ${t}`); } },
  { name: 'ended-screen', wait: 'view', hash: (r) => frag(r, { mode: 'view' }), act: async (p, r) => { await waitFrame(p); r.pump.stop = true; r.host.push({ misc: { close_reason: 'Closed by operator' } }); await p.waitForFunction(() => document.getElementById('root')!.dataset.state === 'ended-screen'); } },
  { name: 'ended-idle', wait: 'ended-idle', hash: live({ idle: 2 }), act: async (p) => { await p.waitForFunction(() => document.getElementById('root')!.dataset.state === 'ended-idle', null, { timeout: 15000 }); } },
  { name: 'ended-limit', wait: 'ended-limit', hash: live({ ends: now() + 2, limit: 3600, idle: undefined }) },
  { name: 'err-lost', wait: 'control-hint', end: 'err-lost', hash: live(), act: async (p, r) => { await waitFrame(p); r.pump.stop = true; for (const s of r.host.sockets) s.terminate(); } },
  { name: 'err-declined', wait: 'err-declined', setup: (r) => { r.host.loginRefusal = 'No permission'; }, hash: (r) => frag(r, { mode: 'view' }) },
  { name: 'err-noanswer', wait: 'err-noanswer', setup: (r) => { r.host.loginDelayMs = 60000; }, hash: (r) => frag(r, { mode: 'view', approval: 1 }) },
  { name: 'err-unreachable', wait: 'err-unreachable', setup: (r) => { r.host.mode = 'offline'; }, hash: (r) => frag(r, { mode: 'view' }) },
  { name: 'err-busy', wait: 'err-busy', setup: (r) => { r.host.mode = 'busy'; }, hash: (r) => frag(r, { mode: 'view' }) },
  { name: 'err-identity', wait: 'err-identity', hash: (r) => frag(r, { mode: 'view', hostKey: b64u(new Uint8Array(32).fill(5)) }), act: async (_p, r) => { if (r.host.logins.length || r.host.ticketLogins.length) throw new Error('the ticket was sent to a host with the wrong key'); } },
  { name: 'err-refused', wait: 'err-refused', hash: (r) => frag(r, { mode: 'view', ticketOpts: { register: false } }) },
  { name: 'err-nopicture', wait: 'err-nopicture', pump: false, setup: (r) => { r.host.refreshAnswers = 0; }, hash: (r) => frag(r, { mode: 'view' }), settle: 600 },
  { name: 'err-used-reload', wait: 'view', end: 'err-used', hash: (r) => frag(r, { mode: 'view' }), act: async (p) => { await waitFrame(p); await p.reload(); await p.waitForFunction(() => document.getElementById('root')!.dataset.state === 'err-used'); } },
  { name: 'err-expired', wait: 'err-expired', hash: (r) => frag(r, { mode: 'view', ticketOpts: { expires: now() - 600 } }) },
  { name: 'test-link', wait: 'view', unsigned: true, hash: (r) => frag(r, { mode: 'view', unsigned: true }), act: waitFrame },
  { name: 'err-unsigned', wait: 'err-unsigned', hash: (r) => frag(r, { mode: 'view', unsigned: true }) },
  { name: 'err-untrusted', wait: 'err-untrusted', hash: (r) => frag(r, { mode: 'view', origin: 'https://evil.example' }), act: async (_p, r) => { if (r.host.rendezvous.length) throw new Error('a socket was used for an untrusted link'); } },
  { name: 'err-nolink', wait: 'err-nolink', hash: () => null },
  { name: 'err-badlink', wait: 'err-badlink', hash: () => 'ticket=abc&host=1&mode=view' },
  { name: 'err-relay', wait: 'err-relay', hash: (r) => frag(r, { mode: 'view', relay: 'wss://evil.example/ws/relay' }) },
  { name: 'err-browser', wait: 'err-browser', hash: (r) => frag(r, { mode: 'view' }), init: (p) => p.addInitScript(() => { delete (window as any).VideoDecoder; }) },
  { name: 'err-config', wait: 'err-config', configFails: true, hash: (r) => frag(r, { mode: 'view' }) },
  { name: 'shortcuts-open', wait: 'control-hint', hash: live(), act: async (p) => { await waitFrame(p); await p.click('[data-act=got-it]'); await p.click('[data-act=shortcuts]'); await p.waitForSelector('#shortcuts:popover-open'); } },
  { name: 'shortcuts-short', wait: 'control-hint', size: [844, 390], hash: live(), act: async (p) => { await waitFrame(p); await p.click('[data-act=got-it]'); await p.click('[data-act=shortcuts]'); await p.waitForSelector('#shortcuts:popover-open'); } },
  { name: 'shortcuts-fs', wait: 'control-hint', hash: live(), act: async (p) => { await waitFrame(p); await p.click('[data-act=got-it]'); await p.click('[data-act=fs]'); await p.waitForSelector('[data-act=shortcuts-fs]'); await p.click('[data-act=shortcuts-fs]'); await p.waitForSelector('#shortcuts:popover-open'); } },
  { name: 'switcher', wait: 'control-hint', hash: live(), act: async (p) => { await waitFrame(p); await p.click('[data-act=got-it]'); await p.click('[data-act=shortcuts]'); await p.click('#shortcuts [data-act=sc-alt-tab]'); await p.waitForSelector('#switcher:not([hidden])'); } },
  { name: 'more-open', wait: 'control-hint', hash: live(), act: async (p) => { await waitFrame(p); await p.click('[data-act=got-it]'); await p.click('[data-act=more]'); await p.waitForSelector('#more:popover-open'); } },
  { name: 'actual-size', wait: 'control-hint', hash: live(), act: async (p) => { await waitFrame(p); await p.click('[data-act=got-it]'); await p.click('[data-act=more]'); await p.click('[data-act=size]'); await p.waitForFunction(() => document.getElementById('stage')!.dataset.size === 'actual'); } },
  { name: 'reconnecting', wait: 'reconnecting', harness: { phase: 'live', mode: 'control', name: 'Kingsway L1 lobby landscape', org: 'Harbour & Vine Outdoor', elapsed: 252, limit: 3600, reconnecting: { attempt: 2, of: 5, left: 24 } } },
];

const axeSrc = existsSync(AXE) ? readFileSync(AXE, 'utf8') : '';
let axeRuns = 0, axePasses = 0;
// Never skip axe silently: a missing file once read as "0 runs, no violations". Shots mode needs it (AXE_JS=<path to axe.min.js>); `fixes` and the other modes may pass AXE_JS=x to skip.
if (MODE === 'shots' && !axeSrc) { console.error(`axe-core not found at ${AXE}: set AXE_JS to axe.min.js (the shots run refuses to report a pass without it)`); process.exit(2); }
const state = (p: Page) => p.evaluate(() => document.getElementById('root')!.dataset.state);

async function runShot(browser: import('playwright-core').Browser, sc: Scenario, w: number, theme: 'light' | 'dark', findings: string[]) {
  const r = await rig({ unsigned: sc.unsigned, configFails: sc.configFails, dist: sc.harness ? '.scratch/harness-dist' : undefined, pump: sc.pump });
  try {
    sc.setup?.(r);
    const ctx = await browser.newContext({ viewport: sc.size ? { width: sc.size[0], height: sc.size[1] } : { width: w, height: w > 600 ? 800 : 780 }, colorScheme: theme, reducedMotion: 'reduce', permissions: [] });
    const p = await ctx.newPage(); await sc.init?.(p);
    const errors: string[] = []; p.on('pageerror', (e) => errors.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    const url = sc.harness ? `${r.base}?m=${encodeURIComponent(JSON.stringify(sc.harness))}` : r.base + (sc.hash ? (() => { const h = sc.hash!(r); return h === null ? '' : `#${h}`; })() : '');
    await p.goto(url);
    try { await p.waitForFunction((s) => document.getElementById('root')!.dataset.state === s, sc.wait, { timeout: 30000 }); } catch (e) { findings.push(`${sc.name} ${w} ${theme}: wanted ${sc.wait}, page is in ${await state(p)}`); await p.screenshot({ path: `${OUT}/FAIL-${sc.name}-${w}-${theme}.png` }); throw e; }
    await sc.act?.(p, r);
    if (sc.end) await p.waitForFunction((x) => document.getElementById('root')!.dataset.state === x, sc.end, { timeout: 20000 });
    await p.waitForTimeout(sc.settle ?? 350);
    const got = await state(p);
    await p.screenshot({ path: `${OUT}/viewer--${sc.name}--${sc.size ? sc.size.join('x') : w}-${theme}.png` });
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

const ENGINE = process.env.ENGINE ?? 'chrome';
const browser = ENGINE === 'firefox' ? await firefox.launch({ headless: true }) : ENGINE === 'webkit' ? await webkit.launch({ headless: true }) : await chromium.launch({ channel: process.env.RD_CHANNEL ?? 'chrome', headless: true });
if (MODE === 'shots') {
  // the harness dist: the page's files with the harness bundle in place of viewer.js
  mkdirSync('.scratch/harness-dist', { recursive: true });
  for (const f of readdirSync(THEME_DIR, { withFileTypes: true }).filter((x) => x.isFile() && x.name !== 'viewer.js').map((x) => x.name)) writeFileSync(`.scratch/harness-dist/${f}`, readFileSync(join(THEME_DIR, f)));
  writeFileSync('.scratch/harness-dist/viewer.js', readFileSync('.scratch/harness/viewer.js'));
  const only = process.env.ONLY?.split(','); const findings: string[] = []; const done: string[] = [];
  const list = S.filter((s) => !only || only.includes(s.name));
  for (const w of [1280, 390]) for (const theme of ['light', 'dark'] as const) {
    await Promise.all(list.filter((sc) => !sc.size || w === 1280).map(async (sc) => { try { const got = await runShot(browser, sc, w, theme, findings); done.push(`${sc.name} ${w} ${theme} -> ${got}`); } catch (e) { findings.push(`${sc.name} ${w} ${theme}: FAILED ${(e as Error).message.split('\n')[0]}`); } }));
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
} else if (MODE === 'fixes') {
  // The review's fixes, in real Chrome against the fake host: each check names what must hold; a failure exits 1.
  const fails: string[] = []; const ok = (c: boolean, msg: string) => { console.log(`${c ? 'PASS' : 'FAIL'}  ${msg}`); if (!c) fails.push(msg); };
  const stateOf = (p: Page) => p.evaluate(() => document.getElementById('root')!.dataset.state);
  const waitState = (p: Page, s: string, timeout = 8000) => p.waitForFunction((x) => document.getElementById('root')!.dataset.state === x, s, { timeout });
  const open = async (r: Rig, hash: string, w = 1280, init?: (pg: Page) => unknown) => { const ctx = await browser.newContext({ viewport: { width: w, height: 800 } }); ctx.setDefaultTimeout(6000); const p = await ctx.newPage(); if (init) await init(p); await p.goto(`${r.base}#${hash}`); return { ctx, p }; };
  const keyEvents = (r: Rig) => r.host.received.filter((m: any) => m.key_event).length;
  const typeAndCount = async (p: Page, r: Rig) => { const before = keyEvents(r); await p.keyboard.type('a'); await p.waitForTimeout(150); return keyEvents(r) - before; };
  const buttons = (r: Rig) => r.host.received.map((m: any) => m.mouse_event).filter((e: any) => e && (e.mask & 7) !== 0 && (e.mask & 7) !== 3).map((e: any) => ((e.mask & 7) === 1 ? 'down' : 'up'));

  // C1: Cancel stops the session at every stage, including the login.
  try {
  for (const stage of ['id', 'request', 'key', 'login'] as const) {
    const r = await rig({ pump: false }); const t = frag(r, { mode: 'control' }); const ticketText = new URLSearchParams(t).get('ticket')!;
    if (stage === 'login') r.host.loginDelayMs = 2500; else r.host.holdMs[stage] = 2500;
    const reached = new Promise<void>((res) => { r.host.onStage = (s) => { if (s === stage) res(); }; });
    const { ctx, p } = await open(r, t); await reached; await p.click('#cancel'); await waitState(p, 'ended-you');
    await p.waitForTimeout(3500);
    ok(await stateOf(p) === 'ended-you', `C1 cancel at the ${stage} step: the page says ended and stays so`);
    ok(r.host.live.size === 0 && r.host.sockets.size === 0, `C1 cancel at the ${stage} step: the host has no live session and no open socket`);
    if (stage !== 'login') ok(r.host.logins.length === 0 && r.host.tickets.has(ticketText), `C1 cancel at the ${stage} step: the ticket was never sent`);
    else ok(r.host.ticketLogins.length === 0, 'C1 cancel during the login: the screen never accepted the session');
    await ctx.close(); await r.close();
  }

  } catch (e) { ok(false, `C1: Cance threw: ${(e as Error).message.split('\n')[0]}`); }

  // C2 + I4: the keyboard follows a click on the picture and every toolbar button; buttons are never left held.
  try {
  {
    const r = await rig(); const { ctx, p } = await open(r, frag(r, { mode: 'control' })); await waitFrame(p);
    await p.click('[data-act=got-it]');
    await p.locator('#screen').click(); ok(await typeAndCount(p, r) >= 2, 'C2 click the picture, type: the keys reach the screen');
    await p.click('[data-m=view]'); await p.click('[data-m=control]'); ok(await typeAndCount(p, r) >= 2, 'C2 after View then Control: typing works without clicking the picture');
    await p.click('[data-act=shortcuts]'); await p.click('#shortcuts [data-act=sc-ctrl-alt-del]'); ok(await typeAndCount(p, r) >= 2, 'C2 after Ctrl+Alt+Del: typing works');
    await p.click('[data-act=fs]'); await p.waitForFunction(() => document.getElementById('root')!.hasAttribute('data-fs')); ok(await typeAndCount(p, r) >= 2, 'C2 after full screen: typing works');
    await p.keyboard.press('Escape'); await p.evaluate(() => document.exitFullscreen()); await p.waitForTimeout(300);
    await p.locator('#screen').click(); ok(await typeAndCount(p, r) >= 2, 'C2 after leaving full screen and clicking the picture: typing works');

    const box = (await p.locator('#screen').boundingBox())!;
    // I4: press on the picture, release over the toolbar (outside the picture)
    r.host.received.length = 0; await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await p.mouse.down(); await p.mouse.move(box.x + box.width / 2, 20); await p.mouse.up(); await p.waitForTimeout(200);
    ok(buttons(r).join() === 'down,up', `I4 release outside the picture still sends the button up (${buttons(r).join() || 'nothing'})`);
    // blur while held
    r.host.received.length = 0; await p.mouse.move(box.x + 50, box.y + 50); await p.mouse.down(); await p.evaluate(() => (document.getElementById('screen') as HTMLElement).blur()); await p.waitForTimeout(200);
    ok(buttons(r).join() === 'down,up', `I4 blur while a button is held releases it (${buttons(r).join() || 'nothing'})`); await p.mouse.up();
    // tab hidden while held
    r.host.received.length = 0; await p.locator('#screen').click({ position: { x: 5, y: 5 }, delay: 0 }); r.host.received.length = 0;
    await p.mouse.move(box.x + 60, box.y + 60); await p.mouse.down();
    await p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }); await p.waitForTimeout(200);
    ok(buttons(r).join() === 'down,up', `I4 tab hidden while a button is held releases it (${buttons(r).join() || 'nothing'})`); await p.mouse.up();
    await p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true }); });
    // switching to View while held
    r.host.received.length = 0; await p.mouse.move(box.x + 70, box.y + 70); await p.mouse.down(); await p.evaluate(() => (document.querySelector('[data-m=view]') as HTMLElement).click()); await p.waitForTimeout(200);
    ok(buttons(r).join() === 'down,up', `I4 switching to View while a button is held releases it (${buttons(r).join() || 'nothing'})`); await p.mouse.up();
    // ending while held
    await p.click('[data-m=control]'); r.host.received.length = 0; await p.mouse.move(box.x + 80, box.y + 80); await p.mouse.down();
    await p.evaluate(() => (document.getElementById('end') as HTMLElement).click()); await p.waitForTimeout(100);
    await p.evaluate(() => (document.querySelector('[data-act=confirm-end]') as HTMLElement).click()); await p.waitForTimeout(300);
    ok(buttons(r).join() === 'down,up', `I4 ending the session while a button is held releases it first (${buttons(r).join() || 'nothing'})`);
    await ctx.close(); await r.close();
  }

  } catch (e) { ok(false, `C2 + I4: threw: ${(e as Error).message.split('\n')[0]}`); }

  // I9: a new link in a tab that is already open is taken in, removed from the address, and starts afresh.
  try {
  {
    const r = await rig(); const { ctx, p } = await open(r, frag(r, { mode: 'view', ticketOpts: { register: false } }));
    await waitState(p, 'err-refused');
    const second = frag(r, { mode: 'view' }); const secondTicket = new URLSearchParams(second).get('ticket')!;
    await p.evaluate((h) => { location.hash = h; }, second);
    await waitState(p, 'view', 30000); await waitFrame(p).catch(() => {});
    ok(await p.evaluate(() => location.hash === '' && !location.href.includes('ticket')), 'I9 the new link leaves the address at once');
    ok(r.host.ticketLogins.includes(secondTicket), 'I9 the new link opened a session');
    // and over a live session
    const third = frag(r, { mode: 'view' }); const thirdTicket = new URLSearchParams(third).get('ticket')!;
    const before = r.host.live.size;
    await p.evaluate((h) => { location.hash = h; }, third);
    await p.waitForFunction(() => document.getElementById('root')!.dataset.state === 'view', null, { timeout: 30000 });
    await p.waitForTimeout(800);
    ok(r.host.ticketLogins.includes(thirdTicket) && r.host.live.size === before, `I9 over a live session: the old session ends and one new one runs (live ${before} -> ${r.host.live.size})`);
    ok(await p.evaluate(() => location.hash === ''), 'I9 over a live session: the address is clean');
    await ctx.close(); await r.close();
  }

  } catch (e) { ok(false, `I9: threw: ${(e as Error).message.split('\n')[0]}`); }

  // I5: the end time runs from the login, and no picture within 15 s is a clear failure.
  try {
  {
    const r = await rig({ pump: false }); r.host.refreshAnswers = 0;
    const { ctx, p } = await open(r, frag(r, { mode: 'view', ends: now() + 4, limit: 3600 }));
    await waitState(p, 'ended-limit', 12000).catch(() => {});
    ok(await stateOf(p) === 'ended-limit', `I5 the end time passes before any picture: the session ends (page is in ${await stateOf(p)})`);
    ok(r.host.live.size === 0, 'I5 the host has no session left');
    await ctx.close(); await r.close();
    const r2 = await rig({ pump: false }); r2.host.refreshAnswers = 0;
    const o2 = await open(r2, frag(r2, { mode: 'view' }));
    await waitState(o2.p, 'err-nopicture', 25000).catch(() => {});
    ok(await stateOf(o2.p) === 'err-nopicture', `I5 no picture within 15 s: a clear message (page is in ${await stateOf(o2.p)})`);
    await o2.ctx.close(); await r2.close();
  }

  } catch (e) { ok(false, `I5: threw: ${(e as Error).message.split('\n')[0]}`); }

  // I7: Source and licences works in every state.
  try {
  for (const [label, mk] of [['connecting', async () => { const r = await rig({ pump: false }); r.host.loginDelayMs = 60000; return { r, hash: frag(r, { mode: 'view' }), want: 'connecting' }; }],
    ['an error', async () => { const r = await rig(); return { r, hash: 'ticket=abc&host=1&mode=view', want: 'err-badlink' }; }],
    ['no link', async () => { const r = await rig(); return { r, hash: '', want: 'err-nolink' }; }],
    ['settings that failed to load', async () => { const r = await rig({ configFails: true }); return { r, hash: frag(r, { mode: 'view' }), want: 'err-config' }; }],
    ['ended', async () => { const r = await rig(); return { r, hash: frag(r, { mode: 'view' }), want: 'view' }; }]] as const) {
    const { r, hash, want } = await mk(); const { ctx, p } = await open(r, hash); await waitState(p, want);
    if (label === 'ended') { await waitFrame(p); await p.click('#end'); await p.click('[data-act=confirm-end]'); await waitState(p, 'ended-you'); }
    await p.click('#open-lic'); await waitState(p, 'licences', 5000).catch(() => {});
    const links = await p.locator('#card a').count();
    ok(await stateOf(p) === 'licences' && links >= 2, `I7 the licences dialog opens over ${label} (${links} links)`);
    await p.keyboard.press('Escape'); await ctx.close(); await r.close();
  }
  } catch (e) { ok(false, `I7: threw: ${(e as Error).message.split('\n')[0]}`); }


  // N1: a new link in the same tab starts from a clean state: nothing of the old session shows or runs.
  try {
    const r = await rig(); r.host.hostname = 'Old screen'; const { ctx, p } = await open(r, frag(r, { mode: 'view', name: 'Old name', ends: now() + 3, limit: 600 }));
    await waitFrame(p); await waitState(p, 'ended-limit', 12000);
    r.host.hostname = 'New screen'; r.host.loginDelayMs = 2500;
    await p.evaluate((h) => { location.hash = h; }, frag(r, { mode: 'view', name: 'New name', ends: undefined, limit: undefined }));
    await waitState(p, 'connecting'); await p.waitForTimeout(300);
    const org = await p.locator('#org').textContent(); const nm = await p.locator('#name').textContent();
    ok(!/Old/.test(`${org} ${nm}`) && nm === 'New name', `N1 while the new link connects, nothing of the old session shows ("${nm}" / "${org}")`);
    await waitState(p, 'view', 8000); await p.waitForTimeout(1800);
    ok(await stateOf(p) === 'view', `N1 a new link without ends is not ended by the old session's limit (page is in ${await stateOf(p)})`);
    ok(/Screen reports: New screen/.test(await p.locator('#org').textContent() ?? ''), 'N1 the screen name shown is the new screen\'s');
    await ctx.close(); await r.close();
  } catch (e) { ok(false, `N1 threw: ${(e as Error).message.split('\n')[0]}`); }

  // C2 remainder: the keyboard returns to the picture after Actual size, Send my clipboard and End then Keep going.
  try {
    const r = await rig(); const { ctx, p } = await open(r, frag(r, { mode: 'control' })); await waitFrame(p); await p.click('[data-act=got-it]');
    const onPicture = () => p.evaluate(() => document.activeElement?.id === 'screen');
    await p.click('[data-act=more]'); await p.click('[data-act=size]'); ok(await onPicture(), 'C2 after Actual size the picture has the keyboard'); ok(await typeAndCount(p, r) >= 2, 'C2 after Actual size typing reaches the screen');
    await p.click('[data-act=more]'); await p.click('[data-act=clipboard]'); ok(await onPicture(), 'C2 after Send my clipboard the picture has the keyboard');
    await p.click('#end'); await p.click('[data-act=keep]'); ok(await onPicture(), 'C2 after End then Keep going the picture has the keyboard'); ok(await typeAndCount(p, r) >= 2, 'C2 after Keep going typing reaches the screen');
    await ctx.close(); await r.close();
  } catch (e) { ok(false, `C2 remainder threw: ${(e as Error).message.split('\n')[0]}`); }

  // C2, every button: after each control that leaves the session live in Control, the picture has the keyboard and typing reaches the screen.
  try {
    const r = await rig(); const { ctx, p } = await open(r, frag(r, { mode: 'control', idle: 40 })); await waitFrame(p); await p.click('[data-act=got-it]');
    const onPicture = () => p.evaluate(() => document.activeElement?.id === 'screen');
    const check = async (label: string) => { await p.waitForTimeout(80); ok(await onPicture() && await typeAndCount(p, r) >= 2, `C2 ${label}: the picture has the keyboard and typing reaches the screen`); };
    await p.waitForSelector('[data-act=stay]', { timeout: 6000 }).catch(() => {});
    if (await p.locator('[data-act=stay]').count()) { await p.click('[data-act=stay]'); await check('Stay connected'); } else ok(false, 'C2 the idle warning never showed');
    const openMore = async () => { if (!(await p.locator('#more:popover-open').count())) await p.click('[data-act=more]'); await p.waitForSelector('#more:popover-open'); };
    for (const act of ['task-manager', 'run', 'explorer', 'desktop', 'settings', 'alt-f4', 'lock', 'windows', 'ctrl-alt-del'] as const) { await p.click('[data-act=shortcuts]'); await p.click(`#shortcuts [data-act=sc-${act}]`); await check(`shortcut ${act}`); }
    await p.click('[data-act=shortcuts]'); await p.click('#shortcuts [data-act=sc-alt-tab]'); await p.click('[data-act=sw-done]'); await check('Switch window, Choose');
    await openMore(); await p.click('#more [data-act=size]'); await check('Actual size'); await openMore(); await p.click('#more [data-act=size]'); await check('Fit to window');
    await openMore(); await p.keyboard.press('Escape'); await check('closing the More menu with Escape');
    await openMore(); await p.mouse.click(600, 400); await check('closing the More menu with a click away');
    await p.click('#open-lic'); await p.click('[data-act=close]'); await check('closing Source and licences');
    await p.click('#open-lic'); await p.keyboard.press('Escape'); await check('closing Source and licences with Escape');
    await p.click('[data-m=view]'); await p.click('[data-m=control]'); await check('View then Control');
    await p.click('[data-act=fs]'); await p.waitForFunction(() => document.getElementById('root')!.hasAttribute('data-fs')); await check('full screen'); await p.click('[data-act=leave]'); await p.waitForTimeout(400); await check('Leave full screen');
    await p.click('#end'); await p.click('[data-act=keep]'); await check('Keep going');
    await ctx.close(); await r.close();
  } catch (e) { ok(false, `C2 every button threw: ${(e as Error).message.split('\n')[0]}`); }

  // Shortcuts: every item sends the keys it names, every key it presses is released, the switcher steps and lets go, and View has no menu.
  try {
    const r = await rig(); const { ctx, p } = await open(r, frag(r, { mode: 'control', idle: 600 })); await waitFrame(p); await p.click('[data-act=got-it]');
    const events = () => r.host.received.map((m: any) => m.key_event).filter(Boolean) as any[];
    const CK = (n: string) => (hbb.ControlKey as any)[n];
    const run = async (id: string) => { const from = events().length; await p.click('[data-act=shortcuts]'); await p.click(`#shortcuts [data-act=sc-${id}]`); await p.waitForTimeout(120); return events().slice(from); };
    const balanced = (evs: any[]) => { const d = new Map<string, number>(); for (const e of evs) { const k = `${e.control_key ?? ''}/${e.chr ?? ''}`; d.set(k, (d.get(k) ?? 0) + (e.down ? 1 : -1)); } return [...d.values()].every((v) => v === 0); };
    const want: Record<string, { key: string; mods: string[] }> = { 'task-manager': { key: 'Escape', mods: ['Control', 'Shift'] }, run: { key: 'chr:r', mods: ['Meta'] }, explorer: { key: 'chr:e', mods: ['Meta'] }, desktop: { key: 'chr:d', mods: ['Meta'] }, settings: { key: 'chr:i', mods: ['Meta'] }, lock: { key: 'chr:l', mods: ['Meta'] }, 'alt-f4': { key: 'F4', mods: ['Alt'] } };
    for (const [id, w] of Object.entries(want)) {
      const evs = await run(id); const main = evs.find((e: any) => e.down && (w.key.startsWith('chr:') ? e.chr === w.key.charCodeAt(4) : e.control_key === CK(w.key)));
      ok(!!main && w.mods.every((m) => main.modifiers.includes(CK(m))) && balanced(evs) && evs.every((e: any) => e.control_key !== CK('LockScreen')), `shortcut ${id}: the keys it names are sent with their modifiers, every key released, never the lock-screen key`);
    }
    const win = await run('windows'); ok(win.length === 2 && win[0].control_key === CK('Meta') && win[0].down && !win[1].down, 'shortcut Start menu: Windows key down and up');
    const cad = await run('ctrl-alt-del'); ok(cad.length === 1 && cad[0].control_key === CK('CtrlAltDel'), 'shortcut Ctrl+Alt+Del: the host\'s own key');
    const a1 = await run('alt-tab'); ok(await p.locator('#switcher:not([hidden])').count() === 1 && a1.some((e: any) => e.control_key === CK('Alt') && e.down) && !a1.some((e: any) => e.control_key === CK('Alt') && !e.down), 'Switch window: Alt stays down and the switcher shows');
    const from = events().length; await p.click('[data-act=sw-next]'); await p.click('[data-act=sw-next]'); await p.click('[data-act=sw-prev]'); await p.waitForTimeout(120);
    const steps = events().slice(from); ok(steps.filter((e: any) => e.control_key === CK('Tab') && e.down).length === 3, 'Switch window: Next, Next, Previous step three times');
    ok(steps.filter((e: any) => e.control_key === CK('Tab') && e.down).every((e: any) => e.modifiers.includes(CK('Alt'))), 'Switch window: every step carries the held Alt');
    await p.keyboard.press('Tab'); await p.waitForTimeout(100); const tabKey = events().at(-2); ok(tabKey?.control_key === CK('Tab') && tabKey.modifiers.includes(CK('Alt')), 'Switch window: a typed Tab steps with Alt held');
    const f2 = events().length; await p.keyboard.press('Enter'); await p.waitForTimeout(120); const fin = events().slice(f2);
    if (fin.length !== 1) console.log('DBG fin', JSON.stringify(fin.map((e: any) => [e.control_key, e.chr, e.down, e.modifiers])));
    ok(fin.length === 1 && fin[0].control_key === CK('Alt') && !fin[0].down && await p.locator('#switcher:not([hidden])').count() === 0, 'Switch window: Enter lets go of Alt (and is not sent) and the switcher closes');
    await run('alt-tab'); const f3 = events().length; await p.keyboard.press('Escape'); await p.waitForTimeout(120); const esc = events().slice(f3);
    ok(esc.some((e: any) => e.control_key === CK('Escape') && e.down) && esc.at(-1).control_key === CK('Alt') && !esc.at(-1).down, 'Switch window: Esc cancels, is sent, and lets go of Alt');
    await run('alt-tab'); const f4 = events().length; await p.locator('#screen').click(); await p.waitForTimeout(120);
    ok(events().slice(f4).some((e: any) => e.control_key === CK('Alt') && !e.down), 'Switch window: a click on the picture lets go of Alt first');
    await run('alt-tab'); const f5 = events().length; await p.click('[data-m=view]'); await p.waitForTimeout(150);
    ok(events().slice(f5).some((e: any) => e.control_key === CK('Alt') && !e.down) && await p.locator('#switcher:not([hidden])').count() === 0, 'Switch window: handing control back lets go of Alt and closes the switcher');
    await p.click('[data-m=control]'); await run('alt-tab'); const f6 = events().length; await p.click('#end'); await p.waitForTimeout(250);
    ok(events().slice(f6).some((e: any) => e.control_key === CK('Alt') && !e.down), 'Switch window: ending the session lets go of Alt first');
    await ctx.close(); await r.close();
  } catch (e) { ok(false, `shortcuts threw: ${(e as Error).message.split('\n').slice(0, 14).join(' | ')}`); }
  try {
    const r = await rig(); const { ctx, p } = await open(r, frag(r, { mode: 'view' })); await waitFrame(p);
    ok(await p.locator('[data-act=shortcuts]').count() === 0 && await p.locator('#shortcuts').count() === 0, 'View mode: no Shortcuts menu');
    await ctx.close(); await r.close();
  } catch (e) { ok(false, `view shortcuts threw: ${(e as Error).message.split('\n')[0]}`); }

  // S4/item 6/S3: the menu scrolls in short windows, is reachable in full screen, and the switcher bar goes when the connection drops.
  try {
    for (const [w, h, zoom] of [[844, 390, 1], [1280, 800, 2], [390, 600, 1]] as const) {
      const r = await rig(); const ctx = await browser.newContext({ viewport: { width: Math.round(w / zoom), height: Math.round(h / zoom) } }); ctx.setDefaultTimeout(6000); const p = await ctx.newPage();
      await p.goto(`${r.base}#${frag(r, { mode: 'control', idle: 600 })}`); await waitFrame(p); await p.click('[data-act=got-it]'); await p.click('[data-act=shortcuts]'); await p.waitForSelector('#shortcuts:popover-open');
      const m = await p.evaluate(() => { const e = document.getElementById('shortcuts')!; const b = e.getBoundingClientRect(); return { top: b.top, bottom: b.bottom, vh: innerHeight, scrolls: e.scrollHeight > e.clientHeight, oy: getComputedStyle(e).overflowY }; });
      ok(m.bottom <= m.vh + 0.5 && m.top >= 0 && (m.oy === 'auto' || !m.scrolls), `S4 menu at ${w}x${h} (zoom ${zoom}): inside the window (bottom ${Math.round(m.bottom)} of ${m.vh}), scrolls when it must`);
      await p.locator('#shortcuts [data-act=sc-lock]').scrollIntoViewIfNeeded(); const lk = await p.locator('#shortcuts [data-act=sc-lock]').boundingBox();
      ok(!!lk && lk.y >= 0 && lk.y + lk.height <= m.vh + 1, `S4 Lock can be reached by scrolling at ${w}x${h} (zoom ${zoom})`);
      await ctx.close(); await r.close();
    }
  } catch (e) { ok(false, `S4 threw: ${(e as Error).message.split('\n').slice(0, 3).join(' | ')}`); }
  try {
    const r = await rig(); const { ctx, p } = await open(r, frag(r, { mode: 'control', idle: 600 })); await waitFrame(p); await p.click('[data-act=got-it]');
    await p.click('[data-act=fs]'); await p.waitForSelector('[data-act=shortcuts-fs]'); await p.click('[data-act=shortcuts-fs]'); await p.waitForSelector('#shortcuts:popover-open');
    const box = await p.evaluate(() => { const b = document.getElementById('shortcuts')!.getBoundingClientRect(), s = document.getElementById('screen')!.getBoundingClientRect(); return { menuTop: b.top, picBottom: s.bottom, picTop: s.top, picW: s.width, vw: innerWidth, menuL: b.left, menuR: b.right }; });
    ok(box.menuL >= 0 && box.menuR <= box.vw, 'Full screen: the Shortcuts menu opens from the pill and is inside the window');
    await p.click('#shortcuts [data-act=sc-run]'); await p.waitForTimeout(150);
    ok(await p.evaluate(() => document.activeElement?.id === 'screen'), 'Full screen: after a shortcut the picture has the keyboard');
    await ctx.close(); await r.close();
  } catch (e) { ok(false, `Full screen menu threw: ${(e as Error).message.split('\n').slice(0, 3).join(' | ')}`); }
  try {
    const r = await rig(); const { ctx, p } = await open(r, frag(r, { mode: 'control', idle: 600 })); await waitFrame(p); await p.click('[data-act=got-it]');
    await p.click('[data-act=shortcuts]'); await p.click('#shortcuts [data-act=sc-alt-tab]'); await p.waitForSelector('#switcher:not([hidden])');
    await p.evaluate(() => (document.getElementById('screen') as HTMLElement).blur()); await p.waitForTimeout(120);
    ok(await p.locator('#switcher:not([hidden])').count() === 0, 'S3 losing focus closes the switcher bar (Alt is let go)');
    await p.click('[data-act=shortcuts]'); await p.click('#shortcuts [data-act=sc-alt-tab]'); await p.waitForSelector('#switcher:not([hidden])');
    await p.click('[data-act=shortcuts]'); await p.waitForTimeout(150);
    ok(await p.locator('#switcher:not([hidden])').count() === 0, 'S3 opening the Shortcuts menu closes the switcher bar');
    await p.keyboard.press('Escape'); await p.click('[data-act=shortcuts]'); await p.click('#shortcuts [data-act=sc-alt-tab]'); await p.waitForSelector('#switcher:not([hidden])');
    for (const s of [...r.host.sockets]) (s as any).terminate();
    await p.waitForFunction(() => !!document.querySelector('[data-state^=err], [data-state=reconnecting], #root[data-state*=lost]') || document.getElementById('switcher')!.hidden, null, { timeout: 8000 }).catch(() => {});
    await p.waitForTimeout(400);
    ok(await p.locator('#switcher:not([hidden])').count() === 0, 'S3 a dropped connection removes the switcher bar');
    await ctx.close(); await r.close();
  } catch (e) { ok(false, `S3 threw: ${(e as Error).message.split('\n').slice(0, 3).join(' | ')}`); }
  // The host is told when the viewer ends the session itself, once and before the connection closes; a drop sends nothing.
  try {
    for (const how of ['End', 'tab', 'drop'] as const) {
      const r = await rig(); const { ctx, p } = await open(r, frag(r, { mode: 'control', idle: 600 })); await waitFrame(p); await p.click('[data-act=got-it]');
      if (how === 'End') { await p.click('#end'); await p.click('[data-act=confirm-end], [data-act=end-now], #card [data-act=end]').catch(() => {}); }
      else if (how === 'tab') await p.close({ runBeforeUnload: true });
      else for (const s of [...r.host.sockets]) (s as any).terminate();
      await new Promise((x) => setTimeout(x, 700));
      const want = how === 'drop' ? [] : ['Closed by the viewer'];
      ok(JSON.stringify(r.host.closeReasons) === JSON.stringify(want) && (how === 'drop' || r.host.events[0] === 'reason'), `Close reason (${how}): ${JSON.stringify(r.host.closeReasons)} ${how === 'drop' ? 'none sent on a drop' : 'sent once, before the connection closed'}`);
      await ctx.close().catch(() => {}); await r.close();
    }
  } catch (e) { ok(false, `Close reason threw: ${(e as Error).message.split('\n').slice(0, 3).join(' | ')}`); }
  // Closing the tab with a mouse button and a key held: both are released first, then the reason (mouse- ... REASON).
  try {
    const r = await rig(); const { ctx, p } = await open(r, frag(r, { mode: 'control', idle: 600 })); await waitFrame(p); await p.click('[data-act=got-it]');
    const box = (await p.locator('#screen').boundingBox())!; await p.mouse.move(box.x + 40, box.y + 40); await p.mouse.down(); await p.keyboard.down('a'); await p.waitForTimeout(200);
    await p.close({ runBeforeUnload: true }); await new Promise((x) => setTimeout(x, 800));
    const seq = r.host.received.map((m: any) => (m.mouse_event ? (((m.mouse_event.mask ?? 0) & 7) === 1 ? 'mouse+' : ((m.mouse_event.mask ?? 0) & 7) === 2 ? 'mouse-' : '') : m.key_event ? (m.key_event.down ? 'key+' : 'key-') : m.misc?.close_reason ? 'REASON' : '')).filter(Boolean);
    const last = seq.filter((x: string) => x !== 'mouse+' && x !== 'key+');
    ok(seq.at(-1) === 'REASON' && seq.includes('mouse-') && seq.includes('key-') && seq.filter((x: string) => x === 'REASON').length === 1, `Leaving with a button and a key held [${ENGINE}]: ${seq.join(' ')}`);
    void last; await ctx.close().catch(() => {}); await r.close();
  } catch (e) { ok(false, `Leaving held threw: ${(e as Error).message.split('\n').slice(0, 3).join(' | ')}`); }
  // Keyboard only: the Shortcuts menu opens from the keyboard, items are reached by Tab and run by Enter, Escape closes it and the picture has the keyboard again.
  try {
    const r = await rig(); const { ctx, p } = await open(r, frag(r, { mode: 'control', idle: 600 })); await waitFrame(p); await p.click('[data-act=got-it]');
    await p.focus('[data-act=shortcuts]'); await p.keyboard.press('Enter'); await p.waitForSelector('#shortcuts:popover-open'); await p.waitForTimeout(80);
    ok(await p.evaluate(() => document.activeElement?.closest('#shortcuts') !== null), 'Shortcuts by keyboard: the menu takes the focus when it opens');
    const from = r.host.received.filter((m: any) => m.key_event).length;
    await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); const name = await p.evaluate(() => (document.activeElement as HTMLElement)?.dataset.act);
    await p.keyboard.press('Enter'); await p.waitForTimeout(150);
    ok(name === 'sc-windows' && r.host.received.filter((m: any) => m.key_event).length - from === 2, `Shortcuts by keyboard: Tab twice reaches "${name}" and Enter sends it`);
    ok(await p.evaluate(() => document.activeElement?.id === 'screen'), 'Shortcuts by keyboard: after a shortcut the picture has the keyboard');
    await p.focus('[data-act=shortcuts]'); await p.keyboard.press('Enter'); await p.waitForSelector('#shortcuts:popover-open'); await p.keyboard.press('Escape'); await p.waitForTimeout(100);
    ok(await p.evaluate(() => document.activeElement?.id === 'screen'), 'Shortcuts by keyboard: Escape closes the menu and the picture has the keyboard');
    await ctx.close(); await r.close();
  } catch (e) { ok(false, `shortcuts by keyboard threw: ${(e as Error).message.split('\n').slice(0, 3).join(' | ')}`); }
  // Full screen in control asks the browser to keep keys (Keyboard Lock) and lets go on leaving, handing back and ending.
  try {
    const r = await rig(); const { ctx, p } = await open(r, frag(r, { mode: 'control', idle: 600 }), 1280, (pg) => pg.addInitScript(() => { const w = window as any; w.__kl = []; Object.defineProperty(navigator, 'keyboard', { configurable: true, value: { lock: async () => { w.__kl.push('lock'); }, unlock: () => { w.__kl.push('unlock'); } } }); }));
    await waitFrame(p); await p.click('[data-act=got-it]');
    await p.click('[data-act=fs]'); await p.waitForFunction(() => (window as any).__kl.includes('lock'), null, { timeout: 4000 }).catch(() => {});
    ok(await p.evaluate(() => (window as any).__kl.includes('lock')), 'Keyboard Lock: asked for when full screen starts in control');
    await p.click('[data-act=leave]'); await p.waitForTimeout(300);
    ok(await p.evaluate(() => (window as any).__kl.at(-1) === 'unlock'), 'Keyboard Lock: let go when full screen ends');
    await ctx.close(); await r.close();
  } catch (e) { ok(false, `keyboard lock threw: ${(e as Error).message.split('\n').slice(0, 3).join(' | ')}`); }

  // COMBOS=1: what the viewer sends for typed combinations (Chrome, synthetic key events: proves the translation, not what a browser keeps for itself).
  if (process.env.COMBOS) {
    const r = await rig(); const { ctx, p } = await open(r, frag(r, { mode: 'control', idle: 600 })); await waitFrame(p); await p.click('[data-act=got-it]'); await p.locator('#screen').click();
    const names = Object.fromEntries(Object.entries(hbb.ControlKey).map(([k, v]) => [v, k]));
    for (const combo of process.env.COMBOS!.includes('+') ? process.env.COMBOS!.split(',') : ['Control+c', 'Control+Alt+Delete', 'Control+Shift+Escape', 'Alt+Tab', 'Alt+F4', 'Meta+r', 'Meta+l', 'Meta+d', 'Meta+e', 'Meta+i', 'Control+w', 'Control+t', 'Control+Tab', 'F5', 'F11', 'Escape', 'PrintScreen', 'Control+Escape']) {
      const from = r.host.received.filter((m: any) => m.key_event).length;
      await p.evaluate(() => { (window as any).__dp = []; document.getElementById('screen')!.addEventListener('keydown', (e) => (window as any).__dp.push(e.defaultPrevented), { once: false }); });
      await await p.locator('#screen').click(); await p.waitForTimeout(750); const from2 = r.host.received.filter((m: any) => m.key_event).length;
      await p.keyboard.press(combo); await p.waitForTimeout(120);
      const ev = r.host.received.filter((m: any) => m.key_event).slice(from2).map((m: any) => m.key_event);
      console.log(`COMBO ${combo.padEnd(22)} -> ${ev.map((e: any) => `${e.down ? '+' : '-'}${e.control_key !== undefined && e.control_key !== null && e.chr === 0 || e.control_key ? names[e.control_key] : String.fromCharCode(e.chr)}${e.modifiers?.length ? '[' + e.modifiers.map((x: number) => names[x]).join('+') + ']' : ''}`).join(' ') || '(nothing sent)'}`);
    }
    await ctx.close(); await r.close();
  }
  // N2: View pressed while a paste waits for the clipboard prompt leaves no key held on the screen, which obeys "ignore input".
  try {
    const r = await rig(); const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } }); ctx.setDefaultTimeout(6000);
    await ctx.addInitScript(() => { Object.defineProperty(navigator.clipboard, 'readText', { value: () => new Promise(() => {}), configurable: true }); });
    const p = await ctx.newPage(); await p.goto(`${r.base}#${frag(r, { mode: 'control' })}`); await waitFrame(p); await p.click('[data-act=got-it]');
    await p.locator('#screen').click(); r.host.received.length = 0;
    await p.keyboard.down('Control'); await p.keyboard.down('v'); await p.waitForTimeout(150);
    await p.evaluate(() => (document.querySelector('[data-m=view]') as HTMLElement).click()); await p.waitForTimeout(300);
    const downs = r.host.received.filter((m: any) => m.key_event?.down === true).length, ups = r.host.received.filter((m: any) => m.key_event && m.key_event.down === false).length;
    ok(downs > 0 && downs === ups && r.host.ignoreInput, `N2 every key pressed is released before the screen ignores input (${downs} down, ${ups} up, ignored ${r.host.ignored.length})`);
    await ctx.close(); await r.close();
  } catch (e) { ok(false, `N2 threw: ${(e as Error).message.split('\n')[0]}`); }

  // The relay's "too many requests" (text, failure 0) is its own message, not "the screen didn't answer"; one request only, nothing retried.
  for (const [mode, want, label] of [['busy', /Please wait a minute[\s\S]*too many attempts to connect[\s\S]*R-105/, 'too many requests'], ['offline', /The screen didn't answer[\s\S]*R-104/, 'a screen that is offline']] as const) {
    try {
      const r = await rig(); r.host.mode = mode; const { ctx, p } = await open(r, frag(r, { mode: 'view' })); await waitState(p, mode === 'busy' ? 'err-busy' : 'err-unreachable', 8000);
      const t = (await p.locator('#card').textContent()) ?? ''; ok(want.test(t), `relay refusal: ${label} says the right thing`);
      ok(r.host.rendezvous.filter((x) => x.punch_hole_request).length === 1, `relay refusal: ${label} is not retried`);
      await ctx.close(); await r.close();
    } catch (e) { ok(false, `relay refusal ${mode} threw: ${(e as Error).message.split('\n')[0]}`); }
  }

  // I8: "exact" only when the screen reports the full commit it runs (platform_additions.mestra_commit) and that commit is published; "uncommitted" never is.
  const PUB = 'abcdef0123456789abcdef0123456789abcdef01';
  for (const [reported, want] of [[PUB, /exact source, commit abcdef012345/], ['', /can't be confirmed/], ['1'.repeat(40), /not among the published ones/], ['uncommitted', /uncommitted changes/]] as const) {
    try {
      const r = await rig(); r.host.hostCommit = reported; const { ctx, p } = await open(r, frag(r, { mode: 'view' })); await waitFrame(p); await p.click('#open-lic'); await waitState(p, 'licences', 5000);
      const t = (await p.locator('#card').textContent()) ?? ''; const links = await p.locator('#card a').allTextContents();
      ok(want.test(t) && (want.source.includes('exact') ? links.includes('source') : links.includes('Published versions')), `I8 a screen reporting commit "${reported || 'nothing'}": ${want.source.replace(/\\/g, '')}`);
      ok(!/exact source of what is running/.test(t) && (reported === PUB || !/exact source, commit/.test(t)), 'I8 no false claim of exact source');
      await ctx.close(); await r.close();
    } catch (e) { ok(false, `I8 ${reported} threw: ${(e as Error).message.split('\n')[0]}`); }
  }

  // Item 8: signed links are verified before any socket; unsigned links are refused unless the config allows test links, and then say so.
  try {
    const r = await rig(); const { ctx, p } = await open(r, frag(r, { mode: 'view', origin: 'https://evil.example' })); await waitState(p, 'err-untrusted');
    ok(r.host.rendezvous.length === 0 && r.host.sockets.size === 0, 'Item 8 a link signed for another origin: refused, no socket opened');
    await ctx.close(); await r.close();
    const r2 = await rig(); const o2 = await open(r2, frag(r2, { mode: 'view', unsigned: true })); await waitState(o2.p, 'err-unsigned');
    ok(r2.host.rendezvous.length === 0, 'Item 8 an unsigned link on a production config: refused, no socket opened'); await o2.ctx.close(); await r2.close();
    const r3 = await rig({ unsigned: true }); const o3 = await open(r3, frag(r3, { mode: 'view', unsigned: true })); await waitState(o3.p, 'view');
    ok(await o3.p.locator('#unverified').isVisible(), 'Item 8 an unsigned test link opens and shows "Unverified test link"');
    await o3.ctx.close(); await r3.close();
    const r4 = await rig(); const o4 = await open(r4, frag(r4, { mode: 'view' })); await waitState(o4.p, 'view');
    ok(!(await o4.p.locator('#unverified').isVisible()), 'Item 8 a signed link shows no unverified notice'); await o4.ctx.close(); await r4.close();
  } catch (e) { ok(false, `Item 8 threw: ${(e as Error).message.split('\n')[0]}`); }

  // Idle in View: the page ends a View session after the link's idle time with no activity in this tab; activity keeps it going; the screen's traffic does not count.
  try {
    const r = await rig(); const { ctx, p } = await open(r, frag(r, { mode: 'view', idle: 4 })); await waitFrame(p);
    await waitState(p, 'ended-idle', 12000).catch(() => {});
    ok(await stateOf(p) === 'ended-idle', `Idle in View: no activity for the idle time ends the session although frames keep arriving (page is in ${await stateOf(p)})`);
    ok(r.host.live.size === 0, 'Idle in View: the screen has no session left');
    await ctx.close(); await r.close();
    const r2 = await rig(); const o2 = await open(r2, frag(r2, { mode: 'view', idle: 4 })); await waitFrame(o2.p);
    for (let i = 0; i < 8; i++) { await o2.p.mouse.move(100 + i * 10, 200); await o2.p.waitForTimeout(1000); }
    ok(['view', 'idle'].includes((await stateOf(o2.p)) ?? '') && r2.host.live.size === 1, `Idle in View: mouse activity keeps it going (page is in ${await stateOf(o2.p)}; warning window is always open at idle=4)`);
    await o2.ctx.close(); await r2.close();
  } catch (e) { ok(false, `Idle in View threw: ${(e as Error).message.split('\n')[0]}`); }

  // I6: 10 s of silence is a stall, not an end; the picture comes back when the screen answers.
  try {
    const r = await rig(); const { ctx, p } = await open(r, frag(r, { mode: 'view' })); await waitFrame(p); r.pump.stop = true;
    await waitState(p, 'slow'); await p.waitForTimeout(10000);
    ok(await stateOf(p) === 'slow', `I6 after 10 s of silence the page still waits (page is in ${await stateOf(p)})`);
    r.host.pushTestDelay(1); await p.waitForTimeout(600);
    ok(await stateOf(p) === 'view', `I6 when the screen answers again the page is back (page is in ${await stateOf(p)})`);
    await ctx.close(); await r.close();
  } catch (e) { ok(false, `I6 threw: ${(e as Error).message.split('\n')[0]}`); }

  console.log(fails.length ? `${fails.length} FAILED` : 'all fixes hold');
  await browser.close(); process.exit(fails.length ? 1 : 0);
} else if (MODE === 'probe') {
  const r = await rig(); const ctx = await browser.newContext(); const p = await ctx.newPage();
  const reqs: string[] = []; p.on('request', (q) => reqs.push(q.url().replace(/ticket=[^&]*/, 'ticket=...')));
  await p.goto(r.base + '#' + frag(r, { mode: 'view' })); await waitFrame(p);
  const after = await p.evaluate(() => ({ href: location.href, hash: location.hash, hist: history.length, referrerPolicy: document.querySelector('meta[name=referrer]')?.getAttribute('content'), ls: localStorage.length, ss: sessionStorage.length, cookie: document.cookie, logo: (() => { const i = document.getElementById('logo') as HTMLImageElement; return [i.getAttribute('src'), i.hidden, i.naturalWidth, JSON.stringify(i.getBoundingClientRect())]; })() }));
  console.log(JSON.stringify({ requests: reqs, after, hostSawTicketOnce: r.host.ticketLogins.length }, null, 1));
  await r.close();
}
await browser.close(); process.exit(0);
