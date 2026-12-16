// SPDX-License-Identifier: AGPL-3.0-only
// The published source archive holds nothing private: the patterns fire on what they are for, and the tracked source is clean.
import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
// @ts-expect-error plain .mjs
import { PRIVATE_PATTERNS as PP, grepArgs } from '../scripts/private-scan.mjs';

const PRIVATE_PATTERNS = PP as [string, string][];
const hits = (text: string) => PRIVATE_PATTERNS.filter(([, re]) => new RegExp(re, 'm').test(text)).map(([w]) => w);

describe('private-detail patterns', () => {
  it.each([
    ['private IPv4 address', 'target 192.168.7.7 now'], ['private IPv4 address', 'x=10.1.2.3'], ['private IPv4 address', '172.20.0.5'],
    ['ssh command or user@host', 'ssh -n -o X host'], ['ssh command or user@host', 'user@192.168.7.8'],
    ['key file path', '-i $HOME/.ssh/key'], ['key file path', 'lab_ed25519'], ['key file path', 'server.pem'],
    ['private key block', '-----BEGIN OPENSSH PRIVATE KEY-----'], ['ssh host alias', 'HostKeyAlias=x'],
  ])('%s fires on %s', (what, text) => { expect(hits(text)).toContain(what); });
  it('does not fire on loopback, public addresses, version numbers or ordinary words', () => {
    for (const t of ['ws://127.0.0.1:8099/ws/id', 'Windows 10.0.19044', 'wss://remote.example.org', '8.8.8.8', 'the ssh-style label', 'version 1.5.5.2 build', '100.200.1.1']) expect(hits(t), t).toEqual([]);
  });
});

describe('the private list of names', () => {
  it('turns each line into a pattern and skips comments', async () => {
    // @ts-expect-error plain .mjs
    const { denyNames } = await import('../scripts/private-scan.mjs');
    const { writeFileSync, mkdtempSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path');
    const f = join(mkdtempSync(join(tmpdir(), 'deny-')), 'names.txt'); writeFileSync(f, '# note\nlab-box-[0-9]+\n\n');
    const p = denyNames(f); expect(p).toHaveLength(1); expect(new RegExp(p[0]![1] as string).test('on lab-box-12')).toBe(true);
    expect(denyNames(undefined)).toEqual([]);
  });
});

describe('a release build needs the private list', () => {
  it('refuses a missing, unreadable or empty list, accepts one with patterns; and the build script calls it before anything else', async () => {
    // @ts-expect-error plain .mjs
    const { requireDenyNames } = await import('../scripts/private-scan.mjs');
    const { writeFileSync, mkdtempSync, readFileSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path');
    const d = mkdtempSync(join(tmpdir(), 'deny-')); const empty = join(d, 'e.txt'); writeFileSync(empty, '# only a comment\n'); const good = join(d, 'g.txt'); writeFileSync(good, 'lab-box\n');
    expect(() => requireDenyNames(undefined)).toThrow(/needs the private-name list/);
    expect(() => requireDenyNames(join(d, 'nope.txt'))).toThrow(/cannot be read/);
    expect(() => requireDenyNames(empty)).toThrow(/no patterns/);
    expect(requireDenyNames(good)).toHaveLength(1);
    const script = readFileSync(new URL('../scripts/build-page.mjs', import.meta.url), 'utf8');
    expect(script).toMatch(/if \(!dev\) \{ try \{ denied = requireDenyNames\(denyFile\)/);
  });
});

describe('the private list matches in any letter case', () => {
  const lab = ['Lab', 'Box', '7'].join('-'); // the list says Lab-Box-7; text and files say lab-box-7 or LAB-BOX-7
  it('git grep finds a lower-case and an upper-case spelling of a listed name', async () => {
    const { mkdtempSync, writeFileSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path');
    const dir = mkdtempSync(join(tmpdir(), 'case-')); const git = (...a: string[]) => execFileSync('git', ['-C', dir, ...a], { encoding: 'utf8' });
    git('init', '-q'); writeFileSync(join(dir, 'a.txt'), `connect to ${lab.toLowerCase()} now\n`); writeFileSync(join(dir, 'b.txt'), `${lab.toUpperCase()}\n`);
    git('add', '.'); git('-c', 'user.name=t', '-c', 'user.email=t@example.org', 'commit', '-qm', 'x');
    const out = git('grep', ...(grepArgs as (r: string) => string[])(lab), 'HEAD');
    expect(out).toContain('a.txt'); expect(out).toContain('b.txt');
  });
  it('the served-file check uses the same rule', async () => {
    // @ts-expect-error plain .mjs
    const { privateRegExp } = await import('../scripts/private-scan.mjs');
    expect(privateRegExp(lab).test(`see ${lab.toLowerCase()}`)).toBe(true); expect(privateRegExp(lab).test('nothing here')).toBe(false);
  });
});

describe('the tracked source', () => {
  it('holds none of it (what build-page.mjs would archive)', () => {
    const found: string[] = [];
    for (const [what, re] of PRIVATE_PATTERNS) {
      try { const r = execFileSync('git', ['grep', ...(grepArgs as (r: string) => string[])(re), '--', 'LICENSE', 'NOTICE', 'README.md', 'package.json', 'tsconfig.json', 'src', 'page', 'scripts', 'proto', 'docs', 'test', 'e2e', ':!scripts/private-scan.mjs', ':!test/privateScan.test.ts'], { encoding: 'utf8', maxBuffer: 1 << 26 }); found.push(...r.split('\n').filter(Boolean).map((l) => `${what}: ${l.slice(0, 100)}`)); } catch (e) { if ((e as { status?: number }).status !== 1) throw e; }
    }
    expect(found).toEqual([]);
  });
});
