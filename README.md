# remote-viewer

A browser viewer for [RustDesk](https://rustdesk.com)'s open protocol over WebSockets: it connects through a
self-hosted `hbbs`/`hbbr`, verifies the host's signed key against a pinned server key, decodes video with
WebCodecs onto a canvas and sends mouse and keyboard input. No clipboard, no file transfer.
AGPL-3.0-only; see `NOTICE` for provenance.

## Use

Ship `dist/remote-viewer.js` as its own file and load it on demand (it is never compiled into the host app):

```js
const { connect, attachCanvasInput } = await import('/assets/remote-viewer.js');
const session = await connect({
  idUrl: 'wss://relay.example/ws/id', relayUrl: 'wss://relay.example/ws/relay',
  hostId: '<host-id>', serverKey: '<hbbs public key, base64>',
  ticket: '<opaque string>',          // or password; a function is called again on every reconnect
  mode: 'view',                        // 'view' sends no input and asks the host to ignore it; 'control'
  canvas, onState: (s, err) => {}, onStats: (stats) => {},
});
attachCanvasInput(canvas, session);    // optional: pointer, wheel and keys; { movesOnly: true } for moves only
session.sendMouse({ type: 'move', x, y }); session.sendKey({ key: 'Enter', down: true });
session.disconnect();
```

* **Codecs.** At start the viewer asks `VideoDecoder.isConfigSupported` for H.264, VP9 and AV1 (hardware first) and
  offers only those, H.264 first. H.265 and VP8 are never offered (browsers do not decode H.265 reliably, and the host
  picks it first when offered). No decodable codec: `NO_DECODER`, before the host is contacted.
* **Speed.** Both sockets and the codec probe start together; `/ws/relay` is open before hbbs answers.
  `onStats` carries `t_connect_start, t_ws_open, t_signed_key, t_relay_paired, t_login, t_first_frame`
  (`performance.now()` ms) and, per frame, the decode time. A slow decoder drops frames to the next key frame and asks
  the host for one (`refresh_video`). A dropped socket reconnects with jittered exponential backoff.
* **Security.** The host key must be signed by the pinned `serverKey` and the host identity by that key, both naming
  `hostId`; unsigned peers are refused (no unencrypted fallback). Queues and frame sizes are bounded. The credential is
  hashed (`sha256(sha256(cred+salt)+challenge)`) and never logged or put in an error.
* **Mouse offset.** On the Windows test host a move to (x, y) reads back as (x-1, y-1): a constant offset in the host's
  absolute mapping (measured through a terminal read-back). It is documented in `src/input.ts` and deliberately not compensated.
* **View vs control** is enforced by this viewer and by an option it sends in the login (`disable_keyboard`); both come
  from the customer's browser, so it is a courtesy, not a boundary, until the host enforces permissions itself.
* **Errors** are `ViewerError` with a `code`: `NO_DECODER UNREACHABLE TIMEOUT HOST_OFFLINE REFUSED IDENTITY_INVALID PROTOCOL LIMIT LOGIN_FAILED NO_PERMISSION CONNECTION_CLOSED DECODER CANCELLED`.

## Develop

```
fnm use && npm ci
npm test            # vitest: framing, crypto, login, codec choice, decoder, and a fake hbbs/hbbr/host
npm run typecheck
npm run build       # dist/remote-viewer.js (+ .sri, demo page); fails if the bundle has eval/require/node:
npm run demo        # http://127.0.0.1:8100/ (serves dist/ with a strict CSP)
npm run proto       # regenerate src/proto.js from proto/*.proto
```

Opt-in run against a real relay and host (needs Google Chrome; not part of `npm test`):
`RD_HOST=<id> RD_PASS=<pw> RD_KEY=<serverKey> npm run integration` (view session, then a moves-only control session with the
real cursor read back through a terminal connection). Output in `.scratch/proof/`.
