"use client";

// Kurser med de nye kurser (Marco 2026-12-09): Forstå AI for alle og kun det værktøj, man har valgt. Samme opbygning
// som før: "Fortsæt hvor du slap" og Læringstid øverst, derunder ét kort pr. modul i to kolonner. Valget af værktøj
// sidder ved overskriften i samme grå skinne som Værktøjer-baren på dashboardet. Modulerne står efter niveau.
import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { PlayIcon } from "@phosphor-icons/react";
import { chooseTool } from "@/app/(learner)/forloeb/kurser-actions";
import { Laeringstid } from "@/components/platform/oversigt/Laeringstid";
import type { KursusSummary } from "@/server/kurser/catalog";
import { modulerIRaekkefoelge } from "@/lib/kurser-raekkefoelge";
import { ModulFelt } from "./ModulFelt";
import { springOver, useGennemfoert } from "./kursus-fremdrift";

type Tool = "chatgpt" | "claude" | "copilot";
const TOOLS: { id: Tool; name: string }[] = [
  { id: "chatgpt", name: "ChatGPT" },
  { id: "claude", name: "Claude" },
  { id: "copilot", name: "Copilot" },
];
const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const STAGE =
  "radial-gradient(120% 45% at 30% 0%, oklch(0.42 0.08 32 / 0.45), transparent 70%), linear-gradient(180deg, #2e1f1c 0%, #201613 45%, #1a0f0c 100%)";
const fmt = (min: number) => (min >= 60 ? `${Math.floor(min / 60)} t ${min % 60 ? `${min % 60} min` : ""}`.trim() : `${min} min`);

