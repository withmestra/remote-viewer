// SPDX-License-Identifier: AGPL-3.0-only
// Bundles perf/main.ts for Node and runs it. See perf/README.md.
import { build } from 'esbuild';
await build({
  entryPoints: ['perf/main.ts'], outfile: '.scratch/perf.mjs', bundle: true, platform: 'node', format: 'esm',
  external: ['playwright-core'], alias: { '@protobufjs/inquire': './scripts/inquire-stub.js' }, logLevel: 'warning',
  banner: { js: "import{createRequire}from'node:module';const require=createRequire(import.meta.url);" },
});
await import(new URL('../.scratch/perf.mjs', import.meta.url).href);
