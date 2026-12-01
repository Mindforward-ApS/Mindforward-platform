import type { Metadata } from "next";
import { CookieSettings } from "@/components/legal/cookie-settings";
import { LegalShell } from "@/components/legal/legal-shell";
import { getMessages } from "@/lib/i18n";

export const metadata: Metadata = { title: getMessages().placement.legal.cookieSettings.title };

// Cookieindstillinger as its own page (Marco 2026-12-01 reference). Only the categories we actually use: necessary
// (always on) and statistics (off unless you say yes) — the same choice as the cookie banner.
export default function Page() {
  const t = getMessages().placement.legal;
  return (
    <LegalShell title={t.cookieSettings.title} lead={t.leads.cookieSettings} image="/img/juridisk/cookieindstillinger.png">
      <CookieSettings t={t.cookieSettings} />
    </LegalShell>
  );
}
