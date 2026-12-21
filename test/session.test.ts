// SPDX-License-Identifier: AGPL-3.0-only
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { connect, type ConnectOptions, type Session, type ViewerState, type ViewerStats } from '../src/index.js';
import { hbb } from '../src/proto.js';
import { FakeHost, type HostMode } from './fakeHost.js';
import { FakeDecoders } from './helpers.js';
import type { ProbeFn } from '../src/codecs.js';
import { makeTicket } from './ticketHelper.js';

let host: FakeHost; let dec: FakeDecoders; let sessions: Session[] = [];
beforeEach(async () => { host = await new FakeHost().ready(); dec = new FakeDecoders(); });
afterEach(async () => { for (const s of sessions) s.disconnect(); sessions = []; await host.close(); });

const allProbe: ProbeFn = async () => true;
function opts(extra: Partial<ConnectOptions> = {}): ConnectOptions & { states: ViewerState[]; stats: ViewerStats[] } {
  const states: ViewerState[] = []; const stats: ViewerStats[] = [];
  return { idUrl: host.idUrl, relayUrl: host.relayUrl, hostId: host.hostId, serverKey: host.serverKey, password: host.password, mode: 'view',
    canvas: {} as HTMLCanvasElement, probe: allProbe, decoderDeps: dec.deps(), onState: (s) => states.push(s), onStats: (s) => stats.push(s), states, stats, reconnect: false, ...extra };
}
let nonce = 0;
/** A fresh single-use ticket the fake host will accept once. */
const mint = (spec: Parameters<typeof makeTicket>[0] = {}) => { const t = makeTicket({ ...spec, nonce: ++nonce }); host.tickets.add(t); return t; };
const go = async (o: ConnectOptions) => { const s = await connect(o); sessions.push(s); return s; };
const waitFor = async (fn: () => boolean, ms = 3000) => { const t = Date.now() + ms; while (!fn()) { if (Date.now() > t) throw new Error('waitFor timed out'); await new Promise((r) => setTimeout(r, 5)); } };

