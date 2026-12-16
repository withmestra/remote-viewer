// SPDX-License-Identifier: AGPL-3.0-only
// The session state machine: capabilities from the ticket and the screen, input gating, clipboard, stall and reconnect.
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { connect, type Clock, type ConnectOptions, type Session } from '../src/session.js';
import { hbb } from '../src/proto.js';
import { FakeHost } from './fakeHost.js';
import { FakeDecoders } from './helpers.js';
import { makeTicket } from './ticketHelper.js';
import { FLAG_CLIPBOARD, FLAG_FILE, FLAG_NOTICE } from '../src/ticket.js';

let host: FakeHost; let dec: FakeDecoders; let sessions: Session[] = []; let nonce = 1000;
beforeEach(async () => { host = await new FakeHost().ready(); dec = new FakeDecoders(); });
afterEach(async () => { for (const s of sessions) s.disconnect(); sessions = []; await host.close(); });

/** Time that only moves when the test says so. */
function manualClock(): Clock & { advance(ms: number): void; t: number } {
  const timers: { cb: () => void; ms: number; next: number }[] = [];
  const c = { t: 0, now: () => c.t, every: (cb: () => void, ms: number) => { const h = { cb, ms, next: c.t + ms }; timers.push(h); return () => { timers.splice(timers.indexOf(h), 1); }; },
    advance(ms: number) { const end = c.t + ms; for (;;) { const due = timers.filter((x) => x.next <= end).sort((a, b) => a.next - b.next)[0]; if (!due) break; c.t = due.next; due.next += due.ms; dec.clock = c.t; due.cb(); } c.t = end; dec.clock = end; } };
  return c;
}
const waitFor = async (fn: () => boolean, ms = 3000) => { const t = Date.now() + ms; while (!fn()) { if (Date.now() > t) throw new Error('waitFor timed out'); await new Promise((r) => setTimeout(r, 5)); } };
const ticket = (spec: Parameters<typeof makeTicket>[0] = {}) => { const t = makeTicket({ ...spec, nonce: ++nonce }); host.tickets.add(t); return t; };
const base = (extra: Partial<ConnectOptions> = {}): ConnectOptions => ({ idUrl: host.idUrl, relayUrl: host.relayUrl, hostId: host.hostId, serverKey: host.serverKey, mode: 'control',
  canvas: {} as HTMLCanvasElement, probe: async () => true, decoderDeps: dec.deps(), reconnect: false, ...extra });
const go = async (o: ConnectOptions) => { const s = await connect(o); sessions.push(s); return s; };
const inputs = () => host.received.filter((m) => m.mouse_event || m.key_event);

