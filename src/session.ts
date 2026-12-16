// SPDX-License-Identifier: AGPL-3.0-only
import { hbb } from './proto.js';
import { ViewerError } from './errors.js';
import { detectCodecs, webCodecsProbe, type CodecName, type CodecSupport, type ProbeFn } from './codecs.js';
import { handshake, type Mode } from './handshake.js';
import { decodeMessage, encodeMessage } from './framing.js';
import { VideoPipeline, type DecoderDeps, type FrameStat } from './decoder.js';
import { mouseMessage, type MouseInput } from './input.js';
import { KeyTracker, shortcutSteps, specialKeyMessage, type KeyInput, type ShortcutId, type SpecialKey, type SwitchStep } from './keys.js';
import { parseTicketInfo, type TicketInfo } from './ticket.js';
import { computeCapabilities, describeSession, type Capabilities, type SessionBanner } from './capabilities.js';
import { browserClipboard, clipboardMessage, incomingClipboardText, type ClipboardBridge } from './clipboard.js';
import type { FileTransport } from './files.js';
import type { WsStream, WebSocketCtor } from './stream.js';

export type ViewerState = 'connecting' | 'connected' | 'reconnecting' | 'closed';
/** All times are performance.now() milliseconds on one clock, so differences are exact. */
export interface Timestamps {
  t_connect_start?: number; t_ws_open?: number; t_signed_key?: number; t_relay_paired?: number;
  t_login?: number; t_first_frame?: number;
}
export interface ViewerStats {
  timestamps: Timestamps;
  /** Epoch ms of performance.now() === 0, to turn timestamps into wall-clock times. */
  timeOrigin: number;
  codec?: CodecName;
  codecString?: string;
  frames: number; bytes: number; droppedFrames: number; reconnects: number;
  /** Frames actually drawn on the canvas (frames counts decoder output; the two differ when the page is hidden or slow). */
  framesPainted: number;
  /** No data has arrived from the screen for a moment; the picture on the canvas is old. */
  stalled: boolean;
  width?: number; height?: number;
  /** Set on a per-frame call: the decode time of that frame (arrival to decoder output, ms). */
  frame?: FrameStat;
}

/** Timer source, injectable so tests and other runtimes control time. */
export interface Clock { now(): number; every(cb: () => void, ms: number): () => void }
export const realClock: Clock = { now: () => performance.now(), every: (cb, ms) => { const h = setInterval(cb, ms); return () => clearInterval(h); } };
/** The screen sends a probe about once a second, so silence this long means the link is not delivering. */
export const STALL_AFTER_MS = 2000;
/** Silence this long and the connection is dropped and re-made (the screen's own limit is 30 s). */
export const INBOUND_TIMEOUT_MS = 8000;
const WATCHDOG_MS = 500;

export type Credential = string | (() => string | Promise<string>);
export interface ConnectOptions {
  idUrl: string; relayUrl: string; hostId: string;
  /** hbbs public key (base64, 32 bytes): the host's signed key is verified against it. */
  serverKey: string;
  /** The host's own ed25519 public key (base64 or base64url): a different host is refused with HOST_MISMATCH before the credential is sent. */
  hostKey?: string;
  /** Base wait for each handshake step in ms (default 10 000; the login waits twice this, so a screen that asks someone to press Allow can be waited for). */
  handshakeTimeoutMs?: number;
  /**
   * A session ticket: sent as itself in the login, its permission bits read to choose the controls.
   * A function is called again on every reconnect (tickets are single use); a plain string means no reconnect.
   */
  ticket?: Credential;
  /** A password for hosts that use one (put through the login hash). */
  password?: Credential;
  /** What the page asks for. A ticket without control, or a screen without input devices, makes the session viewing-only whatever is asked. */
  mode: Mode;
  /** The service knows whether the screen has a keyboard or touch. false: the session is viewing-only and says why. Default true. */
  screenHasInput?: boolean;
  /** For a password login only (a ticket carries its own flag): allow text clipboard. */
  clipboard?: boolean;
  /** Where clipboard text comes from and goes to (default: the browser's). */
  clipboardBridge?: ClipboardBridge;
  /** File transfer connection, when the page has one for this screen (see files.ts). */
  files?: FileTransport;
  onCapabilities?: (caps: Capabilities, banner: SessionBanner) => void;
  /** true when data stopped arriving, false when it resumes. */
  onStall?: (stalled: boolean) => void;
  clock?: Clock; stallAfterMs?: number; inboundTimeoutMs?: number;
  /** Restrict the codecs offered (default: all of H.264, VP9, AV1 the browser can decode). H.265 is never offered. */
  codecs?: readonly CodecName[];
  canvas: HTMLCanvasElement | OffscreenCanvas;
  onState?: (state: ViewerState, detail?: ViewerError) => void;
  onStats?: (stats: ViewerStats) => void;
  fps?: number;
  /** 2 low, 3 balanced (default), 4 best, above 4 a custom bitrate percentage (host ratio = pct*2/100, max 2000). */
  quality?: number;
  /** Configure the decoder for the preferred codec while the handshake runs (default true). */
  warmDecoder?: boolean;
  /** Send refresh_video right after login (default true). */
  earlyRefresh?: boolean;
  reconnect?: { maxAttempts?: number; baseMs?: number; maxMs?: number; stableMs?: number } | false;
  signal?: AbortSignal;
  // Injection points (tests, other runtimes)
  probe?: ProbeFn; decoderDeps?: DecoderDeps; WebSocketImpl?: WebSocketCtor;
  sleep?: (ms: number) => Promise<void>;
}

