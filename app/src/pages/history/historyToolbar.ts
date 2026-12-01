import { t } from "../../i18n";
import { clearHistory } from "../../lib/history/history";
import { CLEAR_ALL_KEY, DELETION_UNDO_WINDOW_MS, cancelDeletion, deletionRemainingMs, queueDeletion } from "../../lib/history/deletionQueue";
import { TRASH_ICON, UNDO_ICON } from "../../render/icons";
import { importHistoryBackup } from "../../lib/history/historyBackup";
import { mountConfirmButton } from "../../components/confirmButton";
import { showToast, TOAST_PRIORITY } from "../../components/toast";
import { announceUpdateIfAvailable } from "../../update/updateWatcher";
import type { ScopedQuery } from "../../utils/dom";
import { downloadHistoryBackup } from "./exports";

export interface HistoryToolbarHandle {
  syncAvailability(state: { storageAvailable: boolean; hasJobs: boolean }): void;
}

const IMPORT_TOAST_MS = 8000;

export function mountHistoryToolbar(query: ScopedQuery, onChanged: () => Promise<void>, signal: AbortSignal): HistoryToolbarHandle {
  const importInput = query<HTMLInputElement>("#history-import-input");

  const exportButton = query<HTMLButtonElement>("#history-export-btn");
  const clearButton = query<HTMLButtonElement>("#history-clear");
  const importButton = query<HTMLButtonElement>("#history-import-btn");
  exportButton.addEventListener("click", () => { void downloadHistoryBackup(); }, { signal });
  importButton.addEventListener("click", () => {
    importInput.value = "";
    importInput.click();
  }, { signal });
  importInput.addEventListener("change", async () => {
    const file = importInput.files?.[0];
    if (!file) return;
    try {
      const { imported, updated, unreadable, skipped, modified } = await importHistoryBackup(file);
      if (modified) showToast({ key: "history-import-modified", message: t("error.modifiedHistoryBackup"), priority: TOAST_PRIORITY.warning, durationMs: IMPORT_TOAST_MS });
      if (skipped) showToast({ key: "history-import-skipped", message: t("error.historyLimitSkipped", { count: skipped }), priority: TOAST_PRIORITY.warning, durationMs: IMPORT_TOAST_MS });
      if (unreadable) {
        showToast({ key: "history-import-newer", message: t("error.newerHistoryRecords"), priority: TOAST_PRIORITY.warning, durationMs: IMPORT_TOAST_MS });
        void announceUpdateIfAvailable();
      } else if (!imported && !updated && !skipped) {
        showToast({ key: "history-import-invalid", message: t("error.invalidHistoryBackup"), priority: TOAST_PRIORITY.warning });
      }
      if (imported || updated) await onChanged();
    } catch {
      showToast({ key: "history-import-invalid", message: t("error.invalidHistoryBackup"), priority: TOAST_PRIORITY.warning });
    }
  }, { signal });

  const clearControl = mountConfirmButton({
    button: clearButton,
    label: query<HTMLElement>("#history-clear-label"),
    idleText: () => t("history.clearAll"),
    confirmText: () => t("history.confirmClear"),
    icons: { idle: TRASH_ICON, undo: UNDO_ICON },
    onConfirm: () => {
      queueDeletion(CLEAR_ALL_KEY, DELETION_UNDO_WINDOW_MS, clearHistory);
      return onChanged();
    },
    undo: {
      text: (seconds) => t("common.undoCountdown", { seconds }),
      windowMs: DELETION_UNDO_WINDOW_MS,
      applyImmediately: true,
      onCancel: () => {
        cancelDeletion(CLEAR_ALL_KEY);
        void onChanged();
      },
    },
    signal,
  });
  const remainingMs = deletionRemainingMs(CLEAR_ALL_KEY);
  if (remainingMs > 0) clearControl.resumePending(remainingMs);

  return {
    syncAvailability: ({ storageAvailable, hasJobs }) => {
      importButton.disabled = !storageAvailable;
      exportButton.disabled = !hasJobs;
      clearButton.disabled = !hasJobs && !clearControl.isPending();
    },
  };
}
