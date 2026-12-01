import type { Metadata } from "next";
import { LegalSections } from "@/components/legal/legal-sections";
import { LegalShell } from "@/components/legal/legal-shell";
import { formatDateDa } from "@/lib/format-date";
import { getMessages } from "@/lib/i18n";
import { subprocessorsFileSchema } from "@/lib/schemas/legal";
import raw from "../../../../content/legal/subprocessors.json";

// Public sub-processor list (launch gate J6, docs/10). Data lives in content/legal/subprocessors.json.
// New look 2026-12-01: one row per supplier that folds open with purpose, data, location, transfer and status.

const file = subprocessorsFileSchema.parse(raw);

export const metadata: Metadata = { title: getMessages().placement.legal.subprocessors.title };

export default function Page() {
  const legal = getMessages().placement.legal;
  const t = legal.subprocessors;
  const c = t.columns;
  const anyUnverified = file.subprocessors.some((s) => !s.verified);
  const sections = file.subprocessors.map((s) => ({
    heading: s.name,
    body: [s.purpose],
    list: [`${c.data}: ${s.data}`, `${c.location}: ${s.location}`, `${c.transfer}: ${s.transfer}`, `${c.status}: ${s.verified ? t.verified : t.unverified}`],
  }));
  return (
    <LegalShell title={t.title} lead={t.lead} image="/img/juridisk/databehandleraftale.png" updated={formatDateDa(new Date(file.updated))} draft={legal.draftBanner}>
      <LegalSections sections={sections} />
      <div className="flex flex-col gap-2 border-t border-[#f3eeeb] px-5 py-4 text-[13px] text-[#201613]/65">
        {anyUnverified && <p>{t.unverifiedNote}</p>}
        <p>{t.changes}</p>
      </div>
    </LegalShell>
  );
}
