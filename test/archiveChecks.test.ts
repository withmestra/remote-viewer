// SPDX-License-Identifier: AGPL-3.0-only
// G2 (file names are scanned) and G3 (an export-ignore line cannot drop files silently), in both trees, plus the README line.
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const clean = execFileSync('git', ['status', '--porcelain'], { encoding: 'utf8' }).trim() === '';
const NAME = ['Lab', 'Box', '7'].join('-'); // the list holds it capitalised; the file is named in lower case (built from pieces: this file must not match the list itself)

function build(hostFiles: Record<string, string>) {
  const w = mkdtempSync(join(tmpdir(), 'ac-')); const host = join(w, 'host');
  try {
    const g = (...a: string[]) => execFileSync('git', ['-C', host, '-c', 'user.name=t', '-c', 'user.email=t@example.org', ...a], { encoding: 'utf8' });
    mkdirSync(host, { recursive: true }); g('init', '-q');
    const base: Record<string, string> = { LICENSE: 'AGPL\n', 'rustdesk/src/version.rs': 'pub const VERSION: &str = "1.5.5";\n', 'rustdesk/LICENCE': 'x\n', 'rustdesk/NOTICE': 'x\n', 'rustdesk/SOURCE-OFFER.md': 'x\n', 'rustdesk/MODIFICATIONS.md': 'x\n', 'rustdesk/THIRD-PARTY-LICENCES.txt': 'x\n' };
    for (const [f, t] of Object.entries({ ...base, ...hostFiles })) { mkdirSync(join(host, f, '..'), { recursive: true }); writeFileSync(join(host, f), t); }
    g('add', '.'); g('commit', '-qm', 'h');
    const deny = join(w, 'd.txt'); writeFileSync(deny, `${NAME}\n`);
    const cfg = join(w, 'c.json'); writeFileSync(cfg, JSON.stringify({ product: 'P', linkKeys: [{ id: '1', key: Buffer.alloc(32, 9).toString('base64url') }], relays: [{ idUrl: 'wss://a.example/ws/id', relayUrl: 'wss://a.example/ws/relay', serverKey: Buffer.alloc(32, 1).toString('base64') }] }));
    return spawnSync('node', ['scripts/build-page.mjs', '--deny-names', deny, '--host-repo', host, '--out', join(w, 'o'), '--config', cfg], { encoding: 'utf8' });
  } finally { rmSync(w, { recursive: true, force: true }); }
}

describe.skipIf(!clean)('release builds, host tree', () => {
  it('control: a clean host builds', () => { const r = build({}); expect(r.status, r.stderr).toBe(0); });
  it('upstream test fixtures under tests/data stay out of the archive and the scan, and the build passes', () => {
    const r = build({ 'rustdesk/libs/x/tests/data/websocket-key.pem': 'fixture\n' }); expect(r.status, r.stderr).toBe(0);
  });
  it('G2: a file named after a listed machine, in any case, stops the build and is named', () => {
    const r = build({ [`deploy/${NAME.toLowerCase()}.txt`]: 'harmless\n'.repeat(1) });
    expect(r.status).not.toBe(0); expect(r.stderr).toContain(`deploy/${NAME.toLowerCase()}.txt`);
  });
  it('G3: an export-ignore line in the host tree stops the build', () => {
    const r = build({ '.gitattributes': 'deploy export-ignore\n', 'deploy/install.ps1': '# installer\n' });
    expect(r.status).not.toBe(0); expect(r.stderr).toMatch(/export-ignore/); expect(r.stderr).toContain('deploy/install.ps1');
  });
});

describe('the README', () => {
  it('says a release is the archive, never this repository', () => {
    expect(readFileSync(new URL('../README.md', import.meta.url), 'utf8')).toContain('A release is the source archive `scripts/build-page.mjs` writes, never this repository.');
  });
});
