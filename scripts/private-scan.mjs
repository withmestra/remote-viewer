// SPDX-License-Identifier: AGPL-3.0-only
// What must never ship in a published source archive or a page build: addresses on private networks, ssh details,
// key files, private-key blocks, and the names of internal machines. Used by scripts/build-page.mjs; its own test
// (test/privateScan.test.ts) proves each pattern fires.
export const PRIVATE_PATTERNS = [
  ['private IPv4 address', String.raw`(^|[^0-9.])(192\.168\.[0-9]{1,3}\.[0-9]{1,3}|10\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}|172\.(1[6-9]|2[0-9]|3[01])\.[0-9]{1,3}\.[0-9]{1,3}|169\.254\.[0-9]{1,3}\.[0-9]{1,3}|100\.(6[4-9]|[7-9][0-9]|1[01][0-9]|12[0-7])\.[0-9]{1,3}\.[0-9]{1,3})([^0-9.]|$)`],
  ['ssh command or user@host', String.raw`(^|[^A-Za-z0-9_])ssh +(-[a-zA-Z]|[a-z0-9_]+@)|[a-z][a-z0-9_]{2,31}@[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}`],
  ['key file path', String.raw`\.ssh/|id_(rsa|ed25519|ecdsa|dsa)|[A-Za-z0-9_]+\.pem\b|[a-z0-9]_ed25519\b`],
  ['private key block', String.raw`-----BEGIN [A-Z ]*PRIVATE KEY-----`],
  ['ssh host alias', String.raw`HostKeyAlias`],
];
/** The `git grep -E` arguments for one pattern. Case-insensitive: the private list names a machine once, and any spelling of it must be caught. */
export const grepArgs = (re) => ['-I', '-n', '-i', '-E', '-e', re];
/** The same rule for text held in memory (the served files). */
export const privateRegExp = (re) => new RegExp(re, 'mi');

/** Names of internal machines, users and key files are not written in this public repo: they come from a private list, one regular expression per line
 *  (`--deny-names file` or the PRIVATE_DENY_NAMES environment variable), and the build fails on any of them. */
import { readFileSync } from 'node:fs';
export function denyNames(file) {
  if (!file) return [];
  return readFileSync(file, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map((re) => ['internal name (private list)', re]);
}

/** A release build must name its private list, and the list must hold at least one pattern: an empty or missing list would pass everything. */
export function requireDenyNames(file) {
  if (!file) throw new Error('a release build needs the private-name list (--deny-names <file> or PRIVATE_DENY_NAMES): without it internal machine and user names are not checked');
  let list;
  try { list = denyNames(file); } catch (e) { throw new Error(`the private-name list ${file} cannot be read (${e.message})`); }
  if (list.length === 0) throw new Error(`the private-name list ${file} has no patterns`);
  return list;
}
