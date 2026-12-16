// SPDX-License-Identifier: AGPL-3.0-only
// The page's own configuration (config.json beside the page, set by whoever serves it). A link may only pick one of the
// relays listed here; it can never add one.

import { relayUrlOk } from './link.js';
import type { LinkKey } from './signed.js';

export interface RelayEntry { idUrl: string; relayUrl: string; /** hbbs public key, base64 (32 bytes). */ serverKey: string }
export interface HostBuild { version: string; commit: string; source: string; licences: string }
export interface Config {
  /** Shown in the licence card and notices. */
  product: string;
  /** Replaces the word "service" in "ended by the service". */
  operator?: string;
  /** Optional logo file name, same origin. */
  logo?: string;
  /** Optional logo for dark colour schemes. */
  logoDark?: string;
  relays: RelayEntry[];
  /** Public keys that may sign links (a list, so a key can be rotated: add the new one, later remove the old). */
  linkKeys?: LinkKey[];
  /** An explicit TEST setting: an unsigned link is opened, with a visible "Unverified test link" notice. Never set it in production. */
  allowUnsigned?: boolean;
  /** The relay used when the link names none (index into relays, default 0). */
  defaultRelay?: number;
  /** Where the exact source and licences are: addresses on the page's own origin are best (the build writes source/ beside the page). */
  links: { viewerSource: string; viewerLicences: string; hostSource: string; hostLicences: string; support?: string; status?: string;
    /** The host builds whose source is published beside the page, by the version the screen reports. A screen whose version is not listed is told so. */
    hostBuilds?: HostBuild[];
    /** A page listing every published host version and commit. */
    hostVersions?: string };
  /** Origins a link's back address may point to. */
  returnOrigins?: string[];
}

const wss = (u: unknown) => typeof u === 'string' && relayUrlOk(u);
const b64 = (s: unknown) => typeof s === 'string' && /^[A-Za-z0-9+/]{43}=?$/.test(s);

export function parseConfig(raw: unknown): Config | null {
  const c = raw as Partial<Config> | null;
  if (!c || typeof c !== 'object' || typeof c.product !== 'string' || !Array.isArray(c.relays) || c.relays.length === 0 || !c.links) return null;
  for (const r of c.relays) if (!r || !wss(r.idUrl) || !wss(r.relayUrl) || !b64(r.serverKey)) return null;
  for (const k of ['viewerSource', 'viewerLicences', 'hostSource', 'hostLicences'] as const) if (typeof c.links[k] !== 'string') return null;
  if (c.linkKeys !== undefined && (!Array.isArray(c.linkKeys) || c.linkKeys.some((k) => !k || typeof k.id !== 'string' || !isStandardKey(String(k.key))))) return null;
  // Without keys and without the test setting every link would be refused: that is a page that is not set up.
  if (!(c.linkKeys?.length) && c.allowUnsigned !== true) return null;
  if (c.links.hostBuilds !== undefined && (!Array.isArray(c.links.hostBuilds) || c.links.hostBuilds.some((b) => !b || typeof b.version !== 'string' || typeof b.commit !== 'string' || typeof b.source !== 'string' || typeof b.licences !== 'string'))) return null;
  return c as Config;
}

/** A link key is 32 bytes in the one standard spelling: 43 base64url characters whose last one has its two spare bits zero (decode and encode again gives the same text). */
export function isStandardKey(k: string): boolean {
  if (!/^[A-Za-z0-9_-]{43}$/.test(k)) return false;
  try { return btoa(atob(k.replace(/-/g, '+').replace(/_/g, '/') + '=')).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_') === k; } catch { return false; }
}

/** What a screen says about the commit it was built from. */
export type HostCommit = { kind: 'none' } | { kind: 'uncommitted' } | { kind: 'commit'; commit: string };

/**
 * The host reports its commit in `peer_info.platform_additions` (a JSON text) as `mestra_commit`: 40 lowercase hex digits, or the word `uncommitted` for a build
 * made from uncommitted changes. The version stays plain ("1.5.5"), because peers read it as numbers. Anything else is "not reported".
 */
export function hostCommitFrom(platformAdditions: string): HostCommit {
  if (typeof platformAdditions !== 'string' || platformAdditions === '') return { kind: 'none' };
  let o: unknown; try { o = JSON.parse(platformAdditions); } catch { return { kind: 'none' }; }
  const c = o && typeof o === 'object' && !Array.isArray(o) ? (o as Record<string, unknown>).mestra_commit : undefined;
  if (c === 'uncommitted') return { kind: 'uncommitted' };
  return typeof c === 'string' && /^[0-9a-f]{40}$/.test(c) ? { kind: 'commit', commit: c } : { kind: 'none' };
}

/** The published build for what a screen reports. `exact` only for a reported full commit equal to a published build's; never for "uncommitted" or "not reported". */
export function hostBuildFor(cfg: Config, hc: HostCommit): { build: HostBuild | null; exact: boolean } {
  if (hc.kind !== 'commit') return { build: null, exact: false };
  const b = cfg.links.hostBuilds?.find((x) => x.commit.toLowerCase() === hc.commit) ?? null;
  return { build: b, exact: b !== null };
}

/** Where the build puts the source and licences beside the page: used when config.json could not be read. */
export const DEFAULT_CONFIG: Config = { product: 'Remote', relays: [], links: { viewerSource: 'source/viewer.tar.gz', viewerLicences: 'source/LICENSE', hostSource: 'source/', hostLicences: 'source/' } };

const norm = (u: string) => u.replace(/\/+$/, '');

/** The allow-listed relay for a link, or null when the link names one that is not on the list. */
export function pickRelay(cfg: Config, named: string | undefined): RelayEntry | null {
  if (named === undefined) return cfg.relays[cfg.defaultRelay ?? 0] ?? null;
  return cfg.relays.find((r) => norm(r.relayUrl) === norm(named)) ?? null;
}

/** The link's back address when its origin is on the list, else null. */
export function backUrl(cfg: Config, back: string | undefined): string | null {
  if (!back) return null;
  try { const u = new URL(back); return u.protocol === 'https:' && cfg.returnOrigins?.includes(u.origin) ? u.href : null; } catch { return null; }
}
