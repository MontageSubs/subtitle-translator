export const STYLES_SECTION_TITLE = "[V4+ Styles]";

export const STYLE_FORMAT_FIELDS = ["Name", "Fontname", "Fontsize", "PrimaryColour", "SecondaryColour", "OutlineColour", "BackColour", "Bold", "Italic", "Underline", "StrikeOut", "ScaleX", "ScaleY", "Spacing", "Angle", "BorderStyle", "Outline", "Shadow", "Alignment", "MarginL", "MarginR", "MarginV", "Encoding"];

const FALLBACK_STYLE_NAME = "default";
const STYLE_REFERENCE_PATTERN = /^Dialogue:(?:[^,\n]*,){3}([^,\n]*),|\\r([^\\{}()\n]+)/gm;

export interface StyleColumns {
  name: number;
  font: number;
  size: number;
}

export function splitStyleFields(line: string): string[] {
  return line.slice(line.indexOf(":") + 1).split(",").map((field) => field.trim());
}

export function styleColumns(formatLine: string | undefined): StyleColumns {
  const fields = (formatLine ? splitStyleFields(formatLine) : STYLE_FORMAT_FIELDS).map((field) => field.toLowerCase());
  const at = (field: string, fallback: number) => {
    const index = fields.indexOf(field);
    return index === -1 ? fallback : index;
  };
  return { name: at("name", 0), font: at("fontname", 1), size: at("fontsize", 2) };
}

export function bareStyleName(name: string): string {
  return name.trim().replace(/^\*+/, "");
}

export function sectionBounds(lines: string[], title: string): [number, number] | undefined {
  const start = lines.findIndex((line) => line.trim() === title);
  if (start === -1) return undefined;
  let end = start + 1;
  while (end < lines.length && !lines[end].trim().startsWith("[")) end++;
  return [start, end];
}

export function pruneUnreferencedStyles(header: string, events: string): string {
  const lines = header.split("\n");
  const bounds = sectionBounds(lines, STYLES_SECTION_TITLE);
  if (!bounds) return header;
  const [start, end] = bounds;
  const referenced = new Set<string>();
  for (const [, eventStyle, resetStyle] of events.matchAll(STYLE_REFERENCE_PATTERN)) {
    referenced.add(bareStyleName(eventStyle ?? resetStyle));
  }
  const { name } = styleColumns(lines.slice(start + 1, end).find((line) => /^\s*Format:/i.test(line)));
  return lines
    .filter((line, index) => {
      if (index <= start || index >= end || !/^\s*Style:/i.test(line)) return true;
      const styleName = bareStyleName(splitStyleFields(line)[name] ?? "");
      return referenced.has(styleName) || styleName.toLowerCase() === FALLBACK_STYLE_NAME;
    })
    .join("\n");
}
