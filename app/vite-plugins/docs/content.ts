import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { relative, resolve } from "node:path";
import { load } from "js-yaml";
import { CRAWL_RESTRICTIONS, type CrawlRestriction } from "../../src/config/crawlPolicy";
import { repoFileUrl, SiteConfig } from "../../src/config/site";
import { escapeHtml } from "../../src/utils/escapeHtml";
import type { Announcement, BannerConfig, BannerTone, DocPage, DocRedirect, DocsContent, StaticPage } from "../../src/types/docs";
import { ANNOUNCEMENT_SLUG } from "../../src/config/announcement";
import { documentFallbackChain } from "../../src/i18n/locales.config";
import { assertVersionRange } from "../../src/utils/versionRange";
import { readLocaleText } from "../i18n/locales";
import { resolveDocGitMeta } from "./gitMeta";
import { LinkContext, SlugInfo } from "./links";
import { assertGlobalAnchors, HeadingAnchors } from "./headingAnchors";
import { readHeadingAnchors, RenderedMarkdown, renderMarkdown } from "./markdown";

export interface DocsBuildOptions {
  docsRoot: string;
  repoRoot: string;
  assetCacheDir: string;
  locales: readonly string[];
  defaultLocale: string;
  basePath: string;
  site: SiteConfig;
}

interface ManifestEntry {
  slug: string;
  route?: string;
  category?: string;
  pinned?: boolean;
  restrict?: string | string[];
  banner?: { tone?: BannerTone; versions?: string };
  title?: Record<string, string>;
}

