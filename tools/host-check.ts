// SPDX-License-Identifier: AGPL-3.0-only
// OPT-IN checks against a real Mestra Remote host through a real relay (not part of `npm test`). Tickets are signed here with a TEST
// key that only a test build of the host trusts. Never clicks or types: every input is a mouse MOVE.
//   RH_ID=wss://../ws/id RH_RELAY=wss://../ws/relay RH_KEY=<server key> RH_HOST=<screen id> RH_HOST_KEY=<43 characters, base64url> RH_SEED=<file: signing seed, base64url>
//   RH_OTHER_SEED=<file> RH_OUT=<dir> node tools/run-host-check.mjs <shot|refusals|viewonly|corners|hold|try|build|first|fps|input|still|watch> [seconds]
// RH_HOST_KEY is read from the host itself over a channel that is not the relay: the viewer refuses anyone who answers with another key.
import nacl from 'tweetnacl';
import { randomBytes, randomUUID } from 'node:crypto';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { chromium, type Page } from 'playwright-core';
import { hbb } from '../src/proto.js';
import { handshake, type HandshakeResult } from '../src/handshake.js';
import { decodeMessage, encodeMessage } from '../src/framing.js';
import { mouseMessage } from '../src/input.js';
import { mbits, SETTLED, traffic, type Got } from './still.js';
import type { CodecSupport } from '../src/codecs.js';
// @ts-expect-error plain .mjs helpers
import { summary } from '../perf/stats.mjs';
// @ts-expect-error plain .mjs helper
import { headersFor } from '../page/headers.mjs';
// @ts-expect-error plain .mjs helper
import { startImpairment } from '../perf/impair.mjs';
import tls from 'node:tls';

const env = (k: string) => process.env[k] ?? (() => { throw new Error(`set ${k}`); })();
const base = { idUrl: env('RH_ID'), relayUrl: env('RH_RELAY'), hostId: env('RH_HOST'), serverKey: env('RH_KEY'), hostKey: env('RH_HOST_KEY') };
if (!/^[A-Za-z0-9_-]{43}$/.test(base.hostKey)) throw new Error('RH_HOST_KEY must be 43 base64url characters');
const out = process.env.RH_OUT ?? '.scratch/host-check'; mkdirSync(out, { recursive: true });
const N = Number(process.env.RH_N ?? '10');
const [cmd, arg] = process.argv.slice(2);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const signer = (f: string) => nacl.sign.keyPair.fromSeed(Uint8Array.from(Buffer.from(readFileSync(f, 'utf8').trim(), 'base64url')));
const uuid = (u: string) => Uint8Array.from(Buffer.from(u.replace(/-/g, ''), 'hex'));

interface Spec { perms?: number; flags?: number; screen?: string; session?: string; from?: number; life?: number; seed?: string }
function mint(t: Spec = {}): string {
  const now = Math.floor(Date.now() / 1000), nb = now + (t.from ?? -5);
  const p = new Uint8Array(83), dv = new DataView(p.buffer);
  p[0] = 2; p.set(uuid(t.session ?? randomUUID()), 1); p.set(uuid(t.screen ?? base.hostId), 17); p.set(uuid(randomUUID()), 33);
  p[49] = t.perms ?? 1; dv.setBigInt64(50, BigInt(nb)); dv.setBigInt64(58, BigInt(nb + (t.life ?? 300)));
  p.set(randomBytes(16), 66); p[82] = t.flags ?? 4; // NOTICE
  const sig = nacl.sign.detached(Buffer.concat([Buffer.from('mestra-remote-ticket-v2\0'), p]), signer(t.seed ?? env('RH_SEED')).secretKey);
  return Buffer.concat([p, sig]).toString('base64url');
}

