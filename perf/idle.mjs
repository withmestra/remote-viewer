// SPDX-License-Identifier: AGPL-3.0-only
// Idle host cost: CPU and memory of the RustDesk processes with NO session open. READ-ONLY queries over ssh only
// (typeperf, tasklist, wmic). Run it while nothing is connected. See README.md.
//   PC_SSH='ssh -n -o HostKeyAlias=... -i ... user@host' node perf/idle.mjs [samples=60]
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { summary } from './stats.mjs';
const ssh = (process.env.PC_SSH ?? 'ssh -n -o HostKeyAlias=192.168.1.108 -i ' + process.env.HOME + '/.ssh/mestra_testpc_ed25519 cersyd@192.168.1.109').split(/\s+/);
const samples = Number(process.argv[2] ?? 60);
const run = (cmd) => { try { return execFileSync(ssh[0], [...ssh.slice(1), cmd], { encoding: 'utf8', timeout: (samples + 60) * 1000 }); } catch (e) { return `ERROR ${e.message}\n${e.stdout ?? ''}`; } };
const started = new Date().toISOString();
const info = { cpu: run('wmic cpu get Name,NumberOfLogicalProcessors /format:list'), model: run('wmic computersystem get Manufacturer,Model,TotalPhysicalMemory /format:list'),
  os: run('wmic os get Caption,Version,FreePhysicalMemory /format:list'), tasklist: run('tasklist /fi "imagename eq rustdesk.exe" /fo csv') };
const raw = run(`typeperf "\\Process(rustdesk*)\\% Processor Time" "\\Process(rustdesk*)\\Working Set - Private" "\\Processor(_Total)\\% Processor Time" -sc ${samples} -si 1`);
const lines = raw.split(/\r?\n/).filter((l) => l.startsWith('"'));
const head = (lines[0] ?? '').split('","').map((s) => s.replace(/"/g, ''));
const rows = lines.slice(1).filter((l) => /^"\d/.test(l)).map((l) => l.split('","').map((s) => s.replace(/"/g, '')));
const cols = head.map((h, i) => ({ name: h, i })).filter((c) => c.i > 0);
const per = Object.fromEntries(cols.map((c) => [c.name, summary(rows.map((r) => parseFloat(r[c.i])))]));
const out = { started, ended: new Date().toISOString(), samples: rows.length, info, perCounter: per, rawHead: head };
mkdirSync('perf/out', { recursive: true }); writeFileSync('perf/out/idle.json', JSON.stringify(out, null, 1));
console.log(JSON.stringify({ started, samples: rows.length, perCounter: per }, null, 1)); console.log(info.cpu, info.model, info.os, info.tasklist);
