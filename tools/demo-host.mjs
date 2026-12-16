// SPDX-License-Identifier: AGPL-3.0-only
// Bundles tools/demo-host.ts for Node and runs it: the demo page and a fake host streaming a short H.264 clip (screenshots, manual checks).
import { build } from 'esbuild';
await build({
  entryPoints: ['tools/demo-host.ts'], outfile: '.scratch/demo-host.mjs', bundle: true, platform: 'node', format: 'esm',
  external: ['playwright-core'], alias: { '@protobufjs/inquire': './scripts/inquire-stub.js' }, logLevel: 'warning',
  banner: { js: "import{createRequire}from'node:module';const require=createRequire(import.meta.url);" },
});
await import(new URL('../.scratch/demo-host.mjs', import.meta.url).href);
