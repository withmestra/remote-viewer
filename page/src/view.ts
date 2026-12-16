// SPDX-License-Identifier: AGPL-3.0-only
// Draws a View (see state.ts) into the static page skeleton. Text only ever goes in with textContent.
import { ICONS } from './icons.js';
import type { Card, Model, View } from './state.js';
import { SHORTCUTS, type ShortcutId, type SwitchStep } from '../../src/keys.js';
import { DEFAULT_CONFIG, hostBuildFor, type Config, type HostCommit } from './config.js';

export interface Actions {
  end(): void; confirmEnd(): void; keepGoing(): void; cancel(): void; mode(m: 'view' | 'control'): void; shortcut(id: ShortcutId | SwitchStep): void; commandAsWindows(on: boolean): void;
  clipboard(): void; menuClosed(): void; fullscreen(): void; size(): void; gotIt(): void; stay(): void; licences(open: boolean): void; back(): void;
}
const $ = (id: string) => document.getElementById(id)!;
const NS = 'http://www.w3.org/2000/svg';
export function icon(name: string, cls = ''): SVGElement {
  const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', `i ${cls}`.trim());
  s.innerHTML = ICONS[name] ?? ''; // fixed strings from icons.ts, never input
  return s;
}
function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, string> = {}, ...kids: (Node | string | null)[]): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) e.setAttribute(k, v);
  for (const k of kids) if (k !== null) e.append(k);
  return e;
}
const btn = (id: string, cls: string, label: string, on: () => void, ic?: string, extra: Record<string, string> = {}) => {
  const b = h('button', { type: 'button', class: `button ${cls}`, 'data-act': id, ...extra }, ic ? icon(ic) : null, label); b.addEventListener('click', on); return b;
};

const isMac = () => typeof navigator !== 'undefined' && /Mac/.test(navigator.platform || '');
const canLockKeys = () => typeof navigator !== 'undefined' && typeof (navigator as Navigator & { keyboard?: { lock?: unknown } }).keyboard?.lock === 'function';
/** The Shortcuts button that opens the menu (the same menu from the toolbar and from the full screen pill). */
const shortcutsButton = (id: string, cls: string) => h('button', { type: 'button', class: `button ${cls}`, 'aria-label': 'Shortcuts', title: 'Shortcuts: ready-made keys for the screen', popovertarget: 'shortcuts', 'aria-haspopup': 'true', 'data-act': id }, icon('keyboard'), h('span', { class: 'hide-s' }, 'Shortcuts'));

/**
 * The Shortcuts menu: ready-made keys for the screen, named by what they do with their keys beside them. It lives beside the toolbar, not in it, so the toolbar's
 * button and the full screen pill's button open the same menu. Risky items carry a warning icon and are said in words, so colour is not the only mark.
 */
