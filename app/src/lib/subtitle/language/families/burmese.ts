import { BURMESE_ORTHOGRAPHY } from "../../common/burmeseOrthography";
import { createLineBreakPolicy } from "../shared/breakScoring";
import { createOrthographyRule } from "../shared/orthography";
import { createSourceRules } from "../shared/sourceRules";
import { LanguageModule } from "../shared/types";

export function defineBurmeseLanguage(code: string): LanguageModule {
  const { proclitics, enclitics, conjunctions } = BURMESE_ORTHOGRAPHY;
  return {
    id: code,
    script: "myanmar",
    source: createSourceRules(),
    target: {
      lineBreak: createLineBreakPolicy(createOrthographyRule(proclitics, enclitics, conjunctions), { countsCharacters: true, rewardsSpaceBoundary: true }),
      alignsMusicToTop: false,
    },
  };
}