/** RH_TICKET_FILE=<file>: `watch` and `try` use the ticket in it, made elsewhere, instead of signing one. Never printed; its session is the one it names. */
function ready(): { wire: string; session: string } | null {
  const f = process.env.RH_TICKET_FILE; if (!f) return null;
  const wire = readFileSync(f, 'utf8').trim(), b = Buffer.from(wire, 'base64url');
  if (!/^[A-Za-z0-9_-]{196}$/.test(wire) || b[0] !== 2) throw new Error('RH_TICKET_FILE holds no ticket');
  if (!b.subarray(17, 33).equals(Buffer.from(uuid(base.hostId)))) throw new Error('the ticket is for another screen');
  const left = Number(b.readBigInt64BE(58)) - Date.now() / 1000; if (left < 5) throw new Error(`the ticket has ${Math.floor(left)} s left`);
  return { wire, session: b.subarray(1, 17).toString('hex').replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5') };
}

// RH_CODECS=vp9 (a comma-separated list, best first): what the sessions offer. Unset: everything in the browser runs, VP9 in the raw ones.
const codecs = process.env.RH_CODECS?.split(',');

// --- a raw client: the viewer's own handshake, then any message, with none of the viewer's own limits ---
// It offers VP9, or what RH_CODECS names; it decodes nothing, and notes each frame: when it came, the host's own clock (ms), its size.
const STRINGS: Record<string, string> = { h264: 'avc1.640033', vp9: 'vp09.00.40.08', av1: 'av01.0.08M.08' };
const offeredFor = (names: string[]): CodecSupport['supported'] => names.map((codec) => {
  const codecString = STRINGS[codec]; if (!codecString) throw new Error(`RH_CODECS: ${codec}?`);
  return { codec: codec as 'h264' | 'vp9' | 'av1', codecString, hardwareAcceleration: 'no-preference' };
});
const offered: CodecSupport = { supported: offeredFor(codecs ?? ['vp9']) };
interface Raw extends HandshakeResult { frames: number; got: Got[]; codecs_seen: Set<string>; cursor: { t: number; x: number; y: number }[]; shapes: number; closed: { t: number; reason: string } | null; login: number }
async function raw(credential: string, kind: 'ticket' | 'password' = 'ticket', hostKey = base.hostKey, codecsOffered = offered): Promise<Raw> {
  // mode 'control': the login does not ask the host to ignore input, so only the ticket can stop it.
  const r = await handshake({ ...base, hostKey, credential, credentialKind: kind, mode: 'control', codecs: Promise.resolve(codecsOffered), fps: 30, mark: () => {} }) as Raw;
  Object.assign(r, { frames: 0, got: [], codecs_seen: new Set(), cursor: [], shapes: 0, closed: null, login: Date.now() });
  r.stream.onFrame = (b) => {
    const m = decodeMessage(b);
    if (m.video_frame) {
      r.frames++;
      for (const k of ['h264s', 'vp9s', 'av1s', 'h265s', 'vp8s'] as const) for (const f of m.video_frame[k]?.frames ?? []) {
        r.codecs_seen.add(k.slice(0, -1)); r.got.push({ t: Date.now(), pts: Number(f.pts ?? 0), bytes: f.data?.length ?? 0, key: !!f.key });
      }
      r.stream.send(encodeMessage({ misc: { video_received: true } })); }
    else if (m.test_delay) r.stream.send(encodeMessage({ test_delay: { time: m.test_delay.time } }));
    else if (m.cursor_position) r.cursor.push({ t: Date.now(), x: m.cursor_position.x ?? 0, y: m.cursor_position.y ?? 0 });
    else if (m.cursor_data || m.cursor_id) r.shapes++;
    else if (m.misc?.close_reason) r.closed ??= { t: Date.now(), reason: m.misc.close_reason };
  };
  r.stream.onClose = (e) => { r.closed ??= { t: Date.now(), reason: e.message }; };
  return r;
}
/** A view-only session that is told where the host's real cursor is (the host polls it every 33 ms). */
async function observer(): Promise<Raw> {
  const o = await raw(mint());
  o.stream.send(encodeMessage({ misc: { option: { show_remote_cursor: hbb.OptionMessage.BoolOption.Yes } } }));
  await sleep(1500);
  return o;
}
const move = (r: Raw, x: number, y: number) => { const d = r.peerInfo.displays?.[0]; r.stream.send(encodeMessage(mouseMessage({ type: 'move', x, y }, { x: d?.x ?? 0, y: d?.y ?? 0 }))); };
const seen = (...rs: Raw[]) => [...new Set(rs.flatMap((r) => [...r.codecs_seen]))].join('+') || 'no frame';
const size = (r: Raw) => ({ w: r.peerInfo.displays?.[0]?.width ?? 0, h: r.peerInfo.displays?.[0]?.height ?? 0 });
const attempt = async (name: string, cred: string, kind: 'ticket' | 'password' = 'ticket', hostKey?: string) => {
  const t = Date.now();
  try { const r = await raw(cred, kind, hostKey); await sleep(500); r.stream.close(); return { name, admitted: true, ms: Date.now() - t }; }
  catch (e: any) { return { name, admitted: false, code: e.code, message: e.message, ms: Date.now() - t }; }
};

// RH_SLOW=<kbps>[:<ms each way>]: every wss connection goes through a narrow link on this machine.
const slow = process.env.RH_SLOW ? await (async () => {
  const [kbps, delay] = process.env.RH_SLOW!.split(':').map(Number); const u = new URL(base.relayUrl);
  if (u.protocol !== 'wss:' || new URL(base.idUrl).host !== u.host) throw new Error('RH_SLOW needs one wss relay');
  const port = Number(u.port || 443), link = await startImpairment({ target: `${u.hostname}:${port}`, bw: kbps! / 1000, delay: delay ?? 0 });
  // The certificate is still checked against the relay's own name.
  const real = tls.connect as any;
  (tls as any).connect = (o: any, ...rest: any[]) => real(o?.host === u.hostname ? { ...o, host: '127.0.0.1', port: link.port, servername: u.hostname } : o, ...rest);
  return { name: u.hostname, port, local: link.port as number };
})() : null;

// --- the built viewer in real Chrome ---
const pageConfig = () => ({ ...JSON.parse(readFileSync('dist-page/config.json', 'utf8')), relays: [{ idUrl: base.idUrl, relayUrl: base.relayUrl, serverKey: base.serverKey }],
  allowUnsigned: true }); // the page's own TEST setting, for this local copy only: a link from `viewerLink` is not signed yet
async function withPage<T>(fn: (open: () => Promise<{ page: Page; close: () => Promise<void> }>) => Promise<T>): Promise<T> {
  const types: Record<string, string> = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
  const web = createServer((q, r) => {
    const u = (q.url ?? '/').split('?')[0]!; const f = u.startsWith('/perf/') ? join('perf', u.slice(6)) : u === '/page' ? 'perf/page.html' : cmd === 'shot' ? join('dist-page', u === '/' ? 'index.html' : u) : join('dist', u === '/' ? 'index.html' : u);
    if (cmd === 'shot' && u === '/config.json') { r.writeHead(200, { ...headersFor(pageConfig()), 'content-type': types['.json']! }); r.end(JSON.stringify(pageConfig())); return; }
    if (f.includes('..') || !existsSync(f)) { r.writeHead(404); r.end(); return; }
    r.writeHead(200, { ...(cmd === 'shot' ? headersFor(pageConfig()) : {}), 'content-type': types[extname(f)] ?? 'application/octet-stream' }); r.end(readFileSync(f));
  });
  await new Promise<void>((ok) => web.listen(0, '127.0.0.1', () => ok()));
  const origin = `http://127.0.0.1:${(web.address() as { port: number }).port}`;
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: slow ? [`--host-resolver-rules=MAP ${slow.name}:${slow.port} 127.0.0.1:${slow.local}`] : [] });
  try {
    return await fn(async () => {
      const ctx = await browser.newContext({ viewport: { width: 1300, height: 900 } });
      const page = await ctx.newPage(); await page.goto(`${origin}${cmd === 'shot' ? '/config.json' : '/page'}`);
      return { page, close: () => ctx.close() };
    });
  } finally { await browser.close(); web.close(); }
}
const start = (page: Page, mode: 'view' | 'control', only = codecs, session?: string, given?: string) => page.evaluate((c) => (window as any).perf.start(c), { ...base, ticket: given ?? mint({ perms: mode === 'control' ? 3 : 1, ...(session ? { session } : {}) }), mode, ...(only ? { codecs: only } : {}) }) as Promise<{ clickToFirstFrame: number; stages: Record<string, number>; info: any }>;

