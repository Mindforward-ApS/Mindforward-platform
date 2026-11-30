"use client";

// Right column on Oversigt (Marco 2026-11-30): icons at the top, the profile with a ring that fills as today's tasks
// get done, a month calendar with today marked, and under it the 3–5 most important things for the chosen day.
// Only today has tasks (real next lesson / module / feedback plus example items marked "Eksempeldata").
import Link from "next/link";
import { useState } from "react";
import { BellIcon, CaretLeftIcon, CaretRightIcon, ChatCircleIcon, CheckIcon, DotsThreeIcon } from "@phosphor-icons/react";
import { Demo } from "@/components/platform/ui";

export interface DagTask {
  id: string;
  title: string;
  meta: string;
  href: string;
  demo?: boolean;
}

const WD = ["Ma", "Ti", "On", "To", "Fr", "Lø", "Sø"];

function Ring({ pct, initials }: { pct: number; initials: string }) {
  const r = 44, c = 2 * Math.PI * r;
  return (
    <div className="relative size-[104px]">
      <svg viewBox="0 0 104 104" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle cx="52" cy="52" r={r} fill="none" stroke="var(--pf-f3eeeb)" strokeWidth="6" />
        <circle cx="52" cy="52" r={r} fill="none" stroke="var(--coral)" strokeWidth="6" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} className="transition-[stroke-dashoffset] duration-500" />
      </svg>
      <span className="absolute inset-[12px] grid place-items-center rounded-full bg-[var(--ink)] text-[22px] font-semibold text-pf-white">{initials}</span>
      <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-full bg-pf-white px-2 py-0.5 text-[11px] font-semibold text-[var(--coral)] shadow-[0_2px_6px_rgba(0,0,0,.08)]">{pct}%</span>
    </div>
  );
}

