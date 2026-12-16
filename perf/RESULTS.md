# Remote viewer performance results

Date: 2026-12-16 (Sydney), measured 13:16-14:27 AEDT. Run by `node perf/run.mjs` (see README.md).

## What this is, and is not

LAN only: Chrome 159 (headless, on the Mac) -> hbbs/hbbr on the same Mac (127.0.0.1) -> test PC over the LAN. It shows the viewer's own
cost (bundle, handshake, decode) and the host's encode and input path with a near-zero network. It does **not** show Sydney, the
Cloudflare tunnel, TLS, or 4G. The impairment profiles are a TCP proxy (delay, bandwidth cap, stalls) in front of the relay: a model,
not a real poor link (no packet loss or retransmit behaviour, no jitter).

## Host

- PC: Intel NUC7i5BNH, Core i5-7260U 2.20 GHz (4 logical), 8 GB, Windows 10 IoT Enterprise LTSC 19044, RustDesk host (test PC ID 295744674).
- Codec chosen: H.264 (`avc1.640033`, High profile), remote screen 1024x768. The viewer never offers H.265.
- Content: whatever the kiosk was showing. It sends about 20.8 fps and only 35-50 kbps whether or not the pointer moves, so the picture is
  low-motion and the bandwidth caps (5 and 2 Mbps) never came near binding. Static and sweep windows differ only slightly (sweep is lower).
- Note: another session ran short read-only PowerShell commands on the PC between about 13:00 and 13:15 Sydney. All runs here started
  at 13:16 or later, and the idle-cost samples were taken at 14:26. Earlier smoke runs (not reported) fell inside that window.

## Results (all times ms; p50 / p95 / max)

Counts: click-to-first-frame and input latency N=20 per profile and mode; frame-rate sessions N=20 at baseline, N=5 per impaired
profile (each session 30 s static + 30 s pointer sweep, moves only).

### Click to first frame (ms, p50 / p95 / max)

| profile | view | control | n ok (view/control) |
|---|---|---|---|
| baseline | 251 / 318 / 353 | 233 / 245 / 247 | 20/20 (failed 0/0) |

### Per-stage time since the previous stage (ms, p50 / p95 / max), baseline view

| stage | ms |
|---|---|
| bundle import | 9.7 / 10.5 / 10.5 |
| t_ws_open | 1.7 / 2.3 / 3.0 |
| t_signed_key | 23.2 / 35.1 / 46.8 |
| t_relay_paired | 11.0 / 52.7 / 54.1 |
| t_login | 28.9 / 46.6 / 54.3 |
| t_first_frame | 159.9 / 242.1 / 259.1 |

### Frame rate and bitrate (30 s windows; p50 / p95 / max across sessions)

| profile | window | fps | kbps | decode ms (all frames) | longest gap ms | sessions with a gap >500 ms | sessions |
|---|---|---|---|---|---|---|---|
| baseline | static | 20.8 / 21.0 / 21.0 | 47 / 49 / 50 | 0.8 / 1.5 / 5.4 | 155 / 204 / 221 | 0 | 20 |
| baseline | sweep | 20.8 / 20.9 / 20.9 | 36 / 38 / 40 | 0.8 / 1.5 / 5.3 | 156 / 168 / 198 | 0 | 20 |

### Input latency (ms, p50 / p95 / max)

| profile | raw | adjusted | read-back echo RTT | n (missed) |
|---|---|---|---|---|
| baseline | 44 / 50 / 50 | 14 / 20 / 20 | 60 / 102 / 120 | 20 (0) |

### Impaired profiles (same measures)

### Click to first frame (ms, p50 / p95 / max)

| profile | view | control | n ok (view/control) |
|---|---|---|---|
| delay20 | 441 / 475 / 510 | 446 / 470 / 473 | 20/20 (failed 0/0) |
| delay50 | 736 / 766 / 797 | 736 / 758 / 759 | 20/20 (failed 0/0) |
| delay100 | 1231 / 1268 / 1287 | 1248 / 1321 / 1384 | 20/20 (failed 0/0) |
| bw5 | 258 / 406 / 424 | 285 / 432 / 437 | 20/20 (failed 0/0) |
| bw2 | 336 / 446 / 462 | 326 / 372 / 392 | 20/20 (failed 0/0) |
| stall | 243 / 315 / 325 | 233 / 260 / 292 | 20/20 (failed 0/0) |

### Frame rate and bitrate (30 s windows; p50 / p95 / max across sessions)

