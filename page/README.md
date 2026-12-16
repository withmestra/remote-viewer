# The hosted viewer page

A static page that opens a remote session from a link: `index.html`, `viewer.js` (the engine and the page in one file), `viewer.css`,
`theme.css`, `config.json`. No framework, no third-party request, no analytics. The link is read once from the URL fragment and removed
before anything else runs. The contract with the page that starts sessions is in `docs/hosted-page-contract.md`.

```
npm run page            # builds dist-page/ with page/config.example.json and the neutral theme
node scripts/build-page.mjs --config my-config.json --theme my-theme.css --theme-files my-theme-dir --out dist-page
node page/headers.mjs my-config.json      # the response headers to serve it with (CSP, Referrer-Policy, ...)
npm run e2e:shots       # every state at 1280 and 390, light and dark, axe WCAG 2.2 AA on each (needs Chrome, ffmpeg, axe-core: AXE_JS=...)
npm run e2e:perf        # page load to first frame against the local fake host
```

## Configuration (`config.json`)

Whoever serves the page sets it; a link can never change it. `relays` is the allow-list: a link may only select an entry by its relay
URL; the id-server address and key always come from the entry. `product`, `operator`, `logo`, `logoDark` and `links` are the name and
the source and licence links shown on the page. See the contract, section 4.

## Theme (`theme.css`)

Colours, fonts and corner radius only, through `--rv-*` custom properties (see the file: it lists every one, light and dark). The page
has no brand of its own. To rebrand, replace `theme.css` (and add `fonts` and a logo through `config.json`) at build time; nothing in the page's
CSS or code holds a colour. Fonts must be same-origin files (the CSP has `font-src 'self'`).

## Serving

Static files at `/`, with exactly the headers `page/headers.mjs` prints for the config (the CSP's `connect-src` is `'self'` plus the
relay origins; no inline script or style is used, so none is allowed). `page/check-caddy.mjs Caddyfile config.json` checks a Caddyfile against it.
Pages are `Cache-Control: no-cache`. Serve it on its own origin, never one that holds anything else.
