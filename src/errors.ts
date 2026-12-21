// SPDX-License-Identifier: AGPL-3.0-only
export type ViewerErrorCode =
  | 'NO_DECODER'          // the browser can decode none of H.264, VP9, AV1
  | 'UNREACHABLE'         // a WebSocket could not be opened
  | 'TIMEOUT'
  | 'HOST_OFFLINE'        // hbbs says the host id is unknown or offline
  | 'RATE_LIMITED'        // the relay refused for too many requests in a minute (in words, failure 0): the host is not offline; never retried
  | 'REFUSED'             // hbbs/hbbr refused (licence key, blacklist, ...)
  | 'IDENTITY_INVALID'    // host key not signed by the pinned server key, or id mismatch
  | 'HOST_MISMATCH'      // the host's key is not the pinned one the caller gave: stopped before the login, nothing secret was sent
  | 'PROTOCOL'            // malformed or unexpected message
  | 'LIMIT'               // a bounded queue or frame size was exceeded
  | 'LOGIN_FAILED'        // host rejected the credential
  | 'TICKET_INVALID'      // the session ticket is not a ticket this viewer can read (nothing was sent)
  | 'TICKET_REFUSED'      // the screen refused the ticket (expired, used, wrong screen, signature)
  | 'NO_PERMISSION'       // host refused (input, view...) by policy
  | 'CONNECTION_CLOSED'
  | 'DECODER'             // WebCodecs failed and could not recover
  | 'CANCELLED';

/** Every failure the viewer reports. `message` never contains the credential. */
export class ViewerError extends Error {
  /** `reason` is the word a host from the reasons release adds to a refusal (`Access refused: used`); absent from an older host. */
  constructor(readonly code: ViewerErrorCode, message: string, readonly retryable = false, readonly reason?: string) {
    super(message);
    this.name = 'ViewerError';
  }
}