describe('connect against the fake host', () => {
  it('connects, shows the first frame, never offers H.265 even though the host takes it when offered', async () => {
    const o = opts(); const s = await go(o);
    await waitFor(() => s.stats().frames > 0);
    expect(host.logins[0]!.option!.supported_decoding).toMatchObject({ ability_h265: 0, ability_h264: 1, ability_vp8: 0 });
    expect(s.stats().codec).toBe('h264');
    expect(s.peerInfo.hostname).toBe('fake');
    expect(s.remoteSize()).toEqual({ width: 64, height: 48 });
    expect(o.states).toEqual(['connecting', 'connected']);
  });
  it('names the codec the host actually sends, not the one asked for first', async () => {
    const s = await go(opts()); await waitFor(() => s.stats().frames === 1);
    expect(s.stats().codecString).toMatch(/^avc1/);
    host.pushVideo('vp9s', [{ data: new Uint8Array([1]), key: true, pts: 2 }]);
    await waitFor(() => s.stats().frames === 2);
    expect(s.stats()).toMatchObject({ codec: 'vp9', codecString: expect.stringMatching(/^vp09/) });
  });
  it('exposes ordered timestamps for the performance harness', async () => {
    const o = opts(); const s = await go(o);
    await waitFor(() => s.stats().timestamps.t_first_frame !== undefined);
    const t = s.stats().timestamps;
    const order = [t.t_connect_start, t.t_ws_open, t.t_signed_key, t.t_relay_paired, t.t_login, t.t_first_frame];
    expect(order.every((x) => typeof x === 'number')).toBe(true);
    expect([...order].sort((a, b) => a! - b!)).toEqual(order);
    const withFrame = o.stats.find((x) => x.frame)!;
    expect(withFrame.frame!.decodeMs).toBeGreaterThanOrEqual(0);
    expect(s.stats().timeOrigin).toBeGreaterThan(1e12);
  });
  it('asks for 30 fps, H.264 first when it can be decoded, and falls back to VP9/AV1 when it cannot', async () => {
    await go(opts());
    expect(host.logins[0]!.option).toMatchObject({ custom_fps: 30, supported_decoding: { ability_h264: 1, prefer: hbb.SupportedDecoding.PreferCodec.H264 } });
    await go(opts({ probe: async (c) => !c.codec.startsWith('avc') }));
    expect(host.logins[1]!.option!.supported_decoding).toMatchObject({ ability_h264: 0, ability_vp9: 1, ability_av1: 1, prefer: hbb.SupportedDecoding.PreferCodec.VP9 });
  });
  it('sends the force-relay PunchHoleRequest with the licence key', async () => {
    await go(opts());
    expect(host.rendezvous[0]!.punch_hole_request).toMatchObject({ id: host.hostId, force_relay: true, licence_key: host.serverKey });
  });
  it('logs in with a ticket: its text goes in the password field as raw ASCII, never hashed', async () => {
    const t = mint({ perms: 2 | 1 });
    const s = await go(opts({ password: undefined, ticket: t, mode: 'control' }));
    expect(s.state).toBe('connected');
    const sent = host.logins[0]!.password!;
    expect(Buffer.from(sent).toString('ascii')).toBe(t); expect(sent.length).toBe(196);
    expect(host.ticketLogins).toEqual([t]);
    expect(s.ticket).toMatchObject({ version: 2, perms: { view: true, control: true } });
  });
  it('a function credential is called once per connect', async () => {
    const f = vi.fn(async () => mint());
    const s = await go(opts({ password: undefined, ticket: f })); expect(f).toHaveBeenCalledTimes(1); expect(s.state).toBe('connected');
  });
  it('a refused ticket (used, expired, wrong screen: the screen does not say) -> TICKET_REFUSED, not retried', async () => {
    const t = mint(); await go(opts({ password: undefined, ticket: t }));
    const o = opts({ password: undefined, ticket: t, reconnect: { maxAttempts: 5 }, sleep: async () => {} }); // the same ticket again
    await expect(connect(o)).rejects.toMatchObject({ code: 'TICKET_REFUSED', retryable: false });
    expect(host.loginCount).toBe(2);
  });
  it('a screen that gives a reason: it reaches the caller, and the ticket is still not retried', async () => {
    host.loginRefusal = 'Access refused: nouser';
    const o = opts({ password: undefined, ticket: mint(), reconnect: { maxAttempts: 5 }, sleep: async () => {} });
    await expect(connect(o)).rejects.toMatchObject({ code: 'TICKET_REFUSED', retryable: false, reason: 'nouser' });
    expect(host.loginCount).toBe(1);
  });
  it('an older screen gives no reason; text that is not one word is no reason', async () => {
    for (const text of ['Access refused', 'Access refused: two words', 'Access refused: <script>', 'Access refused: ' + 'a'.repeat(40)]) {
      host.loginRefusal = text;
      await expect(connect(opts({ password: undefined, ticket: mint() }))).rejects.toMatchObject({ code: 'TICKET_REFUSED', reason: undefined });
    }
  });
  it('a ticket the viewer cannot read -> TICKET_INVALID before anything touches the network', async () => {
    const o = opts({ password: undefined, ticket: 'not-a-ticket' });
    await expect(connect(o)).rejects.toMatchObject({ code: 'TICKET_INVALID' });
    expect(host.rendezvous).toHaveLength(0); expect(host.sockets.size).toBe(0);
  });
  it('view mode: asks the host to ignore input and sends none', async () => {
    const s = await go(opts({ mode: 'view' }));
    expect(host.logins[0]!.option!.disable_keyboard).toBe(2);
    expect(s.sendMouse({ type: 'move', x: 1, y: 1 })).toBe(false);
    expect(s.sendKey({ key: 'a', down: true })).toBe(false);
    expect(s.resize(800, 600)).toBe(false);
    await new Promise((r) => setTimeout(r, 50));
    expect(host.received.some((m) => m.mouse_event || m.key_event)).toBe(false);
  });
  it('control mode: sends mouse moves, clicks and keys; the host sees them', async () => {
    const s = await go(opts({ mode: 'control' }));
    expect(host.logins[0]!.option!.disable_keyboard).toBe(0);
    expect(s.sendMouse({ type: 'move', x: 200, y: 150 })).toBe(true);
    expect(s.sendMouse({ type: 'down', button: 'left', x: 5, y: 6 })).toBe(true);
    expect(s.sendKey({ key: 'Enter', down: true })).toBe(true);
    expect(s.sendKey({ key: 'Dead', down: true })).toBe(false);
    await waitFor(() => host.received.filter((m) => m.mouse_event || m.key_event).length === 3);
    const ev = host.received.filter((m) => m.mouse_event).map((m) => m.mouse_event);
    expect(ev[0]).toMatchObject({ mask: 0, x: 200, y: 150 }); expect(ev[1]).toMatchObject({ mask: 9, x: 5, y: 6 });
    expect(s.resize(1280, 720)).toBe(true);
    expect(s.resize(0, 720)).toBe(false);
  });
  it('echoes the host\'s test_delay', async () => {
    await go(opts()); host.received = [];
    host.pushTestDelay(12345);
    await waitFor(() => host.received.some((m) => m.test_delay?.time === 12345));
  });
  it('disconnect() closes the sockets and resolves closed with null', async () => {
    const o = opts(); const s = await go(o); s.disconnect();
    expect(await s.closed).toBeNull(); expect(o.states.at(-1)).toBe('closed');
    await waitFor(() => host.sockets.size === 0);
    expect(s.sendMouse({ type: 'move', x: 1, y: 1 })).toBe(false);
  });
  it('a delta frame pushed between refreshes is decoded after the key frame', async () => {
    const s = await go(opts()); await waitFor(() => s.stats().frames === 1);
    host.pushVideo('h264s', [{ data: new Uint8Array([1, 2, 3]), key: false }]);
    await waitFor(() => s.stats().frames === 2);
  });
});

