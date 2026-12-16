// SPDX-License-Identifier: AGPL-3.0-only
// What the published source archives hold. The AGPL counts install scripts and the programs that build, run and check the work as source.
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const tarList = (file: string) => execFileSync('sh', ['-c', 'gzip -dc "$1" | tar -t', 'sh', file], { encoding: 'utf8', maxBuffer: 1 << 26 }).split('\n').filter(Boolean);

describe('the published archives', () => {
  it('the host archive holds its install script and the viewer archive holds every tracked file', () => {
    const tracked = execFileSync('git', ['ls-files'], { encoding: 'utf8' }).split('\n').filter(Boolean);
    if (execFileSync('git', ['status', '--porcelain'], { encoding: 'utf8' }).trim()) return; // a release build needs a clean tree: this runs on a committed one
    const w = mkdtempSync(join(tmpdir(), 'arch-')); const host = join(w, 'host'); const out = join(w, 'o');
    try {
      const g = (...a: string[]) => execFileSync('git', ['-C', host, '-c', 'user.name=t', '-c', 'user.email=t@example.org', ...a], { encoding: 'utf8' });
      mkdirSync(join(host, 'deploy'), { recursive: true }); mkdirSync(join(host, 'rustdesk/src'), { recursive: true });
      writeFileSync(join(host, 'deploy/install-mestra-remote.ps1'), '# installer\n'); writeFileSync(join(host, 'LICENSE'), 'AGPL\n'); writeFileSync(join(host, 'rustdesk/src/version.rs'), 'pub const VERSION: &str = "1.5.5";\n');
      g('init', '-q'); g('add', '.'); g('commit', '-qm', 'host');
      const deny = join(w, 'deny.txt'); writeFileSync(deny, `${['no', 'such', 'name'].join('_')}_${'q' + 'z'}\n`);
      const cfg = join(w, 'cfg.json'); writeFileSync(cfg, JSON.stringify({ product: 'P', allowUnsigned: true, relays: [{ idUrl: 'wss://a.example/ws/id', relayUrl: 'wss://a.example/ws/relay', serverKey: Buffer.alloc(32, 1).toString('base64') }] }));
      const r = spawnSync('node', ['scripts/build-page.mjs', '--test-build', '--deny-names', deny, '--host-repo', host, '--out', out, '--config', cfg], { encoding: 'utf8' });
      expect(r.status, r.stderr).toBe(0);
      const hostFile = readdirSync(join(out, 'source', 'host')).find((f) => f.endsWith('.tar.gz'))!;
      expect(tarList(join(out, 'source', 'host', hostFile))).toContain('deploy/install-mestra-remote.ps1');
      const v = new Set(tarList(join(out, 'source', 'viewer.tar.gz')));
      for (const f of tracked) expect(v.has(f), `the viewer archive is missing ${f}`).toBe(true);
    } finally { rmSync(w, { recursive: true, force: true }); }
  });
  it('the build script no longer leaves deploy/ out of the host source', () => {
    expect(readFileSync(new URL('../scripts/build-page.mjs', import.meta.url), 'utf8')).not.toMatch(/:!deploy/);
  });
});
