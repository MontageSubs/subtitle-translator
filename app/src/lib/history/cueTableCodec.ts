import type { HistoryCue } from "./historyTypes";

interface Column {
  at?: number[];
  same?: unknown;
  each?: unknown[];
}

export interface CueTable {
  count: number;
  relative?: boolean;
  columns: Record<string, Column>;
}

type Row = Record<string, unknown>;

type Timeline = Pick<HistoryCue, "id" | "start_ms" | "end_ms">;

const MAX_SPARSE_ROWS = 1_000_000;
const ROW_BOUND_KEY = "sourceText";
const MAX_TIMELINE_VALUE = 2 ** 48;
const TIMELINE_KEYS = ["id", "start_ms", "end_ms"] as const;
const TIMELINE_ORIGIN: Timeline = { id: 0, start_ms: 0, end_ms: 0 };

const isTimelineValue = (value: unknown): boolean => Number.isInteger(value) && Math.abs(value as number) <= MAX_TIMELINE_VALUE;

const hasIntegerTimeline = (rows: Row[]): boolean => rows.every((row) => TIMELINE_KEYS.every((key) => isTimelineValue(row[key])));

function relativeTimeline(rows: Row[]): Row[] {
  let previous = TIMELINE_ORIGIN;
  return rows.map((row) => {
    const cue = row as unknown as Timeline;
    const relative = { ...row, id: cue.id - previous.id - 1, start_ms: cue.start_ms - previous.end_ms, end_ms: cue.end_ms - cue.start_ms };
    previous = cue;
    return relative;
  });
}

function absoluteTimeline(rows: Row[]): void {
  let previous = TIMELINE_ORIGIN;
  for (const row of rows) {
    const cue = row as unknown as Timeline;
    cue.id += previous.id + 1;
    cue.start_ms += previous.end_ms;
    cue.end_ms += cue.start_ms;
    previous = cue;
  }
}

function packColumn(rows: Row[], key: string): Column | undefined {
  const gaps: number[] = [];
  const values: unknown[] = [];
  let previous = -1;
  rows.forEach((row, index) => {
    if (row[key] === undefined) return;
    gaps.push(index - previous - 1);
    values.push(row[key]);
    previous = index;
  });
  if (!values.length) return undefined;
  const [first] = values;
  const uniform = key !== ROW_BOUND_KEY && values.length > 1 && (first === null || typeof first !== "object") && values.every((value) => value === first);
  return { ...(values.length < rows.length && { at: gaps }), ...(uniform ? { same: first } : { each: values }) };
}

export function packCueTable(cues: HistoryCue[]): CueTable {
  const source = cues as unknown as Row[];
  const relative = hasIntegerTimeline(source);
  const rows = relative ? relativeTimeline(source) : source;
  const columns: Record<string, Column> = {};
  for (const key of new Set(rows.flatMap((row) => Object.keys(row)))) {
    const column = packColumn(rows, key);
    if (column) columns[key] = column;
  }
  return { count: rows.length, ...(relative && { relative }), columns };
}

export function unpackCueTable({ count, relative, columns }: CueTable): HistoryCue[] {
  const rowLimit = Math.max(MAX_SPARSE_ROWS, columns[ROW_BOUND_KEY]?.each?.length ?? 0);
  if (!Number.isInteger(count) || count < 0 || count > rowLimit) throw new Error("Invalid cue table");
  const rows = Array.from({ length: count }, (): Row => ({}));
  for (const [key, column] of Object.entries(columns)) {
    const length = column.at?.length ?? count;
    let index = -1;
    for (let position = 0; position < length; position++) {
      index += (column.at?.[position] ?? 0) + 1;
      rows[index][key] = column.each ? column.each[position] : column.same;
    }
  }
  if (relative) absoluteTimeline(rows);
  return rows as unknown as HistoryCue[];
}
