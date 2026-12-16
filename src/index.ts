// SPDX-License-Identifier: AGPL-3.0-only
export { connect } from './session.js';
export type { ConnectOptions, Session, ViewerStats, ViewerState, Timestamps, Credential } from './session.js';
export { ViewerError, type ViewerErrorCode } from './errors.js';
export { detectCodecs, buildSupportedDecoding, type CodecName, type CodecSupport, type ProbeFn } from './codecs.js';
export { canvasToRemote, type MouseInput, type KeyInput } from './input.js';
export { attachCanvasInput } from './attach.js';
