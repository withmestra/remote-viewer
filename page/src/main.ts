// SPDX-License-Identifier: AGPL-3.0-only
import { fragment, bootAt } from './boot.js'; // must stay the first import: it removes the fragment from the address
import { connect, attachCanvasInput, parseTicketInfo, type Session, type ViewerError } from '../../src/index.js';
import { verifyLink } from './signed.js';
import { cleanText, consumeFragment, parseFragment, type Link } from './link.js';
import { backUrl, hostCommitFrom, parseConfig, pickRelay, type Config } from './config.js';
import { describe, initial, lengthText, type Ending, type Failure, type Model, type StepName } from './state.js';
import { draw, setBack, setHost, type Actions } from './view.js';

const configP: Promise<Config | null> = fetch(new URL('config.json', import.meta.url)).then((r) => (r.ok ? r.json() : null)).then(parseConfig, () => null);
/** A laptop clock a couple of minutes out must not refuse a good link; the screen enforces the real expiry. */
const CLOCK_SKEW_MS = 120_000;
/** No picture this long after the login and the session is ended with a clear message. */
const FIRST_PICTURE_MS = 15_000;
/** The screen's own receive timeout is 30 s; a short drop in the network should not cost a new session. */
const SILENCE_MS = 30_000;
/** Replaced whole for every link: nothing of an earlier session can carry over. */
let m: Model = initial();
let cfg: Config | null = null;
let session: Session | null = null;
let detachInput: (() => void) | null = null;
let link: Link | null = null;
let connectedAt = 0; let lastActivity = Date.now(); let approvalAt = 0; let userEnded = false; let pendingEnding: Ending | null = null;
/** performance.now() at the login; the end time and the first-picture wait run from here, not from the first picture. */
let loginAt = 0;
let timer = 0;
/** Counts starts: a start that was replaced (a new link opened in this tab) ends quietly. */
let generation = 0;
const words = () => ({ product: cfg?.product ?? 'Remote', operator: cfg?.operator ?? 'the service' });
const render = () => draw(describe(m, words()), m, cfg, actions);
/** Whatever ends or fails a session: the switcher bar goes, Keyboard Lock is let go and full screen is left (the card must be seen, and the browser's keys are the person's again). */
const letGoOfBrowser = () => { m.switching = false; kbd()?.unlock?.(); if (document.fullscreenElement) void document.exitFullscreen().catch(() => {}); };
const fail = (why: Failure, code?: string) => { letGoOfBrowser(); m.phase = 'failed'; m.failure = why; m.at = new Date().toLocaleTimeString('en-AU', { hour: 'numeric', minute: '2-digit', second: '2-digit' }); if (code) m.code = code; render(); };
const finish = (e: Ending) => { if (m.phase === 'ended') return; detachInput?.(); detachInput = null; letGoOfBrowser(); pendingEnding = e; m.ending = e; m.phase = 'ended'; m.summary = `${m.mode === 'control' && !m.viewOnly ? 'Control' : 'View'} · ${lengthText(m.elapsed)} · recorded in your history`; m.endConfirm = false; m.fullscreen = false; if (document.fullscreenElement) void document.exitFullscreen(); session?.disconnect(); render(); };

