import { HEAD_STORE, LEGACY_BODY_STORE, runRequest, transactionDone } from "./historyDatabase";
import { isLegacyJob, withCompactLayouts } from "./historyMigration";
import { commitJob, isHead, isSameRevision, jobOfSnapshot, parseSubtitleRecord, readSnapshot, sealSubtitles, CommitGuard, SubtitleRecord } from "./historyRecords";
import { HISTORY_SCHEMA, readJob } from "./historySchema";
import { isSameJson } from "../../utils/jsonEquality";
import type { HistoryJob } from "./historyTypes";

const IDLE_DEADLINE_MS = 2000;
const IDLE_FALLBACK_MS = 200;

type Serializer = (task: () => Promise<void>) => Promise<void>;

export async function adoptInlineJobs(db: IDBDatabase): Promise<void> {
  const stored = await runRequest(db.transaction(HEAD_STORE).objectStore(HEAD_STORE).getAll() as IDBRequest<any[]>);
  for (const raw of stored.filter((record) => Array.isArray(record?.subtitles) && isLegacyJob(record))) {
    const job = readJob(raw);
    if (!job) continue;
    await commitVerified(db, job, (current) => Array.isArray(current?.subtitles)).catch(reportDeferred);
  }
}

const reportDeferred = (error: unknown): void => console.warn("[subtitle-translator] History migration deferred", error);

async function assertRestorable(job: HistoryJob, records: SubtitleRecord[]): Promise<void> {
  const restored = await Promise.all(records.map(parseSubtitleRecord));
  if (!isSameJson(restored, job.subtitles)) throw new Error(`History job ${job.id} cannot be restored losslessly`);
}

async function commitVerified(db: IDBDatabase, job: HistoryJob, accepts: CommitGuard): Promise<void> {
  const records = await sealSubtitles(job);
  await assertRestorable(job, records);
  await commitJob(db, job, records, accepts);
}

async function discardLegacyBody(db: IDBDatabase, id: string): Promise<void> {
  const transaction = db.transaction(LEGACY_BODY_STORE, "readwrite");
  transaction.objectStore(LEGACY_BODY_STORE).delete(id);
  await transactionDone(transaction);
}

export async function migrateLegacyBody(db: IDBDatabase, id: string): Promise<void> {
  const snapshot = await readSnapshot(db, id);
  const { head, legacy } = snapshot;
  if (!legacy) return;
  if (!head) {
    const raw = await runRequest(db.transaction(HEAD_STORE).objectStore(HEAD_STORE).get(id) as IDBRequest<unknown>);
    if (raw === undefined) await discardLegacyBody(db, id);
    return;
  }
  if (head.settings) return;
  const current = await jobOfSnapshot(snapshot);
  if (!current) return;
  const unchanged = isSameRevision(head);
  await commitVerified(db, withCompactLayouts(current), (stored, hasLegacyBody) => hasLegacyBody && unchanged(stored));
}

async function upgradeRecords(db: IDBDatabase, id: string): Promise<void> {
  const snapshot = await readSnapshot(db, id);
  const { head } = snapshot;
  if (!head?.settings || head.schema === HISTORY_SCHEMA) return;
  const current = await jobOfSnapshot(snapshot);
  if (!current) return;
  const unchanged = isSameRevision(head);
  await commitVerified(db, current, (stored) => unchanged(stored));
}

const untilIdle = (): Promise<void> =>
  new Promise((resolve) => {
    if (typeof requestIdleCallback === "function") requestIdleCallback(() => resolve(), { timeout: IDLE_DEADLINE_MS });
    else setTimeout(resolve, IDLE_FALLBACK_MS);
  });

export async function upgradeStoredJobs(db: IDBDatabase, serialize: Serializer): Promise<void> {
  const transaction = db.transaction([LEGACY_BODY_STORE, HEAD_STORE]);
  const [legacyIds, heads] = await Promise.all([
    runRequest(transaction.objectStore(LEGACY_BODY_STORE).getAllKeys()),
    runRequest(transaction.objectStore(HEAD_STORE).getAll() as IDBRequest<unknown[]>),
  ]);
  const outdatedIds = heads.filter(isHead).filter((head) => head.settings && head.schema !== HISTORY_SCHEMA).map((head) => head.id);
  for (const id of legacyIds) {
    await untilIdle();
    await serialize(() => migrateLegacyBody(db, String(id))).catch(reportDeferred);
  }
  for (const id of outdatedIds) {
    await untilIdle();
    await serialize(() => upgradeRecords(db, id)).catch(reportDeferred);
  }
}
