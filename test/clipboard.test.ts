// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest';
import { zstdCompressSync } from 'node:zlib';
import { clipboardMessage, clipboardText, incomingClipboardText, MAX_CLIPBOARD_BYTES } from '../src/clipboard.js';
import { hbb } from '../src/proto.js';

const T = hbb.ClipboardFormat.Text;
describe('clipboard text', () => {
  it('sends text uncompressed as one Text entry', () => {
    const m = clipboardMessage('héllo 😀');
    const c = m.multi_clipboards!.clipboards![0]!;
    expect(c).toMatchObject({ compress: false, format: T }); expect(new TextDecoder().decode(c.content!)).toBe('héllo 😀');
  });
  it('reads plain and zstd-compressed text, as the screen sends either', () => {
    const text = 'repeat '.repeat(200);
    expect(clipboardText({ format: T, content: new TextEncoder().encode('plain') })).toBe('plain');
    expect(clipboardText({ format: T, compress: true, content: new Uint8Array(zstdCompressSync(Buffer.from(text))) })).toBe(text);
  });
  it('ignores non-text formats, garbage, invalid UTF-8 and oversize data', () => {
    expect(clipboardText({ format: hbb.ClipboardFormat.ImagePng, content: new Uint8Array([1]) })).toBeNull();
    expect(clipboardText({ format: T, compress: true, content: new Uint8Array([1, 2, 3]) })).toBeNull();
    expect(clipboardText({ format: T, content: new Uint8Array([0xff, 0xfe]) })).toBeNull();
    expect(clipboardText({ format: T, content: new Uint8Array(MAX_CLIPBOARD_BYTES + 1) })).toBeNull();
    const bomb = new Uint8Array(zstdCompressSync(Buffer.alloc(MAX_CLIPBOARD_BYTES + 1024, 97)));
    expect(bomb.length).toBeLessThan(10_000); expect(clipboardText({ format: T, compress: true, content: bomb })).toBeNull();
  });
  it('takes the first text entry of a multi-clipboard or a single clipboard message', () => {
    const e = (s: string) => ({ format: T, content: new TextEncoder().encode(s) });
    expect(incomingClipboardText({ multi_clipboards: { clipboards: [{ format: hbb.ClipboardFormat.ImagePng, content: new Uint8Array([1]) }, e('two')] } })).toBe('two');
    expect(incomingClipboardText({ clipboard: e('one') })).toBe('one');
    expect(incomingClipboardText({})).toBeNull();
  });
});
