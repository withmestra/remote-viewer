# Hosted viewer page: the link contract

This is the one contract between the page that starts a session (in Mestra: the screen's page) and the hosted viewer page in this repo
(`page/`). The reader is `page/src/link.ts`; `test/page/link.test.ts` runs the vectors at the end of this file.

## 1. The address

```
https://<viewer host>/#<fragment>
```

The page is served at `/` of its own origin (for the temporary test relay: `https://mestra-remote-test.fly.dev/`). Everything is in the
**fragment**, never the query, so no server, proxy or log sees it. The fragment is `application/x-www-form-urlencoded`
(`URLSearchParams` in the browser; `url.Values.Encode()` in Go; spaces may be `+` or `%20`). Open it with
`window.open(url, "_blank", "noopener")` (the page needs no `window.opener`).

The first thing the page does, before any other code runs, is `history.replaceState(null, "", pathname + search)`. The fragment is held in
memory only; it is never logged, stored or sent anywhere. The ticket goes to exactly one place: the host's login, inside the
encrypted channel, after the host's key has been checked.

**Browser history.** `replaceState` removes the fragment from the address bar, the page's own history entry and everything the page can read,
but **Chrome's browsing-history database can still keep the full `#ticket=...` address** from the moment the tab opened it (seen in a probe). The page
cannot prevent that. What limits the harm: a ticket is single use and expires after 5 minutes, so once the session has started the stored copy is
worthless; only a ticket from a start that was cancelled, never used, offline or refused is still valid for the rest of its 5 minutes. A hand-over by
`postMessage` from the opening page would avoid the address altogether; it is not part of this contract yet.

**A link opened in a tab that already shows the viewer.** The page listens for `hashchange`: it takes the new fragment and removes it from the address at once, ends any session in that tab, and starts again with the new link.

## 2. Fields

| Name | Required | Value | Notes |
| --- | --- | --- | --- |
| `ticket` | yes | the session ticket exactly as the broker returns it: base64url, no padding, 195 or 196 characters | Single use. The page reads its permission bits and expiry only to choose the controls and to refuse an expired link without connecting; the host enforces it. |
| `host` | yes | the screen's id on the relay (`hostId` from the broker): 1 to 64 of `A-Z a-z 0-9 _ -` | |
| `mode` | yes | `view` or `control` | What the person asked for. A ticket without control, or a screen without input, makes the session view only whatever this says. |
| `hostKey` | **yes** | the host's pinned ed25519 public key: **base64url, no padding, exactly 43 characters** (32 bytes). This is the `hostKey` the broker returns on the remote-install branch (`base64.RawURLEncoding` of the key the host reported when installed) | **Required.** A link with no `hostKey`, an empty one (`hostKey=`) or a malformed one is refused ("This link isn't complete") before anything connects: without the pin, whoever can sign for an id on the relay could stand in the middle. (The engine in `src/` keeps it optional for other users; the page does not.) If the host that answers has another key, the page stops with "Stopped: this might not be your screen" and **never sends the ticket**. Compared with the ed25519 key the id server signed for that host id (the `pk` in its relay response); the host then proves it holds that key by signing its session key with it, which the engine also verifies, so a match here means the screen is the one pinned at install. Checked before the relay socket is used and before any login is sent. |
| `relay` | no | the relay's public relay URL (`relayUrl` from the broker), `wss://...` (`ws://` only for `localhost`, `127.0.0.1` or `[::1]`) | A **selector, not an address**. It must equal (ignoring one trailing `/`) the `relayUrl` of an entry in the page's own allow-list (`config.json`, section 4); otherwise the page refuses with "unknown connection point" and sends nothing. Absent: the page's default entry. |
| `session` | no | the Mestra session id (UUID) | Display and support only. |
| `name` | no | the screen's name | Shown in the bar as **unverified text**: control, format and bidirectional characters are removed, whitespace is folded and it is cut to 80 characters. **The name is not proof of anything**: the link is not signed, so anyone who can make a valid link for their own screen can put any name on it. The page therefore shows, beside it, what the screen itself reports ("Screen reports: ..."). Do not rely on `name` or `org` to tell people which screen they are on until the broker signs them. |
| `org` | no | the organisation's name | As `name`. |
| `ends` | no | Unix seconds: when the session must end (`StartedAt + MaxLengthS`) | The page counts down to it, warns at 2 minutes and ends the session itself at zero ("Ended at the N minute limit"). |
| `limit` | no | the maximum session length in seconds | With `ends`, the timer reads `04:12 of 60:00`; without it, `55:48 left`. |
| `idle` | no | seconds of no input in this page after which the page ends the session | Warns 60 s before. Input means pointer, key or wheel in the page. |
| `approval` | no | seconds someone at the screen has to press Allow (the org's on-site approval wait; 60), 0 or absent when there is no approval step | Shows "Waiting for someone at the screen" with a countdown, and waits that long for the login. No answer: "Nobody answered". |
| `back` | no | an `https://` URL to return to | Used for "Back to the screen's page" only if its origin is in the page's `returnOrigins`; otherwise that button closes the tab. |
| `v` | no | `1` | Contract version. Any other value refuses the link. |

Rules: a known field that is malformed refuses the whole link ("This link isn't complete", code R-001) and nothing is connected. Unknown
fields are ignored (so the contract can grow). A duplicate field: the first one wins.

**What the link never carries:** the id server's address and the id server's public key. They come from the page's allow-list entry that
`relay` selects, so a link can never both name a relay and say whom to trust there. (Mestra today sends `relay=` from `relayUrl`;
that stays valid.)

The broker's start answer (`remote-install` branch) also has `idUrl`, `relayUrl`, `relayKey`: the page does not take the id server or key from the link
(section 2), so only `relayUrl` goes into `relay`, and `config.json`'s `relays` entry must match what the server's `MESTRA_REMOTE_RELAY_ADDR` / `MESTRA_REMOTE_RELAY_KEY`
make (`wss://<addr>/ws/id`, `wss://<addr>/ws/relay`, the key). Changing the relay means changing both. A link whose ticket expired more than 2 minutes ago is refused without
connecting (the allowance is for a fast laptop clock; the screen enforces the real expiry).

## 3. Changes the Mestra side makes (`viewerLink`, `remoteApi.ts`)

* Add `hostKey` (broker response `hostKey`), and `ends`, `limit`, `name`, `org`, `approval`, `idle`, `back` as above. `session` is the session id.
* `viewerUrl` (the page's address) is the page's origin with `/` and no fragment.
* Open with `noopener`. Keep the "blocked tab" fallback.
* The page never calls Mestra: when the person presses End, or the page ends the session at `ends`/`idle`, it only disconnects from the screen. Mestra must close the session
  record from the host's report (otherwise the screen stays "in use"/`session_open` until the record times out).
* Nothing from the link is ever sent to Mestra by the page; the page does not call the Mestra API. End/cancel are the host's own
  disconnect (the session record ends when the host reports it).

## 4. The page's own configuration (`config.json`, next to `index.html`)

Set by whoever serves the page, never by a link:

```json
{
  "product": "Name shown in the licence card",
  "operator": "the service",
  "relays": [{ "idUrl": "wss://.../ws/id", "relayUrl": "wss://.../ws/relay", "serverKey": "<hbbs public key, base64, 32 bytes>" }],
  "defaultRelay": 0,
  "returnOrigins": ["https://app.example.org"],
  "links": { "viewerSource": "", "viewerLicences": "", "hostSource": "", "hostLicences": "", "support": "" }
}
```

The server's CSP `connect-src` must list the same relay origins (and nothing else): `page/headers.mjs` (`node page/headers.mjs config.json` prints every header, including `Strict-Transport-Security`). The page refuses to connect to a relay that is
not in `relays`, and the browser would refuse it anyway. A relay URL may be `ws://` only for `localhost`, `127.0.0.1` or `[::1]`.

**Source and licences.** The build (`scripts/build-page.mjs`) refuses a dirty git tree, writes `source/viewer.tar.gz` (an export of the committed files the licence needs, no
git history), `source/LICENSES.txt` (the notice plus the full licence text of every bundled package and the icons) and, with `--host-repo`, the host source for **one exact
commit** under `source/host/<version>-<commit>.tar.gz` with its licence texts, and lists it in `links.hostBuilds`. The page shows the host source only when the version the
screen reports matches a `hostBuilds` entry (with its commit); otherwise it says plainly that this page does not hold that version's source. The build also fails when the
archive holds a private address, ssh detail, key file or any name on the operator's private list (`--deny-names`).

## 5. Mapping of results

| What happens | What the page shows |
| --- | --- |
| no fragment, fresh open | "Nothing to open here" |
| no fragment after a reload or Back (the fragment was removed on purpose) | "This link has been used": a ticket is single use, so a new session has to be started from the screen's page |
| ticket's `expires` has passed | "This link has expired" (no connection made) |
| host key differs | "Stopped: this might not be your screen" (R-201), ticket not sent |
| host refuses the ticket (used, expired, wrong screen) | "This link has been used" |
| someone at the screen pressed Don't allow | "The screen said no" |
| `approval` wait runs out | "Nobody answered at the screen" |
| host or relay unreachable / offline | "The screen didn't answer" (R-104) |
| the host ends the session | "Ended at the screen or by <operator>" |
| the connection drops mid-session | "The connection was lost" (R-310). A ticket cannot be reused, so there is no silent reconnect |
| `VideoDecoder`/WebCodecs missing | "This browser can't show the picture" |

## 6. Test vectors

All use the test signing key in `test/ticketHelper.ts`; the ticket is a real-shaped v2 ticket (control + view, clipboard flag).

Ticket (`ticket`, 196 characters):

```
AgobLD1OX0prjH2eDxorPE2qqqqqu7tMzI3d7u7u7u7uASNFZ4mrTN6PASNFZ4mrzQMAAAAAa0nSAAAAAABrSdMsBwcHBwcHBwcHBwcHBwcHBwFU0KzAbkmut_UMvJoBHQx6lS3d1bnB2pgFPEdFMOtH9X1o_RL_7AM_joMbbiSYA3PZry1maJyCGXLhnvfRD8QK
```

Host key (`hostKey`; 32 bytes of 0x09):

```
CQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQk
```

Minimal link (the fragment after `#`):

```
ticket=AgobLD1OX0prjH2eDxorPE2qqqqqu7tMzI3d7u7u7u7uASNFZ4mrTN6PASNFZ4mrzQMAAAAAa0nSAAAAAABrSdMsBwcHBwcHBwcHBwcHBwcHBwFU0KzAbkmut_UMvJoBHQx6lS3d1bnB2pgFPEdFMOtH9X1o_RL_7AM_joMbbiSYA3PZry1maJyCGXLhnvfRD8QK&host=123456789&mode=view&hostKey=CQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQk
```

Full link (the fragment after `#`):

```
ticket=AgobLD1OX0prjH2eDxorPE2qqqqqu7tMzI3d7u7u7u7uASNFZ4mrTN6PASNFZ4mrzQMAAAAAa0nSAAAAAABrSdMsBwcHBwcHBwcHBwcHBwcHBwFU0KzAbkmut_UMvJoBHQx6lS3d1bnB2pgFPEdFMOtH9X1o_RL_7AM_joMbbiSYA3PZry1maJyCGXLhnvfRD8QK&host=123456789&mode=control&relay=wss%3A%2F%2Fremote.example.org%2Fws%2Frelay&hostKey=CQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQk&session=0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d&name=Kingsway%20L1%20lobby&org=Harbour%20%26%20Vine&ends=1800003600&limit=3600&idle=600&approval=60&back=https%3A%2F%2Fapp.example.org%2Fscreens%2F123
```

Decoded full link: `mode=control`, `relay=wss://remote.example.org/ws/relay`, `session=0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d`,
`name=Kingsway L1 lobby`, `org=Harbour & Vine`, `ends=1800003600`, `limit=3600`, `idle=600`, `approval=60`, `back=https://app.example.org/screens/123`.

Refused (each gives "This link isn't complete" and no connection): no `ticket`; `ticket` of the wrong length or with `=` padding; `host=a/b`;
`mode=shell`; no `mode`; `relay=https://x`; no `hostKey`; `hostKey=` (empty); `hostKey=AAAA`; `hostKey` with `=` padding; `v=2`; `session=nope`; `ends=-5`; `back=http://a.b/`.
