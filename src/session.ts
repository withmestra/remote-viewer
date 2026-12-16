// SPDX-License-Identifier: AGPL-3.0-only
import { hbb } from './proto.js';
import { ViewerError } from './errors.js';
import { detectCodecs, webCodecsProbe, type CodecName, type CodecSupport, type ProbeFn } from './codecs.js';
import { handshake, type Mode } from './handshake.js';
import { decodeMessage, encodeMessage } from './framing.js';
import { VideoPipeline, type DecoderDeps, type FrameStat } from './decoder.js';
import { keyMessage, mouseMessage, type KeyInput, type MouseInput } from './input.js';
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
  width?: number; height?: number;
  /** Set on a per-frame call: the decode time of that frame (arrival to decoder output, ms). */
  frame?: FrameStat;
}

export type Credential = string | (() => string | Promise<string>);
export interface ConnectOptions {
  idUrl: string; relayUrl: string; hostId: string;
  /** hbbs public key (base64, 32 bytes): the host's signed key is verified against it. */
  serverKey: string;
  /** Opaque string put through the login hash: a password today, a signed ticket later. A function is called again on every reconnect (tickets are single use). */
  ticket?: Credential; password?: Credential;
  mode: Mode;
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
  readonly mode: Mode;
  readonly state: ViewerState;
  /** Resolves when the session ends for good: null after disconnect(), else the error. */
  readonly closed: Promise<ViewerError | null>;
  stats(): ViewerStats;
  sendMouse(i: MouseInput): boolean;
  sendKey(i: KeyInput): boolean;
  /**
   * Ask the host to switch the remote display's PHYSICAL resolution (control mode only; hosts may refuse).
   * This is not a window resize: do not wire it to element resizing.
   */
  resize(width: number, height: number): boolean;
  /** Remote display size in pixels, as last decoded (or announced in peer_info). */
  remoteSize(): { width: number; height: number };
  /** Ask the host for a fresh key frame (what the host does on refresh_video). Returns false when not connected. */
  requestKeyframe(): boolean;
  disconnect(): void;
}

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
  const stats: ViewerStats = { timestamps: {}, timeOrigin: performance.timeOrigin, frames: 0, bytes: 0, droppedFrames: 0, reconnects: 0 };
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
  const sleep = o.sleep ?? defaultSleep;

  // Codec probe runs once, in parallel with the sockets.
  const codecs: Promise<CodecSupport> = detectCodecs(o.probe ?? webCodecsProbe, o.codecs);
  codecs.catch(() => {});
  const deps = o.decoderDeps ?? browserDecoderDeps(o.canvas);
  const fps = o.fps ?? 30;

  const attempt = async (): Promise<void> => {
    stats.timestamps = { t_connect_start: performance.now() };
    const credential = await resolveCredential(cred);
    const mark = (name: 'ws_open' | 'signed_key' | 'relay_paired' | 'login') => { stats.timestamps[`t_${name}`] = performance.now(); emit(); };
    const hp = handshake({ idUrl: o.idUrl, relayUrl: o.relayUrl, hostId: o.hostId, serverKey: o.serverKey, credential, mode: o.mode, codecs, fps, quality: o.quality, signal: ctl.signal, WebSocketImpl: o.WebSocketImpl, mark });
    const makePipeline = (cs: CodecSupport): VideoPipeline => new VideoPipeline(deps, cs, {
      requestRefresh: () => { try { stream?.send(encodeMessage({ misc: { refresh_video: true } })); } catch { /* closing */ } },
      onFrame: (f) => {
        stats.frames++; stats.bytes += f.bytes; stats.droppedFrames = f.dropped; stats.codec = f.codec; stats.width = f.width; stats.height = f.height;
        remote = { width: f.width, height: f.height };
        stats.timestamps.t_first_frame ??= performance.now();
        emit(f);
      },
      onFatal: (e) => finish(e),
    });
    if (o.warmDecoder !== false) { const cs = await codecs.catch(() => null); if (cs) { pipeline = makePipeline(cs); pipeline.prewarm(); } }
    const r = await hp;
    stream = r.stream; peerInfo = r.peerInfo;
    const d = peerInfo.displays?.[peerInfo.current_display ?? 0];
    origin = { x: d?.x ?? 0, y: d?.y ?? 0 };
    remote = { width: d?.width ?? 0, height: d?.height ?? 0 };
    const best = r.codecs.supported[0]!;
    stats.codec = best.codec; stats.codecString = best.codecString;
    pipeline ??= makePipeline(r.codecs);
    const s = r.stream;
    s.onFrame = (payload) => {
      let m: hbb.Message;
      try { m = decodeMessage(payload); } catch (e) { return s.fail(e); }
      if (m.video_frame) pipeline?.push(m.video_frame);
      else if (m.test_delay) { try { s.send(encodeMessage({ test_delay: { time: m.test_delay.time } })); } catch { /* closing */ } }
      else if (m.misc?.close_reason) s.fail(new ViewerError('CONNECTION_CLOSED', `host closed the session: ${m.misc.close_reason}`, false));
      else if (m.peer_info?.displays?.length) {
        peerInfo = m.peer_info; const dd = m.peer_info.displays[m.peer_info.current_display ?? 0];
        origin = { x: dd?.x ?? 0, y: dd?.y ?? 0 };
      }
    };
    if (o.earlyRefresh !== false) s.send(encodeMessage({ misc: { refresh_video: true } }));
    connectedAt = performance.now();
    setState('connected');
    s.onClose = (e) => { if (!userClosed && stream === s) void lost(e); };
  };

  let finished = false;
  const finish = (e: ViewerError | null) => {
    if (finished) return;
    finished = true; userClosed = true;
    pipeline?.close(); stream?.close(); ctl.abort();
    setState('closed', e ?? undefined);
    resolveClosed(e);
  };

  // Consecutive failed (re)connects. Reset only once a connection has stayed up for stableMs, so a
  // host that accepts and drops at once cannot make the viewer flap forever.
  let failures = 0;
  let connectedAt = 0;
  const lost = async (e: ViewerError): Promise<void> => {
    pipeline?.close(); pipeline = null; stream = null;
    const rc = o.reconnect;
    if (rc === false || !e.retryable) return finish(e);
    const max = rc?.maxAttempts ?? 8, base = rc?.baseMs ?? 500, cap = rc?.maxMs ?? 10_000, stable = rc?.stableMs ?? 5000;
    if (performance.now() - connectedAt >= stable) failures = 0;
    setState('reconnecting', e);
    while (failures < max && !userClosed) {
      await sleep(Math.min(cap, base * 2 ** failures) * (0.5 + Math.random() / 2));
      failures++;
      if (userClosed) return;
      try { stats.reconnects++; await attempt(); return; }
      catch (err) { if (!(err instanceof ViewerError) || !err.retryable) return finish(err instanceof ViewerError ? err : new ViewerError('PROTOCOL', 'reconnect failed')); }
    }
    if (!userClosed) finish(new ViewerError('CONNECTION_CLOSED', 'gave up reconnecting'));
  };

  setState('connecting');
  try { await attempt(); } catch (e) { const ve = e instanceof ViewerError ? e : new ViewerError('PROTOCOL', 'connect failed'); finish(ve); throw ve; }

  const live = () => (stream && state === 'connected' ? stream : null);
  return {
    get peerInfo() { return peerInfo; },
    mode: o.mode,
    get state() { return state; },
    closed,
    stats: () => ({ ...stats, timestamps: { ...stats.timestamps } }),
    sendMouse(i) {
      const s = live();
      // View mode never sends input. The host is also asked to ignore it (disable_keyboard in the login option),
      // but both ends of that are the customer's browser: only a host-side ticket permission is a real boundary.
      if (!s || o.mode !== 'control' || (i.type === 'move' && s.congested)) return false;
      return trySend(s, mouseMessage(i, origin));
    },
    sendKey(i) {
      const s = live(); const m = keyMessage(i);
      if (!s || o.mode !== 'control' || !m) return false;
      return trySend(s, m);
    },
    resize(width, height) {
      const s = live();
      if (!s || o.mode !== 'control' || !(width > 0 && height > 0 && width <= 16384 && height <= 16384)) return false;
      return trySend(s, { misc: { change_display_resolution: { display: peerInfo.current_display ?? 0, resolution: { width: Math.round(width), height: Math.round(height) } } } });
    },
    remoteSize: () => ({ ...remote }),
    requestKeyframe() { const s = live(); return s ? trySend(s, { misc: { refresh_video: true } }) : false; },
    disconnect() { finish(null); },
  };
}
