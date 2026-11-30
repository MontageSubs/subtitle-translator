import { bareStyleName, splitStyleFields, STYLE_FORMAT_FIELDS, STYLES_SECTION_TITLE } from "./styleSection";

const SSA_STYLES_SECTION_TITLE = "[V4 Styles]";
const SSA_STYLE_FORMAT_FIELDS = ["Name", "Fontname", "Fontsize", "PrimaryColour", "SecondaryColour", "TertiaryColour", "BackColour", "Bold", "Italic", "BorderStyle", "Outline", "Shadow", "Alignment", "MarginL", "MarginR", "MarginV", "AlphaLevel", "Encoding"];
const SSA_BACK_ALPHA = 0x80;
const NUMPAD_ALIGNMENT_BY_SSA: Record<string, string> = { 1: "1", 2: "2", 3: "3", 4: "6", 5: "7", 6: "8", 7: "9", 8: "3", 9: "4", 10: "5", 11: "6" };
const ABSENT_IN_SSA: Record<string, string> = { underline: "0", strikeout: "0", scalex: "100", scaley: "100", spacing: "0", angle: "0" };
const HEX_COLOUR_PATTERN = /^(?:&h|0x)([0-9a-f]+)/i;
const SSA_SCRIPT_TYPE_PATTERN = /^ScriptType:\s*v4\.00\s*$/i;
const SSA_EVENT_FORMAT_PATTERN = /^(Format:\s*)Marked(?=\s*,)/i;
const SSA_EVENT_LAYER_PATTERN = /^((?:Dialogue|Comment|Picture|Sound|Movie|Command):\s*)Marked=\d+/;

function assColour(ssaColour: string | undefined, alpha: number): string {
  const hex = HEX_COLOUR_PATTERN.exec(ssaColour ?? "")?.[1];
  const value = (hex ? parseInt(hex, 16) : Number(ssaColour) || 0) >>> 0;
  const byte = (n: number, width: number) => n.toString(16).toUpperCase().padStart(width, "0");
  return `&H${byte(alpha, 2)}${byte(value & 0xffffff, 6)}`;
}

function assStyleRow(line: string, sourceFields: string[]): string {
  const values = splitStyleFields(line);
  const source = new Map(sourceFields.map((field, index) => [field.toLowerCase(), values[index]]));
  const alpha = Math.min(Math.max(Number(source.get("alphalevel")) || 0, 0), 0xff);
  const converted: Record<string, string> = {
    name: bareStyleName(source.get("name") ?? ""),
    primarycolour: assColour(source.get("primarycolour"), alpha),
    secondarycolour: assColour(source.get("secondarycolour"), alpha),
    outlinecolour: assColour(source.get("backcolour"), alpha),
    backcolour: assColour(source.get("backcolour"), SSA_BACK_ALPHA),
    alignment: NUMPAD_ALIGNMENT_BY_SSA[source.get("alignment") ?? ""] ?? "2",
  };
  const row = STYLE_FORMAT_FIELDS.map((field) => {
    const key = field.toLowerCase();
    return converted[key] ?? source.get(key) ?? ABSENT_IN_SSA[key] ?? "0";
  });
  return `Style: ${row.join(",")}`;
}

export function upgradeSsaScript(lines: string[]): string[] {
  if (!lines.some((line) => line.trim() === SSA_STYLES_SECTION_TITLE)) return lines;
  const upgraded: string[] = [];
  let inStyles = false;
  let sourceFields = SSA_STYLE_FORMAT_FIELDS;
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      inStyles = trimmed === SSA_STYLES_SECTION_TITLE;
      upgraded.push(inStyles ? STYLES_SECTION_TITLE : line);
      if (inStyles) upgraded.push(`Format: ${STYLE_FORMAT_FIELDS.join(", ")}`);
    } else if (inStyles && /^Format:/i.test(trimmed)) {
      sourceFields = splitStyleFields(trimmed);
    } else if (inStyles && /^Style:/i.test(trimmed)) {
      upgraded.push(assStyleRow(trimmed, sourceFields));
    } else {
      upgraded.push(
        line
          .replace(SSA_SCRIPT_TYPE_PATTERN, "ScriptType: v4.00+")
          .replace(SSA_EVENT_FORMAT_PATTERN, "$1Layer")
          .replace(SSA_EVENT_LAYER_PATTERN, (_, prefix: string) => `${prefix}0`),
      );
    }
  }
  return upgraded;
}
