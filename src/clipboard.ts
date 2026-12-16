// SPDX-License-Identifier: AGPL-3.0-only
// Text clipboard over the Clipboard / MultiClipboards messages. Only text moves; images, rich text and files do not.
// Allowed only when the ticket's clipboard flag is set and the session controls (see capabilities.ts).
import { Decompress } from 'fzstd';
import { hbb } from './proto.js';

/** Where local clipboard text comes from and goes to. The default is the browser's; a page may supply its own. */
export interface ClipboardBridge {
  read(): Promise<string | null>;
  write(text: string): Promise<void>;
}

export function browserClipboard(): ClipboardBridge {
  return {
    read: async () => (typeof navigator !== 'undefined' && navigator.clipboard?.readText ? navigator.clipboard.readText() : null),
    write: async (t) => { if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) await navigator.clipboard.writeText(t); },
  };
}

/** Upper bound for one clipboard text after decompression: a hostile payload cannot grow without limit. */
export const MAX_CLIPBOARD_BYTES = 8 * 1024 * 1024;

export function clipboardMessage(text: string): hbb.IMessage {
  return { multi_clipboards: { clipboards: [{ compress: false, content: new TextEncoder().encode(text), format: hbb.ClipboardFormat.Text }] } };
}

const MAGIC = [0x28, 0xb5, 0x2f, 0xfd];
interface FrameHead { declared: number; end: number; checksum: boolean }
/** Reads one zstd frame header at `o`: what it declares (window, or content size for a single segment) and where its first block starts. */
function frameHead(d: Uint8Array, o: number): FrameHead | null {
  if (d.length < o + 6 || MAGIC.some((b, i) => d[o + i] !== b)) return null;
  const fd = d[o + 4]!; const single = (fd & 0x20) !== 0; const fcsFlag = fd >> 6; const dictId = [0, 1, 2, 4][fd & 3]!;
  let p = o + 5; let window = 0;
  if (!single) { const wd = d[p++]!; const base = 2 ** (10 + (wd >> 3)); window = base + (base / 8) * (wd & 7); }
  p += dictId;
  const fcsLen = fcsFlag === 0 ? (single ? 1 : 0) : 1 << fcsFlag;
  let content = 0;
  if (fcsLen) {
    if (d.length < p + fcsLen) return null;
    for (let i = fcsLen - 1; i >= 0; i--) content = content * 256 + d[p + i]!;
    if (fcsLen === 2) content += 256;
    p += fcsLen;
  }
  if (p > d.length) return null;
  return { declared: Math.max(window, content), end: p, checksum: (fd & 0x04) !== 0 };
}

/** What the first frame declares; null if the data does not start with a zstd frame. */
export function zstdDeclaredSize(d: Uint8Array): number | null { return frameHead(d, 0)?.declared ?? null; }

/**
 * The declared size of EVERY frame in the data, found by walking the blocks (raw, run-length or compressed) to each frame's end, so a small frame
 * cannot hide a hostile one behind it. Skippable frames are stepped over. null when anything is malformed.
 */
export function zstdFrameSizes(d: Uint8Array, stats?: { steps: number }): number[] | null {
  const sizes: number[] = []; let o = 0;
  // Every step moves `o` forward by at least 3 bytes and the walk stops at the end of the data; the counter proves it (and is the guard).
  const step = () => { if (stats) stats.steps++; return !stats || stats.steps <= d.length + 2; };
  while (o < d.length) {
    if (!step()) return null;
    const before = o;
    if (d.length >= o + 8 && (d[o]! & 0xf0) === 0x50 && d[o + 1] === 0x2a && d[o + 2] === 0x4d && d[o + 3] === 0x18) {
      // Unsigned: a length with the top bit set must not turn negative and move the walk backwards.
      o += 8 + (((d[o + 4]! | (d[o + 5]! << 8) | (d[o + 6]! << 16) | (d[o + 7]! << 24)) >>> 0)); if (o > d.length) return null; continue;
    }
    const h = frameHead(d, o); if (!h) return null;
    sizes.push(h.declared); o = h.end;
    for (;;) {
      if (!step()) return null;
      if (d.length < o + 3) return null;
      const bh = d[o]! | (d[o + 1]! << 8) | (d[o + 2]! << 16); const last = (bh & 1) !== 0; const type = (bh >> 1) & 3; const size = bh >> 3;
      if (type === 3) return null;
      o += 3 + (type === 1 ? 1 : size); if (o > d.length) return null;
      if (last) break;
    }
    if (h.checksum) { o += 4; if (o > d.length) return null; }
    if (o <= before) return null;
    if (sizes.length > 64) return null; // a clipboard is one or two frames; many is an attack
  }
  return sizes.length ? sizes : null;
}

function inflate(data: Uint8Array, budget = MAX_CLIPBOARD_BYTES): Uint8Array | null {
  // A frame that declares more than it may hold is refused before the decoder allocates for it.
  const sizes = zstdFrameSizes(data);
  if (sizes === null || sizes.some((x) => x > budget) || sizes.reduce((x, y) => x + y, 0) > budget * 2) return null;
  const parts: Uint8Array[] = []; let total = 0;
  try {
    const d = new Decompress((chunk) => { total += chunk.length; if (total > budget) throw new Error('too large'); parts.push(chunk); });
    d.push(data, true);
  } catch { return null; }
  const out = new Uint8Array(total); let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}

/** The text of one clipboard entry, or null for non-text, oversize or undecodable data. */
export function clipboardText(c: hbb.IClipboard): string | null {
  if ((c.format ?? hbb.ClipboardFormat.Text) !== hbb.ClipboardFormat.Text) return null;
  const raw = c.content ?? new Uint8Array();
  const bytes = c.compress ? inflate(raw) : raw.length <= MAX_CLIPBOARD_BYTES ? raw : null;
  if (!bytes) return null;
  try { return new TextDecoder('utf-8', { fatal: true }).decode(bytes); } catch { return null; }
}

/** One message carries at most this many bytes in all its entries together, before and after decompression. */
export function incomingClipboardText(m: hbb.IMessage): string | null {
  const list = m.multi_clipboards?.clipboards ?? (m.clipboard ? [m.clipboard] : []);
  let raw = 0;
  for (const c of list) { raw += c.content?.length ?? 0; if (raw > MAX_CLIPBOARD_BYTES) return null; }
  // Only the first text entry is read: a long list of entries cannot be made to cost more.
  const first = list.find((c) => (c.format ?? hbb.ClipboardFormat.Text) === hbb.ClipboardFormat.Text);
  return first ? clipboardText(first) : null;
}
