import { matchesSearchIndex, normalizeSearchText, offlineSearchMatch } from "../../utils/offlineSearch";
import { mapWithConcurrency } from "../../utils/concurrency";
import { getHistoryJob } from "./history";
import type { HistoryJob, HistorySummary } from "./historyTypes";

const LOAD_CONCURRENCY = 4;
const CACHE_CHAR_BUDGET = 32_000_000;

interface CachedContent {
  updatedAt: number;
  text: string;
}

const searchableText = (job: HistoryJob | undefined): string =>
  normalizeSearchText(job?.subtitles.flatMap((subtitle) => subtitle.cues.flatMap((cue) => [cue.sourceText, cue.translatedText])).join("\n") ?? "");

export interface HistorySearch {
  filter(jobs: HistorySummary[], keyword: string, isStale: () => boolean): Promise<HistorySummary[]>;
}

export function createHistorySearch(): HistorySearch {
  const cache = new Map<string, CachedContent>();
  let cachedChars = 0;

  function forget(id: string): void {
    cachedChars -= cache.get(id)?.text.length ?? 0;
    cache.delete(id);
  }

  async function contentOf({ id, updatedAt }: HistorySummary): Promise<string> {
    const cached = cache.get(id);
    if (cached?.updatedAt === updatedAt) return cached.text;
    const text = searchableText(await getHistoryJob(id));
    forget(id);
    if (cachedChars + text.length <= CACHE_CHAR_BUDGET) {
      cache.set(id, { updatedAt, text });
      cachedChars += text.length;
    }
    return text;
  }

  return {
    async filter(jobs, keyword, isStale) {
      const listed = new Set(jobs.map((job) => job.id));
      for (const id of [...cache.keys()]) if (!listed.has(id)) forget(id);
      const matches = await mapWithConcurrency(jobs, LOAD_CONCURRENCY, async (job) =>
        !isStale() && (offlineSearchMatch(keyword, job.title) || matchesSearchIndex(keyword, await contentOf(job))));
      return jobs.filter((_, index) => matches[index]);
    },
  };
}
