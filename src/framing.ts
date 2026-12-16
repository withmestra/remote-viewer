// SPDX-License-Identifier: AGPL-3.0-only
// Over WSS one binary WebSocket frame is exactly one protobuf message (hbbs/hbbr strip and add the
// BytesCodec length prefix themselves), so there is no length-prefix decoder here, only the envelope
// codec and the size limits every queue is held to. Limits follow the reference client's.
import { hbb } from './proto.js';
import { ViewerError } from './errors.js';

export const MAX_FRAME_BYTES = 16 * 1024 * 1024;
export const MAX_RECEIVE_QUEUE_BYTES = 32 * 1024 * 1024;
export const MAX_RECEIVE_QUEUE_FRAMES = 256;
export const MAX_SEND_QUEUE_BYTES = 4 * 1024 * 1024;
export const MAX_SEND_QUEUE_FRAMES = 256;

export function encodeMessage(m: hbb.IMessage): Uint8Array {
  return hbb.Message.encode(m).finish();
}
export function decodeMessage(b: Uint8Array): hbb.Message {
  if (b.byteLength > MAX_FRAME_BYTES) throw new ViewerError('LIMIT', `frame of ${b.byteLength} bytes exceeds the limit`);
  try { return hbb.Message.decode(b); } catch { throw new ViewerError('PROTOCOL', 'malformed message'); }
}
export function encodeRendezvous(m: hbb.IRendezvousMessage): Uint8Array {
  return hbb.RendezvousMessage.encode(m).finish();
}
export function decodeRendezvous(b: Uint8Array): hbb.RendezvousMessage {
  if (b.byteLength > MAX_FRAME_BYTES) throw new ViewerError('LIMIT', `frame of ${b.byteLength} bytes exceeds the limit`);
  try { return hbb.RendezvousMessage.decode(b); } catch { throw new ViewerError('PROTOCOL', 'malformed rendezvous message'); }
}
