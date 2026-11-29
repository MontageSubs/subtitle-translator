import { CHANNEL } from "../config/channel";
import { PRODUCTION_CHANNEL, storageKeyOf } from "../config/channelProfile";
import { STORAGE_KEYS } from "../config/storage";

type Rename = readonly [from: string, to: string];

const productionOnly = <T>(entries: readonly T[]): readonly T[] => (CHANNEL.id === PRODUCTION_CHANNEL ? entries : []);

const RENAMED_LOCAL_KEYS = productionOnly<Rename>([["translator.endpoints", STORAGE_KEYS.endpoints]]);

const RENAMED_SESSION_KEYS = productionOnly<Rename>([["history.warningDismissed", STORAGE_KEYS.historyWarningDismissed]]);

const RETIRED_KEYS: readonly string[] = [
  ...[
    "locale-auto-selected",
    "locale-offer-dismissed",
    "locale-seen-match",
    "locale-switched-from",
    "model-metadata",
    "models-tab",
    "recognition-budget",
  ].map((name) => storageKeyOf(CHANNEL, name)),
  ...productionOnly([
    "nmt_locale",
    "nmt_pending_success",
    "nmt_stats_cache_v1",
    "preview_modal_size",
    "mtsubs:chunk-reload",
    "subtitle_translator_draft_v1",
    "subtitle-translator:announcement-dismissed-id",
    "subtitle-translator:clearance",
    "subtitle-translator:stats",
    "subtitle-translator:status-banner-dismissed-id",
    "subtitle-translator:status-incidents-cache",
  ]),
];

const RETIRED_DATABASES = productionOnly(["nmt-history", "montage-term-recognition"]);

const RETIRED_SHARED_CACHES = productionOnly(["pages", "slot-a", "slot-b", "subtitle-translator:slot-a", "subtitle-translator:slot-b"]);

const RETIRED_SCOPED_CACHE_PREFIXES = productionOnly(["workbox-"]);

function purgeKeys(pick: () => Storage, renames: readonly Rename[]): void {
  try {
    const storage = pick();
    for (const [from, to] of renames) {
      const value = storage.getItem(from);
      if (value === null) continue;
      if (storage.getItem(to) === null) storage.setItem(to, value);
      storage.removeItem(from);
    }
    for (const name of RETIRED_KEYS) storage.removeItem(name);
  } catch {}
}

function purgeDatabases(): void {
  try {
    for (const name of RETIRED_DATABASES) indexedDB.deleteDatabase(name);
  } catch {}
}

async function evictOwnEntries(cacheName: string, ownBase: string): Promise<void> {
  const cache = await caches.open(cacheName);
  const entries = await cache.keys();
  const own = entries.filter((request) => request.url.startsWith(ownBase));
  if (own.length === entries.length) await caches.delete(cacheName);
  else await Promise.all(own.map((request) => cache.delete(request)));
}

async function purgeCaches(): Promise<void> {
  try {
    const ownBase = new URL(import.meta.env.BASE_URL, location.origin).href;
    await Promise.all(
      (await caches.keys()).map(async (name) => {
        if (RETIRED_SHARED_CACHES.includes(name)) await evictOwnEntries(name, ownBase);
        else if (name.endsWith(ownBase) && RETIRED_SCOPED_CACHE_PREFIXES.some((prefix) => name.startsWith(prefix))) await caches.delete(name);
      }),
    );
  } catch {}
}

export function purgeRetiredData(): void {
  purgeKeys(() => localStorage, RENAMED_LOCAL_KEYS);
  purgeKeys(() => sessionStorage, RENAMED_SESSION_KEYS);
  purgeDatabases();
  void purgeCaches();
}
