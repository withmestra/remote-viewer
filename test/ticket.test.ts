// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest';
import nacl from 'tweetnacl';
import { readFileSync } from 'node:fs';
import { parseTicketInfo, ticketPasswordBytes, FLAG_CLIPBOARD, FLAG_FILE, FLAG_NOTICE } from '../src/ticket.js';
import { makeTicket, testSigner } from './ticketHelper.js';

const vectors = JSON.parse(readFileSync(new URL('./data/ticket_vectors.json', import.meta.url), 'utf8'));

describe('ticket wire format', () => {
  it('reads the golden version 1 tickets the screen and the server agree on', () => {
    for (const v of vectors.valid) {
      const t = parseTicketInfo(v.ticket);
      expect(t).toMatchObject({ version: 1, sessionId: v.session_id, screenId: v.screen_id, orgId: v.org_id, notBefore: v.not_before, expires: v.expires });
      expect(t.flags).toEqual({ clipboard: false, file: false, notice: false });
      expect(t.perms.view).toBe(Boolean(v.perms & 1)); expect(t.perms.control).toBe(Boolean(v.perms & 2)); expect(t.perms.shell).toBe(Boolean(v.perms & 4));
    }
  });
  it('the test builder reproduces the golden bytes exactly (same layout, same signing domain), so it can stand in for real tickets', () => {
    const seed = Uint8Array.from(Buffer.from(vectors.seed_hex, 'hex'));
    const kp = nacl.sign.keyPair.fromSeed(seed);
    expect(Buffer.from(kp.publicKey).toString('hex')).toBe(vectors.public_key_hex);
    const v = vectors.valid[0];
    const payload = Buffer.from(v.payload_hex, 'hex');
    const sig = nacl.sign.detached(Buffer.concat([Buffer.from(vectors.domain_hex, 'hex'), payload]), kp.secretKey);
    expect(Buffer.from(sig).toString('hex')).toBe(v.signature_hex);
    expect(Buffer.concat([payload, sig]).toString('base64url')).toBe(v.ticket);
    expect(makeTicket({ version: 1, perms: 1, session: v.session_id, screen: v.screen_id, org: v.org_id, notBefore: v.not_before, expires: v.expires, nonce: 0 })).toHaveLength(195);
    expect(testSigner.publicKey).toHaveLength(32);
  });
  it('version 2 carries the flags: clipboard, file, notice', () => {
    expect(parseTicketInfo(makeTicket({ perms: 3, flags: FLAG_CLIPBOARD | FLAG_FILE | FLAG_NOTICE })).flags).toEqual({ clipboard: true, file: true, notice: true });
    expect(parseTicketInfo(makeTicket({ perms: 1, flags: FLAG_NOTICE })).flags).toEqual({ clipboard: false, file: false, notice: true });
    expect(makeTicket({ flags: 0 })).toHaveLength(196);
  });
  it('refuses what the screen would call malformed, without touching a secret in the message', () => {
    const ok = makeTicket({ perms: 3 });
    const cases: [string, string][] = [
      ['', 'empty'], [ok.slice(0, 100), 'truncated'], [ok + '=', 'padded'], [ok.replace(/.$/, '*'), 'bad character'],
      [makeTicket({ perms: 0 }), 'no permission bits'], [makeTicket({ perms: 8 }), 'unknown permission bit'],
      [makeTicket({ perms: 1, flags: FLAG_CLIPBOARD }), 'clipboard without control'], [makeTicket({ perms: 3, flags: 8 }), 'unknown flag'],
    ];
    for (const [t, why] of cases) { let err: unknown; try { parseTicketInfo(t); } catch (e) { err = e; } expect(err, why).toMatchObject({ code: 'TICKET_INVALID' }); expect(String((err as Error).message)).not.toContain(t.slice(20) || 'x'); }
  });
  it('a body whose version byte disagrees with its size is refused', () => {
    const raw = Buffer.from(makeTicket({ version: 1 }), 'base64url'); raw[0] = 2;
    expect(() => parseTicketInfo(raw.toString('base64url'))).toThrow(/version/);
  });
  it('the login credential is the ticket text as ASCII bytes', () => {
    const t = makeTicket({}); const b = ticketPasswordBytes(t);
    expect(b).toHaveLength(196); expect(Buffer.from(b).toString('ascii')).toBe(t);
  });
});
