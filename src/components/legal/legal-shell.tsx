import Image from "next/image";
import type { ReactNode } from "react";
import { BackLink } from "@/components/legal/back-link";
import { format, getMessages } from "@/lib/i18n";

// Legal pages in the new look (Marco 2026-12-01 reference): "Tilbage", big title, short intro, an orange illustration
// on the right (full width like the other platform pages, Marco 2026-12-01), one white card with the content and "Senest opdateret" under it.
export function LegalShell({ title, lead, image, updated, draft, children }: { title: string; lead: string; image: string; updated?: string; draft?: string; children: ReactNode }) {
  const t = getMessages().placement.legal;
  return (
    <main className="flex w-full flex-1 flex-col pb-6 text-[#201613] [[data-legal-fill]_&]:lg:-mb-6 [[data-legal-fill]_&]:lg:h-[calc(100svh-5rem)] [[data-legal-fill]_&]:lg:pb-0">
      <BackLink label={t.back} />
      <header className="mt-3 flex shrink-0 items-center justify-between gap-6">
        <div className="min-w-0">
          <h1 className="text-[40px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[48px]">{title}</h1>
          <p className="mt-3 max-w-[480px] text-[16px] leading-relaxed text-[#201613]/70">{lead}</p>
          {draft && <p data-testid="legal-draft" className="mt-3 inline-flex rounded-full bg-[#fff1e6] px-3 py-1 text-[12.5px] font-semibold text-[#b4461f]">{draft}</p>}
        </div>
        <Image src={image} alt="" width={176} height={176} priority unoptimized className="hidden size-[150px] shrink-0 object-contain sm:block" />
      </header>
      <div className={`mt-6 flex flex-col overflow-hidden rounded-[18px] border border-[#ebe4e0] bg-white shadow-[0_18px_40px_-28px_rgba(32,22,19,.35)] [[data-legal-fill]_&]:lg:min-h-0 [[data-legal-fill]_&]:lg:flex-1`}>
        <div className="min-h-0 flex-1 overflow-y-auto [scrollbar-width:none]">{children}</div>
        {updated && <p className="shrink-0 border-t border-[#f3eeeb] px-5 py-3 text-[13px] text-[#201613]/60">{format(t.updatedLine, { date: updated })}</p>}
      </div>
    </main>
  );
}
