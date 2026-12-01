import { compressToZip, openZipTextReader } from "../subtitle/archive";
import { toPortableJob, HISTORY_SCHEMA } from "./historySchema";
import type { HistoryJob } from "./historyTypes";

const MANIFEST_PATH = "history.json";
const ZIP_MAGIC = [0x50, 0x4b];

const jobEntryPath = (position: number): string => `jobs/${position}.json`;

export interface BackupContent {
  historyId?: string;
  items: unknown[];
  resolve(item: unknown): Promise<unknown>;
}

export async function packBackup(ids: string[], load: (id: string) => Promise<HistoryJob | undefined>, historyId: string | null): Promise<Blob> {
  const entries: { path: string; content: Blob }[] = [];
  for (const id of ids) {
    const job = await load(id);
    if (job) entries.push({ path: jobEntryPath(entries.length), content: new Blob([JSON.stringify(toPortableJob(job))]) });
  }
  const jobs = entries.map(({ path }) => ({ schema: HISTORY_SCHEMA, entry: path }));
  const manifest = JSON.stringify({ schema: HISTORY_SCHEMA, historyId, exportedAt: Date.now(), jobs });
  return compressToZip([{ path: MANIFEST_PATH, content: manifest }, ...entries]);
}

export async function openBackup(file: Blob): Promise<BackupContent> {
  const signature = new Uint8Array(await file.slice(0, ZIP_MAGIC.length).arrayBuffer());
  const zip = ZIP_MAGIC.every((byte, index) => signature[index] === byte) ? await openZipTextReader(file) : undefined;
  const manifest = JSON.parse(zip ? await zip.readFirst() : await file.text());
  if (!Array.isArray(manifest?.jobs)) throw new Error("Invalid history backup format");
  return {
    historyId: manifest.historyId,
    items: manifest.jobs,
    async resolve(item) {
      const path = (item as { entry?: unknown } | null)?.entry;
      return zip && typeof path === "string" ? JSON.parse(await zip.read(path)) : item;
    },
  };
}
