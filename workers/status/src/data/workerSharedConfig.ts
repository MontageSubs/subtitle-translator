import { isReleaseVersion } from "../monitoring/releaseManifest";
import { ReportedServiceEndpoints } from "../types";

const KEYS = {
  paSessionToken: "pa_session_token",
  primaryEndpoint: "endpoint_primary",
  fallbackEndpoint: "endpoint_fallback",
  apiRelease: "worker_release",
} as const;

export interface WorkerSharedConfig {
  paSessionToken: string | null;
  serviceEndpoints: ReportedServiceEndpoints | null;
  apiVersion: string | null;
}

export const EMPTY_WORKER_SHARED_CONFIG: WorkerSharedConfig = { paSessionToken: null, serviceEndpoints: null, apiVersion: null };

const isUrl = (value: string | undefined): value is string => value !== undefined && URL.canParse(value);

export async function readWorkerSharedConfig(db: D1Database | undefined): Promise<WorkerSharedConfig> {
  if (!db) return EMPTY_WORKER_SHARED_CONFIG;
  const keys = Object.values(KEYS);
  const { results } = await db
    .prepare(`SELECT key, value FROM system_config WHERE key IN (${keys.map(() => "?").join(",")})`)
    .bind(...keys)
    .all<{ key: string; value: string }>();
  const stored = new Map(results.map(({ key, value }) => [key, value]));
  const primary = stored.get(KEYS.primaryEndpoint);
  const fallback = stored.get(KEYS.fallbackEndpoint);
  const apiVersion = stored.get(KEYS.apiRelease);
  return {
    paSessionToken: stored.get(KEYS.paSessionToken) || null,
    serviceEndpoints: isUrl(primary) ? { primary, fallback: isUrl(fallback) ? fallback : "" } : null,
    apiVersion: isReleaseVersion(apiVersion) ? apiVersion : null,
  };
}
