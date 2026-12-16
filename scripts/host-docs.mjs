// SPDX-License-Identifier: AGPL-3.0-only
// The licence and source documents the host source must carry, finished: the page must not publish what the signing tool refuses.
import { execFileSync } from 'node:child_process';

/** Must exist (at the host's HEAD) and be finished. */
export const HOST_DOCS = ['LICENSE', 'rustdesk/LICENCE', 'rustdesk/NOTICE', 'rustdesk/SOURCE-OFFER.md', 'rustdesk/MODIFICATIONS.md', 'rustdesk/THIRD-PARTY-LICENCES.txt'];
/** The page copies these into the licences file it publishes when they exist, so when present they must be finished too (not required to exist). */
export const HOST_DOCS_IF_PRESENT = ['NOTICE', 'LICENCE', 'mestra-host/NOTICE', 'docs/dependencies-licences.md', 'docs/git-dependency-licences.txt'];
// "to be filled in" in any letter case and across any white space (a line break included); our own marker "NOT INCLUDED" in capitals only, because real
// third-party licence texts say "This code is not included".
export const UNFINISHED = /[tT][oO]\s+[bB][eE]\s+[fF][iI][lL][lL][eE][dD]\s+[iI][nN]|NOT\s+INCLUDED/;
/** A document that is only a placeholder word. */
export const PLACEHOLDER = /^[\s\p{P}]*(todo|tbd|fixme|xxx|placeholder|n\/a|none|empty|coming soon)[\s\p{P}]*$/iu;

/** Problems in the host's committed documents (read from HEAD, not the working tree). `read(path)` returns the text or null when missing. */
export function hostDocProblems(read, docs = HOST_DOCS, optional = HOST_DOCS_IF_PRESENT) {
  const p = [];
  const check = (f, t) => {
    if (t.trim() === '') p.push(`${f} is empty`);
    else if (PLACEHOLDER.test(t)) p.push(`${f} holds only a placeholder`);
    else { const m = UNFINISHED.exec(t); if (m) p.push(`${f} still says "${m[0].replace(/\s+/g, ' ')}"`); }
  };
  for (const f of docs) { const t = read(f); if (t === null) p.push(`${f} is missing`); else check(f, t); }
  for (const f of optional) { const t = read(f); if (t !== null) check(f, t); }
  return p;
}

/** `read` for a git repo at HEAD. */
export const gitReader = (repo) => (f) => { try { return execFileSync('git', ['-C', repo, 'show', `HEAD:${f}`], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return null; } };