| profile | window | fps | kbps | decode ms (all frames) | longest gap ms | sessions with a gap >500 ms | sessions |
|---|---|---|---|---|---|---|---|
| delay20 | static | 20.8 / 20.9 / 21.0 | 47 / 49 / 49 | 0.8 / 2.0 / 5.6 | 156 / 200 / 204 | 0 | 5 |
| delay20 | sweep | 20.8 / 20.9 / 20.9 | 36 / 38 / 38 | 0.9 / 2.1 / 6.0 | 156 / 158 / 158 | 0 | 5 |
| delay50 | static | 20.8 / 20.9 / 20.9 | 47 / 49 / 49 | 0.8 / 1.4 / 3.6 | 154 / 156 / 156 | 0 | 5 |
| delay50 | sweep | 20.8 / 20.9 / 20.9 | 36 / 38 / 38 | 0.8 / 1.8 / 5.6 | 156 / 157 / 158 | 0 | 5 |
| delay100 | static | 20.7 / 20.8 / 20.8 | 45 / 47 / 47 | 0.8 / 1.0 / 3.2 | 155 / 158 / 158 | 0 | 5 |
| delay100 | sweep | 20.8 / 20.9 / 20.9 | 34 / 36 / 36 | 0.8 / 1.4 / 2.6 | 155 / 157 / 157 | 0 | 5 |
| bw5 | static | 20.9 / 20.9 / 20.9 | 47 / 48 / 48 | 0.9 / 1.7 / 6.5 | 155 / 165 / 168 | 0 | 5 |
| bw5 | sweep | 20.8 / 20.9 / 20.9 | 36 / 37 / 37 | 0.9 / 1.7 / 7.5 | 156 / 196 / 205 | 0 | 5 |
| bw2 | static | 20.8 / 20.8 / 20.8 | 47 / 48 / 48 | 0.8 / 1.4 / 3.8 | 171 / 206 / 209 | 0 | 5 |
| bw2 | sweep | 20.8 / 20.9 / 20.9 | 36 / 38 / 38 | 0.8 / 1.1 / 14.2 | 157 / 173 / 176 | 0 | 5 |

### Input latency (ms, p50 / p95 / max)

| profile | raw | adjusted | read-back echo RTT | n (missed) |
|---|---|---|---|---|
| delay20 | 45 / 72 / 74 | 14 / 41 / 43 | 62 / 90 / 103 | 20 (0) |
| delay50 | 77 / 98 / 103 | 47 / 69 / 74 | 59 / 67 / 74 | 20 (0) |
| delay100 | 137 / 203 / 242 | 107 / 173 / 212 | 61 / 74 / 82 | 20 (0) |
| bw5 | 43 / 47 / 49 | 13 / 17 / 19 | 61 / 84 / 86 | 20 (0) |
| bw2 | 42 / 47 / 47 | 12 / 17 / 17 | 60 / 77 / 79 | 20 (0) |


Profiles: `delay20/50/100` = that many ms added each way; `bw5`/`bw2` = 5 / 2 Mbit/s cap each way; `stall` = the pipe freezes for 600 ms
about every 3 s (0.5-1.5x jitter) both ways.

**stall profile (superseded: see "The `stall` profile: a harness fault" below; the freeze came from the proxy reordering bytes, not from the viewer):** click-to-first-frame was normal (243 ms p50, 20/20). The 30 s sessions did not survive: the picture froze
(0-1.2 fps; 0 fps while sweeping, longest gap 30 s) and the input run failed with `CONNECTION_CLOSED` (twice). That is a real
finding about the viewer (it does not recover from a 600 ms freeze of the link), but the stall model is crude (it also freezes the
WebSocket ping path); treat it as "needs a proper loss test over a real shaped link", and a bug to look at, not a quantified result.

### Idle host cost (no session open, 60 s at 1 Hz, `typeperf`, read-only)

| counter | p50 | p95 | max |
|---|---|---|---|
| rustdesk service CPU (%), the two main instances | 0.0 | 1.6 | 3.1 |
| rustdesk third instance CPU (%) | 0.0 | 0.0 | 0.0 |
| rustdesk private working set, 3 processes | 2.0 MB + 1.2 MB + 27.7 MB (flat) | | |
| tasklist memory, 3 processes | 16.5 MB (service), 56.5 MB (console), 2.2 MB | | |
| whole PC CPU (%) | 1.9 | 39.3 | 53.2 (other software on the PC, not RustDesk) |

## Against the proposed targets (plan 5c)

| Target | Result | Verdict |
|---|---|---|
| Click to first frame < 2 s p95 | LAN: view 251 / 318 ms, control 233 / 245 ms (p50 / p95). With 100 ms each way: 1.27-1.32 s p95. Stage cost is mostly host: login to first frame about 160 ms p50. | Pass on LAN; pass with 100 ms one-way (about 200 ms RTT); Sydney/tunnel/4G not measured |
| Picture latency < 150 ms p50 | Needs a host-side visible change at a known time; only mouse moves are allowed. Decode takes 0.8 ms p50, 1.5 ms p95. | Not measurable here |
| Input latency < 100 ms p50 | Raw 44 ms p50 (50 p95) on LAN; adjusted 14 ms. 20 ms one-way 45 raw, 50 ms 77, 100 ms 137 raw (above 100). | Pass on LAN and up to about 50 ms one-way; fails at 100 ms one-way |
| 30 fps steady | 20.8 fps, no gaps over 500 ms (longest 221 ms) at baseline and in every delay and bandwidth profile. The host sends about 21 fps (its own default), not 30. | Fail as written (21 fps; the viewer asks for custom_fps by default); stalls over 500 ms: pass except the stall profile, which freezes |

