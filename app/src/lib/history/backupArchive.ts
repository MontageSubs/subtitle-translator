import { sha256Hex } from "../../utils/digest";
import { compressToZip, openZipTextReader, type ZipTextReader } from "../subtitle/archive";
import { HISTORY_FORMAT, HISTORY_SCHEMA, SIGNED_SCHEMA, schemaOf, toPortableJob } from "./historySchema";
import type { HistoryJob } from "./historyTypes";

const MANIFEST_PATH = "history.json";
const SIGNATURE_PATH = "signature.txt";
const SIGNATURE_LABEL = "Montage Subtitle Translator";
const ZIP_MAGIC = [0x50, 0x4b];

const jobEntryPath = (position: number): string => `jobs/${position}.json`;

const appendMaterial = (material: Blob, text: string): Blob => new Blob([material, "\n", text]);

const normalizeSignature = (text: string): string => text.replace(/\r\n/g, "\n").trim();

async function signatureOf(material: Blob): Promise<string> {
  return `${SIGNATURE_LABEL}\nsha256:${await sha256Hex(material)}\n`;
}

export type BackupIntegrity = "verified" | "modified" | "unsigned";

export interface BackupContent {
  historyId?: string;
  integrity: BackupIntegrity;
  items: unknown[];
  resolve(item: unknown): Promise<unknown>;
}

export async function packBackup(ids: string[], load: (id: string) => Promise<HistoryJob | undefined>, historyId: string | null): Promise<Blob> {
  const entries: { path: string; content: string }[] = [];
  for (const id of ids) {
    const job = await load(id);
    if (job) entries.push({ path: jobEntryPath(entries.length), content: JSON.stringify(toPortableJob(job)) });
  }
  const jobs = entries.map(({ path }) => ({ schema: HISTORY_SCHEMA, entry: path }));
  const manifest = JSON.stringify({ format: HISTORY_FORMAT, schema: HISTORY_SCHEMA, historyId, exportedAt: Date.now(), jobs });
  const material = [manifest, ...entries.map(({ content }) => content)].reduce(appendMaterial, new Blob([SIGNATURE_LABEL]));
  return compressToZip([{ path: MANIFEST_PATH, content: manifest }, ...entries, { path: SIGNATURE_PATH, content: await signatureOf(material) }]);
}

const entryPathOf = (item: unknown): string | undefined => {
  const path = (item as { entry?: unknown } | null)?.entry;
  return typeof path === "string" ? path : undefined;
};

async function assessIntegrity(zip: ZipTextReader, manifest: { jobs: unknown[] }, manifestText: string): Promise<BackupIntegrity> {
  const stored = await zip.read(SIGNATURE_PATH).catch(() => undefined);
  if (stored === undefined) return schemaOf(manifest) < SIGNED_SCHEMA ? "unsigned" : "modified";
  let material = appendMaterial(new Blob([SIGNATURE_LABEL]), manifestText);
  for (const item of manifest.jobs) {
    const path = entryPathOf(item);
    material = appendMaterial(material, path ? await zip.read(path).catch(() => "") : "");
  }
  return normalizeSignature(stored) === normalizeSignature(await signatureOf(material)) ? "verified" : "modified";
}

export async function openBackup(file: Blob): Promise<BackupContent> {
  const signature = new Uint8Array(await file.slice(0, ZIP_MAGIC.length).arrayBuffer());
  if (!ZIP_MAGIC.every((byte, index) => signature[index] === byte)) throw new Error("Invalid history backup format");
  const zip = await openZipTextReader(file);
  const manifestText = await zip.read(MANIFEST_PATH).catch(() => zip.readFirst());
  const manifest = JSON.parse(manifestText);
  if (!Array.isArray(manifest?.jobs)) throw new Error("Invalid history backup format");
  return {
    historyId: manifest.historyId,
    integrity: await assessIntegrity(zip, manifest, manifestText),
    items: manifest.jobs,
    async resolve(item) {
      const path = entryPathOf(item);
      return path ? JSON.parse(await zip.read(path)) : item;
    },
  };
}
