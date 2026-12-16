// SPDX-License-Identifier: AGPL-3.0-only
// The commit a host was built from arrives in peer_info.platform_additions.mestra_commit (the version stays plain "1.5.5": peers read it as numbers).
import { describe, expect, it } from 'vitest';
import { hostBuildFor, hostCommitFrom, parseConfig } from '../../page/src/config.js';

const C = 'abcdef0123456789abcdef0123456789abcdef01';
const cfg = parseConfig({ product: 'P', allowUnsigned: true, relays: [{ idUrl: 'wss://a.example/ws/id', relayUrl: 'wss://a.example/ws/relay', serverKey: Buffer.alloc(32, 1).toString('base64') }],
  links: { viewerSource: 'x', viewerLicences: 'x', hostSource: 'x', hostLicences: 'x', hostBuilds: [{ version: '1.5.5', commit: C, source: 's', licences: 'l' }] } })!;
const pa = (o: object) => JSON.stringify(o);

describe('reading mestra_commit', () => {
  it('a full lowercase commit id is a commit', () => { expect(hostCommitFrom(pa({ mestra_commit: C }))).toEqual({ kind: 'commit', commit: C }); });
  it('"uncommitted" is its own answer and is never a commit', () => { expect(hostCommitFrom(pa({ mestra_commit: 'uncommitted' }))).toEqual({ kind: 'uncommitted' }); });
  it.each([[''], ['{}'], ['not json'], [pa({ mestra_commit: 'abcdef0' })], [pa({ mestra_commit: C.toUpperCase() })], [pa({ mestra_commit: C + '0' })], [pa({ mestra_commit: 5 })], [pa([C])], [pa({ mestra_commit: 'zz' + C.slice(2) })]])('anything else is "not reported": %s', (raw) => {
    expect(hostCommitFrom(raw)).toEqual({ kind: 'none' });
  });
  it('a non-string is not reported', () => { expect(hostCommitFrom(undefined as unknown as string)).toEqual({ kind: 'none' }); });
});

describe('what the page may call exact', () => {
  it('only a reported commit that equals a published build', () => {
    expect(hostBuildFor(cfg, { kind: 'commit', commit: C }).exact).toBe(true);
    expect(hostBuildFor(cfg, { kind: 'commit', commit: '1'.repeat(40) })).toMatchObject({ exact: false, build: null });
  });
  it('an unconfirmed or uncommitted build is never exact, even though a build is published', () => {
    expect(hostBuildFor(cfg, { kind: 'none' }).exact).toBe(false);
    expect(hostBuildFor(cfg, { kind: 'uncommitted' }).exact).toBe(false); expect(hostBuildFor(cfg, { kind: 'uncommitted' }).build).toBeNull();
  });
  it('a short prefix of a published commit is not a match', () => { expect(hostBuildFor(cfg, { kind: 'commit', commit: C.slice(0, 12) } as never).exact).toBe(false); });
});
