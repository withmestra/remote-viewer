// SPDX-License-Identifier: AGPL-3.0-only
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
// @ts-expect-error plain .mjs
import { HOST_DOCS, hostDocProblems } from '../scripts/host-docs.mjs';

const finished = (f: string) => (HOST_DOCS as string[]).includes(f) ? 'Finished text.\n' : null;

describe('the host documents must be finished', () => {
  it('finished documents pass', () => { expect(hostDocProblems(finished)).toEqual([]); });
  it.each([['to be filled in'], ['TO BE FILLED IN'], ['To Be Filled In'], ['NOT INCLUDED']])('"%s" in any document stops it, naming the file', (phrase) => {
    for (const f of HOST_DOCS as string[]) {
      const p = hostDocProblems((x: string) => (x === f ? `a line (${phrase}) here` : finished(x))) as string[];
      expect(p.length, f).toBe(1); expect(p[0], f).toContain(f);
    }
  });
  it('a real licence text saying "This code is not included" passes: only our own capitals marker counts', () => {
    for (const t of ['This code is not included in the build.', 'Not Included', 'not included']) for (const f of HOST_DOCS as string[]) expect(hostDocProblems((x: string) => (x === f ? `licence text. ${t}\n` : finished(x))), `${f}: ${t}`).toEqual([]);
  });
  it('G1: an empty document, white space only, or a bare placeholder stops it', () => {
    for (const body of ['', '  \n\t\n', 'TODO', 'todo.', ' TBD \n', 'FIXME', 'placeholder'])
      for (const f of HOST_DOCS as string[]) { const p = hostDocProblems((x: string) => (x === f ? body : finished(x))) as string[]; expect(p.length, `${f}: ${JSON.stringify(body)}`).toBe(1); expect(p[0]).toContain(f); }
  });
  it('G1: "to be filled in" split over lines or spaces stops it; NOT INCLUDED too', () => {
    for (const t of ['to be\nfilled in', 'To  Be\r\nFilled\tIn', 'NOT\nINCLUDED'])
      for (const f of HOST_DOCS as string[]) expect((hostDocProblems((x: string) => (x === f ? `text ${t} text` : finished(x))) as string[]).length, `${f}: ${JSON.stringify(t)}`).toBe(1);
  });
  it('G1: a missing root LICENSE stops it, and the licence lists the page copies in are checked when present', () => {
    expect(hostDocProblems((x: string) => (x === 'LICENSE' ? null : finished(x)))).toEqual(['LICENSE is missing']);
    for (const f of ['docs/dependencies-licences.md', 'docs/git-dependency-licences.txt', 'NOTICE', 'mestra-host/NOTICE']) {
      expect(hostDocProblems((x: string) => (x === f ? '' : finished(x))), f).toEqual([`${f} is empty`]);
      expect(hostDocProblems((x: string) => (x === f ? 'x to be filled in' : finished(x))), f).toHaveLength(1);
      expect(hostDocProblems(finished), `${f} may be absent`).toEqual([]);
    }
  });
  it('a missing document stops it, naming the file', () => {
    for (const f of HOST_DOCS as string[]) { const p = hostDocProblems((x: string) => (x === f ? null : finished(x))) as string[]; expect(p).toEqual([`${f} is missing`]); }
  });
});

describe('the build applies it', () => {
  const build = (extra: string[], docs: Record<string, string>) => {
    const w = mkdtempSync(join(tmpdir(), 'hd-')); const host = join(w, 'host');
    try {
      const g = (...a: string[]) => execFileSync('git', ['-C', host, '-c', 'user.name=t', '-c', 'user.email=t@example.org', ...a], { encoding: 'utf8' });
      mkdirSync(join(host, 'rustdesk/src'), { recursive: true }); writeFileSync(join(host, 'LICENSE'), 'AGPL\n'); writeFileSync(join(host, 'rustdesk/src/version.rs'), 'pub const VERSION: &str = "1.5.5";\n');
      for (const [f, t] of Object.entries(docs)) writeFileSync(join(host, f), t);
      g('init', '-q'); g('add', '.'); g('commit', '-qm', 'h');
      const deny = join(w, 'd.txt'); writeFileSync(deny, `${['no', 'such', 'name'].join('_')}_${'q' + 'z'}\n`);
      const cfg = join(w, 'c.json'); writeFileSync(cfg, JSON.stringify({ product: 'P', linkKeys: [{ id: '1', key: Buffer.alloc(32, 9).toString('base64url') }], relays: [{ idUrl: 'wss://a.example/ws/id', relayUrl: 'wss://a.example/ws/relay', serverKey: Buffer.alloc(32, 1).toString('base64') }] }));
      return spawnSync('node', ['scripts/build-page.mjs', '--deny-names', deny, '--host-repo', host, '--out', join(w, 'o'), '--config', cfg, ...extra], { encoding: 'utf8' });
    } finally { rmSync(w, { recursive: true, force: true }); }
  };
  const docs: Record<string, string> = { 'rustdesk/NOTICE': 'x\n', 'rustdesk/LICENCE': 'x\n', 'rustdesk/MODIFICATIONS.md': 'x\n', 'rustdesk/SOURCE-OFFER.md': 'write to us (to be filled in)\n', 'rustdesk/THIRD-PARTY-LICENCES.txt': 'x\n' };
  const clean = execFileSync('git', ['status', '--porcelain'], { encoding: 'utf8' }).trim() === '';
  it.skipIf(!clean)('a release build stops and names the file', () => {
    const r = build([], docs); expect(r.status).not.toBe(0); expect(r.stderr).toContain('rustdesk/SOURCE-OFFER.md');
  });
  it('a test build carries on with a warning', () => {
    const r = build(['--test-build', '--dev'], docs); expect(r.status, r.stderr).toBe(0); expect(r.stderr + r.stdout).toMatch(/WARNING[\s\S]*SOURCE-OFFER\.md/);
  });
});