export function KurserNy({ kurser, tool }: { kurser: KursusSummary[]; tool: Tool | null }) {
  const done = useGennemfoert();
  const [filter, setFilter] = useState<string>("Alle");
  const [pending, start] = useTransition();
  const [picked, setPicked] = useState<Tool | null>(tool);

  const cards = useMemo(
    () =>
      modulerIRaekkefoelge(kurser).map(({ kursus: k, m }) => {
        const ready = m.lessons.filter((l) => l.ready);
        const n = ready.filter((l) => done.includes(l.id)).length;
        const next = ready.find((l) => !done.includes(l.id)) ?? null;
        return {
          key: `${k.slug}-${m.nr}`,
          kursus: k,
          m,
          soon: ready.length === 0,
          total: m.lessons.length,
          minutes: m.lessons.reduce((s, l) => s + l.minutes, 0),
          done: n,
          p: ready.length ? Math.round((n / ready.length) * 100) : 0,
          next,
          href: next ? `/forloeb/${k.slug}/${next.key}` : `/forloeb/${k.slug}#modul-${m.nr}`,
        };
      }),
    [kurser, done],
  );
  // "Kom godt i gang" (the tool's module 1) lives only in the big card until it is finished or skipped (Marco 2026-12-11);
  // after that it sits last in Dine kurser, so it can be taken again.
  const isIntro = (c: (typeof cards)[number]) => c.kursus.tool !== null && c.m.nr === 1;
  const introOver = (c: (typeof cards)[number]) => done.includes(`skip:${c.key}`) || (c.total > 0 && !c.soon && !c.next);
  const open = cards.filter((c) => !(isIntro(c) && introOver(c)));
  const current = open.find((c) => c.done > 0 && c.next) ?? open.find((c) => c.next);
  const filters = ["Alle", ...kurser.map((k) => k.title)];
  // On Alle (Marco 2026-12-11): the tool's "Kom godt i gang" first until it is finished, then every Forstå AI module, then
  // the tool's other modules in order; a finished "Kom godt i gang" moves to the very bottom.
  const rank = (c: (typeof cards)[number]) => (isIntro(c) ? 3 : c.kursus.tool === null ? 1 : 2);
  const shown = cards
    .filter((c) => (filter === "Alle" || c.kursus.title === filter) && !(isIntro(c) && !introOver(c)))
    .sort((a, b) => (filter === "Alle" ? rank(a) - rank(b) || a.m.nr - b.m.nr : Number(isIntro(a)) - Number(isIntro(b))));

  const pick = (t: Tool) => {
    setPicked(t);
    setFilter("Alle");
    start(async () => {
      await chooseTool(t);
    });
  };

  return (
    <div className="flex flex-col gap-5 text-heading pt-2 lg:-mb-6 lg:-ml-3 lg:h-[calc(100svh-72px-0.5rem)]">
      <h1 className="sr-only">Kurser</h1>

      <section className="grid h-[260px] shrink-0 gap-4 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
        {current?.next ? (
          <div data-tour="ku-fortsaet" className="relative flex min-w-0 items-center gap-6 overflow-hidden rounded-[10px] p-2 pr-6 text-pf-white" style={{ background: STAGE }}>
            <Link href={current.href} tabIndex={-1} aria-hidden className="aspect-[16/9] h-full shrink-0">
              <ModulFelt
                kursus={current.kursus.title}
                tool={current.kursus.tool}
                nr={current.m.nr}
                colorTool={picked}
                className="size-full rounded-[10px] ring-1 ring-white/10"
              />
            </Link>
            <span className="min-w-0 flex-1">
              <span className="block text-[12px] font-semibold tracking-[0.06em] text-[#ffb27a] uppercase">
                {current.done ? "Fortsæt hvor du slap" : "Start her"}
              </span>
              <b className="mt-1 block text-[22px] leading-tight font-semibold">
                {current.next.nr} {current.next.title}
              </b>
              <span className="mt-1 block text-[13px] text-pf-white/70">
                {current.kursus.title} · {current.m.title} · {current.next.minutes} min
              </span>
              <span className="mt-4 flex items-center gap-3">
                <span className="block h-2 flex-1 overflow-hidden rounded-full bg-pf-white/15">
                  <span className="block h-full rounded-full" style={{ background: BAR, width: `${Math.max(current.p, 3)}%` }} />
                </span>
                <span className="shrink-0 text-[13px] font-semibold tabular-nums text-pf-white/80">{current.p} %</span>
              </span>
              {/* Start (the family's black button) and, on Kom godt i gang, a white Spring over (Marco 2026-12-11). */}
              <span className="mt-4 flex items-center gap-2.5">
                <Link
                  href={current.href}
                  className="inline-flex h-10 items-center gap-2 rounded-[8px] px-5 text-[14px] font-semibold text-pf-white ring-1 ring-white/15 transition hover:brightness-125"
                  style={{ background: "var(--pf-201613)" }}
                >
                  <PlayIcon size={14} weight="fill" />
                  {current.done ? "Fortsæt" : "Start"}
                </Link>
                {isIntro(current) && (
                  <button type="button" onClick={() => springOver(current.key)} className="inline-flex h-10 items-center rounded-[8px] bg-pf-white px-5 text-[14px] font-semibold text-heading transition hover:bg-[#f4f4f6]">
                    Spring over
                  </button>
                )}
              </span>
            </span>
          </div>
        ) : (
          <div className="rounded-[10px]" style={{ background: STAGE }} />
        )}
        <div data-tour="ku-tid" className="min-h-0 min-w-0">
          <Laeringstid />
        </div>
      </section>

      <section data-tour="ku-alle" className="flex min-h-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[19px] font-bold">
            Dine kurser <span className="text-[13px] font-medium text-pf-muted">({cards.length} moduler)</span>
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <div role="group" aria-label="Vis" className="flex rounded-[8px] bg-[#141416]/[0.05] p-0.5">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                  className={`h-6 rounded-[6px] px-2 text-[12px] font-semibold transition ${filter === f ? "bg-pf-white text-heading shadow-[0_1px_2px_rgba(20,20,22,.1)]" : "text-heading/60 hover:text-heading"}`}
                >
                  {f}
                </button>
              ))}
            </div>
            <span className="flex items-center gap-2 text-[12px] font-semibold text-heading/60">
              Dit værktøj
              <span role="radiogroup" aria-label="Dit værktøj" aria-busy={pending} className="flex rounded-[8px] bg-[#141416]/[0.05] p-0.5">
                {TOOLS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="radio"
                    aria-checked={picked === t.id}
                    onClick={() => pick(t.id)}
                    disabled={pending}
                    className={`h-6 rounded-[6px] px-2 text-[12px] font-semibold transition ${picked === t.id ? "bg-pf-white text-heading shadow-[0_1px_2px_rgba(20,20,22,.1)]" : "text-heading/60 hover:text-heading"}`}
                  >
                    {t.name}
                  </button>
                ))}
              </span>
            </span>
          </div>
        </div>
        {!tool && (
          <p className="mt-3 rounded-[10px] border border-[#e6e6e9] bg-pf-white px-4 py-3 text-[13.5px] text-heading/75">
            Vælg dit værktøj ovenfor, så kommer kurset til det her. Forstå AI er for alle.
          </p>
        )}
        <ul className="mt-3 grid min-h-0 flex-1 auto-rows-[minmax(96px,1fr)] gap-3 overflow-y-auto pb-1 [scrollbar-width:none] lg:grid-cols-2">
          {shown.map((c) => (
            <li key={c.key}>
              <Link
                href={c.href}
                className="flex h-full items-center gap-5 rounded-[10px] border border-[#e6e6e9] bg-pf-white p-2 transition hover:border-[#141416]/25"
              >
                <ModulFelt
                  kursus={c.kursus.title}
                  tool={c.kursus.tool}
                  nr={c.m.nr}
                  colorTool={picked}
                  muted={c.soon}
                  className="aspect-[16/9] h-full max-h-[150px] min-h-[64px] shrink-0 rounded-[10px]"
                />
                <span className="min-w-0 flex-1 leading-snug">
                  <span className="block truncate text-[12px] font-semibold text-heading/55">
                    Modul {c.m.nr} · Niveau {c.m.level}
                  </span>
                  <b className="block truncate text-[clamp(15px,2vh,18px)]">{c.m.title}</b>
                  <span className="mt-0.5 block truncate text-[13px] text-heading/65">{c.m.subtitle}</span>
                  <span className="mt-0.5 block truncate text-[13px] text-heading/50">
                    {c.total} lektioner · {fmt(c.minutes)}
                  </span>
                </span>
                <span className="shrink-0 pr-4 text-right leading-tight">
                  {c.soon ? (
                    <span className="rounded-full bg-[#141416]/[0.06] px-2.5 py-1 text-[12px] font-semibold text-heading/70">
                      Kommer snart
                    </span>
                  ) : (
                    <>
                      <b className="block text-[clamp(18px,2.6vh,24px)] tabular-nums">{c.p}%</b>
                      <span className="text-[12px] text-heading/55">gennemført</span>
                    </>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
