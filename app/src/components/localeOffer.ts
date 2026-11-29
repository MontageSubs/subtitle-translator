import { LOCALE_NATIVE_NAMES } from "../i18n/catalog";
import { hasDictionary, loadLocale, translate } from "../i18n/dictionaries";
import { excludeFromLocaleOffer, offeredLocale } from "../i18n/localePreference";
import { buildPath, Route } from "../router/router";
import { dismissToast, PERSISTENT, showToast, TOAST_PRIORITY } from "./toast";

const TOAST_KEY = "locale-offer";

let latestSync = 0;

export async function syncLocaleOffer(route: Route): Promise<void> {
  const sync = ++latestSync;
  const target = offeredLocale(route.locale);
  if (!target) {
    dismissToast(TOAST_KEY);
    return;
  }
  await loadLocale(target);
  if (sync !== latestSync || offeredLocale(route.locale) !== target || !hasDictionary(target)) return;
  showToast({
    key: TOAST_KEY,
    message: translate(target, "notice.switchLanguage", { language: LOCALE_NATIVE_NAMES[target] }),
    language: target,
    priority: TOAST_PRIORITY.suggestion,
    durationMs: PERSISTENT,
    action: {
      label: translate(target, "notice.switchLanguageAction"),
      href: buildPath(target, route.page, route.rest) + location.search + location.hash,
      switchesTo: target,
    },
    closeLabel: translate(target, "preview.close"),
    onClose: () => excludeFromLocaleOffer(route.locale),
  });
}
