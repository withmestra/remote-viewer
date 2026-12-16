// SPDX-License-Identifier: AGPL-3.0-only
// `watch` with a ready-made ticket (RH_TICKET_FILE) against the fake host in real Chrome. node tools/given-test.mjs <ticket file>
import { FakeHost } from '../test/fakeHost.js';
import { execFileSync, spawn } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
const ticket = process.argv[2]!, wire = readFileSync(ticket, 'utf8').trim(), commit = 'f'.repeat(40);
const h: any = await new FakeHost().ready(); h.hostId = 'c6e4fb3e-6e33-43ed-99a4-82cac5d40e19'; h.tickets.add(wire); h.hostVersion = '1.5.5-mestra.2'; h.hostCommit = commit; h.greedyH265 = false; h.displaysAfterLogin = true;
mkdirSync('.scratch', { recursive: true });
execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'testsrc2=size=640x480:rate=5:duration=2', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-bf', '0', '-x264-params', 'aud=1:repeat-headers=1:keyint=1', '-f', 'h264', '.scratch/given.h264']);
const b = readFileSync('.scratch/given.h264'), at: number[] = [];
for (let i = 0; i + 4 < b.length; i++) if (!b[i] && !b[i + 1] && !b[i + 2] && b[i + 3] === 1 && (b[i + 4]! & 31) === 9) at.push(i);
const aus = at.map((s, i) => b.subarray(s, at[i + 1] ?? b.length)); h.frame = { data: aus[0], key: true, pts: 0 };
let n = 0; setInterval(() => { if (h.live.size) h.pushVideo('h264s', [{ data: aus[n % aus.length], key: true, pts: n++ }]); }, 200);
const c = spawn('node', ['tools/run-host-check.mjs', 'watch', '30'], { stdio: ['ignore', 'pipe', 'inherit'], env: { ...process.env, RH_ID: h.idUrl, RH_RELAY: h.relayUrl, RH_KEY: h.serverKey, RH_HOST: h.hostId,
  RH_HOST_KEY: Buffer.from(h.hostSign.publicKey).toString('base64url'), RH_OUT: '.scratch/given', RH_TICKET_FILE: ticket } });
// END from the Player, 4 s after the login: the host gives its reason (mestra-host/src/sessions.rs, CLOSED) and closes.
let o = '', ending = false; c.stdout.on('data', (d) => { o += d; if (!ending && o.includes('"login"')) { ending = true; setTimeout(() => h.push({ misc: { close_reason: 'Closed by Mestra: ended' } }), 4000); } });
c.on('exit', () => {
  const r = JSON.parse(o.slice(o.indexOf('\n{') + 1)), named = Buffer.from(wire, 'base64url').subarray(1, 17).toString('hex');
  const checks = { 'one login, with that ticket': h.ticketLogins.length === 1 && h.ticketLogins[0] === wire, 'the ticket is not in the output': !o.includes(wire), 'its own session': r.session.replace(/-/g, '') === named,
    'version and commit': r.host.version === '1.5.5-mestra.2' && r.host.commit === commit, 'H.264, pictures': r.codec === 'h264' && r.pictures.length > 2,
    'the end, word for word as in visit 4 and the signed visit': r.open === 'closed' && r.closed.reason === 'host closed the session: Closed by Mestra: ended' };
  for (const [k, v] of Object.entries(checks)) console.log(v ? 'ok  ' : 'BAD ', k); process.exit(Object.values(checks).every(Boolean) ? 0 : 1);
});
