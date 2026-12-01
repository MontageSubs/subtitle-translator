import type { TranslationRequest, WireCue } from "./types";

export function assembleTranslationBody(credentials: Record<string, unknown>, job: TranslationRequest, cues: WireCue[]): Record<string, unknown> {
  const { source, target, provider, glossary, sceneChangeSeconds, caseSensitiveTerms, contextText, contextNeedsTranslation, retryToken, requestRetryToken, isRetry, attemptNumber, batchReport } = job;
  return { ...credentials, source, target, provider, glossary, sceneChangeSeconds, caseSensitiveTerms, contextText, contextNeedsTranslation, retryToken, requestRetryToken, isRetry, attemptNumber, batchReport, cues };
}
