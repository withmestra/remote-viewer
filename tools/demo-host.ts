// SPDX-License-Identifier: AGPL-3.0-only
// Local demo and screenshot rig: the fake host streaming a short real H.264 clip, plus the built demo page.
//   node tools/demo-host.mjs   (prints the page URL; any well-shaped ticket is accepted, any number of times)
import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import { FakeHost } from '../test/fakeHost.js';
import { makeTicket } from '../test/ticketHelper.js';

const SIZE = process.env.DEMO_SIZE ?? '1280x720', FPS = 30;
const f = `.scratch/demo-${SIZE}.h264`; mkdirSync('.scratch', { recursive: true });
if (!existsSync(f)) execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', `testsrc2=size=${SIZE}:rate=${FPS}:duration=4`, '-c:v', 'libx264', '-preset', 'veryfast', '-tune', 'zerolatency', '-pix_fmt', 'yuv420p', '-crf', '30',
  '-x264-params', `aud=1:repeat-headers=1:keyint=${FPS * 4}:min-keyint=${FPS * 4}:scenecut=0:bframes=0`, '-f', 'h264', f]);
const b = readFileSync(f); const starts: number[] = [];
for (let i = 0; i + 4 < b.length; i++) if (b[i] === 0 && b[i + 1] === 0 && (b[i + 2] === 1 || (b[i + 2] === 0 && b[i + 3] === 1))) { starts.push(i); i += b[i + 2] === 1 ? 2 : 3; }
const nal = (i: number) => b[i + (b[i + 2] === 1 ? 3 : 4)]! & 31;
const aus: { data: Uint8Array; key: boolean }[] = []; let cur: number[] = [];
const flush = (end: number) => { if (cur.length) { aus.push({ data: new Uint8Array(b.subarray(cur[0], end)), key: cur.some((s) => nal(s) === 5) }); cur = []; } };
for (const s of starts) { if (nal(s) === 9) flush(s); cur.push(s); } flush(b.length);

const host = await new FakeHost().ready(); host.greedyH265 = false; host.frame = { data: aus[0]!.data as Uint8Array<ArrayBuffer>, key: true, pts: 0 };
(host as unknown as { tickets: { delete(): boolean } }).tickets = { delete: () => true };
let n = 0; setInterval(() => { if (host.live.size) { const au = aus[n++ % aus.length]!; host.pushVideo('h264s', [{ data: au.data, key: au.key, pts: n }]); } }, 1000 / FPS);
setInterval(() => host.pushTestDelay(Date.now()), 1000);
const types: Record<string, string> = { '.js': 'text/javascript', '.html': 'text/html' };
const web = createServer((q, r) => {
  const u = (q.url ?? '/').split('?')[0]!; const p = join('dist', u === '/' ? 'index.html' : u);
  if (!existsSync(p) || p.includes('..')) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': types[extname(p)] ?? 'application/octet-stream', 'content-security-policy': "default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; connect-src ws: wss:; img-src 'self' data:; base-uri 'none'; form-action 'none'" }); r.end(readFileSync(p));
});
await new Promise<void>((res) => web.listen(Number(process.env.PORT ?? 8101), '127.0.0.1', () => res()));
const q = (t: string, extra = '') => `idUrl=${encodeURIComponent(host.idUrl)}&relayUrl=${encodeURIComponent(host.relayUrl)}&hostId=${host.hostId}&serverKey=${encodeURIComponent(host.serverKey)}&kind=ticket${extra}`;
console.log(JSON.stringify({ page: `http://127.0.0.1:${(web.address() as { port: number }).port}/?${q('')}`, idUrl: host.idUrl, relayUrl: host.relayUrl, hostId: host.hostId, serverKey: host.serverKey, hostKey: Buffer.from(host.hostSign.publicKey).toString("base64url"),
  tickets: { view: makeTicket({ perms: 1 }), control: makeTicket({ perms: 3 }), controlClipboard: makeTicket({ perms: 3, flags: 1 | 4 }), shellOnlyView: makeTicket({ perms: 1, flags: 4 }) }, password: host.password }));
