import { THAI_ORTHOGRAPHY } from "../../common/thaiOrthography";
import { createLineBreakPolicy } from "../shared/breakScoring";
import { createOrthographyRule } from "../shared/orthography";
import { createSourceRules } from "../shared/sourceRules";
import { LanguageModule } from "../shared/types";

export function defineThaiLanguage(code: string): LanguageModule {
  const { proclitics, enclitics, conjunctions } = THAI_ORTHOGRAPHY;
  return {
    id: code,
    script: "thai",
    source: createSourceRules(),
    target: {
      lineBreak: createLineBreakPolicy(createOrthographyRule(proclitics, enclitics, conjunctions), { countsCharacters: true, rewardsSpaceBoundary: true }),
      alignsMusicToTop: false,
    },
  };
}
