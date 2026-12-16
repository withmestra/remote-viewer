// SPDX-License-Identifier: AGPL-3.0-only
// What a release build must not carry: test settings. The contract publishes a signing seed (section 7.5) so a Go implementation can check its bytes;
// anyone can sign links with it, so a page that trusts its public key trusts everyone.
export const PUBLISHED_TEST_LINK_KEYS = ['6kpsY-KcUgq-9VB7Ey7F-ZVHdq6-vnuSQh7qaRRG0iw'];

/** The reasons a config may not be built into a release page; empty when it may. */
export function releaseConfigProblems(config) {
  const p = [];
  if (config.allowUnsigned) p.push('allowUnsigned is a test setting: a release page refuses unsigned links (build with --test-build only for a test deployment)');
  for (const k of config.linkKeys ?? []) if (PUBLISHED_TEST_LINK_KEYS.includes(k?.key)) p.push(`linkKeys holds the published test key (id "${k.id}"): its secret is in the contract, so anyone could sign links`);
  return p;
}
