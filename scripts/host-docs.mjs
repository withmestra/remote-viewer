// SPDX-License-Identifier: AGPL-3.0-only
// The licence and source documents the host source must carry, finished: the page must not publish what the signing tool refuses.
import { execFileSync } from 'node:child_process';

export const HOST_DOCS = ['rustdesk/LICENCE', 'rustdesk/NOTICE', 'rustdesk/SOURCE-OFFER.md', 'rustdesk/MODIFICATIONS.md', 'rustdesk/THIRD-PARTY-LICENCES.txt'];
// "to be filled in" in any case; our own marker "NOT INCLUDED" exactly: real third-party licence texts say "This code is not included".
export const UNFINISHED = /(?:[tT][oO] [bB][eE] [fF][iI][lL][lL][eE][dD] [iI][nN])|NOT INCLUDED/;

/** Problems in the host's committed documents (read from HEAD, not the working tree). `read(path)` returns the text or null when missing. */
export function hostDocProblems(read, docs = HOST_DOCS) {
  const p = [];
  for (const f of docs) {
    const t = read(f);
    if (t === null) p.push(`${f} is missing`);
    else if (UNFINISHED.test(t)) p.push(`${f} still says "${UNFINISHED.exec(t)[0]}"`);
  }
  return p;
}

/** `read` for a git repo at HEAD. */
export const gitReader = (repo) => (f) => { try { return execFileSync('git', ['-C', repo, 'show', `HEAD:${f}`], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return null; } };