describe('mode and permissions from the ticket', () => {
  it('a view-only ticket downgrades a control request: the login asks the screen to ignore input and none is sent', async () => {
    const s = await go(base({ ticket: ticket({ perms: 1 }) }));
    expect(s.mode).toBe('view'); expect(s.capabilities.inputOffReason).toBe('ticket-view-only');
    expect(host.logins[0]!.option!.disable_keyboard).toBe(2);
    expect(s.sendMouse({ type: 'move', x: 1, y: 1 })).toBe(false); expect(s.sendKey({ key: 'a', down: true })).toBe(false);
    expect(s.sendSpecialKey('ctrl-alt-del')).toBe(false);
    expect(s.banner()).toMatchObject({ kind: 'viewing-ticket' });
  });
  it('a screen without input devices is viewing-only and says so, even with a control ticket', async () => {
    const s = await go(base({ ticket: ticket({ perms: 3, flags: FLAG_NOTICE | FLAG_CLIPBOARD }), screenHasInput: false }));
    expect(s.mode).toBe('view'); expect(s.banner().kind).toBe('viewing-no-input'); expect(s.capabilities).toMatchObject({ input: false, clipboard: false, notice: true });
    expect(s.sendMouse({ type: 'down', x: 1, y: 1 })).toBe(false);
    expect(host.logins[0]!.option!.disable_clipboard).toBe(2);
  });
  it('clipboard and file flags set the login options; without them both stay off', async () => {
    await go(base({ ticket: ticket({ perms: 3, flags: FLAG_CLIPBOARD | FLAG_FILE }) }));
    expect(host.logins[0]!.option).toMatchObject({ disable_clipboard: 0, enable_file_transfer: 2 });
    await go(base({ ticket: ticket({ perms: 3, flags: 0 }) }));
    expect(host.logins[1]!.option).toMatchObject({ disable_clipboard: 2, enable_file_transfer: 1 });
  });
  it('the screen turning keyboard off mid-session ends input at once and reports it', async () => {
    const seen: string[] = [];
    const s = await go(base({ ticket: ticket({ perms: 3, flags: FLAG_CLIPBOARD }), onCapabilities: (c, b) => seen.push(`${c.input}:${b.kind}`) }));
    expect(s.sendMouse({ type: 'move', x: 2, y: 2 })).toBe(true);
    host.push({ misc: { permission_info: { permission: hbb.PermissionInfo.Permission.Keyboard, enabled: false } } });
    await waitFor(() => !s.capabilities.input);
    expect(s.sendMouse({ type: 'move', x: 3, y: 3 })).toBe(false); expect(s.capabilities).toMatchObject({ clipboard: false, inputOffReason: 'host-disabled' });
    expect(seen.at(-1)).toBe('false:viewing-ticket');
  });
  it('files are handed out only when the ticket allows them and the page supplied a transport', async () => {
    const tr = { list: async () => [], download: async () => new Blob(), upload: async () => {}, close() {} };
    expect((await go(base({ ticket: ticket({ perms: 3, flags: FLAG_FILE }), files: tr }))).files).toBe(tr);
    expect((await go(base({ ticket: ticket({ perms: 3, flags: 0 }), files: tr }))).files).toBeNull();
  });
});

describe('keys', () => {
  it('a shortcut goes out as the keys a keyboard makes, each released; the switcher holds Alt until it is let go, handed back, or released', async () => {
    const s = await go(base({ ticket: ticket() }));
    expect(s.sendShortcut('lock')).toBe(true); await waitFor(() => inputs().length === 4);
    expect(inputs().map((m) => `${m.key_event!.down ? '+' : '-'}${m.key_event!.control_key ?? m.key_event!.chr}`)).toEqual([`+${hbb.ControlKey.Meta}`, '+108', '-108', `-${hbb.ControlKey.Meta}`]);
    expect(inputs().every((m) => m.key_event!.control_key !== hbb.ControlKey.LockScreen)).toBe(true);
    expect(s.sendShortcut('alt-tab-next')).toBe(false); // only while the switcher is open
    expect(s.sendShortcut('alt-tab')).toBe(true); expect(s.switcherHeld()).toEqual(['Alt']);
    expect(s.sendShortcut('alt-tab-next')).toBe(true); expect(s.switcherHeld()).toEqual(['Alt']);
    await waitFor(() => inputs().length === 9); const before = inputs().length; s.releaseKeys(); await waitFor(() => inputs().length === before + 1);
    expect(inputs().at(-1)!.key_event).toMatchObject({ control_key: hbb.ControlKey.Alt, down: false }); expect(s.switcherHeld()).toEqual([]);
    expect(s.sendShortcut('alt-tab')).toBe(true); await waitFor(() => inputs().length === 13); const b2 = inputs().length;
    s.setLetGo(true); await waitFor(() => inputs().length === b2 + 1);
    expect(inputs().at(-1)!.key_event).toMatchObject({ control_key: hbb.ControlKey.Alt, down: false }); expect(s.switcherHeld()).toEqual([]);
    expect(s.sendShortcut('run')).toBe(false); // handed back: nothing goes out
  });
  it('Ctrl+Alt+Del stays the host\'s own single key, and Done with no switcher open is harmless', async () => {
    const s = await go(base({ ticket: ticket() }));
    expect(s.sendShortcut('ctrl-alt-del')).toBe(true); expect(s.sendShortcut('alt-tab-done')).toBe(true);
    await waitFor(() => inputs().length >= 1); expect(inputs()).toHaveLength(1);
  });
  it('sends hotkeys as chr down and up with the modifier, and special keys as one event', async () => {
    const s = await go(base({ ticket: ticket() }));
    s.sendKey({ key: 'Control', code: 'ControlLeft', down: true }); s.sendKey({ key: 'c', code: 'KeyC', down: true, modifiers: ['Control'] });
    s.sendKey({ key: 'c', code: 'KeyC', down: false, modifiers: ['Control'] }); s.sendKey({ key: 'Control', code: 'ControlLeft', down: false });
    expect(s.sendSpecialKey('ctrl-alt-del')).toBe(true);
    await waitFor(() => inputs().length === 5);
    expect(inputs().map((m) => m.key_event!.control_key ?? m.key_event!.chr)).toEqual([hbb.ControlKey.Control, 99, 99, hbb.ControlKey.Control, hbb.ControlKey.CtrlAltDel]);
    expect(inputs().filter((m) => m.key_event!.control_key === hbb.ControlKey.CtrlAltDel)).toHaveLength(1);
  });
  it('releaseKeys frees what is held, and the disconnect path does not leave keys down on a live link', async () => {
    const s = await go(base({ ticket: ticket() }));
    s.sendKey({ key: 'Shift', code: 'ShiftLeft', down: true }); s.sendKey({ key: 'a', code: 'KeyA', down: true });
    s.releaseKeys(); s.releaseKeys();
    await waitFor(() => inputs().length === 4);
    expect(inputs().slice(2).map((m) => [m.key_event!.chr || m.key_event!.control_key, m.key_event!.down])).toEqual([[65 + 32, false], [hbb.ControlKey.Shift, false]]);
    await new Promise((r) => setTimeout(r, 30)); expect(inputs()).toHaveLength(4); // the second call sent nothing
  });
});

