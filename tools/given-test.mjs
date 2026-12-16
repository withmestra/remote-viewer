// SPDX-License-Identifier: AGPL-3.0-only
// Bundles tools/given-test.ts for Node and runs it.
import { build } from 'esbuild';
await build({
  entryPoints: ['tools/given-test.ts'], outfile: '.scratch/given-test.mjs', bundle: true, platform: 'node', format: 'esm',
  external: ['playwright-core', 'esbuild'], alias: { '@protobufjs/inquire': './scripts/inquire-stub.js' }, logLevel: 'warning',
  banner: { js: "import{createRequire}from'node:module';const require=createRequire(import.meta.url);" },
});
await import(new URL('../.scratch/given-test.mjs', import.meta.url).href);