const actions: Actions = {
  end() { m.endConfirm = true; render(); },
  confirmEnd() { userEnded = true; finish('you'); },
  keepGoing() { m.endConfirm = false; render(); refocus(); },
  cancel() { userEnded = true; abort.abort(); finish('you'); },
  mode(k) {
    if (!session?.capabilities.input) return;
    m.letGo = k === 'view';
    // Input is detached first (held keys and buttons are released while the screen still listens), then the screen is told to ignore input.
    if (m.letGo) { detachInput?.(); detachInput = null; m.switching = false; kbd()?.unlock?.(); session.setLetGo(true); } else { session.setLetGo(false); if (!detachInput) { detachInput = attachCanvasInput(canvas, session, inputOpts); m.hint = true; } }
    render(); if (!m.letGo) refocus();
  },
  shortcut(id) {
    const ok = session?.sendShortcut(id) ?? false;
    // Switch window leaves Alt held on the screen: the switcher bar shows until it is let go (Choose, Enter, Esc, a click, or the session ending).
    m.switching = ok && (session?.switcherHeld().includes('Alt') ?? false);
    render(); refocus();
  },
  commandAsWindows(on) { m.cmdWin = on; render(); refocus(); },
  clipboard() { void session?.syncClipboard(); refocus(); },
  fullscreen() { if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen?.(); refocus(); },
  size() { m.actual = !m.actual; render(); refocus(); },
  gotIt() { m.hint = false; render(); canvas.focus({ preventScroll: true }); },
  stay() { lastActivity = Date.now(); m.idleLeft = undefined; render(); refocus(); },
  licences(open) { m.licences = open; render(); if (!open) { if (detachInput) refocus(); else document.getElementById('open-lic')?.focus(); } },
  // The More menu closed (Escape or a click away): focus was handed back to its button or nowhere, so the picture takes it, unless the person moved on to another control.
  menuClosed() { const a = document.activeElement; if (!a || a === document.body || ['more', 'shortcuts', 'shortcuts-fs'].includes((a as HTMLElement).dataset?.act ?? '')) refocus(); },
  back() { window.close(); setTimeout(() => { const c = document.querySelector('[data-act=back]'); if (c) c.textContent = 'You can close this tab'; }, 300); },
};
const canvas = document.getElementById('screen') as HTMLCanvasElement;
const inputOpts = { commandAsWindows: () => !!m.cmdWin, onSwitcherClosed: () => { m.switching = false; render(); } };
/** After a toolbar button the keyboard goes back to the picture, so the next key reaches the screen. */
const refocus = () => { if (detachInput) canvas.focus({ preventScroll: true }); };
let abort = new AbortController();

