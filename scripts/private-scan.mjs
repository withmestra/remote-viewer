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
/** The `git grep -E` arguments for one pattern. */
export const grepArgs = (re) => ['-I', '-n', '-E', '-e', re];

/** Names of internal machines, users and key files are not written in this public repo: they come from a private list, one regular expression per line
 *  (`--deny-names file` or the PRIVATE_DENY_NAMES environment variable), and the build fails on any of them. */
import { readFileSync } from 'node:fs';
export function denyNames(file) {
  if (!file) return [];
  return readFileSync(file, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map((re) => ['internal name (private list)', re]);
}
