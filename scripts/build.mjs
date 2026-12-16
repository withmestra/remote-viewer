// SPDX-License-Identifier: AGPL-3.0-only
// One self-contained ES module: dist/remote-viewer.js. Loadable with import() by a closed app, never compiled into it.
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';

mkdirSync('dist', { recursive: true });
await build({
  entryPoints: ['src/index.ts'], outfile: 'dist/remote-viewer.js', bundle: true, format: 'esm', platform: 'browser',
  target: 'es2022', minify: true, sourcemap: true, legalComments: 'none',
  banner: { js: '/* remote-viewer, AGPL-3.0-only. Source: see LICENSE and NOTICE. */' },
  alias: { '@protobufjs/inquire': './scripts/inquire-stub.js' },
});
const js = readFileSync('dist/remote-viewer.js');
const bad = [/\brequire\(/, /node:/, /new Function\(/, /\beval\(/, /\bFunction\(/].filter((r) => r.test(js.toString()));
if (bad.length) { console.error('bundle contains forbidden constructs:', bad.map(String).join(' ')); process.exit(1); }
const sri = 'sha384-' + createHash('sha384').update(js).digest('base64');
writeFileSync('dist/remote-viewer.js.sri', sri + '\n');
for (const f of ['index.html', 'demo.js']) copyFileSync(`demo/${f}`, `dist/${f}`);
console.log(`dist/remote-viewer.js ${js.length} bytes, ${gzipSync(js).length} gzipped, ${sri}`);