## Caveats on the input-latency numbers

Raw = viewer `sendMouse` to the read-back line arriving on the Mac. It includes the terminal's host-to-Mac path and the PowerShell
loop's tick (about 1-16 ms), so it overstates the true input effect. The read-back's own overhead was measured as the round trip of a
trivial command through the same terminal (60 ms p50, 102 p95), which includes PowerShell parsing, so "adjusted" (raw minus half of that
p50) is a lower-ish estimate and "raw" is the conservative one. The terminal connection is never shaped, so the delay profiles shape only
the viewer path. The host maps a move to (x-1, y-1); matches allow 2 px. Input latency measures the cursor on the host, not a pixel change.

## Viewer capacity (no screen), 16 Dec, M-series Mac, headless Chrome, other jobs running on the machine

`perf/local-rig.mjs`: a fake host streams real H.264 at an exact rate into the bundle; 10 to 20 s windows.

| stream | sent fps | decoded fps | painted fps | decode ms p50 / p95 | longest gap | long tasks |
| --- | --- | --- | --- | --- | --- | --- |
| 1080p, 30 fps, 4.7 Mbit/s | 30.0 | 30.0 | 30.0 | 1.3 / 1.5 | 36 ms | 0 |
| 1080p, 60 fps, 6.3 Mbit/s | 60.1 | 60.1 | 59.4 | 1.1 / 1.3 | 21 ms | 0 |
| 4K, 30 fps, 49 Mbit/s | 30.0 | 30.1 | 30.1 | 4.2 / 4.5 | 37 ms | 0 |
| 4K, 60 fps, 83 Mbit/s | 60.0 | 60.1 | 44 to 60 (three runs: 43.9, 60.1, 49.4) | 3.9 / 4.1 | 22 ms | 0 |

What it says: the decode and paint path is not what holds the real screen at 20.8 fps. It sustains 30 fps at 1080p and 4K
and 60 fps at 1080p with no long tasks and about 1 to 4 ms decode; only 4K at 60 fps and 83 Mbit/s shows paint loss, and that
swings between runs (the machine was shared), so it is not a number to quote. **Why the real screen sends 20.8 fps is not
explained.** The rate does not move with delay or bandwidth (every profile above), which looks like fixed timing on the
host (about 48 ms per frame) rather than the delay-driven rate control; that is a hypothesis, not a finding. The host's QoS
code (`video_qos.rs`) starts at 15 fps, can step up past 20 on good delay samples, and is capped by the `custom_fps` the viewer
asks for (30 by default), so it does not by itself explain a ceiling at 20.8. Untested levers, for when the test PC is free:
`fps: 60` and `quality` (the code's "normal" rate differs by quality: Low 24, Balanced 20, Best 16), and the host's
`qos_trace` log lines to see what it decides. Trying a canvas context with `{ alpha: false, desynchronized: true }` made no
reliable difference and was not kept.

### The `stall` profile: a harness fault, not a viewer fault

The earlier `stall` rows (picture frozen, 30 s gaps, `CONNECTION_CLOSED`) came from `perf/impair.mjs`, not from the viewer. It
scheduled one timer per chunk, so after a stall two chunks due at the same instant could leave in the wrong order when their
millisecond timeouts rounded differently. That corrupts a keyed stream: the viewer failed with `PROTOCOL: decryption failed`
(not retryable) and the session closed, which the table showed as a frozen picture. Found by running the demo host (continuous
H.264 at 30 fps, a probe each second) behind the proxy and reading the error. `impair.mjs` now releases chunks strictly in
order. Re-run, 3000:600 stalls, 15 s windows, 3 runs each, old build (commit ffd144e) against the new one:

| build | fps | longest gap | state at the end |
| --- | --- | --- | --- |
| old | 27.5, 23.5, 27.7 | 760, 2014, 755 ms | connected |
| new | 27.7, 27.6, 27.8 | 755, 756, 759 ms | connected |

Both ride out a 600 ms freeze. The one 2 s gap in the old build was not investigated (one run in three; the new build had none
in three). The earlier perf tables for delay and bandwidth profiles are unaffected (they do not use the stall path).

What was added regardless, as defence in depth (unit-tested with an injected clock, not shown to fix a measured failure): a
timer that keeps asking for a key frame while waiting for one (before, it asked only when a frame arrived, so a static screen
after an overflowed decoder queue could stay frozen: that scenario is built in `test/sessionState.test.ts`, which fails without the timer), a
decoder that takes input but never answers is rebuilt, a link silent for 8 s is dropped and reconnected with a fresh ticket,
and 2 s of silence shows a "waiting" state. The host sends a probe about once a second (`TEST_DELAY_TIMEOUT` 1 s, the next probe
only after the previous reply), so a healthy static screen is never silent that long. A hard stall (2.5 s freeze, then 30 s)
showed "Waiting for the screen" and then "Reconnecting" in a real browser.
