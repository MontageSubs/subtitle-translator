import { openBackup, packBackup } from "./backupArchive";
import { ensureHistoryId, getHistoryId, getHistoryJob, serializeWrite } from "./history";
import { HISTORY_MAX_JOBS } from "./historyQuota";
import { HISTORY_SCHEMA, readJob, schemaOf } from "./historySchema";
import { getHead, listHeads, putJob } from "./historyStore";

export interface BackupFile {
  blob: Blob;
  extension: string;
}

export interface ImportSummary {
  imported: number;
  updated: number;
  unreadable: number;
  skipped: number;
  modified: boolean;
}

export async function exportHistoryBackup(): Promise<BackupFile> {
  const ids = (await listHeads()).map((head) => head.id);
  return { blob: await packBackup(ids, getHistoryJob, getHistoryId()), extension: "zip" };
}

export function backupDeviceTag(): string {
  return getHistoryId()?.split("-").pop() ?? "";
}

export async function importHistoryBackup(file: Blob): Promise<ImportSummary> {
  const backup = await openBackup(file);

  ensureHistoryId();
  const summary: ImportSummary = { imported: 0, updated: 0, unreadable: 0, skipped: 0, modified: backup.integrity === "modified" };
  let total = (await listHeads()).length;

  for (const item of backup.items) {
    const raw = await backup.resolve(item).catch(() => undefined);
    const job = readJob(raw);
    if (!job) {
      if (schemaOf(raw) > HISTORY_SCHEMA) summary.unreadable++;
      continue;
    }
    if (!job.historyId && backup.historyId) job.historyId = backup.historyId;
    const existing = await getHead(job.id);
    if (existing && (job.updatedAt || 0) < existing.updatedAt) continue;
    if (!existing && total >= HISTORY_MAX_JOBS) {
      summary.skipped++;
      continue;
    }
    await serializeWrite(() => putJob(job));
    if (existing) summary.updated++;
    else {
      summary.imported++;
      total++;
    }
  }
  return summary;
}
