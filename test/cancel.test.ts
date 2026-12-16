// SPDX-License-Identifier: AGPL-3.0-only
// Cancel stops the session at every step of the connect, including the login: nothing secret leaves after it and the host keeps no live session.
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { connect, type ConnectOptions, type Session } from '../src/index.js';
import { FakeHost } from './fakeHost.js';
import { FakeDecoders } from './helpers.js';
import { makeTicket } from './ticketHelper.js';

let host: FakeHost; let sessions: Session[] = [];
beforeEach(async () => { host = await new FakeHost().ready(); });
afterEach(async () => { for (const s of sessions) s.disconnect(); sessions = []; await host.close(); });
const opts = (t: string, signal: AbortSignal): ConnectOptions => ({ idUrl: host.idUrl, relayUrl: host.relayUrl, hostId: host.hostId, serverKey: host.serverKey, ticket: t, mode: 'control', canvas: {} as HTMLCanvasElement, probe: async () => true, decoderDeps: new FakeDecoders().deps(), reconnect: false, signal });
const ticket = () => { const t = makeTicket({ nonce: 7 }); host.tickets.add(t); return t; };
const settle = () => new Promise((r) => setTimeout(r, 150));

describe('cancel while connecting', () => {
  for (const stage of ['id', 'request', 'key'] as const) {
    it(`at the ${stage} step: CANCELLED, the ticket is never sent, the host has no session`, async () => {
      const ac = new AbortController(); host.holdMs[stage] = 300; host.onStage = (s) => { if (s === stage) ac.abort(); };
      const t = ticket();
      await expect(connect(opts(t, ac.signal))).rejects.toMatchObject({ code: 'CANCELLED' });
      await settle();
      expect(host.logins).toHaveLength(0); expect(host.ticketLogins).toEqual([]); expect(host.tickets.has(t)).toBe(true);
      expect(host.live.size).toBe(0); expect(host.sockets.size).toBe(0);
    });
  }
  it('before anything opens', async () => {
    const ac = new AbortController(); ac.abort();
    await expect(connect(opts(ticket(), ac.signal))).rejects.toMatchObject({ code: 'CANCELLED' });
    expect(host.rendezvous).toHaveLength(0);
  });
  it('while the screen waits for someone to press Allow: CANCELLED, the sockets close, no live session, nothing resolves to connected', async () => {
    host.loginDelayMs = 400; const ac = new AbortController(); host.onStage = (s) => { if (s === 'login') setTimeout(() => ac.abort(), 20); };
    await expect(connect(opts(ticket(), ac.signal))).rejects.toMatchObject({ code: 'CANCELLED' });
    await new Promise((r) => setTimeout(r, 600));
    expect(host.live.size).toBe(0); expect(host.sockets.size).toBe(0); expect(host.ticketLogins).toEqual([]);
  });
});
