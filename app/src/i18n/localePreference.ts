import { STORAGE_KEYS } from "../config/storage";
import { persistentStorage } from "../utils/safeStorage";
import { browserPreferredLocales } from "./browserLanguages";
import { isLocaleCode } from "./catalog";
import { DEFAULT_LOCALE, LocaleCode } from "./locales.config";
import { visitLocale } from "./negotiate";

const browserLocale = (): LocaleCode | undefined => browserPreferredLocales()[0];

export function detectPreferredLocale(): LocaleCode {
  const chosen = persistentStorage.getItem(STORAGE_KEYS.locale);
  return visitLocale(browserLocale(), chosen && isLocaleCode(chosen) ? chosen : undefined, DEFAULT_LOCALE);
}

export function offeredLocale(page: LocaleCode): LocaleCode | undefined {
  const own = browserLocale();
  return own && own !== page && own !== persistentStorage.getItem(STORAGE_KEYS.localeOfferDismissed) ? own : undefined;
}

export function dismissLocaleOffer(locale: LocaleCode): void {
  persistentStorage.setItem(STORAGE_KEYS.localeOfferDismissed, locale);
}

export function rememberLocale(locale: LocaleCode): void {
  persistentStorage.setItem(STORAGE_KEYS.locale, locale);
  const own = browserLocale();
  if (!own) return;
  if (own === locale) persistentStorage.removeItem(STORAGE_KEYS.localeOfferDismissed);
  else dismissLocaleOffer(own);
}
