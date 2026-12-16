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

/** The window (or, for a single segment, the content size) a zstd frame header declares; null if it is not a zstd frame. */
export function zstdDeclaredSize(d: Uint8Array): number | null {
  if (d.length < 6 || d[0] !== 0x28 || d[1] !== 0xb5 || d[2] !== 0x2f || d[3] !== 0xfd) return null;
  const fd = d[4]!; const single = (fd & 0x20) !== 0; const fcsFlag = fd >> 6; const dictId = [0, 1, 2, 4][fd & 3]!;
  let o = 5; let window = 0;
  if (!single) {
    if (d.length < 6) return null;
    const wd = d[o++]!; const base = 2 ** (10 + (wd >> 3)); window = base + (base / 8) * (wd & 7);
  }
  o += dictId;
  const fcsLen = fcsFlag === 0 ? (single ? 1 : 0) : 1 << fcsFlag;
  let content = 0;
  if (fcsLen) {
    if (d.length < o + fcsLen) return null;
    for (let i = fcsLen - 1; i >= 0; i--) content = content * 256 + d[o + i]!;
    if (fcsLen === 2) content += 256;
  }
  return Math.max(window, content);
}

function inflate(data: Uint8Array, budget = MAX_CLIPBOARD_BYTES): Uint8Array | null {
  // A frame that declares more than it may hold is refused before the decoder allocates for it.
  const declared = zstdDeclaredSize(data);
  if (declared === null || declared > budget) return null;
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
