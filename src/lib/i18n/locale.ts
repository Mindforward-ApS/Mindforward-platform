// Supported UI languages. Danish is the default; English was added for learners who do not read Danish (Marco 2026-12-15).
export const LOCALES = ["da", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const defaultLocale: Locale = "da";
/** Cookie that carries the choice on every page (also signed out). Signed in, User.locale is saved too. */
export const LOCALE_COOKIE = "mf-locale";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** BCP 47 tag for Intl formatting (dates, numbers). */
export function intlTag(locale: Locale): string {
  return locale === "en" ? "en-US" : "da-DK";
}
