export const CONFIG_KEYS = {
  paSessionToken: "pa_session_token",
  primaryEndpoint: "endpoint_primary",
  fallbackEndpoint: "endpoint_fallback",
  workerRelease: "worker_release",
} as const;

export interface ConfigRow {
  key: string;
  value: string;
}

export interface DeferredWrite {
  statement: D1PreparedStatement;
  committed(): void;
  abandoned(): void;
}

export const selectConfigValues = (db: D1Database, keys: readonly string[]): D1PreparedStatement =>
  db.prepare(`SELECT key, value FROM system_config WHERE key IN (${keys.map(() => "?").join(",")})`).bind(...keys);

export const toConfigMap = (rows: readonly unknown[]): ReadonlyMap<string, string> => new Map((rows as ConfigRow[]).map(({ key, value }) => [key, value]));

export const upsertConfigValue = (db: D1Database, key: string, value: string, now: number): D1PreparedStatement =>
  db
    .prepare("INSERT INTO system_config (key, value, updated_at) VALUES (?1, ?2, ?3) ON CONFLICT(key) DO UPDATE SET value=excluded.value, updated_at=excluded.updated_at")
    .bind(key, value, now);

export const deleteConfigValue = (db: D1Database, key: string): D1PreparedStatement => db.prepare("DELETE FROM system_config WHERE key = ?1").bind(key);
