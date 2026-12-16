// SPDX-License-Identifier: AGPL-3.0-only
// Bundles tools/integration.ts for Node (so .ts sources need no loader) and runs it. Opt-in; see the file header.
import { build } from 'esbuild';
await build({
  entryPoints: ['tools/integration.ts'], outfile: '.scratch/integration.mjs', bundle: true, platform: 'node', format: 'esm',
  external: ['playwright-core'], alias: { '@protobufjs/inquire': './scripts/inquire-stub.js' }, logLevel: 'warning',
  banner: { js: "import{createRequire}from'node:module';const require=createRequire(import.meta.url);" },
});
await import(new URL('../.scratch/integration.mjs', import.meta.url).href);
