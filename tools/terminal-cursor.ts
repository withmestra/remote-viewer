// SPDX-License-Identifier: AGPL-3.0-only
// Test-only helper for the integration script: a SECOND connection (conn_type TERMINAL) to the host, used
// to read the real cursor position inside the host's interactive session (PowerShell as the console user).
// Not part of the viewer package. 
import { zstdDecompressSync } from 'node:zlib';
import { hbb } from '../src/proto.js';
import { WsStream } from '../src/stream.js';
import { createSealedSymmetricKey, decodeBase64, kxVersionFor, loginHash, openSignedIdPk } from '../src/crypto.js';
import { decodeMessage, decodeRendezvous, encodeMessage, encodeRendezvous } from '../src/framing.js';

export class TerminalCursor {
  private buf = '';
  /** Set by perf/: called with every chunk of terminal text as it arrives. */
  onText: ((text: string) => void) | null = null;
  private constructor(private s: WsStream) {
    s.onFrame = (p) => {
      const m = decodeMessage(p);
      if (m.test_delay) s.send(encodeMessage({ test_delay: { time: m.test_delay.time } }));
      const d = m.terminal_response?.data;
      if (d) { let b = d.data ?? new Uint8Array(); if (d.compressed) b = zstdDecompressSync(b); const text = new TextDecoder().decode(b); this.buf += text; this.onText?.(text); }
    };
  }
  static async connect(o: { idUrl: string; relayUrl: string; hostId: string; serverKey: string; password: string }, opts: { raw?: boolean } = {}): Promise<TerminalCursor> {
    const serverPk = decodeBase64(o.serverKey);
    const id = await WsStream.open(o.idUrl, 10000);
    id.send(encodeRendezvous({ punch_hole_request: { id: o.hostId, nat_type: hbb.NatType.SYMMETRIC, licence_key: o.serverKey, conn_type: hbb.ConnType.TERMINAL, version: '1.5.5', force_relay: true } }));
    let rr: hbb.IRelayResponse | undefined;
    while (!rr) { const m = decodeRendezvous(await id.next(12000)); if (m.relay_response) rr = m.relay_response; }
    const hostSign = openSignedIdPk(rr.pk!, serverPk, o.hostId, 'host key'); id.close();
    const s = await WsStream.open(o.relayUrl, 10000);
    s.send(encodeRendezvous({ request_relay: { id: o.hostId, uuid: rr.uuid, licence_key: o.serverKey, conn_type: hbb.ConnType.TERMINAL } }));
    const host = openSignedIdPk(decodeMessage(await s.next(10000)).signed_id!.id!, hostSign.pk, o.hostId, 'host identity');
    const k = createSealedSymmetricKey(host.pk); const picked = kxVersionFor(host.kxVersion);
    s.send(encodeMessage({ public_key: { asymmetric_value: k.asymmetric, symmetric_value: k.symmetric, kx_version: picked } }));
    s.setKey(k.key, true, { initiatorPk: k.asymmetric, responderPk: host.pk, advertised: host.kxVersion, picked });
    let hash: hbb.IHash | undefined;
    while (!hash) hash = decodeMessage(await s.next(10000)).hash ?? undefined;
    s.send(encodeMessage({ login_request: { username: o.hostId, password: loginHash(o.password, hash.salt ?? '', hash.challenge ?? ''), my_id: 'rv-integration', my_name: 'rv-integration', my_platform: 'Web', version: '1.5.5', terminal: {} } }));
    for (;;) { const m = decodeMessage(await s.next(20000)); if (m.login_response?.error) throw new Error('terminal login: ' + m.login_response.error); if (m.login_response?.peer_info) break; }
    const t = new TerminalCursor(s);
    t.type('', { open: true });
    if (opts.raw) return t;
    await new Promise((r) => setTimeout(r, 3000));
    t.type("Add-Type -AssemblyName System.Windows.Forms; function P { $p=[System.Windows.Forms.Cursor]::Position; 'POS<' + $p.X + ',' + $p.Y + '>' }; P");
    await new Promise((r) => setTimeout(r, 4000));
    return t;
  }
  /** Send one line to the shell (perf/). */
  line(text: string) { this.type(text); }
  /** Send raw bytes (e.g. Ctrl+C) to the shell (perf/). */
  raw(text: string) { this.s.send(encodeMessage({ terminal_action: { data: { terminal_id: 1, data: new TextEncoder().encode(text) } } })); }
  private type(text: string, o: { open?: boolean } = {}) {
    this.s.send(encodeMessage({ terminal_action: o.open ? { open: { terminal_id: 1, rows: 24, cols: 120 } } : { data: { terminal_id: 1, data: new TextEncoder().encode(text + '\r') } } }));
  }
  /** The host's real cursor position, read inside the console session. */
  async pos(): Promise<[number, number] | null> {
    this.buf = ''; this.type('P'); await new Promise((r) => setTimeout(r, 1500));
    const m = [...this.buf.matchAll(/POS<(-?\d+),(-?\d+)>/g)].pop();
    return m ? [Number(m[1]), Number(m[2])] : null;
  }
  close() { try { this.s.send(encodeMessage({ terminal_action: { close: { terminal_id: 1 } } })); } catch { /* closed */ } setTimeout(() => this.s.close(), 300); }
}
