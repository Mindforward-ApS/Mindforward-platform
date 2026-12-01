import { LegalSections, type LegalSection } from "@/components/legal/legal-sections";
import { LegalShell } from "@/components/legal/legal-shell";
import { getMessages } from "@/lib/i18n";

type PageKey = keyof ReturnType<typeof getMessages>["placement"]["legal"]["pages"];

const IMAGE: Record<PageKey, string> = {
  privacy: "/img/juridisk/privatliv.png",
  terms: "/img/juridisk/handelsbetingelser.png",
  cookies: "/img/juridisk/cookies.png",
  accessibility: "/img/juridisk/tilgaengelighed.png",
};

/**
 * Legal page (docs/10 § 8) in the new look: clearly marked draft, date, numbered sections that fold open.
 * Presentation only — the wording comes verbatim from i18n and is never changed here.
 */
export function LegalPage({ page }: { page: PageKey }) {
  const t = getMessages().placement.legal;
  const p = t.pages[page];
  return (
    <LegalShell title={p.title} lead={t.leads[page]} image={IMAGE[page]} updated={p.updated} draft={t.draftBanner}>
      <LegalSections sections={p.sections as readonly LegalSection[]} />
    </LegalShell>
  );
}
