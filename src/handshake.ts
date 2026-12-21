// SPDX-License-Identifier: AGPL-3.0-only
// Connect flow: hbbs /ws/id (force-relay PunchHoleRequest) -> hbbr /ws/relay -> SignedId -> PublicKey
// -> Hash -> LoginRequest -> LoginResponse. Port of the reference client's directWss/relay.ts
// (AGPL-3.0-only, see NOTICE) plus the force-relay PunchHoleRequest: stock hbbs only returns the
// host's signed key on that path. Unsigned or mismatching peers are refused, never downgraded.
import { hbb } from './proto.js';
import { ViewerError } from './errors.js';
import { WsStream, type WebSocketCtor } from './stream.js';
import { ticketPasswordBytes } from './ticket.js';
import { createSealedSymmetricKey, decodeBase64, kxVersionFor, loginHash, openSignedIdPk } from './crypto.js';
import { decodeMessage, decodeRendezvous, encodeMessage, encodeRendezvous } from './framing.js';
import { buildSupportedDecoding, type CodecSupport } from './codecs.js';

export type Mode = 'view' | 'control';
export interface HandshakeInput {
  idUrl: string; relayUrl: string; hostId: string; serverKey: string;
  /** The host's own ed25519 public key (base64 or base64url, 32 bytes) when the caller knows it: any other host is refused before anything secret is sent. */
  hostKey?: string;
  /** A password (put through loginHash) or a session ticket (its text goes in LoginRequest.password as raw ASCII). */
  credential: string;
  credentialKind?: 'password' | 'ticket';
  /** Ask the screen for text clipboard / file transfer. Only ever true when the ticket's flags (or the page, for a password) allow it. */
  clipboard?: boolean; fileTransfer?: boolean;
  mode: Mode;
  codecs: Promise<CodecSupport>;
  fps: number;
  quality?: number;
  signal?: AbortSignal;
  WebSocketImpl?: WebSocketCtor;
  mark: (name: 'ws_open' | 'signed_key' | 'relay_paired' | 'login') => void;
  timeoutMs?: number;
}
export interface HandshakeResult { stream: WsStream; peerInfo: hbb.IPeerInfo; codecs: CodecSupport }

const VERSION = '1.5.5';
export const CLIENT_NAME = 'remote-viewer';

/** The one word after `Access refused: ` from a host that gives reasons (docs/refusal-reasons.md in the host); undefined from an older host or anything else. */
export function refusalReason(text: string): string | undefined {
  return /^Access refused: ([a-z]{1,24})$/.exec(text.trim())?.[1];
}

export function mapLoginError(text: string, kind: 'password' | 'ticket' = 'password'): ViewerError {
  // An older screen gives one answer for every ticket failure (expired, used, wrong screen, bad signature): it never says which. A newer one adds a word.
  if (kind === 'ticket' && /refused|ticket|expired|denied/i.test(text)) {
    const reason = refusalReason(text);
    return new ViewerError('TICKET_REFUSED', reason ? `the screen refused this session ticket: ${reason}` : 'the screen refused this session ticket', false, reason);
  }
  if (/wrong password|too many|password/i.test(text)) return new ViewerError('LOGIN_FAILED', 'the host rejected the credential');
  if (/permission/i.test(text)) return new ViewerError('NO_PERMISSION', `host refused: ${text}`);
  return new ViewerError('REFUSED', `host refused: ${text}`);
}

