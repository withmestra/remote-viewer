// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest';
import { build } from 'esbuild';

describe('bundle', () => {
  it('is one ES module with no eval, require or node: imports (loadable under a strict CSP)', async () => {
    const r = await build({ entryPoints: ['src/index.ts'], bundle: true, write: false, format: 'esm', platform: 'browser', target: 'es2022', minify: true,
      alias: { '@protobufjs/inquire': './scripts/inquire-stub.js' } });
    const js = r.outputFiles[0]!.text;
    expect(js).toMatch(/export\s*\{/);
    for (const bad of [/\brequire\(/, /node:/, /new Function\(/, /\beval\(/]) expect(js).not.toMatch(bad);
  });
});
