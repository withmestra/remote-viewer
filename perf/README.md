# perf: how fast is the remote connection

Opt-in harness (not part of `npm test`). It drives the real viewer bundle (`dist/remote-viewer.js`, build it first with
`npm run build`) in real Chrome against a real relay and host, and records what the viewer's own stats callback reports
(`t_connect_start, t_ws_open, t_signed_key, t_relay_paired, t_login, t_first_frame`, per-frame decode time and bytes).

## Run it (same command against any base URL)

```
fnm use && npm ci && npm run build
RD_HOST=<host id> RD_PASS=<password or ticket> RD_KEY=<hbbs public key, base64> \
RD_ID=ws://127.0.0.1:8099/ws/id RD_RELAY=ws://127.0.0.1:8099/ws/relay \
  node perf/run.mjs                      # results: perf/out/results.json
node perf/report.mjs perf/out/results.json   # prints the markdown tables
node perf/idle.mjs 60                    # idle host cost over ssh (read-only), see below
```

To measure another path, change only `RD_ID` and `RD_RELAY` (Sydney relay, tunnel, 4G hotspot). Impairment profiles
(`delay20/50/100`, `bw5/bw2`, `stall`) need a `ws://` base because the proxy is plain TCP; against a `wss://` base run
`PERF_PROFILES=baseline`, and put `perf/impair.mjs` (standalone: `--listen --target --delay --bw --stall`) or a real network
shaper in front instead.

Knobs: `PERF_N` (20, first-frame and input runs per profile), `PERF_FPS_N` (20, baseline 30 s + 30 s sessions),
`PERF_FPS_IMPAIRED_N` (5), `PERF_WINDOW_MS` (30000), `PERF_PROFILES` (comma list), `PERF_TESTS` (`first,fps,input`),
`PERF_OUT`, `RD_CHANNEL` (chrome).

## What it measures

1. **Click to first frame**, view and control: from the moment the page calls the loader (a fresh browser context each run,
   so the bundle is fetched, not cached) to the first decoded frame; plus each stage's timestamp.
2. **Frame rate and bitrate** over 30 s with no input, then 30 s while the pointer sweeps (moves only, never clicks or keys).
   Bitrate is the host's encoded video payload; fps counts decoded frames; max gap is the longest time between frames.
3. **Input latency**: `sendMouse` move in the page, to the host cursor change being seen. The host side is a PowerShell loop in
   a second (terminal) connection that prints the cursor position on every change; the terminal connection is never shaped.
   The read-back's own overhead is measured (round trip of a trivial command through the same terminal, `echoRtt`) and half of
   its p50 is subtracted for the "adjusted" figure; the loop's own tick (about 1-16 ms) is not removable and is stated.
4. **Impairment**: `perf/impair.mjs`, a TCP proxy between viewer and relay: fixed one-way delay, bandwidth cap per direction,
   and loss-like stalls (a freeze of the pipe, then a burst; no retransmit modelling).
5. **Idle host cost** (`perf/idle.mjs`): `typeperf`, `tasklist`, `wmic` over ssh with no session open; nothing else is run on the PC.

Picture latency (screen change to seen in the browser) needs a host-side visible change at a known time; the harness does not
cause one (mouse moves only), so it is not measured directly.

## Viewer capacity without a screen: `perf/local-rig.mjs`

`node perf/local-rig.mjs` (needs Chrome, ffmpeg and a built `dist/`) runs a fake host that streams a real H.264 stream
(ffmpeg `testsrc2`, no B-frames, key frame every 5 s) at an exact frame rate into the built bundle in real Chrome, and
reports over `RIG_SECONDS` (20): frames sent, decoded and **painted** per second, `requestAnimationFrame` rate, decode ms,
the longest gap, long tasks (main thread blocked over 50 ms) and bitrate. Knobs: `RIG_FPS` (`30,60`), `RIG_SIZE`
(`1920x1080`), `RIG_CRF` (30; lower is a higher bitrate), `RIG_SECONDS`, `RIG_OUT`. It measures what the viewer can sustain,
not what a screen sends: the host's own rate control decides that.
