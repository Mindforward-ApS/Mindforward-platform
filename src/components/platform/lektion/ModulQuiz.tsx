"use client";

// Modulquiz (Marco 2026-12-01 references): one question at a time from the module's lessons, progress bar, a
// Quiz-overblik ring and the lesson goals on the right; then "Du har gennemført quizzen!" with score, points and
// "Prøv det i praksis". Answers go through answerLessonQuestion, so a correct answer marks that lesson completed.
// The right answer is never sent to the browser: a wrong pick says so and you may try again (first try counts).
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { ArrowLeftIcon, ArrowRightIcon, CaretRightIcon, CheckIcon } from "@phosphor-icons/react";
import type { AnswerLessonResult } from "@/app/(learner)/forloeb/actions";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const CARD = "rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white";
const POINTS_PER = 10;

export interface QuizData {
  courseHref: string;
  toolName: string;
  module: { nr: number; title: string };
  questions: { lessonSlug: string; lessonTitle: string; question: string; options: string[]; completed: boolean }[];
  tryIt: { text: string; href?: string } | null;
  cover: string;
}

function Ring({ value, of, size = 120 }: { value: number; of: number; size?: number }) {
  const r = 42, c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <defs><linearGradient id="qring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFC542" /><stop offset=".5" stopColor="#FF7A2F" /><stop offset="1" stopColor="#EC333B" /></linearGradient></defs>
        <circle cx="50" cy="50" r={r} fill="none" stroke="#ececef" strokeWidth="8" />
        <circle cx="50" cy="50" r={r} fill="none" stroke="url(#qring)" strokeWidth="8" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - (of ? value / of : 0))} />
      </svg>
      <b className="absolute inset-0 grid place-items-center text-[24px] font-extrabold tabular-nums">{value}/{of}</b>
    </div>
  );
}

function Crumbs({ d, last }: { d: QuizData; last: string }) {
  return (
    <nav aria-label="Brødkrummer" className="flex shrink-0 items-center gap-3">
      <Link href={d.courseHref} aria-label="Tilbage til forløbet" className="grid size-10 place-items-center rounded-full border border-[#141416]/15 bg-pf-white hover:border-[#141416]/35"><ArrowLeftIcon size={16} weight="bold" /></Link>
      <ol className="flex items-center gap-2 text-[14px] font-medium">
        <li><Link href="/forloeb" className="hover:underline">Forløb</Link></li>
        <li aria-hidden><CaretRightIcon size={12} weight="bold" className="text-heading/50" /></li>
        <li><Link href={d.courseHref} className="hover:underline">{d.toolName}</Link></li>
        <li aria-hidden><CaretRightIcon size={12} weight="bold" className="text-heading/50" /></li>
        <li>Modul {d.module.nr}</li>
        <li aria-hidden><CaretRightIcon size={12} weight="bold" className="text-heading/50" /></li>
        <li aria-current="page" className="font-semibold">{last}</li>
      </ol>
    </nav>
  );
}

