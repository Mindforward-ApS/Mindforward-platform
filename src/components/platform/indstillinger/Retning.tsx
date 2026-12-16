"use client";

// Indstillinger › Læringspræferencer › Dit forløb (Marco 2026-12-15): the tool you follow decides the only course you
// see (plus Forstå AI). Switching asks once more before it saves (FEJLLISTE 27); progress in the other course is kept. Company admins also set
// the course new employees start with when they have not chosen one themselves.
import { useState, useTransition } from "react";
import { chooseOrgDefaultTrack, chooseTrack } from "@/app/(learner)/konto/actions";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n";

type Track = { key: string; displayName: string };

export function Retning({ tracks, current, orgDefault }: { tracks: Track[]; current: string | null; orgDefault?: { current: string | null } }) {
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  const [ask, setAsk] = useState<string | null>(null);
  const now = tracks.find((t) => t.key === current);
  const all = useT().pages;
  const tr = all.track;
  const [before, after] = tr.current.split("{tool}");

  const pick = (key: string) =>
    start(async () => {
      const f = new FormData();
      f.set("track", key);
      await chooseTrack(f);
      setAsk(null);
      setOpen(false);
    });
  // The first choice saves at once; a switch from one course to another is confirmed first.
  const choose = (key: string) => (current ? setAsk(key) : pick(key));

  return (
    <section className="border-t border-line" data-testid="retning" aria-labelledby="retning-heading">
      <div className="flex items-center gap-4 px-5 py-3">
        <div className="min-w-0 flex-1">
          <h3 id="retning-heading" className="text-[14px] font-bold text-ink">{tr.title}</h3>
          <p className="mt-0.5 text-[12.5px] text-heading/60" data-testid="retning-current">
            {now ? <>{before}<b className="font-semibold text-ink">{now.displayName}</b>{after}</> : tr.none}
          </p>
          <p className="mt-0.5 text-[12px] text-heading/50">{tr.kept}</p>
        </div>
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="inline-flex h-9 shrink-0 items-center rounded-[10px] border border-[var(--pf-ebe4e0)] px-3.5 text-[13px] font-semibold text-heading transition hover:bg-[#f7f7f8]">
          {open ? all.common.close : now ? tr.change : tr.choose}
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
                ) : ask === t.key ? (
                  <span className="flex flex-wrap items-center justify-end gap-2">
                    <span className="text-[12.5px] text-heading/70">{format(tr.confirm, { tool: t.displayName })}</span>
                    <button type="button" onClick={() => setAsk(null)} className="inline-flex h-9 items-center rounded-[10px] border border-[var(--pf-ebe4e0)] px-3 text-[13px] font-semibold text-heading hover:bg-[#f7f7f8]">{tr.cancel}</button>
                    <button type="button" disabled={pending} onClick={() => pick(t.key)} data-testid={`retning-bekraeft-${t.key.toLowerCase()}`} className="inline-flex h-9 items-center rounded-[10px] px-3.5 text-[13px] font-semibold text-pf-white transition hover:brightness-105 disabled:opacity-60" style={{ background: "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" }}>{tr.confirmYes}</button>
                  </span>
                ) : (
                  <button type="button" disabled={pending} onClick={() => choose(t.key)} data-testid={`retning-vaelg-${t.key.toLowerCase()}`} className="inline-flex h-9 items-center rounded-[10px] px-3.5 text-[13px] font-semibold text-pf-white transition hover:brightness-105 disabled:opacity-60" style={{ background: "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" }}>
                    {tr.pick}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
      {orgDefault && (
        <form action={chooseOrgDefaultTrack} className="flex flex-wrap items-center gap-3 border-t border-line px-5 py-3" data-testid="retning-standard">
          <div className="min-w-0 flex-1">
            <label htmlFor="retning-standard" className="block text-[14px] font-bold text-ink">{tr.orgTitle}</label>
            <p className="mt-0.5 text-[12.5px] text-heading/60">{tr.orgLead}</p>
          </div>
          <select id="retning-standard" name="track" defaultValue={orgDefault.current ?? ""} className="h-9 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-2.5 text-[13px] font-semibold text-heading">
            <option value="">{tr.orgNone}</option>
            {tracks.map((t) => <option key={t.key} value={t.key}>{t.displayName}</option>)}
          </select>
          <button type="submit" className="inline-flex h-9 items-center rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3.5 text-[13px] font-semibold transition hover:border-[#141416]/30">{tr.orgSave}</button>
        </form>
      )}
    </section>
  );
}
