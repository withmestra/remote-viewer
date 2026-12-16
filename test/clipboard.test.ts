// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest';
import { zstdCompressSync } from 'node:zlib';
import { clipboardMessage, clipboardText, incomingClipboardText, MAX_CLIPBOARD_BYTES, zstdDeclaredSize } from '../src/clipboard.js';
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

describe('clipboard limits against a hostile screen', () => {
  const e = (s: string) => ({ format: T, content: new TextEncoder().encode(s) });
  it('refuses a zstd frame that declares a window above the cap before decoding it', () => {
    // magic, descriptor (no single segment), window descriptor for 1 GiB (exponent 20 -> 2^30), then a block header for an empty last block
    const hostile = new Uint8Array([0x28, 0xb5, 0x2f, 0xfd, 0x00, 20 << 3, 0x01, 0x00, 0x00]);
    expect(zstdDeclaredSize(hostile)).toBe(2 ** 30);
    expect(clipboardText({ format: T, compress: true, content: hostile })).toBeNull();
  });
  it('a frame that declares a huge content size is refused too', () => {
    const hostile = new Uint8Array([0x28, 0xb5, 0x2f, 0xfd, 0xc0 | 0x20, 0, 0, 0, 0x40, 0, 0, 0, 0, 0x01, 0, 0]);
    expect(zstdDeclaredSize(hostile)).toBeGreaterThan(MAX_CLIPBOARD_BYTES);
    expect(clipboardText({ format: T, compress: true, content: hostile })).toBeNull();
  });
  it('reads only the first text entry: many entries cost no more than one', () => {
    const list = Array.from({ length: 5000 }, (_, i) => e(`entry ${i}`));
    expect(incomingClipboardText({ multi_clipboards: { clipboards: list } })).toBe('entry 0');
  });
  it('entries together above the cap are refused, even when each is under it', () => {
    const big = { format: T, content: new Uint8Array(MAX_CLIPBOARD_BYTES / 2 + 1).fill(97) };
    expect(incomingClipboardText({ multi_clipboards: { clipboards: [big, big] } })).toBeNull();
  });
  it('ordinary compressed text still reads', () => {
    expect(clipboardText({ format: T, compress: true, content: new Uint8Array(zstdCompressSync(Buffer.from('hello hello hello'))) })).toBe('hello hello hello');
  });
});