export function ModulQuiz({ d, answer }: { d: QuizData; answer: (lessonSlug: string, chosenIndex: number) => Promise<AnswerLessonResult> }) {
  const total = d.questions.length;
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [result, setResult] = useState<Record<number, boolean>>({});
  const [firstTry, setFirstTry] = useState<Record<number, boolean>>({});
  const [done, setDone] = useState(false);
  const [secs, setSecs] = useState(0);
  const [pending, start] = useTransition();
  useEffect(() => { if (done) return; const t = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(t); }, [done]);

  const q = d.questions[i];
  const answered = Object.keys(firstTry).length;
  const correct = Object.values(firstTry).filter(Boolean).length;
  const solved = (k: number) => result[k] === true;
  const goals = d.questions.map((x, k) => ({ t: x.lessonTitle, ok: x.completed || solved(k) }));

  const pick = (n: number) => {
    if (solved(i) || pending) return;
    setPicked((p) => ({ ...p, [i]: n }));
    start(async () => {
      const r = await answer(q.lessonSlug, n);
      const ok = r.ok && r.correct;
      setResult((x) => ({ ...x, [i]: ok }));
      setFirstTry((x) => (i in x ? x : { ...x, [i]: ok }));
    });
  };

  if (total === 0) {
    return (
      <div className="flex flex-col gap-6 text-heading"><Crumbs d={d} last="Quiz" /><p className={`${CARD} p-6 text-[15px]`}>Der er ingen spørgsmål i dette modul endnu.</p></div>
    );
  }

  if (done) {
    const allDone = goals.every((g) => g.ok);
    return (
      <div className="flex flex-col gap-4 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)]">
        <Crumbs d={d} last="Resultat" />
        <header className="flex shrink-0 flex-col items-center text-center">
          <span className="grid size-[72px] place-items-center rounded-[10px] text-pf-white shadow-[0_14px_30px_-12px_rgba(236,51,59,.6)]" style={{ background: ORANGE }}><CheckIcon size={34} weight="bold" /></span>
          <h1 className="mt-4 text-[38px] font-extrabold leading-tight tracking-[-0.03em]">Du har gennemført quizzen!</h1>
          <p className="mt-1 text-[15.5px] text-heading/70">{correct === total ? "Flot arbejde! Du har vist, at du har forstået de vigtigste pointer i modulet." : "Godt gået! Du kan altid gå tilbage til lektionerne og tage quizzen igen."}</p>
        </header>
        <section className={`${CARD} grid shrink-0 grid-cols-3 divide-x divide-[#f0f0f2] py-5`}>
          <div className="flex flex-col items-center gap-1"><Ring value={correct} of={total} size={92} /><b className="mt-1 text-[18px] font-semibold">{Math.round((correct / total) * 100)} %</b><span className="text-[13px] text-heading/60">Korrekte svar</span></div>
          <div className="flex flex-col items-center justify-center gap-1"><b className="text-[30px] font-extrabold">+{correct * POINTS_PER} point</b><span className="text-[13px] text-heading/60">Optjent</span></div>
          <div className="flex flex-col items-center justify-center gap-1"><b className="text-[20px] font-bold">{allDone ? "Modul gennemført" : `${goals.filter((g) => g.ok).length} af ${total} lektioner`}</b><span className="text-[13px] text-heading/60">{allDone ? "Alle lektioner er bestået" : "Svar rigtigt på resten for at bestå"}</span></div>
        </section>
        {d.tryIt && (
          <section className="relative grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_380px] items-center gap-8 overflow-hidden rounded-[10px] bg-[#fff3ea] p-8">
            <div>
              <p className="inline-flex rounded-full bg-pf-white px-3 py-1 text-[13px] font-semibold">Prøv det i praksis</p>
              <h2 className="mt-3 text-[32px] font-extrabold leading-tight tracking-[-0.025em]">Har du lyst til at teste det af?</h2>
              <p className="mt-2 max-w-[560px] text-[15px] leading-relaxed text-heading/75">{d.tryIt.text}</p>
              <div className="mt-5 flex gap-3">
                {d.tryIt.href ? <Link href={d.tryIt.href} className="inline-flex h-11 items-center gap-2 rounded-[8px] px-6 text-[14px] font-semibold text-pf-white" style={{ background: ORANGE }}>Start øvelsen<ArrowRightIcon size={15} weight="bold" /></Link> : null}
                <Link href={d.courseHref} className="inline-flex h-11 items-center rounded-[8px] border border-[#141416]/20 bg-pf-white px-6 text-[14px] font-semibold hover:bg-[#f7f7f8]">{d.tryIt.href ? "Spring over" : "Tilbage til forløbet"}</Link>
              </div>
            </div>
            <div className="relative h-full min-h-[200px] overflow-hidden rounded-[10px]"><Image src={d.cover} alt="" fill sizes="380px" className="object-cover" /></div>
          </section>
        )}
      </div>
    );
  }

  const isLast = i === total - 1;
  const r = result[i];
  return (
    <div className="flex flex-col gap-4 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)]">
      <Crumbs d={d} last="Quiz" />
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_360px] gap-4">
        <div className="flex min-h-0 flex-col gap-4">
          <header className="flex shrink-0 items-center gap-4">
            <div>
              <p className="text-[14px] font-bold text-heading/60">Quiz</p>
              <h1 className="text-[30px] font-extrabold leading-tight tracking-[-0.025em]">Modul {d.module.nr}: {d.module.title}</h1>
              <p className="mt-0.5 text-[14.5px] text-heading/70">Test din viden og se, hvor godt du har forstået lektionerne i modulet.</p>
            </div>
          </header>
          <section className={`${CARD} flex min-h-0 flex-1 flex-col p-6`}>
            <p className="text-[14px] font-semibold">Spørgsmål {i + 1} af {total}</p>
            <div className="mt-2 flex items-center gap-4">
              <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#ececef]"><span className="block h-full rounded-full transition-[width]" style={{ width: `${((i + 1) / total) * 100}%`, background: BAR }} /></span>
              <b className="text-[14px] tabular-nums">{Math.round(((i + 1) / total) * 100)}%</b>
            </div>
            <h2 className="mt-5 text-[22px] font-bold leading-snug">{q.question}</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {q.options.map((o, n) => {
                const on = picked[i] === n;
                return (
                  <li key={o}>
                    <button type="button" onClick={() => pick(n)} disabled={solved(i) || pending} aria-pressed={on} className={`flex w-full items-center gap-4 rounded-[10px] border px-5 py-3.5 text-left text-[15px] transition ${on ? "border-[#141416]/35 bg-[#f4f4f6]" : "border-[var(--pf-ebe4e0)] hover:bg-[#f7f7f8]"} disabled:cursor-default`}>
                      <span className={`grid size-5 shrink-0 place-items-center rounded-full ${on ? "" : "border-[1.5px] border-[#141416]/25"}`} style={on ? { background: ORANGE } : undefined}>{on && <span className="size-2 rounded-full bg-pf-white" />}</span>
                      {o}
                    </button>
                  </li>
                );
              })}
            </ul>
            {r !== undefined && (
              <div role="status" className={`mt-4 rounded-[10px] px-5 py-4 ${r ? "bg-[#fff3ea]" : "bg-[#f3f3f5]"}`}>
                <b className="text-[16px] font-semibold">{r ? "Korrekt!" : "Ikke helt."}</b>
                <p className="mt-0.5 text-[14px] text-heading/75">{r ? `Lektionen "${q.lessonTitle}" er nu markeret som gennemført.` : "Prøv et af de andre svar."}</p>
              </div>
            )}
            <div className="mt-auto flex items-center justify-between pt-5">
              {i > 0 ? <button type="button" onClick={() => setI(i - 1)} className="inline-flex h-11 items-center gap-2 rounded-[8px] border border-[#141416]/20 px-5 text-[14px] font-semibold hover:bg-[#f7f7f8]"><ArrowLeftIcon size={15} weight="bold" />Forrige spørgsmål</button> : <span />}
              <button type="button" onClick={() => (isLast ? setDone(true) : setI(i + 1))} disabled={!solved(i)} className="inline-flex h-11 items-center gap-2 rounded-[8px] px-6 text-[14px] font-semibold text-pf-white transition disabled:opacity-45" style={{ background: ORANGE }}>{isLast ? "Se resultat" : "Næste spørgsmål"}<ArrowRightIcon size={15} weight="bold" /></button>
            </div>
          </section>
        </div>
        <aside className="flex min-h-0 flex-col gap-4">
          <section className={`${CARD} shrink-0 p-5`}>
            <h2 className="text-[18px] font-bold">Quiz-overblik</h2>
            <div className="mt-3 flex items-center gap-5">
              <Ring value={answered} of={total} size={104} />
              <dl className="flex-1 divide-y divide-[#f0f0f2] text-[13.5px]">
                <div className="flex justify-between py-1.5"><dt className="text-heading/65">Besvarede</dt><dd className="font-semibold tabular-nums">{answered} af {total}</dd></div>
                <div className="flex justify-between py-1.5"><dt className="text-heading/65">Korrekte svar</dt><dd className="font-semibold tabular-nums">{correct}</dd></div>
                <div className="flex justify-between py-1.5"><dt className="text-heading/65">Tid brugt</dt><dd className="font-semibold tabular-nums">{String(Math.floor(secs / 60)).padStart(2, "0")}:{String(secs % 60).padStart(2, "0")}</dd></div>
              </dl>
            </div>
          </section>
          <section className={`${CARD} min-h-0 flex-1 overflow-y-auto p-5 [scrollbar-width:none]`}>
            <h2 className="text-[18px] font-bold">Lektionsmål</h2>
            <ul className="mt-3 flex flex-col gap-2.5">
              {goals.map((g) => (
                <li key={g.t} className="flex items-center gap-3 text-[14px]">
                  {g.ok ? <span className="grid size-6 shrink-0 place-items-center rounded-full text-pf-white" style={{ background: ORANGE }}><CheckIcon size={12} weight="bold" /></span> : <span className="size-6 shrink-0 rounded-full border-[1.5px] border-[#141416]/20" />}
                  <span className={g.ok ? "" : "text-heading/70"}>{g.t}</span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
