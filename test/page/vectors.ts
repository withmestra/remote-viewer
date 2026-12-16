// SPDX-License-Identifier: AGPL-3.0-only
// The vectors printed in docs/hosted-page-contract.md. test/page/vectors.test.ts fails if the doc and these drift apart.
import { makeTicket } from '../ticketHelper.js';
export const TICKET = makeTicket({ perms: 3, flags: 1, session: '0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d', nonce: 7, notBefore: 1_800_000_000, expires: 1_800_000_300 });
export const HOST_KEY = Buffer.alloc(32, 9).toString('base64url'); // CQkJ...CQk
export const SESSION = '0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d';
export const RELAY = 'wss://remote.example.org/ws/relay';
export const FULL = `ticket=${TICKET}&host=123456789&mode=control&relay=${encodeURIComponent(RELAY)}&hostKey=${HOST_KEY}&session=${SESSION}&name=${encodeURIComponent('Kingsway L1 lobby')}&org=${encodeURIComponent('Harbour & Vine')}&ends=1800003600&limit=3600&idle=600&approval=60&back=${encodeURIComponent('https://app.example.org/screens/123')}`;
export const MINIMAL = `ticket=${TICKET}&host=123456789&mode=view&hostKey=${HOST_KEY}`;

// ---- the signed details block (docs/hosted-page-contract.md, section 7). Ed25519 is deterministic, so these never change.
import nacl from 'tweetnacl';
import { createHash } from 'node:crypto';
export const LINK_DOMAIN = 'mestra-remote-link-v1';
export const SIGN_SEED = Buffer.alloc(32, 7);
export const SIGN_KEYS = nacl.sign.keyPair.fromSeed(new Uint8Array(SIGN_SEED));
export const SIGN_PUBLIC = Buffer.from(SIGN_KEYS.publicKey).toString('base64url');
export const ORIGIN = 'https://remote.example.org';
export const TICKET_HASH = createHash('sha256').update(TICKET).digest('base64url');
/** The details exactly as the server writes them: compact JSON, this key order. The page reads the bytes it was sent, so key order is not a rule. */
export const DETAILS_OBJ = { v: 1, host: '123456789', hostKey: HOST_KEY, relay: RELAY, name: 'Kingsway L1 lobby', org: 'Harbour & Vine', mode: 'control', session: SESSION, ends: 1800003600, limit: 3600, idle: 600, approval: 60, back: 'https://app.example.org/screens/123', origin: ORIGIN, ticketHash: TICKET_HASH };
export const DETAILS_JSON = JSON.stringify(DETAILS_OBJ);
export const DETAILS_B64 = Buffer.from(DETAILS_JSON).toString('base64url');
export const signDetails = (bytes: Uint8Array, secret = SIGN_KEYS.secretKey) => Buffer.from(nacl.sign.detached(new Uint8Array(Buffer.concat([Buffer.from(`${LINK_DOMAIN}\0`), bytes])), secret)).toString('base64url');
export const SIG = signDetails(Buffer.from(DETAILS_JSON));
export const SIGNED_LINK = `ticket=${TICKET}&details=${DETAILS_B64}&sig=${SIG}`;
