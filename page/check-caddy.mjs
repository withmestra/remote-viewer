// SPDX-License-Identifier: AGPL-3.0-only
// node page/check-caddy.mjs Caddyfile config.json : fails unless the Caddyfile's Content-Security-Policy is exactly the one this config needs.
import { readFileSync } from 'node:fs';
import { csp } from './headers.mjs';
const text = readFileSync(process.argv[2], 'utf8');
const want = csp(JSON.parse(readFileSync(process.argv[3], 'utf8')));
const m = text.match(/Content-Security-Policy\s+"([^"]+)"/);
if (!m || m[1] !== want) { console.error(`Caddyfile CSP differs.\n have: ${m?.[1]}\n want: ${want}`); process.exit(1); }
for (const h of ['Referrer-Policy "no-referrer"', 'X-Content-Type-Options "nosniff"', 'Strict-Transport-Security "max-age=31536000; includeSubDomains"']) if (!text.includes(h)) { console.error(`Caddyfile lacks ${h}`); process.exit(1); }
console.log('Caddyfile headers match the config');
