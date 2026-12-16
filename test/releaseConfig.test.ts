// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseConfig } from '../page/src/config.js';
// @ts-expect-error plain .mjs
import { PUBLISHED_TEST_LINK_KEYS, releaseConfigProblems } from '../scripts/test-keys.mjs';
import { SIGN_PUBLIC } from './page/vectors.js';

describe('a release build refuses test settings', () => {
  const ok = { linkKeys: [{ id: '1', key: Buffer.alloc(32, 5).toString('base64url') }] };
  it('allowUnsigned', () => { expect(releaseConfigProblems({ ...ok, allowUnsigned: true }).join()).toMatch(/allowUnsigned/); expect(releaseConfigProblems(ok)).toEqual([]); });
  it("the contract's published test key, in any position of the list", () => {
    expect(releaseConfigProblems({ linkKeys: [{ id: 'a', key: Buffer.alloc(32, 5).toString('base64url') }, { id: 'b', key: SIGN_PUBLIC }] }).join()).toMatch(/published test key/);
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

describe('R3-1: the test key in another spelling', () => {
  // The last of 43 base64url characters carries two spare bits: these decode to the same 32 bytes.
  const spellings = ['x', 'y', 'z'].map((c) => SIGN_PUBLIC.slice(0, 42) + c);
  it('refuses every spelling of the published key, and any non-standard key', () => {
    for (const k of spellings) expect(releaseConfigProblems({ linkKeys: [{ id: 'a', key: k }] }).length, k).toBeGreaterThan(0);
    expect(releaseConfigProblems({ linkKeys: [{ id: 'a', key: 'short' }] }).length).toBeGreaterThan(0);
    expect(releaseConfigProblems({ linkKeys: [{ id: 'a', key: 'x'.repeat(43) }] }).join()).toMatch(/standard/);
  });
  it('the page refuses non-standard link keys too, so an edited config fails closed', () => {
    const base = { product: 'P', relays: [{ idUrl: 'wss://a.example/ws/id', relayUrl: 'wss://a.example/ws/relay', serverKey: Buffer.alloc(32, 1).toString('base64') }], links: { viewerSource: 'x', viewerLicences: 'x', hostSource: 'x', hostLicences: 'x' } };
    const good = Buffer.alloc(32, 5).toString('base64url');
    expect(parseConfig({ ...base, linkKeys: [{ id: '1', key: good }] })).not.toBeNull();
    for (const key of [SIGN_PUBLIC.slice(0, 42) + 'x', 'x'.repeat(43)]) expect(parseConfig({ ...base, linkKeys: [{ id: '1', key }] }), key).toBeNull();
  });
});

describe('R3-2/R3-4: the marks in the version, and the test-build label', () => {
  const run = (...args: string[]) => {
    const out = mkdtempSync(join(tmpdir(), 'rvpage-'));
    const cfgFile = join(out, 'cfg.json'); writeFileSync(cfgFile, JSON.stringify({ product: 'P', allowUnsigned: true, relays: [{ idUrl: 'wss://a.example/ws/id', relayUrl: 'wss://a.example/ws/relay', serverKey: Buffer.alloc(32, 1).toString('base64') }] }));
    const deny = join(out, 'deny.txt'); writeFileSync(deny, `${['no', 'such', 'name'].join('_')}_${'q' + 'z'}\n`); // a name nothing holds (built from pieces so this file does not match it)
    const r = spawnSync('node', ['scripts/build-page.mjs', '--deny-names', deny, '--out', join(out, 'o'), '--config', cfgFile, ...args], { encoding: 'utf8' });
    const js = existsSync(join(out, 'o', 'viewer.js')) ? readFileSync(join(out, 'o', 'viewer.js'), 'utf8') : '';
    rmSync(out, { recursive: true }); return { r, js, version: /\d+\.\d+\.\d+\+[0-9a-f]+(-dev|-test)?/.exec(js)?.[0] ?? '' };
  };
  it('--dev ends the version -dev and says it is a test build; --test-build ends it -test and says so', () => {
    const d = run('--dev'); expect(d.version).toMatch(/-dev$/); expect(d.r.stdout).toMatch(/TEST BUILD, not for release/);
    const t = run('--test-build', '--dev'); expect(t.version).toMatch(/-dev$/);
  });
  it('--test-build alone marks -test (on a clean tree)', () => {
    const t = run('--test-build'); if (t.r.status !== 0) { expect(t.r.stderr).toMatch(/uncommitted|untracked/); return; }
    expect(t.version).toMatch(/-test$/); expect(t.r.stdout).toMatch(/TEST BUILD, not for release/);
  });
  it('the page shows the label only for a marked version', () => {
    const v = readFileSync(new URL('../page/src/view.ts', import.meta.url), 'utf8');
    expect(v).toMatch(/-\(dev\|test\)/); expect(readFileSync(new URL('../page/index.html', import.meta.url), 'utf8')).toMatch(/id="testbuild"[^>]*hidden/);
  });
  it('the build script keeps the marks and says why', () => {
    const s = readFileSync(new URL('../scripts/build-page.mjs', import.meta.url), 'utf8');
    expect(s).toMatch(/publish\.sh[^\n]*(refuses|relies)/i);
  });
});
