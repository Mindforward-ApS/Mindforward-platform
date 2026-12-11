import type { ReactNode } from "react";
import { BackLink } from "@/components/legal/back-link";
import { format, getMessages } from "@/lib/i18n";

// Legal pages in the new look (Marco 2026-12-01 reference): "Tilbage", big title, short intro
// (full width like the other platform pages, Marco 2026-12-01), one white card with the content and "Senest opdateret" under it.
export function LegalShell({ title, lead, updated, draft, children }: { title: string; lead: string; updated?: string; draft?: string; children: ReactNode }) {
  const t = getMessages().placement.legal;
  return (
    <main className="flex w-full flex-1 flex-col pb-6 text-[#141416] [[data-legal-fill]_&]:lg:-mb-6 [[data-legal-fill]_&]:lg:h-[calc(100svh-5rem)] [[data-legal-fill]_&]:lg:pb-0">
      <BackLink label={t.back} />
      <header className="mt-3 flex shrink-0 items-center justify-between gap-6">
        <div className="min-w-0">
          <h1 className="text-[40px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[48px]">{title}</h1>
          <p className="mt-3 max-w-[480px] text-[16px] leading-relaxed text-[#141416]/70">{lead}</p>
          {draft && <p data-testid="legal-draft" className="mt-3 inline-flex rounded-[4px] bg-[#e9e9ec] px-2.5 py-1 text-[12.5px] font-semibold text-heading/70">{draft}</p>}
        </div>
      </header>
      <div className={`mt-6 flex flex-col overflow-hidden rounded-[18px] border border-[#e6e6e9] bg-white shadow-[0_18px_40px_-28px_rgba(32,22,19,.35)] [[data-legal-fill]_&]:lg:min-h-0 [[data-legal-fill]_&]:lg:flex-1`}>
        <div className="min-h-0 flex-1 overflow-y-auto [scrollbar-width:none]">{children}</div>
        {updated && <p className="shrink-0 border-t border-[#f0f0f2] px-5 py-3 text-[13px] text-[#141416]/60">{format(t.updatedLine, { date: updated })}</p>}
      </div>
    </main>
  );
}