describe('clipboard', () => {
  const bridge = () => { const w: string[] = []; return { w, b: { read: async () => 'from here', write: async (t: string) => { w.push(t); } } }; };
  it('with the flag: sends local text, and writes what the screen sends (plain text, once)', async () => {
    const { w, b } = bridge();
    const s = await go(base({ ticket: ticket({ perms: 3, flags: FLAG_CLIPBOARD }), clipboardBridge: b }));
    expect(await s.syncClipboard()).toBe(true);
    await waitFor(() => host.received.some((m) => m.multi_clipboards));
    expect(new TextDecoder().decode(host.received.find((m) => m.multi_clipboards)!.multi_clipboards!.clipboards![0]!.content!)).toBe('from here');
    host.push({ multi_clipboards: { clipboards: [{ format: hbb.ClipboardFormat.Text, content: new TextEncoder().encode('from there') }] } });
    host.push({ multi_clipboards: { clipboards: [{ format: hbb.ClipboardFormat.Text, content: new TextEncoder().encode('from there') }] } });
    await waitFor(() => w.length >= 1); await new Promise((r) => setTimeout(r, 30));
    expect(w).toEqual(['from there']);
  });
  it('does not echo back what it just sent', async () => {
    const { w, b } = bridge();
    const s = await go(base({ ticket: ticket({ perms: 3, flags: FLAG_CLIPBOARD }), clipboardBridge: b }));
    s.sendClipboard('mine'); host.push({ clipboard: { format: hbb.ClipboardFormat.Text, content: new TextEncoder().encode('mine') } });
    await new Promise((r) => setTimeout(r, 40)); expect(w).toEqual([]);
  });
  it('without the flag, or in view mode: nothing is sent or written', async () => {
    const { w, b } = bridge();
    const a = await go(base({ ticket: ticket({ perms: 3, flags: 0 }), clipboardBridge: b }));
    expect(a.sendClipboard('x')).toBe(false); expect(await a.syncClipboard()).toBe(false);
    host.push({ clipboard: { format: hbb.ClipboardFormat.Text, content: new TextEncoder().encode('pushed') } });
    const v = await go(base({ ticket: ticket({ perms: 3, flags: FLAG_CLIPBOARD }), mode: 'view', clipboardBridge: b }));
    expect(v.sendClipboard('x')).toBe(false);
    await new Promise((r) => setTimeout(r, 40)); expect(w).toEqual([]); expect(host.received.some((m) => m.multi_clipboards || m.clipboard)).toBe(false);
  });
});

