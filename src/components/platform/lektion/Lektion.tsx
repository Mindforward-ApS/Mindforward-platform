"use client";

// Lektion in Kurser (Marco 2026-12-01): the approved Kurser lesson design (breadcrumb, title + module progress, video,
// the module's lessons on the right, tabs, Forrige / Næste) with the Sofia flow from the spec inside it:
// SE (video + Lektionsinfo with Sofia's intro) -> "Prøv selv" -> PRØV (the exercise slides in where the lesson list
// was: a free task in chat, or a light "pick one and say why") -> FEEDBACK (Sofia: Løst / Næsten / Prøv igen, Videre
// always active) -> VIDERE (Sofia's wrap-up, next lesson). Lessons alternate free task and light exercise.
// Free tasks use real AI (Marco 2026-12-03, test phase): the practice model's reply, Sofia's assessment and hints come
// from the server actions; if a call fails, the example answers in ./interaktiv/flow take over so the lesson never stops.
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, CaretRightIcon, CheckIcon, PaperPlaneTiltIcon, PlayIcon } from "@phosphor-icons/react";
import type { AnswerLessonResult } from "@/app/(learner)/forloeb/actions";
import { sofiaAssess, sofiaHint, sofiaReply } from "@/app/(learner)/forloeb/sofia-actions";
import { CRITERIA, assessPrompt, assistantReply } from "./interaktiv/flow";
import { MAX_MESSAGES, looksLikeCpr, type Assessment, type Outcome } from "./interaktiv/indhold";
import { store, useStore } from "./interaktiv/store";
import { BAR, BROWN, BTN, CARD, GHOST, ORANGE, OUTCOME, Sofia, SofiaCard, Steps, type Phase } from "./interaktiv/ui";

export type Exercise =
  | { kind: "fri"; task: string; caseTask: string; sandboxHref?: string }
  | { kind: "vaelg"; question: string; options: string[]; solution?: string };

export interface LektionData {
  crumbs: { course: { label: string; href: string }; module: string; lesson: string };
  title: string;
  lead: string;
  cover: string;
  know: string[];
  tool: { name: string; url: string };
  module: { title: string; done: number; total: number; quizHref: string };
  lessons: { href: string; nr: number; title: string; minutes: number; completed: boolean; current: boolean; ready: boolean }[];
  prev?: string;
  next: string;
  lessonSlug: string;
  learner: string;
  minutes: number;
  exercise: Exercise;
}

const TABS = ["Lektionsinfo", "Noter", "Ressourcer"] as const;
type Msg = { from: "sofia" | "me" | "ai"; text: string; kind?: "task" | "hint" | "warn" | "cap"; assessment?: Assessment };

function Mark({ done, current }: { done: boolean; current: boolean }) {
  if (done) return <span className="grid size-6 shrink-0 place-items-center rounded-full text-pf-white" style={{ background: ORANGE }}><CheckIcon size={12} weight="bold" /></span>;
  if (current) return <span className="grid size-6 shrink-0 place-items-center rounded-full text-pf-white" style={{ background: ORANGE }}><PlayIcon size={10} weight="fill" /></span>;
  return <span className="size-6 shrink-0 rounded-full border-[1.5px] border-[#141416]/20" />;
}

function Notes({ slug }: { slug: string }) {
  const key = `noter:${slug}`;
  const [text, setText] = useState("");
  // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after hydration
  useEffect(() => { try { setText(localStorage.getItem(key) ?? ""); } catch { /* private mode */ } }, [key]);
  return <textarea value={text} onChange={(e) => { setText(e.target.value); try { localStorage.setItem(key, e.target.value); } catch { /* private mode */ } }} placeholder="Skriv dine egne noter til lektionen. De gemmes kun på denne computer." className="h-full min-h-[120px] w-full resize-none rounded-[10px] border border-[var(--pf-ebe4e0)] bg-[#f7f7f8] p-4 text-[14px] leading-relaxed outline-none placeholder:text-heading/45 focus:border-[#141416]/35" />;
}