async function appLink(file: string): Promise<(r: unknown, base: string, mode: string) => string | null> {
  const { build } = await import('esbuild');
  const r = await build({ entryPoints: [file], bundle: true, write: false, format: 'esm', platform: 'neutral', plugins: [{ name: 'no-api', setup(b) {
    b.onResolve({ filter: /\/api$/ }, () => ({ path: 'api', namespace: 'stub' })); b.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({ contents: 'export const api = () => { throw new Error("not here"); };' })); } }] });
  return (await import(`data:text/javascript;base64,${Buffer.from(r.outputFiles[0]!.text).toString('base64')}`)).viewerLink;
}

const commands: Record<string, () => Promise<unknown>> = {
  /** The hosted page on a view-only ticket: a screenshot early (the notice is still a full banner) and one after it has folded. */
  shot: () => withPage(async (open) => {
    const { page, close } = await open();
    // RH_LINK_FROM=<remoteApi.ts>: the app's own viewerLink makes the link, as it will for real. RH_PAGE=<https url>: the page as served, not the one built here.
    const at = process.env.RH_PAGE ?? `${new URL(page.url()).origin}/`, ticket = mint();
    const started = { session: { id: randomUUID() }, ticket, hostId: base.hostId, hostKey: base.hostKey, relayUrl: base.relayUrl, viewer: { name: 'Test screen', org: 'Test', ends: Math.floor(Date.now() / 1000) + 900, limit: 900, idle: 600, approval: 0 } };
    const link: string | null = process.env.RH_LINK_FROM ? (await appLink(process.env.RH_LINK_FROM))(started, at, 'view')
      : `${at}#${new URLSearchParams({ v: '1', ticket, host: base.hostId, mode: 'view', hostKey: base.hostKey, name: 'Test screen' })}`;
    if (!link || !link.includes(`hostKey=${base.hostKey}`)) throw new Error('the link does not name the host key');
    await page.goto(link);
    const t = Date.now(); await page.waitForFunction(() => !document.getElementById('pic')!.hidden || !document.getElementById('over')!.hidden && /\S/.test(document.getElementById('card')!.querySelector('h2')?.textContent ?? ''), null, { timeout: 40000 });
    await sleep(4000); await page.screenshot({ path: `${out}/viewer-banner.png` });
    await sleep(11000); await page.screenshot({ path: `${out}/viewer-folded.png` });
    const r = { waited: Date.now() - t, picture: await page.locator('#pic').isVisible(), card: await page.locator('#card').textContent(), hash: await page.evaluate(() => location.hash) };
    await page.locator('#end').click({ timeout: 2000 }).catch(() => {}); await sleep(500); await close(); return r;
  }),
  refusals: async () => {
    const rows = [];
    rows.push(await attempt('empty credential', ''));
    rows.push(await attempt('stock 32-byte password hash', 'x', 'password'));
    rows.push(await attempt('expired (ended 10 min ago)', mint({ from: -900, life: 300 })));
    rows.push(await attempt('not valid yet (in 10 min)', mint({ from: 600 })));
    rows.push(await attempt('another screen', mint({ screen: randomUUID() })));
    rows.push(await attempt('signed by another key', mint({ seed: env('RH_OTHER_SEED') })));
    rows.push(await attempt('shell-only perms', mint({ perms: 4 })));
    const good = mint();
    // The viewer must hang up before it sends the ticket, so the same ticket still works afterwards.
    rows.push(await attempt('good ticket, link made for another host key', good, 'ticket', randomBytes(32).toString('base64url')));
    rows.push(await attempt('good ticket, first use', good));
    rows.push(await attempt('good ticket, replayed', good));
    return rows;
  },
  /** Raw mouse moves on a view-only ticket must not move the host's cursor; the same moves on a control ticket must. */
  viewonly: async () => {
    const o = await observer(), result: any = { before: o.cursor.at(-1) ?? null };
    for (const perms of [1, 3]) {
      const r = await raw(mint({ perms })); const { w, h } = size(r); await sleep(800);
      const n = o.cursor.length;
      for (const [fx, fy] of [[0.3, 0.3], [0.6, 0.5], [0.4, 0.7]] as const) { move(r, Math.round(w * fx), Math.round(h * fy)); await sleep(400); }
      await sleep(600);
      result[perms === 1 ? 'viewTicket' : 'controlTicket'] = { size: [w, h], sent: 3, observedMoves: o.cursor.slice(n).map((c) => [c.x, c.y]), sessionAlive: !r.closed };
      r.stream.close(); await sleep(500);
    }
    o.stream.close(); return result;
  },
  /** The corners and the centre, sent on a control ticket; a second session says where the cursor went. Every offset must be 0,0. */
  corners: async () => {
    const o = await observer(), c = await raw(mint({ perms: 3 })); const { w, h } = size(c), rows: any[] = []; await sleep(800);
    for (const [x, y] of [[Math.round(w / 2) + 3, Math.round(h / 2) + 3], [0, 0], [w - 1, 0], [w - 1, h - 1], [0, h - 1], [w >> 1, h >> 1]] as const) {
      const n = o.cursor.length; move(c, x, y); await sleep(700); const p = o.cursor.slice(n).at(-1); rows.push({ sent: [x, y], landed: p ? [p.x, p.y] : null });
    }
    c.stream.close(); o.stream.close(); return { size: [w, h], rows };
  },
  /** Hold one view session open and print when it ends (End and the kill switch are sent on the host meanwhile). */
  hold: async () => {
    const session = randomUUID(); const r = await raw(mint({ session }));
    console.log(JSON.stringify({ session, login: r.login }));
    const until = Date.now() + Number(arg ?? '60') * 1000;
    while (!r.closed && Date.now() < until) await sleep(10);
    const res = { session, codec: seen(r), frames: r.frames, pointerShapes: r.shapes, closed: r.closed, screen: size(r), mbits: mbits(r.got, r.login, r.closed?.t ?? Date.now()) }; r.stream.close(); return res;
  },
  /** One login attempt with a good ticket, or with RH_TICKET_FILE's. */
  try: () => attempt('good ticket', ready()?.wire ?? mint()),
  /** What the host says it is: its version and the commit it was built from. */
  build: async () => {
    const r = await raw(mint()); r.stream.close(); let commit; try { commit = JSON.parse(r.peerInfo.platform_additions || '{}').mestra_commit; } catch { /* said below */ }
    return { version: r.peerInfo.version, commit: commit ?? 'not reported' };
  },
  first: () => withPage(async (open) => {
    const rows: any[] = [], errors: string[] = [];
    for (let i = 0; i < N; i++) {
      const { page, close } = await open();
      try { rows.push(await start(page, 'view')); } catch (e: any) { errors.push(String(e.message ?? e).split('\n')[0]!); }
      await page.evaluate(() => (window as any).perf.stop()).catch(() => {}); await close(); await sleep(1500);
    }
    const seq = ['t_connect_start', 't_ws_open', 't_signed_key', 't_relay_paired', 't_login', 't_first_frame'];
    return { runs: rows.length, errors, codec: rows[0]?.info, clickToFirstFrame: summary(rows.map((r) => r.clickToFirstFrame)),
      steps: Object.fromEntries(seq.slice(1).map((k, j) => [k, summary(rows.map((r) => r.stages[k] - r.stages[seq[j]!]))])) };
  }),
  fps: () => withPage(async (open) => {
    const runs: any[] = []; const secs = Number(arg ?? '15');
    for (let i = 0; i < N; i++) {
      const { page, close } = await open(); await start(page, 'view'); await sleep(2000);
      const m = await page.evaluate(() => (window as any).perf.mark()); const t0 = Date.now(); await sleep(secs * 1000); const dt = (Date.now() - t0) / 1000;
      const f: number[][] = await page.evaluate((k) => (window as any).perf.framesSince(k), m);
      runs.push({ fps: f.length / dt, kbps: f.reduce((s, x) => s + x[4]!, 0) * 8 / dt / 1000, decode: f.map((x) => x[2]!), gap: f.length > 1 ? Math.max(...f.slice(1).map((x, j) => x[0]! - f[j]![0]!)) : secs * 1000 });
      await page.evaluate(() => (window as any).perf.stop()); await close(); await sleep(1000);
    }
    return { n: runs.length, secs, fps: summary(runs.map((r) => r.fps)), kbps: summary(runs.map((r) => r.kbps)), decodeMs: summary(runs.flatMap((r) => r.decode)), maxGapMs: summary(runs.map((r) => r.gap)) };
  }),
  /** Watches a view-only session for [seconds] (30), or until the host ends it, and keeps a picture, in <out>/watch/<epoch ms>.jpg, each time the screen changes: what shows over the Player, and for how long. */
  watch: () => withPage(async (open) => {
    const given = ready(), secs = Number(arg ?? '30'), session = given?.session ?? randomUUID(), { page, close } = await open(); await start(page, 'view', codecs, session, given?.wire); console.log(JSON.stringify({ session, login: Date.now() })); mkdirSync(`${out}/watch`, { recursive: true });
    const kept: { t: number; diff: number; jpg: string }[] = await page.evaluate((ms) => new Promise<any>((done) => {
      const from = document.getElementById('screen') as HTMLCanvasElement, c = document.createElement('canvas'), rows: any[] = [], t0 = performance.now(); c.width = 128; c.height = 96;
      const x = c.getContext('2d', { willReadFrequently: true })!; let last: Uint8ClampedArray | null = null;
      const tick = () => {
        x.drawImage(from, 0, 0, 128, 96); const now = x.getImageData(0, 0, 128, 96).data; let sum = 0; if (last) for (let i = 0; i < now.length; i++) sum += Math.abs(now[i]! - last[i]!);
        const diff = sum / (now.length * 0.75); if ((!last || diff > 0.3) && rows.length < 300) { last = now; rows.push({ t: performance.timeOrigin + performance.now(), diff, jpg: from.toDataURL('image/jpeg', 0.8).split(',')[1] }); }
        if (performance.now() - t0 < ms && (window as any).perf.state().states.at(-1)?.[1] !== 'closed') requestAnimationFrame(tick); else done(rows);
      };
      tick();
    }), secs * 1000);
    for (const k of kept) writeFileSync(`${out}/watch/${Math.round(k.t)}.jpg`, Buffer.from(k.jpg, 'base64'));
    const st = await page.evaluate(() => (window as any).perf.state()); await page.evaluate(() => (window as any).perf.stop()); await close();
    const last = st.states.at(-1) ?? [];
    return { secs, session, host: st.info.host, codec: st.info.codec, open: last[1], closed: last[1] === 'closed' ? { reason: last[3] ?? last[2] } : null, states: st.states.map((x: any[]) => x.slice(1)), pictures: kept.map((k) => [Math.round(k.t), Math.round(k.diff * 10) / 10]) };
  }),
  /** Move sent by a control session to the new position seen by a second, view-only session. Includes the host's own 33 ms polls and the way back. */
  input: async () => {
    const o = await observer(), c = await raw(mint({ perms: 3 })); const { w, h } = size(c); await sleep(1000);
    const lat: number[] = [], offsets: number[][] = []; let missed = 0;
    for (let i = 0; i < N; i++) {
      const x = Math.round(w * (i % 2 ? 0.3 : 0.65)) + i * 7, y = Math.round(h * (i % 2 ? 0.35 : 0.6)) + i * 5, n = o.cursor.length, t = Date.now();
      move(c, x, y); let hit;
      while (!hit && Date.now() - t < 3000) { hit = o.cursor.slice(n).find((p) => Math.abs(p.x - x) <= 2 && Math.abs(p.y - y) <= 2); if (!hit) await sleep(2); }
      if (hit) { lat.push(hit.t - t); offsets.push([hit.x - x, hit.y - y]); } else missed++;
      await sleep(450 + i * 13);
    }
    const rate = mbits(c.got, c.login, Date.now()); c.stream.close(); o.stream.close(); return { codec: seen(c, o), screen: { w, h }, mbits: rate, link: slow ? process.env.RH_SLOW : 'as it is', missed, offsets, latencyMs: summary(lat), samples: lat };
  },
  /**
   * Step 14a, a still screen, in one codec (H.264 unless RH_CODECS says). The built viewer draws the picture: 4 s after the start, 4 s after the notice
   * folds and 4 s after a refresh it must be as sharp as it is some seconds later. A raw session beside it counts what the still screen costs
   * and asks for the refresh, which must bring a key frame. [seconds]: how long to count for.
   */
  still: async () => {
    const want = codecs ?? ['h264']; if (want.length !== 1) throw new Error('still: one codec');
    const secs = Number(arg ?? '25'), r = await raw(mint(), 'ticket', base.hostKey, { supported: offeredFor(want) }); await sleep(1500);
    const result = await withPage(async (open) => {
      const { page, close } = await open(); const v = await start(page, 'view', want), t0 = Date.now(), from = r.got.length;
      const till = (ms: number) => sleep(Math.max(0, t0 + ms - Date.now()));
      const grab = (name: string) => page.evaluate((n) => {
        const from = document.getElementById('screen') as HTMLCanvasElement, c = document.createElement('canvas'); c.width = from.width; c.height = from.height;
        const x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(from, 0, 0); ((window as any).kept ??= {})[n] = x.getImageData(0, 0, c.width, c.height);
      }, name);
      // Difference per colour, 0 to 255, over the top four fifths: the notice is in the rest.
      const diff = (a: string, b: string) => page.evaluate(([p, q]) => {
        const k = (window as any).kept, u = k[p!] as ImageData, w = k[q!] as ImageData; if (u.width !== w.width || u.height !== w.height) return null;
        const end = u.width * Math.floor(u.height * 0.8) * 4; let sum = 0, worst = 0;
        for (let i = 0; i < end; i++) { if (i % 4 === 3) continue; const d = Math.abs(u.data[i]! - w.data[i]!); sum += d; if (d > worst) worst = d; }
        return { mean: Math.round(sum / (end * 0.75) * 1000) / 1000, worst };
      }, [a, b]);
      await grab('first'); await till(4000); await grab('start+4'); await till(8500); await grab('start+8.5');
      await till(14500); await grab('fold+4'); await till(Math.max(20, SETTLED + secs + 1) * 1000); await grab('settled');
      const counted = r.got.slice(from), n = r.got.length, t = Date.now(), counting = Math.floor((t - t0) / 1000); r.stream.send(encodeMessage({ misc: { refresh_video: true } }));
      await sleep(4000); await grab('refresh+4'); await sleep(5000); await grab('refresh+9');
      const after = r.got.slice(n), keys = after.filter((f) => f.key), res = { codec: v.info.codec, rawCodec: seen(r), closed: r.closed, started: new Date(t0).toISOString(), refreshAsked: new Date(t).toISOString(),
        sharp: { firstAgainstLater: await diff('first', 'start+8.5'), afterStart: await diff('start+4', 'start+8.5'), afterFold: await diff('fold+4', 'settled'), afterRefresh: await diff('refresh+4', 'refresh+9'), refreshAgainstBefore: await diff('refresh+4', 'settled') },
        refresh: { keyFrames: keys.length, ms: keys[0] ? keys[0].t - t : null, bytes: keys[0]?.bytes ?? null }, traffic: traffic(counted, t0, counting), frames: counted.map((f) => [f.pts - counted[0]!.pts, f.bytes, f.key ? 1 : 0]) };
      await page.evaluate(() => (window as any).perf.stop()); await close(); return res;
    });
    r.stream.close(); return result;
  },
};
const run = commands[cmd ?? '']; if (!run) throw new Error(`unknown command ${cmd}`);
const result = await run();
writeFileSync(`${out}/${cmd}.json`, JSON.stringify(result, null, 1)); console.log(JSON.stringify(result, (k, v) => cmd === 'still' && k === 'frames' ? undefined : v, 1)); // each frame is in the file
process.exit(0);
