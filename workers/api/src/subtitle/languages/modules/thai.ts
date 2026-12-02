import { nonLatinSourceRules, targetRules } from "../rules";
import { loadThaiCutter } from "../segmenters/thai";
import { THAI_ORTHOGRAPHY } from "../../common/thaiOrthography";
import type { LanguageFamily, TargetRules } from "../types";

let rules: TargetRules | undefined;

function thaiTargetRules(): TargetRules {
  const { proclitics, enclitics, conjunctions } = THAI_ORTHOGRAPHY;
  return rules ??= targetRules({
    spaceSeparatesClauses: true,
    breakRule: { noCueStart: new Set(enclitics), noCueEnd: new Set([...proclitics, ...conjunctions]) },
    loadWordCutter: loadThaiCutter,
  });
}

export const thaiFamily: LanguageFamily = {
  codes: ["th"],
  module: { script: "thai", source: nonLatinSourceRules, targetFor: thaiTargetRules },
};
