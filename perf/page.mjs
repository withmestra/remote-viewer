// SPDX-License-Identifier: AGPL-3.0-only
// Page side of the perf harness: loads the viewer bundle on demand, as a closed app would, and records everything.
// All times are epoch ms (performance.timeOrigin + performance.now()) so Node on the same machine can compare them.
const now = () => performance.timeOrigin + performance.now();
let session = null, frames = [], ts = {}, info = {}, errors = [], states = [], host = {}, tImport = 0, tCall = 0;

const extra = (t) => { try { return { commit: JSON.parse(t || '{}').mestra_commit }; } catch { return {}; } };
window.perf = {
  /** Start a session. Resolves with the first-frame timing, or rejects with the viewer's error code. */
  async start(cfg) {
    frames = []; ts = {}; info = {}; errors = []; states = []; host = {};
    tCall = now();                                   // the "click on Start"
    const { connect } = await import('/remote-viewer.js');
    tImport = now();
    let firstResolve; const first = new Promise((r) => { firstResolve = r; });
    session = await connect({
      idUrl: cfg.idUrl, relayUrl: cfg.relayUrl, hostId: cfg.hostId, serverKey: cfg.serverKey, hostKey: cfg.hostKey, password: cfg.password, ticket: cfg.ticket, mode: cfg.mode, codecs: cfg.codecs, fps: cfg.fps, quality: cfg.quality, warmDecoder: cfg.warmDecoder, earlyRefresh: cfg.earlyRefresh,
      canvas: document.getElementById('screen'),
      onState: (s, e) => { states.push([now(), s, e?.code, e?.message]); },
      onStats: (s) => {
        ts = s.timestamps; info = { codec: s.codec, codecString: s.codecString, width: s.width, height: s.height, timeOrigin: s.timeOrigin };
        if (s.frame) { frames.push([now(), s.bytes, s.frame.decodeMs, s.frame.key ? 1 : 0, s.frame.bytes]); if (frames.length === 1) firstResolve(); }
      },
    });
    // What the host says it is, read in the same turn as the login's answer: its next message about its displays has no version or commit and takes this one's place.
    { const p = session.peerInfo; host = { version: p.version, ...extra(p.platform_additions) }; }
    await Promise.race([first, session.closed.then((e) => { throw e ?? new Error('closed'); })]);
    const o = info.timeOrigin;
    return { tCall, tImport, importMs: tImport - tCall, tFirstFrame: frames[0][0], clickToFirstFrame: frames[0][0] - tCall, firstDecodeMs: frames[0][2], firstFrameBytes: frames[0][4], firstKey: frames[0][3],
      stages: Object.fromEntries(Object.entries(ts).map(([k, v]) => [k, o + v - tCall])), info };
  },
  /** One mouse move; returns the epoch ms just before it was handed to the viewer. */
  move(x, y) { const t = now(); const ok = session.sendMouse({ type: 'move', x, y }); return ok ? t : null; },
  size() { return session.remoteSize(); },
  /** Sweep the cursor in a smooth loop for ms (moves only). */
  sweep(ms) {
    const { width: w, height: h } = session.remoteSize(); const t0 = performance.now();
    return new Promise((res) => { const id = setInterval(() => {
      const t = (performance.now() - t0) / 1000;
      session.sendMouse({ type: 'move', x: Math.round(w * (0.5 + 0.4 * Math.sin(t * 1.3))), y: Math.round(h * (0.5 + 0.4 * Math.sin(t * 0.9 + 1))) });
      if (performance.now() - t0 >= ms) { clearInterval(id); res(); }
    }, 16); });
  },
  /** Ask for n key frames, gap ms apart; resolves with, per ask, ms to the next key frame and its bytes (null when none came in 5 s). */
  async keyframes(n, gap) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const m = frames.length, t0 = now(); session.requestKeyframe();
      let hit = null; while (!hit && now() - t0 < 5000) { hit = frames.slice(m).find((f) => f[3] === 1); if (!hit) await new Promise((r) => setTimeout(r, 2)); }
      out.push(hit ? { ms: hit[0] - t0, bytes: hit[4], decodeMs: hit[2] } : null);
      await new Promise((r) => setTimeout(r, gap));
    }
    return out;
  },
  mark() { return frames.length; },
  /** Frames recorded since index i: [t, cumulativeBytes, decodeMs, key, frameBytes]. */
  framesSince(i) { return frames.slice(i); },
  /** The viewer's own counters (decoded and painted frames, stalls). */
  counts() { const s = session.stats(); return { frames: s.frames, painted: s.framesPainted, bytes: s.bytes, dropped: s.droppedFrames, stalled: s.stalled, reconnects: s.reconnects }; },
  /** Count requestAnimationFrame callbacks and long tasks over ms: how busy the page's main thread is. */
  probe(ms) {
    return new Promise((res) => {
      let raf = 0, long = 0, longMs = 0, maxLong = 0; const t0 = performance.now();
      const po = new PerformanceObserver((l) => { for (const e of l.getEntries()) { long++; longMs += e.duration; maxLong = Math.max(maxLong, e.duration); } }); po.observe({ type: 'longtask', buffered: false });
      const tick = () => { raf++; if (performance.now() - t0 < ms) requestAnimationFrame(tick); else { po.disconnect(); res({ raf, ms: performance.now() - t0, long, longMs, maxLong }); } };
      requestAnimationFrame(tick);
    });
  },
  state() { return { states, errors, info: { ...info, host } }; },
  stop() { session?.disconnect(); session = null; },
};
