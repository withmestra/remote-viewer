// SPDX-License-Identifier: AGPL-3.0-only
import { fragment, bootAt } from './boot.js'; // must stay the first import: it removes the fragment from the address
import { connect, attachCanvasInput, parseTicketInfo, type Session, type ViewerError } from '../../src/index.js';
import { parseFragment, type Link } from './link.js';
import { backUrl, parseConfig, pickRelay, type Config } from './config.js';
import { describe, initial, lengthText, type Ending, type Failure, type Model, type StepName } from './state.js';
import { draw, setBack, setHostVersion, type Actions } from './view.js';

const configP: Promise<Config | null> = fetch('config.json').then((r) => (r.ok ? r.json() : null)).then(parseConfig, () => null);
/** A laptop clock a couple of minutes out must not refuse a good link; the screen enforces the real expiry. */
const CLOCK_SKEW_MS = 120_000;
const m: Model = initial();
let cfg: Config | null = null;
let session: Session | null = null;
let detachInput: (() => void) | null = null;
let link: Link | null = null;
let connectedAt = 0; let lastActivity = Date.now(); let approvalAt = 0; let userEnded = false; let pendingEnding: Ending | null = null;
const words = () => ({ product: cfg?.product ?? 'Remote', operator: cfg?.operator ?? 'the service' });
const render = () => draw(describe(m, words()), m, cfg, actions);
const fail = (why: Failure, code?: string) => { m.phase = 'failed'; m.failure = why; m.at = new Date().toLocaleTimeString('en-AU', { hour: 'numeric', minute: '2-digit', second: '2-digit' }); if (code) m.code = code; render(); };
const finish = (e: Ending) => { if (m.phase === 'ended') return; detachInput?.(); detachInput = null; pendingEnding = e; m.ending = e; m.phase = 'ended'; m.summary = `${m.mode === 'control' && !m.viewOnly ? 'Control' : 'View'} · ${lengthText(m.elapsed)} · recorded in your history`; m.endConfirm = false; m.fullscreen = false; if (document.fullscreenElement) void document.exitFullscreen(); session?.disconnect(); render(); };

const actions: Actions = {
  end() { m.endConfirm = true; render(); },
  confirmEnd() { userEnded = true; finish('you'); },
  keepGoing() { m.endConfirm = false; render(); },
  cancel() { userEnded = true; abort.abort(); finish('you'); },
  mode(k) {
    if (!session?.capabilities.input) return;
    m.letGo = k === 'view';
    if (m.letGo) { detachInput?.(); detachInput = null; } else if (!detachInput) { detachInput = attachCanvasInput(canvas, session); m.hint = true; }
    render();
  },
  key(k) { session?.sendSpecialKey(k); },
  clipboard() { void session?.syncClipboard(); },
  fullscreen() { if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen?.(); },
  size() { m.actual = !m.actual; render(); },
  gotIt() { m.hint = false; render(); canvas.focus(); },
  stay() { lastActivity = Date.now(); m.idleLeft = undefined; render(); },
  licences(open) { m.licences = open; render(); if (!open) document.getElementById('open-lic')?.focus(); },
  back() { window.close(); setTimeout(() => { const c = document.querySelector('[data-act=back]'); if (c) c.textContent = 'You can close this tab'; }, 300); },
};
const canvas = document.getElementById('screen') as HTMLCanvasElement;
const abort = new AbortController();

// Esc pressed twice: the keyboard leaves the picture (a keyboard user is never trapped in it). The first Escape still reaches the screen.
let lastEsc = 0;
document.getElementById('pic')!.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const t = performance.now();
  if (t - lastEsc < 700) { e.stopPropagation(); e.preventDefault(); document.getElementById('end')?.focus(); lastEsc = 0; } else lastEsc = t;
}, true);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && m.licences) actions.licences(false); else if (e.key === 'Escape' && m.endConfirm) actions.keepGoing(); });
document.addEventListener('fullscreenchange', () => { m.fullscreen = document.fullscreenElement !== null; render(); if (m.fullscreen) (document.getElementById('leave'))?.focus(); });
for (const ev of ['pointerdown', 'pointermove', 'keydown', 'wheel'] as const) document.addEventListener(ev, () => { lastActivity = Date.now(); }, { capture: true, passive: true });

function mapFailure(e: ViewerError): Failure {
  switch (e.code) {
    case 'HOST_MISMATCH': case 'IDENTITY_INVALID': return 'identity';
    case 'NO_DECODER': return 'browser';
    case 'TICKET_REFUSED': case 'LOGIN_FAILED': return 'used';
    case 'TICKET_INVALID': return 'badlink';
    case 'NO_PERMISSION': return 'declined';
    case 'HOST_OFFLINE': case 'UNREACHABLE': return 'unreachable';
    case 'TIMEOUT': return m.approval !== undefined ? 'noanswer' : 'unreachable';
    default: return m.approval !== undefined ? 'noanswer' : 'generic';
  }
}

