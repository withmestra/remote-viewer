// SPDX-License-Identifier: AGPL-3.0-only
// What the page shows, as a pure function of what is known. No DOM here: tests read it, view.ts draws it.
export type Ending = 'you' | 'screen' | 'timeout' | 'idle' | 'limit';
export type Failure = 'declined' | 'noanswer' | 'unreachable' | 'identity' | 'used' | 'untrusted' | 'unsigned' | 'busy' | 'refused' | 'nopicture' | 'expired' | 'nolink' | 'badlink' | 'relay' | 'browser' | 'lost' | 'config' | 'generic';
export type StepName = 'link' | 'found' | 'secure' | 'picture';

export interface Model {
  phase: 'connecting' | 'live' | 'ended' | 'failed';
  /** Milliseconds since the connection started at which each step finished. */
  steps: Partial<Record<StepName, number>>;
  /** Seconds left for someone at the screen to press Allow; present while the page waits for them. */
  approval?: number;
  /** The wait the screen was given, for the bar that runs down. */
  approvalTotal?: number;
  /** The link's details were signed by the service and verified by this page: names are shown as verified. */
  verified?: boolean;
  /** An unsigned link opened because the page's config allows test links: a notice says so. */
  testLink?: boolean;
  /** From the link: verified only when `verified` is set. */
  name?: string; org?: string;
  /** What the screen itself reports about itself (host name), once connected; capped and cleaned. */
  screenName?: string;
  /** The reason the screen gave when it closed the session. */
  reason?: string;
  /** The session's mode: 'control' only when control was granted. */
  mode: 'view' | 'control';
  /** Control was asked for but not granted (a viewing-only session). */
  viewOnly: boolean;
  /** The person let go of control with the switch. */
  letGo: boolean;
  clipboard: boolean;
  stalled: boolean;
  /** Not produced by the page today: a ticket is single use, so a dropped session cannot be re-made. Drawn if a ticket renewal is ever added. */
  reconnecting?: { attempt: number; of: number; left: number };
  elapsed: number; limit?: number; left?: number;
  /** Seconds until this page ends the session for lack of input; present only inside the warning window. */
  idleLeft?: number;
  hint: boolean; endConfirm: boolean; licences: boolean; fullscreen: boolean; actual: boolean;
  ending?: Ending; failure?: Failure;
  /** The word the screen gave for refusing the session (`used`, `nouser`, ...), when it gave one. */
  refusal?: string;
  /** Support code and clock time for errors. */
  code?: string; at?: string; summary?: string;
  idleSeconds?: number; limitSeconds?: number;
}
export const initial = (): Model => ({ phase: 'connecting', steps: {}, mode: 'view', viewOnly: false, letGo: false, clipboard: false, stalled: false, elapsed: 0, hint: false, endConfirm: false, licences: false, fullscreen: false, actual: false });

export interface Words { product: string; operator: string }
export interface Card { kind: 'progress' | 'approval' | 'reconnecting' | 'end-confirm' | 'licences' | 'ended' | 'error'; id: string; title: string; text?: string; steps?: { name: StepName; label: string; state: 'done' | 'now' | 'todo'; ms?: number }[]; progress?: number; code?: string; summary?: string; actions: ('cancel-session' | 'end' | 'keep' | 'close' | 'back' | 'support')[]; role: 'status' | 'alert' | 'dialog' }
export interface Toast { id: string; text: string; strong: string; tone: 'info' | 'warn'; role: 'status' | 'alert'; action?: 'got-it' | 'stay' }
export interface View {
  state: string;
  /** Top bar: the session controls, only the cancel button while connecting, nothing when there is no session. */
  bar: 'session' | 'connecting' | 'name' | 'none';
  mode: 'switch' | 'viewing' | 'none';
  modePressed: 'view' | 'control';
  /** Special keys and clipboard are offered only while input is live. */
  keys: boolean; clipboard: boolean;
  quality: 'good' | 'slow' | 'none';
  timer: string;
  picture: 'none' | 'live' | 'dim';
  controlFrame: boolean;
  card: Card | null; toast: Toast | null;
  fullscreenPill: boolean;
  /** A control-mode session is capturing keys: the page tells keyboard users how to leave the picture. */
  capturing: boolean;
}

