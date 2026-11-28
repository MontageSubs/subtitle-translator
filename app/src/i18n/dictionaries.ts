import en from "./locales/en.json";
import metadataEn from "../metadata/en.json";
import { namespaced } from "../metadata/namespace";
import localePacks from "virtual:locale-packs";
import { DEFAULT_LOCALE, LocaleCode } from "./locales.config";
import { withoutInjectedMarkup } from "./injectedMarkup";
import { Markup, escapedParam } from "./markup";
import { escapeHtml } from "../utils/escapeHtml";
import { formatNumber } from "../utils/numberFormat";
import { StripPluralSuffix, pluralKey, selectPluralCategory } from "./plural";

export type TranslationKey = StripPluralSuffix<keyof typeof en>;
export type TranslationParams = Record<string, string | number>;
export type MarkupParams = Record<string, string | number | Markup>;
export type LocaleDictionary = Readonly<Record<string, string>>;

const LOCALE_FILE_SUFFIX = ".json";
const PLURAL_COUNT_PARAM = "count";
const BRAND_PARAM = "brand";
const RAW_NUMBER_PARAMS: ReadonlySet<string> = new Set(["id", "code", "locale"]);
const DIRECTION_ISOLATED_PARAMS: ReadonlySet<string> = new Set(["name", "message", "language", "languages", "skipped", "kept"]);
const LANGUAGE_LABEL_KEY_PREFIX = "language.";
const FIRST_STRONG_ISOLATE = "\u2068";
const POP_DIRECTIONAL_ISOLATE = "\u2069";

const dictionaries = new Map<LocaleCode, LocaleDictionary>([[DEFAULT_LOCALE, { ...en, ...namespaced(metadataEn) }]]);
const pendingLoads = new Map<LocaleCode, Promise<void>>();

export const localeOfDictionaryPath = (path: string): LocaleCode => path.slice(path.lastIndexOf("/") + 1, -LOCALE_FILE_SUFFIX.length);

export function storeDictionary(locale: LocaleCode, dictionary: LocaleDictionary): void {
  dictionaries.set(locale, locale === DEFAULT_LOCALE ? dictionary : withoutInjectedMarkup(dictionary, dictionaries.get(DEFAULT_LOCALE)!));
}

async function fetchDictionary(url: string): Promise<LocaleDictionary | undefined> {
  const response = await fetch(url);
  if (!response.ok) return undefined;
  const dictionary: unknown = await response.json();
  return dictionary && typeof dictionary === "object" ? (dictionary as LocaleDictionary) : undefined;
}

export const hasDictionary = (locale: LocaleCode): boolean => dictionaries.has(locale);

export function loadLocale(locale: LocaleCode): Promise<void> {
  const url = localePacks[locale];
  if (dictionaries.has(locale) || !url) return Promise.resolve();
  let pending = pendingLoads.get(locale);
  if (!pending) {
    pending = fetchDictionary(url)
      .then((dictionary) => {
        if (dictionary) storeDictionary(locale, dictionary);
      })
      .catch(() => undefined)
      .finally(() => pendingLoads.delete(locale));
    pendingLoads.set(locale, pending);
  }
  return pending;
}

export function lookupTranslation(locale: LocaleCode, key: string): string | undefined {
  return dictionaries.get(locale)?.[key] || undefined;
}

function lookupPlural(locale: LocaleCode, key: string, count: number): string | undefined {
  return lookupTranslation(locale, pluralKey(key, selectPluralCategory(locale, count))) ?? lookupTranslation(locale, pluralKey(key, "other"));
}

function resolveText(locale: LocaleCode, key: string, count: number | undefined): string | undefined {
  return (count === undefined ? undefined : lookupPlural(locale, key, count)) ?? lookupTranslation(locale, key);
}

export const brandOf = (locale: LocaleCode): string => lookupTranslation(locale, "app.brand") ?? lookupTranslation(DEFAULT_LOCALE, "app.brand") ?? "";

function compose(locale: LocaleCode, key: TranslationKey, params: Readonly<Record<string, unknown>> | undefined, escapeText: boolean, renderParam: (value: never) => string): string {
  const countParam = params?.[PLURAL_COUNT_PARAM];
  const count = typeof countParam === "number" ? countParam : undefined;
  const text = resolveText(locale, key, count) ?? resolveText(DEFAULT_LOCALE, key, count) ?? key;
  const body = escapeText ? escapeHtml(text) : text;
  const isolatesParams = !key.startsWith(LANGUAGE_LABEL_KEY_PREFIX);
  return body.replace(/\{(\w+)\}/g, (placeholder, name: string) => {
    if (params && name in params) {
      const value = params[name];
      if (typeof value === "number" && !RAW_NUMBER_PARAMS.has(name)) return renderParam(formatNumber(value, locale) as never);
      const isolated = isolatesParams && typeof value === "string" && value !== "" && DIRECTION_ISOLATED_PARAMS.has(name);
      return renderParam((isolated ? `${FIRST_STRONG_ISOLATE}${value}${POP_DIRECTIONAL_ISOLATE}` : value) as never);
    }
    return name === BRAND_PARAM ? (escapeText ? escapeHtml(brandOf(locale)) : brandOf(locale)) : placeholder;
  });
}

export const translate = (locale: LocaleCode, key: TranslationKey, params?: TranslationParams): string => compose(locale, key, params, false, String);

export const translateHtml = (locale: LocaleCode, key: TranslationKey, params?: MarkupParams): string => compose(locale, key, params, true, escapedParam);
