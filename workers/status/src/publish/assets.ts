import { SystemStatusSnapshot, TranslationStats } from "../types";
import { renderNotFoundHtml } from "../render/notFound";
import { RenderContext, renderStatusHtml } from "../render/page";
import { renderBadgesHtml } from "../render/badgesPage";
import { BadgeSet, renderBadgeSet } from "../render/badge";
import { Asset } from "./pages";
import { buildDiscoveryAssets } from "./discovery";
import { STATS_API_META } from "./meta";
import { BADGE_ASSET_PATHS } from "./paths";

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
  const badges = renderBadgeSet(snapshot, stats);

  const assets: Asset[] = [
    { path: "index.html", content: renderStatusHtml(snapshot, context), contentType: "text/html" },
    { path: "404.html", content: renderNotFoundHtml(snapshot.summary.overallStatus), contentType: "text/html" },
    { path: "badges/index.html", content: renderBadgesHtml(snapshot, context, badges, stats), contentType: "text/html" },
    { path: "status.json", content: JSON.stringify(snapshot, null, 2), contentType: "application/json" },
    ...(Object.keys(BADGE_ASSET_PATHS) as Array<keyof BadgeSet>).map((id) => ({
      path: BADGE_ASSET_PATHS[id],
      content: badges[id],
      contentType: "image/svg+xml",
    })),
  ];

  assets.push(...buildDiscoveryAssets(context.statusUrl, snapshot.meta.generatedAt));
  assets.push({ path: "_headers", content: SITE_HEADERS, contentType: "text/plain" });

  if (stats) {
    const published = { meta: STATS_API_META, total: stats.total, last24h: stats.last24h, updatedAt: stats.updatedAt };
    assets.push({ path: "stats.json", content: JSON.stringify(published, null, 2), contentType: "application/json" });
  }

  return assets;
}
