import { SESSION_USABLE_RATIO } from "../../config/environment";
import { STORAGE_KEYS } from "../../config/storage";
import { persistentStorage } from "../../utils/safeStorage";
import { WorkerRequestError } from "./errors";
import { readSessionClaims, type SessionClaims } from "./tokens";
import type { WorkerSessionPayload } from "./types";

export interface Session extends WorkerSessionPayload, SessionClaims {
  issuedAt: number;
}

const TAKE_LOCK = `${STORAGE_KEYS.session}:take`;

let unpersisted: Session | null = null;

function isFresh(candidate: Session | null): candidate is Session {
  if (candidate === null) return false;
  const elapsed = Date.now() - candidate.issuedAt;
  return elapsed >= 0 && elapsed < candidate.ttl * SESSION_USABLE_RATIO;
}

function readFreshSession(): Session | null {
  const stored = persistentStorage.readJson<Session>(STORAGE_KEYS.session) ?? unpersisted;
  if (isFresh(stored)) return stored;
  if (stored !== null) discardSession();
  return null;
}

function exclusively<T>(action: () => T): Promise<T> {
  return "locks" in navigator ? navigator.locks.request(TAKE_LOCK, action) : Promise.resolve(action());
}

export function sessionFrom({ token, challengeKey }: WorkerSessionPayload): Session {
  const claims = readSessionClaims(token);
  if (!claims) throw new WorkerRequestError("worker issued an unreadable session", { code: "session_unreadable" });
  return { token, challengeKey, ...claims, issuedAt: Date.now() };
}

export function storeSession(issued: Session): void {
  const current = readFreshSession();
  if (current && current.ts > issued.ts) return;
  unpersisted = persistentStorage.tryWriteJson(STORAGE_KEYS.session, issued) ? null : issued;
}

export function adoptSession(payload: WorkerSessionPayload): void {
  storeSession(sessionFrom(payload));
}

export function hasFreshSession(): boolean {
  return readFreshSession() !== null;
}

export function discardSession(): void {
  unpersisted = null;
  persistentStorage.removeItem(STORAGE_KEYS.session);
}

export function takeFreshSession(): Promise<Session | null> {
  return exclusively(() => {
    const active = readFreshSession();
    if (active) discardSession();
    return active;
  });
}