function drawShortcutsMenu(m: Model, a: Actions, on: boolean) {
  const host = $('sc-host'); const sig = on ? `${m.cmdWin}|${canLockKeys()}|${isMac()}` : '';
  if (host.dataset.sig === sig) return;
  host.dataset.sig = sig;
  const had = host.querySelector('#shortcuts:popover-open') !== null;
  if (!on) { host.replaceChildren(); return; }
  const pop = h('div', { id: 'shortcuts', popover: '', class: 'more sc', role: 'group', 'aria-label': 'Shortcuts' });
  for (const sc of SHORTCUTS) {
    const b = h('button', { type: 'button', class: 'button quiet sm sc-item', 'data-act': `sc-${sc.id}`, ...(sc.caution ? { 'data-caution': 'true' } : {}) }, h('span', { class: 'sc-name' }, sc.label),
      ...(sc.caution ? [icon('alert', 'sc-warn'), h('span', { class: 'sr' }, ` (${sc.risk})`)] : []), h('kbd', { class: 'sc-keys' }, sc.keys));
    b.addEventListener('click', () => { pop.hidePopover?.(); a.shortcut(sc.id); }); pop.append(b);
  }
  pop.append(h('p', { class: 'sc-note' }, 'Security screen and Lock can take the screen off air until someone signs in at it. Close window can close what the screen is showing.'));
  const mac = isMac();
  pop.append(h('p', { class: 'sc-note', id: 'sc-browser' }, !canLockKeys() ? 'This browser keeps Windows, Alt+Tab and some other keys for itself when you type them: use this menu.'
    : mac && !m.cmdWin ? 'Full screen sends Esc to the screen; hold Esc to leave.' : 'Full screen sends typed Windows, Alt+Tab and Esc to the screen; hold Esc to leave.'));
  if (mac) {
    const t = h('button', { type: 'button', class: 'button quiet sm sc-item', role: 'switch', 'aria-checked': String(!!m.cmdWin), 'data-act': 'sc-cmd' }, h('span', { class: 'sc-name' }, 'Command sends the Windows key'), h('kbd', { class: 'sc-keys' }, m.cmdWin ? 'On' : 'Off'));
    t.addEventListener('click', () => a.commandAsWindows(!m.cmdWin)); pop.append(t);
    if (m.cmdWin) pop.append(h('p', { class: 'sc-note', id: 'sc-copy' }, 'Use Ctrl+C and Ctrl+V to copy and paste while this is on.'));
  }
  // Opened from the keyboard or the mouse, the first item takes the focus so Tab and Enter work at once; closing hands the keyboard back to the picture.
  pop.addEventListener('toggle', (e) => { const st = (e as Event & { newState?: string }).newState; if (st === 'open') pop.querySelector<HTMLElement>('.sc-item')?.focus(); else if (st === 'closed') queueMicrotask(a.menuClosed); });
  host.replaceChildren(pop);
  if (had) { try { pop.showPopover(); } catch { /* not showable now */ } } // the Command switch redraws the menu: it stays open
}

/** The window switcher bar: shown while Alt is held on the screen so Tab can step through windows. */
function drawSwitcher(m: Model, a: Actions) {
  const el = $('switcher'); const on = !!m.switching;
  if (el.hidden === !on) return;
  el.hidden = !on;
  if (!on) { el.replaceChildren(); return; }
  // The bar's buttons must not take the keyboard from the picture: losing it would let go of Alt, and the switcher would close under the person's finger.
  if (!el.dataset.wired) { el.dataset.wired = '1'; el.addEventListener('mousedown', (e) => e.preventDefault()); }
  el.replaceChildren(h('span', { class: 'sw-t', role: 'status' }, 'Switching windows: Tab steps, Enter or a click chooses, Esc cancels.'),
    btn('sw-prev', 'quiet sm', 'Previous', () => a.shortcut('alt-tab-prev')), btn('sw-next', 'quiet sm', 'Next', () => a.shortcut('alt-tab-next')), btn('sw-done', 'primary sm', 'Choose', () => a.shortcut('alt-tab-done')));
}

