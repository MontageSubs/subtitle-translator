import { STORAGE_KEYS } from "../config/storage";
import { persistentStorage } from "../utils/safeStorage";
import { browserPreferredLocales } from "./browserLanguages";
import { isLocaleCode } from "./catalog";
import { DEFAULT_LOCALE, LocaleCode } from "./locales.config";
import { visitLocale } from "./negotiate";

const browserLocale = (): LocaleCode | undefined => browserPreferredLocales()[0];

function chosenLocale(): LocaleCode | undefined {
  const stored = persistentStorage.getItem(STORAGE_KEYS.locale);
  return stored && isLocaleCode(stored) ? stored : undefined;
}

export function detectPreferredLocale(): LocaleCode {
  return visitLocale(chosenLocale(), browserLocale(), DEFAULT_LOCALE);
}

function excludedPageLocales(): readonly string[] {
  const stored = persistentStorage.readJson<unknown>(STORAGE_KEYS.localeOfferExcluded);
  return Array.isArray(stored) ? stored : [];
}

export function offeredLocale(page: LocaleCode): LocaleCode | undefined {
  const own = chosenLocale() ?? browserLocale();
  return own && own !== page && !excludedPageLocales().includes(page) ? own : undefined;
}

export function excludeFromLocaleOffer(page: LocaleCode): void {
  persistentStorage.writeJson(STORAGE_KEYS.localeOfferExcluded, [...new Set([...excludedPageLocales(), page])]);
}

export function rememberLocale(locale: LocaleCode): void {
  persistentStorage.setItem(STORAGE_KEYS.locale, locale);
}
