// SPDX-License-Identifier: AGPL-3.0-only
// Optional helper: wires pointer, wheel and key events on a canvas to a control-mode session.
import type { Session } from './session.js';
import { canvasToRemote } from './input.js';

/** `movesOnly` sends pointer moves and nothing else (no buttons, wheel or keys). Returns a detach function. */
export function attachCanvasInput(canvas: HTMLCanvasElement, session: Session, opts: { movesOnly?: boolean; /** Send the Command key as Control (default on a Mac). */ macCommand?: boolean; /** Mac only: when this returns true, Command is sent as the Windows key instead of Control. */ commandAsWindows?: () => boolean; /** Called when a click or key here closed the window switcher (Alt let go), so the page can hide its bar. */ onSwitcherClosed?: () => void } = {}): () => void {
  const isMac = opts.macCommand ?? (typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || ''));
  // Command is Control (copy and paste stay natural) unless the person chose to send the real Windows key.
  const macNow = () => isMac && !(opts.commandAsWindows?.() ?? false);
  const switching = () => session.switcherHeld?.().includes('Alt') ?? false;
  let detached = false;
  let latest: { x: number; y: number } | null = null; let queued = false;
  const flush = () => { queued = false; if (latest) { session.sendMouse({ type: 'move', ...latest }); latest = null; } };
  const at = (e: MouseEvent) => canvasToRemote(canvas.getBoundingClientRect(), e.clientX, e.clientY, session.remoteSize());
  const onMove = (e: PointerEvent) => { const p = at(e); if (!p) return; latest = p; if (!queued) { queued = true; requestAnimationFrame(flush); } };
  const name = (b: number) => (b === 2 ? 'right' : b === 1 ? 'middle' : 'left') as 'left' | 'right' | 'middle';
  // Buttons the screen believes are down: every one gets its release, wherever the pointer ends up.
  const held = new Map<'left' | 'right' | 'middle', { x: number; y: number }>();
  let last: { x: number; y: number } = { x: 0, y: 0 };
  const onDown = (e: PointerEvent) => {
    e.preventDefault();
    // A click on the picture gives it the keyboard.
    try { canvas.focus({ preventScroll: true }); } catch { /* not focusable */ }
    try { canvas.setPointerCapture?.(e.pointerId); } catch { /* pointer already gone */ }
    // A click while the switcher is open only chooses the window (Alt is let go) and is not sent: letting go of Alt closes the switcher on Windows, and a click sent
    // before or after it could land on whatever is under the pointer. Neither order can be proved without a PC, so no click goes out.
    if (switching()) { session.sendShortcut?.('alt-tab-done'); opts.onSwitcherClosed?.(); return; }
    const p = at(e); if (!p) return;
    last = p; const b = name(e.button);
    if (session.sendMouse({ type: 'down', button: b, ...p })) held.set(b, p);
  };
  const onUp = (e: PointerEvent) => {
    e.preventDefault();
    const b = name(e.button); if (!held.has(b)) return;
    const p = at(e) ?? held.get(b)!; last = p; held.delete(b);
    session.sendMouse({ type: 'up', button: b, ...p });
  };
  const releaseButtons = () => { for (const [b, p] of held) session.sendMouse({ type: 'up', button: b, ...(last ?? p) }); held.clear(); };
  const onWheel = (e: WheelEvent) => { session.sendMouse({ type: 'wheel', x: Math.sign(e.deltaX), y: -Math.sign(e.deltaY) }); e.preventDefault(); };
  const modsOf = (e: KeyboardEvent, altGraph: boolean) =>
    [(e.ctrlKey || (macNow() && e.metaKey)) && !altGraph && 'Control', (e.altKey || switching()) && !altGraph && 'Alt', !macNow() && e.metaKey && 'Meta', e.shiftKey && 'Shift'].filter(Boolean) as string[];
  // Browsers on a Mac give no keyup for a letter released while Command is held: remember them and release them with Command.
  const underCommand = new Map<string, KeyboardEvent>();
  // While a paste waits for the clipboard hand-off (the browser may prompt for permission), later key events queue
  // behind it, so the keys reach the screen in the order they were typed and no key is left held.
  let chain: Promise<void> | null = null;
  // Bumped by every release: a paste still waiting for the clipboard question, and the keys queued behind it, are dropped instead of sent after their modifiers were let go.
  let epoch = 0; const swallowed = new Set<string>();
  const queue = (task: () => unknown) => {
    const at0 = epoch;
    const p: Promise<void> = (chain ?? Promise.resolve()).then(() => (at0 === epoch ? task() : undefined)).then(() => {}, () => {});
    chain = p; void p.then(() => { if (chain === p) chain = null; });
  };
  const onKey = (down: boolean) => (e: KeyboardEvent) => {
    if (e.isComposing) return; // IME text arrives as its own events
    const altGraph = typeof e.getModifierState === 'function' && e.getModifierState('AltGraph');
    const mac = macNow();
    // A key that chose or cancelled the switcher is swallowed until it comes up: holding Enter must not send Enter to the window just chosen.
    if (swallowed.has(e.code)) { e.preventDefault(); if (!down) swallowed.delete(e.code); return; }
    // While the window switcher holds Alt: Enter chooses, Escape cancels (and is sent), Tab and the arrows step; each carries the held Alt.
    if (switching() && (e.key === 'Enter' || e.key === 'Escape')) {
      e.preventDefault();
      if (down && !e.repeat) { swallowed.add(e.code); if (e.key === 'Escape') { session.sendKey({ key: 'Escape', code: 'sc:Esc', down: true, modifiers: ['Alt'] }); session.sendKey({ key: 'Escape', code: 'sc:Esc', down: false, modifiers: ['Alt'] }); } session.sendShortcut?.('alt-tab-done'); opts.onSwitcherClosed?.(); }
      return;
    }
    const paste = down && !altGraph && (e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'v';
    const isMeta = e.key === 'Meta';
    const key = mac && isMeta ? 'Control' : e.key, code = mac && isMeta ? e.code.replace('Meta', 'Control') : e.code;
    // Whichever key Command is sent as, a browser on a Mac gives no key-up for a letter let go while Command is held.
    if (isMac && !isMeta && e.metaKey) { if (down) underCommand.set(e.code, e); else underCommand.delete(e.code); }
    const send = () => {
      if (detached) return false;
      const ok = session.sendKey({ key, code, down, altGraph, modifiers: modsOf(e, altGraph) });
      if (isMac && isMeta && !down) for (const [c, ev] of underCommand) session.sendKey({ key: ev.key, code: c, down: false, altGraph: false, modifiers: [] });
      if (isMac && isMeta && !down) underCommand.clear();
      return ok;
    };
    if (paste && session.capabilities.clipboard) {
      // The screen's clipboard gets the local text first, then the paste key follows it.
      e.preventDefault();
      queue(async () => {
        // Anything can let go while the clipboard question is open: send the paste key only if nothing has been released or detached since it began.
        if (detached) return; const at0 = epoch;
        await session.syncClipboard().catch(() => false);
        if (detached || at0 !== epoch) return; send();
      });
      return;
    }
    if (chain) { if (session.capabilities.input) e.preventDefault(); queue(send); return; }
    if (send()) e.preventDefault();
  };
  // Everything is let go at once, also while a clipboard question is open (Ctrl must not stay down until it is answered), and the switcher closes with Alt.
  const releaseAll = () => { const was = switching(); epoch++; swallowed.clear(); releaseButtons(); underCommand.clear(); session.releaseKeys(); if (was) opts.onSwitcherClosed?.(); };
  const onVisibility = () => { if (document.visibilityState === 'hidden') releaseAll(); };
  const onPageHide = () => releaseAll();
  // The session asks for this first when the page is left, so the release always goes out before the close reason, whichever listener was added first.
  const offLeaving = session.onLeaving?.(releaseAll); // Firefox sends no blur or key-up when a page is reloaded or left with a key held; the page's own end-of-life events are the last chance
  const noMenu = (e: Event) => e.preventDefault();
  const kd = onKey(true), ku = onKey(false);
  canvas.addEventListener('pointermove', onMove);
  if (!opts.movesOnly) {
    canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', releaseButtons); canvas.addEventListener('lostpointercapture', releaseButtons);
    canvas.addEventListener('wheel', onWheel, { passive: false }); canvas.addEventListener('contextmenu', noMenu);
    canvas.tabIndex = 0; canvas.addEventListener('keydown', kd); canvas.addEventListener('keyup', ku);
    canvas.addEventListener('blur', releaseAll); if (typeof document !== 'undefined') document.addEventListener('visibilitychange', onVisibility);
    if (typeof window !== 'undefined') { window.addEventListener('pagehide', onPageHide); window.addEventListener('beforeunload', onPageHide); }
  }
  return () => {
    offLeaving?.(); detached = true; // a paste still waiting on the clipboard prompt must not send its key after this
    canvas.removeEventListener('pointercancel', releaseButtons); canvas.removeEventListener('lostpointercapture', releaseButtons);
    canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointerup', onUp);
    canvas.removeEventListener('wheel', onWheel); canvas.removeEventListener('contextmenu', noMenu); canvas.removeEventListener('keydown', kd); canvas.removeEventListener('keyup', ku);
    canvas.removeEventListener('blur', releaseAll); if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', onVisibility);
    if (typeof window !== 'undefined') { window.removeEventListener('pagehide', onPageHide); window.removeEventListener('beforeunload', onPageHide); }
    releaseAll();
  };
}
