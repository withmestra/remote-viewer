// SPDX-License-Identifier: AGPL-3.0-only
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { connect, type ConnectOptions, type Session } from '../src/index.js';
import { FakeHost } from './fakeHost.js';
import { FakeDecoders } from './helpers.js';
import { makeTicket } from './ticketHelper.js';

let host: FakeHost; let sessions: Session[] = [];
beforeEach(async () => { host = await new FakeHost().ready(); });
afterEach(async () => { for (const s of sessions) s.disconnect(); sessions = []; await host.close(); });
const opts = (t: string, extra: Partial<ConnectOptions> = {}): ConnectOptions => ({ idUrl: host.idUrl, relayUrl: host.relayUrl, hostId: host.hostId, serverKey: host.serverKey, ticket: t, mode: 'control', canvas: {} as HTMLCanvasElement, probe: async () => true, decoderDeps: new FakeDecoders().deps(), reconnect: false, ...extra });
const ticket = () => { const t = makeTicket({ nonce: 42 }); host.tickets.add(t); return t; };
const url = (b: Uint8Array) => Buffer.from(b).toString('base64url');

describe('pinned host key', () => {
  it('a host with another key is refused before the ticket is sent, and the ticket stays unused', async () => {
    const t = ticket();
    await expect(connect(opts(t, { hostKey: url(new Uint8Array(32).fill(9)) }))).rejects.toMatchObject({ code: 'HOST_MISMATCH' });
    expect(host.logins).toHaveLength(0); expect(host.ticketLogins).toEqual([]); expect(host.tickets.has(t)).toBe(true);
    expect(host.allText).not.toContain(t);
  });
  it('a key of the wrong length or not base64 is a mismatch too', async () => {
    for (const k of ['AAAA', '!!!!', '']) await expect(connect(opts(ticket(), { hostKey: k }))).rejects.toMatchObject({ code: 'HOST_MISMATCH' });
    expect(host.logins).toHaveLength(0);
  });
  it('the host\'s real key connects, as base64url without padding or as standard base64', async () => {
    for (const k of [url(host.hostSign.publicKey), Buffer.from(host.hostSign.publicKey).toString('base64')]) {
      host.tickets.clear(); const s = await connect(opts(ticket(), { hostKey: k })); sessions.push(s); expect(s.state).toBe('connected'); s.disconnect();
    }
  });
  it('without a hostKey nothing changes', async () => { const s = await connect(opts(ticket())); sessions.push(s); expect(s.state).toBe('connected'); });
});
