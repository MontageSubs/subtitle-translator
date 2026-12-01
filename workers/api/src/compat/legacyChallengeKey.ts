import { compareParts, numericPartsOf } from "../http/clientVersion";
import type { RequestContext } from "../http/context";
import { decodeJson } from "../security/crypto";
import type { SessionPayload } from "../security/session";

const FIRST_CLIENT_READING_KEY_FROM_TOKEN = numericPartsOf("1.5.28")!;

function readsKeyFromToken(clientVersion: string): boolean {
  const parts = numericPartsOf(clientVersion);
  return parts !== null && compareParts(parts, FIRST_CLIENT_READING_KEY_FROM_TOKEN) >= 0;
}

export function legacyChallengeKey(rc: RequestContext, token: string): { challengeKey?: string } {
  if (readsKeyFromToken(rc.clientVersion)) return {};
  const payload = decodeJson<Pick<SessionPayload, "ck">>(token.slice(0, token.indexOf(".")));
  return payload ? { challengeKey: payload.ck } : {};
}
