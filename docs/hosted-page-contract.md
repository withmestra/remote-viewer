# Hosted viewer page: the link contract

This is the one contract between the page that starts a session (in the product that uses it: the screen's page) and the hosted viewer page in this repo
(`page/`). The reader is `page/src/link.ts`; `test/page/link.test.ts` runs the vectors at the end of this file.

## 1. The address

```
https://<viewer host>/#<fragment>
```

The page is served at `/` of its own origin (for a test deployment, for example `https://relay-test.example.org/`). Everything is in the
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

> This flat form is what a **test** deployment may accept (`allowUnsigned`, section 7.4). A production link is signed: it carries `ticket`, `details` and `sig`, and the fields below live inside the signed details (section 7).

| Name | Required | Value | Notes |
| --- | --- | --- | --- |
| `ticket` | yes | the session ticket exactly as the broker returns it: base64url, no padding, 195 or 196 characters | Single use. The page reads its permission bits and expiry only to choose the controls and to refuse an expired link without connecting; the host enforces it. |
| `host` | yes | the screen's id on the relay (`hostId` from the broker): 1 to 64 of `A-Z a-z 0-9 _ -` | |
| `mode` | yes | `view` or `control` | What the person asked for. A ticket without control, or a screen without input, makes the session view only whatever this says. |
| `hostKey` | **yes** | the host's pinned ed25519 public key: **base64url, no padding, exactly 43 characters** (32 bytes). This is the `hostKey` the broker returns for an installed screen (`base64.RawURLEncoding` of the key the host reported when installed) | **Required.** A link with no `hostKey`, an empty one (`hostKey=`) or a malformed one is refused ("This link isn't complete") before anything connects: without the pin, whoever can sign for an id on the relay could stand in the middle. (The engine in `src/` keeps it optional for other users; the page does not.) If the host that answers has another key, the page stops with "Stopped: this might not be your screen" and **never sends the ticket**. Compared with the ed25519 key the id server signed for that host id (the `pk` in its relay response); the host then proves it holds that key by signing its session key with it, which the engine also verifies, so a match here means the screen is the one pinned at install. Checked before the relay socket is used and before any login is sent. |
| `relay` | no | the relay's public relay URL (`relayUrl` from the broker), `wss://...` (`ws://` only for `localhost`, `127.0.0.1` or `[::1]`) | A **selector, not an address**. It must equal (ignoring one trailing `/`) the `relayUrl` of an entry in the page's own allow-list (`config.json`, section 4); otherwise the page refuses with "unknown connection point" and sends nothing. Absent: the page's default entry. |
| `session` | no | the server's session id (UUID) | Display and support only. |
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
`relay` selects, so a link can never both name a relay and say whom to trust there. (A server sends `relay=` from the relay's public relay address.)

The broker's start answer also has `idUrl`, `relayUrl`, `relayKey`: the page does not take the id server or key from the link
(section 2), so only `relayUrl` goes into `relay`, and `config.json`'s `relays` entry must match the relay the server is set up with
(`wss://<addr>/ws/id`, `wss://<addr>/ws/relay`, the key). Changing the relay means changing both. A link whose ticket expired more than 2 minutes ago is refused without
connecting (the allowance is for a fast laptop clock; the screen enforces the real expiry).

## 3. What the server side does when it makes a link

* Add `hostKey` (the broker's `hostKey`), and `ends`, `limit`, `name`, `org`, `approval`, `idle`, `back` as above. `session` is the session id.
* `viewerUrl` (the page's address) is the page's origin with `/` and no fragment.
* Open with `noopener`. Keep the "blocked tab" fallback.
* The page never calls the server: when the person presses End, or the page ends the session at `ends`/`idle`, it only disconnects from the screen. The server must close the session
  record from the host's report (otherwise the screen stays "in use"/`session_open` until the record times out).
* Nothing from the link is ever sent to the server by the page; the page does not call the server's API. End/cancel are the host's own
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

**Hosting.** The page is plain static files (`index.html`, `viewer.js`, `viewer.css`, `theme.css`, `config.json`, `source/`) that run on any static host, on their own origin, **apart from the relay**
(the page and the relay should not share a machine: whoever controls the web server can change the page). Nothing depends on Caddy or any server software. The only requirement is the set of response
headers in **`headers.json`**, which the build writes beside the page from `config.json` (the CSP's `connect-src` lists exactly the configured relay origins). The build also writes the same list as
`_headers` (Cloudflare Pages and Netlify format) and `headers.caddy`; a host that is configured by hand copies from `headers.json`, and `node page/check-caddy.mjs <Caddyfile> headers.json` holds a
Caddyfile to it (the test relay's Caddyfile is checked by its build script). The relay needs no change to serve a page elsewhere: the page's `connect-src` names the relay's `wss://` origin.

**Source and licences.** The build (`scripts/build-page.mjs`) refuses a dirty git tree, writes `source/viewer.tar.gz` (an export of the committed files the licence needs, no
git history), `source/LICENSES.txt` (the notice plus the full licence text of every bundled package and the icons) and, with `--host-repo`, the host source for **one exact
commit** under `source/host/<version>-<commit>.tar.gz` with its licence texts, and lists it in `links.hostBuilds`. The page calls the host source "exact" only when the screen reports the full commit it was built from and that commit equals a `hostBuilds` entry's. The host sends it in
`peer_info.platform_additions` (a JSON text) as `mestra_commit`: 40 lowercase hex digits, or the word `uncommitted` for a build made from uncommitted changes. `version` stays
plain (`1.5.5`), because peers read it as numbers. The page accepts nothing but 40 lowercase hex digits; `uncommitted`, a missing, short, upper-case or malformed value
is never exact, and the page then says plainly that it cannot confirm which source this screen runs, with a link to the published versions. The build also fails when the
archive holds a private address, ssh detail, key file or any name on the operator's private list (`--deny-names`).

## 5. Mapping of results

| What happens | What the page shows |
| --- | --- |
| no fragment, fresh open | "Nothing to open here" |
| no fragment after a reload or Back (the fragment was removed on purpose) | "This link has been used": a ticket is single use, so a new session has to be started from the screen's page |
| ticket's `expires` has passed | "This link has expired" (no connection made) |
| host key differs | "Stopped: this might not be your screen" (R-201), ticket not sent |
| host refuses the ticket and gives a reason (`Access refused: <word>`, below) | the reason's own plain title and instruction, no code |
| host refuses the ticket and gives no reason, or a word this page does not know | "The screen refused the session" (R-203, with the word when there is one): says the cause is unknown and lists the likely ones, nobody signed in at the PC first |
| the screen refused permission | "The screen did not allow it" |
| `approval` wait runs out | "Nobody answered at the screen" |
| host or relay unreachable / offline | "The screen didn't answer" (R-104) |
| the relay refuses for too many requests in a minute (a text reason, failure number 0) | "Please wait a minute" (R-105): too many attempts to connect in the last minute, perhaps by someone else; wait a minute and start a new session from the screen's page; never retried by the page |
| the host ends the session | "Ended at the screen or by <operator>", with the reason the screen gave; a host "Timeout" reads "The screen lost contact with you" |
| the link is not signed (and the config does not allow test links) | "This link isn't signed" (R-205) |
| the signature, origin or ticket binding fails | "Stopped: this link can't be trusted" (R-204), nothing connected |
| the connection drops mid-session | "The connection was lost" (R-310). A ticket cannot be reused, so there is no silent reconnect |
| `VideoDecoder`/WebCodecs missing | "This browser can't show the picture" |

### Refusal reasons

A host refuses a login with `LoginResponse.error` = `Access refused`, and a host that gives reasons adds one lower-case word: `Access refused: nouser`. The viewer reads it as
`ViewerError.reason` (only `^Access refused: [a-z]{1,24}$`; anything else is no reason) on a `TICKET_REFUSED`; an older host's bare text gives none, and an older viewer still
sees "refused". The host's own list is `docs/refusal-reasons.md` in the host repository; the page's table is `REFUSALS` in `page/src/state.ts`.

| Word | The page says |
| --- | --- |
| `used` | This link has already been used |
| `expired` | This link has expired |
| `clock` | The screen's clock is behind |
| `screen` | This link is for a different screen |
| `invalid` | The screen doesn't accept this link |
| `hold` | This screen is on hold |
| `busy` | The screen has too many links waiting |
| `nouser` | Nobody is signed in at the screen's PC |
| `noplayer` | The screen's Mestra Player isn't answering |
| `nonotice` | The screen couldn't show its notice |
| `ended` | The session ended as it started |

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

## 7. The signed details block (what makes the names and the host key trustworthy)

Everything in the fragment above is unsigned text: anyone who can mint a ticket on the same relay can write a link with their own `host`, `hostKey` and any
`name`, and a person would type a password into the wrong screen under a trusted name. So the server **signs the facts the page relies on**, the page verifies
them against public keys in its own `config.json` **before it opens any socket**, and only then shows a name as verified.

### 7.1 The link

A signed link carries exactly these fields, and the page reads nothing else from it (every other field, even a well-formed `host=` or `hostKey=`, is ignored):

| Name | Value |
| --- | --- |
| `ticket` | as in section 2 |
| `details` | base64url (no padding) of the UTF-8 bytes of the details JSON (7.2). The bytes are signed exactly as they travel; the page parses the bytes it verified, so key order and spacing are not rules. At most 6000 characters. |
| `sig` | base64url (no padding) of the 64-byte ed25519 signature (7.3): 86 characters |
| `kid` | optional: the id of the signing key in the page's `linkKeys` (a hint; without it every listed key is tried) |

### 7.2 The details (a JSON object)

| Key | Required | Meaning |
| --- | --- | --- |
| `v` | yes | the number `1` |
| `host` | yes | the screen's id on the relay, as section 2 |
| `hostKey` | yes | the host's pinned ed25519 public key, base64url, 43 characters (as section 2): signed, so an impostor cannot swap it |
| `relay` | yes | the relay's public relay address (`wss://.../ws/relay`), at most 300 characters; must still equal an entry of the page's allow-list |
| `mode` | yes | `view` or `control` |
| `origin` | yes | the viewer page's origin exactly as the browser reports it (`https://remote.example.org`, no path, no trailing slash): a link made for one viewer does not open on another |
| `ticketHash` | yes | base64url (no padding) of SHA-256 of the ticket's ASCII text: the block belongs to this ticket only |
| `name`, `org` | no | the screen's and organisation's names, shown as verified |
| `session` | no | the session id (UUID) |
| `ends` | no | Unix seconds: the session's hard end |
| `limit`, `idle`, `approval` | no | seconds: maximum length, idle limit, on-site approval wait (as section 2). `limit` and `idle` up to 86400, `approval` up to 600 |
| `back` | no | the return address: `https://`, at most 500 characters; still only used if its origin is in the page's `returnOrigins` |

Numbers are JSON integers. Unknown keys are ignored. Any required key missing or malformed, or any value over the limits above, refuses the whole link.

### 7.3 The signature

```
message   = UTF8("mestra-remote-link-v1") || 0x00 || detailsBytes
signature = Ed25519(secretKey, message)          // RFC 8032, pure Ed25519 (no prehash, no context)
```

The same key may also sign other things (tickets, shell tickets, host settings), each under its own domain string; `mestra-remote-link-v1` and the zero byte keep those uses apart, so a signature made for one purpose never verifies as another. In Go: `ed25519.Sign(priv, append([]byte("mestra-remote-link-v1\x00"), detailsBytes...))`
and `ed25519.Verify(pub, sameMessage, sig)`. The page uses `nacl.sign.detached`, which is the same function.

**What a signature proves.** That Mestra registered this name for this screen (and made this link for this ticket, mode and origin). It does not prove that the screen belongs to the person reading it: customers choose their own names, so one customer can send another a validly signed link to its own screen. The page shows the name as registered, not as proof of ownership.

**The test key.** The vectors in 7.5 use a seed that is published here, so anyone can sign with it. A release build refuses a config that lists it, or `allowUnsigned`.

### 7.4 The page's side (`config.json`)

```json
{ "linkKeys": [ { "id": "2026-12", "key": "<ed25519 public key, base64url, 43 characters>" } ] }
```

`linkKeys` is a list so a key can be rotated: add the new key, switch the server to it, remove the old one later. The page does these checks in this order and stops at the first failure
("Stopped: this link can't be trusted", R-204, nothing connected, nothing sent):

1. `sig` is 64 bytes and verifies over the message of 7.3 with at least one listed key (only the key named by `kid`, if given).
2. The details are UTF-8 JSON, `v` is `1`, every required key is present and well formed.
3. `origin` equals the page's own origin (`location.origin`).
4. `ticketHash` equals the hash of the `ticket` in this link.

Then the values in the details **replace** whatever else is in the link: the page connects to `host`, pins `hostKey`, picks the relay named by `relay` from its allow-list, and shows `name` and `org` as verified.

**Unsigned links.** A production `config.json` has `linkKeys` and **no** `allowUnsigned`; an unsigned link is refused ("This link isn't signed", R-205). A config with neither `linkKeys` nor
`"allowUnsigned": true` is refused as not set up. Only an explicit `"allowUnsigned": true` (a test setting, never for production) lets the old flat link of section 2 open, and then the bar shows
**"Unverified test link"** for the whole session and names are not claimed to be verified. Even a verified name sits beside what the screen reports about itself.

### 7.5 Fixed test vectors

Ed25519 is deterministic, so these are fixed. Signing key seed (hex, 32 bytes of 0x07):

```
0707070707070707070707070707070707070707070707070707070707070707
```

Public key (`linkKeys[0].key`, base64url):

```
6kpsY-KcUgq-9VB7Ey7F-ZVHdq6-vnuSQh7qaRRG0iw
```

The ticket and `hostKey` are the vectors of section 6; the viewer's origin is `https://remote.example.org`. `ticketHash` (SHA-256 of the section 6 ticket, base64url):

```
Nv5cPtmrkTySl-Zsb0rvQjoa8LsBlNpjEiIykLA75w8
```

Details JSON (exactly these bytes):

```
{"v":1,"host":"123456789","hostKey":"CQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQk","relay":"wss://remote.example.org/ws/relay","name":"Kingsway L1 lobby","org":"Harbour & Vine","mode":"control","session":"0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d","ends":1800003600,"limit":3600,"idle":600,"approval":60,"back":"https://app.example.org/screens/123","origin":"https://remote.example.org","ticketHash":"Nv5cPtmrkTySl-Zsb0rvQjoa8LsBlNpjEiIykLA75w8"}
```

`details` (base64url of those bytes):

```
eyJ2IjoxLCJob3N0IjoiMTIzNDU2Nzg5IiwiaG9zdEtleSI6IkNRa0pDUWtKQ1FrSkNRa0pDUWtKQ1FrSkNRa0pDUWtKQ1FrSkNRa0pDUWsiLCJyZWxheSI6IndzczovL3JlbW90ZS5leGFtcGxlLm9yZy93cy9yZWxheSIsIm5hbWUiOiJLaW5nc3dheSBMMSBsb2JieSIsIm9yZyI6IkhhcmJvdXIgJiBWaW5lIiwibW9kZSI6ImNvbnRyb2wiLCJzZXNzaW9uIjoiMGExYjJjM2QtNGU1Zi00YTZiLThjN2QtOWUwZjFhMmIzYzRkIiwiZW5kcyI6MTgwMDAwMzYwMCwibGltaXQiOjM2MDAsImlkbGUiOjYwMCwiYXBwcm92YWwiOjYwLCJiYWNrIjoiaHR0cHM6Ly9hcHAuZXhhbXBsZS5vcmcvc2NyZWVucy8xMjMiLCJvcmlnaW4iOiJodHRwczovL3JlbW90ZS5leGFtcGxlLm9yZyIsInRpY2tldEhhc2giOiJOdjVjUHRtcmtUeVNsLVpzYjBydlFqb2E4THNCbE5wakVpSXlrTEE3NXc4In0
```

`sig` (base64url, over `"mestra-remote-link-v1" || 0x00 || details bytes`):

```
eZjG9vv_Ijj0Y6HQdh6fjvT5gXKTlmnjVebLsuWyEYz2MjgsvMrErxXs1GQ9T38O6InvC5waOTkU3AbW_kchCw
```

The signed link (the fragment after `#`):

```
ticket=AgobLD1OX0prjH2eDxorPE2qqqqqu7tMzI3d7u7u7u7uASNFZ4mrTN6PASNFZ4mrzQMAAAAAa0nSAAAAAABrSdMsBwcHBwcHBwcHBwcHBwcHBwFU0KzAbkmut_UMvJoBHQx6lS3d1bnB2pgFPEdFMOtH9X1o_RL_7AM_joMbbiSYA3PZry1maJyCGXLhnvfRD8QK&details=eyJ2IjoxLCJob3N0IjoiMTIzNDU2Nzg5IiwiaG9zdEtleSI6IkNRa0pDUWtKQ1FrSkNRa0pDUWtKQ1FrSkNRa0pDUWtKQ1FrSkNRa0pDUWsiLCJyZWxheSI6IndzczovL3JlbW90ZS5leGFtcGxlLm9yZy93cy9yZWxheSIsIm5hbWUiOiJLaW5nc3dheSBMMSBsb2JieSIsIm9yZyI6IkhhcmJvdXIgJiBWaW5lIiwibW9kZSI6ImNvbnRyb2wiLCJzZXNzaW9uIjoiMGExYjJjM2QtNGU1Zi00YTZiLThjN2QtOWUwZjFhMmIzYzRkIiwiZW5kcyI6MTgwMDAwMzYwMCwibGltaXQiOjM2MDAsImlkbGUiOjYwMCwiYXBwcm92YWwiOjYwLCJiYWNrIjoiaHR0cHM6Ly9hcHAuZXhhbXBsZS5vcmcvc2NyZWVucy8xMjMiLCJvcmlnaW4iOiJodHRwczovL3JlbW90ZS5leGFtcGxlLm9yZyIsInRpY2tldEhhc2giOiJOdjVjUHRtcmtUeVNsLVpzYjBydlFqb2E4THNCbE5wakVpSXlrTEE3NXc4In0&sig=eZjG9vv_Ijj0Y6HQdh6fjvT5gXKTlmnjVebLsuWyEYz2MjgsvMrErxXs1GQ9T38O6InvC5waOTkU3AbW_kchCw
```

A Go implementation must produce the same `sig` from the seed and details bytes, and must see the page refuse each of these: the same link opened at origin `https://evil.example`; the same `details` and `sig`
with the last character of the ticket changed; one character of `details` changed; `sig` made without the domain string; a key list that does not contain the public key above.
`test/page/signed.test.ts` runs all of these against the page's reader.

## 8. Who applies which limit

| Limit | Control session | View session |
| --- | --- | --- |
| Maximum length (`limit` / `ends`) | the host ends it; the page also ends it at `ends` | the host ends it; the page also ends it at `ends` |
| Idle (`idle`) | the page applies it, and so does a host that supports the idle limit, in Control | **the page applies it**: the host cannot tell whether anyone is watching a View session |

A host without the idle limit enforces only the maximum length; the page applies idle in both modes either way, so the limit holds with any host.

The page's idle rule, in both modes: after `idle` seconds with no mouse, keyboard, touch or wheel activity **in the viewer tab**, it warns ("Still there?", in the last minute), offers "Stay connected", then
ends the session. Traffic from the screen never counts as activity, and a hidden tab counts as idle (it gets no input events). The limits run from the login, not from the first picture.
`test/` and `e2e/run.mjs fixes` ("Idle in View") prove it for View.

**A session ended at the screen.** When the host sends a close reason the page shows "Ended at the screen or by <operator>" with the reason the screen gave: this is an ending, not an error. A reason of
"Timeout" (the host's own receive timeout) reads "The screen lost contact with you". A socket that closes with no reason reads "The connection was lost" (R-310). The host's "End now" button on its notice
should therefore send a close reason (any text other than "Timeout"); no new code is needed on the page.
