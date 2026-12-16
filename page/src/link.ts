// SPDX-License-Identifier: AGPL-3.0-only
// The link: everything a session needs arrives in the URL fragment, which no server or log ever sees.
// The contract is docs/hosted-page-contract.md; this file is its reference reader.
import type { SignedLink } from './signed.js';

export interface Link {
  ticket: string;
  host: string;
  mode: 'view' | 'control';
  /** The relay the link was made for (exact relay URL); absent = the page's default. */
  relay?: string;
  /** The host's own ed25519 public key (base64url, 32 bytes). Required: a link without it is refused, so a host that cannot prove it is the one the link was made for never sees the ticket. */
  hostKey: string;
  session?: string;
  /** Display only, and not proof of anything: the link is not signed. Cleaned and capped. */
  name?: string; org?: string;
  /** Unix seconds: the session's hard end, and its maximum length in seconds. */
  ends?: number; limit?: number;
  /** Seconds of no input in this page before the page ends the session itself. */
  idle?: number;
  /** Seconds someone at the screen has to press Allow (0 or absent: no approval step). */
  approval?: number;
  /** Where "Back to the screen's page" goes: an https URL whose origin is on the page's returnOrigins list (otherwise the tab just closes). */
  back?: string;
}
/** `signed`: the link carries a signed details block (ticket, details, sig); nothing else in it is read. */
export type ParsedLink = { ok: true; link: Link } | { ok: true; signed: SignedLink } | { ok: false; why: 'empty' | 'malformed'; field?: string };

const B64URL = /^[A-Za-z0-9_-]+$/;
const HOST = /^[A-Za-z0-9_-]{1,64}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const KNOWN = ['v', 'details', 'sig', 'kid', 'ticket', 'host', 'mode', 'relay', 'hostKey', 'session', 'name', 'org', 'ends', 'limit', 'idle', 'approval', 'back'] as const;

/** Display text from a link: control, format and bidirectional characters removed, spaces folded, at most n characters. */
export const cleanText = (s: string, n: number) => Array.from(s.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, ' ').replace(/\s+/g, ' ').trim()).slice(0, n).join('');
/** ws:// is for a relay on the same machine only; everything else is wss://. */
export const relayUrlOk = (u: string) => /^wss:\/\/[^\s/]+(\/\S*)?$/.test(u) || /^ws:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?(\/\S*)?$/.test(u);
const int = (s: string | null, max: number) => (s === null || s === '' ? undefined : /^\d{1,10}$/.test(s) && Number(s) <= max ? Number(s) : NaN);

/** Reads a fragment (with or without the leading #). Unknown fields are ignored; a known field that is malformed refuses the link. */
export function parseFragment(fragment: string): ParsedLink {
  const text = fragment.replace(/^#/, '');
  if (text === '') return { ok: false, why: 'empty' };
  const p = new URLSearchParams(text);
  const bad = (field: string): ParsedLink => ({ ok: false, why: 'malformed', field });
  if (p.has('v') && p.get('v') !== '1') return bad('v');
  const ticket = p.get('ticket') ?? '';
  if (!B64URL.test(ticket) || (ticket.length !== 195 && ticket.length !== 196)) return bad('ticket');
  if (p.has('details') || p.has('sig')) {
    const details = p.get('details') ?? '', sig = p.get('sig') ?? '', kid = p.get('kid');
    if (!B64URL.test(details) || details.length < 10 || details.length > 6000) return bad('details');
    if (!B64URL.test(sig) || sig.length !== 86) return bad('sig');
    if (kid !== null && !/^[A-Za-z0-9_.-]{1,40}$/.test(kid)) return bad('kid');
    return { ok: true, signed: { ticket, details, sig, ...(kid ? { kid } : {}) } };
  }
  const host = p.get('host') ?? '';
  if (!HOST.test(host)) return bad('host');
  const mode = p.get('mode');
  if (mode !== 'view' && mode !== 'control') return bad('mode');
  const hk = p.get('hostKey') ?? '';
  if (!B64URL.test(hk) || hk.length !== 43) return bad('hostKey');
  const link: Link = { ticket, host, mode, hostKey: hk };
  const relay = p.get('relay');
  if (relay) { if (relay.length > 300 || !relayUrlOk(relay)) return bad('relay'); link.relay = relay; }
  const session = p.get('session');
  if (session) { if (!UUID.test(session)) return bad('session'); link.session = session.toLowerCase(); }
  const name = p.get('name') ? cleanText(p.get('name')!, 80) : ''; if (name) link.name = name;
  const org = p.get('org') ? cleanText(p.get('org')!, 80) : ''; if (org) link.org = org;
  const back = p.get('back'); if (back) { if (back.length > 500 || !/^https:\/\/[^\s]+$/.test(back)) return bad('back'); link.back = back; }
  for (const [k, max] of [['ends', 4e10], ['limit', 86400], ['idle', 86400], ['approval', 600]] as const) {
    const n = int(p.get(k), max);
    if (n !== undefined && Number.isNaN(n)) return bad(k);
    if (n !== undefined) link[k] = n;
  }
  return { ok: true, link };
}

/** The first thing the page does: take the fragment and remove it from the address, history and anything that reads the URL. */
export function consumeFragment(loc: { hash: string; pathname: string; search: string }, hist: { replaceState(d: unknown, t: string, u: string): void }): string {
  const hash = loc.hash;
  if (hash !== '') hist.replaceState(null, '', loc.pathname + loc.search);
  return hash;
}
