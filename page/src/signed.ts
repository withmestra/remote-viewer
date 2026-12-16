// SPDX-License-Identifier: AGPL-3.0-only
// The signed details block of a link (docs/hosted-page-contract.md, section 7). The server signs the facts the page relies on; the page checks
// the signature against the public keys in its own config.json before it opens any socket. Verified details replace anything else in the link.
import nacl from 'tweetnacl';
import { sha256 } from '@noble/hashes/sha2.js';
import { cleanText, relayUrlOk, type Link } from './link.js';

/** Domain string: the signature covers these bytes, a zero byte, then the details bytes exactly as they travel in the link. */
export const LINK_DOMAIN = 'mestra-remote-link-v1';
export interface LinkKey { id: string; /** ed25519 public key, base64url, 32 bytes. */ key: string }
export interface SignedLink { ticket: string; /** base64url of the details JSON bytes. */ details: string; /** base64url, 64 bytes. */ sig: string; kid?: string }
export type Verified = { ok: true; link: Link } | { ok: false; why: 'untrusted'; detail: string };

const B64URL = /^[A-Za-z0-9_-]*$/;
export function b64uDecode(s: string): Uint8Array | null {
  if (!B64URL.test(s)) return null;
  try { const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '=')); return Uint8Array.from(bin, (c) => c.charCodeAt(0)); } catch { return null; }
}
export const b64uEncode = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
/** The bytes that are signed. */
export function signedMessage(detailsBytes: Uint8Array): Uint8Array {
  const d = new TextEncoder().encode(LINK_DOMAIN); const m = new Uint8Array(d.length + 1 + detailsBytes.length); m.set(d); m.set(detailsBytes, d.length + 1); return m;
}
export const ticketHash = (ticket: string) => b64uEncode(sha256(new TextEncoder().encode(ticket)));

const HOST = /^[A-Za-z0-9_-]{1,64}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const no = (detail: string): Verified => ({ ok: false, why: 'untrusted', detail });
const num = (v: unknown, max: number) => (v === undefined || v === null ? undefined : typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= max ? v : NaN);

/** Verifies the signature, then reads the details and binds them to this ticket and this page's origin. Nothing here opens a connection. */
export function verifyLink(s: SignedLink, keys: LinkKey[], origin: string): Verified {
  const details = b64uDecode(s.details), sig = b64uDecode(s.sig);
  if (!details || !sig || sig.length !== 64) return no('encoding');
  const candidates = (s.kid ? keys.filter((k) => k.id === s.kid) : keys).map((k) => b64uDecode(k.key)).filter((k): k is Uint8Array => k !== null && k.length === 32);
  if (candidates.length === 0) return no('no key');
  const msg = signedMessage(details);
  if (!candidates.some((k) => nacl.sign.detached.verify(msg, sig, k))) return no('signature');
  let o: Record<string, unknown>;
  try { o = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(details)); } catch { return no('json'); }
  if (!o || typeof o !== 'object' || Array.isArray(o) || o.v !== 1) return no('version');
  if (o.origin !== origin) return no('origin');
  if (o.ticketHash !== ticketHash(s.ticket)) return no('ticket');
  const host = o.host, hostKey = o.hostKey, relay = o.relay, mode = o.mode;
  if (typeof host !== 'string' || !HOST.test(host)) return no('host');
  if (typeof hostKey !== 'string' || !B64URL.test(hostKey) || hostKey.length !== 43) return no('hostKey');
  if (typeof relay !== 'string' || relay.length > 300 || !relayUrlOk(relay)) return no('relay');
  if (mode !== 'view' && mode !== 'control') return no('mode');
  const link: Link = { ticket: s.ticket, host, mode, hostKey, relay };
  for (const k of ['name', 'org'] as const) { const v = o[k]; if (v !== undefined && v !== null) { if (typeof v !== 'string') return no(k); const c = cleanText(v, 80); if (c) link[k] = c; } }
  if (o.session !== undefined && o.session !== null) { if (typeof o.session !== 'string' || !UUID.test(o.session)) return no('session'); link.session = o.session.toLowerCase(); }
  if (o.back !== undefined && o.back !== null) { if (typeof o.back !== 'string' || o.back.length > 500 || !/^https:\/\/[^\s]+$/.test(o.back)) return no('back'); link.back = o.back; }
  for (const [k, max] of [['ends', 4e10], ['limit', 86400], ['idle', 86400], ['approval', 600]] as const) {
    const n = num(o[k], max); if (n !== undefined && Number.isNaN(n)) return no(k); if (n !== undefined) link[k] = n;
  }
  return { ok: true, link };
}
