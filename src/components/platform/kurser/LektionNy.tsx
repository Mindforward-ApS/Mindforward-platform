"use client";

// En lektion fra Nicholas' lektionsskabelon (Marco 2026-12-09) i lektionsflowets godkendte opbygning: brødkrummer øverst,
// trinbaren, trinnet i midten med Sofia til højre og en fast bund med Tilbage og én primær knap. Trinene følger
// lektionens egne blokke (Lær = SE, Prøv = PRØV, i lektionens rækkefølge), derefter Quiz og Gennemført.
// Prøv: egen opgave eller eksempel, et svarfelt, kriterierne, hint 1–2, og efter to forsøg hint 3 (løsningen).
// Vælg den bedste tjekkes mod facit i koden. Fri opgave tjekker brugeren selv mod kriterierne, indtil Sofias
// bedømmelse er bygget: alle skal-kriterier, og ved fire kriterier må ét af de øvrige mangle.
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, CaretRightIcon, CheckIcon, LightbulbIcon, PlayIcon, XIcon } from "@phosphor-icons/react";
import { useCalm } from "@/components/platform/gamification/store";
import { ACCENT_TEXT, ORANGE_AA } from "@/components/platform/gamification/tokens";
import { SofiaFigur, type SofiaMoment } from "@/components/platform/lektionsflow/SofiaFigur";
import { TutorBubble } from "@/components/platform/lektionsflow/parts";
import type { LektionView, ViewProev } from "@/server/kurser/lektion";
import { gradeAnswer } from "@/app/(learner)/forloeb/kurser-actions";
import { markerGennemfoert } from "./kursus-fremdrift";

const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const LINE = "var(--pf-ebe4e0)";

type Step = { kind: "block"; i: number; label: string } | { kind: "quiz"; label: string } | { kind: "done"; label: string };
type Outcome = "selv" | "hint" | "loesning";
type Grade = { feedback: string; criteria: { id: string; met: boolean; note: string }[] };
type ProevState = { variant: "own" | "example"; text: string; pick: string | null; checked: boolean; attempts: number; hints: number; ticks: string[]; outcome: Outcome | null; wrong: boolean; grade: Grade | null; grading: boolean; notice: string };
const freshProev = (): ProevState => ({ variant: "own", text: "", pick: null, checked: false, attempts: 0, hints: 0, ticks: [], outcome: null, wrong: false, grade: null, grading: false, notice: "" });

