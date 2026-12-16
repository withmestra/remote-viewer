// SPDX-License-Identifier: AGPL-3.0-only
// Locking a screen's PC hides what it is playing: the page never offers the lock-screen key, and the engine cannot send it.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { specialKeyMessage } from '../src/keys.js';
import { hbb } from '../src/proto.js';

const read = (p: string) => readFileSync(new URL(p, import.meta.url), 'utf8');
describe('no lock-screen key', () => {
  it('no special key maps to LockScreen', () => {
    for (const k of ['ctrl-alt-del', 'alt-tab', 'windows', 'escape'] as const) for (const m of specialKeyMessage(k)) expect(m.key_event?.control_key).not.toBe(hbb.ControlKey.LockScreen);
    expect(specialKeyMessage('lock-screen' as never) ?? []).toEqual([]); // nothing goes out for it
  });
  it('the page and the engine never name it', () => {
    for (const f of ['../src/keys.ts', '../src/session.ts', '../page/src/view.ts', '../page/src/main.ts', '../page/index.html', '../demo/index.html', '../demo/demo.js', '../README.md']) expect(read(f), f).not.toMatch(/lock-screen|Lock screen|LockScreen/i);
  });
});