interface RedirectEntry {
  from: string;
  to: string;
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const isRedirectEntry = (entry: ManifestEntry | RedirectEntry): entry is RedirectEntry => "from" in entry;

function redirectsOf(entries: readonly RedirectEntry[], manifest: readonly ManifestEntry[]): DocRedirect[] {
  const slugs = new Set(manifest.map((entry) => entry.slug));
  const sources = new Set<string>();
  return entries.map(({ from, to }) => {
    if (typeof from !== "string" || !SLUG_PATTERN.test(from)) throw new Error(`docs/manifest.yml: redirect source "${String(from)}" must be a slug made of lowercase letters, digits and hyphens`);
    if (slugs.has(from)) throw new Error(`docs/manifest.yml: redirect source "${from}" is still a published document`);
    if (!slugs.has(to)) throw new Error(`docs/manifest.yml: redirect "${from}" points to "${String(to)}", which is not a published document`);
    if (sources.has(from)) throw new Error(`docs/manifest.yml: "${from}" is redirected more than once`);
    sources.add(from);
    return { from, to };
  });
}

interface PageSource {
  filePath: string;
  locale: string;
  sourceLocale: string;
  title: string;
  rendered: RenderedMarkdown;
  pinned: boolean;
  restrictions: readonly CrawlRestriction[];
}

const UNPUBLISHABLE_DIRECTORIES: ReadonlySet<string> = new Set(["github"]);
const DEFAULT_CATEGORY = "general";
const DOCS_ROUTE = "docs";
const HEADING_PATTERN = /^#\s+(.+)$/m;
const BANNER_TONES: readonly BannerTone[] = ["blue", "yellow", "red"];
const REVISION_LENGTH = 10;
const PLACEHOLDER_KEY = "docs.loading";
const digest = (value: unknown, length: number): string => createHash("sha256").update(JSON.stringify(value)).digest("hex").slice(0, length);

function bannerOf(entry: ManifestEntry): BannerConfig | undefined {
  if (!entry.banner) return undefined;
  const { tone = "blue", versions = "" } = entry.banner;
  if (!BANNER_TONES.includes(tone)) throw new Error(`docs/manifest.yml: "${entry.slug}" banner tone must be one of ${BANNER_TONES.join(", ")}`);
  if (entry.slug !== ANNOUNCEMENT_SLUG) throw new Error(`docs/manifest.yml: only "${ANNOUNCEMENT_SLUG}" can have a banner`);
  assertVersionRange(versions);
  return { tone, versions };
}

function restrictionsOf(entry: ManifestEntry): CrawlRestriction[] {
  const requested = entry.restrict === undefined ? [] : [entry.restrict].flat();
  const unknown = requested.filter((value) => !(CRAWL_RESTRICTIONS as readonly string[]).includes(value));
  if (unknown.length) throw new Error(`docs/manifest.yml: "${entry.slug}" restrict accepts ${CRAWL_RESTRICTIONS.join(", ")}, found ${unknown.join(", ")}`);
  return CRAWL_RESTRICTIONS.filter((restriction) => requested.includes(restriction));
}

function authoredLocales(options: DocsBuildOptions, slug: string): string[] {
  return options.locales.filter((locale) => existsSync(resolve(options.docsRoot, slug, `${locale}.md`)));
}

function publishedLocales(options: DocsBuildOptions, authored: readonly string[]): readonly string[] {
  return authored.includes(options.defaultLocale) ? options.locales : authored;
}

function slugInfoOf(options: DocsBuildOptions, manifest: ManifestEntry[]): Map<string, SlugInfo> {
  return new Map(manifest.map((entry) => {
    const authored = authoredLocales(options, entry.slug);
    return [entry.slug, { route: entry.route || DOCS_ROUTE, locales: authored, published: publishedLocales(options, authored) }];
  }));
}

function assertPublishable(manifest: ManifestEntry[]): void {
  const blocked = manifest.find((entry) => UNPUBLISHABLE_DIRECTORIES.has(entry.slug));
  if (blocked) throw new Error(`docs/${blocked.slug} is reserved for repository-only files and cannot be published`);
}

type FileObserver = (path: string) => void;

export interface DocsSource {
  load(onFile?: FileObserver): Promise<DocsContent>;
  current(): Promise<DocsContent>;
}

async function describePage(options: DocsBuildOptions, source: PageSource, onFile?: FileObserver): Promise<StaticPage> {
  const { filePath, rendered, ...page } = source;
  const repoRelativePath = relative(options.repoRoot, filePath).split("\\").join("/");
  onFile?.(filePath);
  return {
    ...page,
    heading: rendered.heading || `<h1>${escapeHtml(page.title)}</h1>`,
    summary: rendered.summary,
    html: rendered.html,
    isFallback: page.locale !== page.sourceLocale,
    sourceUrl: repoFileUrl(options.site, repoRelativePath),
    ...(await resolveDocGitMeta(options.repoRoot, filePath, options.assetCacheDir, options.site.repoBranch)),
  };
}

async function buildManifestPages(options: DocsBuildOptions, manifest: ManifestEntry[], slugInfo: ReadonlyMap<string, SlugInfo>, onFile?: FileObserver) {
  const { docsRoot, locales, defaultLocale, basePath, assetCacheDir, site } = options;
  const docPages: DocPage[] = [];
  const announcements: Announcement[] = [];
  const staticPages: Record<string, StaticPage[]> = {};
  const anchorsBySlug = new Map<string, string[]>();

  for (const entry of manifest) {
    const authored = authoredLocales(options, entry.slug);
    if (!authored.length) throw new Error(`docs/${entry.slug} has no document in any locale`);
    const banner = bannerOf(entry);
    const restrictions = restrictionsOf(entry);
    const isAnnouncement = entry.slug === ANNOUNCEMENT_SLUG;
    const markdownOf = new Map(authored.map((locale) => [locale, readFileSync(resolve(docsRoot, entry.slug, `${locale}.md`), "utf-8")]));
    const sharedAnchors = authored.includes(defaultLocale) ? await readHeadingAnchors(markdownOf.get(defaultLocale) as string) : undefined;
    const anchorsOfLocale = new Map(await Promise.all(authored.map(async (locale) => [locale, sharedAnchors ?? (await readHeadingAnchors(markdownOf.get(locale) as string))] as const)));
    anchorsBySlug.set(entry.slug, [...new Set([...anchorsOfLocale.values()].flatMap((anchors) => anchors.all))]);
    const pages = await Promise.all(publishedLocales(options, authored).map(async (locale) => {
      const sourceLocale = documentFallbackChain(locale, defaultLocale).find((candidate) => authored.includes(candidate)) as string;
      const filePath = resolve(docsRoot, entry.slug, `${sourceLocale}.md`);
      const context: LinkContext = { fromSlug: entry.slug, locale, locales, defaultLocale, basePath, assetCacheDir, docsRoot, siteUrl: site.siteUrl, slugInfo };
      const markdown = markdownOf.get(sourceLocale) as string;
      const rendered = await renderMarkdown(markdown, context, anchorsOfLocale.get(sourceLocale) as HeadingAnchors);
      const title = entry.title?.[locale] ?? markdown.match(HEADING_PATTERN)?.[1].trim() ?? entry.title?.[defaultLocale] ?? entry.slug;
      const page = await describePage(options, { filePath, locale, sourceLocale, title, rendered, pinned: Boolean(entry.pinned), restrictions }, onFile);
      return isAnnouncement ? { ...page, authors: [], createdAt: "" } : page;
    }));

    const route = entry.route || DOCS_ROUTE;
    docPages.push(...pages.map((page) => ({
      ...page,
      slug: entry.slug,
      category: entry.category || DEFAULT_CATEGORY,
      route,
      ...(banner && { banner, bannerId: digest([page.locale, page.title, banner], REVISION_LENGTH) }),
    })));
    staticPages[entry.slug] = pages;
    if (route !== DOCS_ROUTE) staticPages[route] = pages;
    if (isAnnouncement) announcements.push(...pages.map((page) => toAnnouncement(page, banner)));
  }
  assertGlobalAnchors(anchorsBySlug);
  return { docPages, staticPages, announcements };
}

function toAnnouncement({ locale, title, heading, summary, html, updatedAt }: StaticPage, banner?: BannerConfig): Announcement {
  const content = { locale, title, heading, summary, html, updatedAt, ...(banner && { banner, bannerId: digest([locale, title, banner], REVISION_LENGTH) }) };
  return { ...content, rev: digest(content, REVISION_LENGTH) };
}

function toShell(page: DocPage): DocPage {
  const { banner: _banner, bannerId: _bannerId, ...rest } = page;
  const title = readLocaleText(page.locale, PLACEHOLDER_KEY) ?? page.title;
  return { ...rest, title, heading: `<h1>${escapeHtml(title)}</h1>`, summary: "", html: "", createdAt: "", updatedAt: "", hotShell: true };
}

export const withShells = (pages: DocPage[]): DocPage[] => pages.map((page) => (page.slug === ANNOUNCEMENT_SLUG ? toShell(page) : page));

async function buildDocsContent(options: DocsBuildOptions, onFile?: FileObserver): Promise<DocsContent> {
  const manifestPath = resolve(options.docsRoot, "manifest.yml");
  const entries = load(readFileSync(manifestPath, "utf-8")) as (ManifestEntry | RedirectEntry)[];
  const manifest = entries.filter((entry): entry is ManifestEntry => !isRedirectEntry(entry));
  assertPublishable(manifest);
  const redirects = redirectsOf(entries.filter(isRedirectEntry), manifest);
  const content = await buildManifestPages(options, manifest, slugInfoOf(options, manifest), onFile);
  onFile?.(manifestPath);
  return { ...content, redirects };
}

export function createDocsSource(options: DocsBuildOptions): DocsSource {
  let latest: Promise<DocsContent> | null = null;
  const source: DocsSource = {
    load(onFile) {
      latest = buildDocsContent(options, onFile);
      return latest;
    },
    current() {
      return latest ?? source.load();
    },
  };
  return source;
}
