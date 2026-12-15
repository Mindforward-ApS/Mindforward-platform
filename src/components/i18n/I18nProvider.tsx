"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";
import { defaultLocale, getMessages, type Locale, type Messages } from "@/lib/i18n";

// The request's language for client components. Set once in the root layout (LocaleRoot) from the server.
const LocaleContext = createContext<Locale>(defaultLocale);

export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

/** The dictionary in the current language (client components). */
export function useT(): Messages {
  return getMessages(useContext(LocaleContext));
}
