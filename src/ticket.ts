// SPDX-License-Identifier: AGPL-3.0-only
// Session tickets. The viewer never creates or verifies one (it has no key); it sends the ticket text as the
// login credential and reads the permission bits only to show the right controls. The screen enforces them.
// Wire format (versions 1 and 2): base64url-nopad( payload || ed25519 signature ), 195 or 196 characters.
//   payload = version(1) session(16) screen(16) org(16) perms(1) not_before(8) expires(8) nonce(16) [flags(1) in v2]
import { ViewerError } from './errors.js';

export const PERM_VIEW = 1, PERM_CONTROL = 2, PERM_SHELL = 4;
export const FLAG_CLIPBOARD = 1, FLAG_FILE = 2, FLAG_NOTICE = 4;
const CHARS_V1 = 195, CHARS_V2 = 196;
const PAYLOAD_V1 = 82, PAYLOAD_V2 = 83, SIG = 64;

export interface TicketInfo {
  version: 1 | 2;
  sessionId: string; screenId: string; orgId: string;
  perms: { view: boolean; control: boolean; shell: boolean };
  /** Always all false for a version 1 ticket. */
  flags: { clipboard: boolean; file: boolean; notice: boolean };
  /** Unix seconds. */
  notBefore: number; expires: number;
}

const uuid = (b: Uint8Array) => {
  const h = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
};
const bad = (why: string) => new ViewerError('TICKET_INVALID', `not a readable session ticket: ${why}`);

function b64url(text: string): Uint8Array {
  const bin = atob(text.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

/** Shape only, no signature: a hint for the interface. Throws TICKET_INVALID for anything the screen would call malformed. */
export function parseTicketInfo(text: string): TicketInfo {
  if (text.length !== CHARS_V1 && text.length !== CHARS_V2) throw bad('wrong length');
  if (!/^[A-Za-z0-9_-]+$/.test(text)) throw bad('wrong characters');
  let raw: Uint8Array;
  try { raw = b64url(text); } catch { throw bad('not base64url'); }
  const v2 = raw.length === PAYLOAD_V2 + SIG;
  if (!v2 && raw.length !== PAYLOAD_V1 + SIG) throw bad('wrong size');
  if (raw[0] !== (v2 ? 2 : 1)) throw bad('version does not match size');
  const perms = raw[49]!, flags = v2 ? raw[PAYLOAD_V1]! : 0;
  if (perms === 0 || perms & ~7) throw bad('bad permission bits');
  if (flags & ~7) throw bad('bad flag bits');
  if (flags & (FLAG_CLIPBOARD | FLAG_FILE) && !(perms & PERM_CONTROL)) throw bad('clipboard or files without control');
  const dv = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  return {
    version: v2 ? 2 : 1,
    sessionId: uuid(raw.subarray(1, 17)), screenId: uuid(raw.subarray(17, 33)), orgId: uuid(raw.subarray(33, 49)),
    perms: { view: !!(perms & PERM_VIEW), control: !!(perms & PERM_CONTROL), shell: !!(perms & PERM_SHELL) },
    flags: { clipboard: !!(flags & FLAG_CLIPBOARD), file: !!(flags & FLAG_FILE), notice: !!(flags & FLAG_NOTICE) },
    notBefore: Number(dv.getBigInt64(50)), expires: Number(dv.getBigInt64(58)),
  };
}

/** The bytes that go in LoginRequest.password: the ticket text itself, ASCII, never hashed. */
export function ticketPasswordBytes(text: string): Uint8Array { return new TextEncoder().encode(text); }
