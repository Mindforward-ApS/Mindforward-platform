"use client";

// Indstillinger › Læringspræferencer › Træning (Marco 2026-12-01): shows the retning (AI tool) you have chosen now,
// and "Skift retning" instead of the old "Åbn øvemiljøet" links. Picking one saves it at once.
import { useState, useTransition } from "react";
import { chooseTrack } from "@/app/(learner)/konto/actions";
import { useT } from "@/components/i18n/I18nProvider";

type Track = { key: string; displayName: string };

export function Retning({ tracks, current }: { tracks: Track[]; current: string | null }) {
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  const now = tracks.find((t) => t.key === current);
  const all = useT().pages;
  const tr = all.track;
  const [before, after] = tr.current.split("{tool}");

  const pick = (key: string) =>
    start(async () => {
      const f = new FormData();
      f.set("track", key);
      await chooseTrack(f);
      setOpen(false);
    });

  return (
    <section className="border-t border-line" data-testid="retning" aria-labelledby="retning-heading">
      <div className="flex items-center gap-4 px-5 py-3">
        <div className="min-w-0 flex-1">
          <h3 id="retning-heading" className="text-[14px] font-bold text-ink">{tr.title}</h3>
          <p className="mt-0.5 text-[12.5px] text-heading/60">
            {now ? <>{before}<b className="font-semibold text-ink">{now.displayName}</b>{after}</> : tr.none}
          </p>
        </div>
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="inline-flex h-9 shrink-0 items-center rounded-[10px] border border-[var(--pf-ebe4e0)] px-3.5 text-[13px] font-semibold text-heading transition hover:bg-[#f7f7f8]">
          {open ? all.common.close : tr.change}
        </button>
      </div>
      {open && (
        <ul className="divide-y divide-line border-t border-line" aria-label={tr.choose}>
          {tracks.map((t) => {
            const on = t.key === current;
            return (
              <li key={t.key} className="flex items-center gap-4 px-5 py-2.5">
                <span className="min-w-0 flex-1 text-[14px] font-bold text-ink">{t.displayName}</span>
                {on ? (
                  <span className="text-[13px] font-semibold text-heading/60">{tr.now}</span>
                ) : (
                  <button type="button" disabled={pending} onClick={() => pick(t.key)} className="inline-flex h-9 items-center rounded-[10px] px-3.5 text-[13px] font-semibold text-pf-white transition hover:brightness-105 disabled:opacity-60" style={{ background: "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" }}>
                    {tr.pick}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
