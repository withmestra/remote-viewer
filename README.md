# remote-viewer

A browser viewer for [RustDesk](https://rustdesk.com)'s open protocol over WebSockets: it connects through a
self-hosted `hbbs`/`hbbr`, verifies the host's signed key against a pinned server key, decodes video with
WebCodecs onto a canvas, sends mouse and keyboard input, and moves clipboard text when the session allows it.
File transfer is an interface only so far (`src/files.ts`).
AGPL-3.0-only; see `NOTICE` for provenance.

## Use

Ship `dist/remote-viewer.js` as its own file and load it on demand (it is never compiled into the host app):

```js
const { connect, attachCanvasInput } = await import('/assets/remote-viewer.js');
const session = await connect({
  idUrl: 'wss://relay.example/ws/id', relayUrl: 'wss://relay.example/ws/relay',
  hostId: '<host-id>', serverKey: '<hbbs public key, base64>',
  ticket: async () => mintTicket(),    // a session ticket; a function is called again on every reconnect (tickets are single use)
  // password: '...',                  // or a password, for hosts that use one
  mode: 'control',                     // what the page asks for; a ticket without control, or screenHasInput: false, gives 'view'
  screenHasInput: true,                // false: the screen has no touch or keyboard, the session is viewing-only and says why
  canvas, onState: (s, err) => {}, onStats: (stats) => {},
  onCapabilities: (caps, banner) => {}, // what the session may do, and the one-line state to show
  onStall: (stalled) => {},            // data stopped arriving / resumed
});
attachCanvasInput(canvas, session);    // optional: pointer, wheel, keys, Ctrl+V clipboard hand-off, release on blur or hide
session.sendMouse({ type: 'move', x, y }); session.sendKey({ key: 'Enter', code: 'Enter', down: true });
session.sendSpecialKey('ctrl-alt-del'); // also 'alt-tab', 'windows', 'escape'
session.syncClipboard();                // send the local clipboard text (only when the ticket allows the clipboard)
session.capabilities; session.banner(); // { input, clipboard, file, notice, inputOffReason } and { kind, text, detail }
session.disconnect();
```

* **Codecs.** At start the viewer asks `VideoDecoder.isConfigSupported` for H.264, VP9 and AV1 (hardware first) and
  offers only those, H.264 first. H.265 and VP8 are never offered (browsers do not decode H.265 reliably, and the host
  picks it first when offered). No decodable codec: `NO_DECODER`, before the host is contacted.
* **Speed.** Both sockets and the codec probe start together; `/ws/relay` is open before hbbs answers.
  `onStats` carries `t_connect_start, t_ws_open, t_signed_key, t_relay_paired, t_login, t_first_frame`
  (`performance.now()` ms) and, per frame, the decode time. A slow decoder drops frames to the next key frame and asks
  the host for one (`refresh_video`). A dropped socket reconnects with jittered exponential backoff.
* **Tickets.** `ticket` is the session ticket (wire format versions 1 and 2: 195 or 196 characters, base64url). Its text goes in the
  login's password field as raw ASCII, not hashed; the screen verifies the signature, screen id, expiry and single use.
  The viewer only reads the permission and flag bits (view, control, shell; clipboard, file, notice) to choose its controls,
  and refuses a ticket it cannot read (`TICKET_INVALID`, nothing sent). The screen answers every ticket failure the same
  way (`TICKET_REFUSED`, never retried). The screen's own permission messages override the ticket's bits. A ticket given as
  plain text is single use, so a dropped connection ends the session; give a function to reconnect.
* **Viewing-only and notice-only.** `session.mode` is the mode in effect. Control is off when the page asked for view, the
  ticket lacks control, the screen has no touch or keyboard (`screenHasInput: false`) or the screen turned input off.
  `banner()` says which, in plain words, for the page to show.
* **Clipboard** is text only (plain or zstd-compressed from the screen), both ways, only when the ticket's clipboard flag is
  set and the session controls. `ClipboardBridge` lets a page supply its own source and sink. File transfer needs a
  `FileTransport` from the page (the screen admits it as its own connection); the session only gates it on the ticket flag.
* **Keyboard.** Named keys by control key, printable ASCII as `chr` down and up (hotkeys work), other text as typed
  text. Held keys are tracked by physical key and released on blur, hide, host permission loss and disconnect.
* **Stalls.** The screen sends a probe about once a second. No data for 2 s sets `stalled` (the page shows a waiting state);
  8 s drops the connection and reconnects with a fresh ticket. While waiting for a key frame the viewer keeps asking for
  one on a timer, and rebuilds a decoder that takes input but never answers. These are defences; a 600 ms link freeze was
  already survived without them (`perf/RESULTS.md`). The timer source is injectable (`clock`).
* **Security.** The host key must be signed by the pinned `serverKey` and the host identity by that key, both naming
  `hostId`; unsigned peers are refused (no unencrypted fallback). Queues and frame sizes are bounded. A password is
  hashed (`sha256(sha256(cred+salt)+challenge)`); a ticket is sent as itself over the encrypted channel. Neither is logged or put in an error.
* **Mouse offset.** On the Windows test host a move to (x, y) reads back as (x-1, y-1): a constant offset in the host's
  absolute mapping (measured through a terminal read-back). It is documented in `src/input.ts` and deliberately not compensated.
* **View vs control** is enforced by this viewer and by an option it sends in the login (`disable_keyboard`); both come
  from the customer's browser, so it is a courtesy, not a boundary, until the host enforces permissions itself.
* **Errors** are `ViewerError` with a `code`: `NO_DECODER UNREACHABLE TIMEOUT HOST_OFFLINE RATE_LIMITED REFUSED IDENTITY_INVALID PROTOCOL LIMIT LOGIN_FAILED TICKET_INVALID TICKET_REFUSED NO_PERMISSION CONNECTION_CLOSED DECODER CANCELLED`.

## Develop

```
fnm use && npm ci
npm test            # vitest: framing, crypto, login, codec choice, decoder, and a fake hbbs/hbbr/host
npm run typecheck
npm run build       # dist/remote-viewer.js (+ .sri, demo page); fails if the bundle has eval/require/node:
npm run demo        # http://127.0.0.1:8100/ (serves dist/ with a strict CSP)
node tools/demo-host.mjs   # demo page plus a fake host streaming an H.264 clip; prints URL and sample tickets (needs ffmpeg)
npm run proto       # regenerate src/proto.js from proto/*.proto
```

Opt-in run against a real relay and host (needs Google Chrome; not part of `npm test`):
`RD_HOST=<id> RD_PASS=<pw> RD_KEY=<serverKey> npm run integration` (view session, then a moves-only control session with the
real cursor read back through a terminal connection). Output in `.scratch/proof/`.

Viewer capacity without a screen (needs Chrome and ffmpeg): `node perf/local-rig.mjs` streams real H.264 from a fake host
at 30 and 60 fps into the built bundle and prints decoded and painted frame rates, decode time and main-thread load
(`perf/README.md`).

## Release

This repository's history must never be pushed or published: older commits hold private details. A release is the source archive `scripts/build-page.mjs` writes (a history-free export of the committed files), never the repository itself.
