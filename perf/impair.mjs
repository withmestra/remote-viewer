// SPDX-License-Identifier: AGPL-3.0-only
// TCP impairment proxy for the perf harness: sits between the viewer and the relay and shapes each direction.
//   node perf/impair.mjs --listen 9100 --target 127.0.0.1:8099 --delay 50 --bw 2 --stall 1500:400
// delay: fixed one-way ms added to each direction. bw: cap in Mbit/s per direction (serialisation delay).
// stall: "everyMs:forMs" loss-like stalls: the pipe freezes for forMs about every everyMs (seeded jitter), which is what a
// lost TCP segment looks like to a WebSocket (head-of-line stall, then a burst). Not packet loss: no retransmit modelling.
import net from 'node:net';

export function startImpairment({ listen = 0, target, delay = 0, bw = 0, stall = '', seed = 1, host = '127.0.0.1' }) {
  const [thost, tport] = target.split(':'); const [every, forMs] = stall ? stall.split(':').map(Number) : [0, 0];
  let rng = seed >>> 0; const rand = () => (rng = (rng * 1664525 + 1013904223) >>> 0) / 2 ** 32;
  const conns = new Set();
  const pipe = (from, to) => {
    // Chunks leave strictly in arrival order. (One timer per chunk let two chunks due at the same instant swap places when their
    // millisecond timeouts rounded differently, which corrupts a keyed stream: the viewer then failed with "decryption failed".)
    const queue = []; let pumping = false;
    const pump = () => {
      if (pumping) return; pumping = true;
      const next = () => {
        const head = queue[0]; if (!head) { pumping = false; return; }
        const wait = head.due - performance.now();
        if (wait > 0) return void setTimeout(next, wait);
        queue.shift(); if (!closed && !to.destroyed) to.write(head.chunk); next();
      };
      next();
    };
    let nextFree = 0, nextStall = every ? performance.now() + every * (0.5 + rand()) : Infinity, closed = false;
    from.on('data', (buf) => {
      for (let o = 0; o < buf.length; o += 4096) {                          // slice so a big write is paced, not one lump
        const chunk = buf.subarray(o, o + 4096); const t = performance.now();
        let start = Math.max(t + delay, nextFree);
        if (start >= nextStall) { start = Math.max(start, nextStall + forMs); nextStall = start + every * (0.5 + rand()); }
        nextFree = start + (bw ? (chunk.length * 8) / (bw * 1000) : 0);     // bw Mbit/s = bw*1000 bits per ms
        queue.push({ due: nextFree, chunk }); pump();
      }
    });
    from.on('end', () => setTimeout(() => { closed = true; to.end(); }, Math.max(0, nextFree - performance.now()) + 5));
    from.on('error', () => { closed = true; to.destroy(); });
  };
  const server = net.createServer((c) => {
    const up = net.connect(Number(tport), thost); conns.add(c); conns.add(up);
    c.setNoDelay(true); up.setNoDelay(true);
    pipe(c, up); pipe(up, c);
    const kill = () => { c.destroy(); up.destroy(); conns.delete(c); conns.delete(up); };
    c.on('close', kill); up.on('close', kill); up.on('error', kill);
  });
  return new Promise((res) => server.listen(listen, host, () => res({ port: server.address().port, close: () => { server.close(); for (const c of conns) c.destroy(); } })));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const a = Object.fromEntries(process.argv.slice(2).reduce((r, v, i, all) => (v.startsWith('--') ? [...r, [v.slice(2), all[i + 1]]] : r), []));
  const p = await startImpairment({ listen: Number(a.listen ?? 0), target: a.target ?? '127.0.0.1:8099', delay: Number(a.delay ?? 0), bw: Number(a.bw ?? 0), stall: a.stall ?? '' });
  console.log(`impairment proxy on ${p.port}`);
}
