// SPDX-License-Identifier: AGPL-3.0-only
// node page/check-caddy.mjs Caddyfile headers.json|config.json : fails unless the Caddyfile serves every header of the machine-readable list, with exactly its value.
import { readFileSync } from 'node:fs';
import { headersFile } from './headers.mjs';
const text = readFileSync(process.argv[2], 'utf8');
const j = JSON.parse(readFileSync(process.argv[3], 'utf8'));
const want = j.headers ?? headersFile(j).headers;
const bad = [];
for (const h of want) {
  const m = text.match(new RegExp(`^\\s*${h.name.replace(/[-]/g, '\\-')}\\s+"([^"]*)"`, 'm'));
  if (!m) bad.push(`${h.name}: missing`); else if (m[1] !== h.value) bad.push(`${h.name}: have ${m[1]}\n   want ${h.value}`);
}
if (bad.length) { console.error(`Caddyfile differs from the header list:\n ${bad.join('\n ')}`); process.exit(1); }
console.log(`Caddyfile serves all ${want.length} headers of the list`);
