// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest';
import { zstdCompressSync } from 'node:zlib';
import { clipboardMessage, clipboardText, incomingClipboardText, MAX_CLIPBOARD_BYTES, zstdDeclaredSize, zstdFrameSizes } from '../src/clipboard.js';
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
  // A small honest frame, then a frame that declares a window of 2^30 (empty last raw block): 10 + 9 = 19 bytes.
  const small = new Uint8Array(zstdCompressSync(Buffer.from('a')));
  const hostileFrame = (windowExp: number) => new Uint8Array([0x28, 0xb5, 0x2f, 0xfd, 0x00, windowExp << 3, 0x01, 0x00, 0x00]);
  const cat = (...a: Uint8Array[]) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let p = 0; for (const x of a) { o.set(x, p); p += x.length; } return o; };
  it('a hostile frame hidden behind a small one is refused (19 bytes)', () => {
    const m = cat(small, hostileFrame(20)); expect(m.length).toBe(19);
    expect(zstdFrameSizes(m)).toEqual([1, 2 ** 30]);
    expect(clipboardText({ format: T, compress: true, content: m })).toBeNull();
  });
  it('several frames with hostile ones late are refused (49 bytes: four small frames, then a 4 GiB window)', () => {
    const m = cat(small, small, small, small, hostileFrame(22)); expect(m.length).toBe(49);
    expect(clipboardText({ format: T, compress: true, content: m })).toBeNull();
    expect(zstdFrameSizes(cat(small, hostileFrame(24)))!.at(-1)).toBeGreaterThan(MAX_CLIPBOARD_BYTES);
  });
  it('skippable frames are stepped over, and two honest frames still read', () => {
    const skip = new Uint8Array([0x50, 0x2a, 0x4d, 0x18, 2, 0, 0, 0, 9, 9]);
    expect(zstdFrameSizes(cat(skip, small))).toEqual([1]);
    expect(clipboardText({ format: T, compress: true, content: cat(small, small) })).toBe('aa');
  });
  it('a truncated or reserved-block frame is refused', () => {
    expect(zstdFrameSizes(small.subarray(0, 8))).toBeNull();
    expect(zstdFrameSizes(new Uint8Array([0x28, 0xb5, 0x2f, 0xfd, 0x00, 0x00, 0x07, 0x00, 0x00]))).toBeNull();
  });
});
