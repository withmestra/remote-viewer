// SPDX-License-Identifier: AGPL-3.0-only
// The response headers the page must be served with, from its config.json. The e2e server uses this; a deployment copies the
// printed result (node page/headers.mjs path/to/config.json) into its server's config, and test/page/headers.test.ts checks that the
// test deployment's Caddyfile says the same.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export function connectOrigins(cfg) {
  return [...new Set(cfg.relays.flatMap((r) => [r.idUrl, r.relayUrl].map((u) => new URL(u).origin.replace(/^ws:/, 'ws:').replace(/^wss:/, 'wss:'))))];
}
export function csp(cfg) {
  return ["default-src 'none'", "script-src 'self'", "style-src 'self'", "img-src 'self' data:", "font-src 'self'", `connect-src 'self' ${connectOrigins(cfg).join(' ')}`,
    "base-uri 'none'", "form-action 'none'", "frame-ancestors 'none'"].join('; ');
}
export function headersFor(cfg) {
  return {
    'Content-Security-Policy': csp(cfg),
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
    'Referrer-Policy': 'no-referrer',
    'X-Content-Type-Options': 'nosniff',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cross-Origin-Resource-Policy': 'same-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
    'X-Robots-Tag': 'noindex',
  };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const cfg = JSON.parse(readFileSync(process.argv[2], 'utf8'));
  for (const [k, v] of Object.entries(headersFor(cfg))) console.log(`${k}: ${v}`);
}
