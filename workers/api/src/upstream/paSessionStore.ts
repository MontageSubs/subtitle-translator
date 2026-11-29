import { CONFIG_KEYS, upsertConfigValue, type DeferredWrite } from "../storage/systemConfig";

let hotToken: string | null = null;
let prefetchedToken: string | null = null;
let unsavedToken: string | null = null;

export const cachedPaSessionToken = (): string | null => hotToken;

export const cachePaSessionToken = (token: string): void => {
  hotToken = token;
};

export const prefetchedPaSessionToken = (): string | null => prefetchedToken;

export const prefetchPaSessionToken = (token: string | undefined): void => {
  prefetchedToken = token || null;
};

export const queuePaSessionTokenWrite = (token: string): void => {
  unsavedToken = token;
};

export function claimPaSessionTokenWrite(db: D1Database, now: number): DeferredWrite | null {
  const token = unsavedToken;
  if (token === null) return null;
  unsavedToken = null;
  return {
    statement: upsertConfigValue(db, CONFIG_KEYS.paSessionToken, token, now),
    committed: () => undefined,
    abandoned: () => {
      if (token === hotToken) unsavedToken ??= token;
    },
  };
}
