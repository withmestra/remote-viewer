// SPDX-License-Identifier: AGPL-3.0-only
// Demo host page. It loads the viewer bundle on demand with import(), exactly as a closed app would.
const $ = (id) => document.getElementById(id);
const f = $('f');
const params = new URLSearchParams(location.search);
for (const [k, v] of params) if (f.elements[k] && f.elements[k].type !== 'password') f.elements[k].value = v;
let session = null, detach = null;
$('stop').onclick = () => session?.disconnect();

async function start(e) {
  e?.preventDefault();
  session?.disconnect();
  $('error').textContent = '';
  const { connect, attachCanvasInput } = await import('./remote-viewer.js'); // on demand, own file
  const canvas = $('screen');
  const render = (s) => {
    $('codec').textContent = s.codec ? `${s.codec} (${s.codecString})` : '-';
    $('frames').textContent = s.frames;
    if (s.frame) $('decode').textContent = s.frame.decodeMs.toFixed(1);
    if (s.width) $('size').textContent = `${s.width}x${s.height}`;
    const t = s.timestamps, t0 = t.t_connect_start;
    $('ts').innerHTML = Object.entries(t).map(([k, v]) => `<tr><th>${k}</th><td>${(v - t0).toFixed(1)} ms</td></tr>`).join('');
    window.__stats = s;
  };
  try {
    session = await connect({
      idUrl: f.idUrl.value, relayUrl: f.relayUrl.value, hostId: f.hostId.value, serverKey: f.serverKey.value,
      ticket: f.credential.value, mode: f.mode.value, canvas,
      onState: (s, err) => { $('status').textContent = s; if (err) $('error').textContent = `${err.code}: ${err.message}`; window.__state = s; },
      onStats: render,
    });
    window.__session = session;
    if (f.mode.value === 'control') detach = attachCanvasInput(canvas, session, { movesOnly: f.movesOnly.checked });
    session.closed.then((err) => { detach?.(); if (err) $('error').textContent = `${err.code}: ${err.message}`; });
  } catch (err) { $('error').textContent = `${err.code ?? 'error'}: ${err.message}`; window.__error = err.code; }
}
f.addEventListener('submit', start);
