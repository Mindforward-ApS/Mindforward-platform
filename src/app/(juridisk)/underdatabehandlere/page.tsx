import type { Metadata } from "next";
import { LegalSections } from "@/components/legal/legal-sections";
import { LegalShell } from "@/components/legal/legal-shell";
import { formatDateDa } from "@/lib/format-date";

import { subprocessorsFileSchema } from "@/lib/schemas/legal";
import raw from "../../../../content/legal/subprocessors.json";
import { getT } from "@/server/i18n/locale";

// Public sub-processor list (launch gate J6, docs/10). Data lives in content/legal/subprocessors.json.
// New look 2026-12-01: one row per supplier that folds open with purpose, data, location, transfer and status.

const file = subprocessorsFileSchema.parse(raw);

export const metadata: Metadata = { title: (await getT()).placement.legal.subprocessors.title };

export default async function Page() {
  const legal = (await getT()).placement.legal;
  const t = legal.subprocessors;
  const c = t.columns;
  const anyUnverified = file.subprocessors.some((s) => !s.verified);
  const sections = file.subprocessors.map((s) => ({
    heading: s.name,
    body: [s.purpose],
    list: [`${c.data}: ${s.data}`, `${c.location}: ${s.location}`, `${c.transfer}: ${s.transfer}`, `${c.status}: ${s.verified ? t.verified : t.unverified}`],
  }));
  return (
    <LegalShell title={t.title} lead={t.lead} updated={formatDateDa(new Date(file.updated))} draft={legal.draftBanner}>
      <LegalSections sections={sections} />
      <div className="flex flex-col gap-2 border-t border-[#f0f0f2] px-5 py-4 text-[13px] text-[#141416]/65">
        {anyUnverified && <p>{t.unverifiedNote}</p>}
        <p>{t.changes}</p>
      </div>
    </LegalShell>
  );
}
