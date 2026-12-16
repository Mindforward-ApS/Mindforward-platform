"use client";

import { createContext, use, useContext, useEffect, type ReactNode } from "react";
import { da, defaultLocale, type Locale, type Messages } from "@/lib/i18n/client";

// The request's language for client components. Set once in the root layout (LocaleRoot) from the server.
const LocaleContext = createContext<Locale>(defaultLocale);

// English is its own chunk, loaded only when someone has chosen English (speed, 2026-12-16): before, both dictionaries
// were in every page's JavaScript. The promise is shared, so it loads once and later reads are synchronous.
let english: Promise<Messages> | undefined;
const loadEnglish = () => (english ??= import("@/lib/i18n/en").then((m) => m.en));

export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  // Wait for the English dictionary here, once, so no component below has to.
  if (locale === "en") use(loadEnglish());
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

/** The dictionary in the current language (client components). */
export function useT(): Messages {
  return useContext(LocaleContext) === "en" ? use(loadEnglish()) : da;
}
