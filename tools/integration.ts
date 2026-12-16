// SPDX-License-Identifier: AGPL-3.0-only
// OPT-IN integration run against a real relay and host (not part of `npm test`). Drives the demo page in
// real Chrome (Playwright): a view session (frame, codec, timestamps), then a control session that only
// MOVES the mouse, with the real cursor read back through a second (terminal) connection.
//   RD_HOST=<host-id> RD_PASS=<password> RD_KEY=<serverKey> npm run integration
// Env: RD_ID (ws://127.0.0.1:8099/ws/id), RD_RELAY (.../ws/relay), RD_OUT (output dir), RD_CHANNEL (chrome)
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { TerminalCursor } from './terminal-cursor.js';

const env = (k: string, d?: string) => process.env[k] ?? d ?? (() => { throw new Error(`set ${k}`); })();
const cfg = { idUrl: env('RD_ID', 'ws://127.0.0.1:8099/ws/id'), relayUrl: env('RD_RELAY', 'ws://127.0.0.1:8099/ws/relay'), hostId: env('RD_HOST'), serverKey: env('RD_KEY'), password: env('RD_PASS') };
const out = env('RD_OUT', '.scratch/proof'); mkdirSync(out, { recursive: true });
const port = 8100;
const server = spawn(process.execPath, ['demo/serve.mjs'], { env: { ...process.env, PORT: String(port) }, stdio: 'ignore' });
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const result: Record<string, unknown> = {};
let term: TerminalCursor | null = null;
try {
  await sleep(500);
  const browser = await chromium.launch({ channel: env('RD_CHANNEL', 'chrome'), headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors: string[] = []; page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); }); page.on('pageerror', (e) => errors.push(String(e)));
  result.userAgent = await page.evaluate(() => navigator.userAgent).catch(() => '');
  const fill = async (mode: string, movesOnly: boolean) => {
    await page.goto(`http://127.0.0.1:${port}/`);
    await page.fill('[name=idUrl]', cfg.idUrl); await page.fill('[name=relayUrl]', cfg.relayUrl); await page.fill('[name=hostId]', cfg.hostId);
    await page.fill('[name=serverKey]', cfg.serverKey); await page.selectOption('[name=kind]', 'password'); await page.fill('[name=credential]', cfg.password);
    await page.selectOption('[name=mode]', mode); await page.setChecked('[name=movesOnly]', movesOnly);
    await page.click('#go');
    await page.waitForFunction(() => (window as unknown as { __stats?: { frames: number } }).__stats?.frames! >= 3 || (window as unknown as { __error?: string }).__error, null, { timeout: 30000 });
  };
  // 1. view session
  await fill('view', true);
  result.view = await page.evaluate(() => ({ stats: (window as any).__stats, state: (window as any).__state, error: (window as any).__error }));
  await sleep(1500);
  await page.screenshot({ path: `${out}/view-1280.png` });
  await page.setViewportSize({ width: 390, height: 800 }); await page.screenshot({ path: `${out}/view-390.png` });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.click('#stop');
  // 2. control session, moves only, cursor read back from the host
  await page.setViewportSize({ width: 1280, height: 1300 }); // the whole canvas must be inside the viewport for pointer moves
  await fill('control', true);
  term = await TerminalCursor.connect(cfg);
  const box = (await page.locator('#screen').boundingBox())!;
  const size = await page.evaluate(() => (window as any).__session.remoteSize());
  const moves: unknown[] = [];
  const before = await term.pos();
  for (const [fx, fy] of [[0.2, 0.2], [0.8, 0.8], [0.5, 0.5]]) {
    const want = [Math.floor(fx * size.width), Math.floor(fy * size.height)];
    await page.mouse.move(box.x + fx * box.width, box.y + fy * box.height, { steps: 2 });
    await sleep(800);
    const got = await term.pos();
    const again = await term.pos(); // a second read, to tell a stale terminal buffer from a move the host ignored
    moves.push({ want, got, again, offset: got ? [got[0] - want[0], got[1] - want[1]] : null });
  }
  result.cursor = { before, size, moves };
  await page.screenshot({ path: `${out}/control-1280.png` });
  result.control = await page.evaluate(() => ({ stats: (window as any).__stats }));
  result.consoleErrors = errors;
  await browser.close();
} finally {
  term?.close(); server.kill();
  writeFileSync(`${out}/result.json`, JSON.stringify(result, null, 2));
  console.log(JSON.stringify(result, null, 2));
  setTimeout(() => process.exit(0), 500);
}