// ── Tekst: afsnit, punktlister og **fed** ──────────────────────────────────────────────────────────────────────
function Inline({ s }: { s: string }) {
  return <>{s.split(/(\*\*[^*]+\*\*)/g).map((p, i) => (p.startsWith("**") ? <b key={i}>{p.slice(2, -2)}</b> : <span key={i}>{p}</span>))}</>;
}
function Rich({ text }: { text: string }) {
  const blocks = text.split(/\n\s*\n/).map((b) => b.split("\n").filter((l) => l.trim()));
  return (
    <div className="flex flex-col gap-3 text-[15.5px] leading-relaxed text-heading/90">
      {blocks.map((lines, i) =>
        lines.every((l) => /^\s*[-*] /.test(l)) ? (
          <ul key={i} className="flex flex-col gap-1.5 pl-1">
            {lines.map((l, j) => (
              <li key={j} className="flex gap-2.5">
                <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full" style={{ background: BAR }} />
                <span>
                  <Inline s={l.replace(/^\s*[-*] /, "")} />
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p key={i}>
            <Inline s={lines.join(" ")} />
          </p>
        ),
      )}
    </div>
  );
}

function Kicker({ children }: { children: ReactNode }) {
  return <span className="block text-[12px] font-bold tracking-[0.06em] uppercase" style={{ color: ACCENT_TEXT }}>{children}</span>;
}

/** Kan øvelsen godkendes ud fra de krydsede kriterier? Skal-kriterier altid; ved fire må ét af de øvrige mangle. */
function passes(criteria: ViewProev["criteria"], ticks: string[]) {
  if (criteria.some((c) => c.must && !ticks.includes(c.id))) return false;
  const missing = criteria.filter((c) => !c.must && !ticks.includes(c.id)).length;
  return criteria.length >= 4 ? missing <= 1 : missing === 0;
}

export function LektionNy({ v }: { v: LektionView }) {
  const calm = useCalm();
  const steps = useMemo<Step[]>(() => {
    const list: Step[] = v.blocks.map((b, i) => ({ kind: "block", i, label: b.kind === "se" ? "Lær" : "Prøv" }));
    if (v.quiz.length) list.push({ kind: "quiz", label: "Quiz" });
    list.push({ kind: "done", label: "Gennemført" });
    return list;
  }, [v]);
  const [at, setAt] = useState(0);
  const [proev, setProev] = useState<Record<number, ProevState>>({});
  const [quiz, setQuiz] = useState<{ pick: (number | null)[]; checked: boolean[] }>(() => ({ pick: v.quiz.map(() => null), checked: v.quiz.map(() => false) }));
  const [nudge, setNudge] = useState(0);
  const card = useRef<HTMLElement>(null);
  const step = steps[at]!;

  useEffect(() => {
    card.current?.scrollTo({ top: 0 });
    card.current?.focus({ preventScroll: true });
    if (step.kind === "done") markerGennemfoert(v.id);
  }, [at, step.kind, v.id]);

  const ps = (i: number) => proev[i] ?? freshProev();
  const setPs = (i: number, patch: Partial<ProevState>) => setProev((p) => ({ ...p, [i]: { ...(p[i] ?? freshProev()), ...patch } }));

  // Hvad Sofia siger, og hvornår hun bevæger sig.
  const line = (() => {
    if (step.kind === "done") return v.outro || "Godt klaret.";
    if (step.kind === "quiz") return "Tre hurtige spørgsmål, så du er sikker på det vigtigste.";
    const b = v.blocks[step.i]!;
    const s = ps(step.i);
    if (b.kind === "proev" && s.grading) return "Jeg læser dit svar …";
    if (b.kind === "proev" && s.grade) return s.grade.feedback;
    if (step.i === 0) return v.intro;
    if (b.kind === "se") return "Læs det her. Det tager et par minutter.";
    if (s.outcome) return s.outcome === "selv" ? "Flot. Det klarede du selv." : "Godt. Nu ved du, hvordan det skal se ud.";
    if (s.wrong) return b.hints[Math.min(s.hints, 1)] ? `Ikke helt. ${b.hints[Math.min(s.hints, 1)]}` : "Ikke helt. Prøv igen.";
    return "Nu er det din tur.";
  })();
  const moment: { kind: SofiaMoment; key: string | number } | null = step.kind === "done" ? { kind: "celebrate", key: "done" } : at === 0 ? { kind: "wave", key: "open" } : { kind: "talk", key: line };

  // Kan man gå videre, og hvorfor ikke?
  const blocked = (() => {
    if (step.kind === "block") {
      const b = v.blocks[step.i]!;
      if (b.kind === "proev" && !ps(step.i).outcome) return b.options.length ? "Vælg et svar, og tjek det" : "Skriv dit svar, og tjek det mod kriterierne";
    }
    if (step.kind === "quiz" && v.quiz.some((q, i) => !quiz.checked[i] || quiz.pick[i] !== q.correctIndex)) return "Svar rigtigt på alle spørgsmål";
    return "";
  })();
  const left = Math.max(1, Math.round(v.lesson.minutes * (1 - at / Math.max(1, steps.length - 1))));
  const go = (d: number) => setAt((a) => Math.min(steps.length - 1, Math.max(0, a + d)));

  return (
    <div className="flex flex-col gap-3 text-heading pt-2 lg:-mb-6 lg:-ml-3 lg:h-[calc(100svh-72px-0.5rem)]">
      <div className="flex shrink-0 flex-wrap items-center gap-3">
        <nav aria-label="Brødkrummer" className="min-w-0 flex-1">
          <ol className="flex min-w-0 items-center gap-2 text-[14px] font-medium">
            <li className="truncate">
              <Link href={v.course.href} className="hover:underline">{v.course.title}</Link>
            </li>
            <li aria-hidden><CaretRightIcon size={12} weight="bold" className="text-heading/55" /></li>
            <li className="truncate">
              <Link href={`${v.course.href}#modul-${v.module.nr}`} className="hover:underline">Modul {v.module.nr}: {v.module.title}</Link>
            </li>
            <li aria-hidden><CaretRightIcon size={12} weight="bold" className="text-heading/55" /></li>
            <li aria-current="page" className="shrink-0 font-semibold">Lektion {v.lesson.nr}</li>
          </ol>
        </nav>
      </div>

      <ol aria-label="Lektionens trin" className="grid shrink-0 gap-2" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
        {steps.map((s, i) => {
          const done = i < at, now = i === at;
          return (
            <li key={i} aria-current={now ? "step" : undefined} className="min-w-0">
              <span aria-hidden className="block h-2 overflow-hidden rounded-full bg-[#ececef]">
                <span className="block h-full rounded-full" style={{ width: done || now ? "100%" : "0%", background: now ? BAR : done ? "#141416" : undefined, opacity: done ? 0.75 : 1 }} />
              </span>
              <span className={`mt-1.5 flex items-center gap-1 truncate text-[12.5px] ${now ? "font-bold" : done ? "font-medium text-heading/75" : "text-heading/60"}`} style={now ? { color: ACCENT_TEXT } : undefined}>
                {done && <CheckIcon size={12} weight="bold" aria-hidden />}
                {i + 1}. {s.label}
                <span className="sr-only">{done ? " (færdig)" : now ? " (nu)" : ""}</span>
              </span>
            </li>
          );
        })}
      </ol>

      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[minmax(0,1fr)_250px]">
        <section ref={card} tabIndex={-1} aria-label={`Trin ${at + 1} af ${steps.length}: ${step.label}`} className="relative min-h-0 overflow-y-auto rounded-[18px] border bg-pf-white p-5 outline-none lg:p-7" style={{ borderColor: LINE }}>
          <div className="mx-auto max-w-[720px]">
            {at === 0 && (
              <div className="mb-5">
                <Kicker>
                  Lektion {v.lesson.nr} · {v.lesson.minutes} min{v.lesson.optional ? " · Tilvalg" : ""}
                </Kicker>
                <h1 className="mt-1 text-[clamp(22px,3vh,28px)] leading-tight font-semibold tracking-[-0.02em]">{v.lesson.title}</h1>
                <p className="mt-1.5 text-[14.5px] text-heading/70">{v.lesson.goal}</p>
                {v.lesson.plan && <p className="mt-2 inline-flex rounded-full bg-[#f4f4f6] px-2.5 py-1 text-[12.5px] font-medium text-heading/70">Kræver: {v.lesson.plan}</p>}
              </div>
            )}
            {step.kind === "block" && (() => {
              const b = v.blocks[step.i]!;
              return b.kind === "se" ? <Se b={b} /> : <Proev b={b} s={ps(step.i)} set={(p) => setPs(step.i, p)} sandboxHref={v.sandboxHref} grade={(variant, answer) => gradeAnswer({ slug: v.course.slug, key: v.lesson.nr.replace(".", "-"), block: step.i, variant, answer })} />;
            })()}
            {step.kind === "quiz" && <Quiz v={v} state={quiz} setState={setQuiz} />}
            {step.kind === "done" && <Done v={v} proev={proev} />}
          </div>
        </section>
        <aside className="hidden min-h-0 flex-col lg:flex" aria-label="Sofia">
          <TutorBubble line={line} full figure={<SofiaFigur moment={moment} calm={calm} />} />
        </aside>
      </div>
      <div className="lg:hidden">
        <TutorBubble line={line} />
      </div>

      <div className="flex shrink-0 items-center gap-3 rounded-[16px] border bg-pf-white px-3 py-2.5" style={{ borderColor: LINE }}>
        {at > 0 && step.kind !== "done" ? (
          <button type="button" onClick={() => go(-1)} className="inline-flex h-11 items-center gap-2 rounded-full border border-[#141416]/20 px-5 text-[14px] font-semibold hover:bg-[#f7f7f8]">
            <ArrowLeftIcon size={15} weight="bold" aria-hidden />
            Tilbage
          </button>
        ) : (
          <Link href={v.course.href} className="inline-flex h-11 items-center gap-2 rounded-full border border-[#141416]/20 px-5 text-[14px] font-semibold hover:bg-[#f7f7f8]">
            <ArrowLeftIcon size={15} weight="bold" aria-hidden />
            {v.course.title}
          </Link>
        )}
        <div className="min-w-0 flex-1 text-center text-[13.5px]">
          <p id="ln-reason" role="status" key={nudge} className={`font-semibold ${blocked && nudge ? "text-[#A93A0C]" : "text-heading/70"} ${nudge && !calm ? "gm-hop" : ""}`}>
            {step.kind === "done" ? "Godt gået!" : blocked && nudge ? blocked : `Ca. ${left} min tilbage`}
          </p>
        </div>
        {step.kind === "done" ? (
          <Link href={v.next?.href ?? v.course.href} className="inline-flex h-11 items-center gap-2 rounded-full px-6 text-[14px] font-semibold text-pf-white hover:brightness-110" style={{ background: ORANGE_AA }}>
            {v.next ? "Næste lektion" : "Til kurset"}
            <ArrowRightIcon size={15} weight="bold" aria-hidden />
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => (blocked ? setNudge((n) => n + 1) : go(1))}
            aria-disabled={blocked ? true : undefined}
            aria-describedby={blocked ? "ln-reason" : undefined}
            className={`inline-flex h-11 items-center gap-2 rounded-full px-6 text-[14px] font-semibold text-pf-white ${blocked ? "opacity-50" : "hover:brightness-110"}`}
            style={{ background: ORANGE_AA }}
          >
            {steps[at + 1]?.kind === "done" ? "Afslut lektionen" : "Fortsæt"}
            <ArrowRightIcon size={15} weight="bold" aria-hidden />
          </button>
        )}
      </div>
    </div>
  );
}

// ── Lær (SE) ────────────────────────────────────────────────────────────────────────────────────────────────
function Se({ b }: { b: Extract<LektionView["blocks"][number], { kind: "se" }> }) {
  const [script, setScript] = useState(false);
  return (
    <div className="flex flex-col gap-5">
      {b.video && (
        <div className="overflow-hidden rounded-[14px] border border-[#e6e6e9]">
          <div className="flex aspect-[16/7] flex-col items-center justify-center gap-2 bg-[#201613] text-center text-white">
            <span className="grid size-12 place-items-center rounded-full bg-white/10"><PlayIcon size={20} weight="fill" /></span>
            <b className="px-6 text-[15px] font-semibold">{b.video.title}</b>
            <span className="text-[12.5px] text-white/60">{b.video.length ? `${b.video.length} · ` : ""}Videoen er ikke optaget endnu</span>
          </div>
          {b.video.script && (
            <div className="border-t border-[#e6e6e9] bg-[#fafafa] px-4 py-2.5">
              <button type="button" aria-expanded={script} onClick={() => setScript((x) => !x)} className="text-[13px] font-semibold text-heading/75 hover:text-heading">
                {script ? "Skjul manuskriptet" : "Læs manuskriptet"}
              </button>
              {script && <div className="mt-2 pb-1"><Rich text={b.video.script} /></div>}
            </div>
          )}
        </div>
      )}
      {b.text && <Rich text={b.text} />}
    </div>
  );
}

// ── Prøv (PRØV) ─────────────────────────────────────────────────────────────────────────────────────────────
function Proev({ b, s, set, sandboxHref, grade }: { b: ViewProev; s: ProevState; set: (p: Partial<ProevState>) => void; sandboxHref: string; grade: (variant: "own" | "example", answer: string) => ReturnType<typeof gradeAnswer> }) {
  const choose = b.options.length > 0 && b.answer !== null;
  const task = s.variant === "own" ? b.tasks.own : b.tasks.example;
  const criteria = b.criteria.filter((c) => !(c.onlyOwn && s.variant === "example"));
  const canSolution = s.attempts >= 2;
  const freeForm = b.type === "fri opgave" || b.type === "ret prompten";

  const check = () => {
    if (choose) {
      if (!s.pick) return;
      const right = s.pick === b.answer;
      set(right ? { checked: true, wrong: false, outcome: s.hints ? "hint" : "selv" } : { checked: true, wrong: true, attempts: s.attempts + 1, hints: Math.min(2, s.hints + 1) });
      return;
    }
    if (!s.checked) {
      // Sofia bedømmer svaret. Kan hun ikke svare, tjekker eleven selv mod kriterierne (som før).
      set({ grading: true, notice: "", grade: null });
      void grade(s.variant, s.text.trim()).then((r) => {
        if (r.ok) {
          set({ grading: false, grade: { feedback: r.feedback, criteria: r.criteria }, ...(r.passed ? { outcome: s.hints ? "hint" : "selv", wrong: false } : { wrong: true, attempts: s.attempts + 1, hints: Math.min(2, s.hints + 1) }) });
        } else if (r.error === "PII") {
          set({ grading: false, notice: "Fjern navne, CPR-numre og kontaktoplysninger på rigtige personer, og prøv igen." });
        } else {
          set({ grading: false, checked: true, notice: "Sofia kan ikke svare lige nu. Tjek selv dit svar mod kriterierne." });
        }
      });
      return;
    }
    if (passes(criteria, s.ticks)) set({ outcome: s.hints ? "hint" : "selv", wrong: false });
    else set({ wrong: true, attempts: s.attempts + 1, hints: Math.min(2, s.hints + 1) });
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Kicker>Prøv · {b.type}</Kicker>
        {b.tasks.example && (
          <div role="group" aria-label="Opgave" className="flex rounded-[8px] bg-[#141416]/[0.05] p-0.5">
            {(["own", "example"] as const).map((x) => (
              <button key={x} type="button" aria-pressed={s.variant === x} onClick={() => set({ variant: x, ticks: [] })} disabled={Boolean(s.outcome)} className={`h-6 rounded-[6px] px-2 text-[12px] font-semibold transition ${s.variant === x ? "bg-pf-white text-heading shadow-[0_1px_2px_rgba(20,20,22,.1)]" : "text-heading/60 hover:text-heading"}`}>
                {x === "own" ? "Din egen opgave" : b.tasks.exampleIsRole ? "Eksempel fra din rolle" : "Eksempel"}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="text-[16px] leading-relaxed font-medium">{task}</p>
      {b.material && !choose && (
        <div className="rounded-[12px] border border-[#e6e6e9] bg-[#fafafa] px-4 py-3 text-[14.5px] leading-relaxed text-heading/85">
          <span className="mb-1 block text-[12px] font-semibold text-heading/55">Materiale</span>
          <Rich text={b.material} />
        </div>
      )}

      {choose && (
        <fieldset className="flex flex-col gap-2" disabled={Boolean(s.outcome)}>
          <legend className="sr-only">Vælg den bedste</legend>
          {b.options.map((o) => {
            const on = s.pick === o.letter;
            const right = s.outcome && o.letter === b.answer;
            return (
              <label key={o.letter} className={`flex cursor-pointer items-start gap-3 rounded-[14px] border-[1.5px] px-4 py-3 transition has-focus-visible:ring-2 has-focus-visible:ring-[#FF7A2F]/30 ${right ? "border-[#2f9b67] bg-[#eef8f2]" : on ? "border-[#FF7A2F] bg-[#fff1e6]" : "border-[#e6e6e9] hover:border-[#141416]/25"}`}>
                <input type="radio" name="vaelg" className="sr-only" checked={on} onChange={() => set({ pick: o.letter, wrong: false })} />
                <span className={`grid size-7 shrink-0 place-items-center rounded-full text-[13px] font-bold ${on || right ? "text-white" : "bg-[#f4f4f6] text-heading/70"}`} style={right ? { background: "#2f9b67" } : on ? { background: BAR } : undefined}>{o.letter}</span>
                <span className="pt-0.5 text-[15px] leading-snug">{o.text}</span>
              </label>
            );
          })}
        </fieldset>
      )}

      <label className="flex flex-col gap-1.5">
        <span className="text-[13px] font-semibold text-heading/75">{choose ? "Din begrundelse (én sætning)" : "Dit svar"}</span>
        <textarea value={s.text} onChange={(e) => set({ text: e.target.value })} rows={choose ? 2 : 4} readOnly={Boolean(s.outcome)} placeholder={choose ? "Jeg vælger …, fordi …" : "Skriv her, eller prøv det i øvemiljøet og indsæt resultatet."} className="w-full resize-y rounded-[12px] border border-[#e6e6e9] bg-pf-white px-3.5 py-3 text-[15px] leading-relaxed outline-none focus:border-[#FF7A2F] focus:ring-2 focus:ring-[#FF7A2F]/20" />
      </label>
      {freeForm && !s.outcome && (
        <a href={`${sandboxHref}?tekst=${encodeURIComponent(s.text.trim() || task).slice(0, 900)}`} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-1.5 text-[13.5px] font-semibold text-heading/75 underline-offset-2 hover:text-heading hover:underline">
          Prøv det i øvemiljøet <ArrowUpRightIcon size={13} weight="bold" />
        </a>
      )}

      {s.notice && <p role="status" className="rounded-[12px] bg-[#fdf0ea] px-4 py-3 text-[14px] leading-relaxed text-[#A93A0C]">{s.notice}</p>}
      {!choose && s.grade && (
        <div role="status" className="rounded-[14px] border border-[#e6e6e9] p-4">
          <p className="flex items-start gap-2.5 text-[14.5px] leading-relaxed">
            <b className="shrink-0 text-[12.5px]" style={{ color: ACCENT_TEXT }}>Sofia</b>
            <span>{s.grade.feedback}</span>
          </p>
          <ul className="mt-3 flex flex-col gap-2 border-t border-[#f0f0f2] pt-3">
            {s.grade.criteria.map((g) => {
              const c = criteria.find((x) => x.id === g.id);
              return (
                <li key={g.id} className="flex items-start gap-3 text-[14px] leading-snug">
                  <span aria-hidden className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${g.met ? "text-white" : "border-2 border-[#d4d4d8]"}`} style={g.met ? { background: "#2f9b67" } : undefined}>{g.met && <CheckIcon size={12} weight="bold" />}</span>
                  <span>
                    <span className="font-semibold">{c?.text ?? g.id}</span>
                    <span className="sr-only">{g.met ? " (opfyldt)" : " (mangler)"}</span>
                    {g.note && <span className="block text-heading/65">{g.note}</span>}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {!choose && s.checked && (
        <fieldset className="rounded-[14px] border border-[#e6e6e9] p-4" disabled={Boolean(s.outcome)}>
          <legend className="px-1 text-[13px] font-semibold">Tjek dit svar: Hvad er med?</legend>
          <ul className="mt-1 flex flex-col gap-2">
            {criteria.map((c) => {
              const on = s.ticks.includes(c.id);
              return (
                <li key={c.id}>
                  <label className="flex cursor-pointer items-start gap-3 text-[14.5px] leading-snug">
                    <input type="checkbox" className="sr-only" checked={on} onChange={() => set({ ticks: on ? s.ticks.filter((x) => x !== c.id) : [...s.ticks, c.id], wrong: false })} />
                    <span aria-hidden className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-[6px] border-2 ${on ? "border-transparent text-white" : "border-[#d4d4d8]"}`} style={on ? { background: BAR } : undefined}>{on && <CheckIcon size={12} weight="bold" />}</span>
                    <span>
                      {c.text}
                      {c.must && <span className="ml-1.5 rounded-full bg-[#fff1e6] px-1.5 py-0.5 text-[11px] font-semibold text-[#A93A0C]">Skal være opfyldt</span>}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
      )}

      {!s.outcome && (
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={check} disabled={choose ? !s.pick : !s.text.trim() || s.grading} className="inline-flex h-10 items-center gap-2 rounded-full bg-[#141416] px-5 text-[14px] font-semibold text-white transition hover:bg-[#2a2a2e] disabled:opacity-40">
            {choose ? "Tjek mit svar" : s.checked ? "Det er med" : s.grading ? "Sofia læser dit svar …" : s.grade ? "Få ny feedback" : "Få feedback fra Sofia"}
          </button>
          {s.hints < 2 && (
            <button type="button" onClick={() => set({ hints: s.hints + 1 })} className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#141416]/20 px-4 text-[14px] font-semibold hover:bg-[#f7f7f8]">
              <LightbulbIcon size={15} /> Få et hint
            </button>
          )}
          {canSolution && (
            <button type="button" onClick={() => set({ outcome: "loesning", hints: 3, pick: b.answer ?? s.pick })} className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#141416]/20 px-4 text-[14px] font-semibold hover:bg-[#f7f7f8]">
              Vis et eksempel på en god løsning
            </button>
          )}
        </div>
      )}

      {s.hints > 0 && (
        <ol className="flex flex-col gap-2">
          {b.hints.slice(0, s.outcome === "loesning" ? 3 : Math.min(2, s.hints)).map((h, i) => h && (
            <li key={i} className="rounded-[12px] bg-[#fff7f0] px-4 py-3 text-[14.5px] leading-relaxed">
              <b className="mr-1.5 text-[12.5px]" style={{ color: ACCENT_TEXT }}>{i === 2 ? "Eksempel på en god løsning" : `Hint ${i + 1}`}</b>
              {h}
            </li>
          ))}
        </ol>
      )}
      {s.outcome && b.facit && (
        <div className="rounded-[12px] border border-[#cfe9da] bg-[#eef8f2] px-4 py-3 text-[14.5px] leading-relaxed">
          <b className="mr-1.5 text-[12.5px] text-[#2f7a4f]">Facit</b>
          {b.facit}
        </div>
      )}
    </div>
  );
}

// ── Quiz ────────────────────────────────────────────────────────────────────────────────────────────────────
function Quiz({ v, state, setState }: { v: LektionView; state: { pick: (number | null)[]; checked: boolean[] }; setState: (s: { pick: (number | null)[]; checked: boolean[] }) => void }) {
  return (
    <div className="flex flex-col gap-6">
      <Kicker>Quiz</Kicker>
      {v.quiz.map((q, qi) => {
        const pick = state.pick[qi] ?? null;
        const checked = state.checked[qi] ?? false;
        const right = checked && pick === q.correctIndex;
        return (
          <fieldset key={qi} className="flex flex-col gap-2">
            <legend className="mb-2 text-[16px] font-semibold leading-snug">
              {qi + 1}. {q.question}
            </legend>
            {q.options.map((o, oi) => {
              const on = pick === oi;
              const tone = checked && on ? (right ? "border-[#2f9b67] bg-[#eef8f2]" : "border-[#d9541e] bg-[#fdf0ea]") : on ? "border-[#FF7A2F] bg-[#fff1e6]" : "border-[#e6e6e9] hover:border-[#141416]/25";
              return (
                <label key={oi} className={`flex cursor-pointer items-center gap-3 rounded-[12px] border-[1.5px] px-4 py-2.5 text-[15px] transition has-focus-visible:ring-2 has-focus-visible:ring-[#FF7A2F]/30 ${tone} ${right ? "pointer-events-none" : ""}`}>
                  <input type="radio" name={`q${qi}`} className="sr-only" checked={on} onChange={() => setState({ pick: state.pick.map((p, i) => (i === qi ? oi : p)), checked: state.checked.map((c, i) => (i === qi ? false : c)) })} />
                  <span aria-hidden className={`grid size-5 shrink-0 place-items-center rounded-full border-2 ${on ? "border-[#FF7A2F]" : "border-[#d4d4d8]"}`}>{on && <span className="size-2.5 rounded-full bg-[#FF7A2F]" />}</span>
                  {o}
                  {checked && on && (right ? <CheckIcon size={16} weight="bold" className="ml-auto text-[#2f9b67]" /> : <XIcon size={16} weight="bold" className="ml-auto text-[#d9541e]" />)}
                </label>
              );
            })}
            {checked && !right && <p className="rounded-[10px] bg-[#fdf0ea] px-3.5 py-2.5 text-[14px] leading-relaxed">{q.explanation} Prøv igen.</p>}
            {!checked && (
              <button type="button" disabled={pick === null} onClick={() => setState({ ...state, checked: state.checked.map((c, i) => (i === qi ? true : c)) })} className="mt-1 inline-flex h-9 w-fit items-center rounded-full bg-[#141416] px-4 text-[13.5px] font-semibold text-white hover:bg-[#2a2a2e] disabled:opacity-40">
                Tjek svaret
              </button>
            )}
          </fieldset>
        );
      })}
    </div>
  );
}

// ── Gennemført ──────────────────────────────────────────────────────────────────────────────────────────────
function Done({ v, proev }: { v: LektionView; proev: Record<number, ProevState> }) {
  const outcomes = Object.values(proev).map((p) => p.outcome);
  const how = outcomes.includes("loesning") ? "med et eksempel på løsningen" : outcomes.includes("hint") ? "med hjælp fra et hint" : "helt selv";
  return (
    <div className="flex flex-col items-start gap-4 py-4">
      <span className="grid size-14 place-items-center rounded-full text-white" style={{ background: BAR }}>
        <CheckIcon size={26} weight="bold" />
      </span>
      <h2 className="text-[26px] leading-tight font-semibold tracking-[-0.02em]">Lektion {v.lesson.nr} er gennemført</h2>
      <p className="text-[15.5px] leading-relaxed text-heading/80">{v.outro}</p>
      <p className="text-[14px] text-heading/60">Du klarede øvelserne {how}.</p>
      {v.next && (
        <div className="mt-2 w-full rounded-[14px] border border-[#e6e6e9] px-4 py-3">
          <span className="block text-[12px] font-semibold text-heading/55">Næste lektion · {v.next.minutes} min</span>
          <b className="text-[16px]">{v.next.title}</b>
        </div>
      )}
    </div>
  );
}