export const mmss = (s: number) => { const t = Math.max(0, Math.floor(s)); return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };
const m1 = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
export const lengthText = (s: number) => (s >= 60 ? `${Math.floor(s / 60)} min ${String(Math.floor(s % 60)).padStart(2, '0')} s` : `${Math.floor(s)} s`);
const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? '' : 's'}`;
/** "10 minutes", "1 minute", "45 seconds". */
export const spanText = (s?: number) => (s === undefined ? 'a while' : s >= 60 ? plural(Math.round(s / 60), 'minute') : plural(Math.round(s), 'second'));

/** How long nothing has happened, in whole minutes once it is a minute or more. */
const quiet = (m: Model) => { const s = m.idleSeconds === undefined || m.idleLeft === undefined ? undefined : m.idleSeconds - m.idleLeft; return s === undefined ? 'a while' : s >= 60 ? spanText(Math.floor(s / 60) * 60) : spanText(Math.floor(s)); };
/** Why a screen refused a session, by the word its host sends (the host's docs/refusal-reasons.md). Known words give plain words and no code. */
const REFUSALS: Record<string, { title: string; text: string }> = {
  used: { title: 'This link has already been used', text: "Each link opens one session, once. Start a new session from the screen's page." },
  expired: { title: 'This link has expired', text: "Links only work for a few minutes after they are made. Start a new session from the screen's page." },
  clock: { title: "The screen's clock is behind", text: "By the screen's own clock this link isn't valid yet. Wait a minute and start a new session from the screen's page. If it happens again, tell support: the PC's date or time may be wrong." },
  screen: { title: 'This link is for a different screen', text: "Start a new session from the page of the screen you want to open." },
  invalid: { title: "The screen doesn't accept this link", text: "It isn't a link this screen trusts, or it was changed on the way. Start a new session from the screen's page." },
  hold: { title: 'This screen is on hold', text: 'Remote sessions are switched off for it right now, so nothing was shown to you. Ask whoever looks after the screen, or try again later.' },
  busy: { title: 'The screen has too many links waiting', text: "Many sessions were started and not opened. Wait a few minutes, then start a new one from the screen's page." },
  nouser: { title: "Nobody is signed in at the screen's PC", text: "A session needs someone signed in to Windows there, and the PC is at its sign-in screen. Sign in at the PC, or restart it so it signs in by itself, then start a new session from the screen's page." },
  noplayer: { title: "The screen's Mestra Player isn't answering", text: "The PC is on, but the Player on it isn't running or hasn't answered. Wait a minute and try again. If it keeps happening, restart the Player or the PC." },
  nonotice: { title: "The screen couldn't show its notice", text: "A screen must show that a session is open, and this one couldn't, so it refused. Check someone is signed in at the PC and the display is on, then start a new session from the screen's page." },
  ended: { title: 'The session ended as it started', text: "Something at the screen ended it before you saw a picture. Start a new session from the screen's page." },
};
/** A screen that did not say why (an older host) or said a word this page doesn't know: the causes it could be, the likeliest first. */
function refusedText(reason?: string) {
  const known = reason ? REFUSALS[reason] : undefined;
  if (known) return known;
  return {
    title: 'The screen refused the session',
    text: "The screen didn't say why. The usual causes: nobody is signed in at its PC; the link was already used or has expired; the link is for another screen; the screen is on hold; or the screen is running older software that gives no reason. Check the PC first, then start a new session from the screen's page.",
    code: reason ? `R-203 · ${reason}` : 'R-203',
  };
}
const ERR: Record<Failure, (m: Model, w: Words) => { title: string; text: string; back?: boolean; support?: boolean; code?: string }> = {
  declined: () => ({ title: 'The screen did not allow it', text: 'The screen refused permission, so nothing was shown to you. If someone was meant to approve it, ask them to try again.' }),
  noanswer: (m) => ({ title: 'Nobody answered at the screen', text: `The screen asked for ${spanText(m.approvalTotal ?? 60)} and nobody pressed Allow. Ask someone on site to stand by, then try again.` }),
  unreachable: () => ({ title: "The screen didn't answer", text: 'It was online a moment ago, so it may have just dropped off the network. Check its Health, then try again.', code: 'R-104' }),
  busy: () => ({ title: 'Please wait a minute', text: "There have been too many attempts to connect in the last minute, perhaps by someone else. Wait a minute, then start a new session from the screen's page.", code: 'R-105' }),
  identity: () => ({ title: 'Stopped: this might not be your screen', text: "The screen that answered couldn't prove it is yours, so nothing was connected and nothing was sent. Please tell support.", support: true, code: 'R-201' }),
  untrusted: () => ({ title: "Stopped: this link can't be trusted", text: "The link's details aren't signed by the service, or they don't match this page or this ticket, so nothing was connected and nothing was sent. Start a new session from the screen's page.", code: 'R-204' }),
  unsigned: () => ({ title: "This link isn't signed", text: "This page only opens signed links, and nothing was connected. Start a new session from the screen's page.", code: 'R-205' }),
  refused: (m) => refusedText(m.refusal),
  nopicture: () => ({ title: 'No picture arrived', text: 'The screen accepted the session but sent no picture, so it was ended. Try again from the screen’s page.', code: 'R-311' }),
  used: () => ({ title: 'This link has been used', text: "Each link opens one session, once, so reloading this page can't bring the session back. Start a new session from the screen's page." }),
  expired: () => ({ title: 'This link has expired', text: "Links only work for a few minutes after they are made. Start a new session from the screen's page." }),
  nolink: () => ({ title: 'Nothing to open here', text: "This page opens from a screen's page. Start View or Control there and the session opens in a new tab." }),
  badlink: () => ({ title: "This link isn't complete", text: "It may have been cut short when it was copied. Start a new session from the screen's page.", code: 'R-001' }),
  relay: () => ({ title: 'Stopped: unknown connection point', text: "This link names a connection point this page doesn't trust, so nothing was sent. Start a new session from the screen's page.", code: 'R-202' }),
  browser: () => ({ title: "This browser can't show the picture", text: 'Use a current Chrome, Edge, Safari or Firefox.' }),
  lost: () => ({ title: 'The connection was lost', text: "The session has ended and is in your history. A link can't be reused, so start a new session from the screen's page.", code: 'R-310' }),
  config: () => ({ title: 'This page is not set up', text: 'It has no connection point to use. Tell whoever runs it.', code: 'R-002' }),
  generic: () => ({ title: 'Something went wrong', text: "The session didn't start. Try again from the screen's page.", code: 'R-300' }),
};

const END: Record<Ending, (m: Model, w: Words) => { title: string; text: string }> = {
  you: () => ({ title: 'Session ended', text: 'Nobody is connected to the screen now.' }),
  screen: (m, w) => ({ title: `Ended at the screen or by ${w.operator}`, text: `The screen closed the session; someone there may have pressed End, or ${w.operator} may have ended it${m.reason ? `. The screen said: “${m.reason}”` : ''}. If you still need it, speak to the site first.` }),
  timeout: () => ({ title: 'The screen lost contact with you', text: 'The screen stopped hearing from this page for too long and closed the session. That is usually a network drop on either side, not a decision at the screen. Start a new session from the screen’s page.' }),
  idle: (m) => ({ title: `Ended after ${spanText(m.idleSeconds)} without activity`, text: "Nothing was lost. Start again from the screen's page." }),
  limit: (m) => ({ title: `Ended at the ${spanText(m.limitSeconds).replace(/s$/, '')} limit`, text: "You can start another session from the screen's page." }),
};

/** The source and licences dialog draws over any state, including errors and a page that failed to load its settings. */
export function describe(m: Model, w: Words): View {
  const v = describeState(m, w);
  if (!m.licences) return v;
  return { ...v, state: 'licences', toast: null, card: { kind: 'licences', id: 'licences', title: 'Source and licences', actions: ['close'], role: 'dialog' } };
}

function describeState(m: Model, w: Words): View {
  const base: View = { state: '', bar: 'session', mode: 'none', modePressed: 'view', keys: false, clipboard: false, quality: 'good', timer: '', picture: 'none', controlFrame: false, card: null, toast: null, fullscreenPill: false, capturing: false };
  if (m.phase === 'failed') {
    const e = ERR[m.failure ?? 'generic'](m, w);
    return { ...base, state: `err-${m.failure ?? 'generic'}`, bar: m.name && m.failure !== 'untrusted' && m.failure !== 'unsigned' ? 'name' : 'none', card: { kind: 'error', id: 'error', title: e.title, text: e.text, code: e.code ? `Code ${e.code}${m.at ? ` · ${m.at}` : ''}` : undefined, actions: e.support ? ['support', 'back'] : ['back'], role: 'alert' } };
  }
  if (m.phase === 'ended') {
    const e = END[m.ending ?? 'you'](m, w);
    return { ...base, state: `ended-${m.ending ?? 'you'}`, bar: m.name ? 'name' : 'none', card: { kind: 'ended', id: 'ended', title: e.title, text: e.text, summary: m.summary, actions: ['back'], role: 'status' } };
  }
  if (m.phase === 'connecting') {
    const order: StepName[] = ['link', 'found', 'secure', 'picture'];
    const labels: Record<StepName, string> = { link: 'Link checked', found: 'Screen found', secure: 'Securing the connection', picture: 'First picture' };
    const nowIdx = order.findIndex((s) => m.steps[s] === undefined);
    const steps = order.map((name, i) => ({ name, label: labels[name], state: (m.steps[name] !== undefined ? 'done' : i === nowIdx ? 'now' : 'todo') as 'done' | 'now' | 'todo', ms: m.steps[name] }));
    const approval = m.approval !== undefined;
    return { ...base, state: approval ? 'approval' : 'connecting', bar: 'connecting', picture: 'none',
      card: approval
        ? { kind: 'approval', id: 'approval', title: 'Waiting for someone at the screen', text: `The screen is asking whether to let you ${m.mode === 'control' ? 'control' : 'view'} it. They have ${m1(m.approval!)} to press Allow.`, progress: m.approvalTotal ? Math.max(0, Math.min(1, m.approval! / m.approvalTotal)) : 1, actions: [], role: 'status' }
        : { kind: 'progress', id: 'progress', title: 'Connecting…', steps, progress: (steps.filter((s) => s.state === 'done').length + 0.5) / steps.length, actions: [], role: 'status' } };
  }
  // live
  const live = !m.reconnecting;
  const control = m.mode === 'control' && !m.letGo;
  const v: View = { ...base, state: m.viewOnly ? 'viewonly' : control ? 'control' : 'view', mode: m.viewOnly || m.mode === 'view' ? 'viewing' : 'switch', modePressed: control ? 'control' : 'view',
    keys: live && control && !m.stalled, clipboard: live && control && m.clipboard && !m.stalled, quality: m.reconnecting ? 'none' : m.stalled ? 'slow' : 'good',
    timer: m.limit !== undefined ? `${mmss(m.elapsed)} of ${mmss(m.limit)}` : m.left !== undefined ? `${mmss(m.left)} left` : mmss(m.elapsed),
    picture: m.reconnecting ? 'dim' : 'live', controlFrame: control && live, capturing: control && live, fullscreenPill: m.fullscreen };
  if (m.reconnecting) { v.state = 'reconnecting'; v.card = { kind: 'reconnecting', id: 'reconnecting', title: 'Reconnecting…', text: `The connection dropped. Trying again, attempt ${m.reconnecting.attempt} of ${m.reconnecting.of}. Your session is kept for ${m1(m.reconnecting.left)}.`, actions: ['cancel-session'], role: 'status' }; return v; }
  if (m.endConfirm) { v.state = 'end-confirm'; v.card = { kind: 'end-confirm', id: 'end-confirm', title: 'End this session?', text: 'The picture stops and the notice leaves the screen.', actions: ['keep', 'end'], role: 'dialog' }; return v; }
  if (m.licences) { v.state = 'licences'; v.card = { kind: 'licences', id: 'licences', title: 'Source and licences', actions: ['close'], role: 'dialog' }; return v; }
  const warnLeft = m.left !== undefined && m.left <= 120 && m.left > 0;
  if (m.idleLeft !== undefined) { v.state = 'idle'; v.toast = { id: 'idle', strong: 'Still there?', text: ` No activity for ${quiet(m)}. This ends in ${m1(m.idleLeft)}.`, tone: 'warn', role: 'alert', action: 'stay' }; }
  else if (warnLeft) { v.state = 'limit'; v.toast = { id: 'limit', strong: `${Math.max(1, Math.ceil(m.left! / 60))} minute${Math.ceil(m.left! / 60) === 1 ? '' : 's'} left.`, text: ` Sessions end at ${spanText(m.limit)}. You can start another straight after.`, tone: 'warn', role: 'status' }; }
  else if (m.stalled) { v.state = 'slow'; v.toast = { id: 'slow', strong: 'Waiting for the screen.', text: ' No data has arrived for a moment. The picture may be old.', tone: 'warn', role: 'status' }; }
  else if (m.hint && control) { v.state = 'control-hint'; v.toast = { id: 'hint', strong: 'You have the mouse and keyboard.', text: ' Anyone at the screen sees what you do. Switch to View to let go. Press Escape twice to leave the picture with the keyboard.', tone: 'info', role: 'status', action: 'got-it' }; }
  if (m.fullscreen) v.state = 'fullscreen';
  return v;
}
