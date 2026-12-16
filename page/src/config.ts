// SPDX-License-Identifier: AGPL-3.0-only
// The page's own configuration (config.json beside the page, set by whoever serves it). A link may only pick one of the
// relays listed here; it can never add one.

import { relayUrlOk } from './link.js';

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
  /** The relay used when the link names none (index into relays, default 0). */
  defaultRelay?: number;
  /** Where the exact source and licences are: addresses on the page's own origin are best (the build writes source/ beside the page). */
  links: { viewerSource: string; viewerLicences: string; hostSource: string; hostLicences: string; support?: string; status?: string;
    /** The host builds whose source is published beside the page, by the version the screen reports. A screen whose version is not listed is told so. */
    hostBuilds?: HostBuild[] };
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
  if (c.links.hostBuilds !== undefined && (!Array.isArray(c.links.hostBuilds) || c.links.hostBuilds.some((b) => !b || typeof b.version !== 'string' || typeof b.commit !== 'string' || typeof b.source !== 'string' || typeof b.licences !== 'string'))) return null;
  return c as Config;
}

/** The published host build that matches the version a screen reports, or null. */
export const hostBuildFor = (cfg: Config, version: string): HostBuild | null => cfg.links.hostBuilds?.find((b) => b.version === version) ?? null;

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
