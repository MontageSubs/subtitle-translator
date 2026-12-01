import { HISTORY_DATABASE_NAME } from "../../config/storage";
import { announceUpdateIfAvailable } from "../../update/updateWatcher";

const DB_VERSION = 4;

export const HEAD_STORE = "jobs";
export const SUBTITLE_STORE = "subtitles";
export const LEGACY_BODY_STORE = "bodies";
export const ALL_STORES = [HEAD_STORE, SUBTITLE_STORE, LEGACY_BODY_STORE];

export const subtitleRange = (jobId: string, fromPosition = 0): IDBKeyRange => IDBKeyRange.bound([jobId, fromPosition], [jobId, Infinity]);

export function runRequest<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export function transactionDone(transaction: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

function createStores(db: IDBDatabase): void {
  const missing = (name: string): boolean => !db.objectStoreNames.contains(name);
  if (missing(HEAD_STORE)) db.createObjectStore(HEAD_STORE, { keyPath: "id" }).createIndex("createdAt", "createdAt");
  if (missing(LEGACY_BODY_STORE)) db.createObjectStore(LEGACY_BODY_STORE, { keyPath: "id" });
  if (missing(SUBTITLE_STORE)) db.createObjectStore(SUBTITLE_STORE, { keyPath: ["jobId", "position"] });
}

export function openConnection(onClose: () => void): Promise<IDBDatabase> {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(HISTORY_DATABASE_NAME, DB_VERSION);
    request.onupgradeneeded = () => createStores(request.result);
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => {
        db.close();
        onClose();
      };
      resolve(db);
    };
    request.onerror = () => {
      if (request.error?.name === "VersionError") void announceUpdateIfAvailable();
      reject(request.error);
    };
  });
}
