// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
// @ts-expect-error plain .mjs
import { csp, headersFor, headersFile, toCaddy, toNetlify } from '../../page/headers.mjs';

const cfg = { relays: [{ idUrl: 'wss://a.example/ws/id', relayUrl: 'wss://a.example/ws/relay' }, { idUrl: 'wss://b.example:8443/ws/id', relayUrl: 'wss://b.example:8443/ws/relay' }] };
describe('headers and markup', () => {
  it('connect-src is self and the configured relay origins, nothing else', () => {
    const c = csp(cfg) as string;
    expect(c).toContain("connect-src 'self' wss://a.example wss://b.example:8443;");
    expect(c).toContain("frame-ancestors 'none'"); expect(c).toContain("default-src 'none'"); expect(c).toContain("script-src 'self';"); expect(c).toContain("style-src 'self';");
    expect(c).not.toMatch(/unsafe-|\*|https?:/);
  });
  it('referrer policy, nosniff and no framing', () => {
    const h = headersFor(cfg) as Record<string, string>;
    expect(h['Referrer-Policy']).toBe('no-referrer'); expect(h['X-Content-Type-Options']).toBe('nosniff');
    expect(h['Strict-Transport-Security']).toMatch(/^max-age=\d{7,}; includeSubDomains$/);
  });
  it('the page has no inline script or style, no external origin and no event-handler attributes', () => {
    const html = readFileSync(new URL('../../page/index.html', import.meta.url), 'utf8');
    expect(html).not.toMatch(/<script(?![^>]*\bsrc=)/); expect(html).not.toMatch(/<style|\sstyle=|\son[a-z]+=/);
    expect(html).not.toMatch(/(src|href)="https?:/);
    expect(html).toContain('<meta name="referrer" content="no-referrer">');
    const css = readFileSync(new URL('../../page/viewer.css', import.meta.url), 'utf8') + readFileSync(new URL('../../page/theme.css', import.meta.url), 'utf8');
    expect(css).not.toMatch(/url\(|@import|https?:/);
  });
  it('the page code writes no markup from data and sets no handler attributes', () => {
    for (const f of ['view', 'main']) {
      const src = readFileSync(new URL(`../../page/src/${f}.ts`, import.meta.url), 'utf8');
      expect(src, f).not.toMatch(/\.innerHTML\s*=(?!\s*ICONS)|outerHTML|insertAdjacentHTML|document\.write|setAttribute\('on/);
    }
  });
  it('the shipped theme names no brand and no font file', () => {
    const t = readFileSync(new URL('../../page/theme.css', import.meta.url), 'utf8');
    expect(t).not.toMatch(/mestra|inter\b|rustdesk/i);
  });
  it('the machine-readable list holds every header, and the Caddy and Netlify forms come from it', () => {
    const f = headersFile(cfg) as { headers: { name: string; value: string }[] };
    expect(f.headers.map((h) => h.name)).toEqual(expect.arrayContaining(['Content-Security-Policy', 'Strict-Transport-Security', 'Referrer-Policy', 'X-Content-Type-Options', 'Cache-Control']));
    expect(Object.fromEntries(f.headers.map((h) => [h.name, h.value]))).toEqual(headersFor(cfg));
    for (const h of f.headers) { expect(toCaddy(f)).toContain(`${h.name} ${JSON.stringify(h.value)}`); expect(toNetlify(f)).toContain(`  ${h.name}: ${h.value}`); }
  });
});
