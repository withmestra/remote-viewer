// SPDX-License-Identifier: AGPL-3.0-only
// The link: everything a session needs arrives in the URL fragment, which no server or log ever sees.
// The contract is docs/hosted-page-contract.md; this file is its reference reader.

export interface Link {
  ticket: string;
  host: string;
  mode: 'view' | 'control';
  /** The relay the link was made for (exact relay URL); absent = the page's default. */
  relay?: string;
  /** The host's own ed25519 public key (base64url, 32 bytes). When present a different host is refused before the ticket is sent. */
  hostKey?: string;
  session?: string;
  /** Display only. */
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
export type ParsedLink = { ok: true; link: Link } | { ok: false; why: 'empty' | 'malformed'; field?: string };

const B64URL = /^[A-Za-z0-9_-]+$/;
const HOST = /^[A-Za-z0-9_-]{1,64}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const KNOWN = ['v', 'ticket', 'host', 'mode', 'relay', 'hostKey', 'session', 'name', 'org', 'ends', 'limit', 'idle', 'approval', 'back'] as const;

const clip = (s: string, n: number) => Array.from(s).slice(0, n).join('');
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
  const host = p.get('host') ?? '';
  if (!HOST.test(host)) return bad('host');
  const mode = p.get('mode');
  if (mode !== 'view' && mode !== 'control') return bad('mode');
  const link: Link = { ticket, host, mode };
  const relay = p.get('relay');
  if (relay) { if (relay.length > 300 || !/^wss?:\/\/[^\s]+$/.test(relay)) return bad('relay'); link.relay = relay; }
  const hk = p.get('hostKey');
  if (hk) { if (!B64URL.test(hk) || hk.length !== 43) return bad('hostKey'); link.hostKey = hk; }
  const session = p.get('session');
  if (session) { if (!UUID.test(session)) return bad('session'); link.session = session.toLowerCase(); }
  const name = p.get('name'); if (name) link.name = clip(name, 120);
  const org = p.get('org'); if (org) link.org = clip(org, 120);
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
