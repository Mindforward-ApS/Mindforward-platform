"use client";

// Rapport's preview (Marco 2026-12-11): a small card with a scaled-down first page, "Åbn forhåndsvisning" opens the whole
// report in a large window, and "Download PDF" exports the whole period as a PDF.
import { useEffect, useState, type ReactNode } from "react";
import { ArrowsOutSimpleIcon, DownloadSimpleIcon, XIcon } from "@phosphor-icons/react";
import { useT } from "@/components/i18n/I18nProvider";


export function ReportPreviewCard({ children, from, to, title, note }: { children: ReactNode; from: string; to: string; title: string; note: string }) {
  const [open, setOpen] = useState(false);
  const { report: t, common } = useT().pages;
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section className="flex min-h-0 flex-col rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white" data-testid="report-preview">
      <div className="px-5 pt-[clamp(12px,2vh,20px)]">
        <h2 className="text-[16px] font-bold">{title}</h2>
        <p className="mt-0.5 text-[12.5px] text-heading/55">{note}</p>
      </div>
      {/* A scaled-down first page; the whole thumbnail opens the large view. */}
      <button type="button" onClick={() => setOpen(true)} aria-label={t.openPreview} className="group relative mx-5 mt-3 min-h-[120px] flex-1 overflow-hidden rounded-[8px] border border-[#ececef] bg-[#f4f4f6] text-left">
        <span aria-hidden className="pointer-events-none absolute top-3 left-1/2 block w-[200%] origin-top -translate-x-1/2 scale-50">{children}</span>
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#f4f4f6] to-transparent" />
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-[8px] bg-pf-white px-3 py-1.5 text-[12.5px] font-semibold shadow-[0_2px_8px_rgba(20,20,22,.12)] transition group-hover:shadow-[0_4px_14px_rgba(20,20,22,.18)]"><ArrowsOutSimpleIcon size={14} weight="bold" />{t.maximize}</span>
      </button>
      <div className="flex flex-wrap gap-2.5 px-5 py-[clamp(12px,2vh,20px)]">
        <button type="button" onClick={() => setOpen(true)} className="inline-flex h-10 items-center gap-1.5 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-4 text-[13.5px] font-semibold transition hover:border-[#141416]/30"><ArrowsOutSimpleIcon size={15} />{t.openPreview}</button>
        <form method="post" action="/api/virksomhed/rapport">
          <input type="hidden" name="from" value={from} />
          <input type="hidden" name="to" value={to} />
          <input type="hidden" name="trackId" value="" />
          <input type="hidden" name="jobRole" value="" />
          <input type="hidden" name="notes" value="" />
          <button type="submit" name="format" value="pdf" className="inline-flex h-10 items-center gap-1.5 rounded-[8px] px-4 text-[13.5px] font-semibold text-pf-white" style={{ background: "var(--pf-201613)" }}><DownloadSimpleIcon size={15} weight="bold" />{t.downloadPdf}</button>
        </form>
      </div>

      {open && (
        <div className="fixed inset-0 z-[70] flex flex-col bg-[rgba(26,15,12,.55)] p-4 backdrop-blur-[2px] sm:p-8" onClick={() => setOpen(false)}>
          <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} className="mx-auto flex min-h-0 w-full max-w-[920px] flex-1 flex-col overflow-hidden rounded-[10px] bg-pf-white shadow-[0_30px_80px_-20px_rgba(26,15,12,.6)]">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--pf-ebe4e0)] px-5 py-3">
              <b className="text-[15px] font-semibold">{title}</b>
              <button type="button" onClick={() => setOpen(false)} aria-label={common.close} className="grid size-9 place-items-center rounded-[4px] hover:bg-[#f4f4f6]"><XIcon size={17} weight="bold" /></button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto bg-[#f4f4f6] p-5">{children}</div>
          </div>
        </div>
      )}
    </section>
  );
}
