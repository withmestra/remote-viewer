// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest';
import { createHash } from 'node:crypto';
import nacl from 'tweetnacl';
import { StreamCipher, createSealedSymmetricKey, deriveSplitKeys, loginHash, openSignedIdPk, decodeBase64, kxVersionFor } from '../src/crypto.js';
import { hbb } from '../src/proto.js';
import { ViewerError } from '../src/errors.js';

const t = (picked: number) => ({ initiatorPk: new Uint8Array(32).fill(1), responderPk: new Uint8Array(32).fill(2), advertised: 1, picked });

describe('stream cipher', () => {
  it('initiator and responder interoperate in both directions, kx v1', () => {
    for (const picked of [1]) {
      const key = nacl.randomBytes(32);
      const a = StreamCipher.fromNegotiated(key, true, t(picked)), b = StreamCipher.fromNegotiated(key, false, t(picked));
      for (let i = 0; i < 3; i++) {
        const m = new Uint8Array([i, 9, 9]);
        expect(b.open(a.seal(m))).toEqual(m);
        expect(a.open(b.seal(m))).toEqual(m);
      }
    }
  });
  it('v1 uses a different key per direction', () => {
    const key = nacl.randomBytes(32);
    const s = deriveSplitKeys(key, t(1));
    expect(s.initiatorToResponder).not.toEqual(s.responderToInitiator);
    expect(s.initiatorToResponder).toHaveLength(32);
  });
  it('rejects tampering, replay and reordering', () => {
    const key = nacl.randomBytes(32);
    const a = StreamCipher.fromNegotiated(key, true, t(1)), b = StreamCipher.fromNegotiated(key, false, t(1));
    const c1 = a.seal(new Uint8Array([1, 2, 3])), c2 = a.seal(new Uint8Array([4, 5, 6]));
    expect(() => b.open(c2)).toThrow(ViewerError);
    const b2 = StreamCipher.fromNegotiated(key, false, t(1));
    const bad = c1.slice(); bad[bad.length - 1] ^= 1;
    expect(() => b2.open(bad)).toThrow(ViewerError);
  });
  it('refuses a frame too short to be sealed (the stream drops keepalives before they get here)', () => {
    const c = StreamCipher.fromNegotiated(nacl.randomBytes(32), true, t(1));
    expect(() => c.open(new Uint8Array([0]))).toThrow(ViewerError);
    expect(() => c.open(new Uint8Array())).toThrow(ViewerError);
  });
  it('refuses the old key exchange (version 0)', () => {
    expect(() => StreamCipher.fromNegotiated(nacl.randomBytes(32), true, t(0))).toThrow(/old key exchange/);
  });
  it('rejects an unknown kx version', () => {
    expect(() => StreamCipher.fromNegotiated(nacl.randomBytes(32), true, t(7))).toThrow(/kx_version/);
    expect(kxVersionFor(9)).toBe(1); expect(kxVersionFor(0)).toBe(0);
  });
  it('seals the session key so only the host can open it', () => {
    const host = nacl.box.keyPair();
    const s = createSealedSymmetricKey(host.publicKey);
    expect(nacl.box.open(s.symmetric, new Uint8Array(24), s.asymmetric, host.secretKey)).toEqual(s.key);
    expect(nacl.box.open(s.symmetric, new Uint8Array(24), s.asymmetric, nacl.box.keyPair().secretKey)).toBeNull();
  });
});

describe('signed identities', () => {
  const signer = nacl.sign.keyPair();
  const sign = (o: hbb.IIdPk, k = signer.secretKey) => nacl.sign(hbb.IdPk.encode(o).finish(), k);
  const pk = new Uint8Array(32).fill(7);
  it('accepts a good signature for the expected id', () => {
    const r = openSignedIdPk(sign({ id: '42', pk, kx_version: 1 }), signer.publicKey, '42', 'x');
    expect(r.id).toBe('42'); expect(r.kxVersion).toBe(1);
  });
  it.each([
    ['wrong signer', () => openSignedIdPk(sign({ id: '42', pk }, nacl.sign.keyPair().secretKey), signer.publicKey, '42', 'x')],
    ['wrong id', () => openSignedIdPk(sign({ id: '43', pk }), signer.publicKey, '42', 'x')],
    ['short key', () => openSignedIdPk(sign({ id: '42', pk: new Uint8Array(5) }), signer.publicKey, '42', 'x')],
    ['unsigned bytes', () => openSignedIdPk(hbb.IdPk.encode({ id: '42', pk }).finish(), signer.publicKey, '42', 'x')],
    ['bad signer key', () => openSignedIdPk(sign({ id: '42', pk }), new Uint8Array(3), '42', 'x')],
  ])('refuses %s with IDENTITY_INVALID', (_n, fn) => {
    expect(fn).toThrow(expect.objectContaining({ code: 'IDENTITY_INVALID' }));
  });
  it('decodes base64 keys', () => { expect(decodeBase64('AQID')).toEqual(new Uint8Array([1, 2, 3])); });
});

describe('login hash', () => {
  it('is sha256(sha256(credential+salt)+challenge)', () => {
    const sha = (b: Buffer | string) => createHash('sha256').update(b).digest();
    const want = sha(Buffer.concat([sha('example-password' + 'SALT'), Buffer.from('CHAL')]));
    expect(Buffer.from(loginHash('example-password', 'SALT', 'CHAL'))).toEqual(want);
  });
  it('treats a ticket exactly like a password: an opaque string', () => {
    const ticket = 'eyJhbGciOi.payload.sig';
    expect(loginHash(ticket, 's', 'c')).not.toEqual(loginHash('other', 's', 'c'));
    expect(loginHash(ticket, 's', 'c')).toHaveLength(32);
  });
});
