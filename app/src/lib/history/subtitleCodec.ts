import { packCueTable, unpackCueTable, CueTable } from "./cueTableCodec";
import { packLayout, unpackLayout, PackedLayout } from "./layoutCodec";
import type { HistorySubtitle } from "./historyTypes";

export type PackedSubtitle = Omit<HistorySubtitle, "cues" | "sourceLayout"> & { cues: CueTable; sourceLayout?: PackedLayout };

export function packSubtitle({ cues, sourceLayout, ...fields }: HistorySubtitle): PackedSubtitle {
  return { ...fields, cues: packCueTable(cues), ...(sourceLayout !== undefined && { sourceLayout: packLayout(sourceLayout) }) };
}

export function unpackSubtitle({ cues, sourceLayout, ...fields }: PackedSubtitle): HistorySubtitle {
  return { ...fields, cues: unpackCueTable(cues), ...(sourceLayout !== undefined && { sourceLayout: unpackLayout(sourceLayout) }) };
}
