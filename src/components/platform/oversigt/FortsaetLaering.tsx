"use client";

// "Fortsæt læringen" (Marco 2026-11-30, replaces Øvetid + Mine kurser): one card per course with a soft coloured tile
// and a status label, the title, a short line, lessons and time, a progress bar and one clear next step.
// Real data: greb's forløb and the learner's progress. Bookmarks stay on this page only (no backend yet).
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRightIcon, BookmarkSimpleIcon, CaretLeftIcon, CaretRightIcon, ChatCircleDotsIcon, ClockIcon, FileTextIcon, MicrosoftOutlookLogoIcon, SparkleIcon } from "@phosphor-icons/react";
import { Demo } from "@/components/platform/ui";
import type { MineKurserCourse } from "./MineKurser";

// Per course: tile colour, icon colour, icon and a one-line description.
const LOOK: Record<string, { bg: string; fg: string; Icon: typeof SparkleIcon; d: string }> = {
  chatgpt: { bg: "#d8f1e3", fg: "#2f9b67", Icon: ChatCircleDotsIcon, d: "Skriv bedre prompts og få præcise svar hver dag." },
  claude: { bg: "#fbe1d6", fg: "#e2643f", Icon: SparkleIcon, d: "Brug Claude til lange tekster, analyse og overblik." },
  copilot: { bg: "#dde6fb", fg: "#3d63d1", Icon: MicrosoftOutlookLogoIcon, d: "Spar tid i Outlook, Word og Teams med Copilot." },
};
const FALLBACK = { bg: "#f0f0f2", fg: "#8a817c", Icon: SparkleIcon, d: "Lær at bruge AI sikkert og effektivt i dit arbejde." };

function status(p: number) {
  if (p >= 100) return { label: "Gennemført", tag: "bg-[var(--pf-e8f6ee)] text-[var(--pf-2f8a5c)]", bar: "#2f9b67", cta: "Repetér" };
  if (p > 0) return { label: "I gang", tag: "bg-[var(--ink)] text-pf-white", bar: "var(--coral)", cta: `Fortsæt (${p}%)` };
  return { label: "Ikke startet", tag: "bg-pf-white/80 text-pf-muted", bar: "transparent", cta: "Start forløbet" };
}

// Shown only when the database has no courses yet (e.g. an empty test database), marked "Eksempeldata".
const EXAMPLE: MineKurserCourse[] = [
  { slug: "chatgpt", title: "ChatGPT i hverdagen", p: 0, done: 0, total: 8, next: null, href: "/forloeb" },
  { slug: "claude", title: "Claude til tekst og analyse", p: 35, done: 3, total: 8, next: null, href: "/forloeb" },
  { slug: "copilot", title: "Copilot i Microsoft 365", p: 100, done: 6, total: 6, next: null, href: "/forloeb" },
];

export function FortsaetLaering({ courses: real, tools = [] }: { courses: MineKurserCourse[]; tools?: string[] }) {
  const demo = real.length === 0;
  // The course you are in the middle of comes first: it is the one thing the dashboard should lead to.
  const rank = (p: number) => (p > 0 && p < 100 ? 0 : p === 0 ? 1 : 2);
  const courses = [...(demo ? EXAMPLE.filter((e) => !tools.length || tools.includes(e.slug)) : real)].sort((a, b) => rank(a.p) - rank(b.p));
  const [saved, setSaved] = useState<string[]>([]);
  const row = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.6, behavior: "smooth" });

  return (
    <section className="flex min-h-0 min-w-0 flex-col">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-[20px] font-semibold tracking-[-0.015em] text-heading">Fortsæt læringen{demo && <Demo />}</h2>
        <div className="flex gap-1.5">
          <button type="button" aria-label="Forrige" onClick={() => scroll(-1)} className="grid size-9 place-items-center rounded-full bg-pf-white text-heading shadow-[0_1px_2px_rgba(32,22,19,.05)] transition-colors hover:bg-[var(--pf-f3eeeb)] active:bg-[var(--pf-ebe4e0)]"><CaretLeftIcon size={13} weight="bold" /></button>
          <button type="button" aria-label="Næste" onClick={() => scroll(1)} className="grid size-9 place-items-center rounded-full bg-pf-white text-heading shadow-[0_1px_2px_rgba(32,22,19,.05)] transition-colors hover:bg-[var(--pf-f3eeeb)] active:bg-[var(--pf-ebe4e0)]"><CaretRightIcon size={13} weight="bold" /></button>
        </div>
      </div>
      <div ref={row} className="mt-3 grid min-h-0 flex-1 snap-x auto-cols-[minmax(240px,1fr)] grid-flow-col gap-4 overflow-x-auto [scrollbar-width:none]">
        {courses.map((c) => {
          const look = LOOK[c.slug] ?? FALLBACK, st = status(c.p), on = saved.includes(c.slug);
          const minutes = c.next?.minutes;
          return (
            <article key={c.slug} className={`flex min-h-0 snap-start flex-col rounded-[10px] bg-pf-white p-4 sm:p-3 ${c.p > 0 && c.p < 100 ? "ring-1 ring-[var(--coral)]/35" : ""}`}>
              <Link href={c.next?.href ?? c.href} tabIndex={-1} aria-hidden className="relative grid min-h-[88px] flex-1 place-items-center sm:min-h-[44px] rounded-[10px] transition hover:brightness-[.97]" style={{ background: look.bg }}>
                <look.Icon size={44} weight="fill" style={{ color: look.fg }} />
                <span className={`absolute right-2 top-2 rounded-full px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.04em] ${st.tag}`}>{st.label}</span>
              </Link>
              <h3 className="mt-3 shrink-0 truncate text-[15px] sm:mt-2.5 font-semibold text-heading">{c.title}</h3>
              <p className="mt-0.5 shrink-0 truncate text-[12px] text-pf-muted">{look.d}</p>
              <div className="mt-2 flex shrink-0 items-center justify-between text-[11.5px] text-heading">
                <span className="flex items-center gap-1"><FileTextIcon size={13} className="text-pf-muted" />{c.total} lektioner</span>
                <span className="flex items-center gap-1"><ClockIcon size={13} className="text-pf-muted" />{minutes ? `${minutes} min næste` : `${c.done}/${c.total} klaret`}</span>
              </div>
              <div role="progressbar" aria-label={`${c.title}: ${c.p} % gennemført`} aria-valuenow={c.p} aria-valuemin={0} aria-valuemax={100} className="mt-3 h-1.5 shrink-0 overflow-hidden sm:mt-2 rounded-full bg-[var(--pf-f3eeeb)]"><div className="h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${Math.max(c.p, 0)}%`, background: st.bar }} /></div>
              <div className="mt-2 flex shrink-0 items-center justify-between">
                <Link href={c.next?.href ?? c.href} className="inline-flex min-h-9 items-center gap-1 text-[12px] font-bold uppercase tracking-[0.03em] text-accent underline-offset-4 hover:underline">{st.cta}<ArrowRightIcon size={12} weight="bold" /></Link>
                <button type="button" onClick={() => setSaved((s) => (on ? s.filter((x) => x !== c.slug) : [...s, c.slug]))} aria-pressed={on} aria-label={on ? `Fjern ${c.title} fra gemte` : `Gem ${c.title}`} className="grid size-9 place-items-center rounded-full text-pf-muted transition-colors hover:bg-[var(--pf-f3eeeb)] hover:text-heading">
                  <BookmarkSimpleIcon size={15} weight={on ? "fill" : "regular"} className={on ? "text-[var(--coral)]" : ""} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
