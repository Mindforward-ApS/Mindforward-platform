import { LegalSections, type LegalSection } from "@/components/legal/legal-sections";
import { LegalShell } from "@/components/legal/legal-shell";
import { getMessages } from "@/lib/i18n";
import { getT } from "@/server/i18n/locale";

type PageKey = keyof ReturnType<typeof getMessages>["placement"]["legal"]["pages"];

/**
 * Legal page (docs/10 § 8) in the new look: clearly marked draft, date, numbered sections that fold open.
 * Presentation only — the wording comes verbatim from i18n and is never changed here.
 */
export async function LegalPage({ page }: { page: PageKey }) {
  const t = (await getT()).placement.legal;
  const p = t.pages[page];
  return (
    <LegalShell title={p.title} lead={t.leads[page]} updated={p.updated} draft={t.draftBanner}>
      <LegalSections sections={p.sections as readonly LegalSection[]} />
    </LegalShell>
  );
}
