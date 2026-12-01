import { STORAGE_KEYS } from "../../config/storage";
import { persistentStorage } from "../../utils/safeStorage";
import { createId } from "../../utils/id";
import { migrateLegacyBodies } from "./historyMaintenance";
import { clearJobs, database, deleteJob, getHead, getJob, listHeads, putJob, updateJob } from "./historyStore";
import type { HistoryJob, HistorySummary } from "./historyTypes";

export { isHistoryStorageAvailable } from "./historyStore";
export type { HistoryCue, HistoryJob, HistorySubtitle, HistorySummary, TranslationEngine } from "./historyTypes";

export type NewHistoryJob = Omit<HistoryJob, "id" | "createdAt" | "updatedAt"> & { id?: string };

let writeQueue: Promise<unknown> = Promise.resolve();

export function serializeWrite<T>(task: () => Promise<T>): Promise<T> {
  const result = writeQueue.then(task, task);
  writeQueue = result.catch(() => {});
  return result;
}

export function getHistoryId(): string | null {
  return persistentStorage.getItem(STORAGE_KEYS.historyId);
}

export function ensureHistoryId(): string {
  let id = persistentStorage.getItem(STORAGE_KEYS.historyId);
  if (!id) {
    id = crypto.randomUUID?.() ?? createId();
    persistentStorage.setItem(STORAGE_KEYS.historyId, id);
  }
  return id;
}

export async function saveHistoryJob(job: NewHistoryJob): Promise<string> {
  const now = Date.now();
  const record: HistoryJob = {
    ...job,
    id: job.id || createId(),
    historyId: job.historyId || ensureHistoryId(),
    provider: job.provider || "Google",
    createdAt: now,
    updatedAt: now,
  };
  await serializeWrite(() => putJob(record));
  return record.id;
}

export const getHistoryJob = (id: string): Promise<HistoryJob | undefined> => getJob(id);

export const hasHistoryJob = async (id: string): Promise<boolean> => (await getHead(id)) !== undefined;

export function updateHistoryJob(id: string, partial: Partial<Omit<HistoryJob, "id" | "createdAt">>): Promise<number | undefined> {
  return serializeWrite(async () => {
    const updatedAt = Date.now();
    return (await updateJob(id, { ...partial, updatedAt })) ? updatedAt : undefined;
  });
}

let maintenance: Promise<void> | null = null;

function startHistoryMaintenance(): void {
  maintenance ??= database()
    .then((db) => migrateLegacyBodies(db, serializeWrite))
    .catch(() => {
      maintenance = null;
    });
}

export function listHistorySummaries(): Promise<HistorySummary[]> {
  startHistoryMaintenance();
  return listHeads();
}

export async function countHistoryJobs(): Promise<number> {
  return (await listHistorySummaries()).length;
}

export async function countLocalHistoryJobs(): Promise<number> {
  const currentHistoryId = getHistoryId();
  return (await listHeads()).filter((head) => !head.historyId || head.historyId === currentHistoryId).length;
}

export function deleteHistoryJob(id: string): Promise<void> {
  return serializeWrite(() => deleteJob(id));
}

export async function clearHistory(): Promise<void> {
  await serializeWrite(clearJobs);
  persistentStorage.removeItem(STORAGE_KEYS.historyId);
}
