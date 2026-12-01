import { Cue, SubtitleFormat } from "../subtitle/types";
import { normalizeNewlines } from "../subtitle/formats/text";
import { renderTaggedText } from "../subtitle/formats/ass/overrides";
import { decodeSubtitleBytes, encodeSubtitleText, SourceFormat } from "../subtitle/extraction/encoding";
import { historyCuesToCues } from "./historyRender";
import { slotMarker, SLOT_CLOSE, SLOT_OPEN, SLOT_PATTERN } from "./layoutCodec";
import { findSourceRecord, scanSourceRecords, timeSlots, RecordMatch, SourceRecord } from "./sourceRecords";
import type { HistorySubtitle } from "./historyTypes";

const ASS_LINE_BREAK = "\\N";
const DEFAULT_SOURCE_FORMAT: SourceFormat = { encoding: "utf-8", bom: false, newline: "lf" };

type Slot = readonly [key: string, value: string | undefined];

function cueSettingsValue(cue: Cue, format: SubtitleFormat): string | undefined {
  if (format === "ass") return cue.cueSettings?.includes("|") ? cue.cueSettings.split("|").slice(1).join(",") : undefined;
  return cue.cueSettings;
}

const headerSlots = (cue: Cue, index: number): Slot[] => [["h", index === 0 ? cue.assHeader ?? cue.vttHeader : undefined]];

const blockSlots = (prefix: "l" | "r", blocks: string[] | undefined): Slot[] => (blocks ?? []).map((block, position): Slot => [`${prefix}${position}`, block]);

function textSlots(cue: Cue, format: SubtitleFormat): Slot[] {
  if (format !== "ass") return [["t", cue.text]];
  if (cue.assTags) return [["m", renderTaggedText(cue.text, cue)]];
  return [["t", cue.text], ["n", cue.text.split("\n").join(ASS_LINE_BREAK)]];
}

function sourceTextSlot(cue: Cue, format: SubtitleFormat): Slot {
  const slots = textSlots(cue, format);
  return slots[cue.text.includes("\n") ? slots.length - 1 : 0];
}

function expansionSlots(cue: Cue, index: number, format: SubtitleFormat): Map<string, string | undefined> {
  return new Map<string, string | undefined>([
    ...headerSlots(cue, index),
    ...blockSlots("l", cue.leadingBlocks),
    ["i", cue.identifier],
    ...timeSlots("s", cue.start_ms, format),
    ...timeSlots("e", cue.end_ms, format),
    ["c", cueSettingsValue(cue, format)],
    ...textSlots(cue, format),
    ...blockSlots("r", cue.trailingBlocks),
  ]);
}

function createLayoutWriter(text: string) {
  let cursor = 0;
  let layout = "";
  function claim(index: number, key: string, position: number, length: number): void {
    if (position < cursor) return;
    layout += `${text.slice(cursor, position)}${slotMarker(index, key)}`;
    cursor = position + length;
  }
  return {
    claim,
    claimFirst(index: number, [key, value]: Slot, from: number, to: number): void {
      if (!value) return;
      const position = text.indexOf(value, Math.max(from, cursor));
      if (position >= 0 && position + value.length <= to) claim(index, key, position, value.length);
    },
    claimLast(index: number, [key, value]: Slot, from: number, to: number): void {
      if (!value || value.length > to) return;
      const position = text.lastIndexOf(value, to - value.length);
      if (position >= from) claim(index, key, position, value.length);
    },
    finish: (): string => layout + text.slice(cursor),
    position: (): number => cursor,
  };
}

type LayoutWriter = ReturnType<typeof createLayoutWriter>;

function claimTime(writer: LayoutWriter, index: number, spellings: [string, string][], position: number, token: string): void {
  const spelled = spellings.find(([, value]) => value === token);
  if (spelled) writer.claim(index, spelled[0], position, token.length);
}

function claimCue(writer: LayoutWriter, cue: Cue, index: number, format: SubtitleFormat, record: SourceRecord): void {
  for (const slot of [...headerSlots(cue, index), ...blockSlots("l", cue.leadingBlocks)]) writer.claimFirst(index, slot, 0, record.from);
  writer.claimLast(index, ["i", cue.identifier], writer.position(), record.from);
  claimTime(writer, index, timeSlots("s", cue.start_ms, format), record.startAt, record.startToken);
  claimTime(writer, index, timeSlots("e", cue.end_ms, format), record.endAt, record.endToken);
  writer.claimFirst(index, ["c", cueSettingsValue(cue, format)], record.from, record.lineEnd);
  writer.claimLast(index, sourceTextSlot(cue, format), Math.max(writer.position(), record.from), record.to);
  for (const slot of blockSlots("r", cue.trailingBlocks)) writer.claimFirst(index, slot, record.to, Infinity);
}

function recordMatchOf(text: string, cue: Cue, format: SubtitleFormat): RecordMatch {
  const [, body] = sourceTextSlot(cue, format);
  const skippedBlocks = new Set(cue.leadingBlocks);
  return {
    holdsBody: ({ from, to }) => Boolean(body) && text.slice(from, to).trimEnd().endsWith(body!),
    isForeign: ({ from, lineEnd }) => skippedBlocks.has(text.slice(from, lineEnd)),
  };
}

export function buildSourceLayout(rawText: string, cues: Cue[], format: SubtitleFormat): string | undefined {
  const text = normalizeNewlines(rawText);
  if (text.includes(SLOT_OPEN) || text.includes(SLOT_CLOSE)) return undefined;
  const records = scanSourceRecords(text, format);
  const writer = createLayoutWriter(text);
  let next = 0;
  cues.forEach((cue, index) => {
    const found = findSourceRecord(records, next, cue, recordMatchOf(text, cue, format));
    if (found < 0) return;
    claimCue(writer, cue, index, format, records[found]);
    next = found + 1;
  });
  return writer.finish();
}

export function expandSourceLayout(layout: string, cues: Cue[], format: SubtitleFormat): string {
  const slotsByCue = cues.map((cue, index) => expansionSlots(cue, index, format));
  return layout.replace(SLOT_PATTERN, (_, index: string, key: string) => slotsByCue[Number(index)]?.get(key) ?? "");
}

export function restoreSourceFile(subtitle: HistorySubtitle): { text: string; bytes: Uint8Array } | null {
  if (!subtitle.sourceLayout) return null;
  const text = expandSourceLayout(subtitle.sourceLayout, historyCuesToCues(subtitle.cues), subtitle.originFormat ?? subtitle.format);
  const bytes = encodeSubtitleText(text, subtitle.sourceFormat ?? DEFAULT_SOURCE_FORMAT);
  return { text: decodeSubtitleBytes(bytes).text, bytes };
}
