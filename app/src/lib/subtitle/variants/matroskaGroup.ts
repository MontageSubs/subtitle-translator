import { openMkv, type ExtractOptions, type SubtitleFormat as MkvSubtitleFormat, type SubtitleTrack } from "mkv-subs";
import { createId } from "../../../utils/id";
import { workersFunctional } from "../../../utils/workerProbe";
import type { SubtitleFormat } from "../types";
import { baseNameOf } from "./baseName";
import { trackVariants } from "./documentVariants";
import { resolveTrackLanguageHint } from "./trackLanguage";
import { flagsFromTrackName } from "./trackNameTraits";
import { inferHearingImpaired } from "./hearingImpairedInference";
import { audioLanguagesOf, originalLanguagesOf } from "./originalLanguage";
import type { SubtitleVariant, VariantGroup } from "./types";

export type MatroskaRejection = "noSupportedSubtitle";

export type MatroskaOutcome = { kind: "group"; group: VariantGroup; hasSkippedTracks: boolean } | { kind: "rejected"; reason: MatroskaRejection };

export type MatroskaReadOptions = Required<Pick<ExtractOptions, "signal" | "pause" | "onProgress">>;

export { warmUpWorkers as warmMatroskaWorkers } from "mkv-subs";

const WEBM_DESCRIPTIONS_CODEC = "D_WEBVTT/DESCRIPTIONS";

const isDialogueTrack = ({ format, codecId }: SubtitleTrack): boolean => format !== null && codecId !== WEBM_DESCRIPTIONS_CODEC;

const documentFormatOf = (format: MkvSubtitleFormat): SubtitleFormat => (format === "ssa" ? "ass" : format);

export async function readMatroskaGroup(file: File, relativePath: string, options: MatroskaReadOptions): Promise<MatroskaOutcome> {
  const video = await openMkv(file, { signal: options.signal });
  const wanted = video.subtitleTracks.filter(isDialogueTrack).map((track) => track.number);
  if (!wanted.length) return { kind: "rejected", reason: "noSupportedSubtitle" };
  const { subtitles, failures } = await video.extract({ ...options, tracks: wanted, mode: "sampled", workers: (await workersFunctional()) ? undefined : 0 });
  if (!subtitles.length && failures.length) throw failures[0].error;
  for (const { track, error } of failures) console.warn(`[subtitle-translator] Skipped track ${track.number} of "${relativePath}"`, error);
  const baseName = baseNameOf(relativePath);
  const variants: SubtitleVariant[] = [];
  for (const { track, format, text } of subtitles) {
    const nameFlags = flagsFromTrackName(track.name);
    const metadata = { ...track, isForced: track.isForced || nameFlags.isForced, isHearingImpaired: track.isHearingImpaired || nameFlags.isHearingImpaired };
    variants.push(...await trackVariants({ baseName, format: documentFormatOf(format), text }, metadata, resolveTrackLanguageHint(track)));
  }
  if (!variants.length) return { kind: "rejected", reason: "noSupportedSubtitle" };
  const originalLanguages = await originalLanguagesOf(baseName, audioLanguagesOf(video.audioTracks));
  return { kind: "group", group: { id: createId(), relativePath, baseName, variants: inferHearingImpaired(variants), originalLanguages }, hasSkippedTracks: failures.length > 0 };
}
