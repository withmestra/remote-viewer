// SPDX-License-Identifier: AGPL-3.0-only
// What this session may do, and the one-line state the page should show. Two sources feed it: the ticket (a hint,
// known before the screen answers) and the screen's own permission messages (the authority, they win).
import type { TicketInfo } from './ticket.js';

export interface Capabilities {
  /** The picture is shown. */
  view: boolean;
  /** Mouse and keyboard reach the screen: control granted AND the screen has input devices AND the host has not turned it off. */
  input: boolean;
  /** Text clipboard may move both ways. */
  clipboard: boolean;
  /** File transfer may be opened (needs a FileTransport, see files.ts). */
  file: boolean;
  /** The screen shows a "being viewed" notice for this session. */
  notice: boolean;
  /** Why input is off, when the request was for control. */
  inputOffReason?: 'ticket-view-only' | 'screen-has-no-input' | 'host-disabled' | 'view-requested';
}

export interface CapabilityInputs {
  wantControl: boolean;
  /** Absent for a plain password login: the screen decides, nothing is assumed. */
  ticket?: TicketInfo;
  /** The service knows whether the screen has a keyboard or touch; false makes the session viewing-only. Default true. */
  screenHasInput?: boolean;
  /** Clipboard wanted for a password login (tickets say it themselves). */
  clipboardWanted?: boolean;
  /** Permission messages the host sent, by name. */
  host?: { keyboard?: boolean; clipboard?: boolean; file?: boolean };
}

export function computeCapabilities(i: CapabilityInputs): Capabilities {
  const ticketControl = i.ticket ? i.ticket.perms.control : true;
  const hasInput = i.screenHasInput !== false;
  let inputOffReason: Capabilities['inputOffReason'];
  if (!i.wantControl) inputOffReason = 'view-requested';
  else if (!ticketControl) inputOffReason = 'ticket-view-only';
  else if (!hasInput) inputOffReason = 'screen-has-no-input';
  else if (i.host?.keyboard === false) inputOffReason = 'host-disabled';
  const input = inputOffReason === undefined;
  const clipboard = input && (i.ticket ? i.ticket.flags.clipboard : Boolean(i.clipboardWanted)) && i.host?.clipboard !== false;
  const file = input && Boolean(i.ticket?.flags.file) && i.host?.file !== false;
  return { view: true, input, clipboard, file, notice: Boolean(i.ticket?.flags.notice), ...(inputOffReason ? { inputOffReason } : {}) };
}

export type SessionBannerKind = 'connecting' | 'reconnecting' | 'stalled' | 'ended' | 'controlling' | 'viewing' | 'viewing-no-input' | 'viewing-ticket';
export interface SessionBanner { kind: SessionBannerKind; text: string; detail?: string; }

/** The state line for the page, from the session state and capabilities. Plain words, no brand. */
export function describeSession(s: { state: 'connecting' | 'connected' | 'reconnecting' | 'closed'; stalled?: boolean; caps: Capabilities }): SessionBanner {
  if (s.state === 'connecting') return { kind: 'connecting', text: 'Connecting' };
  if (s.state === 'reconnecting') return { kind: 'reconnecting', text: 'Connection lost. Reconnecting', detail: 'The picture will return when the screen answers.' };
  if (s.state === 'closed') return { kind: 'ended', text: 'Session ended' };
  if (s.stalled) return { kind: 'stalled', text: 'Waiting for the screen', detail: 'No data has arrived for a moment.' };
  const c = s.caps;
  if (c.input) return { kind: 'controlling', text: 'Controlling this screen', detail: c.clipboard ? 'Clipboard is on.' : undefined };
  switch (c.inputOffReason) {
    case 'screen-has-no-input': return { kind: 'viewing-no-input', text: 'Viewing only', detail: `This screen has no touch or keyboard. ${c.notice ? 'People near it see a notice that it is being viewed. ' : ''}The session ends from the console or at its time limit.` };
    case 'ticket-view-only': return { kind: 'viewing-ticket', text: 'Viewing only', detail: 'This session was not granted control.' };
    case 'host-disabled': return { kind: 'viewing-ticket', text: 'Viewing only', detail: 'The screen has turned input off.' };
    default: return { kind: 'viewing', text: 'Viewing only' };
  }
}
