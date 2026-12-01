import { isLegacyJob, upgradeLegacyJob, withCompactLayouts } from "./historyMigration";
import { packSubtitle, unpackSubtitle, PackedSubtitle } from "./subtitleCodec";
import type { HistoryJob, HistoryJobBody, HistoryJobHead, HistoryJobSettings, StoredHead } from "./historyTypes";

export const HISTORY_SCHEMA = 4;
export const SIGNED_SCHEMA = 4;
export const HISTORY_FORMAT = "Montage Subtitle Translator History";

const PACKED_SCHEMA = 3;

export const schemaOf = (raw: any): number => (Number.isInteger(raw?.schema) ? raw.schema : 1);

const hasJobShape = (raw: any): boolean =>
  typeof raw?.id === "string" &&
  typeof raw.createdAt === "number" &&
  Array.isArray(raw.subtitles) &&
  raw.subtitles.every((subtitle: any) => Array.isArray(subtitle?.cues));

function unpackJob(raw: any): any {
  try {
    return { ...raw, subtitles: raw.subtitles.map(unpackSubtitle) };
  } catch {
    return undefined;
  }
}

export function readJob(raw: any): HistoryJob | undefined {
  const version = schemaOf(raw);
  if (version > HISTORY_SCHEMA) return undefined;
  const expanded = version >= PACKED_SCHEMA ? unpackJob(raw) : raw;
  if (!hasJobShape(expanded)) return undefined;
  if (isLegacyJob(expanded)) return withCompactLayouts(upgradeLegacyJob(expanded));
  const { schema, format, ...job } = expanded;
  return version < PACKED_SCHEMA ? withCompactLayouts(job) : job;
}

type PortableJob = Omit<HistoryJob, "subtitles"> & { format: string; schema: number; subtitles: PackedSubtitle[] };

export const toPortableJob = (job: HistoryJob): PortableJob => ({ format: HISTORY_FORMAT, schema: HISTORY_SCHEMA, ...job, subtitles: job.subtitles.map(packSubtitle) });

const HEAD_FIELDS = ["id", "historyId", "engine", "provider", "title", "sourceLang", "targetLang", "glossary", "contextText", "caseSensitiveTerms", "incomplete", "createdAt", "updatedAt"] as const;

const isHeadField = (key: string): boolean => (HEAD_FIELDS as readonly string[]).includes(key);

export const touchesBody = (changes: object): boolean => Object.keys(changes).some((key) => !isHeadField(key));

type JobFields = HistoryJobHead & HistoryJobSettings;

function splitFields(fields: JobFields): { head: HistoryJobHead; settings: HistoryJobSettings } {
  const settings = Object.fromEntries(Object.entries(fields).filter(([key]) => !isHeadField(key))) as HistoryJobSettings;
  const head = Object.fromEntries(HEAD_FIELDS.map((field) => [field, fields[field]])) as unknown as HistoryJobHead;
  return { head, settings };
}

export function headOfJob({ subtitles, ...fields }: HistoryJob): StoredHead {
  const { head, settings } = splitFields(fields);
  return {
    ...head,
    settings,
    cueCount: subtitles.reduce((sum, subtitle) => sum + subtitle.cues.length, 0),
    files: subtitles.map((subtitle) => ({ id: subtitle.id, name: subtitle.filename || subtitle.sourceFilename || subtitle.relativePath || "", incomplete: subtitle.incomplete, sourceLang: subtitle.sourceLang })),
  };
}

export function joinJob(head: StoredHead, body: HistoryJobBody): HistoryJob {
  const { cueCount, files, settings, revision, schema, ...headFields } = head;
  return { ...headFields, ...settings, ...body };
}

export function amendStoredHead(stored: StoredHead, changes: Partial<JobFields>): StoredHead {
  if (!stored.settings) return { ...stored, ...changes };
  const { cueCount, files, settings, revision, schema, ...headFields } = stored;
  const amended = splitFields({ ...headFields, ...settings, ...changes });
  return { ...amended.head, settings: amended.settings, cueCount, files, revision, schema };
}
