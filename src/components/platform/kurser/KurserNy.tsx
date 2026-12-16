"use client";

// Kurser med de nye kurser (Marco 2026-12-09): Forstå AI for alle og kun det værktøj, man har valgt. Samme opbygning
// som før: "Fortsæt hvor du slap" og Læringstid øverst, derunder ét kort pr. modul i to kolonner. Valget af værktøj
// sidder ved overskriften i samme grå skinne som Værktøjer-baren på dashboardet. Modulerne står efter niveau.
import Link from "next/link";
import { useMemo, useState } from "react";
import { LockSimpleIcon, PlayIcon } from "@phosphor-icons/react";
import { Laeringstid } from "@/components/platform/oversigt/Laeringstid";
import type { KursusSummary } from "@/server/kurser/catalog";
import { modulerIRaekkefoelge } from "@/lib/kurser-raekkefoelge";
import { ModulFelt } from "./ModulFelt";
import { LaastSloer, useLockLabel } from "./LaastSloer";
import { moduleGate, type ExamMeta } from "@/lib/kurser-eksamen";
import { springOver, useGennemfoert } from "./kursus-fremdrift";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/client";
import { duration } from "./duration";

type Tool = "chatgpt" | "claude" | "copilot";
const TOOLS: { id: Tool; name: string }[] = [
  { id: "chatgpt", name: "ChatGPT" },
  { id: "claude", name: "Claude" },
  { id: "copilot", name: "Copilot" },
];
const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const STAGE =
  "radial-gradient(120% 45% at 30% 0%, oklch(0.42 0.08 32 / 0.45), transparent 70%), linear-gradient(180deg, #2e1f1c 0%, #201613 45%, #1a0f0c 100%)";
/** The "all" filter; the other filters are course titles. */
const ALL = "Alle";

/** `maxOpen`: the highest level learners can open (KURSER_AABNE_NIVEAUER); modules above it show as locked.
 *  `veil` (KURSER_LAAST_SLOER): locked modules, also those behind an exam not passed yet, are blurred with a lock on top. */
