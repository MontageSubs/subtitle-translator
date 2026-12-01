import { joinCueLines } from "../../lib/subtitle/extraction/styleWraps";
import { computeProofVector } from "../../utils/clientCheck";
import { computeAnswer } from "./challenge";
import { WorkerRequestError } from "./errors";
import { withRetry } from "./retry";
import { openSession, takeSession } from "./session";
import { adoptSession, discardSession } from "./sessionStore";
import { assembleTranslationBody } from "./requestBody";
import { postStream } from "./stream";
import { currentClearance, isTokenFresh } from "./tokens";
import type { JobCallbacks, TranslationRequest, TranslationResult, WireCue } from "./types";
import { noteTranslationSuccess } from "./workerCooldown";

export function isTokenRejection(error: unknown): boolean {
  if (!(error instanceof WorkerRequestError)) return false;
  const { code } = error;
  return (
    code === "token_invalid" ||
    code === "token_replay" ||
    code === "challenge_mismatch" ||
    code === "client_check_failed" ||
    code === "retry_token_invalid"
  );
}

export async function buildSessionCredentials(signal?: AbortSignal): Promise<Record<string, unknown>> {
  const active = await takeSession(signal);
  const proof = await computeProofVector(active.nonce, active.recipe).catch(() => undefined);
  const proofCommitment = proof ? proof.transcript[proof.transcript.length - 1] : NaN;
  const answer = await computeAnswer(active.challengeKey, proofCommitment);
  const clearance = currentClearance();
  return { token: active.token, answer, proof, ...(clearance ? { clearance } : {}) };
}

async function buildSessionBody(job: TranslationRequest, wireCues: WireCue[], signal?: AbortSignal): Promise<Record<string, unknown>> {
  return assembleTranslationBody(await buildSessionCredentials(signal), { ...job, retryToken: undefined }, wireCues);
}

async function attemptTranslation(job: TranslationRequest, { onLog, onProgress, signal }: JobCallbacks): Promise<TranslationResult> {
  const wireCues = job.cues.map(({ id, start_ms, end_ms, text }) => ({ id, start_ms, end_ms, text: joinCueLines(text) }));
  const send = (body: Record<string, unknown>) =>
    postStream("/translations", body, wireCues, { onLog, onProgress, onSession: (payload) => adoptSession(payload) }, signal);
  const useRetryToken = Boolean(job.retryToken && isTokenFresh(job.retryToken));

  try {
    return await send(useRetryToken ? assembleTranslationBody({}, job, wireCues) : await buildSessionBody(job, wireCues, signal));
  } catch (error) {
    if (!isTokenRejection(error)) throw error;
    discardSession();
    onLog?.("Session token rejected by server, acquiring fresh session...");
    await openSession(signal);
    return send(await buildSessionBody(job, wireCues, signal));
  }
}

export async function postTranslation(job: TranslationRequest, callbacks: JobCallbacks = {}): Promise<TranslationResult> {
  const result = await withRetry(() => attemptTranslation(job, callbacks), callbacks.signal);
  noteTranslationSuccess();
  return result;
}
