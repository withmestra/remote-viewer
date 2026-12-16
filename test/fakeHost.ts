// SPDX-License-Identifier: AGPL-3.0-only
// A fake of the whole server side: hbbs /ws/id, hbbr /ws/relay and a RustDesk host with the same
// handshake (SignedId, kx v1, Hash, LoginRequest, PeerInfo, VideoFrame). Lives in the tests so no PC is needed.
import { WebSocketServer, type WebSocket as WsSocket } from 'ws';
import type { AddressInfo } from 'node:net';
import nacl from 'tweetnacl';
import { hbb } from '../src/proto.js';
import { StreamCipher, loginHash } from '../src/crypto.js';

export type HostMode = 'ok' | 'offline' | 'busy' | 'busy-relay' | 'other-text' | 'no-pk' | 'bad-sig' | 'wrong-id' | 'hash-without-signed-id' | 'oversize' | 'unsigned-host-id' | 'drop-after-login' | 'drop-first-time';

export class FakeHost {
  readonly hostId = '123456789';
  readonly password = 'correct horse';
  readonly server = nacl.sign.keyPair();
  readonly hostSign = nacl.sign.keyPair();
  readonly hostBox = nacl.box.keyPair();
  mode: HostMode = 'ok';
  /** What the real host does: take H.265 if offered. */
  greedyH265 = true;
  received: hbb.Message[] = [];
  /** Every close_reason the viewer sent on the session connection, in order (a viewer that ended the session itself sends one; a drop sends none). */
  closeReasons: string[] = [];
  /** 'reason' when a close reason arrived and 'closed' when a session socket closed, in order: the reason must come first. */
  events: string[] = [];
  rendezvous: hbb.RendezvousMessage[] = [];
  logins: hbb.ILoginRequest[] = [];
  sockets = new Set<WsSocket>();
  loginCount = 0;
  /** Tickets this host will accept, each once. */
  tickets = new Set<string>();
  ticketLogins: string[] = [];
  /** Someone at the screen takes this long to press Allow (the login answer is held back). */
  loginDelayMs = 0;
  /** Called as the host reaches each step of a connection: the id server's answer, the relay request, the key, the login. */
  /** Holds the answer to a step this many ms, so a test can act while the viewer waits for it. */
  holdMs: Partial<Record<'id' | 'request' | 'key', number>> = {};
  onStage: ((stage: 'id' | 'request' | 'key' | 'login') => void) | null = null;
  /** When set, the login is answered with this error text instead (for example 'No permission' for Don't allow). */
  loginRefusal = '';
  /** When set, the host answers refresh_video only with this many frames (0 = never answers, like a frozen link). */
  refreshAnswers = Infinity;
  live = new Set<(m: hbb.IMessage) => void>();
  /** After the viewer asks the screen to ignore input (disable_keyboard), key and mouse messages are dropped, as the real host does. */
  ignoreInput = false;
  ignored: hbb.Message[] = [];
  /** The name the screen reports for itself. */
  hostname = 'fake';
  /** peer_info.version (plain, as the real host sends it) and platform_additions.mestra_commit ('' = not sent). */
  hostVersion = '1.5.5';
  hostCommit = '';
  frame = { data: new Uint8Array([0, 0, 0, 1, 0x65, 1, 2, 3]), key: true, pts: 0 };
  private wss = new WebSocketServer({ port: 0, host: '127.0.0.1' });
  private uuid = 'uuid-1234';

  get port() { return (this.wss.address() as AddressInfo).port; }
  get serverKey() { return Buffer.from(this.server.publicKey).toString('base64'); }
  get idUrl() { return `ws://127.0.0.1:${this.port}/ws/id`; }
  get relayUrl() { return `ws://127.0.0.1:${this.port}/ws/relay`; }
  get allText() { return JSON.stringify([this.rendezvous, this.received, this.logins]); }