// Esc pressed twice: the keyboard leaves the picture (a keyboard user is never trapped in it). The first Escape still reaches the screen.
let lastEsc = 0;
document.getElementById('pic')!.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const t = performance.now();
  if (t - lastEsc < 700) { e.stopPropagation(); e.preventDefault(); document.getElementById('end')?.focus(); lastEsc = 0; } else lastEsc = t;
}, true);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && m.licences) actions.licences(false); else if (e.key === 'Escape' && m.endConfirm) actions.keepGoing(); });
// Typed Windows, Alt+Tab, Esc and the rest go to the screen while the page is full screen and in control, where the browser has Keyboard Lock (Chrome and Edge).
// Anything else (Safari, Firefox) keeps them: the Shortcuts menu sends them instead. Let go when full screen ends, input is handed back or the session ends.
type KeyboardLock = { lock?: (codes?: string[]) => Promise<void>; unlock?: () => void };
const kbd = () => (navigator as Navigator & { keyboard?: KeyboardLock }).keyboard;
const syncKeyLock = () => { if (document.fullscreenElement && detachInput) void kbd()?.lock?.()?.catch(() => {}); else kbd()?.unlock?.(); };
document.addEventListener('fullscreenchange', () => { syncKeyLock(); m.fullscreen = document.fullscreenElement !== null; render(); if (detachInput) refocus(); else if (m.fullscreen) (document.getElementById('leave'))?.focus(); });
// Idle is the page's to apply in View (the screen cannot tell whether anyone is watching) and in Control: only this tab's own mouse, key, touch and wheel count; traffic from the screen never does.
// A hidden tab gets no such events, so it counts as idle; coming back runs the check at once, because a hidden tab's timers are slowed.
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') tick(); });
for (const ev of ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart'] as const) document.addEventListener(ev, () => { lastActivity = Date.now(); }, { capture: true, passive: true });

function mapFailure(e: ViewerError): Failure {
  switch (e.code) {
    case 'HOST_MISMATCH': case 'IDENTITY_INVALID': return 'identity';
    case 'NO_DECODER': return 'browser';
    case 'TICKET_REFUSED': case 'LOGIN_FAILED': case 'REFUSED': return 'refused';
    case 'TICKET_INVALID': return 'badlink';
    case 'NO_PERMISSION': return 'declined';
    case 'RATE_LIMITED': return 'busy';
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
  // The limits run from the login, not from the first picture: a screen that accepts and never draws is ended too.
  if (!session || !loginAt || (m.phase !== 'live' && m.phase !== 'connecting')) return;
  if (m.phase === 'connecting' && performance.now() - loginAt > FIRST_PICTURE_MS) { detachInput?.(); detachInput = null; session.disconnect(); fail('nopicture'); return; }
  if (m.phase === 'live') m.elapsed = (performance.now() - connectedAt) / 1000;
  if (link?.ends !== undefined) m.left = link.ends - Date.now() / 1000;
  if (link?.limit !== undefined) { m.limit = link.limit; if (m.left !== undefined && m.phase === 'live') m.elapsed = Math.max(0, link.limit - m.left); }
  if (m.left !== undefined && m.left <= 0) { m.limitSeconds = link?.limit; finish('limit'); return; }
  if (link?.idle) {
    m.idleSeconds = link.idle;
    const left = link.idle - (Date.now() - lastActivity) / 1000;
    if (left <= 0) { finish('idle'); return; }
    m.idleLeft = left <= 60 ? left : undefined;
  }
  if (m.phase !== 'live') return;
  m.stalled = session.stalled;
  render();
}

async function start(text: string, first: boolean) {
  const gen = ++generation; const mine = () => gen === generation;
  const hasVideo = typeof (globalThis as { VideoDecoder?: unknown }).VideoDecoder === 'function' && typeof (globalThis as { EncodedVideoChunk?: unknown }).EncodedVideoChunk === 'function' && typeof WebSocket === 'function';
  const navType = first ? (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type : undefined;
  const parsed = parseFragment(text);
  cfg = await configP;
  if (!mine()) return;
  if (!parsed.ok) {
    if (parsed.why === 'empty') return fail(navType === 'reload' || navType === 'back_forward' ? 'used' : 'nolink');
    return fail('badlink');
  }
  if (!cfg) return fail('config');
  // Before anything else is read or any socket opened: a signed link is verified against the page's own keys and replaced by what was signed;
  // an unsigned link is refused unless the page's config explicitly allows test links.
  if ('signed' in parsed) {
    const v = verifyLink(parsed.signed, cfg.linkKeys ?? [], location.origin);
    if (!v.ok) return fail('untrusted');
    link = v.link; m.verified = true;
  } else {
    if (cfg.allowUnsigned !== true) return fail('unsigned');
    link = parsed.link; m.testLink = true;
  }
  m.name = link.name; m.org = link.org; m.mode = link.mode; m.approval = undefined;
  setBack(backUrl(cfg, link.back));
  if (!hasVideo) return fail('browser');
  const relay = pickRelay(cfg, link.relay);
  if (!relay) return fail('relay');
  let info; try { info = parseTicketInfo(link.ticket); } catch { return fail('badlink'); }
  if (info.expires * 1000 + CLOCK_SKEW_MS < Date.now()) return fail('expired');
  m.steps.link = performance.now() - bootAt;
  render();
  const mark = (name: StepName, t: number | undefined, origin: number | undefined) => { if (t !== undefined && origin !== undefined && m.steps[name] === undefined) m.steps[name] = t - origin; };
  window.clearInterval(timer); timer = window.setInterval(tick, 1000);
  const mySignal = abort.signal;
  let s: Session;
  try {
    s = await connect({
      idUrl: relay.idUrl, relayUrl: relay.relayUrl, serverKey: relay.serverKey, hostId: link.host, hostKey: link.hostKey, ticket: link.ticket, mode: link.mode, canvas,
      handshakeTimeoutMs: link.approval ? Math.ceil((link.approval + 10) / 2) * 1000 : undefined, reconnect: false, signal: mySignal, inboundTimeoutMs: SILENCE_MS,
      onStats: (st) => {
        if (!mine()) return;
        const t = st.timestamps;
        mark('found', t.t_signed_key, t.t_connect_start); mark('secure', t.t_relay_paired, t.t_connect_start);
        if (t.t_relay_paired !== undefined && link?.approval && !approvalAt && t.t_login === undefined) { approvalAt = Date.now(); m.approval = link.approval; m.approvalTotal = link.approval; }
        if (t.t_login !== undefined) { approvalAt = 0; m.approval = undefined; loginAt ||= performance.now(); }
        if (t.t_first_frame !== undefined && m.phase === 'connecting') {
          mark('picture', t.t_first_frame, t.t_connect_start);
          m.phase = 'live'; connectedAt = performance.now(); m.elapsed = 0; m.hint = m.mode === 'control';
          performance.mark('first-frame');
        }
        if (st.width && st.height) (document.getElementById('pic') as HTMLElement).style.setProperty('--ar', String(st.width / st.height));
        m.stalled = st.stalled; render();
      },
      onCapabilities: (caps) => { if (!mine()) return; m.viewOnly = link!.mode === 'control' && !caps.input; m.clipboard = caps.clipboard; render(); },
    });
  } catch (err) {
    if (!mine()) return;
    window.clearInterval(timer);
    if (userEnded || mySignal.aborted) return;
    return fail(mapFailure(err as ViewerError));
  }
  // Cancel (or a newer link) came while the login was in flight: the session that just opened is closed at once.
  if (!mine() || userEnded || mySignal.aborted) { s.disconnect(); return; }
  session = s;
  m.viewOnly = link.mode === 'control' && !session.capabilities.input;
  m.mode = session.capabilities.input ? 'control' : 'view'; m.clipboard = session.capabilities.clipboard;
  const pi = session.peerInfo;
  setHost(typeof pi.version === 'string' ? cleanText(pi.version, 40) : '', hostCommitFrom(pi.platform_additions as string));
  m.screenName = typeof pi.hostname === 'string' && pi.hostname ? cleanText(pi.hostname, 40) : undefined;
  render();
  if (session.capabilities.input) detachInput = attachCanvasInput(canvas, session, inputOpts);
  void session.closed.then((err) => {
    if (!mine()) return;
    window.clearInterval(timer);
    if (m.phase === 'ended' || m.phase === 'failed') return;
    if (err === null) return finish(pendingEnding ?? 'you');
    const why = /^host closed the session: (.*)$/.exec(err.message);
    if (why) { m.reason = cleanText(why[1]!, 40) || undefined; return finish(/^timeout$/i.test(m.reason ?? '') ? 'timeout' : 'screen'); }
    detachInput?.(); detachInput = null;
    fail('lost');
  });
  if (m.phase === 'live') render();
}

/** A new link opened in a tab that is already open: the old session ends, the page starts afresh with the new link. */
function restart(text: string) {
  userEnded = true; abort.abort(); abort = new AbortController();
  detachInput?.(); detachInput = null;
  session?.disconnect(); session = null;
  window.clearInterval(timer);
  m = initial();
  link = null; loginAt = 0; approvalAt = 0; userEnded = false; pendingEnding = null; connectedAt = 0; lastActivity = Date.now();
  setBack(null); setHost('', { kind: 'none' });
  if (document.fullscreenElement) void document.exitFullscreen();
  render();
  void start(text, false);
}
window.addEventListener('hashchange', () => {
  if (location.hash.length <= 1) return;
  restart(consumeFragment(location, history)); // taken and removed from the address in the same turn
});
render();
void start(fragment, true);
