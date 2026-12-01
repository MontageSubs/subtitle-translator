import { notifyHistoryChange } from "./historyChange";
import { ALL_STORES, HEAD_STORE, LEGACY_BODY_STORE, SUBTITLE_STORE, openConnection, runRequest, subtitleRange, transactionDone } from "./historyDatabase";
import { adoptInlineJobs, migrateLegacyBody } from "./historyMaintenance";
import { commitJob, hasCurrentContent, isHead, isSameRevision, jobOfSnapshot, readSnapshot, sealSubtitles, JobSnapshot } from "./historyRecords";
import { amendStoredHead, joinJob, touchesBody } from "./historySchema";
import type { HistoryJob, HistorySummary, StoredHead } from "./historyTypes";

export type JobChanges = Partial<Omit<HistoryJob, "id" | "createdAt">> & Pick<HistoryJob, "updatedAt">;

let connection: Promise<IDBDatabase> | null = null;

export function database(): Promise<IDBDatabase> {
  connection ??= openConnection(() => {
    connection = null;
  })
    .then(async (db) => {
      await adoptInlineJobs(db);
      return db;
    })
    .catch((error) => {
      connection = null;
      throw error;
    });
  return connection;
}

export async function isHistoryStorageAvailable(): Promise<boolean> {
  try {
    await database();
    return true;
  } catch {
    return false;
  }
}

export async function listHeads(): Promise<HistorySummary[]> {
  const db = await database();
  const stored = await runRequest(db.transaction(HEAD_STORE).objectStore(HEAD_STORE).getAll() as IDBRequest<unknown[]>);
  return stored.filter(isHead).sort((a, b) => b.createdAt - a.createdAt);
}

export async function getHead(id: string): Promise<HistorySummary | undefined> {
  const db = await database();
  const raw = await runRequest(db.transaction(HEAD_STORE).objectStore(HEAD_STORE).get(id) as IDBRequest<unknown>);
  return isHead(raw) ? raw : undefined;
}

export async function getJob(id: string): Promise<HistoryJob | undefined> {
  return jobOfSnapshot(await readSnapshot(await database(), id));
}

export async function putJob(job: HistoryJob): Promise<void> {
  await commitJob(await database(), job, await sealSubtitles(job));
  notifyHistoryChange();
}

async function amendHead(db: IDBDatabase, id: string, changes: JobChanges): Promise<boolean> {
  const transaction = db.transaction(HEAD_STORE, "readwrite");
  const done = transactionDone(transaction);
  const heads = transaction.objectStore(HEAD_STORE);
  const current = await runRequest(heads.get(id) as IDBRequest<unknown>);
  const amendable = isHead(current) && (current.settings !== undefined || !touchesBody(changes));
  if (amendable) heads.put(amendStoredHead(current, changes));
  await done;
  return amendable;
}

async function rewritableJob(head: StoredHead, snapshot: JobSnapshot): Promise<HistoryJob | undefined> {
  if (!head.settings) return jobOfSnapshot(snapshot);
  return hasCurrentContent(head, snapshot.records) ? joinJob(head, { subtitles: [] }) : undefined;
}

async function rewriteJob(db: IDBDatabase, id: string, changes: JobChanges): Promise<boolean> {
  for (;;) {
    const snapshot = await readSnapshot(db, id);
    const { head } = snapshot;
    if (!head) return false;
    const current = await rewritableJob(head, snapshot);
    if (!current) return false;
    const job: HistoryJob = { ...current, ...changes };
    if (await commitJob(db, job, await sealSubtitles(job, snapshot.records), isSameRevision(head))) return true;
  }
}

export async function updateJob(id: string, changes: JobChanges): Promise<boolean> {
  const db = await database();
  if (!touchesBody(changes)) return amendHead(db, id, changes);
  if (!changes.subtitles) await migrateLegacyBody(db, id);
  const saved = changes.subtitles ? await rewriteJob(db, id, changes) : await amendHead(db, id, changes);
  if (saved) notifyHistoryChange();
  return saved;
}

export async function deleteJob(id: string): Promise<void> {
  const db = await database();
  const transaction = db.transaction(ALL_STORES, "readwrite");
  transaction.objectStore(HEAD_STORE).delete(id);
  transaction.objectStore(SUBTITLE_STORE).delete(subtitleRange(id));
  transaction.objectStore(LEGACY_BODY_STORE).delete(id);
  await transactionDone(transaction);
  notifyHistoryChange();
}

export async function clearJobs(): Promise<void> {
  const db = await database();
  const transaction = db.transaction(ALL_STORES, "readwrite");
  for (const store of ALL_STORES) transaction.objectStore(store).clear();
  await transactionDone(transaction);
  notifyHistoryChange();
}
