// SPDX-License-Identifier: AGPL-3.0-only
// What a release build must not carry: test settings. The contract publishes a signing seed (section 7.5) so a Go implementation can check its bytes;
// anyone can sign links with it, so a page that trusts its public key trusts everyone.
export const PUBLISHED_TEST_LINK_KEYS = ['6kpsY-KcUgq-9VB7Ey7F-ZVHdq6-vnuSQh7qaRRG0iw'];

/** 32 bytes in the one standard base64url spelling (the last of 43 characters has two spare bits: other spellings decode to the same key). */
export const isStandardKey = (k) => typeof k === 'string' && /^[A-Za-z0-9_-]{43}$/.test(k) && Buffer.from(k, 'base64url').toString('base64url') === k;

/** The reasons a config may not be built into a release page; empty when it may. */
export function releaseConfigProblems(config) {
  const p = [];
  if (config.allowUnsigned) p.push('allowUnsigned is a test setting: a release page refuses unsigned links (build with --test-build only for a test deployment)');
  const published = PUBLISHED_TEST_LINK_KEYS.map((k) => Buffer.from(k, 'base64url').toString('hex'));
  for (const k of config.linkKeys ?? []) {
    if (!isStandardKey(k?.key)) { p.push(`linkKeys entry "${k?.id}" is not 32 bytes in the standard base64url spelling (43 characters, last one with its spare bits zero)`); continue; }
    if (published.includes(Buffer.from(k.key, 'base64url').toString('hex'))) p.push(`linkKeys holds the published test key (id "${k.id}"): its secret is in the contract, so anyone could sign links`);
  }
  return p;
}
