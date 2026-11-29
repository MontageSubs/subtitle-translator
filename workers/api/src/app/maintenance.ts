import type { Env } from "../config/env";
import { DAY_MS, settingsFor } from "../config/settings";
import { versionStanding } from "../http/clientVersion";
import { reconcileRelease, reportsRelease } from "../storage/releaseReport";
import { CONFIG_KEYS, deleteConfigValue, selectConfigValues, toConfigMap, upsertConfigValue } from "../storage/systemConfig";

const DELETE_CHUNK = 50;

export interface MaintenanceReport {
  pruned: number;
  seals: number;
  endpoints: number;
  release: number;
}

export async function runD1Maintenance(env: Env, workerVersion: string, now: number = Date.now()): Promise<MaintenanceReport> {
  const { DB: db } = env;
  const { serviceUrl, fallbackUrl, retentionDays } = settingsFor(env);
  const [sealRows, configRows] = await db.batch<Record<string, string>>([
    db.prepare("SELECT version FROM client_seals"),
    selectConfigValues(db, [CONFIG_KEYS.primaryEndpoint, CONFIG_KEYS.fallbackEndpoint, CONFIG_KEYS.workerRelease]),
  ]);
  const staleVersions = sealRows!.results.map(({ version }) => version!).filter((version) => versionStanding(version) !== "supported");
  const stored = toConfigMap(configRows!.results);

  const endpointStatements: D1PreparedStatement[] = [];
  for (const [key, wanted] of [[CONFIG_KEYS.primaryEndpoint, serviceUrl], [CONFIG_KEYS.fallbackEndpoint, fallbackUrl]] as const) {
    if (wanted && stored.get(key) !== wanted) endpointStatements.push(upsertConfigValue(db, key, wanted, now));
    else if (!wanted && stored.has(key)) endpointStatements.push(deleteConfigValue(db, key));
  }
  const sealStatements: D1PreparedStatement[] = [];
  for (let offset = 0; offset < staleVersions.length; offset += DELETE_CHUNK) {
    const chunk = staleVersions.slice(offset, offset + DELETE_CHUNK);
    sealStatements.push(db.prepare(`DELETE FROM client_seals WHERE version IN (${chunk.map(() => "?").join(",")})`).bind(...chunk));
  }
  const releaseWrite = reportsRelease(env) ? reconcileRelease(db, workerVersion, stored.get(CONFIG_KEYS.workerRelease), now) : null;

  const results = await db.batch([
    db.prepare("DELETE FROM ip_shield WHERE updated_at < ?").bind(now - retentionDays * DAY_MS),
    ...sealStatements,
    ...endpointStatements,
    ...(releaseWrite ? [releaseWrite.statement] : []),
  ]);
  releaseWrite?.committed();
  const changes = (from: number, count: number): number => results.slice(from, from + count).reduce((total, result) => total + (result.meta.changes || 0), 0);
  return { pruned: changes(0, 1), seals: changes(1, sealStatements.length), endpoints: endpointStatements.length, release: releaseWrite ? 1 : 0 };
}
