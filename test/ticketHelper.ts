// SPDX-License-Identifier: AGPL-3.0-only
// Builds tickets in the documented wire format, signed with a test key, so tests exercise real-shaped ones.
import nacl from 'tweetnacl';

export const testSigner = nacl.sign.keyPair.fromSeed(new Uint8Array(32).map((_, i) => i));
const b64url = (b: Uint8Array) => Buffer.from(b).toString('base64url');
const uuidBytes = (u: string) => Uint8Array.from(Buffer.from(u.replace(/-/g, ''), 'hex'));

export interface TicketSpec { version?: 1 | 2; perms?: number; flags?: number; session?: string; screen?: string; org?: string; notBefore?: number; expires?: number; nonce?: number }
export function makeTicket(t: TicketSpec = {}): string {
  const v2 = (t.version ?? 2) === 2;
  const p = new Uint8Array(v2 ? 83 : 82);
  const dv = new DataView(p.buffer);
  p[0] = v2 ? 2 : 1;
  p.set(uuidBytes(t.session ?? '11111111-2222-4333-8444-555555555555'), 1);
  p.set(uuidBytes(t.screen ?? 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee'), 17);
  p.set(uuidBytes(t.org ?? '01234567-89ab-4cde-8f01-23456789abcd'), 33);
  p[49] = t.perms ?? 3;
  dv.setBigInt64(50, BigInt(t.notBefore ?? 1_800_000_000)); dv.setBigInt64(58, BigInt(t.expires ?? 1_800_000_300));
  p.fill((t.nonce ?? 1) & 0xff, 66, 82);
  if (v2) p[82] = t.flags ?? 0;
  const domain = new TextEncoder().encode(`mestra-remote-ticket-v${v2 ? 2 : 1}\0`);
  const msg = new Uint8Array(domain.length + p.length); msg.set(domain); msg.set(p, domain.length);
  const sig = nacl.sign.detached(msg, testSigner.secretKey);
  const out = new Uint8Array(p.length + 64); out.set(p); out.set(sig, p.length);
  return b64url(out);
}
