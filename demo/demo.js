// SPDX-License-Identifier: AGPL-3.0-only
// Demo host page. It loads the viewer bundle on demand with import(), exactly as a closed app would.
const $ = (id) => document.getElementById(id);
const f = $('f');
const params = new URLSearchParams(location.search);
for (const [k, v] of params) if (f.elements[k] && f.elements[k].type !== 'password') f.elements[k].value = v;
let session = null, detach = null;
const showBanner = (b) => { $('banner').dataset.kind = b.kind; $('banner-text').textContent = b.text; $('banner-detail').textContent = b.detail ?? ''; window.__banner = b; };
$('stop').onclick = () => session?.disconnect();
$('cad').onclick = () => session?.sendSpecialKey('ctrl-alt-del');
$('lock').onclick = () => session?.sendSpecialKey('lock-screen');
$('alttab').onclick = () => session?.sendSpecialKey('alt-tab');
$('paste').onclick = () => session?.syncClipboard();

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
    // Buttons work only while the session is live: not while reconnecting, stalled or ended.
    const tools = (caps, b) => { const live = !b || b.kind === 'controlling'; for (const id of ['cad', 'lock', 'alttab']) $(id).disabled = !(live && caps.input); $('paste').disabled = !(live && caps.clipboard); window.__caps = caps; };
    session = await connect({
      idUrl: f.idUrl.value, relayUrl: f.relayUrl.value, hostId: f.hostId.value, serverKey: f.serverKey.value,
      [f.kind.value === 'ticket' ? 'ticket' : 'password']: f.credential.value, mode: f.mode.value, canvas, screenHasInput: f.hasInput.checked,
      clipboard: f.kind.value === 'password',
      onState: (s, err) => { $('status').textContent = s; if (err) $('error').textContent = `${err.code}: ${err.message}`; window.__state = s; },
      onCapabilities: (caps, b) => { tools(caps, b); showBanner(b); },
      onStats: render,
    });
    window.__session = session;
    tools(session.capabilities, session.banner()); showBanner(session.banner());
    // Input is wired whenever the session may send it; the session itself refuses everything else.
    if (session.capabilities.input) detach = attachCanvasInput(canvas, session, { movesOnly: f.movesOnly.checked });
    session.closed.then((err) => { detach?.(); if (err) $('error').textContent = `${err.code}: ${err.message}`; showBanner(session.banner()); tools({ input: false, clipboard: false }); });
  } catch (err) { $('error').textContent = `${err.code ?? 'error'}: ${err.message}`; window.__error = err.code; showBanner({ kind: 'ended', text: 'Could not connect', detail: err.message }); }
}
f.addEventListener('submit', start);
