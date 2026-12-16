// SPDX-License-Identifier: AGPL-3.0-only
// Which codecs this browser can really decode, and what we tell the host.
// The host picks H.265 first when it is offered; browsers cannot decode it reliably, so H.265 is
// NEVER advertised: only codecs VideoDecoder.isConfigSupported confirms are put in the LoginRequest.
import { hbb } from './proto.js';
import { ViewerError } from './errors.js';

export type CodecName = 'h264' | 'vp9' | 'av1' | 'vp8';
/** Order of preference: H.264 is universal and hardware decoded almost everywhere. */
export const CODEC_ORDER: readonly CodecName[] = ['h264', 'vp9', 'av1'];

/** Candidate WebCodecs strings per codec, most capable first. H.264 is Annex B (no `description`). */
export const CODEC_CANDIDATES: Record<CodecName, readonly string[]> = {
  h264: ['avc1.640033', 'avc1.4D4033', 'avc1.42E033', 'avc1.42E01F'],
  vp9: ['vp09.00.41.08', 'vp09.00.10.08'],
  av1: ['av01.0.08M.08'],
  vp8: ['vp8'],
};

export interface ProbeConfig { codec: string; hardwareAcceleration: 'prefer-hardware' | 'no-preference'; codedWidth: number; codedHeight: number; optimizeForLatency: true }
/** Injected so tests run without a browser; the default is VideoDecoder.isConfigSupported. */
export type ProbeFn = (config: ProbeConfig) => Promise<boolean>;

export interface CodecChoice { codec: CodecName; codecString: string; hardwareAcceleration: ProbeConfig['hardwareAcceleration'] }
export interface CodecSupport { supported: CodecChoice[] }

export const webCodecsProbe: ProbeFn = async (config) => {
  const VD = (globalThis as { VideoDecoder?: { isConfigSupported(c: unknown): Promise<{ supported?: boolean }> } }).VideoDecoder;
  if (!VD) return false;
  try { return Boolean((await VD.isConfigSupported(config)).supported); } catch { return false; }
};

/**
 * Probes H.264, VP9 and AV1 in parallel, trying hardware first and then any decoder, returns them in
 * preference order. Throws NO_DECODER (before any socket is opened) when there are none.
 */
export async function detectCodecs(probe: ProbeFn = webCodecsProbe, only?: readonly CodecName[]): Promise<CodecSupport> {
  // An explicit list is also the preference order (the first supported one is what the host is asked for).
  const wanted: CodecName[] = only ? [...only] : [...CODEC_ORDER];
  const found = await Promise.all(wanted.map(async (codec): Promise<CodecChoice | null> => {
    for (const hardwareAcceleration of ['prefer-hardware', 'no-preference'] as const) {
      for (const codecString of CODEC_CANDIDATES[codec]) {
        if (await probe({ codec: codecString, hardwareAcceleration, codedWidth: 1920, codedHeight: 1080, optimizeForLatency: true })) {
          return { codec, codecString, hardwareAcceleration };
        }
      }
    }
    return null;
  }));
  const supported = found.filter((c): c is CodecChoice => c !== null);
  if (!supported.length) throw new ViewerError('NO_DECODER', 'this browser cannot decode H.264, VP9 or AV1');
  return { supported };
}

/** The SupportedDecoding put in LoginRequest.option. H.265 is always 0; VP8 only when asked for. */
export function buildSupportedDecoding(s: CodecSupport): hbb.ISupportedDecoding {
  const has = (c: CodecName) => s.supported.some((x) => x.codec === c);
  const first = s.supported[0]!.codec;
  const P = hbb.SupportedDecoding.PreferCodec;
  return {
    ability_h264: has('h264') ? 1 : 0,
    ability_vp9: has('vp9') ? 1 : 0,
    ability_av1: has('av1') ? 1 : 0,
    ability_h265: 0,
    ability_vp8: has('vp8') ? 1 : 0,
    prefer: first === 'h264' ? P.H264 : first === 'vp9' ? P.VP9 : first === 'vp8' ? P.VP8 : P.AV1,
    prefer_chroma: hbb.Chroma.I420,
  };
}
