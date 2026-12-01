import { createId } from "../../utils/id";
import { decodeText, encodeText, EncodedText } from "./historyCodec";
import { ALL_STORES, HEAD_STORE, LEGACY_BODY_STORE, SUBTITLE_STORE, runRequest, subtitleRange, transactionDone } from "./historyDatabase";
import { headOfJob, joinJob, HISTORY_SCHEMA } from "./historySchema";
import { packSubtitle, unpackSubtitle } from "./subtitleCodec";
import type { HistoryJob, HistoryJobBody, HistorySubtitle, StoredHead } from "./historyTypes";

const LEGACY_BODY_SCHEMA = 2;

export interface SubtitleRecord extends EncodedText {
  jobId: string;
  position: number;
  schema: number;
}

interface LegacyBodyRecord extends EncodedText {
  id: string;
  schema: number;
}

export interface JobSnapshot {
  head?: StoredHead;
  records: SubtitleRecord[];
  legacy?: LegacyBodyRecord;
}

export const isHead = (raw: any): raw is StoredHead => typeof raw?.id === "string" && typeof raw.cueCount === "number" && Array.isArray(raw.files);

export async function readSnapshot(db: IDBDatabase, id: string): Promise<JobSnapshot> {
  const transaction = db.transaction(ALL_STORES);
  const [head, records, legacy] = await Promise.all([
    runRequest(transaction.objectStore(HEAD_STORE).get(id) as IDBRequest<unknown>),
    runRequest(transaction.objectStore(SUBTITLE_STORE).getAll(subtitleRange(id)) as IDBRequest<SubtitleRecord[]>),
    runRequest(transaction.objectStore(LEGACY_BODY_STORE).get(id) as IDBRequest<LegacyBodyRecord | undefined>),
  ]);
  return { head: isHead(head) ? head : undefined, records, legacy };
}

export const hasCurrentContent = (head: StoredHead, records: SubtitleRecord[]): boolean =>
  records.length === head.files.length && records.every((record) => record.schema <= HISTORY_SCHEMA);

export const parseSubtitleRecord = async (record: SubtitleRecord): Promise<HistorySubtitle> => unpackSubtitle(JSON.parse(await decodeText(record)));

export async function jobOfSnapshot({ head, records, legacy }: JobSnapshot): Promise<HistoryJob | undefined> {
  if (!head) return undefined;
  if (head.settings) {
    return hasCurrentContent(head, records) ? joinJob(head, { subtitles: await Promise.all(records.map(parseSubtitleRecord)) }) : undefined;
  }
  if (!legacy || legacy.schema > LEGACY_BODY_SCHEMA) return undefined;
  return joinJob(head, JSON.parse(await decodeText(legacy)) as HistoryJobBody);
}

async function sealSubtitle(jobId: string, subtitle: HistorySubtitle, position: number, stored: SubtitleRecord | undefined): Promise<SubtitleRecord | undefined> {
  const document = JSON.stringify(packSubtitle(subtitle));
  if (stored?.schema === HISTORY_SCHEMA && (await decodeText(stored)) === document) return undefined;
  return { jobId, position, schema: HISTORY_SCHEMA, ...(await encodeText(document)) };
}

export async function sealSubtitles(job: HistoryJob, stored: SubtitleRecord[] = []): Promise<SubtitleRecord[]> {
  const byPosition = new Map(stored.map((record) => [record.position, record]));
  const sealed = await Promise.all(job.subtitles.map((subtitle, position) => sealSubtitle(job.id, subtitle, position, byPosition.get(position))));
  return sealed.filter((record): record is SubtitleRecord => record !== undefined);
}

export type CommitGuard = (current: any, hasLegacyBody: boolean) => boolean;

export async function commitJob(db: IDBDatabase, job: HistoryJob, records: SubtitleRecord[], accepts: CommitGuard = () => true): Promise<boolean> {
  const transaction = db.transaction(ALL_STORES, "readwrite");
  const done = transactionDone(transaction);
  const heads = transaction.objectStore(HEAD_STORE);
  const subtitles = transaction.objectStore(SUBTITLE_STORE);
  const legacyBodies = transaction.objectStore(LEGACY_BODY_STORE);
  const [current, legacyCount] = await Promise.all([runRequest(heads.get(job.id) as IDBRequest<unknown>), runRequest(legacyBodies.count(job.id))]);
  const accepted = accepts(current, legacyCount > 0);
  if (accepted) {
    heads.put({ ...headOfJob(job), revision: createId(), schema: HISTORY_SCHEMA });
    for (const record of records) subtitles.put(record);
    subtitles.delete(subtitleRange(job.id, job.subtitles.length));
    legacyBodies.delete(job.id);
  }
  await done;
  return accepted;
}

export const isSameRevision = (expected: StoredHead) => (current: any): boolean =>
  isHead(current) && current.revision === expected.revision && current.updatedAt === expected.updatedAt;
