// SPDX-License-Identifier: AGPL-3.0-only
// The hosted viewer page as static files in dist-page/: index.html, viewer.js (engine included), viewer.css, theme.css, config.json,
// and source/ (the exact source and licences of what is served).
//   node scripts/build-page.mjs [--config path/to/config.json] [--theme path/to/theme.css] [--host-repo dir [--host-version x.y.z]] [--dev]
// Serve dist-page/ as is, with the headers in page/headers.mjs (the CSP is part of the page's security, not decoration).
// A real build needs a clean git tree: what is served must be exactly what the source archive holds. `--dev` is for a working copy:
// no source archive, version marked -dev.
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, rmSync, readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join, extname, dirname, sep } from 'node:path';
import { execFileSync } from 'node:child_process';
import { headersFile, toCaddy, toNetlify } from '../page/headers.mjs';
import { gitReader, hostDocProblems } from './host-docs.mjs';
import { releaseConfigProblems } from './test-keys.mjs';
import { PRIVATE_PATTERNS, denyNames, grepArgs, privateRegExp, requireDenyNames } from './private-scan.mjs';

const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : undefined; };
const flag = (k) => process.argv.includes(k);
const die = (msg) => { console.error(`build-page: ${msg}`); process.exit(1); };
const out = arg('--out') ?? 'dist-page';
const dev = flag('--dev');
// A test deployment (unsigned test links, the published test key) is built with --test-build; a release build refuses both.
const testBuild = flag('--test-build');
const denyFile = arg('--deny-names') ?? process.env.PRIVATE_DENY_NAMES;
let denied = [];
if (!dev) { try { denied = requireDenyNames(denyFile); } catch (e) { die(e.message); } } else denied = denyNames(denyFile);
const PATTERNS = [...PRIVATE_PATTERNS, ...denied];
const gitIn = (dir, ...a) => { try { return execFileSync('git', ['-C', dir, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 28 }).trim(); } catch { return null; } };
const state = (dir) => ({ commit: gitIn(dir, 'rev-parse', 'HEAD'), short: gitIn(dir, 'rev-parse', '--short', 'HEAD'), dirty: (gitIn(dir, 'status', '--porcelain') ?? 'x') !== '' });
const me = state('.');
if (!dev && (!me.commit || me.dirty)) die(me.commit ? 'the working tree has uncommitted or untracked changes: commit them, so the source archive is exactly what is served (or pass --dev for a working copy)' : 'not a git checkout (pass --dev for a working copy)');
// The marks: -dev (working copy, `--dev`) and -test (`--test-build`) end the version inside viewer.js. deploy/remote-viewer/publish.sh (hosting branch) relies on them
// to refuse a dev or test build, and test/releaseConfig.test.ts checks them: do not drop or rename them.
const version = JSON.parse(readFileSync('package.json', 'utf8')).version + (me.short ? `+${me.short}${me.dirty || dev ? '-dev' : testBuild ? '-test' : ''}` : '+dev');
rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
const built = await build({
  entryPoints: ['page/src/main.ts'], outfile: join(out, 'viewer.js'), bundle: true, format: 'esm', platform: 'browser', target: 'es2022', minify: true, legalComments: 'none', metafile: true,
  banner: { js: '/* viewer page, AGPL-3.0-only. Source and notices: see the Source and licences link on the page. */' },
  alias: { '@protobufjs/inquire': './scripts/inquire-stub.js' }, define: { __VIEWER_VERSION__: JSON.stringify(version) },
});
const js = readFileSync(join(out, 'viewer.js'), 'utf8');
const bad = [/\brequire\(/, /node:/, /new Function\(/, /\beval\(/, /\bFunction\(/].filter((r) => r.test(js));
if (bad.length) die(`bundle contains forbidden constructs: ${bad.map(String).join(' ')}`);
for (const f of ['index.html', 'viewer.css']) copyFileSync(`page/${f}`, join(out, f));
copyFileSync(arg('--theme') ?? 'page/theme.css', join(out, 'theme.css'));
// Theme assets only (fonts, logos, their licence texts): never the scripts or notes that sit beside them.
const extra = arg('--theme-files'); if (extra) for (const f of readdirSync(extra)) if (f !== 'theme.css' && ['.woff2', '.woff', '.svg', '.png', '.txt'].includes(extname(f))) copyFileSync(join(extra, f), join(out, f));

// What the published source holds: every tracked file (the AGPL counts build scripts, demo and check programs and the benchmarks as source too, and a list of
// folders would quietly leave out the next one). Everything is exported from the committed tree
// (git archive: no history, no .git), never from a working copy.
const SOURCE_PATHS = ['.'];
/** Fails the build when `repo` (a committed tree) holds anything private. Binary files are skipped. */
function scanPrivate(repo, paths, label, skip = []) {
  const hits = [];
  // File names too, in any letter case: a file named after a listed machine is as private as its contents.
  let names = '';
  try { names = execFileSync('git', ['-C', repo, 'ls-tree', '-r', '--name-only', 'HEAD'], { encoding: 'utf8', maxBuffer: 1 << 28 }); } catch (e) { die(`private scan of ${label} could not list its files (${e.message})`); }
  const inScope = excludedBy(paths);
  for (const f of names.split('\n').filter(Boolean)) { if (inScope(f)) continue; for (const [what, re] of PATTERNS) if (!skip.includes(what) && privateRegExp(re).test(f)) hits.push(`${what} (file name): ${f}`); }
  for (const [what, re] of PATTERNS) {
    if (skip.includes(what)) continue;
    let r = '';
    try { r = execFileSync('git', ['-C', repo, 'grep', ...grepArgs(re), 'HEAD', '--', ...paths], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { if (e.status !== 1) die(`private scan of ${label} could not run (${e.message})`); }
    for (const line of r.split('\n').filter(Boolean)) hits.push(`${what}: ${line.slice(0, 140)}`);
  }
  if (hits.length) die(`${label} would publish private details:\n  ${hits.slice(0, 20).join('\n  ')}${hits.length > 20 ? `\n  ... ${hits.length - 20} more` : ''}`);
}
/** A function saying whether a path is left out by the `:!pattern` entries of a pathspec list (the only kinds used: a leading folder, a double-star folder pattern or an exact file). */
function excludedBy(paths) {
  const ex = paths.filter((p) => p.startsWith(':!')).map((p) => p.slice(2));
  const rx = ex.map((g) => new RegExp(`^${g.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*\*\//g, '\u0001').replace(/\/\*\*$/g, '\u0002').replace(/\*/g, '[^/]*').replace(/\u0001/g, '(?:.*/)?').replace(/\u0002/g, '/.*')}(?:/.*)?$`));
  return (f) => rx.some((r) => r.test(f));
}
const archive = (repo, paths, file) => {
  const args = ['-C', repo, 'archive', '--format=tar', 'HEAD', ...(paths.length ? ['--', ...paths] : [])];
  const gz = execFileSync('sh', ['-c', 'git "$@" | gzip -9n', 'sh', ...args], { maxBuffer: 1 << 30 });
  writeFileSync(file, gz);
  // A `.gitattributes` line with export-ignore drops files from `git archive` silently: the archive must hold exactly the tracked files (less the listed exclusions).
  const inArchive = new Set(execFileSync('sh', ['-c', 'gzip -dc "$1" | tar -t', 'sh', file], { encoding: 'utf8', maxBuffer: 1 << 29 }).split('\n').filter((f) => f && !f.endsWith('/')));
  const left = excludedBy(paths);
  const tracked = execFileSync('git', ['-C', repo, 'ls-tree', '-r', 'HEAD'], { encoding: 'utf8', maxBuffer: 1 << 28 }).split('\n').filter(Boolean)
    .map((l) => /^(\d+) (\w+) \w+\t(.*)$/.exec(l)).filter((m) => m && m[1] !== '160000').map((m) => m[3]).filter((f) => !left(f));
  const missing = tracked.filter((f) => !inArchive.has(f));
  if (missing.length) die(`the source archive ${file} is missing tracked files (an export-ignore line in a .gitattributes?): ${missing.slice(0, 10).join(', ')}${missing.length > 10 ? ` and ${missing.length - 10} more` : ''}`);
};

// Licences of everything bundled into viewer.js: esbuild drops the notices from the code, so they are written out whole here.
const pkgRoots = new Map();
for (const f of Object.keys(built.metafile.inputs)) {
  const segs = `/${f}`.split('/node_modules/'); if (segs.length < 2) continue;
  const rel = segs.at(-1);
  const parts = rel.split('/'); const name = parts[0].startsWith('@') ? `${parts[0]}/${parts[1]}` : parts[0];
  pkgRoots.set(name, join('node_modules', name));
}
const licenceFile = (dir) => readdirSync(dir).find((f) => /^(licen[cs]e|copying|unlicen[cs]e)(\.(md|txt))?$/i.test(f));
let third = `Third-party software in this page's viewer.js, with each package's own licence text.\n\n`;
for (const [name, dir] of [...pkgRoots].sort()) {
  const pj = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')); const lf = licenceFile(dir);
  if (!lf) die(`bundled package ${name} has no licence file; add its text to scripts/build-page.mjs or drop the package`);
  third += `${'='.repeat(78)}\n${name} ${pj.version} (${typeof pj.license === 'string' ? pj.license : JSON.stringify(pj.license)})\n${pj.repository?.url ? `${pj.repository.url}\n` : ''}${'='.repeat(78)}\n${readFileSync(join(dir, lf), 'utf8').trim()}\n\n`;
}
third += `${'='.repeat(78)}\nIcons\n${'='.repeat(78)}\n${readFileSync('page/LICENSE-lucide.txt', 'utf8').trim()}\n`;

mkdirSync(join(out, 'source'), { recursive: true });
let config = JSON.parse(readFileSync(arg('--config') ?? 'page/config.example.json', 'utf8'));
if (!dev && !testBuild) { const bad = releaseConfigProblems(config); if (bad.length) die(`this config cannot be a release build:\n  ${bad.join('\n  ')}`); }
writeFileSync(join(out, 'source', 'LICENSES.txt'), `${readFileSync('NOTICE', 'utf8').trim()}\n\n${third}`);
copyFileSync('LICENSE', join(out, 'source', 'LICENSE'));
if (!dev) {
  // The scanner and its test hold made-up examples of what they look for; they are scanned by eye, not by themselves.
  scanPrivate('.', [...SOURCE_PATHS, ':!scripts/private-scan.mjs', ':!test/privateScan.test.ts'], 'the viewer source archive');
  archive('.', SOURCE_PATHS, join(out, 'source', 'viewer.tar.gz'));
}
// The host: its source is published per version. A screen runs its own build, so the page links the source for the version the screen
// reports, and says plainly when that version's source is not published here. The host repo must be clean and its exact commit is shown.
const hostRepo = arg('--host-repo');
if (hostRepo) {
  const h = state(hostRepo);
  if (!h.commit) die(`${hostRepo} is not a git checkout`);
  if (h.dirty) die(`the host repo ${hostRepo} has uncommitted or untracked changes: the host source offered would not be what runs`);
  let hostVersion = arg('--host-version');
  if (!hostVersion) { try { hostVersion = /VERSION: &str = "([^"]+)"/.exec(readFileSync(join(hostRepo, 'rustdesk/src/version.rs'), 'utf8'))?.[1]; } catch { /* below */ } }
  if (!hostVersion) die('--host-version is needed: the version the host reports to the viewer');
  // The host source is the upstream project plus ours: upstream's tests and translations are full of example LAN addresses, so addresses and user@address are
  // checked only through the private list (the operator's own ranges); everything else is scanned as for the viewer.
  // The host's own deploy/ (its install script, installer spec and installer tests) is source and goes in. Only upstream's test fixtures are left out: they hold made-up
  // TLS keys, are public upstream, and nothing builds or runs the host from them.
  const hostPaths = ['.', ':!**/tests/data/**'];
  // The licence and source documents must be finished: the signing tool refuses "to be filled in" and "NOT INCLUDED", so the page does not publish them either.
  const docProblems = hostDocProblems(gitReader(hostRepo));
  if (docProblems.length) { if (dev || testBuild) console.warn(`WARNING (test build carries on): the host's licence and source documents are not finished:\n  ${docProblems.join('\n  ')}`); else die(`the host's licence and source documents are not finished:\n  ${docProblems.join('\n  ')}`); }
  if (!dev) scanPrivate(hostRepo, hostPaths, 'the host source archive', ['private IPv4 address', 'ssh command or user@host']);
  mkdirSync(join(out, 'source', 'host'), { recursive: true });
  const base = `${hostVersion}-${h.short}`;
  if (!dev) archive(hostRepo, hostPaths, join(out, 'source', 'host', `${base}.tar.gz`));
  // The licence texts the host repo carries, as one file (the page links it): its own licence, its notice and its third-party licences.
  const found = ['LICENSE', 'LICENCE', 'NOTICE', 'rustdesk/LICENCE', 'rustdesk/THIRD-PARTY-LICENCES.txt', 'docs/dependencies-licences.md', 'docs/git-dependency-licences.txt', 'mestra-host/NOTICE'].filter((f) => existsSync(join(hostRepo, f)));
  if (!found.some((f) => /(^|\/)LICEN[CS]E$/.test(f))) die('the host repo has no LICENSE or LICENCE file');
  writeFileSync(join(out, 'source', 'host', `${base}-LICENCES.txt`), found.map((f) => `${'='.repeat(78)}\n${f}\n${'='.repeat(78)}\n${readFileSync(join(hostRepo, f), 'utf8').trim()}\n`).join('\n'));
  const builds = [{ version: hostVersion, commit: h.commit, source: dev ? '' : `source/host/${base}.tar.gz`, licences: `source/host/${base}-LICENCES.txt` }];
  writeFileSync(join(out, 'source', 'host', 'versions.txt'), `Published host source, by the commit a screen reports (platform_additions.mestra_commit, 40 hex digits); version is the host's plain version.\n\n${builds.map((b) => `${b.version}  commit ${b.commit}  ${b.source || '(not archived in a dev build)'}  ${b.licences}`).join('\n')}\n`);
  config.links = { ...config.links, hostBuilds: builds, hostVersions: 'source/host/versions.txt' };
  config.links.hostSource = config.links.hostSource ?? 'source/host/'; config.links.hostLicences = config.links.hostLicences ?? 'source/host/';
}
config.links = { viewerSource: 'source/viewer.tar.gz', viewerLicences: 'source/LICENSES.txt', hostSource: 'source/', hostLicences: 'source/', ...config.links };
writeFileSync(join(out, 'config.json'), `${JSON.stringify(config, null, 2)}\n`);
// The headers the page must be served with, in one machine-readable file and two ready-made forms. The page is plain static files: any host can serve it, on its own origin,
// apart from the relay, by copying these headers (docs/hosted-page-contract.md, section 4).
const hf = headersFile(config);
writeFileSync(join(out, 'headers.json'), `${JSON.stringify(hf, null, 2)}\n`); writeFileSync(join(out, '_headers'), toNetlify(hf)); writeFileSync(join(out, 'headers.caddy'), toCaddy(hf));
// The served files themselves carry nothing private either.
for (const f of readdirSync(out)) if (['.json', '.html', '.css', '.js', '.svg', '.txt'].includes(extname(f))) {
  const t = readFileSync(join(out, f), 'utf8');
  for (const [what, re] of PATTERNS) if (privateRegExp(re).test(t)) die(`${f} holds private details (${what})`);
}
if (dev || testBuild || me.dirty) console.log('TEST BUILD, not for release: the page says so, and its version ends -dev or -test.');
console.log(`${out}/viewer.js ${js.length} bytes, ${gzipSync(js).length} gzipped; total gz ${['viewer.js', 'viewer.css', 'theme.css', 'index.html', 'config.json'].reduce((n, f) => n + gzipSync(readFileSync(join(out, f))).length, 0)}${dev ? ' (dev build: no source archive)' : `; source ${me.short}`}`);
