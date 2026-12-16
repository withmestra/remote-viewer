// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import nacl from 'tweetnacl';
import { parseFragment } from '../../page/src/link.js';
import { parseConfig } from '../../page/src/config.js';
import { signedMessage, ticketHash, verifyLink, type SignedLink } from '../../page/src/signed.js';
import { DETAILS_B64, DETAILS_JSON, DETAILS_OBJ, HOST_KEY, ORIGIN, SIGNED_LINK, SIGN_PUBLIC, SIG, TICKET, TICKET_HASH, signDetails } from './vectors.js';

const keys = [{ id: 'k1', key: SIGN_PUBLIC }];
const good: SignedLink = { ticket: TICKET, details: DETAILS_B64, sig: SIG };
const signed = (o: object, ticket = TICKET): SignedLink => { const b = Buffer.from(JSON.stringify(o)); return { ticket, details: b.toString('base64url'), sig: signDetails(b) }; };

describe('signed link: the fixed vector', () => {
  it('the vector verifies and yields exactly what was signed', () => {
    const r = verifyLink(good, keys, ORIGIN);
    expect(r).toEqual({ ok: true, link: { ticket: TICKET, host: '123456789', mode: 'control', hostKey: HOST_KEY, relay: DETAILS_OBJ.relay, session: DETAILS_OBJ.session, name: 'Kingsway L1 lobby', org: 'Harbour & Vine', ends: 1800003600, limit: 3600, idle: 600, approval: 60, back: DETAILS_OBJ.back } });
  });
  it('the signature is over the domain string, a zero byte and the details bytes', () => {
    const msg = signedMessage(Buffer.from(DETAILS_JSON)); expect(Buffer.from(msg.subarray(0, 22)).toString()).toBe('mestra-remote-link-v1\0');
    expect(nacl.sign.detached.verify(msg, new Uint8Array(Buffer.from(SIG, 'base64url')), new Uint8Array(Buffer.from(SIGN_PUBLIC, 'base64url')))).toBe(true);
    expect(TICKET_HASH).toBe(ticketHash(TICKET));
  });
  it('the fragment parses as a signed link and carries nothing the page reads except ticket, details, sig and kid', () => {
    expect(parseFragment(SIGNED_LINK)).toEqual({ ok: true, signed: good });
    expect(parseFragment(`${SIGNED_LINK}&kid=k1&host=evil&hostKey=${HOST_KEY}`)).toEqual({ ok: true, signed: { ...good, kid: 'k1' } });
  });
  it('the doc prints the vectors', () => {
    const doc = readFileSync(new URL('../../docs/hosted-page-contract.md', import.meta.url), 'utf8');
    for (const v of [SIGN_PUBLIC, DETAILS_JSON, DETAILS_B64, SIG, SIGNED_LINK, TICKET_HASH]) expect(doc).toContain(v);
  });
});

