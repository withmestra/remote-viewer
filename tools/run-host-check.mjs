// SPDX-License-Identifier: AGPL-3.0-only
// Bundles tools/host-check.ts for Node and runs it. Opt-in; see that file's header.
import { build } from 'esbuild';
await build({
  entryPoints: ['tools/host-check.ts'], outfile: '.scratch/host-check.mjs', bundle: true, platform: 'node', format: 'esm',
  external: ['playwright-core', 'esbuild'], alias: { '@protobufjs/inquire': './scripts/inquire-stub.js' }, logLevel: 'warning',
  banner: { js: "import{createRequire}from'node:module';const require=createRequire(import.meta.url);" },
});
await import(new URL('../.scratch/host-check.mjs', import.meta.url).href);
