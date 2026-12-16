// SPDX-License-Identifier: AGPL-3.0-only
// Bundles perf/local-rig.ts for Node and runs it: viewer capacity against a fake host. See perf/README.md.
import { build } from 'esbuild';
await build({
  entryPoints: ['perf/local-rig.ts'], outfile: '.scratch/local-rig.mjs', bundle: true, platform: 'node', format: 'esm',
  external: ['playwright-core'], alias: { '@protobufjs/inquire': './scripts/inquire-stub.js' }, logLevel: 'warning',
  banner: { js: "import{createRequire}from'node:module';const require=createRequire(import.meta.url);" },
});
await import(new URL('../.scratch/local-rig.mjs', import.meta.url).href);