function tick() {
  if (m.phase === 'connecting' && approvalAt && link?.approval) {
    const left = link.approval - (Date.now() - approvalAt) / 1000;
    if (left > 0) { m.approval = left; render(); }
  }
  if (m.phase !== 'live' || !session) return;
  m.elapsed = (performance.now() - connectedAt) / 1000;
  if (link?.ends !== undefined) m.left = link.ends - Date.now() / 1000;
  if (link?.limit !== undefined) { m.limit = link.limit; if (m.left !== undefined) m.elapsed = Math.max(0, link.limit - m.left); }
  if (m.left !== undefined && m.left <= 0) { m.limitSeconds = link?.limit; finish('limit'); return; }
  if (link?.idle) {
    m.idleSeconds = link.idle;
    const left = link.idle - (Date.now() - lastActivity) / 1000;
    if (left <= 0) { m.idleSeconds = link.idle; finish('idle'); return; }
    m.idleLeft = left <= 60 ? left : undefined;
  }
  m.stalled = session.stalled;
  render();
}

async function start() {
  const hasVideo = typeof (globalThis as { VideoDecoder?: unknown }).VideoDecoder === 'function' && typeof (globalThis as { EncodedVideoChunk?: unknown }).EncodedVideoChunk === 'function' && typeof WebSocket === 'function';
  const navType = (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type;
  const parsed = parseFragment(fragment);
  cfg = await configP;
  if (!parsed.ok) {
    if (parsed.why === 'empty') return fail(navType === 'reload' || navType === 'back_forward' ? 'used' : 'nolink');
    return fail('badlink');
  }
  link = parsed.link; m.name = link.name; m.org = link.org; m.mode = link.mode; m.approval = undefined;
  if (!cfg) return fail('config');
  setBack(backUrl(cfg, link.back));
  if (!hasVideo) return fail('browser');
  const relay = pickRelay(cfg, link.relay);
  if (!relay) return fail('relay');
  let info; try { info = parseTicketInfo(link.ticket); } catch { return fail('badlink'); }
  if (info.expires * 1000 + CLOCK_SKEW_MS < Date.now()) return fail('expired');
  m.steps.link = performance.now() - bootAt;
  render();
  const mark = (name: StepName, t: number | undefined, origin: number | undefined) => { if (t !== undefined && origin !== undefined && m.steps[name] === undefined) m.steps[name] = t - origin; };
  const timer = window.setInterval(tick, 1000);
  try {
    session = await connect({
      idUrl: relay.idUrl, relayUrl: relay.relayUrl, serverKey: relay.serverKey, hostId: link.host, hostKey: link.hostKey, ticket: link.ticket, mode: link.mode, canvas,
      handshakeTimeoutMs: link.approval ? Math.ceil((link.approval + 10) / 2) * 1000 : undefined, reconnect: false, signal: abort.signal,
      onStats: (s) => {
        const t = s.timestamps;
        mark('found', t.t_signed_key, t.t_connect_start); mark('secure', t.t_relay_paired, t.t_connect_start);
        if (t.t_relay_paired !== undefined && link?.approval && !approvalAt && t.t_login === undefined) { approvalAt = Date.now(); m.approval = link.approval; m.approvalTotal = link.approval; }
        if (t.t_login !== undefined) { approvalAt = 0; m.approval = undefined; }
        if (t.t_first_frame !== undefined && m.phase === 'connecting') {
          mark('picture', t.t_first_frame, t.t_connect_start);
          m.phase = 'live'; connectedAt = performance.now(); m.elapsed = 0; m.hint = m.mode === 'control';
          performance.mark('first-frame');
        }
        if (s.width && s.height) (document.getElementById('pic') as HTMLElement).style.setProperty('--ar', String(s.width / s.height));
        m.stalled = s.stalled; render();
      },
      onCapabilities: (caps) => { m.viewOnly = link!.mode === 'control' && !caps.input; m.clipboard = caps.clipboard; render(); },
    });
  } catch (err) {
    window.clearInterval(timer);
    if (userEnded) return;
    const e = err as ViewerError; const f = mapFailure(e);
    return fail(f);
  }
  m.viewOnly = link.mode === 'control' && !session.capabilities.input;
  m.mode = session.capabilities.input ? 'control' : 'view'; m.clipboard = session.capabilities.clipboard;
  setHostVersion(typeof session.peerInfo.version === 'string' ? session.peerInfo.version : '');
  render();
  if (session.capabilities.input) detachInput = attachCanvasInput(canvas, session);
  void session.closed.then((err) => {
    window.clearInterval(timer);
    if (m.phase === 'ended' || m.phase === 'failed') return;
    if (err === null) return finish(pendingEnding ?? 'you');
    if (/^host closed/.test(err.message)) return finish('screen');
    detachInput?.(); detachInput = null;
    fail('lost');
  });
  if (m.phase === 'live') render();
}
render();
void start();