  constructor() {
    this.wss.on('connection', (ws, req) => {
      this.sockets.add(ws); ws.on('close', () => this.sockets.delete(ws));
      ws.on('error', () => {});
      if (req.url === '/ws/id') this.id(ws); else if (req.url === '/ws/relay') this.relay(ws); else ws.close();
    });
  }
  async ready() { if (!this.wss.address()) await new Promise((r) => this.wss.once('listening', r)); return this; }
  async close() { for (const s of this.sockets) s.terminate(); await new Promise((r) => this.wss.close(r)); }

  private signedIdPk(id: string, pk: Uint8Array, key: Uint8Array, kx = 0) {
    return nacl.sign(hbb.IdPk.encode({ id, pk, kx_version: kx }).finish(), key);
  }

  private id(ws: WsSocket) {
    ws.on('message', (data: Buffer) => {
      const m = hbb.RendezvousMessage.decode(new Uint8Array(data)); this.rendezvous.push(m);
      if (!m.punch_hole_request) return;
      const send = (o: hbb.IRendezvousMessage) => ws.send(hbb.RendezvousMessage.encode(o).finish());
      // A refusal in words leaves `failure` at 0, which reads as ID_NOT_EXIST: the relay's too-many-requests answer looks like this.
      if (this.mode === 'busy') return send({ punch_hole_response: { other_failure: 'Too many requests, try again in a minute' } });
      if (this.mode === 'busy-relay') return send({ relay_response: { refuse_reason: 'Too many requests, try again in a minute' } });
      if (this.mode === 'other-text') return send({ punch_hole_response: { other_failure: 'Blocked by the operator' } });
      if (this.mode === 'offline') return send({ punch_hole_response: { failure: hbb.PunchHoleResponse.Failure.OFFLINE } });
      if (!m.punch_hole_request.force_relay) return; // stock hbbs gives no signed key without force_relay
      let pk: Uint8Array | undefined;
      if (this.mode === 'bad-sig') pk = this.signedIdPk(this.hostId, this.hostSign.publicKey, nacl.sign.keyPair().secretKey);
      else if (this.mode === 'wrong-id') pk = this.signedIdPk('999999999', this.hostSign.publicKey, this.server.secretKey);
      else if (this.mode !== 'no-pk') pk = this.signedIdPk(this.hostId, this.hostSign.publicKey, this.server.secretKey);
      const reply = () => { if (ws.readyState === 1) send({ relay_response: { uuid: this.uuid, relay_server: 'x', ...(pk ? { pk } : {}) } }); };
      this.onStage?.('id');
      if (this.holdMs.id) setTimeout(reply, this.holdMs.id); else reply();
    });
  }