export function KurserNy({ kurser, tool, learning, maxOpen = 99, exams = [], veil = false, introOnly = false }: { kurser: KursusSummary[]; tool: Tool | null; learning: { days: Record<string, number>; today: string }; maxOpen?: number; exams?: ExamMeta[]; veil?: boolean; introOnly?: boolean }) {
  const done = useGennemfoert();
  const t = useT();
  const tc = t.learn.courses;
  const [filter, setFilter] = useState<string>(ALL);
  const lockLabel = useLockLabel(exams, done, maxOpen, introOnly);
  // Your course is chosen in the onboarding and switched in Indstillinger (Marco 2026-12-15), never on this page.
  const picked = tool;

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
          locked: moduleGate(m.nr, m.level, exams, done, maxOpen, introOnly) !== null,
        };
      }),
    [kurser, done, exams, maxOpen, introOnly],
  );
  // "Kom godt i gang" (the tool's module 1) lives only in the big card until it is finished or skipped (Marco 2026-12-11);
  // after that it sits last in Dine kurser, so it can be taken again.
  const isIntro = (c: (typeof cards)[number]) => c.kursus.tool !== null && c.m.nr === 1;
  const introOver = (c: (typeof cards)[number]) => done.includes(`skip:${c.key}`) || (c.total > 0 && !c.soon && !c.next);
  const open = cards.filter((c) => !(isIntro(c) && introOver(c)));
  // Never a locked module (Marco 2026-12-16): the big card only offers what can be opened.
  const current = open.find((c) => !c.locked && c.done > 0 && c.next) ?? open.find((c) => !c.locked && c.next);
  const filters = [ALL, ...kurser.map((k) => k.title)];
  // On Alle (Marco 2026-12-11): the tool's "Kom godt i gang" first until it is finished, then every Forstå AI module, then
  // the tool's other modules in order; a finished "Kom godt i gang" moves to the very bottom.
  const rank = (c: (typeof cards)[number]) => (isIntro(c) ? 3 : c.kursus.tool === null ? 1 : 2);
  const shown = cards
    .filter((c) => (filter === ALL || c.kursus.title === filter) && !(isIntro(c) && !introOver(c)))
    .sort((a, b) => (filter === ALL ? rank(a) - rank(b) || a.m.nr - b.m.nr : Number(isIntro(a)) - Number(isIntro(b))));

  return (
    <div className="flex flex-col gap-5 text-heading pt-2 lg:-mb-6 lg:-ml-3 lg:h-[calc(100svh-72px-0.5rem)]">
      <h1 className="sr-only">{tc.title}</h1>

      <section className="grid h-[260px] shrink-0 gap-4 max-lg:h-auto max-lg:grid-cols-1 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
        {current?.next ? (
          <div data-tour="ku-fortsaet" className="relative flex min-w-0 items-center gap-6 overflow-hidden rounded-[10px] p-2 pr-6 text-pf-white max-lg:flex-col max-lg:items-stretch max-lg:gap-3 max-lg:pr-2 max-lg:pb-4" style={{ background: STAGE }}>
            <Link href={current.href} tabIndex={-1} aria-hidden className="aspect-[16/9] h-full shrink-0 max-lg:h-auto max-lg:w-full">
              <ModulFelt
                kursus={current.kursus.title}
                tool={current.kursus.tool}
                nr={current.m.nr}
                colorTool={picked}
                className="size-full rounded-[10px] ring-1 ring-white/10"
              />
            </Link>
            <span className="min-w-0 flex-1 max-lg:px-2">
              <b className="block text-[22px] leading-tight font-semibold">
                {current.next.nr} {current.next.title}
              </b>
              <span className="mt-1 block text-[13px] text-pf-white/70">
                {current.kursus.title} · {current.m.title} · {format(t.learn.common.minutes, { n: current.next.minutes })}
              </span>
              <span className="mt-4 flex items-center gap-3">
                <span className="block h-2 flex-1 overflow-hidden rounded-full bg-pf-white/15">
                  <span className="block h-full rounded-full" style={{ background: BAR, width: `${Math.max(current.p, 3)}%` }} />
                </span>
                <span className="shrink-0 text-[13px] font-semibold tabular-nums text-pf-white/80">{format(t.learn.common.percent, { p: current.p })}</span>
              </span>
              {/* Start (the family's black button) and, on Kom godt i gang, a white Spring over (Marco 2026-12-11). */}
              <span className="mt-4 flex items-center gap-2.5">
                <Link
                  href={current.href}
                  className="inline-flex h-10 items-center gap-2 rounded-[8px] px-5 text-[14px] font-semibold text-pf-white ring-1 ring-white/15 transition hover:brightness-125"
                  style={{ background: "var(--pf-201613)" }}
                >
                  <PlayIcon size={14} weight="fill" />
                  {current.done ? t.learn.common.continue : t.learn.common.start}
                </Link>
                {isIntro(current) && (
                  <button type="button" onClick={() => springOver(current.key)} className="inline-flex h-10 items-center rounded-[8px] bg-pf-white px-5 text-[14px] font-semibold text-heading transition hover:bg-[#f4f4f6]">
                    {tc.skip}
                  </button>
                )}
              </span>
            </span>
          </div>
        ) : (
          <div className="rounded-[10px]" style={{ background: STAGE }} />
        )}
        <div data-tour="ku-tid" className="min-h-0 min-w-0 max-lg:h-[260px]">
          <Laeringstid days={learning.days} today={learning.today} />
        </div>
      </section>

      <section data-tour="ku-alle" className="flex min-h-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[19px] font-bold">
            {tc.yours} <span className="text-[13px] font-medium text-pf-muted">{format(tc.moduleCount, { n: cards.length })}</span>
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <div role="group" aria-label={tc.show} className="flex rounded-[8px] bg-[#141416]/[0.05] p-0.5">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                  className={`h-6 max-lg:h-10 rounded-[6px] px-2 max-lg:px-3 text-[12px] max-lg:text-[14px] font-semibold transition ${filter === f ? "bg-pf-white text-heading shadow-[0_1px_2px_rgba(20,20,22,.1)]" : "text-heading/60 hover:text-heading"}`}
                >
                  {f === ALL ? tc.all : f}
                </button>
              ))}
            </div>
            <span className="flex items-center gap-2 text-[12px] font-semibold text-heading/60">
              {tc.yourTool}
              {picked && <b className="font-semibold text-heading" data-testid="dit-forloeb">{TOOLS.find((x) => x.id === picked)?.name}</b>}
              <Link href="/konto?fane=laering" className="font-semibold text-heading/60 underline decoration-heading/25 underline-offset-2 hover:text-heading max-lg:inline-flex max-lg:min-h-11 max-lg:items-center max-lg:text-[14px]">{tc.changeTool}</Link>
            </span>
          </div>
        </div>
        {!tool && (
          <p className="mt-3 rounded-[10px] border border-[#e6e6e9] bg-pf-white px-4 py-3 text-[13.5px] text-heading/75">
            {tc.noTool}
          </p>
        )}
        <ul className="mt-3 grid min-h-0 flex-1 auto-rows-[minmax(96px,1fr)] gap-3 overflow-y-auto pb-1 [scrollbar-width:none] max-lg:grid-cols-1 lg:grid-cols-2">
          {shown.map((c) => {
            const label = veil ? lockLabel(c.m.nr, c.m.level) : null;
            const content = (
              <>
                <ModulFelt
                  kursus={c.kursus.title}
                  tool={c.kursus.tool}
                  nr={c.m.nr}
                  colorTool={picked}
                  muted={c.soon}
                  className="aspect-[16/9] h-full max-h-[150px] min-h-[64px] shrink-0 rounded-[10px] max-lg:h-auto max-lg:w-[104px]"
                />
                <span className="min-w-0 flex-1 leading-snug">
                  <span className="block truncate text-[12px] font-semibold text-heading/55">
                    {/* On Alle two courses are mixed, so the course name goes first (FEJLLISTE 25: "Modul 1 · Niveau 1" twice). */}
                    {filter === ALL && `${c.kursus.title} · `}{format(t.learn.course.moduleLevel, { nr: c.m.nr, level: c.m.level })}
                  </span>
                  <b className="block truncate text-[clamp(15px,2vh,18px)]">{c.m.title}</b>
                  <span className="mt-0.5 block truncate text-[13px] text-heading/65 max-lg:text-[14px] max-lg:whitespace-normal">{c.m.subtitle}</span>
                  <span className="mt-0.5 block truncate text-[13px] text-heading/50">
                    {format(tc.lessonsTime, { n: c.total, time: duration(t, c.minutes) })}
                  </span>
                </span>
                <span className="shrink-0 pr-4 text-right leading-tight max-lg:pr-1">
                  {c.soon ? (
                    <span className="rounded-full bg-[#141416]/[0.06] px-2.5 py-1 text-[12px] font-semibold text-heading/70">
                      {t.learn.common.comingSoon}
                    </span>
                  ) : c.locked ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#141416]/[0.06] px-2.5 py-1 text-[12px] font-semibold text-heading/70">
                      <LockSimpleIcon size={11} weight="fill" />{t.learn.course.locked}
                    </span>
                  ) : (
                    <>
                      <b className="block text-[clamp(18px,2.6vh,24px)] tabular-nums">{c.p}%</b>
                      <span className="text-[12px] text-heading/55">{t.learn.common.completed}</span>
                    </>
                  )}
                </span>
              </>
            );
            return (
              <li key={c.key}>
                {label ? (
                  <LaastSloer label={label} name={c.m.title} className="h-full rounded-[10px] border border-[#e6e6e9] bg-pf-white p-2" innerClassName="flex h-full items-center gap-5 max-lg:gap-3">
                    {content}
                  </LaastSloer>
                ) : (
                  <Link href={c.href} className="flex h-full items-center gap-5 rounded-[10px] border border-[#e6e6e9] bg-pf-white p-2 transition hover:border-[#141416]/25 max-lg:gap-3">
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