export interface Session {
  readonly peerInfo: hbb.IPeerInfo;
  /** The mode in effect: 'view' when control was asked for but not granted. */
  readonly mode: Mode;
  readonly capabilities: Capabilities;
  /** The one-line state for the page. */
  banner(): SessionBanner;
  readonly stalled: boolean;
  readonly ticket: TicketInfo | null;
  readonly files: FileTransport | null;
  readonly state: ViewerState;
  /** Resolves when the session ends for good: null after disconnect(), else the error. */
  readonly closed: Promise<ViewerError | null>;
  stats(): ViewerStats;
  sendMouse(i: MouseInput): boolean;
  sendKey(i: KeyInput): boolean;
  /** Ctrl+Alt+Del and the like. */
  sendSpecialKey(k: SpecialKey): boolean;
  /**
   * Send a ready-made shortcut as the keys a keyboard would make. `alt-tab` leaves Alt held (see `switcherOpen`) so `alt-tab-next`, `alt-tab-prev` can step on;
   * `alt-tab-done` lets go. Everything held is released when the session ends, input is handed back, or the page loses focus. False when it cannot be sent.
   */
  sendShortcut(id: ShortcutId | SwitchStep): boolean;
  /** Modifiers a shortcut is holding for the window switcher (empty when closed): typed keys must carry them or the screen would let go of Alt. */
  switcherHeld(): string[];
  /** Run `f` first when the page is being left (before the close reason goes), so an attached input can release its held buttons and keys. Returns a remover. */
  onLeaving(f: () => void): () => void;
  /** Release every key the screen believes is held (call on blur, hide, and before handing focus elsewhere). */
  releaseKeys(): void;
  /** Hand control back (true) or take it again (false) without a new session: input and clipboard stop in both directions and the screen is asked to ignore both. */
  setLetGo(letGo: boolean): void;
  /** Send text to the screen's clipboard. False when the session may not use the clipboard. */
  sendClipboard(text: string): boolean;
  /** Read the local clipboard through the bridge and send it. */
  syncClipboard(): Promise<boolean>;
  /**
   * Ask the host to switch the remote display's PHYSICAL resolution (control mode only; hosts may refuse).
   * This is not a window resize: do not wire it to element resizing.
   */
  resize(width: number, height: number): boolean;
  /** Remote display size in pixels, as last decoded (or announced in peer_info). */
  remoteSize(): { width: number; height: number };
  disconnect(): void;
}

/** What the host is told when this viewer ends a session: fixed, short (the host cuts reasons at 80 characters). */
export const VIEWER_CLOSE_REASON = 'Closed by the viewer';
const defaultSleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export function browserDecoderDeps(canvas: HTMLCanvasElement | OffscreenCanvas): DecoderDeps {
  const g = globalThis as unknown as { VideoDecoder: new (i: unknown) => never; EncodedVideoChunk: new (i: unknown) => unknown };
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D | null;
  return {
    createDecoder: (init) => new g.VideoDecoder(init),
    createChunk: (i) => new g.EncodedVideoChunk(i),
    draw: (f) => {
      const vf = f as unknown as VideoFrame;
      if (canvas.width !== vf.displayWidth || canvas.height !== vf.displayHeight) { canvas.width = vf.displayWidth; canvas.height = vf.displayHeight; }
      ctx?.drawImage(vf, 0, 0);
    },
    schedule: (cb) => (typeof requestAnimationFrame === 'function' ? requestAnimationFrame(() => cb()) : setTimeout(cb, 0)),
    now: () => performance.now(),
  };
}