function setTimer(el: HTMLElement, text: string) {
  el.dataset.t = text; const [a, b] = text.split(' of ');
  el.replaceChildren(a ?? '', ...(b ? [h('small', { class: 'hide-s' }, ` of ${b}`)] : []));
}
let lastCard = '';
let wired = false;
let back: string | null = null;
export const setBack = (u: string | null) => { back = u; };
export function draw(v: View, m: Model, cfg: Config | null, a: Actions): void {
  const root = $('root');
  $('testbuild').hidden = !/-(dev|test)$/.test(__VIEWER_VERSION__);
  // The buttons that are always in the page are wired once, so Cancel works in the state it is shown in.
  if (!wired) { wired = true; $('cancel').onclick = a.cancel; $('end').onclick = a.end; }
  root.dataset.state = v.state;
  root.toggleAttribute('data-fs', m.fullscreen && m.phase === 'live');
  $('bar').hidden = v.bar === 'none';
  $('cancel').hidden = v.bar !== 'connecting';
  $('end').hidden = v.bar !== 'session';
  $('tools').hidden = v.bar !== 'session';
  const nameEl = $('name'), orgEl = $('org');
  // The link is not signed, so its name is shown as the link's word, beside what the screen says about itself.
  nameEl.textContent = m.name ?? ''; nameEl.title = m.name ? (m.verified ? 'This name was signed by the service' : 'This name comes from the link and is not checked') : '';
  $('unverified').hidden = !m.testLink;
  orgEl.textContent = [m.org, m.screenName ? `Screen reports: ${m.screenName}` : ''].filter(Boolean).join(' · ');
  $('h1').textContent = m.name ? `Remote session: ${m.name}` : 'Remote session';
  if (cfg?.logo && !$('logo').getAttribute('src')) { $('logo').setAttribute('src', cfg.logo); if (cfg.logoDark) $('logo-dark').setAttribute('srcset', cfg.logoDark); $('logo-wrap').hidden = false; }

  if (v.bar === 'session') {
    const sig = [v.mode, v.modePressed, v.keys, v.clipboard, v.quality, m.actual].join();
    const t = $('tools');
    if (t.dataset.sig !== sig) {
      const hadFocus = t.contains(document.activeElement) ? (document.activeElement as HTMLElement).dataset : null;
      const end = $('end'); end.replaceChildren(icon('power'), h('span', {}, 'End', h('span', { class: 'hide-s' }, ' session')));
      t.dataset.sig = sig; t.replaceChildren();
      if (v.mode === 'switch') {
        const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Mode' });
        for (const [k, label, ic] of [['view', 'View', 'eye'], ['control', 'Control', 'pointer']] as const) {
          const b = h('button', { type: 'button', 'data-m': k, 'aria-pressed': String(v.modePressed === k) }, icon(ic), label);
          b.addEventListener('click', () => a.mode(k)); seg.append(b);
        }
        t.append(seg);
      } else if (v.mode === 'viewing') t.append(h('span', { class: 'state' }, 'Viewing'));
      if (v.keys) t.append(shortcutsButton('shortcuts', 'quiet sm'));
      t.append(h('span', { class: 'grow' }));
      t.append(h('span', { class: 'v-q', 'data-q': v.quality, title: 'Link to the screen' }, h('span', { class: 'bars', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('i')), h('span', { class: 'lbl' }, v.quality === 'good' ? 'Good' : v.quality === 'slow' ? 'Slow' : 'No signal')));
      t.append(h('span', { class: 'v-time', id: 'timer', title: m.limit !== undefined ? 'Time connected, and the limit' : 'Time' })); setTimer($('timer'), v.timer);
      // Secondary controls live in one popover so the bar stays quiet: size, and the keys and clipboard when control is on.
      const pop = h('div', { id: 'more', popover: '', class: 'more', role: 'group', 'aria-label': 'More controls' });
      pop.append(btn('size', 'quiet sm', m.actual ? 'Fit to window' : 'Actual size', () => { pop.hidePopover?.(); a.size(); }, m.actual ? 'fit' : 'maximize'));
      if (v.clipboard) pop.append(btn('clipboard', 'quiet sm', 'Send my clipboard', () => { pop.hidePopover?.(); a.clipboard(); }, 'clipboard'));
      pop.addEventListener('toggle', (e) => { if ((e as Event & { newState?: string }).newState === 'closed') queueMicrotask(a.menuClosed); });
      const more = h('button', { type: 'button', class: 'button secondary icon', 'aria-label': 'More controls', title: 'More controls', popovertarget: 'more', 'data-act': 'more' }, icon('more'));
      t.append(more, pop);
      t.append(btn('fs', 'secondary icon', '', a.fullscreen, 'maximize', { 'aria-label': 'Full screen', title: 'Full screen' }));
      if (hadFocus) { const sel = hadFocus.act ? `[data-act="${hadFocus.act}"]` : hadFocus.m ? `[data-m="${hadFocus.m}"]` : ''; if (sel) (t.querySelector(sel) as HTMLElement | null)?.focus(); }
    } else { const tm = document.getElementById('timer'); if (tm && tm.dataset.t !== v.timer) setTimer(tm, v.timer); }
  }

  drawSwitcher(m, a);
  drawShortcutsMenu(m, a, v.keys);
  const pic = $('pic'); pic.hidden = v.picture === 'none';
  pic.classList.toggle('dim', v.picture === 'dim'); pic.classList.toggle('ctl', v.controlFrame);
  $('stage').dataset.size = m.actual ? 'actual' : 'fit';

  const pill = $('pill'); pill.hidden = !v.fullscreenPill;
  if (v.fullscreenPill && pill.dataset.sig !== v.modePressed + v.mode + v.keys) {
    pill.dataset.sig = v.modePressed + v.mode + v.keys;
    pill.replaceChildren(h('span', { class: 'state' }, v.mode === 'switch' && v.modePressed === 'control' ? 'Control' : 'Viewing'), h('span', { class: 'v-time', id: 'timer2' }, v.timer.split(' of ')[0]!),
      ...(v.keys ? [shortcutsButton('shortcuts-fs', 'quiet sm')] : []), btn('end', 'danger solid sm', 'End', a.end), btn('leave', 'secondary sm icon', '', a.fullscreen, 'x', { 'aria-label': 'Leave full screen' }));
  }

  const t2 = document.getElementById('timer2'); if (t2) t2.textContent = v.timer.split(' of ')[0]!;
  const toast = $('toast');
  const toastSig = v.toast ? `${v.toast.id}|${v.toast.strong}|${v.toast.text}` : '';
  if (toast.dataset.sig === toastSig) { /* unchanged: leave it, so a focused button stays focused */ }
  else if (v.toast) {
    toast.dataset.sig = toastSig;
    toast.hidden = false; toast.dataset.tone = v.toast.tone; toast.setAttribute('role', v.toast.role); toast.dataset.id = v.toast.id;
    toast.replaceChildren(h('span', {}, h('strong', {}, v.toast.strong), v.toast.text));
    if (v.toast.action === 'got-it') toast.append(btn('got-it', 'secondary sm', 'Got it', a.gotIt));
    if (v.toast.action === 'stay') toast.append(btn('stay', 'secondary sm', 'Stay connected', a.stay));
  } else { toast.dataset.sig = ''; toast.hidden = true; toast.replaceChildren(); }

  drawCard(v.card, m, cfg, a);
  drawFooter(a);
  // A dialog makes the rest of the page inert, so keyboard and screen readers stay inside it.
  const modal = v.card?.role === 'dialog';
  for (const id of ['bar', 'pic', 'toast', 'foot', 'pill']) { const e = $(id); if (modal) e.setAttribute('inert', ''); else e.removeAttribute('inert'); }
}

function drawFooter(a: Actions) {
  const f = $('foot');
  if (f.dataset.ready) return;
  f.dataset.ready = '1';
  const open = h('button', { type: 'button', class: 'linkbtn', id: 'open-lic' }, 'Source and licences'); open.addEventListener('click', () => a.licences(true));
  f.replaceChildren(h('span', {}, icon('lock'), ' Encrypted in transit'), open);
}

function drawCard(c: Card | null, m: Model, cfg: Config | null, a: Actions) {
  const over = $('over'), card = $('card');
  if (!c) { over.hidden = true; lastCard = ''; return; }
  over.hidden = false;
  const sig = `${c.id}|${c.title}|${c.text ?? ''}|${c.steps?.map((s) => s.state + (s.ms ?? '')).join(',') ?? ''}|${c.progress ?? ''}`;
  if (sig === lastCard) return;
  const opening = c.id !== lastCard.split('|')[0];
  lastCard = sig;
  card.setAttribute('role', c.role); card.dataset.card = c.id;
  if (c.role === 'dialog') { card.setAttribute('aria-modal', 'true'); card.setAttribute('aria-labelledby', 'card-title'); } else { card.removeAttribute('aria-modal'); card.removeAttribute('aria-labelledby'); }
  card.replaceChildren(h('h2', { id: 'card-title' }, c.title));
  if (c.text) card.append(h('p', {}, c.text));
  if (c.steps) {
    const ol = h('ol', { class: 'steps' });
    for (const s of c.steps) ol.append(h('li', { 'data-s': s.state }, icon(s.state === 'done' ? 'check' : s.state === 'now' ? 'loader' : 'circle', s.state === 'now' ? 'spin' : ''), s.label, h('span', { class: 'ms' }, s.ms !== undefined ? `${Math.round(s.ms)} ms` : '')));
    card.append(ol);
  }
  if (c.progress !== undefined) { const i = h('i'); card.append(h('div', { class: 'bar', 'aria-hidden': 'true' }, i)); (i as HTMLElement).style.width = `${Math.round(c.progress * 100)}%`; }
  if (c.id === 'licences') {
    cfg = cfg ?? DEFAULT_CONFIG;
    const dd = (...kids: (Node | string)[]) => h('dd', {}, ...kids);
    const link = (href: string, t: string) => h('a', { href, rel: 'noopener noreferrer', target: '_blank' }, t);
    card.append(h('p', { class: 'small' }, `${cfg.product} includes modified open-source software, under the GNU Affero General Public License v3. The source for this page is below. The source for the screen is shown as exact only when the screen reports the build it runs and that build is published.`),
      h('dl', { class: 'lic' }, h('dt', {}, 'This page'), dd(`${cfg.product} viewer ${__VIEWER_VERSION__} · `, link(cfg.links.viewerSource, 'source'), ' · ', link(cfg.links.viewerLicences, 'licences')),
        h('dt', {}, 'On the screen'), hostLine(cfg, dd, link)),
      h('p', { class: 'sum' }, `${cfg.product} is not affiliated with or endorsed by the authors of the software it includes. Their names and notices are in the licences.`));
  }
  if (c.code) card.append(h('p', { class: 'code' }, c.code));
  if (c.summary) card.append(h('p', { class: 'sum' }, c.summary));
  if (c.actions.length) {
    const acts = h('div', { class: 'acts' });
    for (const k of c.actions) {
      if (k === 'keep') acts.append(btn('keep', 'secondary', 'Keep going', a.keepGoing));
      if (k === 'end') acts.append(btn('confirm-end', 'danger strong', 'End session', a.confirmEnd));
      if (k === 'close') acts.append(btn('close', 'secondary', 'Close', () => a.licences(false)));
      if (k === 'cancel-session') acts.append(btn('cancel-session', 'danger', 'End session', a.confirmEnd));
      if (k === 'support' && cfg?.links.support) acts.append(h('a', { class: 'button secondary', href: cfg.links.support, rel: 'noopener noreferrer', target: '_blank' }, 'Contact support'));
      if (k === 'back') acts.append(h('a', { class: `button ${c.kind === 'ended' ? 'secondary' : 'primary'}`, href: back ?? '#', 'data-act': 'back', ...(back ? { rel: 'noopener noreferrer' } : { role: 'button' }) }, back ? 'Back to the screen’s page' : 'Close this tab'));
    }
    card.append(acts);
    if (!back) for (const b of acts.querySelectorAll<HTMLAnchorElement>('a[data-act=back]')) b.addEventListener('click', (e) => { e.preventDefault(); a.back(); });
  }
  if (opening && c.role === 'dialog') (card.querySelector('button') as HTMLElement | null)?.focus();
}
/** The host line. "Exact" is said only when the screen reports the full commit it was built from and that commit is published here. */
function hostLine(cfg: Config, dd: (...k: (Node | string)[]) => HTMLElement, link: (href: string, t: string) => HTMLElement): HTMLElement {
  const name = `${cfg.product} host${hostVersion ? ' ' + hostVersion : ''}`;
  const builds = cfg.links.hostBuilds;
  if (!builds) return dd(`${name} · `, link(cfg.links.hostSource, 'source'), ' · ', link(cfg.links.hostLicences, 'licences'));
  const list = cfg.links.hostVersions ?? cfg.links.hostSource;
  const r = hostBuildFor(cfg, hostCommit);
  if (r.build) return dd(`${name} · exact source, commit ${r.build.commit.slice(0, 12)} · `, ...(r.build.source ? [link(r.build.source, 'source'), ' · '] : []), link(r.build.licences, 'licences'));
  if (hostCommit.kind === 'uncommitted') return dd(`${name} · this screen runs a build made from uncommitted changes, so no published source matches it. `, link(list, 'Published versions'));
  if (hostCommit.kind === 'commit') return dd(`${name} · this screen's build (commit ${hostCommit.commit.slice(0, 12)}) is not among the published ones. `, link(list, 'Published versions'));
  return dd(`${name} · the exact source for this screen can't be confirmed, because it does not report which build it runs. `, link(list, 'Published versions'));
}
export let hostVersion = '';
export let hostCommit: HostCommit = { kind: 'none' };
export const setHost = (version: string, commit: HostCommit) => { hostVersion = version; hostCommit = commit; };
declare const __VIEWER_VERSION__: string;
