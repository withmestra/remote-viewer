// SPDX-License-Identifier: AGPL-3.0-only
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { connect, type Session } from '../src/index.js';
import { hbb } from '../src/proto.js';
import { FakeHost } from './fakeHost.js';
import { FakeDecoders } from './helpers.js';
import { makeTicket } from './ticketHelper.js';

let host: FakeHost; let sessions: Session[] = [];
beforeEach(async () => { host = await new FakeHost().ready(); });
afterEach(async () => { for (const s of sessions) s.disconnect(); sessions = []; await host.close(); });
const tick = () => new Promise((r) => setTimeout(r, 60));

describe('letting go of control', () => {
  it('stops the clipboard both ways and asks the screen to ignore input and clipboard; taking control back asks again', async () => {
    const t = makeTicket({ nonce: 5, flags: 1 } as never); host.tickets.add(t);
    const written: string[] = [];
    const s = await connect({ idUrl: host.idUrl, relayUrl: host.relayUrl, hostId: host.hostId, serverKey: host.serverKey, ticket: t, mode: 'control', canvas: {} as HTMLCanvasElement, probe: async () => true, decoderDeps: new FakeDecoders().deps(), reconnect: false,
      clipboardBridge: { read: async () => 'local', write: async (x) => { written.push(x); } } });
    sessions.push(s);
    expect(s.capabilities.clipboard).toBe(true);
    host.push({ clipboard: { format: hbb.ClipboardFormat.Text, content: new TextEncoder().encode('one') } }); await tick();
    expect(written).toEqual(['one']);
    s.setLetGo(true); await tick();
    const opt = () => host.received.filter((m) => m.misc?.option).map((m) => m.misc!.option!);
    expect(opt().at(-1)).toMatchObject({ disable_keyboard: hbb.OptionMessage.BoolOption.Yes, disable_clipboard: hbb.OptionMessage.BoolOption.Yes });
    host.push({ clipboard: { format: hbb.ClipboardFormat.Text, content: new TextEncoder().encode('two') } }); await tick();
    expect(written).toEqual(['one']); expect(s.sendClipboard('x')).toBe(false);
    s.setLetGo(false); await tick();
    expect(opt().at(-1)).toMatchObject({ disable_keyboard: hbb.OptionMessage.BoolOption.No });
    expect(s.sendClipboard('x')).toBe(true);
  });
});