/** The one place the credential becomes a LoginRequest, so a ticket format only changes this. */
export function buildLoginRequest(i: { hostId: string; credential: string; credentialKind?: 'password' | 'ticket'; clipboard?: boolean; fileTransfer?: boolean; mode: Mode; fps: number; quality?: number; hash: { salt: string; challenge: string }; codecs: CodecSupport }): hbb.ILoginRequest {
  const O = hbb.OptionMessage.BoolOption;
  return {
    username: i.hostId,
    // A ticket is sent as itself: the host refuses a 32-byte hash, so a stock client's password can never reach its ticket parser.
    password: i.credentialKind === 'ticket' ? ticketPasswordBytes(i.credential) : loginHash(i.credential, i.hash.salt, i.hash.challenge),
    my_id: CLIENT_NAME,
    my_name: CLIENT_NAME,
    my_platform: 'Web',
    version: VERSION,
    option: {
      ...(i.quality && i.quality > 4 ? { image_quality: hbb.ImageQuality.NotSet, custom_image_quality: i.quality << 8 }
        : { image_quality: i.quality === 4 ? hbb.ImageQuality.Best : i.quality === 2 ? hbb.ImageQuality.Low : hbb.ImageQuality.Balanced }),
      supported_decoding: buildSupportedDecoding(i.codecs),
      custom_fps: i.fps,
      // View mode asks the host itself to ignore input (peer_keyboard_enabled gates mouse and keys).
      disable_keyboard: i.mode === 'view' ? O.Yes : O.NotSet,
      disable_audio: O.Yes, disable_clipboard: i.clipboard && i.mode === 'control' ? O.NotSet : O.Yes,
      enable_file_transfer: i.fileTransfer && i.mode === 'control' ? O.Yes : O.No, disable_camera: O.Yes,
    },
  };
}

function sameKey(pk: Uint8Array, text: string): boolean {
  let want: Uint8Array;
  try { want = decodeBase64(text.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(text.length / 4) * 4, '=')); } catch { return false; }
  return want.length === pk.length && want.every((b, i) => b === pk[i]);
}

/** A relay refusal that came as text. Too many requests is its own code: the screen is fine, and the person should wait, not retry. */
function refusedInWords(text: string): ViewerError {
  return /too many/i.test(text) ? new ViewerError('RATE_LIMITED', `relay refused: ${text}`) : new ViewerError('REFUSED', `relay refused: ${text}`);
}

