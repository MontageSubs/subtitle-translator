import type { Cue, SubtitleFormat } from "../subtitle/types";
import { msToAssTime, msToSrtTime, msToVttTime, parseAssTimestamp, timeToMs } from "../subtitle/formats/clock";

export interface SourceRecord {
  from: number;
  lineEnd: number;
  to: number;
  startAt: number;
  startToken: string;
  startMs: number;
  endAt: number;
  endToken: string;
  endMs: number;
}

interface TimingSyntax {
  line: RegExp;
  parse(token: string): number;
  spellings: ((ms: number) => string)[];
  blockEnd?: RegExp;
}

const CUE_TIMING_LINE = /^[^\n]*?((?:\d+:)?\d+:\d+[,.]\d+)[ \t]*-->[ \t]*((?:\d+:)?\d+:\d+[,.]\d+)[^\n]*$/gm;
const ASS_TIMING_LINE = /^Dialogue:[^,\n]*,[ \t]*(\d+:\d+:\d+(?:\.\d+)?)[ \t]*,[ \t]*(\d+:\d+:\d+(?:\.\d+)?)[ \t]*,[^\n]*$/gm;
const BLANK_LINE = /\n\s*\n/g;
const ZERO_HOURS = /^00:/;

const msToHourlessVttTime = (ms: number): string => msToVttTime(ms).replace(ZERO_HOURS, "");

const SYNTAX: Record<SubtitleFormat, TimingSyntax> = {
  srt: { line: CUE_TIMING_LINE, parse: timeToMs, spellings: [msToSrtTime, msToVttTime], blockEnd: BLANK_LINE },
  vtt: { line: CUE_TIMING_LINE, parse: timeToMs, spellings: [msToVttTime, msToHourlessVttTime], blockEnd: BLANK_LINE },
  ass: { line: ASS_TIMING_LINE, parse: parseAssTimestamp, spellings: [msToAssTime] },
};

const spellingKey = (key: string, spelling: number): string => (spelling ? `${key}${spelling}` : key);

export function timeSlots(key: "s" | "e", ms: number, format: SubtitleFormat): [string, string][] {
  return SYNTAX[format].spellings.map((spell, spelling) => [spellingKey(key, spelling), spell(ms)]);
}

function blockEndAfter(text: string, pattern: RegExp, position: number): number {
  pattern.lastIndex = position;
  return pattern.exec(text)?.index ?? text.length;
}

export function scanSourceRecords(text: string, format: SubtitleFormat): SourceRecord[] {
  const { line, parse, blockEnd } = SYNTAX[format];
  return Array.from(text.matchAll(line), (match) => {
    const [content, startToken, endToken] = match;
    const from = match.index!;
    const lineEnd = from + content.length;
    const startOffset = content.indexOf(startToken);
    return {
      from,
      lineEnd,
      to: blockEnd ? blockEndAfter(text, blockEnd, lineEnd) : lineEnd,
      startAt: from + startOffset,
      startToken,
      startMs: parse(startToken),
      endAt: from + content.indexOf(endToken, startOffset + startToken.length),
      endToken,
      endMs: parse(endToken),
    };
  });
}

const isTimedLike = (record: SourceRecord | undefined, cue: Cue): boolean => record?.startMs === cue.start_ms && record.endMs === cue.end_ms;

export interface RecordMatch {
  holdsBody(record: SourceRecord): boolean;
  isForeign(record: SourceRecord): boolean;
}

export function findSourceRecord(records: SourceRecord[], from: number, cue: Cue, { holdsBody, isForeign }: RecordMatch): number {
  let first = from;
  while (first < records.length && !isTimedLike(records[first], cue)) first++;
  let fallback = -1;
  for (let index = first; isTimedLike(records[index], cue); index++) {
    if (isForeign(records[index])) continue;
    if (holdsBody(records[index])) return index;
    if (fallback < 0) fallback = index;
  }
  return fallback;
}
