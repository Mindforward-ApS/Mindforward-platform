import { da, type Messages } from "./da";
import { en } from "./en";
import { defaultLocale, type Locale } from "./locale";

export { defaultLocale, intlTag, isLocale, LOCALE_COOKIE, LOCALES, type Locale } from "./locale";
export type { Messages } from "./da";

const dictionaries: Record<Locale, Messages> = { da, en };

/**
 * The dictionary for a language. Server components get the request's language with `await getT()`
 * (src/server/i18n/locale.ts); client components with `useT()` (src/components/i18n/I18nProvider.tsx).
 * Called without a language it returns Danish (background jobs, emails without a recipient language).
 */
export function getMessages(locale: Locale = defaultLocale): Messages {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

/** Replace {name} placeholders. Values are inserted as text; React/React Email escape them on render. */
export function format(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in vars ? String(vars[key]) : match));
}