describe('signed link: what is refused (each before any connection)', () => {
  const refused = (s: SignedLink, origin = ORIGIN, k = keys) => { const r = verifyLink(s, k, origin); return r.ok ? 'ok' : r.detail; };
  it('a wrong key, an empty key list, an unknown kid', () => {
    expect(refused(good, ORIGIN, [{ id: 'x', key: Buffer.alloc(32, 1).toString('base64url') }])).toBe('signature');
    expect(refused(good, ORIGIN, [])).toBe('no key');
    expect(refused({ ...good, kid: 'other' })).toBe('no key');
  });
  it('key rotation: either key in the list verifies', () => {
    const other = nacl.sign.keyPair.fromSeed(new Uint8Array(32).fill(9));
    const list = [{ id: 'new', key: Buffer.from(other.publicKey).toString('base64url') }, ...keys];
    expect(refused(good, ORIGIN, list)).toBe('ok'); expect(refused({ ...good, kid: 'k1' }, ORIGIN, list)).toBe('ok');
  });
  it('any change to the details breaks the signature', () => {
    const b = Buffer.from(DETAILS_JSON.replace('123456789', '123456788')).toString('base64url');
    expect(refused({ ...good, details: b })).toBe('signature');
    expect(refused({ ...good, sig: SIG.slice(0, 85) + (SIG.endsWith('A') ? 'B' : 'A') })).toBe('signature');
  });
  it('a signature made for another domain does not verify', () => {
    const b = Buffer.from(DETAILS_JSON); const wrong = Buffer.from(nacl.sign.detached(new Uint8Array(b), nacl.sign.keyPair.fromSeed(new Uint8Array(32).fill(7)).secretKey)).toString('base64url');
    expect(refused({ ...good, sig: wrong })).toBe('signature');
  });
  it("another page's origin: a link made for one viewer does not open on another", () => { expect(refused(good, 'https://evil.example')).toBe('origin'); });
  it('another ticket: the details are bound to one ticket', () => { expect(refused({ ...good, ticket: TICKET.slice(0, 195) + (TICKET.endsWith('A') ? 'B' : 'A') })).toBe('ticket'); });
  it.each([
    ['version', { ...DETAILS_OBJ, v: 2 }], ['host', { ...DETAILS_OBJ, host: 'a/b' }], ['hostKey', { ...DETAILS_OBJ, hostKey: 'AAAA' }], ['relay', { ...DETAILS_OBJ, relay: 'ws://relay.example.org/ws/relay' }],
    ['mode', { ...DETAILS_OBJ, mode: 'root' }], ['back', { ...DETAILS_OBJ, back: 'http://x.y/' }], ['ends', { ...DETAILS_OBJ, ends: -1 }], ['limit', { ...DETAILS_OBJ, limit: 'x' }],
  ])('signed but malformed (%s) is refused', (what, o) => { expect(refused(signed(o))).toBe(what); });
  it('a missing hostKey or relay is refused, optional fields may be absent', () => {
    const { hostKey: _h, ...noKey } = DETAILS_OBJ; const { relay: _r, ...noRelay } = DETAILS_OBJ;
    expect(refused(signed(noKey))).toBe('hostKey'); expect(refused(signed(noRelay))).toBe('relay');
    const { name: _n, org: _o, ends: _e, limit: _l, idle: _i, approval: _a, back: _b, session: _s, ...min } = DETAILS_OBJ; expect(refused(signed(min))).toBe('ok');
  });
  it('names are cleaned even when signed', () => {
    const r = verifyLink(signed({ ...DETAILS_OBJ, name: 'A‮B\u0000C' }), keys, ORIGIN); expect(r.ok && r.link.name).toBe('A B C');
  });
  it('not json, not utf-8, bad encodings', () => {
    const raw = (b: Buffer): SignedLink => ({ ticket: TICKET, details: b.toString('base64url'), sig: signDetails(b) });
    expect(refused(raw(Buffer.from('not json')))).toBe('json'); expect(refused(raw(Buffer.from([0xff, 0xfe, 0xfd])))).toBe('json');
    expect(refused({ ...good, sig: '!!' })).toBe('encoding');
  });
});

describe('the page config: keys or an explicit test setting', () => {
  const base = { product: 'P', relays: [{ idUrl: 'wss://a.example/ws/id', relayUrl: 'wss://a.example/ws/relay', serverKey: Buffer.alloc(32, 1).toString('base64') }], links: { viewerSource: 'x', viewerLicences: 'x', hostSource: 'x', hostLicences: 'x' } };
  it('refused with neither keys nor allowUnsigned (every link would be refused: the page is not set up)', () => { expect(parseConfig(base)).toBeNull(); expect(parseConfig({ ...base, linkKeys: [] })).toBeNull(); });
  it('accepted with a key list, or with the explicit test setting', () => {
    expect(parseConfig({ ...base, linkKeys: keys })).not.toBeNull(); expect(parseConfig({ ...base, allowUnsigned: true })).not.toBeNull();
    expect(parseConfig({ ...base, allowUnsigned: 'yes' })).toBeNull();
  });
  it('a bad key is refused', () => { expect(parseConfig({ ...base, linkKeys: [{ id: 'k', key: 'short' }] })).toBeNull(); });
});
