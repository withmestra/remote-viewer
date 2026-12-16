// SPDX-License-Identifier: AGPL-3.0-only
// Bundles e2e/run.ts for Node and runs it:  node e2e/run.mjs shots|perf|probe   (see e2e/README.md)
import { build } from 'esbuild';
await build({
  entryPoints: ['e2e/run.ts'], outfile: '.scratch/e2e-run.mjs', bundle: true, platform: 'node', format: 'esm', external: ['playwright-core'],
  alias: { '@protobufjs/inquire': './scripts/inquire-stub.js' }, logLevel: 'warning',
  banner: { js: "import{createRequire}from'node:module';const require=createRequire(import.meta.url);" },
});
await build({
  entryPoints: ['e2e/harness.ts'], outfile: '.scratch/harness/viewer.js', bundle: true, format: 'esm', platform: 'browser', target: 'es2022',
  define: { __VIEWER_VERSION__: '"0.1.0"' }, alias: { '@protobufjs/inquire': './scripts/inquire-stub.js' }, logLevel: 'warning',
});
await import(new URL('../.scratch/e2e-run.mjs', import.meta.url).href);
