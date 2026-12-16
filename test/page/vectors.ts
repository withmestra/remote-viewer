// SPDX-License-Identifier: AGPL-3.0-only
// The vectors printed in docs/hosted-page-contract.md. test/page/vectors.test.ts fails if the doc and these drift apart.
import { makeTicket } from '../ticketHelper.js';
export const TICKET = makeTicket({ perms: 3, flags: 1, session: '0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d', nonce: 7, notBefore: 1_800_000_000, expires: 1_800_000_300 });
export const HOST_KEY = Buffer.alloc(32, 9).toString('base64url'); // CQkJ...CQk
export const SESSION = '0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d';
export const RELAY = 'wss://remote.example.org/ws/relay';
export const FULL = `ticket=${TICKET}&host=123456789&mode=control&relay=${encodeURIComponent(RELAY)}&hostKey=${HOST_KEY}&session=${SESSION}&name=${encodeURIComponent('Kingsway L1 lobby')}&org=${encodeURIComponent('Harbour & Vine')}&ends=1800003600&limit=3600&idle=600&approval=60&back=${encodeURIComponent('https://app.example.org/screens/123')}`;
export const MINIMAL = `ticket=${TICKET}&host=123456789&mode=view&hostKey=${HOST_KEY}`;
