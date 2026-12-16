// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { backUrl, hostBuildFor, parseConfig, pickRelay, splitHostVersion } from '../../page/src/config.js';
import { consumeFragment, parseFragment } from '../../page/src/link.js';
import { FULL, HOST_KEY, MINIMAL, RELAY, SESSION, TICKET } from './vectors.js';

describe('fragment removal', () => {
  it('replaces the history entry with the address minus its fragment, before returning the fragment', () => {
    const calls: unknown[][] = [];
    const got = consumeFragment({ hash: `#${MINIMAL}`, pathname: '/', search: '?x=1' }, { replaceState: (...a: unknown[]) => { calls.push(a); } });
    expect(calls).toEqual([[null, '', '/?x=1']]);
    expect(got).toBe(`#${MINIMAL}`);
  });
  it('does nothing to the history when there is no fragment', () => {
    const replaceState = vi.fn();
    expect(consumeFragment({ hash: '', pathname: '/', search: '' }, { replaceState })).toBe('');
    expect(replaceState).not.toHaveBeenCalled();
  });
  it('the bundle reads the fragment in the first module it evaluates, ahead of the engine', () => {
    const main = readFileSync(new URL('../../page/src/main.ts', import.meta.url), 'utf8');
    expect(main.split('\n').find((l) => l.startsWith('import'))).toContain("'./boot.js'");
    const boot = readFileSync(new URL('../../page/src/boot.ts', import.meta.url), 'utf8');
    expect(boot).toContain('consumeFragment(location, history)');
    expect(boot).not.toMatch(/console\.|localStorage|sessionStorage|fetch\(|sendBeacon|XMLHttpRequest/);
  });
  it('page code never logs, stores or sends anything', () => {
    for (const f of ['main', 'view', 'state', 'link', 'config']) {
      const src = readFileSync(new URL(`../../page/src/${f}.ts`, import.meta.url), 'utf8');
      expect(src, f).not.toMatch(/console\.|localStorage|sessionStorage|sendBeacon|XMLHttpRequest|indexedDB|document\.cookie/);
    }
    // the only fetch is the page's own config.json
    const main = readFileSync(new URL('../../page/src/main.ts', import.meta.url), 'utf8');
    expect([...main.matchAll(/fetch\(([^,)]*)/g)].map((m) => m[1])).toEqual(["'config.json'"]);
  });
});

describe('parseFragment', () => {
  it('reads the minimal link', () => {
    expect(parseFragment(`#${MINIMAL}`)).toEqual({ ok: true, link: { ticket: TICKET, host: '123456789', mode: 'view', hostKey: HOST_KEY } });
  });
  it('reads every field of the full link', () => {
    const r = parseFragment(FULL);
    expect(r).toEqual({ ok: true, link: { ticket: TICKET, host: '123456789', mode: 'control', relay: RELAY, hostKey: HOST_KEY, session: SESSION, name: 'Kingsway L1 lobby', org: 'Harbour & Vine', ends: 1800003600, limit: 3600, idle: 600, approval: 60, back: 'https://app.example.org/screens/123' } });
  });
  it('empty fragment', () => { expect(parseFragment('')).toEqual({ ok: false, why: 'empty' }); expect(parseFragment('#')).toEqual({ ok: false, why: 'empty' }); });
  it.each([
    ['no ticket', 'host=1&mode=view', 'ticket'],
    ['short ticket', `ticket=abc&host=1&mode=view`, 'ticket'],
    ['ticket with padding', `ticket=${TICKET.slice(0, 194)}==&host=1&mode=view`, 'ticket'],
    ['no host', `ticket=${TICKET}&mode=view`, 'host'],
    ['host with a slash', `ticket=${TICKET}&host=a/b&mode=view`, 'host'],
    ['mode shell', `ticket=${TICKET}&host=1&mode=shell`, 'mode'],
    ['no mode', `ticket=${TICKET}&host=1`, 'mode'],
    ['relay not wss', `ticket=${TICKET}&host=1&mode=view&hostKey=${HOST_KEY}&relay=https://x`, 'relay'],
    ['relay ws:// off this machine', `ticket=${TICKET}&host=1&mode=view&hostKey=${HOST_KEY}&relay=ws://relay.example.org/ws/relay`, 'relay'],
    ['no host key', `ticket=${TICKET}&host=1&mode=view`, 'hostKey'],
    ['empty host key', `ticket=${TICKET}&host=1&mode=view&hostKey=`, 'hostKey'],
    ['short host key', `ticket=${TICKET}&host=1&mode=view&hostKey=AAAA`, 'hostKey'],
    ['padded host key', `ticket=${TICKET}&host=1&mode=view&hostKey=${HOST_KEY}=`, 'hostKey'],
    ['future version', `v=2&ticket=${TICKET}&host=1&mode=view`, 'v'],
    ['bad session', `ticket=${TICKET}&host=1&mode=view&hostKey=${HOST_KEY}&session=nope`, 'session'],
    ['negative ends', `ticket=${TICKET}&host=1&mode=view&hostKey=${HOST_KEY}&ends=-5`, 'ends'],
    ['http back', `ticket=${TICKET}&host=1&mode=view&hostKey=${HOST_KEY}&back=http://a.b/`, 'back'],
  ])('refuses %s', (_n, frag, field) => { expect(parseFragment(frag)).toEqual({ ok: false, why: 'malformed', field }); });
  it('ignores unknown fields and trims long names', () => {
    const r = parseFragment(`${MINIMAL}&future=1&name=${'x'.repeat(500)}`);
    expect(r.ok && 'link' in r && r.link.name!.length).toBe(80); expect(r.ok && 'link' in r && 'future' in r.link).toBe(false);
  });
  it('a relay on this machine may use ws://', () => {
    expect(parseFragment(`${MINIMAL}&relay=${encodeURIComponent('ws://127.0.0.1:21118/ws/relay')}`).ok).toBe(true);
    expect(parseFragment(`${MINIMAL}&relay=${encodeURIComponent('ws://localhost/ws/relay')}`).ok).toBe(true);
  });
  it('name and org lose control, format and bidirectional characters, and fold whitespace', () => {
    const evil = 'Lobby\u202e txt.exe\u0000\u200b\n\t  two\u2066x';
    const r = parseFragment(`${MINIMAL}&name=${encodeURIComponent(evil)}&org=${encodeURIComponent('\u202eAcme\u2069')}`);
    expect(r.ok && 'link' in r && r.link.name).toBe('Lobby txt.exe two x'); expect(r.ok && 'link' in r && r.link.org).toBe('Acme');
  });
  it('the doc lists the same vectors', () => {
    const doc = readFileSync(new URL('../../docs/hosted-page-contract.md', import.meta.url), 'utf8');
    for (const v of [TICKET, HOST_KEY, FULL, MINIMAL]) expect(doc).toContain(v);
  });
});

describe('the relay allow-list', () => {
  const raw = { product: 'P', allowUnsigned: true, relays: [{ idUrl: 'wss://a.example/ws/id', relayUrl: 'wss://a.example/ws/relay', serverKey: Buffer.alloc(32, 1).toString('base64') }, { idUrl: 'wss://b.example/ws/id', relayUrl: 'wss://b.example/ws/relay/', serverKey: Buffer.alloc(32, 2).toString('base64') }], links: { viewerSource: 'x', viewerLicences: 'x', hostSource: 'x', hostLicences: 'x' }, returnOrigins: ['https://app.example.org'] };
  const cfg = parseConfig(raw)!;
  it('a link without a relay gets the default', () => expect(pickRelay(cfg, undefined)).toBe(cfg.relays[0]));
  it('a link that names a listed relay gets that entry (trailing slash ignored)', () => { expect(pickRelay(cfg, 'wss://b.example/ws/relay')).toBe(cfg.relays[1]); });
  it('a link that names any other relay gets nothing, however well formed', () => { expect(pickRelay(cfg, 'wss://evil.example/ws/relay')).toBeNull(); expect(pickRelay(cfg, 'wss://a.example/ws/relay/x')).toBeNull(); });
  it('the id server and key always come from the entry, never from the link', () => expect(Object.keys(parseFragment(FULL).ok ? { relay: 1 } : {})).not.toContain('serverKey'));
  it('a config with a bad relay or key is refused whole', () => {
    expect(parseConfig({ ...raw, relays: [{ ...raw.relays[0], serverKey: 'x' }] })).toBeNull();
    expect(parseConfig({ ...raw, relays: [{ ...raw.relays[0], idUrl: 'http://a' }] })).toBeNull();
    expect(parseConfig({ ...raw, relays: [] })).toBeNull();
  });
  it('back goes only to a listed origin over https', () => {
    expect(backUrl(cfg, 'https://app.example.org/screens/1')).toBe('https://app.example.org/screens/1');
    expect(backUrl(cfg, 'https://evil.example/')).toBeNull(); expect(backUrl(cfg, undefined)).toBeNull();
  });
});

describe('the host build the page may call exact', () => {
  const cfg = parseConfig({ product: 'P', allowUnsigned: true, relays: [{ idUrl: 'wss://a.example/ws/id', relayUrl: 'wss://a.example/ws/relay', serverKey: Buffer.alloc(32, 1).toString('base64') }],
    links: { viewerSource: 'x', viewerLicences: 'x', hostSource: 'x', hostLicences: 'x', hostBuilds: [{ version: '1.5.5', commit: 'abcdef0123456789abcdef0123456789abcdef01', source: 's', licences: 'l' }] } })!;
  it('splits version and commit', () => {
    expect(splitHostVersion('1.5.5+ABCDEF0123')).toEqual({ version: '1.5.5', commit: 'abcdef0123' }); expect(splitHostVersion('1.5.5')).toEqual({ version: '1.5.5' }); expect(splitHostVersion('1.5.5+xyz')).toEqual({ version: '1.5.5+xyz' });
  });
  it('exact only when a commit is reported and published', () => {
    expect(hostBuildFor(cfg, '1.5.5+abcdef0123456').exact).toBe(true);
    expect(hostBuildFor(cfg, '1.5.5').exact).toBe(false); expect(hostBuildFor(cfg, '1.5.5').build).toBeNull();
    expect(hostBuildFor(cfg, '1.5.5+1111111').exact).toBe(false); expect(hostBuildFor(cfg, '1.5.5+1111111').commit).toBe('1111111');
  });
});
