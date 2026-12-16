// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest';
import { computeCapabilities, describeSession } from '../src/capabilities.js';
import { parseTicketInfo, FLAG_CLIPBOARD, FLAG_FILE, FLAG_NOTICE } from '../src/ticket.js';
import { makeTicket } from './ticketHelper.js';

const t = (perms: number, flags = 0) => parseTicketInfo(makeTicket({ perms, flags }));

describe('capabilities', () => {
  it('control asked, granted and the screen has input: input on; clipboard and files only from the ticket flags', () => {
    expect(computeCapabilities({ wantControl: true, ticket: t(3) })).toMatchObject({ input: true, clipboard: false, file: false, notice: false });
    expect(computeCapabilities({ wantControl: true, ticket: t(3, FLAG_CLIPBOARD | FLAG_FILE | FLAG_NOTICE) })).toMatchObject({ input: true, clipboard: true, file: true, notice: true });
  });
  it('a view-only ticket downgrades a control request, and says why', () => {
    expect(computeCapabilities({ wantControl: true, ticket: t(1) })).toMatchObject({ input: false, clipboard: false, inputOffReason: 'ticket-view-only' });
  });
  it('a screen with no touch or keyboard is viewing-only whatever was asked', () => {
    expect(computeCapabilities({ wantControl: true, ticket: t(3, FLAG_CLIPBOARD), screenHasInput: false })).toMatchObject({ input: false, clipboard: false, inputOffReason: 'screen-has-no-input' });
  });
  it('the screen\'s own permission messages win over the ticket', () => {
    expect(computeCapabilities({ wantControl: true, ticket: t(3, FLAG_CLIPBOARD | FLAG_FILE), host: { keyboard: false } })).toMatchObject({ input: false, inputOffReason: 'host-disabled', clipboard: false, file: false });
    expect(computeCapabilities({ wantControl: true, ticket: t(3, FLAG_CLIPBOARD | FLAG_FILE), host: { clipboard: false } })).toMatchObject({ input: true, clipboard: false, file: true });
  });
  it('a view request never gets input or clipboard', () => {
    expect(computeCapabilities({ wantControl: false, ticket: t(3, FLAG_CLIPBOARD) })).toMatchObject({ input: false, clipboard: false, inputOffReason: 'view-requested' });
  });
  it('a password login has no ticket: control on if asked, clipboard only when the page wants it', () => {
    expect(computeCapabilities({ wantControl: true })).toMatchObject({ input: true, clipboard: false });
    expect(computeCapabilities({ wantControl: true, clipboardWanted: true })).toMatchObject({ clipboard: true });
  });
});

describe('the state line', () => {
  const caps = (o: Parameters<typeof computeCapabilities>[0]) => computeCapabilities(o);
  it('says what the session is, in plain words, with no brand', () => {
    const view = (c: ReturnType<typeof caps>, extra = {}) => describeSession({ state: 'connected', caps: c, ...extra });
    expect(view(caps({ wantControl: true, ticket: t(3) }))).toMatchObject({ kind: 'controlling', text: 'Controlling this screen' });
    expect(view(caps({ wantControl: false }))).toMatchObject({ kind: 'viewing', text: 'Viewing only' });
    expect(view(caps({ wantControl: true, ticket: t(1) }))).toMatchObject({ kind: 'viewing-ticket' });
    const noInput = view(caps({ wantControl: true, ticket: t(3), screenHasInput: false }));
    expect(noInput.kind).toBe('viewing-no-input'); expect(noInput.detail).toMatch(/no touch or keyboard/);
    expect(view(caps({ wantControl: true }), { stalled: true })).toMatchObject({ kind: 'stalled' });
    expect(describeSession({ state: 'reconnecting', caps: caps({ wantControl: true }) }).kind).toBe('reconnecting');
    expect(describeSession({ state: 'connecting', caps: caps({ wantControl: true }) }).kind).toBe('connecting');
    expect(describeSession({ state: 'closed', caps: caps({ wantControl: true }) }).kind).toBe('ended');
  });
  it('never uses forbidden wording', () => {
    const all = JSON.stringify(['connecting', 'reconnecting', 'closed', 'connected'].flatMap((state) => [true, false].flatMap((stalled) => [{ wantControl: true }, { wantControl: true, screenHasInput: false }, { wantControl: true, ticket: t(1) }].map((i) => describeSession({ state: state as 'connected', stalled, caps: caps(i) })))));
    expect(all).not.toMatch(/end[- ]to[- ]end|claude|anthropic|sonnet|opus|gpt/i);
  });
});
