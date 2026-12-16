// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
// @ts-expect-error plain .mjs
import { PUBLISHED_TEST_LINK_KEYS, releaseConfigProblems } from '../scripts/test-keys.mjs';
import { SIGN_PUBLIC } from './page/vectors.js';

describe('a release build refuses test settings', () => {
  const ok = { linkKeys: [{ id: '1', key: 'x'.repeat(43) }] };
  it('allowUnsigned', () => { expect(releaseConfigProblems({ ...ok, allowUnsigned: true }).join()).toMatch(/allowUnsigned/); expect(releaseConfigProblems(ok)).toEqual([]); });
  it("the contract's published test key, in any position of the list", () => {
    expect(releaseConfigProblems({ linkKeys: [{ id: 'a', key: 'x'.repeat(43) }, { id: 'b', key: SIGN_PUBLIC }] }).join()).toMatch(/published test key/);
  });
  it('the list of published keys is the one in the contract and the vectors', () => {
    expect(PUBLISHED_TEST_LINK_KEYS).toContain(SIGN_PUBLIC);
    expect(readFileSync(new URL('../docs/hosted-page-contract.md', import.meta.url), 'utf8')).toContain(SIGN_PUBLIC);
  });
  it('the build script applies it unless --test-build is given', () => {
    const s = readFileSync(new URL('../scripts/build-page.mjs', import.meta.url), 'utf8');
    expect(s).toMatch(/!dev && !testBuild[^\n]*releaseConfigProblems/);
  });
});
