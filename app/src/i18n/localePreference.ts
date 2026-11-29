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

export function offeredLocale(page: LocaleCode): LocaleCode | undefined {
  const own = browserLocale();
  if (!own || own === page || page === chosenLocale()) return undefined;
  return own === persistentStorage.getItem(STORAGE_KEYS.localeOfferDismissed) ? undefined : own;
}

export function dismissLocaleOffer(locale: LocaleCode): void {
  persistentStorage.setItem(STORAGE_KEYS.localeOfferDismissed, locale);
}

export function rememberLocale(locale: LocaleCode): void {
  persistentStorage.setItem(STORAGE_KEYS.locale, locale);
}
