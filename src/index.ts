// SPDX-License-Identifier: AGPL-3.0-only
export { connect } from './session.js';
export type { ConnectOptions, Session, ViewerStats, ViewerState, Timestamps, Credential } from './session.js';
export { ViewerError, type ViewerErrorCode } from './errors.js';
export { detectCodecs, buildSupportedDecoding, type CodecName, type CodecSupport, type ProbeFn } from './codecs.js';
export { canvasToRemote, type MouseInput } from './input.js';
export { attachCanvasInput } from './attach.js';
export type { KeyInput, SpecialKey, ShortcutId, SwitchStep, Shortcut } from './keys.js';
export { KeyTracker, keyMessage, specialKeyMessage, SHORTCUTS, shortcutSteps } from './keys.js';
export { parseTicketInfo, type TicketInfo } from './ticket.js';
export { computeCapabilities, describeSession, type Capabilities, type SessionBanner, type SessionBannerKind } from './capabilities.js';
export { browserClipboard, type ClipboardBridge } from './clipboard.js';
export type { FileTransport, RemoteFileEntry, TransferProgress } from './files.js';
export type { Clock } from './session.js';