function Feedback({ a, onNext, onRetry, criteria }: { a: Assessment; onNext: () => void; onRetry?: () => void; criteria: boolean }) {
  const [disagree, setDisagree] = useState(false);
  const o = OUTCOME[a.outcome];
  return (
    <div className="flex gap-3 rounded-[10px] p-4 text-pf-white" style={{ background: BROWN }}>
      <Sofia size={38} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2"><p className="text-[12.5px] font-semibold text-[#FFC542]">Sofia · Bedømmelse</p><span className={`rounded-full px-2.5 py-0.5 text-[12px] font-bold ${o.tone}`}>{o.label}</span></div>
        {criteria && <ul className="mt-2 flex flex-wrap gap-1.5">{CRITERIA.map((c) => <li key={c.id} className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[12px] ${a.met[c.id] ? "bg-pf-white/15" : "border border-pf-white/25 text-pf-white/60"}`}>{a.met[c.id] && <CheckIcon size={11} weight="bold" className="text-[#FFC542]" />}{c.label}</li>)}</ul>}
        <p className="mt-2 text-[14px] leading-relaxed text-pf-white/90">{a.good}{a.improve ? ` ${a.improve}` : ""} {a.suggestion}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {a.outcome !== "loest" && onRetry && <button type="button" onClick={onRetry} className="inline-flex h-9 items-center rounded-[8px] border border-pf-white/30 px-4 text-[13px] font-semibold hover:bg-pf-white/10">Prøv igen</button>}
          <button type="button" onClick={onNext} className="inline-flex h-9 items-center gap-1.5 rounded-[8px] px-4 text-[13px] font-semibold" style={{ background: ORANGE }}>Videre<ArrowRightIcon size={13} weight="bold" /></button>
          <button type="button" onClick={() => setDisagree(true)} disabled={disagree} className="ml-auto text-[12px] text-pf-white/55 hover:underline disabled:no-underline">{disagree ? "Tak, vi kigger på det" : "Det er jeg uenig i"}</button>
        </div>
      </div>
    </div>
  );
}

export function Lektion({ d, check }: { d: LektionData; check?: (chosenIndex: number) => Promise<AnswerLessonResult> }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Lektionsinfo");
  const [phase, setPhase] = useState<Phase>("se");
  const [result, setResult] = useState<Assessment | null>(null);
  const status = useStore(() => store.status(), {});
  const ctx = useStore(() => store.kontekst(), null);
  const lessons = d.lessons.map((l) => ({ ...l, completed: l.completed || Boolean(status[l.href]?.gennemfoert) }));
  const done = lessons.filter((l) => l.completed).length;
  const pct = d.module.total ? Math.round((done / d.module.total) * 100) : 0;
  const round = "grid size-10 place-items-center rounded-full border border-[#141416]/15 bg-pf-white text-heading transition hover:border-[#141416]/35";
  const nextHref = d.next;
  const here = d.lessons.find((l) => l.current)?.href ?? d.lessonSlug;

  // ——— PRØV, fri opgave: chat with Sofia's task ———
  const ex = d.exercise;
  const ownTask = ex.kind === "fri" && ctx?.opgaver[0] ? `Du skrev, at du bruger meget tid på "${ctx.opgaver[0].toLowerCase()}". ${ex.task}` : ex.kind === "fri" ? ex.task : "";
  const [variant, setVariant] = useState<"own" | "case">("own");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [hints, setHints] = useState(0);
  const lastGraded = useRef<{ p: string; a: Assessment } | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const sent = msgs.filter((m) => m.from === "me").length;
  const lastPrompt = [...msgs].reverse().find((m) => m.from === "me")?.text;
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" }); }, [msgs.length, result]);
  const HINTS = ex.kind === "fri"
    ? ["Hvem er det til, og hvad vil du opnå med det?", "En god prompt fortæller, hvem det er til, hvad du vil opnå, og hvilket format du vil have.", "Eksempel: \"Skriv [det, du skal bruge] til [modtager]. Målet er [næste skridt]. Hold det kort, højst 100 ord, i en venlig tone.\""]
    : ["Læs spørgsmålet igen, og tænk på det, du lige har lært.", "Svaret står i et af punkterne under \"Det lærer du i denne lektion\".", ex.solution ? `Det rigtige svar er: ${ex.solution}` : "Kig på det første punkt under \"Det lærer du\"."];

  const startTry = () => {
    setPhase("proev");
    if (ex.kind === "fri" && msgs.length === 0) setMsgs([{ from: "sofia", kind: "task", text: ownTask }]);
  };
  const switchVariant = (v: "own" | "case") => { if (v === variant || ex.kind !== "fri") return; setVariant(v); setMsgs((m) => [...m, { from: "sofia", kind: "task", text: v === "own" ? ownTask : ex.caseTask }]); };
  const [busy, setBusy] = useState<"" | "reply" | "assess" | "hint">("");
  const currentTask = variant === "own" ? ownTask : ex.kind === "fri" ? ex.caseTask : "";
  const lessonCtx = { lesson: d.title, task: currentTask, know: d.know, learnerContext: ctx ? `Bruger mest tid på: ${ctx.opgaver.join(", ")}. Skriver til: ${ctx.modtagere || "ikke oplyst"}.` : "" };
  const piiWarn = "Det ligner personoplysninger. Erstat navne, CPR-numre og den slags med noget opdigtet, og prøv igen.";
  const send = async () => {
    const text = draft.trim();
    if (!text || busy) return;
    if (looksLikeCpr(text)) { setMsgs((m) => [...m, { from: "sofia", kind: "warn", text: "Det ligner et CPR-nummer. Skriv det ikke her. Erstat det med noget opdigtet, så sender vi." }]); return; }
    if (sent >= MAX_MESSAGES) return;
    const history = [...msgs.filter((m) => m.from === "me" || m.from === "ai").map((m) => ({ from: m.from as "me" | "ai", text: m.text })), { from: "me" as const, text }];
    setMsgs((m) => [...m, { from: "me", text }]); setDraft(""); setResult(null); setBusy("reply");
    const r = await sofiaReply(lessonCtx, history.slice(-12));
    setBusy("");
    if (!r.ok && r.error === "PII") { setMsgs((m) => [...m, { from: "sofia", kind: "warn", text: piiWarn }]); return; }
    const next: Msg[] = [{ from: "ai", text: r.ok ? r.text : assistantReply(text) }];
    if (sent + 1 >= MAX_MESSAGES) next.push({ from: "sofia", kind: "cap", text: "Vi er nået til 15 beskeder i denne øvelse. Få min bedømmelse af det, du har nu, eller se mit eksempel via Spørg Sofia." });
    setMsgs((m) => [...m, ...next]);
  };
  const hint = async () => {
    if (hints >= 3 || busy) return;
    const step = hints + 1;
    setHints(step);
    if (ex.kind !== "fri") return;
    setBusy("hint");
    const r = await sofiaHint(lessonCtx, step, lastPrompt ?? "");
    setBusy("");
    setMsgs((m) => [...m, { from: "sofia", kind: "hint", text: r.ok ? r.text : HINTS[step - 1] }]);
  };
  const gradeFri = async () => {
    if (!lastPrompt || busy) return;
    if (lastGraded.current?.p === lastPrompt) { setResult(lastGraded.current.a); return; }
    setBusy("assess");
    const r = await sofiaAssess(lessonCtx, lastPrompt);
    setBusy("");
    const a: Assessment = r.ok ? r.assessment : assessPrompt(lastPrompt);
    lastGraded.current = { p: lastPrompt, a }; setResult(a);
  };

  // ——— PRØV, let øvelse: vælg + hvorfor ———
  const [pick, setPick] = useState<number | null>(null);
  const [why, setWhy] = useState("");
  const [pending, setPending] = useState(false);
  const gradeVaelg = async () => {
    if (pick === null || !check) return;
    setPending(true);
    const r = await check(pick);
    setPending(false);
    const ok = r.ok && r.correct, words = why.trim().split(/\s+/).filter(Boolean).length;
    const outcome: Outcome = !ok ? "proev_igen" : words >= 4 ? "loest" : "naesten";
    setResult({
      outcome, met: {},
      good: ok ? "Rigtigt valgt." : "Godt forsøg.",
      improve: outcome === "naesten" ? "Prøv at sige lidt mere præcist, hvorfor det er det rigtige svar." : outcome === "proev_igen" ? "Det er ikke det svar, lektionen peger på." : "",
      suggestion: outcome === "loest" ? "Din begrundelse viser, at du har fanget pointen." : "Kig på punkterne under \"Det lærer du i denne lektion\", og prøv igen.",
    });
  };

  const finish = () => {
    setPhase("videre");
    store.marker(here, { gennemfoert: true, loest: result?.outcome === "loest" });
    const out = [...msgs].reverse().find((m) => m.from === "ai")?.text;
    if (ex.kind === "fri" && out) store.gemArtefakt({ lektion: here, titel: d.title.replace(/^Lektion \d+: /, ""), tekst: out });
  };

  const right = (() => {
    if (phase === "se") return (
      <aside className={`${CARD} flex min-h-0 flex-col p-4 [grid-area:side]`}>
        <h2 className="truncate text-[16px] font-bold">{d.module.title}</h2>
        <p className="mt-0.5 text-[12.5px] text-heading/60">{done} af {d.module.total} lektioner gennemført</p>
        <ol className="-mx-2 mt-2 min-h-0 flex-1 overflow-y-auto border-t border-[#f0f0f2] pt-1 [scrollbar-width:none]">
          {lessons.map((l) => {
            const row = `flex items-center gap-3 rounded-[10px] px-2 py-2 text-[13.5px] ${l.current ? "bg-[#f4f4f6] font-semibold text-heading" : ""}`;
            const inner = <><Mark done={l.completed} current={l.current} /><span className="min-w-0 flex-1 truncate">{l.nr}. {l.title}</span><span className={`shrink-0 tabular-nums ${l.current ? "" : "text-heading/55"}`}>{l.ready ? `${l.minutes} min` : "Snart"}</span></>;
            return <li key={l.href}>{l.ready && !l.current ? <Link href={l.href} className={`${row} hover:bg-[#f7f7f8]`}>{inner}</Link> : <div aria-current={l.current ? "step" : undefined} className={`${row} ${l.ready ? "" : "text-heading/45"}`}>{inner}</div>}</li>;
          })}
          <li><Link href={d.module.quizHref} className="flex items-center gap-3 rounded-[10px] px-2 py-2 text-[13.5px] hover:bg-[#f7f7f8]"><Mark done={false} current={false} /><span className="min-w-0 flex-1 truncate">{lessons.length + 1}. Modulquiz</span><span className="text-heading/55">–</span></Link></li>
        </ol>
      </aside>
    );
    if (phase === "videre") return (
      <aside className={`${CARD} flex min-h-0 flex-col gap-3 p-4 [grid-area:side]`}>
        <SofiaCard title="Godt gået">Du er færdig med &ldquo;{d.title.replace(/^Lektion \d+: /, "")}&rdquo;. {nextHref === d.module.quizHref ? "Nu mangler kun modulquizzen, så har du klaret modulet." : "I næste lektion bygger vi videre på det, du lige har øvet."}</SofiaCard>
        {result && <p className="px-1 text-[13.5px] text-heading/65">Din øvelse: <b className="text-heading">{OUTCOME[result.outcome].label}</b> · Lektionen er gennemført</p>}
        <div className="mt-auto flex flex-col gap-2">
          <Link href={nextHref} className={BTN} style={{ background: ORANGE }}>{nextHref === d.module.quizHref ? "Til modulquizzen" : "Næste lektion"}<ArrowRightIcon size={15} weight="bold" /></Link>
          <button type="button" onClick={() => setPhase("proev")} className={GHOST}>Se øvelsen igen</button>
        </div>
      </aside>
    );
    // PRØV + FEEDBACK
    return (
      <section className={`${CARD} flex min-h-0 flex-col overflow-hidden [grid-area:side]`} aria-label="Øvelse">
        <header className="flex shrink-0 flex-wrap items-center gap-2 border-b border-[#f0f0f2] px-4 py-3">
          <div className="min-w-0 flex-1 leading-tight"><b className="block text-[15px] font-semibold">Øvelse · {ex.kind === "fri" ? "Fri opgave" : "Vælg og begrund"}</b>{ex.kind === "fri" && <span className="text-[12px] text-heading/55">{sent} af {MAX_MESSAGES} beskeder</span>}</div>
          {ex.kind === "fri" && (
            <div className="inline-flex rounded-[10px] border border-[var(--pf-ebe4e0)] p-[3px] text-[12.5px] font-medium">
              {([["own", "Min egen opgave"], ["case", "Eksempel-case"]] as const).map(([k, t]) => <button key={k} type="button" onClick={() => switchVariant(k)} aria-pressed={variant === k} className={`h-8 rounded-[9px] px-3 ${variant === k ? "text-pf-white" : "hover:bg-[#f4f4f5]"}`} style={variant === k ? { background: ORANGE } : undefined}>{t}</button>)}
            </div>
          )}
        </header>
        <div ref={box} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4 [scrollbar-width:none]" aria-live="polite">
          {ex.kind === "fri" ? msgs.map((m, i) => {
            if (m.from === "me") return <div key={i} className="flex justify-end"><p className="max-w-[85%] whitespace-pre-line rounded-[10px] rounded-br-[6px] bg-[#f4f4f6] px-4 py-2.5 text-[14px] leading-relaxed">{m.text}</p></div>;
            if (m.from === "ai") return <div key={i} className="max-w-[92%] rounded-[10px] border border-[var(--pf-ebe4e0)] bg-[#f7f7f8] px-4 py-3"><p className="text-[12px] font-semibold text-heading/55">Øvemodel</p><p className="mt-1 whitespace-pre-line text-[14px] leading-relaxed">{m.text}</p></div>;
            return <SofiaCard key={i} title={m.kind === "task" ? "Din opgave" : m.kind === "hint" ? "Hjælp" : m.kind === "warn" ? "Pas på dine data" : undefined}>{m.text}</SofiaCard>;
          }) : (
            <>
              <SofiaCard title="Din opgave">{ex.question} Vælg ét svar, og skriv én sætning om hvorfor.</SofiaCard>
              <ul className="flex flex-col gap-2">
                {ex.options.map((o, i) => (
                  <li key={o}><button type="button" onClick={() => { setPick(i); setResult(null); }} aria-pressed={pick === i} className={`flex w-full items-start gap-3 rounded-[10px] border px-4 py-3 text-left text-[14px] transition ${pick === i ? "border-[#141416]/35 bg-[#f4f4f6]" : "border-[var(--pf-ebe4e0)] hover:bg-[#f7f7f8]"}`}><b className={`grid size-7 shrink-0 place-items-center rounded-full text-[13px] ${pick === i ? "text-pf-white" : "border border-[#141416]/20"}`} style={pick === i ? { background: ORANGE } : undefined}>{"ABCD"[i]}</b><span className="pt-0.5">{o}</span></button></li>
                ))}
              </ul>
              <label className="block"><span className="text-[13px] font-semibold">Hvorfor? (én sætning)</span><input value={why} onChange={(e) => { setWhy(e.target.value); setResult(null); }} placeholder="Skriv kort, hvorfor du valgte det" className="mt-1.5 h-11 w-full rounded-[10px] border border-[var(--pf-ebe4e0)] bg-[#f7f7f8] px-4 text-[14px] outline-none focus:border-[#141416]/35" /></label>
              {HINTS.slice(0, hints).map((h, i) => <SofiaCard key={h} title={`Hjælp ${i + 1} af 3`}>{h}</SofiaCard>)}
            </>
          )}
          {busy === "reply" && <div className="max-w-[92%] rounded-[10px] border border-[var(--pf-ebe4e0)] bg-[#f7f7f8] px-4 py-3"><p className="text-[12px] font-semibold text-heading/55">Øvemodel</p><p className="mt-1 animate-pulse text-[14px] text-heading/60">Skriver …</p></div>}
          {(busy === "hint" || busy === "assess") && <SofiaCard title={busy === "hint" ? "Hjælp" : "Bedømmelse"}><span className="animate-pulse">Sofia tænker …</span></SofiaCard>}
          {result && <Feedback a={result} criteria={ex.kind === "fri"} onNext={finish} onRetry={() => { setResult(null); document.getElementById("lk-draft")?.focus(); }} />}
        </div>
        <div className="shrink-0 border-t border-[#f0f0f2] p-3">
          {ex.kind === "fri" && (
            <>
              <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex items-end gap-2 rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white p-1.5 pl-3 focus-within:border-[#141416]/35">
                <label htmlFor="lk-draft" className="sr-only">Skriv din prompt</label>
                <textarea id="lk-draft" rows={2} value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} disabled={sent >= MAX_MESSAGES} placeholder="Skriv din prompt …" className="max-h-28 min-h-11 flex-1 resize-none bg-transparent py-2 text-[14px] outline-none placeholder:text-heading/45" />
                <button type="submit" aria-label="Send" disabled={!draft.trim() || sent >= MAX_MESSAGES || busy !== ""} className="grid size-10 shrink-0 place-items-center rounded-full text-pf-white disabled:opacity-45" style={{ background: ORANGE }}><PaperPlaneTiltIcon size={17} weight="fill" /></button>
              </form>
              <p className="mt-1.5 px-1 text-[11.5px] text-heading/50">Skriv ikke personoplysninger, kundenavne eller fortrolige tal her.</p>
            </>
          )}
          <div className="mt-2 flex items-center gap-2">
            <button type="button" onClick={hint} disabled={hints >= 3 || busy !== ""} className={GHOST}>Spørg Sofia{hints > 0 && <span className="text-heading/50">({hints}/3)</span>}</button>
            <button type="button" onClick={ex.kind === "fri" ? gradeFri : gradeVaelg} disabled={ex.kind === "fri" ? !lastPrompt || busy !== "" : pick === null || !why.trim() || pending} className={`${BTN} ml-auto`} style={{ background: ORANGE }}>Få Sofias bedømmelse</button>
          </div>
        </div>
      </section>
    );
  })();

  return (
    <div className="flex flex-col gap-3.5 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)]">
      {/* Breadcrumb + the lesson's steps */}
      <nav aria-label="Brødkrummer" className="flex shrink-0 items-center gap-3">
        <Link href={d.crumbs.course.href} aria-label="Tilbage til forløbet" className={round}><ArrowLeftIcon size={16} weight="bold" /></Link>
        <ol className="flex min-w-0 flex-1 items-center gap-2 text-[14px] font-medium">
          <li><Link href="/forloeb" className="hover:underline">Forløb</Link></li>
          <li aria-hidden><CaretRightIcon size={12} weight="bold" className="text-heading/50" /></li>
          <li className="truncate"><Link href={d.crumbs.course.href} className="hover:underline">{d.crumbs.course.label}</Link></li>
          <li aria-hidden><CaretRightIcon size={12} weight="bold" className="text-heading/50" /></li>
          <li className="truncate">{d.crumbs.module}</li>
          <li aria-hidden><CaretRightIcon size={12} weight="bold" className="text-heading/50" /></li>
          <li aria-current="page" className="truncate font-semibold">{d.crumbs.lesson}</li>
        </ol>
        <Steps phase={phase} assessed={result !== null} />
      </nav>

      {/* Title + module progress */}
      <header className="flex shrink-0 items-end justify-between gap-8">
        <div className="min-w-0">
          <h1 className="text-[30px] font-extrabold leading-tight tracking-[-0.025em]">{d.title}</h1>
          <p className="mt-1 text-[14.5px] text-heading/70">{d.lead}</p>
        </div>
        <div className="w-[300px] shrink-0">
          <p className="text-[13.5px] font-semibold">Modul fremgang</p>
          <div className="mt-2 flex items-center gap-3"><span className="h-2 flex-1 overflow-hidden rounded-full bg-[#ececef]"><span className="block h-full rounded-full" style={{ width: `${pct}%`, background: BAR }} /></span><b className="text-[14px] tabular-nums">{pct}%</b></div>
        </div>
      </header>

      {/* Video + side (lesson list in SE, the exercise in PRØV, Sofia's wrap-up in VIDERE) and tabs */}
      <div className={`grid min-h-0 flex-1 gap-x-4 gap-y-3.5 ${phase === "se" ? "grid-cols-[minmax(0,1fr)_340px] grid-rows-[330px_minmax(0,1fr)] [grid-template-areas:'video_side'_'tabs_tabs']" : "grid-cols-[minmax(0,1fr)_minmax(0,1fr)] grid-rows-[230px_minmax(0,1fr)] [grid-template-areas:'video_side'_'tabs_side']"}`}>
        <div className="relative overflow-hidden rounded-[10px] bg-[#201613] [grid-area:video]">
          <Image src={d.cover} alt="" fill sizes="800px" className="object-cover opacity-80" priority />
          <span className="absolute inset-0 bg-gradient-to-t from-[#1a0f0c]/70 via-transparent to-transparent" />
          <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#201613]/55 text-pf-white backdrop-blur"><PlayIcon size={26} weight="fill" /></span>
          <span className="absolute bottom-4 left-5 rounded-full bg-[#201613]/60 px-3 py-1 text-[12.5px] font-semibold text-pf-white backdrop-blur">Video kommer snart</span>
        </div>
        {right}
        <div className="flex min-h-0 flex-col [grid-area:tabs]">
          <div role="tablist" aria-label="Lektion" className="flex shrink-0 gap-1 border-b border-[var(--pf-ebe4e0)]">
            {TABS.map((t) => <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`-mb-px h-10 rounded-t-[10px] border-b-2 px-4 text-[14px] font-semibold transition ${tab === t ? "border-[#141416] bg-[#f4f4f6] text-heading" : "border-transparent text-heading/70 hover:text-heading"}`}>{t}</button>)}
          </div>
          <div role="tabpanel" className="min-h-0 flex-1 overflow-y-auto pt-4 [scrollbar-width:none]">
            {tab === "Lektionsinfo" && (
              <div className="flex flex-col gap-4">
                {phase === "se" && <SofiaCard title="Introduktion">Hej {d.learner}. I denne lektion lærer du {d.title.replace(/^Lektion \d+: /, "").toLowerCase()}. Bagefter prøver du det selv, og jeg giver dig feedback. Det tager cirka {d.minutes} minutter.</SofiaCard>}
                <div>
                  <div className="flex items-baseline justify-between gap-3"><h3 className="text-[17px] font-bold">Det lærer du i denne lektion</h3><span className="text-[12px] text-heading/50">Opdateret 1. december 2026</span></div>
                  <ul className="mt-2 flex flex-col gap-1.5">{d.know.map((k) => <li key={k} className="flex gap-2.5 text-[14px] leading-snug"><CheckIcon size={15} weight="bold" className="mt-0.5 shrink-0 text-heading" />{k}</li>)}</ul>
                </div>
              </div>
            )}
            {tab === "Noter" && <Notes slug={d.lessonSlug} />}
            {tab === "Ressourcer" && (
              <ul className={`${CARD} divide-y divide-[#f0f0f2]`}>
                <li><a href={d.tool.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between px-5 py-3.5 text-[14px] font-semibold hover:bg-[#f7f7f8]">{d.tool.name}<span className="text-[12.5px] font-normal text-heading/55">Åbner i en ny fane</span></a></li>
                <li><Link href="/lektion/projekt" className="flex items-center justify-between px-5 py-3.5 text-[14px] font-semibold hover:bg-[#f7f7f8]">Mit projekt og min kontekst<span className="text-[12.5px] font-normal text-heading/55">Det du har lavet, og det Sofia ved om dig</span></Link></li>
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Prev / next: "Prøv selv" after SE, "Videre" after the first assessment, "Næste lektion" at the end */}
      <div className="flex shrink-0 items-center justify-between pb-1">
        {d.prev ? <Link href={d.prev} className="inline-flex h-11 items-center gap-2 rounded-[8px] border border-[#141416]/20 bg-pf-white px-5 text-[14px] font-semibold hover:bg-[#f7f7f8]"><ArrowLeftIcon size={15} weight="bold" />Forrige lektion</Link> : <span />}
        {phase === "se" && <button type="button" data-tour="proev-selv" onClick={startTry} className={BTN} style={{ background: ORANGE }}>Prøv selv<ArrowRightIcon size={15} weight="bold" /></button>}
        {phase === "proev" && <button type="button" onClick={finish} disabled={!result} className={BTN} style={{ background: ORANGE }}>Videre<ArrowRightIcon size={15} weight="bold" /></button>}
        {phase === "videre" && <Link href={nextHref} className={BTN} style={{ background: ORANGE }}>{nextHref === d.module.quizHref ? "Til modulquizzen" : "Næste lektion"}<ArrowRightIcon size={15} weight="bold" /></Link>}
      </div>
    </div>
  );
}