describe('refusals', () => {
  const refused = async (mode: HostMode, code: string, extra: Partial<ConnectOptions> = {}) => {
    host.mode = mode; const o = opts(extra);
    await expect(connect(o)).rejects.toMatchObject({ code });
    expect(o.states.at(-1)).toBe('closed');
    await waitFor(() => host.sockets.size === 0); // nothing left open
  };
  it('host offline -> HOST_OFFLINE (no 10 s wait)', () => refused('offline', 'HOST_OFFLINE'));
  it('too many requests at the relay (text, failure 0) -> RATE_LIMITED, not offline, and nothing is retried', async () => { await refused('busy', 'RATE_LIMITED'); expect(host.rendezvous.filter((r) => r.punch_hole_request)).toHaveLength(1); });
  it('too many requests in a relay refusal -> RATE_LIMITED', () => refused('busy-relay', 'RATE_LIMITED'));
  it('any other refusal in words -> REFUSED, never offline', () => refused('other-text', 'REFUSED'));
  it('hbbs gives no signed key -> IDENTITY_INVALID (no unencrypted fallback)', async () => { await refused('no-pk', 'IDENTITY_INVALID'); expect(host.logins).toHaveLength(0); });
  it('host key signed by another key -> IDENTITY_INVALID', () => refused('bad-sig', 'IDENTITY_INVALID'));
  it('host key for another id -> IDENTITY_INVALID', () => refused('wrong-id', 'IDENTITY_INVALID'));
  it('host that skips SignedId and sends Hash -> IDENTITY_INVALID', async () => { await refused('hash-without-signed-id', 'IDENTITY_INVALID'); expect(host.logins).toHaveLength(0); });
  it('host identity not signed -> IDENTITY_INVALID', () => refused('unsigned-host-id', 'IDENTITY_INVALID'));
  it('a pinned key that is not the relay\'s -> IDENTITY_INVALID', () => refused('ok', 'IDENTITY_INVALID', { serverKey: Buffer.from(new Uint8Array(32).fill(3)).toString('base64') }));
  it('a malformed pinned key -> IDENTITY_INVALID before any connection to the host', () => refused('ok', 'IDENTITY_INVALID', { serverKey: 'AAAA' }));
  it('wrong password -> LOGIN_FAILED', () => refused('ok', 'LOGIN_FAILED', { password: 'nope' }));
  it('an oversize frame closes the session with LIMIT', async () => {
    host.mode = 'oversize'; const o = opts(); const s = await go(o);
    expect(await s.closed).toMatchObject({ code: 'LIMIT' });
  });
  it('no decodable codec -> NO_DECODER and the host is never contacted', async () => {
    const o = opts({ probe: async () => false });
    await expect(connect(o)).rejects.toMatchObject({ code: 'NO_DECODER' });
    expect(host.rendezvous).toHaveLength(0); expect(host.logins).toHaveLength(0);
  });
  it('an unreachable server -> UNREACHABLE', async () => {
    const o = opts({ idUrl: 'ws://127.0.0.1:1/ws/id', relayUrl: 'ws://127.0.0.1:1/ws/relay' });
    await expect(connect(o)).rejects.toMatchObject({ code: 'UNREACHABLE' });
  });
});

