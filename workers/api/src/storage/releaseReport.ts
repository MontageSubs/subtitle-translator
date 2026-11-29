import type { Env } from "../config/env";
import { settingsFor } from "../config/settings";
import { CONFIG_KEYS, upsertConfigValue, type DeferredWrite } from "./systemConfig";

let confirmed = false;

const confirm = (): void => {
  confirmed = true;
};

export const reportsRelease = (env: Env): boolean => settingsFor(env).quotaAllowance === null;

export const awaitsReleaseConfirmation = (env: Env): boolean => !confirmed && reportsRelease(env);

export function reconcileRelease(db: D1Database, version: string, stored: string | undefined, now: number): DeferredWrite | null {
  if (stored === version) {
    confirm();
    return null;
  }
  return { statement: upsertConfigValue(db, CONFIG_KEYS.workerRelease, version, now), committed: confirm, abandoned: () => undefined };
}