  private relay(ws: WsSocket) {
    let cipher: StreamCipher | null = null;
    const raw = (b: Uint8Array) => ws.send(b);
    const send = (o: hbb.IMessage) => { const b = hbb.Message.encode(o).finish(); raw(cipher ? cipher.seal(b) : b); };
    let hash = { salt: 'salty', challenge: 'chal' };
    let stage: 'request' | 'key' | 'login' | 'live' = 'request';
    ws.on('message', (data: Buffer) => {
      let buf: Uint8Array = new Uint8Array(data);
      if (stage === 'request') {
        const m = hbb.RendezvousMessage.decode(buf); this.rendezvous.push(m);
        if (m.request_relay?.uuid !== this.uuid) return ws.close(1008);
        stage = 'key'; this.onStage?.('request');
        if (this.mode === 'hash-without-signed-id') return send({ hash });
        const signedId = () => { if (ws.readyState === 1) send({ signed_id: { id: this.mode === 'unsigned-host-id' ? hbb.IdPk.encode({ id: this.hostId, pk: this.hostBox.publicKey }).finish() : this.signedIdPk(this.hostId, this.hostBox.publicKey, this.hostSign.secretKey, 1) } }); };
        if (this.holdMs.request) setTimeout(signedId, this.holdMs.request); else signedId();
        return;
      }
      if (cipher) buf = cipher.open(buf);
      const m = hbb.Message.decode(buf);
      if (stage === 'key' && m.public_key) {
        const pk = m.public_key as { symmetric_value: Uint8Array; asymmetric_value: Uint8Array; kx_version: number };
        const key = nacl.box.open(pk.symmetric_value, new Uint8Array(24), pk.asymmetric_value, this.hostBox.secretKey);
        if (!key) return ws.close();
        cipher = StreamCipher.fromNegotiated(key, false, { initiatorPk: pk.asymmetric_value, responderPk: this.hostBox.publicKey, advertised: 1, picked: pk.kx_version });
        stage = 'login'; this.onStage?.('key');
        if (this.holdMs.key) setTimeout(() => { if (ws.readyState === 1) send({ hash }); }, this.holdMs.key); else send({ hash });
        return;
      }
      if (stage === 'login' && m.login_request) {
        const lr = m.login_request; this.logins.push(lr); this.loginCount++; this.onStage?.('login');
        const answer = () => {
        if (ws.readyState !== 1) return; // the viewer left while someone was deciding
        if (this.loginRefusal) return send({ login_response: { error: this.loginRefusal } });
        const pw = Buffer.from(lr.password ?? []);
        if (pw.length === 195 || pw.length === 196) {
          // Ticket login, as the real screen does it: the raw text, accepted once.
          const text = pw.toString('ascii');
          if (!this.tickets.delete(text)) return send({ login_response: { error: 'Access refused' } });
          this.ticketLogins.push(text);
        } else {
          const want = loginHash(this.password, hash.salt, hash.challenge);
          if (!pw.equals(Buffer.from(want))) return send({ login_response: { error: 'Wrong Password' } });
        }
        send({ login_response: { peer_info: { username: 'mestra', hostname: this.hostname, version: this.hostVersion, ...(this.hostCommit ? { platform_additions: JSON.stringify({ mestra_commit: this.hostCommit }) } : {}), platform: 'Windows', current_display: 0, displays: [{ x: 0, y: 0, width: 64, height: 48 }] } } });
        stage = 'live'; this.live.add(send); ws.on('close', () => { this.live.delete(send); this.events.push('closed'); });
        if (this.mode === 'drop-after-login' || (this.mode === 'drop-first-time' && this.loginCount === 1)) return void setTimeout(() => ws.terminate(), 20);
        };
        if (this.loginDelayMs > 0) setTimeout(answer, this.loginDelayMs); else answer();
        return;
      }
      if (stage === 'live') {
        if (m.misc?.option?.disable_keyboard) this.ignoreInput = m.misc.option.disable_keyboard === hbb.OptionMessage.BoolOption.Yes;
        if (this.ignoreInput && (m.key_event || m.mouse_event)) { this.ignored.push(m); return; }
        if (m.misc?.close_reason) { this.closeReasons.push(m.misc.close_reason); this.events.push('reason'); }
        this.received.push(m);
        if (m.misc?.refresh_video && this.refreshAnswers-- > 0) {
          const sd = this.logins.at(-1)?.option?.supported_decoding;
          const f = { frames: [this.frame] };
          if (this.mode === 'oversize') return raw(new Uint8Array(17 * 1024 * 1024));
          if (this.greedyH265 && sd?.ability_h265) send({ video_frame: { h265s: f } });
          else if (sd?.ability_h264) send({ video_frame: { h264s: f } });
          else if (sd?.ability_vp9) send({ video_frame: { vp9s: f } });
          else if (sd?.ability_av1) send({ video_frame: { av1s: f } });
        }
      }
    });
  }

  /** Push a video message to every live viewer, as the host would between refreshes. */
  pushVideo(codec: 'h264s' | 'vp9s' | 'h265s' | 'av1s', frames: hbb.IEncodedVideoFrame[]) { for (const send of this.live) send({ video_frame: { [codec]: { frames } } }); }
  push(m: hbb.IMessage) { for (const send of this.live) send(m); }
  pushTestDelay(time: number) { for (const send of this.live) send({ test_delay: { time } }); }
}
