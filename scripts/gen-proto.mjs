// SPDX-License-Identifier: AGPL-3.0-only
// Generates src/proto.js + src/proto.d.ts (static code: no runtime codegen, so the bundle needs no 'unsafe-eval').
import { execFileSync } from 'node:child_process';
const pbjs = 'node_modules/.bin/pbjs', pbts = 'node_modules/.bin/pbts';
execFileSync(pbjs, ['-t', 'static-module', '-w', 'es6', '--keep-case', '--no-create', '--no-verify', '--no-convert', '--no-delimited', '--force-number', '-o', 'src/proto.js', 'proto/message.proto', 'proto/rendezvous.proto'], { stdio: 'inherit' });
execFileSync(pbts, ['-o', 'src/proto.d.ts', 'src/proto.js'], { stdio: 'inherit' });
// 64-bit fields decode to plain numbers (pts, test_delay times, ids all fit 2^53): drop the optional Long
// dependency so Node and the browser bundle behave the same.
import { readFileSync, writeFileSync } from 'node:fs';
const js = readFileSync('src/proto.js', 'utf8');
writeFileSync('src/proto.js', js.replace('const $Reader =', '$protobuf.util.Long = undefined;\n$protobuf.configure();\n\nconst $Reader ='));
