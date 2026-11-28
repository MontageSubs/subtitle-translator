import { escapeHtml } from "../src/utils/escapeHtml";
import { renderGateBlock, renderGateStyleBlock } from "../vite-plugins/i18n/languageGateDocument";
import { renderGatewayGateScript } from "../vite-plugins/i18n/gateScripts";
import { renderLocaleResolver } from "../vite-plugins/i18n/localeGate";
import { robotsMetaTag } from "../src/config/robots";
import { renderIconLinks } from "../src/render/iconLinks";
import { appleTouchIconHref } from "../vite-plugins/iconLinks";
import type { CrawlRestriction } from "../src/config/crawlPolicy";
import { LocaleCode, localeDirection } from "../src/i18n/locales.config";

export interface GatewayPageOptions {
  basePath: string;
  siteUrl: string;
  subPath: string;
  canonicalSubPath: string;
  brand: string;
  shortName: string;
  locales: readonly string[];
  defaultLocale: string;
  storageKey: string;
  seenMatchKey: string;
  indexable: boolean;
  restrictions?: readonly CrawlRestriction[];
  localeNames?: Record<string, string>;
}

export function renderLanguageGatewayPage({ basePath, siteUrl, subPath, canonicalSubPath, brand, locales, defaultLocale, storageKey, seenMatchKey, indexable, restrictions, localeNames, shortName }: GatewayPageOptions): string {
  const normalizedBase = basePath.endsWith("/") ? basePath : `${basePath}/`;
  const cleanSub = subPath.replace(/^\/+/, "");
  const canonical = `${siteUrl.replace(/\/$/, "")}/${defaultLocale}/${canonicalSubPath.replace(/^\/+/, "")}`;
  const gateBlock = renderGateBlock(
    locales.map((locale) => ({ locale, label: localeNames?.[locale] ?? locale })),
    (locale) => `${normalizedBase}${locale}/${cleanSub}`,
  );
  return `<!doctype html>
<html lang="${defaultLocale}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(brand)}</title>
  ${robotsMetaTag(indexable, restrictions)}
  <link rel="canonical" href="${canonical}" />
  <meta name="application-name" content="${escapeHtml(brand)}" />
  <meta name="apple-mobile-web-app-title" content="${escapeHtml(shortName)}" />
  ${renderIconLinks(normalizedBase, appleTouchIconHref())}
  ${renderGatewayGateScript({ resolver: renderLocaleResolver({ supported: locales, fallback: defaultLocale, storageKey, seenMatchKey }), basePath: normalizedBase, subPath: cleanSub })}
  ${renderGateStyleBlock(locales.map((locale) => localeNames?.[locale] ?? locale))}
</head>
<body>
  ${gateBlock}
</body>
</html>`;
}

export interface RedirectPageOptions {
  basePath: string;
  siteUrl: string;
  locale: LocaleCode;
  targetPath: string;
  targetTitle: string;
  brand: string;
  shortName: string;
  indexable: boolean;
}

export function renderRedirectPage({ basePath, siteUrl, locale, targetPath, targetTitle, brand, shortName, indexable }: RedirectPageOptions): string {
  const normalizedBase = basePath.endsWith("/") ? basePath : `${basePath}/`;
  const cleanTarget = targetPath.replace(/^\/+/, "");
  const href = `${normalizedBase}${cleanTarget}`;
  const canonical = `${siteUrl.replace(/\/$/, "")}/${cleanTarget}`;
  return `<!doctype html>
<html lang="${locale}" dir="${localeDirection(locale)}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(targetTitle)}</title>
  ${robotsMetaTag(indexable)}
  <link rel="canonical" href="${canonical}" />
  <meta http-equiv="refresh" content="0; url=${escapeHtml(href)}" />
  <meta name="application-name" content="${escapeHtml(brand)}" />
  <meta name="apple-mobile-web-app-title" content="${escapeHtml(shortName)}" />
  ${renderIconLinks(normalizedBase, appleTouchIconHref())}
  <script>location.replace(${JSON.stringify(href)} + location.search + location.hash);</script>
</head>
<body>
  <p><a href="${escapeHtml(href)}">${escapeHtml(targetTitle)}</a></p>
</body>
</html>`;
}