export async function handshake(inp: HandshakeInput): Promise<HandshakeResult> {
  const T = inp.timeoutMs ?? 10_000;
  const serverPk = decodeBase64(inp.serverKey);
  if (serverPk.length !== 32) throw new ViewerError('IDENTITY_INVALID', 'serverKey must be a 32-byte ed25519 key (base64)');
  const ctor = inp.WebSocketImpl;
  const opened: WsStream[] = [];
  const cancelled = () => new ViewerError('CANCELLED', 'cancelled');
  // Abort closes every socket at once, whatever the handshake is waiting for, and a stream that opens after it is closed too.
  const onAbort = () => { for (const s of opened) s.close(); };
  inp.signal?.addEventListener('abort', onAbort, { once: true });
  const open = async (url: string) => {
    const s = await WsStream.open(url, T, inp.signal, ctor); opened.push(s);
    if (inp.signal?.aborted) s.close();
    return s;
  };
  const checkAbort = () => { if (inp.signal?.aborted) throw cancelled(); };
  // The slow parts run at once: both sockets and the codec probe. hbbr waits up to 30 s for its first
  // message, so the relay socket can be open and idle before hbbs has an answer.
  const idP = open(inp.idUrl); const relayP = open(inp.relayUrl);
  idP.catch(() => {}); relayP.catch(() => {});
  try {
    const [id, codecs] = await Promise.all([idP, inp.codecs]); // NO_DECODER: nothing was sent to anyone
    checkAbort();
    inp.mark('ws_open');
    id.send(encodeRendezvous({ punch_hole_request: { id: inp.hostId, nat_type: hbb.NatType.SYMMETRIC, licence_key: inp.serverKey, conn_type: hbb.ConnType.DEFAULT_CONN, version: VERSION, force_relay: true } }));
    let rr: hbb.IRelayResponse | undefined;
    const deadline = Date.now() + T;
    while (!rr) {
      const m = decodeRendezvous(await id.next(Math.max(50, deadline - Date.now())));
      if (m.punch_hole_response) {
        const p = m.punch_hole_response, F = hbb.PunchHoleResponse.Failure;
        // First: a refusal in words leaves `failure` at 0, which is ID_NOT_EXIST, so reading the number first calls a busy relay "offline".
        if (p.other_failure) throw refusedInWords(p.other_failure);
        if (p.failure === F.ID_NOT_EXIST || p.failure === F.OFFLINE) throw new ViewerError('HOST_OFFLINE', 'the host is offline or unknown');
        if (p.failure === F.LICENSE_MISMATCH || p.failure === F.LICENSE_OVERUSE) throw new ViewerError('REFUSED', 'the relay refused the licence key');
      } else if (m.relay_response) rr = m.relay_response;
    }
    if (rr.refuse_reason) throw refusedInWords(rr.refuse_reason);
    if (!rr.pk?.length) throw new ViewerError('IDENTITY_INVALID', 'the relay did not provide a signed host key');
    checkAbort();
    const hostSign = openSignedIdPk(rr.pk, serverPk, inp.hostId, 'host key');
    if (inp.hostKey !== undefined && !sameKey(hostSign.pk, inp.hostKey)) throw new ViewerError('HOST_MISMATCH', 'the screen that answered is not the one this link was made for');
    inp.mark('signed_key');
    id.close();

    const relay = await relayP;
    relay.send(encodeRendezvous({ request_relay: { id: inp.hostId, uuid: rr.uuid, licence_key: inp.serverKey, conn_type: hbb.ConnType.DEFAULT_CONN } }));
    const first = decodeMessage(await relay.next(T));
    if (!first.signed_id?.id?.length) throw new ViewerError('IDENTITY_INVALID', 'the host did not send a signed identity');
    const host = openSignedIdPk(first.signed_id.id, hostSign.pk, inp.hostId, 'host identity');
    if (host.kxVersion < 1) throw new ViewerError('PROTOCOL', 'the screen offered the old key exchange, which this viewer refuses');
    const { asymmetric, symmetric, key } = createSealedSymmetricKey(host.pk);
    const picked = kxVersionFor(host.kxVersion);
    relay.send(encodeMessage({ public_key: { asymmetric_value: asymmetric, symmetric_value: symmetric, kx_version: picked } }));
    relay.setKey(key, true, { initiatorPk: asymmetric, responderPk: host.pk, advertised: host.kxVersion, picked });
    inp.mark('relay_paired');

    checkAbort();
    let hash: hbb.IHash | undefined;
    while (!hash) { const m = decodeMessage(await relay.next(T)); if (m.hash) hash = m.hash; else if (m.test_delay) relay.send(encodeMessage({ test_delay: { time: m.test_delay.time } })); }
    checkAbort(); // nothing secret leaves after a cancel
    relay.send(encodeMessage({ login_request: buildLoginRequest({ hostId: inp.hostId, credential: inp.credential, credentialKind: inp.credentialKind, clipboard: inp.clipboard, fileTransfer: inp.fileTransfer, mode: inp.mode, fps: inp.fps, quality: inp.quality, hash: { salt: hash.salt ?? "", challenge: hash.challenge ?? "" }, codecs }) }));
    // One deadline for the whole login: the host's probes do not restart it.
    const loginBy = Date.now() + T * 2;
    for (;;) {
      const m = decodeMessage(await relay.next(Math.max(50, loginBy - Date.now())));
      if (m.test_delay) { relay.send(encodeMessage({ test_delay: { time: m.test_delay.time } })); continue; }
      if (m.misc?.close_reason) throw mapLoginError(m.misc.close_reason, inp.credentialKind);
      const lr = m.login_response;
      if (lr?.error) throw mapLoginError(lr.error, inp.credentialKind);
      const pi = lr?.peer_info ?? m.peer_info;
      if (pi) { checkAbort(); inp.mark('login'); return { stream: relay, peerInfo: pi, codecs }; }
    }
  } catch (e) {
    for (const s of opened) s.close();
    if (inp.signal?.aborted) throw cancelled();
    if (e instanceof ViewerError) throw e;
    throw new ViewerError('PROTOCOL', 'handshake failed');
  } finally {
    inp.signal?.removeEventListener('abort', onAbort);
  }
}
