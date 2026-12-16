"use client";

// Et kursus (/forloeb/<slug>, Marco 2026-12-09): overskrift med fremdrift, derunder modulerne med deres lektioner.
// Lektioner, der ikke er skrevet endnu (Claude og Copilot), står med "Kommer snart" og det, man lærer.
import Link from "next/link";
import { ArrowLeftIcon, CheckIcon, ClockIcon, LockSimpleIcon, SealCheckIcon } from "@phosphor-icons/react";
import type { KursusSummary } from "@/server/kurser/catalog";
import { EXAM_MINUTES, examMaxOpen, examStatus, missingLessons, moduleGate, type ExamMeta } from "@/lib/kurser-eksamen";
import { ModulFelt } from "./ModulFelt";
import { LaastSloer, useLockLabel } from "./LaastSloer";
import { useGennemfoert } from "./kursus-fremdrift";
import { useLocale, useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/client";

const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";

/** `veil`: locked modules are blurred with a lock on top (KURSER_LAAST_SLOER); off = the grey "Åbner snart" line only. */
export function KursusNy({ k, colorTool = null, exams = [], maxOpen = 4, veil = false, introOnly = false }: { k: KursusSummary; colorTool?: KursusSummary["tool"]; exams?: ExamMeta[]; maxOpen?: number; veil?: boolean; introOnly?: boolean }) {
  const done = useGennemfoert();
  const t = useT();
  const tc = t.learn.course;
  const lessons = k.modules.flatMap((m) => m.lessons);
  const ready = lessons.filter((l) => l.ready);
  const n = ready.filter((l) => done.includes(l.id)).length;
  const p = ready.length ? Math.round((n / ready.length) * 100) : 0;
  const minutes = lessons.reduce((s, l) => s + l.minutes, 0);
  // Niveau-eksamen (Marco 2026-12-14): a level opens when the exam before it is passed (and the level is opened at all).
  // KURSER_KUN_INTRO: only module 1 is open, and the exams are closed.
  const gateOf = (m: { nr: number; level: number }) => moduleGate(m.nr, m.level, exams, done, maxOpen, introOnly);
  const lockLabel = useLockLabel(exams, done, maxOpen, introOnly);
  const examMax = examMaxOpen(maxOpen, introOnly);
  const openLessons = k.modules.filter((m) => !gateOf(m)).flatMap((m) => m.lessons.filter((l) => l.ready));
  const readyExam = k.tool ? exams.find((e) => examStatus(e, exams, done, examMax) === "ready") : undefined;
  const nextLesson = openLessons.find((l) => !done.includes(l.id));
  // The exam comes before the next level: offer it when every open lesson up to it is done.
  const next = nextLesson && !(readyExam && k.modules.find((m) => m.lessons.some((l) => l.id === nextLesson.id))!.level > readyExam.level) ? { href: `/forloeb/${k.slug}/${nextLesson.key}`, label: n ? t.learn.common.continue : t.learn.common.start } : readyExam ? { href: readyExam.href, label: t.learn.common.toExam } : null;

  return (
    <div className="flex flex-col gap-4 text-heading pt-2 lg:-mb-6 lg:-ml-3 lg:h-[calc(100svh-72px-0.5rem)]">
      <header className="flex shrink-0 flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <Link href="/forloeb" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-heading/60 hover:text-heading max-lg:min-h-11 max-lg:text-[14px]">
            <ArrowLeftIcon size={13} weight="bold" /> {tc.back}
          </Link>
          <h1 className="mt-1 text-[26px] leading-tight font-semibold tracking-[-0.02em]">{k.title}</h1>
          <p className="mt-0.5 text-[14px] text-heading/65">
            {k.subtitle} {format(tc.facts, { modules: k.modules.length, lessons: lessons.length, hours: Math.round(minutes / 60) })}
          </p>
        </div>
        {k.status === "klar" ? (
          <div className="flex w-full max-w-[360px] items-center gap-4">
            <span className="block h-2 flex-1 overflow-hidden rounded-full bg-[#141416]/[0.07]">
              <span className="block h-full rounded-full" style={{ background: BAR, width: `${Math.max(p, 2)}%` }} />
            </span>
            <span className="shrink-0 text-[13px] font-semibold tabular-nums">{format(tc.percentDone, { p })}</span>
            {next && (
              <Link href={next.href} className="inline-flex h-9 max-lg:h-11 shrink-0 items-center rounded-[10px] px-4 text-[13px] max-lg:text-[14px] font-semibold text-white" style={{ background: "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" }}>
                {next.label}
              </Link>
            )}
          </div>
        ) : (
          <span className="rounded-full bg-[#141416]/[0.06] px-3 py-1.5 text-[12.5px] font-semibold text-heading/70">{tc.soonNote}</span>
        )}
      </header>

      <ol className="grid min-h-0 flex-1 content-start gap-3 overflow-y-auto pb-2 [scrollbar-width:none] max-lg:grid-cols-1 lg:grid-cols-2">
        {k.modules.map((m) => {
          const gate = gateOf(m);
          const exam = k.tool ? exams.find((e) => e.lastModule === m.nr) : undefined;
          const label = veil ? lockLabel(m.nr, m.level) : null;
          const content = (
            <>
            <div className="flex items-center gap-4">
              <ModulFelt kursus={k.title} tool={k.tool} colorTool={colorTool} nr={m.nr} muted={!m.lessons.some((l) => l.ready)} className="aspect-[16/9] w-[132px] max-lg:w-[104px] shrink-0 rounded-[10px]" />
              <div className="min-w-0">
                <span className="block text-[12px] font-semibold text-heading/55">
                  {format(tc.moduleLevel, { nr: m.nr, level: m.level })}
                </span>
                <h2 className="text-[17px] leading-tight font-semibold">{m.title}</h2>
                <p className="mt-0.5 text-[13px] max-lg:text-[14px] text-heading/65">{m.subtitle}</p>
              </div>
            </div>
            {gate && m.lessons.some((l) => l.ready) && (
              <p className="mt-3 flex items-center gap-2 rounded-[8px] bg-[#f4f4f6] px-3 py-2 text-[13px] text-heading/75">
                <LockSimpleIcon size={14} weight="bold" aria-hidden />
                {gate.kind === "closed" ? (
                  tc.opensSoon
                ) : (
                  <span>
                    {format(tc.passExamFirst, { level: gate.exam.level })}{" "}
                    <Link href={gate.exam.href} className="font-semibold text-heading underline-offset-2 hover:underline">
                      {t.learn.common.toExam}
                    </Link>
                  </span>
                )}
              </p>
            )}
            <ul className="mt-3 divide-y divide-[#f0f0f2]">
              {m.lessons.map((l) => {
                const isDone = done.includes(l.id);
                const row = (
                  <>
                    <span className={`grid size-7 shrink-0 place-items-center rounded-full text-[12px] font-semibold ${isDone ? "bg-[#e8f6ee] text-[#2f7a4f]" : "bg-[#f4f4f6] text-heading/70"}`}>{isDone ? <CheckIcon size={13} weight="bold" /> : l.nr}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[14px] font-semibold max-lg:whitespace-normal">{l.title}</span>
                      {!l.ready && <span className="block truncate text-[12.5px] text-heading/55">{l.goal}</span>}
                    </span>
                    {l.optional && <span className="shrink-0 rounded-full bg-[#141416]/[0.06] px-2 py-0.5 text-[11.5px] font-semibold text-heading/70">{tc.optional}</span>}
                    {l.ready ? (
                      <span className="inline-flex shrink-0 items-center gap-1 text-[12.5px] text-heading/55">
                        <ClockIcon size={13} /> {format(t.learn.common.minutes, { n: l.minutes })}
                      </span>
                    ) : (
                      <span className="shrink-0 text-[12px] font-semibold text-heading/45">{t.learn.common.comingSoon}</span>
                    )}
                  </>
                );
                return (
                  <li key={l.id}>
                    {l.ready && !gate ? (
                      <Link href={`/forloeb/${k.slug}/${l.key}`} className="flex items-center gap-3 rounded-[10px] px-1.5 py-2 hover:bg-[#f7f7f8] max-lg:min-h-12">
                        {row}
                      </Link>
                    ) : (
                      <div className="flex items-center gap-3 px-1.5 py-2">{row}</div>
                    )}
                  </li>
                );
              })}
              {exam && <ExamRow slug={k.slug} e={exam} exams={exams} done={done} maxOpen={examMax} />}
            </ul>
            </>
          );
          return label ? (
            <li key={m.nr} id={`modul-${m.nr}`} className="rounded-[10px] border border-[#e6e6e9] bg-pf-white">
              <LaastSloer label={label} name={m.title} top className="h-full rounded-[10px] p-3">
                {content}
              </LaastSloer>
            </li>
          ) : (
            <li key={m.nr} id={`modul-${m.nr}`} className="rounded-[10px] border border-[#e6e6e9] bg-pf-white p-3">
              {content}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** The level's exam: the last row of the level's last module (Marco 2026-12-14), as its own card with a cover (2026-12-15). */
function ExamRow({ slug, e, exams, done, maxOpen }: { slug: string; e: ExamMeta; exams: ExamMeta[]; done: readonly string[]; maxOpen: number }) {
  const status = examStatus(e, exams, done, maxOpen);
  const locale = useLocale();
  const missing = missingLessons(e, done).length;
  const t = useT();
  const tc = t.learn.course;
  const cert = e.cert;
  const sub =
    status === "passed"
      ? format(tc.examPassed, { cert })
      : status === "ready"
        ? format(tc.examReady, { cert })
        : status === "locked"
          ? missing === 1 ? tc.examLockedOne : format(tc.examLockedMany, { n: missing })
          : status === "blocked"
            ? tc.examBlocked
            : status === "closed"
              ? tc.examClosed
              : tc.examSoon;
  const row = (
    <>
      <span className="relative aspect-video w-[112px] max-lg:w-[88px] shrink-0 overflow-hidden rounded-lg bg-[#f4f4f6]">
        {/* eslint-disable-next-line @next/next/no-img-element -- small static image from /public */}
        <img src={`/img/eksamen/${slug}-${e.level}${locale === "en" ? ".en" : ""}.jpg`} alt="" className="absolute inset-0 size-full object-cover" draggable={false} />
        <span className={`absolute right-1 bottom-1 grid size-6 place-items-center rounded-full shadow-sm ${status === "passed" ? "bg-[#e8f6ee] text-[#2f7a4f]" : "bg-white text-heading/75"}`}>
          {status === "passed" ? <SealCheckIcon size={14} weight="bold" /> : status === "ready" ? <SealCheckIcon size={14} /> : <LockSimpleIcon size={12} weight="bold" />}
        </span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[14px] font-semibold max-lg:whitespace-normal">{format(tc.examTitle, { level: e.level, name: e.name })}</span>
        <span className="block truncate text-[12.5px] text-heading/55 max-lg:whitespace-normal max-lg:text-[13.5px]">{sub}</span>
      </span>
      {status === "ready" || status === "passed" ? (
        <span className="inline-flex shrink-0 items-center gap-1 text-[12.5px] text-heading/55">
          <ClockIcon size={13} /> {format(t.learn.common.minutes, { n: EXAM_MINUTES })}
        </span>
      ) : (
        <span className="shrink-0 text-[12px] font-semibold text-heading/45">{status === "soon" || status === "closed" ? t.learn.common.comingSoon : tc.locked}</span>
      )}
    </>
  );
  // Open, locked and blocked all link to the exam page, which explains what is missing (never a dead end).
  return (
    <li className="pt-2">
      {status === "soon" || status === "closed" ? (
        <div className="flex items-center gap-3 rounded-[10px] bg-[#f4f4f6] p-2">{row}</div>
      ) : (
        <Link href={e.href} className="flex items-center gap-3 rounded-[10px] bg-[#f4f4f6] p-2 hover:bg-[#f7f7f8]">
          {row}
        </Link>
      )}
    </li>
  );
}
