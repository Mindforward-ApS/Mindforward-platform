import type { ReactNode } from "react";
import { getLocale } from "@/server/i18n/locale";
import { I18nProvider } from "./I18nProvider";

/** Reads the request's language once and hands it to every client component below (root layout, inside Suspense). */
export async function LocaleRoot({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  return <I18nProvider locale={locale}>{children}</I18nProvider>;
}
