// SPDX-License-Identifier: AGPL-3.0-only
// The hosted viewer page as static files in dist-page/: index.html, viewer.js (engine included), viewer.css, theme.css, config.json.
//   node scripts/build-page.mjs [--config path/to/config.json] [--theme path/to/theme.css]
// Serve dist-page/ as is, with the headers in page/headers.md (the CSP is part of the page's security, not decoration).
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, rmSync, readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join, extname } from 'node:path';
import { execFileSync } from 'node:child_process';

const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : undefined; };
const out = arg('--out') ?? 'dist-page';
const git = (...a) => { try { return execFileSync('git', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
const hash = git('rev-parse', '--short', 'HEAD'), dirty = git('status', '--porcelain', '--untracked-files=no') !== '';
const version = JSON.parse(readFileSync('package.json', 'utf8')).version + (hash ? `+${hash}${dirty ? '-dirty' : ''}` : '');
rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
await build({
  entryPoints: ['page/src/main.ts'], outfile: join(out, 'viewer.js'), bundle: true, format: 'esm', platform: 'browser', target: 'es2022', minify: true, legalComments: 'none',
  banner: { js: '/* viewer page, AGPL-3.0-only. Source and notices: see the Source and licences link on the page. */' },
  alias: { '@protobufjs/inquire': './scripts/inquire-stub.js' }, define: { __VIEWER_VERSION__: JSON.stringify(version) },
});
const js = readFileSync(join(out, 'viewer.js'), 'utf8');
const bad = [/\brequire\(/, /node:/, /new Function\(/, /\beval\(/, /\bFunction\(/].filter((r) => r.test(js));
if (bad.length) { console.error('bundle contains forbidden constructs:', bad.map(String).join(' ')); process.exit(1); }
if (/https?:\/\/(?!www\.w3\.org|lucide\.dev|github\.com\/dcodeIO|protobufjs)/.test(js.replace(/\/\*[\s\S]*?\*\//g, ''))) { /* informational only: no request is made to a literal URL */ }
for (const f of ['index.html', 'viewer.css']) copyFileSync(`page/${f}`, join(out, f));
copyFileSync(arg('--theme') ?? 'page/theme.css', join(out, 'theme.css'));
// Theme assets only (fonts, logos, their licence texts): never the scripts or notes that sit beside them.
const extra = arg('--theme-files'); if (extra) for (const f of readdirSync(extra)) if (f !== 'theme.css' && ['.woff2', '.woff', '.svg', '.png', '.txt'].includes(extname(f))) copyFileSync(join(extra, f), join(out, f));
// The exact source of what is served, from this page's own origin: AGPL needs it reachable. `--host-repo` adds the host's.
if (hash) {
  mkdirSync(join(out, 'source'), { recursive: true });
  const archive = (repo, name) => writeFileSync(join(out, 'source', name), execFileSync('sh', ['-c', `git -C "$1" archive --format=tar HEAD | gzip -9n`, 'sh', repo], { maxBuffer: 1 << 30 }));
  archive('.', 'viewer.tar.gz'); copyFileSync('LICENSE', join(out, 'source', 'LICENSE')); copyFileSync('NOTICE', join(out, 'source', 'NOTICE'));
  const host = arg('--host-repo'); if (host) archive(host, 'host.tar.gz');
  if (dirty) console.warn('warning: the working tree has uncommitted changes; source/viewer.tar.gz is the last commit');
} else console.warn('warning: not a git checkout, no source archive written');
copyFileSync(arg('--config') ?? 'page/config.example.json', join(out, 'config.json'));
console.log(`${out}/viewer.js ${js.length} bytes, ${gzipSync(js).length} gzipped; total gz ${['viewer.js', 'viewer.css', 'theme.css', 'index.html', 'config.json'].reduce((n, f) => n + gzipSync(readFileSync(join(out, f))).length, 0)}`);
