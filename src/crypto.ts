// SPDX-License-Identifier: AGPL-3.0-only
// Ported from suijiafeng/rustdesk-web-client shared/streamCipher.ts (AGPL-3.0-only), see NOTICE.
// Rewritten without the Buffer polyfill. Matches hbb_common::tcp::Encrypt (kx_version 0 and 1).
import nacl from 'tweetnacl';
import { blake2b } from '@noble/hashes/blake2.js';
import { sha256 } from '@noble/hashes/sha2.js';
import { ViewerError } from './errors.js';
import { hbb } from './proto.js';

export const KX_VERSION_LATEST = 1;
const KX_SPLIT_DOMAIN = new TextEncoder().encode('rdkx-spl');

export interface KxTranscript { initiatorPk: Uint8Array; responderPk: Uint8Array; advertised: number; picked: number }

export const kxVersionFor = (advertised: number) => Math.min(advertised >>> 0, KX_VERSION_LATEST);

function seqNonce(seq: bigint): Uint8Array {
  const n = new Uint8Array(24);
  new DataView(n.buffer).setBigUint64(0, seq, true);
  return n;
}

/** BLAKE2b-256(key=shared, "rdkx-spl" || dir || advertised_le32 || picked_le32 || initiatorPk || responderPk). */
export function deriveSplitKeys(key: Uint8Array, t: KxTranscript) {
  const derive = (dir: number) => {
    const input = new Uint8Array(KX_SPLIT_DOMAIN.length + 1 + 8 + t.initiatorPk.length + t.responderPk.length);
    let o = 0;
    input.set(KX_SPLIT_DOMAIN, o); o += KX_SPLIT_DOMAIN.length;
    input[o++] = dir;
    const dv = new DataView(input.buffer);
    dv.setUint32(o, t.advertised >>> 0, true); o += 4;
    dv.setUint32(o, t.picked >>> 0, true); o += 4;
    input.set(t.initiatorPk, o); o += t.initiatorPk.length;
    input.set(t.responderPk, o);
    return blake2b(input, { key, dkLen: 32 });
  };
  return { initiatorToResponder: derive(1), responderToInitiator: derive(2) };
}

export class StreamCipher {
  private sendSeq = 0n;
  private recvSeq = 0n;
  constructor(private sendKey: Uint8Array, private recvKey: Uint8Array) {}

  static fromNegotiated(key: Uint8Array, isInitiator: boolean, t: KxTranscript): StreamCipher {
    if (t.picked < 1) throw new ViewerError('PROTOCOL', 'the screen offered the old key exchange, which this viewer refuses');
    if (t.picked === 1) {
      const s = deriveSplitKeys(key, t);
      return isInitiator ? new StreamCipher(s.initiatorToResponder, s.responderToInitiator)
        : new StreamCipher(s.responderToInitiator, s.initiatorToResponder);
    }
    throw new ViewerError('PROTOCOL', `unsupported kx_version ${t.picked}`);
  }
  seal(plain: Uint8Array): Uint8Array {
    this.sendSeq += 1n;
    return nacl.secretbox(plain, seqNonce(this.sendSeq), this.sendKey);
  }
  open(ct: Uint8Array): Uint8Array {
    if (ct.byteLength <= 1) throw new ViewerError('PROTOCOL', 'frame too short to be sealed'); // keepalives are dropped by the stream before this
    this.recvSeq += 1n;
    const plain = nacl.secretbox.open(ct, seqNonce(this.recvSeq), this.recvKey);
    if (!plain) throw new ViewerError('PROTOCOL', 'decryption failed');
    return plain;
  }
}

/** Ephemeral Curve25519 pair plus a random 32-byte session key sealed to the host's key (zero nonce, as hbb_common). */
export function createSealedSymmetricKey(theirPk: Uint8Array) {
  const pair = nacl.box.keyPair();
  const key = nacl.randomBytes(32);
  return { asymmetric: pair.publicKey, symmetric: nacl.box(key, new Uint8Array(24), theirPk, pair.secretKey), key };
}

export interface VerifiedIdPk { id: string; pk: Uint8Array; kxVersion: number }

/** Opens a signed IdPk blob with `signerPk` and checks it names `expectedId` and carries a 32-byte key. */
export function openSignedIdPk(signed: Uint8Array, signerPk: Uint8Array, expectedId: string, what: string): VerifiedIdPk {
  if (signerPk.length !== 32) throw new ViewerError('IDENTITY_INVALID', `${what}: bad signer key`);
  const opened = nacl.sign.open(signed, signerPk);
  if (!opened) throw new ViewerError('IDENTITY_INVALID', `${what}: signature does not verify`);
  let m: hbb.IdPk;
  try { m = hbb.IdPk.decode(opened); } catch { throw new ViewerError('IDENTITY_INVALID', `${what}: malformed`); }
  if (m.id !== expectedId) throw new ViewerError('IDENTITY_INVALID', `${what}: id does not match the requested host`);
  if (m.pk.length !== 32) throw new ViewerError('IDENTITY_INVALID', `${what}: bad key length`);
  return { id: m.id, pk: m.pk, kxVersion: m.kx_version };
}

export function decodeBase64(s: string): Uint8Array {
  const bin = atob(s);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

/** RustDesk login hash: sha256( sha256(password + salt) + challenge ). `credential` is opaque to the viewer. */
export function loginHash(credential: string, salt: string, challenge: string): Uint8Array {
  const enc = new TextEncoder();
  const inner = sha256(enc.encode(credential + salt));
  const outer = new Uint8Array(inner.length + enc.encode(challenge).length);
  outer.set(inner); outer.set(enc.encode(challenge), inner.length);
  return sha256(outer);
}
