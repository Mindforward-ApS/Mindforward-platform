import type { Metadata } from "next";
import { CookieSettings } from "@/components/legal/cookie-settings";
import { LegalShell } from "@/components/legal/legal-shell";
import { getT } from "@/server/i18n/locale";

export const metadata: Metadata = { title: (await getT()).placement.legal.cookieSettings.title };

// Cookieindstillinger as its own page (Marco 2026-12-01 reference). Only the categories we actually use: necessary
// (always on) and statistics (off unless you say yes) — the same choice as the cookie banner.
export default async function Page() {
  const t = (await getT()).placement.legal;
  return (
    <LegalShell title={t.cookieSettings.title} lead={t.leads.cookieSettings}>
      <CookieSettings t={t.cookieSettings} />
    </LegalShell>
  );
}
