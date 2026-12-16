# Codec and quality results on the signage PC (issue 2326 follow-up)

Date 2026-12-16 (run 16:05-18:30 Sydney). LAN, headless Chrome on the Mac -> hbbs/hbbr on the Mac -> cer-broadsign-t (i5-7260U, 4 threads, 8 GB, 1024x768).
Raw data: `perf/out-codec/<condition>/` (a = first frame + input, b = fps/bitrate, typeperf.csv = host counters), `perf/out-trick/`. Table below is `node perf/codec-report.mjs`.

## Zero host changes
The codec, quality and fps preferences are all sent by the viewer in the LoginRequest (`supported_decoding.prefer`, `image_quality`/`custom_image_quality`, `custom_fps`), and the host honours them per connection. No RustDesk option file, registry or Windows setting was changed, so there is nothing to revert. Verified at the end: RustDesk.toml, RustDesk2.toml and RustDesk_hwcodec.toml MD5 identical to the start; service RUNNING; the same Player (4300, 6704) and standby (6532) PIDs; RustDesk --service 4272 and --server 6616 unchanged. One new RustDesk process, `--tray` (PID 1772), appeared at the first connection (RustDesk's own); left alone. `av1-test = 'Y'` was already in the host options. Host stock build uses `h264_qsv` hardware (RustDesk_hwcodec.toml), so condition A is the hardware H.264 ceiling.
Processes: one `taskkill`-free run; my sampler was typeperf over ssh with an exact sample count. A first smoke run used the matrix script before the fix (no kills were issued on the PC).

## Viewer changes (src/, committed)
`connect({ codecs: ['vp9'] })` now also sets the preference order and VP8 is supported; `quality` (2/3/4 or a custom percentage, sent shifted by 8 as the official client does); `warmDecoder`, `earlyRefresh` options; `requestKeyframe()`.

## Conditions measured (N=20 sessions each; first frame and input N=20)
"max" = custom_image_quality 2000 (host ratio 40) and custom_fps 60. A uses 30 s windows (as R-15); the rest 15 s after a 6 s settle. Content: the kiosk screen, static (see limits).

| condition | codec | n first / fps | fps static | fps sweep | kbps static | kbps sweep | first frame p50 / p95 ms | login to 1st frame p50 / p95 | 1st-frame decode ms | 1st-frame KB | input raw p50 / p95 | host CPU % of PC (rustdesk, p50 / p95) | PC total CPU p50 / p95 | player+standby CPU % p50 / p95 | rustdesk mem MB |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A-h264-default | h264 1024x768 | 20 / 20 | 20.9 | 20.8 | 36 | 36 | 237 / 277 | 157 / 180 | 6.8 | 15.8 | 38 / 48 | 2.3 / 8.9 | 8.9 / 28.7 | 0.4 / 3.5 | 70 |
| av1-default | av1 1024x768 | 20 / 20 | 0.5 | 0.5 | 0 | 0 | 173 / 219 | 94 / 142 | 5.7 | 11.4 | 43 / 47 | 0.8 / 4.6 | 6.4 / 28.1 | 0.4 / 3.1 | 67 |
| av1-max | av1 1024x768 | 20 / 19 | 0.5 | 0.5 | 2 | 2 | 184 / 212 | 102 / 128 | 5.7 | 15.4 | 40 / 47 | 0.8 / 6.1 | 6.9 / 31.3 | 0.4 / 3.1 | 68 |
| h264-max | h264 1024x768 | 20 / 20 | 30.9 | 30.9 | 582 | 581 | 382 / 874 | 153 / 181 | 6.6 | 40.5 | 46 / 137 | 3.9 / 11.5 | 11.0 / 31.3 | 0.4 / 3.1 | 81 |
| vp8-default | vp8 1024x768 | 20 / 20 | 7.0 | 6.6 | 26 | 24 | 187 / 251 | 88 / 105 | 2.8 | 16.6 | 43 / 47 | 6.2 / 10.4 | 11.2 / 33.9 | 0.4 / 3.1 | 65 |
| vp8-max | vp8 1024x768 | 20 / 20 | 7.9 | 7.5 | 123 | 116 | 175 / 190 | 94 / 110 | 4.1 | 45.6 | 41 / 50 | 6.6 / 11.2 | 12.2 / 36.0 | 0.4 / 3.4 | 66 |
| vp9-default | vp9 1024x768 | 20 / 20 | 7.4 | 7.4 | 4 | 4 | 184 / 228 | 97 / 132 | 6.2 | 18.9 | 43 / 50 | 4.2 / 7.9 | 9.6 / 29.9 | 0.4 / 3.2 | 155 |
| vp9-max | vp9 1024x768 | 20 / 19 | 8.0 | 7.5 | 3 | 3 | 208 / 329 | 101 / 157 | 6.2 | 41.6 | 44 / 49 | 6.6 / 11.2 | 12.5 / 34.8 | 0.4 / 3.5 | 154 |

CPU is rustdesk (all instances, % of the whole 4-thread PC) over the fps windows; PC total includes the Player and other software (idle R-15: p50 1.9, p95 39).

## What it shows
- A reproduces R-15: 20.9 fps, 36 kbps, first frame 237 / 277 ms (R-15: 233 / 245).
- **The 20.8 fps is not a cap, it is the hardware H.264 encoder re-emitting frames on a static screen.** Software VP8/VP9/AV1 send only changed frames: 7 fps (VP8, VP9) and 0.5 fps (AV1) on the same screen. Asking for quality max + 60 fps moved H.264 to 31 fps and 582 kbps (frames repeated, not new content); software codecs barely moved (VP8 123 kbps, VP9/AV1 under 3 kbps). So fps and bitrate on this kiosk say nothing about the 30 fps target.
- First frame: AV1 173 / 219, VP9 184 / 228, VP8 187 / 251 vs H.264 237 / 277 ms. Login to first frame is 88-100 ms for software vs 157 (QSV encoder start). The software codecs are faster to first picture. H.264 max quality is slower (382 / 874) because the first key frame is 40 KB.
- Host cost on static content: software VP8 6.2 %, VP9 4.2 %, AV1 0.8 % of the PC (p50) vs 2.3 % hardware H.264; max settings 6.6 % (VP8, VP9). Player + standby stayed at 0.4 % p50 / 3.1-3.5 % p95 in every condition, same as A (not starved). VP9 uses 155 MB vs 65-81.
- Input latency (raw) 38-46 ms p50 in all conditions, unaffected by codec.
- First-frame trick (cheapest viewer side, h264, N=20, click to first frame p50 / p95): neither 223-232 ms; warm decoder + no early refresh 223 / 267, warm + refresh 228 / 248, cold + refresh 230 / 248, cold no refresh 232 / 269. Differences are inside the noise (about 5 ms): the viewer-side tricks do not help. Login to first frame is spent in the host (encoder start-up), so the lever is the codec, not the viewer. AV1 trick runs and the keyframe probe (`PERF_TESTS=keyframe`, built, not run) were skipped on instruction.

## Not measured
- Motion content. Only mouse moves were allowed on the kiosk and the cursor is not in the video, so the encode cost of software VP8/VP9/AV1 on a changing 1024x768 screen, and the true fps and bitrate ceilings, are unmeasured. This is the number that decides software versus hardware. Needs either Nick's OK to play content on the kiosk or an offline ffmpeg encode benchmark on the PC.
- Lower initial resolution (changes a Windows display mode), forced-keyframe probe, AV1 first-frame trick, off-LAN (relay hop, tunnel, 4G).

## Motion (added after Nick approved moving content on the PC)

Content: one full-screen WPF window (PowerShell, software already on the PC; 60 rectangles bouncing at about 60 Hz plus a running clock text) shown over the Player in the console session through a one-off interactive scheduled task `MrtMotion`, temporary folder `C:\ProgramData\mrt-motion`. It moved: the encoded bitrate was 540-1130 kbps in every condition, against 0-36 kbps static. Settings: balanced quality, fps 30 requested (60 in the last row), N=8 connections, 20 s steady-state window each, no sweep window (raw: `perf/out-codec/m*/`). Idle cost of the window itself (no session): `perf/out-codec/motion-window-idle.csv`.
Setup and teardown: the window process (PowerShell PID 7544) was closed by exact PID (it needed `taskkill /f /pid 7544`), the task deleted, the folder removed. Player (4300, 6704) and standby (6532) PIDs unchanged, RustDesk config hashes unchanged, no host setting changed.

| condition | codec | n first / fps | fps static | fps sweep | kbps static | kbps sweep | first frame p50 / p95 ms | login to 1st frame p50 / p95 | 1st-frame decode ms | 1st-frame KB | input raw p50 / p95 | host CPU % of PC (rustdesk, p50 / p95) | PC total CPU p50 / p95 | player+standby CPU % p50 / p95 | rustdesk mem MB |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| m1-h264-fps30 | h264 1024x768 | 8 / 8 | 28.6 | 28.6 | 1008 | 1008 | 251 / 333 | 165 / 222 | 3.3 | 10.9 | 41 / 50 | 5.8 / 11.4 | 31.5 / 39.9 | 0.4 / 3.1 | 76 |
| m2-vp9-fps30 | vp9 1024x768 | 8 / 8 | 14.6 | 14.6 | 537 | 537 | 211 / 315 | 110 / 146 | 3.0 | 22.2 | 35 / 44 | 7.7 / 21.7 | 24.3 / 41.6 | 0.0 / 1.8 | 157 |
| m3-av1-fps30 | av1 1024x768 | 8 / 8 | 16.4 | 16.4 | 925 | 925 | 193 / 299 | 93 / 201 | 5.0 | 11.9 | 41 / 48 | 14.6 / 31.3 | 0.0 / 0.0 | 0.0 / 1.5 | 74 |
| m4-vp8-fps30 | vp8 1024x768 | 8 / 8 | 5.1 | 5.1 | 542 | 542 | 167 / 204 | 81 / 91 | 1.8 | 13.3 | 45 / 48 | 6.5 / 10.6 | 0.0 / 0.0 | 0.4 / 2.3 | 68 |
| m5-h264-fps60 | h264 1024x768 | 8 / 8 | 31.8 | 31.8 | 1130 | 1130 | 254 / 302 | 158 / 205 | 3.6 | 13.1 | 43 / 48 | 6.5 / 12.3 | 31.3 / 40.0 | 0.4 / 2.3 | 79 |

Reading the table: fps and kbps are decoded at the viewer; "host CPU" is RustDesk as % of the whole 4-thread PC (25 % = one full thread); the PC-total column includes the WPF window and, for the AV1 and VP8 rows, the total counter was not captured (shown as 0.0). Player + standby CPU stayed at p50 0.0-0.4 %, p95 1.5-3.1 % in every row: not starved. Player dropped frames were not read (that would need touching the Player).

- Hardware H.264 (QSV) keeps up with a changing screen: 28.6 fps at the default 30, 31.8 fps at 60, about 1.0-1.1 Mbps, host CPU p50 5.8-6.5 % (p95 11-12 %), first frame 251 / 333 ms.
- Software VP9 delivers only 14.6 fps, AV1 16.4 fps, VP8 5.1 fps (about 540-925 kbps): the host cannot encode this content at 30 fps on this CPU. AV1 costs 14.6 % p50 / 31 % p95 of the PC (over one full thread at the p95), VP9 7.7 / 21.7 %, VP8 6.5 / 10.6 % but at 5 fps.
- Software codecs still reach first frame sooner (VP8 167, AV1 193, VP9 211 vs H.264 251 ms p50).
- Input latency stayed 35-45 ms p50 in all rows.
