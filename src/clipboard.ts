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

function inflate(data: Uint8Array): Uint8Array | null {
  const parts: Uint8Array[] = []; let total = 0;
  try {
    const d = new Decompress((chunk) => { total += chunk.length; if (total > MAX_CLIPBOARD_BYTES) throw new Error('too large'); parts.push(chunk); });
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

export function incomingClipboardText(m: hbb.IMessage): string | null {
  const list = m.multi_clipboards?.clipboards ?? (m.clipboard ? [m.clipboard] : []);
  for (const c of list) { const t = clipboardText(c); if (t !== null) return t; }
  return null;
}