/** Input methods keep a boolean contract: a stream that closed or hit its send cap means false, never a throw. */
function trySend(s: WsStream, m: hbb.IMessage): boolean {
  try { s.send(encodeMessage(m)); return true; } catch { return false; }
}

async function resolveCredential(c: Credential | undefined): Promise<string> {
  if (c === undefined) throw new ViewerError('LOGIN_FAILED', 'no ticket or password given');
  return typeof c === 'function' ? await c() : c;
}

export async function connect(o: ConnectOptions): Promise<Session> {
  const cred = o.ticket ?? o.password;
  const credentialKind = o.ticket !== undefined ? 'ticket' as const : 'password' as const;
  const clock = o.clock ?? realClock;
  const stallAfter = o.stallAfterMs ?? STALL_AFTER_MS, inboundTimeout = o.inboundTimeoutMs ?? INBOUND_TIMEOUT_MS;
  const stats: ViewerStats = { timestamps: {}, timeOrigin: performance.timeOrigin, frames: 0, bytes: 0, droppedFrames: 0, reconnects: 0, framesPainted: 0, stalled: false };
  const emit = (frame?: FrameStat) => o.onStats?.({ ...stats, timestamps: { ...stats.timestamps }, frame });
  let state: ViewerState = 'connecting';
  const setState = (s: ViewerState, d?: ViewerError) => { state = s; o.onState?.(s, d); };
  let stream: WsStream | null = null;
  let peerInfo: hbb.IPeerInfo = {};
  let pipeline: VideoPipeline | null = null;
  let userClosed = false;
  let origin = { x: 0, y: 0 };
  let remote = { width: 0, height: 0 };
  let resolveClosed!: (e: ViewerError | null) => void;
  const closed = new Promise<ViewerError | null>((r) => { resolveClosed = r; });
  const ctl = new AbortController();
  o.signal?.addEventListener('abort', () => ctl.abort(), { once: true });
  if (o.signal?.aborted) ctl.abort();
  const sleep = o.sleep ?? defaultSleep;
  const keys = new KeyTracker();
  const heldByShortcut = new Set<string>();
  const freeKeys = () => { heldByShortcut.clear(); return keys.releaseAll(); };
  const bridge = o.clipboardBridge ?? browserClipboard();

  // What the session may do. The ticket (when there is one) is a hint known at once; the screen's own permission
  // messages arrive after login and win. A ticket the viewer cannot read is refused before anything is sent.
  let ticketInfo: TicketInfo | null = null;
  const hostPerms: { keyboard?: boolean; clipboard?: boolean; file?: boolean } = {};
  let caps: Capabilities = computeCapabilities({ wantControl: false });
  const readTicket = (text: string) => { ticketInfo = credentialKind === 'ticket' ? parseTicketInfo(text) : null; };
  if (credentialKind === 'ticket' && typeof cred === 'string') readTicket(cred);
  const refreshCaps = () => {
    const next = computeCapabilities({ wantControl: o.mode === 'control', ticket: ticketInfo ?? undefined, screenHasInput: o.screenHasInput, clipboardWanted: o.clipboard, host: hostPerms });
    const changed = JSON.stringify(next) !== JSON.stringify(caps);
    caps = next;
    if (changed) o.onCapabilities?.(caps, describeSession({ state, stalled: stats.stalled, caps }));
  };
  refreshCaps();
  let letGo = false;
  const effectiveMode = (): Mode => (caps.input ? 'control' : 'view');

  // Codec probe runs once, in parallel with the sockets.
  const codecs: Promise<CodecSupport> = detectCodecs(o.probe ?? webCodecsProbe, o.codecs);
  codecs.catch(() => {});
  const deps = o.decoderDeps ?? browserDecoderDeps(o.canvas);
  const fps = o.fps ?? 30;

  let lastInbound = clock.now();
  const setStalled = (v: boolean) => { if (stats.stalled === v) return; stats.stalled = v; o.onStall?.(v); emit(); o.onCapabilities?.(caps, describeSession({ state, stalled: v, caps })); };
  let lastRemoteClip: string | null = null;

  const attempt = async (): Promise<void> => {
    stats.timestamps = { t_connect_start: performance.now() };
    const credential = await resolveCredential(cred);
    if (credentialKind === 'ticket') readTicket(credential);
    hostPerms.keyboard = hostPerms.clipboard = hostPerms.file = undefined;
    refreshCaps();
    const mark = (name: 'ws_open' | 'signed_key' | 'relay_paired' | 'login') => { stats.timestamps[`t_${name}`] = performance.now(); emit(); };
    const loginMode = effectiveMode();
    const hp = handshake({ idUrl: o.idUrl, relayUrl: o.relayUrl, hostId: o.hostId, serverKey: o.serverKey, hostKey: o.hostKey, timeoutMs: o.handshakeTimeoutMs, credential, credentialKind, clipboard: caps.clipboard, fileTransfer: caps.file, mode: loginMode, codecs, fps, quality: o.quality, signal: ctl.signal, WebSocketImpl: o.WebSocketImpl, mark });
    const makePipeline = (cs: CodecSupport): VideoPipeline => new VideoPipeline(deps, cs, {
      requestRefresh: () => { try { stream?.send(encodeMessage({ misc: { refresh_video: true } })); } catch { /* closing */ } },
      onFrame: (f) => {
        stats.frames++; stats.bytes += f.bytes; stats.droppedFrames = f.dropped; stats.codec = f.codec; stats.codecString = cs.supported.find((c) => c.codec === f.codec)?.codecString; stats.width = f.width; stats.height = f.height;
        remote = { width: f.width, height: f.height };
        stats.timestamps.t_first_frame ??= performance.now();
        emit(f);
      },
      onPaint: () => { stats.framesPainted++; },
      onFatal: (e) => finish(e),
    });
    let r: Awaited<typeof hp>;
    try {
      if (o.warmDecoder !== false) { const cs = await codecs.catch(() => null); if (cs) { pipeline = makePipeline(cs); pipeline.prewarm(); } }
      r = await hp;
    } catch (e) { pipeline?.close(); pipeline = null; throw e; }
    if (ctl.signal.aborted) { r.stream.close(); pipeline?.close(); pipeline = null; throw new ViewerError('CANCELLED', 'cancelled'); }
    stream = r.stream; peerInfo = r.peerInfo;
    const d = peerInfo.displays?.[peerInfo.current_display ?? 0];
    origin = { x: d?.x ?? 0, y: d?.y ?? 0 };
    remote = { width: d?.width ?? 0, height: d?.height ?? 0 };
    const best = r.codecs.supported[0]!;
    stats.codec = best.codec; stats.codecString = best.codecString;
    pipeline ??= makePipeline(r.codecs);
    const s = r.stream;
    lastInbound = clock.now();
    s.onFrame = (payload) => {
      lastInbound = clock.now();
      if (stats.stalled) setStalled(false);
      let m: hbb.Message;
      try { m = decodeMessage(payload); } catch (e) { return s.fail(e); }
      if (m.video_frame) pipeline?.push(m.video_frame);
      else if (m.test_delay) { try { s.send(encodeMessage({ test_delay: { time: m.test_delay.time } })); } catch { /* closing */ } }
      else if (m.misc?.close_reason) {
        // The screen's own 30 s receive timeout is a network stall, worth a reconnect; any other reason is an end.
        const reason = m.misc.close_reason;
        s.fail(new ViewerError('CONNECTION_CLOSED', `host closed the session: ${reason}`, /^timeout$/i.test(reason)));
      }
      else if (m.misc?.permission_info) {
        const pi = m.misc.permission_info, P = hbb.PermissionInfo.Permission;
        if (pi.permission === P.Keyboard) hostPerms.keyboard = Boolean(pi.enabled);
        else if (pi.permission === P.Clipboard) hostPerms.clipboard = Boolean(pi.enabled);
        else if (pi.permission === P.File) hostPerms.file = Boolean(pi.enabled);
        if (!hostPerms.keyboard && pi.permission === P.Keyboard) freeKeys();
        refreshCaps();
      }
      else if (m.peer_info?.displays?.length) {
        // Only the displays change: the version, commit, name and platform the login gave stay (a later message about the displays carries none of them).
        peerInfo = { ...peerInfo, displays: m.peer_info.displays, current_display: m.peer_info.current_display }; const dd = m.peer_info.displays[m.peer_info.current_display ?? 0];
        origin = { x: dd?.x ?? 0, y: dd?.y ?? 0 };
      }
      else if (m.clipboard || m.multi_clipboards) {
        if (!caps.clipboard || letGo) return;
        const text = incomingClipboardText(m);
        if (text !== null && text !== lastRemoteClip) { lastRemoteClip = text; bridge.write(text).catch(() => { /* the page lacks clipboard permission or focus */ }); }
      }
    };
    if (o.earlyRefresh !== false) s.send(encodeMessage({ misc: { refresh_video: true } }));
    connectedAt = performance.now();
    setState('connected');
    refreshCaps();
    o.onCapabilities?.(caps, describeSession({ state, stalled: false, caps }));
    s.onClose = (e) => { if (!userClosed && stream === s) void lost(e); };
  };

  let finished = false;
  let stopWatchdog: (() => void) | null = null;
  /**
   * Tells the host this viewer is closing the session itself (End, a limit, idle, a closed tab), so it can tell that from a dropped connection. A fixed short text
   * (the host cuts it at 80 characters), never anything typed, sent once, before the connection closes, and never when the connection dropped or failed.
   */
  let closeSent = false;
  const sayClosing = () => {
    if (closeSent || finished || state !== 'connected' || !stream) return;
    closeSent = true;
    try { stream.send(encodeMessage({ misc: { close_reason: VIEWER_CLOSE_REASON } })); } catch { /* the link is gone: nothing to tell */ }
  };
  const finish = (e: ViewerError | null) => {
    if (finished) return;
    finished = true; userClosed = true;
    stopWatchdog?.();
    pipeline?.close(); stream?.close(); ctl.abort();
    setState('closed', e ?? undefined);
    o.onCapabilities?.(caps, describeSession({ state, caps }));
    resolveClosed(e);
  };

  // Timer-driven health: the receive paths above only run when data arrives, so a link that goes quiet needs
  // its own clock. The screen sends a probe about every second; silence past stallAfter is shown, silence past
  // inboundTimeout drops the connection (retryable) so the reconnect path takes over.
  const watchdog = () => {
    if (state !== 'connected' || !stream) return;
    const idle = clock.now() - lastInbound;
    setStalled(idle >= stallAfter);
    if (idle >= inboundTimeout) { stream.fail(new ViewerError('CONNECTION_CLOSED', 'the screen stopped answering', true)); return; }
    pipeline?.tick();
  };

  // Consecutive failed (re)connects. Reset only once a connection has stayed up for stableMs, so a
  // host that accepts and drops at once cannot make the viewer flap forever.
  let failures = 0;
  let connectedAt = 0;
  const lost = async (e: ViewerError): Promise<void> => {
    pipeline?.close(); pipeline = null; stream = null;
    setStalled(false);
    freeKeys(); // the screen released them when the session ended; forget ours
    const rc = o.reconnect;
    // A ticket given as plain text is single use: a reconnect would only be refused. A function mints a fresh one.
    if (rc === false || !e.retryable || (credentialKind === 'ticket' && typeof cred === 'string')) return finish(e);
    const max = rc?.maxAttempts ?? 8, base = rc?.baseMs ?? 500, cap = rc?.maxMs ?? 10_000, stable = rc?.stableMs ?? 5000;
    if (performance.now() - connectedAt >= stable) failures = 0;
    setState('reconnecting', e);
    o.onCapabilities?.(caps, describeSession({ state, caps }));
    while (failures < max && !userClosed) {
      await sleep(Math.min(cap, base * 2 ** failures) * (0.5 + Math.random() / 2));
      failures++;
      if (userClosed) return;
      try { stats.reconnects++; await attempt(); return; }
      catch (err) { if (!(err instanceof ViewerError) || !err.retryable) return finish(err instanceof ViewerError ? err : new ViewerError('PROTOCOL', 'reconnect failed')); }
    }
    if (!userClosed) finish(new ViewerError('CONNECTION_CLOSED', 'gave up reconnecting'));
  };

  // A closed or reloaded tab is the viewer closing the session too. Keys are let go first so none stays down if the host closes at once.
  // One ordered path whichever listener was added first: whatever input is attached lets go of its buttons and keys, then the rest, then the reason goes.
  const leaving = new Set<() => void>();
  const onLeave = () => { if (state !== 'connected') return; for (const f of [...leaving]) { try { f(); } catch { /* keep going */ } } const s = live(); if (s) for (const m of freeKeys()) trySend(s, m); sayClosing(); };
  if (typeof window !== 'undefined') { window.addEventListener('pagehide', onLeave); window.addEventListener('beforeunload', onLeave); const w = window; closed.then(() => { w.removeEventListener('pagehide', onLeave); w.removeEventListener('beforeunload', onLeave); }); }

  setState('connecting');
  try { await attempt(); } catch (e) { const ve = e instanceof ViewerError ? e : new ViewerError('PROTOCOL', 'connect failed'); finish(ve); throw ve; }
  stopWatchdog = clock.every(watchdog, WATCHDOG_MS);
  if (finished) stopWatchdog();

  const live = () => (stream && state === 'connected' ? stream : null);
  const sendClip = (text: string): boolean => {
    const s = live();
    if (!s || !caps.clipboard || letGo) return false;
    lastRemoteClip = text; // the screen may echo it back
    return trySend(s, clipboardMessage(text));
  };
  return {
    get peerInfo() { return peerInfo; },
    get mode() { return effectiveMode(); },
    get capabilities() { return caps; },
    banner: () => describeSession({ state, stalled: stats.stalled, caps }),
    get stalled() { return stats.stalled; },
    get ticket() { return ticketInfo; },
    get files() { return caps.file ? o.files ?? null : null; },
    get state() { return state; },
    closed,
    stats: () => ({ ...stats, timestamps: { ...stats.timestamps } }),
    sendMouse(i) {
      const s = live();
      // View mode never sends input. The host is also asked to ignore it (disable_keyboard in the login option),
      // but both ends of that are the customer's browser: only a host-side ticket permission is a real boundary.
      if (!s || !caps.input || (i.type === 'move' && s.congested)) return false;
      return trySend(s, mouseMessage(i, origin));
    },
    sendKey(i) {
      const s = live();
      if (!s || !caps.input) return false;
      const m = keys.event(i);
      return m ? trySend(s, m) : false;
    },
    sendSpecialKey(k) {
      const s = live();
      if (!s || !caps.input) return false;
      return specialKeyMessage(k).every((m) => trySend(s, m));
    },
    sendShortcut(id) {
      const s = live();
      if (!s || !caps.input || letGo) return false;
      if (id === 'alt-tab-done' && heldByShortcut.size === 0) return true;
      if ((id === 'alt-tab-next' || id === 'alt-tab-prev') && !heldByShortcut.has('Alt')) return false; // only while the switcher is open
      if (id === 'ctrl-alt-del') return specialKeyMessage('ctrl-alt-del').every((m) => trySend(s, m));
      const { events, holds } = shortcutSteps(id);
      for (const e of events) {
        const m = keys.event(e);
        if (m && !trySend(s, m)) { for (const r of freeKeys()) trySend(s, r); return false; } // cut off halfway: let go of everything already pressed
      }
      if (id === 'alt-tab-done') heldByShortcut.clear(); else for (const h of holds) heldByShortcut.add(h);
      return true;
    },
    switcherHeld: () => [...heldByShortcut],
    releaseKeys() {
      const s = live(); const ms = freeKeys();
      if (s) for (const m of ms) trySend(s, m);
    },
    setLetGo(v) {
      if (v === letGo) return;
      letGo = v;
      const s = stream;
      // Every held key is released BEFORE the screen is told to ignore input, or its release would be dropped and the key stay down there.
      const releases = v ? freeKeys() : [];
      if (!s || state !== 'connected' || !caps.input) return;
      for (const m of releases) trySend(s, m);
      const O = hbb.OptionMessage.BoolOption;
      trySend(s, { misc: { option: { disable_keyboard: v ? O.Yes : O.No, ...(caps.clipboard ? { disable_clipboard: v ? O.Yes : O.No } : {}) } } });
    },
    sendClipboard: sendClip,
    async syncClipboard() {
      if (!caps.clipboard || letGo) return false;
      let t: string | null = null;
      try { t = await bridge.read(); } catch { return false; }
      if (letGo) return false; // control was handed back while the browser's clipboard question was open
      return t === null ? false : sendClip(t);
    },
    resize(width, height) {
      const s = live();
      if (!s || !caps.input || !(width > 0 && height > 0 && width <= 16384 && height <= 16384)) return false;
      return trySend(s, { misc: { change_display_resolution: { display: peerInfo.current_display ?? 0, resolution: { width: Math.round(width), height: Math.round(height) } } } });
    },
    remoteSize: () => ({ ...remote }),
    disconnect() { sayClosing(); finish(null); },
    onLeaving(f) { leaving.add(f); return () => { leaving.delete(f); }; },
  };
}
