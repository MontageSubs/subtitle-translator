import { nonLatinSourceRules, targetRules } from "../rules";
import { loadBurmeseCutter } from "../segmenters/burmese";
import { BURMESE_ORTHOGRAPHY } from "../../common/burmeseOrthography";
import type { LanguageFamily, TargetRules } from "../types";

let rules: TargetRules | undefined;

function burmeseTargetRules(): TargetRules {
  const { proclitics, enclitics, conjunctions } = BURMESE_ORTHOGRAPHY;
  return rules ??= targetRules({
    spaceSeparatesClauses: true,
    breakRule: { noCueStart: new Set(enclitics), noCueEnd: new Set([...proclitics, ...conjunctions]) },
    loadWordCutter: loadBurmeseCutter,
  });
}

export const burmeseFamily: LanguageFamily = {
  codes: ["my"],
  module: { script: "myanmar", source: nonLatinSourceRules, targetFor: burmeseTargetRules },
};
