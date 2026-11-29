import { ReleaseId, SystemStatusSnapshot, TranslationStats } from "../types";
import { renderNotFoundHtml } from "../render/notFound";
import { RenderContext, renderStatusHtml } from "../render/page";
import { renderBadgesHtml } from "../render/badgesPage";
import {
  renderDayTranslationsBadge,
  renderReleaseBadge,
  renderServiceStatusBadge,
  renderTotalTranslationsBadge,
  renderUptimeBadge,
} from "../render/badge";
import { Asset } from "./pages";
import { buildDiscoveryAssets } from "./discovery";
import { STATS_API_META } from "./meta";
import { BADGE_ASSET_PATHS } from "./paths";

const RELEASE_IDS: readonly ReleaseId[] = ["app", "appBeta", "api", "status"];

const SITE_HEADERS = `/*
  Access-Control-Allow-Origin: *
  Cache-Control: no-cache, must-revalidate

/sw.js
  Cache-Control: no-store

/status.json
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=30

/stats.json
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=30

/badges
  Content-Type: text/html; charset=utf-8
  Cache-Control: public, max-age=60, must-revalidate

/badges/
  Content-Type: text/html; charset=utf-8
  Cache-Control: public, max-age=60, must-revalidate

/badges/index.html
  Content-Type: text/html; charset=utf-8
  Cache-Control: public, max-age=60, must-revalidate

/badges/*.svg
  Content-Type: image/svg+xml; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=60, s-maxage=60, must-revalidate

/badges/*/*.svg
  Content-Type: image/svg+xml; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=60, s-maxage=60, must-revalidate
`;

export function buildSiteAssets(
  snapshot: SystemStatusSnapshot,
  context: RenderContext,
  stats?: TranslationStats | null,
): Asset[] {
  const totalTranslations = stats?.total ?? 0;
  const dayTranslations = stats?.last24h ?? 0;
  const serviceBadgeContent = renderServiceStatusBadge(snapshot.summary.overallStatus);

  const assets: Asset[] = [
    { path: "index.html", content: renderStatusHtml(snapshot, context), contentType: "text/html" },
    { path: "404.html", content: renderNotFoundHtml(snapshot.summary.overallStatus), contentType: "text/html" },
    { path: "badges/index.html", content: renderBadgesHtml(snapshot, context, stats), contentType: "text/html" },
    { path: "status.json", content: JSON.stringify(snapshot, null, 2), contentType: "application/json" },
    {
      path: BADGE_ASSET_PATHS.service,
      content: serviceBadgeContent,
      contentType: "image/svg+xml",
    },
    {
      path: BADGE_ASSET_PATHS.uptime,
      content: renderUptimeBadge(snapshot.summary.rolling90dRatio),
      contentType: "image/svg+xml",
    },
    {
      path: BADGE_ASSET_PATHS.totalTranslations,
      content: renderTotalTranslationsBadge(totalTranslations),
      contentType: "image/svg+xml",
    },
    {
      path: BADGE_ASSET_PATHS.dayTranslations,
      content: renderDayTranslationsBadge(dayTranslations),
      contentType: "image/svg+xml",
    },
  ];

  for (const id of RELEASE_IDS) {
    assets.push({ path: BADGE_ASSET_PATHS[id], content: renderReleaseBadge(id, snapshot.releases), contentType: "image/svg+xml" });
  }
  assets.push(...buildDiscoveryAssets(context.statusUrl, snapshot.meta.generatedAt));
  assets.push({ path: "_headers", content: SITE_HEADERS, contentType: "text/plain" });

  if (stats) {
    const published = { meta: STATS_API_META, total: stats.total, last24h: stats.last24h, updatedAt: stats.updatedAt };
    assets.push({ path: "stats.json", content: JSON.stringify(published, null, 2), contentType: "application/json" });
  }

  return assets;
}
