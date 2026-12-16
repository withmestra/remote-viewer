// SPDX-License-Identifier: AGPL-3.0-only
// The viewer tells the host when it closes a session itself (and only then), once, before the connection closes, with a fixed short text.
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { connect, type ConnectOptions, type Session } from '../src/index.js';
import { VIEWER_CLOSE_REASON } from '../src/session.js';
import { FakeHost } from './fakeHost.js';
import { FakeDecoders } from './helpers.js';
import { makeTicket } from './ticketHelper.js';

let host: FakeHost; let dec: FakeDecoders; const sessions: Session[] = []; let nonce = 5000;
beforeEach(async () => { host = await new FakeHost().ready(); dec = new FakeDecoders(); });
afterEach(async () => { for (const s of sessions.splice(0)) s.disconnect(); await host.close(); });
const opts = (extra: Partial<ConnectOptions> = {}): ConnectOptions => ({ idUrl: host.idUrl, relayUrl: host.relayUrl, hostId: host.hostId, serverKey: host.serverKey, password: host.password, mode: 'view',
  canvas: {} as HTMLCanvasElement, probe: async () => true, decoderDeps: dec.deps(), reconnect: false, ...extra });
const go = async (o: ConnectOptions = opts()) => { const s = await connect(o); sessions.push(s); return s; };
const waitFor = async (fn: () => boolean, ms = 3000) => { const t = Date.now() + ms; while (!fn()) { if (Date.now() > t) throw new Error('waitFor timed out'); await new Promise((r) => setTimeout(r, 5)); } };
void makeTicket; void nonce;

describe('the viewer says it closed the session', () => {
  it('disconnect() sends one fixed short reason, before the connection closes', async () => {
    const s = await go(); await waitFor(() => host.live.size === 1);
    s.disconnect(); s.disconnect();
    await waitFor(() => host.events.includes('closed'));
    expect(host.closeReasons).toEqual([VIEWER_CLOSE_REASON]); expect(host.events).toEqual(['reason', 'closed']);
    expect(VIEWER_CLOSE_REASON.length).toBeLessThanOrEqual(80);
  });
  it('a dropped connection sends none, and neither does giving up after failures', async () => {
    const s = await go(); await waitFor(() => host.live.size === 1);
    for (const w of [...host.sockets]) (w as { terminate(): void }).terminate();
    await s.closed; s.disconnect();
    expect(host.closeReasons).toEqual([]);
  });
  it('a login that fails sends none', async () => {
    host.loginRefusal = 'No permission';
    await expect(connect(opts())).rejects.toBeTruthy(); expect(host.closeReasons).toEqual([]);
  });
  it('a closed or reloaded tab sends it once, after letting go of keys, and the later disconnect adds none', async () => {
    const h = new Map<string, () => void>();
    (globalThis as any).window = { addEventListener: (t: string, f: () => void) => h.set(t, f), removeEventListener: (t: string) => h.delete(t) };
    try {
      const s = await go(opts({ mode: 'control', ticket: undefined })); await waitFor(() => host.live.size === 1);
      s.sendKey({ key: 'Control', code: 'ControlLeft', down: true });
      await waitFor(() => host.received.some((m) => m.key_event));
      h.get('pagehide')!(); h.get('beforeunload')!(); s.disconnect();
      await waitFor(() => host.events.includes('closed'));
      expect(host.closeReasons).toEqual([VIEWER_CLOSE_REASON]);
      const order = host.received.map((m) => (m.key_event ? (m.key_event.down ? 'down' : 'up') : m.misc?.close_reason ? 'reason' : '')).filter(Boolean);
      expect(order).toEqual(['down', 'up', 'reason']);
    } finally { delete (globalThis as any).window; }
  });
});
