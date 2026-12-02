import { reportFault } from "../../../logging/fault";
import type { WordCutter } from "../types";
import { reuseTokenizedSlices } from "./sliceReuse";

export function createNativeCutterLoader(locale: string, faultLabel: string): () => Promise<WordCutter | null> {
  let cutter: WordCutter | null | undefined;
  return async () => {
    if (cutter !== undefined) return cutter;
    if (typeof Intl.Segmenter !== "function") {
      reportFault(faultLabel, new Error("Intl.Segmenter is not available"));
      return (cutter = null);
    }
    const segmenter = new Intl.Segmenter(locale, { granularity: "word" });
    return (cutter = reuseTokenizedSlices((text) => Array.from(segmenter.segment(text), (part) => part.segment)));
  };
}
