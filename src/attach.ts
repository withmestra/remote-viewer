// SPDX-License-Identifier: AGPL-3.0-only
// Optional helper: wires pointer, wheel and key events on a canvas to a control-mode session.
import type { Session } from './session.js';
import { canvasToRemote } from './input.js';

/** `movesOnly` sends pointer moves and nothing else (no buttons, wheel or keys). Returns a detach function. */
export function attachCanvasInput(canvas: HTMLCanvasElement, session: Session, opts: { movesOnly?: boolean } = {}): () => void {
  let latest: { x: number; y: number } | null = null; let queued = false;
  const flush = () => { queued = false; if (latest) { session.sendMouse({ type: 'move', ...latest }); latest = null; } };
  const at = (e: MouseEvent) => canvasToRemote(canvas.getBoundingClientRect(), e.clientX, e.clientY, session.remoteSize());
  const onMove = (e: PointerEvent) => { const p = at(e); if (!p) return; latest = p; if (!queued) { queued = true; requestAnimationFrame(flush); } };
  const button = (e: PointerEvent) => (e.button === 2 ? 'right' : e.button === 1 ? 'middle' : 'left') as 'left' | 'right' | 'middle';
  const onDown = (e: PointerEvent) => { const p = at(e); if (p) session.sendMouse({ type: 'down', button: button(e), ...p }); e.preventDefault(); };
  const onUp = (e: PointerEvent) => { const p = at(e); if (p) session.sendMouse({ type: 'up', button: button(e), ...p }); e.preventDefault(); };
  const onWheel = (e: WheelEvent) => { session.sendMouse({ type: 'wheel', x: Math.sign(e.deltaX), y: -Math.sign(e.deltaY) }); e.preventDefault(); };
  const modsOf = (e: KeyboardEvent, altGraph: boolean) =>
    [e.ctrlKey && !altGraph && 'Control', e.altKey && !altGraph && 'Alt', e.metaKey && 'Meta', e.shiftKey && 'Shift'].filter(Boolean) as string[];
  // While a paste waits for the clipboard hand-off (the browser may prompt for permission), later key events queue
  // behind it, so the keys reach the screen in the order they were typed and no key is left held.
  let chain: Promise<void> | null = null;
  const queue = (task: () => unknown) => {
    const p: Promise<void> = (chain ?? Promise.resolve()).then(task).then(() => {}, () => {});
    chain = p; void p.then(() => { if (chain === p) chain = null; });
  };
  const onKey = (down: boolean) => (e: KeyboardEvent) => {
    if (e.isComposing) return; // IME text arrives as its own events
    const altGraph = typeof e.getModifierState === 'function' && e.getModifierState('AltGraph');
    const paste = down && !altGraph && (e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'v';
    const send = () => session.sendKey({ key: e.key, code: e.code, down, altGraph, modifiers: modsOf(e, altGraph) });
    if (paste && session.capabilities.clipboard) {
      // The screen's clipboard gets the local text first, then the paste key follows it.
      e.preventDefault();
      queue(async () => { await session.syncClipboard().catch(() => false); send(); });
      return;
    }
    if (chain) { if (session.capabilities.input) e.preventDefault(); queue(send); return; }
    if (send()) e.preventDefault();
  };
  const releaseAll = () => { if (chain) queue(() => session.releaseKeys()); else session.releaseKeys(); };
  const onVisibility = () => { if (document.visibilityState === 'hidden') releaseAll(); };
  const noMenu = (e: Event) => e.preventDefault();
  const kd = onKey(true), ku = onKey(false);
  canvas.addEventListener('pointermove', onMove);
  if (!opts.movesOnly) {
    canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('wheel', onWheel, { passive: false }); canvas.addEventListener('contextmenu', noMenu);
    canvas.tabIndex = 0; canvas.addEventListener('keydown', kd); canvas.addEventListener('keyup', ku);
    canvas.addEventListener('blur', releaseAll); if (typeof document !== 'undefined') document.addEventListener('visibilitychange', onVisibility);
  }
  return () => {
    canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointerup', onUp);
    canvas.removeEventListener('wheel', onWheel); canvas.removeEventListener('contextmenu', noMenu); canvas.removeEventListener('keydown', kd); canvas.removeEventListener('keyup', ku);
    canvas.removeEventListener('blur', releaseAll); if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', onVisibility);
    releaseAll();
  };
}