export function DagPanel({ greeting, initials, tasks }: { greeting: string; initials: string; tasks: DagTask[] }) {
  const now = new Date();
  const [month, setMonth] = useState(new Date(now.getFullYear(), now.getMonth(), 1));
  const [picked, setPicked] = useState(now.getDate());
  const [done, setDone] = useState<string[]>([]);

  const isThisMonth = month.getMonth() === now.getMonth() && month.getFullYear() === now.getFullYear();
  const onToday = isThisMonth && picked === now.getDate();
  const first = (month.getDay() + 6) % 7, len = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const pct = tasks.length ? Math.round((done.length / tasks.length) * 100) : 0;
  const go = (n: number) => { setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1)); setPicked(0); };
  const toggle = (id: string) => setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));

  return (
    // On wide screens the panel reaches up past the search row to the top of the page (Marco 2026-11-30).
    <aside className="flex min-h-0 flex-col gap-4 rounded-[16px] bg-pf-white px-[18px] pb-4 pt-3.5 xl:-mt-[3.5rem] xl:h-[calc(100%+3.5rem)]">
      <div className="flex justify-end gap-2">
        <Link href="/beskeder" aria-label="Notifikationer" className="relative grid size-9 place-items-center rounded-full bg-[var(--pf-f3eeeb)] text-heading hover:bg-[var(--pf-ebe4e0)]">
          <BellIcon size={17} /><span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-[var(--coral)] ring-2 ring-pf-white" />
        </Link>
        <Link href="/beskeder" aria-label="Beskeder" className="grid size-9 place-items-center rounded-full bg-[var(--pf-f3eeeb)] text-heading hover:bg-[var(--pf-ebe4e0)]"><ChatCircleIcon size={17} /></Link>
        <Link href="/konto" aria-label="Mere" className="grid size-9 place-items-center rounded-full bg-[var(--pf-f3eeeb)] text-heading hover:bg-[var(--pf-ebe4e0)]"><DotsThreeIcon size={18} weight="bold" /></Link>
      </div>

      <div className="flex flex-col items-center text-center">
        <Ring pct={pct} initials={initials} />
        <h3 className="mt-3.5 text-[17px] font-semibold tracking-[-0.01em] text-heading">{greeting}</h3>
        <p className="mt-0.5 text-[12px] text-pf-muted">Fortsæt din træning, og nå dagens mål</p>
        <p className="mt-1.5 text-[12.5px] font-semibold text-[var(--coral)]">Dagens mål: {tasks.length} opgaver</p>
      </div>

      <div className="border-t border-[var(--pf-f3eeeb)] pt-3.5">
        <div className="flex items-center justify-between">
          <strong className="text-[13.5px] font-semibold capitalize text-heading">{month.toLocaleDateString("da-DK", { month: "long", year: "numeric" })}</strong>
          <div className="flex gap-1">
            <button type="button" aria-label="Forrige måned" onClick={() => go(-1)} className="grid size-7 place-items-center rounded-full text-pf-muted hover:bg-[var(--pf-f3eeeb)] hover:text-heading"><CaretLeftIcon size={13} weight="bold" /></button>
            <button type="button" aria-label="Næste måned" onClick={() => go(1)} className="grid size-7 place-items-center rounded-full text-pf-muted hover:bg-[var(--pf-f3eeeb)] hover:text-heading"><CaretRightIcon size={13} weight="bold" /></button>
          </div>
        </div>
        <div className="mt-2 grid grid-cols-7 text-center text-[10.5px] font-medium text-pf-muted">{WD.map((d) => <span key={d}>{d}</span>)}</div>
        <div className="mt-1 grid grid-cols-7 gap-y-0.5 text-center">
          {Array.from({ length: Math.ceil((first + len) / 7) * 7 }, (_, i) => {
            const d = i - first + 1;
            if (d < 1 || d > len) return <span key={i} />;
            const today = isThisMonth && d === now.getDate(), sel = d === picked;
            return (
              <button key={i} type="button" onClick={() => setPicked(d)} aria-pressed={sel} aria-label={`${d}. ${month.toLocaleDateString("da-DK", { month: "long" })}${today ? ", i dag" : ""}`}
                className={`mx-auto grid size-8 place-items-center rounded-full text-[12.5px] font-medium transition ${today ? "bg-[var(--coral)] font-semibold text-pf-white" : sel ? "bg-[var(--ink)] text-pf-white" : "text-heading hover:bg-[var(--pf-f3eeeb)]"}`}>
                {d}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col border-t border-[var(--pf-f3eeeb)] pt-3.5">
        <div className="flex items-center justify-between">
          <strong className="text-[13.5px] font-semibold text-heading">{onToday ? "Vigtigst i dag" : "Den valgte dag"}</strong>
          {onToday && <span className="text-[11.5px] text-pf-muted">{done.length}/{tasks.length} færdig</span>}
        </div>
        {onToday ? (
          <ol className="mt-2 flex min-h-0 flex-col gap-1.5 overflow-y-auto">
            {tasks.map((t, i) => {
              const ok = done.includes(t.id);
              return (
                <li key={t.id} className="flex items-center gap-2.5 rounded-[10px] bg-[var(--pf-f7f2ee)] px-2.5 py-2">
                  <button type="button" onClick={() => toggle(t.id)} aria-pressed={ok} aria-label={ok ? `Markér "${t.title}" som ikke færdig` : `Markér "${t.title}" som færdig`}
                    className={`grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-semibold ${ok ? "bg-[var(--coral)] text-pf-white" : "bg-pf-white text-pf-muted ring-1 ring-[var(--pf-ebe4e0)]"}`}>
                    {ok ? <CheckIcon size={12} weight="bold" /> : i + 1}
                  </button>
                  <Link href={t.href} className="min-w-0 flex-1 leading-tight">
                    <span className={`block truncate text-[12.5px] font-semibold ${ok ? "text-pf-muted line-through" : "text-heading"}`}>{t.title}</span>
                    <span className="flex items-center gap-1.5 text-[11px] text-pf-muted">{t.meta}{t.demo && <Demo />}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        ) : (
          <p className="mt-2 rounded-[10px] bg-[var(--pf-f7f2ee)] px-3 py-3 text-[12px] text-pf-muted">Ingen opgaver planlagt. Vælg dagen i dag for at se, hvad der er vigtigst.</p>
        )}
      </div>
    </aside>
  );
}