describe('stalls and reconnect (injected clock)', () => {
  it('shows a stall when nothing arrives, clears it when something does', async () => {
    const clock = manualClock(); const stalls: boolean[] = [];
    const s = await go(base({ ticket: ticket(), clock, onStall: (v) => stalls.push(v) }));
    clock.advance(1900); expect(s.stalled).toBe(false);
    clock.advance(600); expect(s.stalled).toBe(true); expect(s.banner().kind).toBe('stalled');
    host.pushTestDelay(1); await waitFor(() => !s.stalled);
    expect(stalls).toEqual([true, false]); expect(s.banner().kind).toBe('controlling');
  });
  it('drops a link that stays silent, and reconnects with a fresh ticket', async () => {
    const clock = manualClock(); let n = 0;
    const s = await go(base({ ticket: async () => ticket({ nonce: ++n }), clock, inboundTimeoutMs: 8000, reconnect: { maxAttempts: 3, baseMs: 1 }, sleep: async () => {} }));
    expect(host.loginCount).toBe(1);
    clock.advance(8600);
    await waitFor(() => host.loginCount === 2 && s.state === 'connected');
    expect(s.stats().reconnects).toBe(1); expect(host.ticketLogins).toHaveLength(2); expect(new Set(host.ticketLogins).size).toBe(2);
    expect(s.stalled).toBe(false);
  });
  it('a ticket given as plain text is single use: a drop ends the session, no reconnect is tried', async () => {
    host.mode = 'drop-after-login';
    const s = await go(base({ ticket: ticket(), reconnect: { maxAttempts: 5 }, sleep: async () => {} }));
    expect(await s.closed).toMatchObject({ code: 'CONNECTION_CLOSED' }); expect(host.loginCount).toBe(1);
  });
  it('the screen\'s own Timeout close is a network stall and reconnects; any other close reason ends the session', async () => {
    let n = 0;
    const s = await go(base({ ticket: async () => ticket({ nonce: ++n }), reconnect: { maxAttempts: 3, baseMs: 1 }, sleep: async () => {} }));
    host.push({ misc: { close_reason: 'Timeout' } });
    await waitFor(() => host.loginCount === 2 && s.state === 'connected');
    host.push({ misc: { close_reason: 'Closed manually by the peer' } });
    expect(await s.closed).toMatchObject({ code: 'CONNECTION_CLOSED', retryable: false }); expect(host.loginCount).toBe(2);
  });
  it('asks again for a picture while the screen stays silent after a freeze: the watchdog, not an arriving frame, drives it', async () => {
    const clock = manualClock();
    const s = await go(base({ ticket: ticket(), clock, inboundTimeoutMs: 1e9, stallAfterMs: 1e9 }));
    await waitFor(() => s.stats().frames === 1);
    host.refreshAnswers = 0; // from now on the screen ignores refresh requests
    dec.stall = true; // the decoder falls behind: a burst of delta frames overflows its queue
    for (let i = 0; i < 12; i++) host.pushVideo('h264s', [{ data: new Uint8Array([1, 2, 3, 4]), key: false }]);
    await waitFor(() => host.received.filter((m) => m.misc?.refresh_video).length >= 2);
    const before = host.received.filter((m) => m.misc?.refresh_video).length;
    dec.stall = false;
    clock.advance(12_000); // no frame arrives in all of this
    await waitFor(() => host.received.filter((m) => m.misc?.refresh_video).length >= before + 3);
  });
  it('counts frames painted separately from frames decoded', async () => {
    const s = await go(base({ ticket: ticket() })); await waitFor(() => s.stats().framesPainted === 1);
    expect(s.stats().frames).toBe(1);
  });
});
