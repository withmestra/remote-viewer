// SPDX-License-Identifier: AGPL-3.0-only
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { connect, type ConnectOptions, type Session, type ViewerState, type ViewerStats } from '../src/index.js';
import { FakeHost, type HostMode } from './fakeHost.js';
import { FakeDecoders } from './helpers.js';
import type { ProbeFn } from '../src/codecs.js';

let host: FakeHost; let dec: FakeDecoders; let sessions: Session[] = [];
beforeEach(async () => { host = await new FakeHost().ready(); dec = new FakeDecoders(); });
afterEach(async () => { for (const s of sessions) s.disconnect(); sessions = []; await host.close(); });

const allProbe: ProbeFn = async () => true;
function opts(extra: Partial<ConnectOptions> = {}): ConnectOptions & { states: ViewerState[]; stats: ViewerStats[] } {
  const states: ViewerState[] = []; const stats: ViewerStats[] = [];
  return { idUrl: host.idUrl, relayUrl: host.relayUrl, hostId: host.hostId, serverKey: host.serverKey, password: host.password, mode: 'view',
    canvas: {} as HTMLCanvasElement, probe: allProbe, decoderDeps: dec.deps(), onState: (s) => states.push(s), onStats: (s) => stats.push(s), states, stats, reconnect: false, ...extra };
}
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
  it('sends the force-relay PunchHoleRequest with the licence key', async () => {
    await go(opts());
    expect(host.rendezvous[0]!.punch_hole_request).toMatchObject({ id: host.hostId, force_relay: true, licence_key: host.serverKey });
  });
  it('accepts a ticket the same way as a password, and a function credential', async () => {
    const f = vi.fn(async () => host.password);
    const s = await go(opts({ password: undefined, ticket: f })); expect(f).toHaveBeenCalledTimes(1); expect(s.state).toBe('connected');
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
    const sleeps: number[] = []; const ticket = vi.fn(async () => host.password);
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
    const o = opts({ ticket: async () => (++calls === 1 ? host.password : 'revoked'), password: undefined, reconnect: { maxAttempts: 5, baseMs: 1 }, sleep: async () => {} });
    const s = await go(o);
    expect(await s.closed).toMatchObject({ code: 'LOGIN_FAILED' });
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
  it('the credential never appears in state, stats, errors, console output or what the host stores in clear', async () => {
    const secret = 'S3CRET-TICKET-VALUE';
    const spies = (['log', 'info', 'warn', 'error', 'debug'] as const).map((k) => vi.spyOn(console, k).mockImplementation(() => {}));
    const o = opts({ password: secret }); const errs: unknown[] = [];
    await connect(o).catch((e) => errs.push(e)); // wrong password for the fake host: LOGIN_FAILED
    const o2 = opts({ password: undefined, ticket: host.password }); const s = await go(o2);
    await waitFor(() => s.stats().frames > 0);
    const blob = JSON.stringify([o.states, o.stats, errs.map((e) => [String(e), (e as Error).message, (e as Error).stack?.includes(secret)]), spies.map((x) => x.mock.calls), s.stats()]);
    expect(blob).not.toContain(secret);
    expect(JSON.stringify(o2.stats)).not.toContain(host.password);
    expect(host.allText).not.toContain(secret); // login carries only the hash
    spies.forEach((x) => x.mockRestore());
  });
});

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
