import { mkdirSync, writeFileSync, readFileSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import { storageKeyOf } from "../src/config/channelProfile";
import type { CrawlRestriction } from "../src/config/crawlPolicy";
import { resolveSiteConfig } from "../src/config/site";
import { DEFAULT_LOCALE, LocaleCode } from "../src/i18n/locales.config";
import { HOME_PAGE_ID } from "../src/render/paths";
import { renderLanguageGatewayPage, renderRedirectPage } from "./prerenderTemplates";
import { resolveBuildChannel } from "../vite-plugins/channel";
import { discoverLocales, readNativeName } from "../vite-plugins/i18n/locales";
import { packPath } from "../vite-plugins/i18n/localePacks";
import { readEmbeddedShellAssets, renderShellAssetTags } from "../vite-plugins/shellAssets";
import { DOCS_CHUNK_PREFIX } from "../src/config/docsModules";

type SsrEntry = typeof import("../src/render/ssrEntry");

interface Prerender {
  ssr: SsrEntry;
  assetsHtml: string;
}

const APP_DIR = dirname(dirname(fileURLToPath(import.meta.url)));
const CHANNEL = resolveBuildChannel(process.env);
const DIST_DIR = resolve(APP_DIR, CHANNEL.outDir);
const BASE_PATH = CHANNEL.basePath;
const SITE_URL = resolveSiteConfig(process.env, CHANNEL.id).siteUrl;

const LOCALES = discoverLocales();

const HOME_PAGE_CHUNK = "translatorPage";
const DOCS_PAGE_CHUNK = "docs";
const MARKDOWN_PAGE_CHUNK = "staticPages";
const MARKDOWN_PAGES = ["about", "tools", "contribute"] as const;
const NON_SCRIPT_PAGES: ReadonlySet<string> = new Set(["docs", HOME_PAGE_ID, ...MARKDOWN_PAGES]);
const GATEWAY_SEGMENTS = [...MARKDOWN_PAGES, "history", "models", "discussions"];

const EARLY_INTAKE_SCRIPT = /<script>(?:(?!<\/script>)[\s\S])*?__earlyIntake[\s\S]*?<\/script>/;
const STATIC_IMPORT_PATTERN = /(?:from|import)\s*"\.\/([\w.-]+\.js)"/g;

const extractBuiltAssets = (): string => renderShellAssetTags(readEmbeddedShellAssets(readFileSync(resolve(DIST_DIR, "index.html"), "utf-8")));

function extractEarlyIntakeScript(): string {
  const script = readFileSync(resolve(DIST_DIR, "index.html"), "utf-8").match(EARLY_INTAKE_SCRIPT)?.[0];
  if (!script) throw new Error("built index.html lost the early intake script");
  return script;
}

function staticDependenciesOf(chunk: string, seen: Set<string>): void {
  if (seen.has(chunk)) return;
  seen.add(chunk);
  const source = readFileSync(resolve(DIST_DIR, "assets", chunk), "utf-8");
  for (const [, dependency] of source.matchAll(STATIC_IMPORT_PATTERN)) staticDependenciesOf(dependency, seen);
}

const assetsBase = (): string => BASE_PATH.replace(/\/?$/, "/");

function localePackPreload(locale: LocaleCode): string {
  return locale === DEFAULT_LOCALE ? "" : `<link rel="preload" as="fetch" crossorigin href="${assetsBase()}${packPath(locale)}">`;
}

function docsContentPreload(locale: LocaleCode): string {
  return `<link rel="modulepreload" crossorigin href="${assetsBase()}assets/${DOCS_CHUNK_PREFIX}${locale}.js">`;
}

function chunkPreload(chunkName: string): string {
  const chunk = readdirSync(resolve(DIST_DIR, "assets")).find((name) => new RegExp(`^${chunkName}-[\\w-]{8}\\.js$`).test(name));
  if (!chunk) return "";
  const chunks = new Set<string>();
  staticDependenciesOf(chunk, chunks);
  return [...chunks].map((name) => `<link rel="modulepreload" crossorigin href="${assetsBase()}assets/${name}">`).join("\n    ");
}

function writePage(routeSegments: string[], html: string): void {
  const outDir = resolve(DIST_DIR, ...routeSegments);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(resolve(outDir, "index.html"), html);
}

function writeMarkdownPages({ ssr, assetsHtml }: Prerender, locale: LocaleCode): void {
  for (const page of MARKDOWN_PAGES) {
    const variants = ssr.staticPages[page];
    const content = variants.find((candidate) => candidate.locale === locale);
    if (!content) continue;
    const body = ssr.renderStaticPageBody(locale, content, `page.${page}.placeholder` as const, BASE_PATH);
    const { title, description, keywords } = ssr.pageMetadata(locale, page);
    const meta = {
      title,
      description,
      keywords,
      routeSegments: [page],
      restrictions: content.restrictions,
      translatedLocales: ssr.translatedLocales(variants, LOCALES),
      article: { publishedTime: content.createdAt, modifiedTime: content.updatedAt },
      jsonLd: ssr.buildDocStructuredData(SITE_URL, `${SITE_URL}/${content.sourceLocale}/${page}/`, { ...content, route: page, keywords }),
    };
    const context = { locale, page, basePath: BASE_PATH, availableLocales: variants.map((variant) => variant.locale) };
    writePage([locale, page], ssr.renderDocument(context, meta, body, assetsHtml, SITE_URL));
  }
}

function writeDocsPages({ ssr, assetsHtml }: Prerender, locale: LocaleCode): void {
  const pages = ssr.docPages.filter((page) => page.locale === locale);
  const fallbackPages = pages.length > 0 ? pages : ssr.docPages.filter((page) => page.locale === DEFAULT_LOCALE);
  const listMeta = { ...ssr.pageMetadata(locale, "docs"), routeSegments: ["docs"], translatedLocales: ssr.translatedLocales(ssr.docPages, LOCALES) };
  writePage([locale, "docs"], ssr.renderDocument({ locale, page: "docs", basePath: BASE_PATH }, listMeta, ssr.renderDocsListBody(locale, BASE_PATH, fallbackPages, "newest"), assetsHtml, SITE_URL));

  for (const page of fallbackPages) {
    const ownRoute = page.route && page.route !== "docs" ? page.route : undefined;
    const canonicalSegments = ownRoute ? [ownRoute] : ["docs", page.slug];
    const { description, keywords } = ssr.pageMetadata(locale, ssr.pageOfRoute(ownRoute));
    const meta = {
      title: page.title,
      description: page.summary || description,
      routeSegments: ["docs", page.slug],
      restrictions: page.restrictions,
      keywords,
      canonicalRouteSegments: canonicalSegments,
      translatedLocales: ssr.translatedLocales(ssr.docPages.filter((candidate) => candidate.slug === page.slug), LOCALES),
      article: { publishedTime: page.createdAt, modifiedTime: page.updatedAt },
      jsonLd: ownRoute ? undefined : ssr.buildDocStructuredData(SITE_URL, `${SITE_URL}/${[page.sourceLocale, ...canonicalSegments].join("/")}/`, { ...page, keywords }),
    };
    const context = { locale, page: "docs" as const, basePath: BASE_PATH, rest: [page.slug], availableLocales: ssr.docPages.filter((candidate) => candidate.slug === page.slug).map((candidate) => candidate.locale) };
    writePage([locale, "docs", page.slug], ssr.renderDocument(context, meta, ssr.renderDocsDetailBody(locale, BASE_PATH, page), assetsHtml, SITE_URL));
  }
}

function writeHomePage({ ssr, assetsHtml }: Prerender, locale: LocaleCode, earlyIntakeScript: string): void {
  const meta = { ...ssr.pageMetadata(locale, HOME_PAGE_ID), routeSegments: [], translatedLocales: LOCALES, jsonLd: ssr.buildTranslatorStructuredData(locale, SITE_URL) };
  const assets = `${earlyIntakeScript}\n    ${assetsHtml}\n    ${chunkPreload(HOME_PAGE_CHUNK)}`;
  writePage([locale], ssr.renderDocument({ locale, page: HOME_PAGE_ID, basePath: BASE_PATH }, meta, ssr.renderJsRequiredBody(locale, HOME_PAGE_ID, BASE_PATH), assets, SITE_URL));
}

function writeScriptOnlyPages({ ssr, assetsHtml }: Prerender, locale: LocaleCode): void {
  for (const page of ssr.PAGE_IDS.filter((candidate) => !NON_SCRIPT_PAGES.has(candidate))) {
    const meta = { ...ssr.pageMetadata(locale, page), routeSegments: [page], translatedLocales: LOCALES, restrictions: ssr.PAGE_CRAWL_RESTRICTIONS[page] };
    writePage([locale, page], ssr.renderDocument({ locale, page, basePath: BASE_PATH }, meta, ssr.renderJsRequiredBody(locale, page, BASE_PATH), assetsHtml, SITE_URL));
  }
}

type GatewayWriter = (subPath: string, canonicalSubPath?: string, restrictions?: readonly CrawlRestriction[], locales?: readonly LocaleCode[], defaultLocale?: LocaleCode) => string;

function publishedLocalesOf(pages: readonly { locale: LocaleCode }[]): { published: LocaleCode[]; primary: LocaleCode } {
  const published = LOCALES.filter((locale) => pages.some((page) => page.locale === locale));
  return { published, primary: published.includes(DEFAULT_LOCALE) ? DEFAULT_LOCALE : published[0] };
}

function writeRedirectPages({ ssr }: Prerender, gateway: GatewayWriter): void {
  const brand = ssr.translate(DEFAULT_LOCALE, "app.brand");
  const shortName = ssr.metadata(DEFAULT_LOCALE, "app.shortName") ?? brand;
  for (const { from, to } of ssr.docRedirects) {
    const targets = ssr.docPages.filter((page) => page.slug === to);
    const { published, primary } = publishedLocalesOf(targets);
    const { route, restrictions } = targets.find((page) => page.locale === primary) as (typeof targets)[number];
    const targetSegments = route && route !== "docs" ? [route] : ["docs", to];
    for (const locale of LOCALES) {
      const targetLocale = published.includes(locale) ? locale : primary;
      const targetTitle = (targets.find((page) => page.locale === targetLocale) as (typeof targets)[number]).title;
      writePage([locale, "docs", from], renderRedirectPage({ basePath: BASE_PATH, siteUrl: SITE_URL, locale: targetLocale, targetPath: `${[targetLocale, ...targetSegments].join("/")}/`, targetTitle, brand, shortName, indexable: CHANNEL.indexable }));
    }
    const targetSubPath = `${targetSegments.join("/")}/`;
    writePage(["docs", from], gateway(targetSubPath, targetSubPath, restrictions, published, primary));
  }
}

function writeGatewayPages(prerender: Prerender): void {
  const { ssr } = prerender;
  const localeNames = Object.fromEntries(LOCALES.map((loc) => [loc, readNativeName(loc)]));
  const brand = ssr.translate(DEFAULT_LOCALE, "app.brand");
  const gateway: GatewayWriter = (subPath, canonicalSubPath = subPath, restrictions = [], locales = LOCALES, defaultLocale = DEFAULT_LOCALE) =>
    renderLanguageGatewayPage({ basePath: BASE_PATH, siteUrl: SITE_URL, subPath, canonicalSubPath, brand, shortName: ssr.metadata(DEFAULT_LOCALE, "app.shortName") ?? brand, locales, defaultLocale, storageKey: storageKeyOf(CHANNEL, "locale"), indexable: CHANNEL.indexable, restrictions, localeNames });
  for (const segment of GATEWAY_SEGMENTS) {
    const variants = ssr.staticPages[segment];
    const { published, primary } = variants ? publishedLocalesOf(variants) : { published: LOCALES, primary: DEFAULT_LOCALE };
    const restrictions = variants?.find((page) => page.locale === primary)?.restrictions ?? ssr.PAGE_CRAWL_RESTRICTIONS[segment];
    writePage([segment], gateway(`${segment}/`, `${segment}/`, restrictions, published, primary));
  }
  writePage(["docs"], gateway("docs/"));
  for (const slug of new Set(ssr.docPages.map((page) => page.slug))) {
    const pages = ssr.docPages.filter((page) => page.slug === slug);
    const { published, primary } = publishedLocalesOf(pages);
    const { route, restrictions } = pages.find((page) => page.locale === primary) as (typeof pages)[number];
    writePage(["docs", slug], gateway(`docs/${slug}/`, route && route !== "docs" ? `${route}/` : `docs/${slug}/`, restrictions, published, primary));
  }
  writeRedirectPages(prerender, gateway);
}

async function main(): Promise<void> {
  const vite = await createServer({ root: APP_DIR, server: { middlewareMode: true }, appType: "custom" });
  try {
    const ssr = (await vite.ssrLoadModule("/src/render/ssrEntry.ts")) as SsrEntry;
    const prerender: Prerender = { ssr, assetsHtml: extractBuiltAssets() };
    const earlyIntakeScript = extractEarlyIntakeScript();
    const joinTags = (tags: string[]): string => tags.filter(Boolean).join("\n    ");
    for (const locale of LOCALES) {
      const localized: Prerender = { ssr, assetsHtml: joinTags([prerender.assetsHtml, localePackPreload(locale)]) };
      const withDocsChunks = (pageChunk: string): Prerender => ({ ssr, assetsHtml: joinTags([localized.assetsHtml, chunkPreload(pageChunk), docsContentPreload(locale)]) });
      writeMarkdownPages(withDocsChunks(MARKDOWN_PAGE_CHUNK), locale);
      writeDocsPages(withDocsChunks(DOCS_PAGE_CHUNK), locale);
      writeHomePage(localized, locale, earlyIntakeScript);
      writeScriptOnlyPages(localized, locale);
    }
    writeGatewayPages(prerender);
  } finally {
    await vite.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