describe('reconnect', () => {
  it('reconnects with backoff after the socket drops, asking for a fresh credential each time', async () => {
    host.mode = 'drop-first-time';
    const sleeps: number[] = []; const ticket = vi.fn(async () => mint());
    const o = opts({ ticket, password: undefined, reconnect: { maxAttempts: 3, baseMs: 100, maxMs: 1000 }, sleep: async (ms) => { sleeps.push(ms); } });
    const s = await go(o);
    await waitFor(() => o.states.filter((x) => x === 'connected').length === 2);
    expect(o.states).toEqual(['connecting', 'connected', 'reconnecting', 'connected']);
    expect(ticket).toHaveBeenCalledTimes(2);
    expect(sleeps).toHaveLength(1); expect(sleeps[0]).toBeGreaterThanOrEqual(50); expect(sleeps[0]).toBeLessThanOrEqual(100);
    expect(s.stats().reconnects).toBe(1);
    await waitFor(() => s.stats().frames > 0);
  });
  it('backs off exponentially and gives up after maxAttempts', async () => {
    host.mode = 'drop-after-login';
    const sleeps: number[] = [];
    const o = opts({ reconnect: { maxAttempts: 3, baseMs: 100, maxMs: 250, stableMs: 60000 }, sleep: async (ms) => { sleeps.push(ms); } });
    const s = await go(o);
    const err = await s.closed;
    expect(err).toMatchObject({ code: 'CONNECTION_CLOSED' });
    expect(sleeps).toHaveLength(3);
    expect(sleeps[1]! > sleeps[0]! * 0.9 || sleeps[1]! >= 100).toBe(true);
    expect(Math.max(...sleeps)).toBeLessThanOrEqual(250);
    expect(host.loginCount).toBe(4);
  });
  it('does not retry a refusal during reconnect', async () => {
    host.mode = 'drop-first-time';
    let calls = 0;
    const o = opts({ ticket: async () => (++calls === 1 ? mint() : makeTicket({ nonce: 99 })), password: undefined, reconnect: { maxAttempts: 5, baseMs: 1 }, sleep: async () => {} });
    const s = await go(o);
    expect(await s.closed).toMatchObject({ code: 'TICKET_REFUSED' });
    expect(calls).toBe(2);
  });
  it('is off with reconnect:false: a drop ends the session', async () => {
    host.mode = 'drop-after-login'; const s = await go(opts());
    expect(await s.closed).toMatchObject({ code: 'CONNECTION_CLOSED' });
  });
  it('stops reconnecting when the app disconnects', async () => {
    host.mode = 'drop-after-login';
    let release!: () => void; const gate = new Promise<void>((r) => { release = r; });
    const o = opts({ reconnect: { maxAttempts: 5 }, sleep: () => gate });
    const s = await go(o); await waitFor(() => s.state === 'reconnecting');
    s.disconnect(); release();
    expect(await s.closed).toBeNull(); await new Promise((r) => setTimeout(r, 30));
    expect(host.loginCount).toBe(1);
  });
});

describe('secrets', () => {
  it('the password never appears in state, stats, errors or console output, and the host stores only its hash', async () => {
    const secret = 'S3CRET-PASSWORD-VALUE';
    const spies = (['log', 'info', 'warn', 'error', 'debug'] as const).map((k) => vi.spyOn(console, k).mockImplementation(() => {}));
    const o = opts({ password: secret }); const errs: unknown[] = [];
    await connect(o).catch((e) => errs.push(e)); // wrong password for the fake host: LOGIN_FAILED
    const o2 = opts({ password: host.password }); const s = await go(o2);
    await waitFor(() => s.stats().frames > 0);
    const blob = JSON.stringify([o.states, o.stats, errs.map((e) => [String(e), (e as Error).message, (e as Error).stack?.includes(secret)]), spies.map((x) => x.mock.calls), s.stats()]);
    expect(blob).not.toContain(secret);
    expect(JSON.stringify(o2.stats)).not.toContain(host.password);
    expect(host.allText).not.toContain(secret); // login carries only the hash
    spies.forEach((x) => x.mockRestore());
  });
  it('a ticket never appears in the viewer\'s state, stats, errors or console output, even when refused or unreadable', async () => {
    const good = mint(), bad = 'BADTICKET-' + 'x'.repeat(40);
    const spies = (['log', 'info', 'warn', 'error', 'debug'] as const).map((k) => vi.spyOn(console, k).mockImplementation(() => {}));
    const errs: ViewerErrorLike[] = [];
    const o = opts({ password: undefined, ticket: bad }); await connect(o).catch((e) => errs.push(e));
    const unknown = makeTicket({ nonce: 77 }); const o3 = opts({ password: undefined, ticket: unknown }); await connect(o3).catch((e) => errs.push(e));
    const o2 = opts({ password: undefined, ticket: good }); const s = await go(o2); await waitFor(() => s.stats().frames > 0);
    const blob = JSON.stringify([o.states, o3.states, o2.stats, errs.map((e) => [String(e), e.message, e.stack]), spies.map((x) => x.mock.calls), s.stats(), s.banner()]);
    for (const t of [good, bad, unknown]) expect(blob).not.toContain(t);
    spies.forEach((x) => x.mockRestore());
  });
});
type ViewerErrorLike = Error;

describe('input after the connection is gone', () => {
  it('sendMouse, sendKey and resize return false instead of throwing', async () => {
    host.mode = 'drop-after-login';
    const s = await go(opts({ mode: 'control' }));
    await s.closed;
    expect(s.sendMouse({ type: 'move', x: 1, y: 1 })).toBe(false);
    expect(s.sendKey({ key: 'Enter', down: true })).toBe(false);
    expect(s.resize(800, 600)).toBe(false);
  });
});
