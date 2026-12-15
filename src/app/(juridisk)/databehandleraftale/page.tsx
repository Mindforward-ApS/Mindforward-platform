import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { LegalSections, type LegalSection } from "@/components/legal/legal-sections";
import { LegalShell } from "@/components/legal/legal-shell";
import { getT } from "@/server/i18n/locale";

export const metadata: Metadata = { title: (await getT()).placement.legal.dpaTitle };

// Public read-only view of the databehandleraftale (Marco 2026-12-01). The text is content/legal/dpa.v1.md, the same
// file companies accept under /virksomhed/databehandleraftale; each "## " heading becomes a numbered row.
function sections(): LegalSection[] {
  const md = readFileSync(join(process.cwd(), "content/legal/dpa.v1.md"), "utf8");
  return md.split(/^## /m).slice(1).map((chunk) => {
    const [heading, ...rest] = chunk.trim().split("\n");
    return { heading: heading.trim(), body: rest.map((l) => l.trim()).filter(Boolean) };
  });
}

export default async function Page() {
  const t = (await getT()).placement.legal;
  return (
    <LegalShell title={t.dpaTitle} lead={t.leads.dpa} draft={t.draftBanner}>
      <LegalSections sections={sections()} />
    </LegalShell>
  );
}
