"use client";

// Interactive lesson (Marco's spec 2026-12-01, step 1 = design of screen 2 SE+video, 3 PRØV fri opgave, 6 FEEDBACK).
// One page, no page change between blocks: SE -> PRØV (the chat slides in beside the lesson) -> FEEDBACK -> VIDERE.
// Sofia is the tutor (brown cards with her face); the assistant ("Øvemodel") answers like the practice chat. No AI
// yet: answers and assessments are examples from indhold.ts. Same look as the rest of the platform: cream page, white
// cards, brown cards, orange gradient buttons, few icons. On mobile the chat opens full screen with a way back.
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, CaretRightIcon, CheckIcon, PauseIcon, PlayIcon, ClosedCaptioningIcon, PaperPlaneTiltIcon } from "@phosphor-icons/react";
import { LEKTION as L, MAX_MESSAGES, assess, assistantAnswer, looksLikeCpr, type Assessment, type Outcome } from "./indhold";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const BROWN = "radial-gradient(120% 45% at 30% 0%, oklch(0.42 0.08 32 / 0.45), transparent 70%), linear-gradient(180deg, #2e1f1c 0%, #201613 45%, #1a0f0c 100%)";
const CARD = "rounded-[18px] border border-[var(--pf-ebe4e0)] bg-pf-white";
const BTN = "inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-[14px] font-semibold text-pf-white transition hover:brightness-105 disabled:opacity-45";
const GHOST = "inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#201613]/20 bg-pf-white px-5 text-[14px] font-semibold transition hover:bg-[#faf7f5] disabled:opacity-45";

type Phase = "se" | "proev" | "videre";
type Msg = { from: "sofia" | "me" | "ai"; text: string; kind?: "task" | "hint" | "warn" | "feedback" | "cap"; assessment?: Assessment; hint?: number };
const OUTCOME: Record<Outcome, { label: string; tone: string }> = {
  loest: { label: "Løst", tone: "bg-[#fff1c2] text-[#7a5600]" },
  naesten: { label: "Næsten", tone: "bg-[#ffe9da] text-[#b4461f]" },
  proev_igen: { label: "Prøv igen", tone: "bg-[#f3eeeb] text-[#201613]/75" },
};
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

function Sofia({ size = 40 }: { size?: number }) {
  return <Image src="/img/sofia-avatar.webp" alt="Sofia" width={size} height={size} className="shrink-0 rounded-full ring-2 ring-[#FF7A2F]/60" style={{ width: size, height: size }} />;
}

/** Sofia speaks in brown cards, never as a chat bubble, so it is always clear who is talking. */
function SofiaCard({ children, title }: { children: React.ReactNode; title?: string }) {
  return (
    <div className="flex gap-3 rounded-[16px] p-4 text-pf-white" style={{ background: BROWN }}>
      <Sofia size={38} />
      <div className="min-w-0 flex-1">
        <p className="text-[12.5px] font-semibold text-[#FFC542]">Sofia{title ? ` · ${title}` : ""}</p>
        <div className="mt-1 text-[14px] leading-relaxed text-pf-white/90">{children}</div>
      </div>
    </div>
  );
}

/** Video with Danish subtitles, speed, resume and length shown before start. Example video until real ones exist. */
function Video({ compact }: { compact?: boolean }) {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [cc, setCc] = useState(true);
  const [speed, setSpeed] = useState(1);
  // Resume where you left off (per lesson, this browser).
  // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after hydration
  useEffect(() => { try { const v = Number(localStorage.getItem("video:kontekst")); if (v > 0) setT(v); } catch { /* private mode */ } }, []);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT((x) => { const n = Math.min(L.video.seconds, x + 0.25 * speed); try { localStorage.setItem("video:kontekst", String(n)); } catch { /* private mode */ } if (n >= L.video.seconds) setPlaying(false); return n; }), 250);
    return () => clearInterval(id);
  }, [playing, speed]);
  const cue = [...L.captions].reverse().find((c) => c.at <= t);
  return (
    <div className={`relative overflow-hidden rounded-[18px] bg-[#201613] ${compact ? "h-[170px]" : "h-[360px]"}`}>
      <Image src={L.video.poster} alt="" fill sizes="900px" className={`object-cover ${playing ? "opacity-90" : "opacity-70"}`} />
      <span className="absolute inset-0 bg-gradient-to-t from-[#1a0f0c]/85 via-transparent to-[#1a0f0c]/30" />
      {!compact && <p className="absolute left-5 top-4 text-[14px] font-semibold text-pf-white">{L.video.title} <span className="font-normal text-pf-white/70">· {mmss(L.video.seconds)}</span></p>}
      <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause" : t > 0 ? "Fortsæt videoen" : "Afspil videoen"} className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#201613]/55 text-pf-white backdrop-blur transition hover:bg-[#201613]/75">
        {playing ? <PauseIcon size={26} weight="fill" /> : <PlayIcon size={26} weight="fill" />}
      </button>
      {cc && cue && t > 0 && <p className="absolute inset-x-0 bottom-14 mx-auto w-fit max-w-[80%] rounded-[8px] bg-black/70 px-3 py-1 text-center text-[15px] text-pf-white">{cue.text}</p>}
      <div className="absolute inset-x-4 bottom-3 flex items-center gap-3 text-[12.5px] text-pf-white">
        <span className="tabular-nums">{mmss(t)} / {mmss(L.video.seconds)}</span>
        <span className="h-1 flex-1 overflow-hidden rounded-full bg-pf-white/25"><span className="block h-full rounded-full" style={{ width: `${(t / L.video.seconds) * 100}%`, background: BAR }} /></span>
        <button type="button" onClick={() => setCc((c) => !c)} aria-pressed={cc} aria-label="Danske undertekster" className={cc ? "text-pf-white" : "text-pf-white/50"}><ClosedCaptioningIcon size={20} weight={cc ? "fill" : "regular"} /></button>
        <button type="button" onClick={() => setSpeed((s) => (s >= 2 ? 1 : s + 0.25))} aria-label="Hastighed" className="w-10 text-left font-semibold tabular-nums">{speed}x</button>
      </div>
      {!compact && <span className="absolute right-4 top-4 rounded-full bg-[#201613]/60 px-2.5 py-0.5 text-[11.5px] font-semibold text-pf-white/85 backdrop-blur">Eksempelvideo</span>}
    </div>
  );
}

function Steps({ phase, assessed }: { phase: Phase; assessed: boolean }) {
  const steps = [["Se", phase !== "se"], ["Prøv", assessed || phase === "videre"], ["Feedback", phase === "videre"], ["Videre", false]] as const;
  const at = phase === "se" ? 0 : phase === "videre" ? 3 : assessed ? 2 : 1;
  return (
    <ol aria-label="Lektionens trin" className="flex items-center gap-1.5">
      {steps.map(([t, done], i) => (
        <li key={t} className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12.5px] font-semibold ${i === at ? "text-pf-white" : done ? "bg-pf-white text-heading" : "bg-pf-white/60 text-heading/45"}`} style={i === at ? { background: ORANGE } : undefined}>
          {done && i !== at && <CheckIcon size={12} weight="bold" className="text-[#FF7A2F]" />}{t}
        </li>
      ))}
    </ol>
  );
}

export function InteraktivLektion({ start }: { start?: string }) {
  const [phase, setPhase] = useState<Phase>("se");
  const [variant, setVariant] = useState<"own" | "case">("own");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [hints, setHints] = useState(0);
  const [assessed, setAssessed] = useState(false);
  const [disagree, setDisagree] = useState(false);
  const [chatOpen, setChatOpen] = useState(false); // mobile: chat full screen
  const lastGraded = useRef<{ prompt: string; a: Assessment } | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const sent = msgs.filter((m) => m.from === "me").length;
  const lastPrompt = [...msgs].reverse().find((m) => m.from === "me")?.text;

  const taskMsg = (v: "own" | "case"): Msg => ({ from: "sofia", kind: "task", text: v === "own" ? L.task.own : L.task.case });
  const startTry = () => { setPhase("proev"); setChatOpen(true); setMsgs((m) => (m.length ? m : [taskMsg(variant)])); };

  // Preview helper for review: /lektion/kontekst?trin=proev|loest|naesten|proev-igen|videre
  useEffect(() => {
    if (!start || start === "se") return;
    const first = "Skriv en opfølgningsmail til en kunde efter et møde.";
    const second = start === "naesten" ? "Skriv en opfølgningsmail til en indkøbschef i en produktionsvirksomhed. Målet er et nyt møde i næste uge." : L.hints[2];
    const convo: Msg[] = [taskMsg("own"), { from: "me", text: first }, { from: "ai", text: assistantAnswer(first) }];
    if (start === "proev-igen") convo.push({ from: "sofia", kind: "feedback", text: "", assessment: assess(first) });
    if (start === "loest" || start === "naesten" || start === "videre") { convo.push({ from: "sofia", kind: "hint", hint: 1, text: L.hints[0] }, { from: "me", text: second }, { from: "ai", text: assistantAnswer(second) }, { from: "sofia", kind: "feedback", text: "", assessment: assess(second) }); }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time preview setup from the URL
    setMsgs(convo); setPhase(start === "videre" ? "videre" : "proev"); setAssessed(start !== "proev"); setHints(start === "loest" || start === "naesten" || start === "videre" ? 1 : 0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start]);

  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" }); }, [msgs.length]);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    if (looksLikeCpr(text)) { setMsgs((m) => [...m, { from: "sofia", kind: "warn", text: "Det ligner et CPR-nummer. Skriv det ikke her. Erstat det med noget opdigtet, så sender vi." }]); return; }
    if (sent >= MAX_MESSAGES) return;
    const next: Msg[] = [{ from: "me", text }, { from: "ai", text: assistantAnswer(text) }];
    if (sent + 1 >= MAX_MESSAGES) next.push({ from: "sofia", kind: "cap", text: "Vi er nået til 15 beskeder i denne øvelse. Få min bedømmelse af det, du har nu, eller se mit eksempel via Spørg Sofia." });
    setMsgs((m) => [...m, ...next]);
    setDraft("");
  };
  const hint = () => { if (hints >= 3) return; setMsgs((m) => [...m, { from: "sofia", kind: "hint", hint: hints + 1, text: L.hints[hints] }]); setHints((h) => h + 1); };
  const grade = () => {
    if (!lastPrompt) return;
    // Same unchanged conversation -> same assessment (reuse the stored one).
    const a = lastGraded.current?.prompt === lastPrompt ? lastGraded.current.a : assess(lastPrompt);
    lastGraded.current = { prompt: lastPrompt, a };
    setMsgs((m) => [...m, { from: "sofia", kind: "feedback", text: "", assessment: a }]);
    setAssessed(true); setDisagree(false);
  };
  const switchVariant = (v: "own" | "case") => { if (v === variant) return; setVariant(v); setMsgs((m) => [...m, taskMsg(v)]); };

  const finalAssessment = [...msgs].reverse().find((m) => m.kind === "feedback")?.assessment;

  // ——— Lesson column (SE). Full width before PRØV; narrow beside the chat after. ———
  const lesson = (
    <div className={`flex min-h-0 flex-col gap-3.5 ${phase === "se" ? "" : "overflow-y-auto [scrollbar-width:none]"}`}>
      <SofiaCard title="Introduktion">{L.intro}</SofiaCard>
      <Video compact={phase !== "se"} />
      <section className={`${CARD} p-5`}>
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-[16px] font-bold">Kort fortalt</h2>
          <span className="text-[12px] text-heading/50">Opdateret {L.video.updated}</span>
        </div>
        <p className="mt-2 text-[14px] leading-relaxed text-heading/80">{L.summary}</p>
        {phase === "se" && (
          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="text-[12.5px] text-heading/55">Du kan gå videre uden at se videoen færdig.</p>
            <button type="button" onClick={startTry} className={BTN} style={{ background: ORANGE }}>Prøv selv<ArrowRightIcon size={15} weight="bold" /></button>
          </div>
        )}
      </section>
    </div>
  );

  // ——— Chat (PRØV / FEEDBACK) ———
  const chat = (
    <section className={`${CARD} flex min-h-0 flex-col overflow-hidden`} aria-label="Øvelse">
      <header className="flex shrink-0 flex-wrap items-center gap-3 border-b border-[#f3eeeb] px-4 py-3">
        <button type="button" onClick={() => setChatOpen(false)} className="grid size-9 place-items-center rounded-full border border-[#201613]/15 lg:hidden" aria-label="Tilbage til lektionen"><ArrowLeftIcon size={15} weight="bold" /></button>
        <div className="min-w-0 flex-1 leading-tight"><b className="block text-[15px]">Øvelse · Fri opgave</b><span className="text-[12px] text-heading/55">{sent} af {MAX_MESSAGES} beskeder</span></div>
        <div className="inline-flex w-full rounded-[12px] border border-[var(--pf-ebe4e0)] p-[3px] text-[13px] font-medium sm:w-auto [&>button]:flex-1 sm:[&>button]:flex-none">
          {([["own", "Min egen opgave"], ["case", "Eksempel-case"]] as const).map(([k, t]) => (
            <button key={k} type="button" onClick={() => switchVariant(k)} aria-pressed={variant === k} className={`h-8 rounded-[9px] px-3 ${variant === k ? "text-pf-white" : "hover:bg-[#f7f2ee]"}`} style={variant === k ? { background: ORANGE } : undefined}>{t}</button>
          ))}
        </div>
      </header>
      <div ref={box} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4 [scrollbar-width:none]" aria-live="polite">
        {msgs.map((m, i) => {
          if (m.from === "me") return <div key={i} className="flex justify-end"><p className="max-w-[80%] whitespace-pre-line rounded-[16px] rounded-br-[6px] bg-[#ffe9da] px-4 py-2.5 text-[14px] leading-relaxed">{m.text}</p></div>;
          if (m.from === "ai") return (
            <div key={i} className="max-w-[92%] rounded-[16px] border border-[var(--pf-ebe4e0)] bg-[#faf7f5] px-4 py-3">
              <p className="text-[12px] font-semibold text-heading/55">Øvemodel</p>
              <p className="mt-1 whitespace-pre-line text-[14px] leading-relaxed">{m.text}</p>
            </div>
          );
          if (m.kind === "feedback" && m.assessment) {
            const a = m.assessment, o = OUTCOME[a.outcome];
            return (
              <div key={i} className="flex gap-3 rounded-[16px] p-4 text-pf-white" style={{ background: BROWN }}>
                <Sofia size={38} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2"><p className="text-[12.5px] font-semibold text-[#FFC542]">Sofia · Bedømmelse</p><span className={`rounded-full px-2.5 py-0.5 text-[12px] font-bold ${o.tone}`}>{o.label}</span></div>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {L.criteria.map((c) => <li key={c.id} className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[12px] ${a.met[c.id] ? "bg-pf-white/15 text-pf-white" : "border border-pf-white/25 text-pf-white/60"}`}>{a.met[c.id] && <CheckIcon size={11} weight="bold" className="text-[#FFC542]" />}{c.label}</li>)}
                  </ul>
                  <p className="mt-2 text-[14px] leading-relaxed text-pf-white/90">{a.good}{a.improve ? ` ${a.improve}` : ""} {a.suggestion}</p>
                  {i === msgs.length - 1 && phase === "proev" && (
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {a.outcome !== "loest" && <button type="button" onClick={() => document.getElementById("lk-draft")?.focus()} className="inline-flex h-9 items-center rounded-full border border-pf-white/30 px-4 text-[13px] font-semibold text-pf-white hover:bg-pf-white/10">Prøv igen</button>}
                      <button type="button" onClick={() => setPhase("videre")} className="inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold text-pf-white" style={{ background: ORANGE }}>Videre<ArrowRightIcon size={13} weight="bold" /></button>
                      <button type="button" onClick={() => setDisagree(true)} disabled={disagree} className="ml-auto text-[12px] text-pf-white/55 underline-offset-2 hover:underline disabled:no-underline">{disagree ? "Tak, vi kigger på det" : "Det er jeg uenig i"}</button>
                    </div>
                  )}
                </div>
              </div>
            );
          }
          return <SofiaCard key={i} title={m.kind === "task" ? "Din opgave" : m.kind === "hint" ? `Hjælp ${m.hint} af 3` : m.kind === "warn" ? "Pas på dine data" : undefined}>{m.text}</SofiaCard>;
        })}
      </div>
      {phase === "proev" && (
        <div className="shrink-0 border-t border-[#f3eeeb] p-3">
          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex items-end gap-2 rounded-[16px] border border-[var(--pf-ebe4e0)] bg-pf-white p-1.5 pl-3 focus-within:border-[#FF7A2F]">
            <label htmlFor="lk-draft" className="sr-only">Skriv din prompt</label>
            <textarea id="lk-draft" rows={2} value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} disabled={sent >= MAX_MESSAGES} placeholder={sent >= MAX_MESSAGES ? "Grænsen for beskeder er nået" : "Skriv din prompt …"} className="max-h-28 min-h-11 flex-1 resize-none bg-transparent py-2 text-[14px] outline-none placeholder:text-heading/45" />
            <button type="submit" aria-label="Send" disabled={!draft.trim() || sent >= MAX_MESSAGES} className="grid size-10 shrink-0 place-items-center rounded-full text-pf-white disabled:opacity-45" style={{ background: ORANGE }}><PaperPlaneTiltIcon size={17} weight="fill" /></button>
          </form>
          <p className="mt-1.5 px-1 text-[11.5px] text-heading/50">Skriv ikke personoplysninger, kundenavne eller fortrolige tal her.</p>
          <div className="mt-2 flex items-center gap-2">
            <button type="button" onClick={hint} disabled={hints >= 3} className={GHOST}>Spørg Sofia{hints > 0 && <span className="text-heading/50">({hints}/3)</span>}</button>
            <button type="button" onClick={grade} disabled={!lastPrompt} className={`${BTN} ml-auto`} style={{ background: ORANGE }}>Få Sofias bedømmelse</button>
          </div>
        </div>
      )}
    </section>
  );

  return (
    <div className="flex flex-col gap-3.5 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)]">
      {/* Breadcrumb + the lesson's steps */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3">
        <nav aria-label="Brødkrummer" className="flex items-center gap-2 text-[14px] font-medium">
          <Link href="/forloeb" className="grid size-10 place-items-center rounded-full border border-[#201613]/15 bg-pf-white hover:border-[#201613]/35" aria-label="Tilbage"><ArrowLeftIcon size={16} weight="bold" /></Link>
          <Link href="/forloeb" className="ml-1 hover:underline">Forløb</Link><CaretRightIcon size={12} weight="bold" className="text-heading/50" />
          <span>{L.course}</span><CaretRightIcon size={12} weight="bold" className="text-heading/50" />
          <span>{L.module}</span><CaretRightIcon size={12} weight="bold" className="text-heading/50" />
          <span className="font-semibold">Lektion {L.nr}</span>
        </nav>
        <Steps phase={phase} assessed={assessed} />
      </div>
      <header className="shrink-0">
        <h1 className="text-[24px] font-bold leading-tight tracking-[-0.02em]">{L.title}</h1>
        <p className="mt-1 text-[13px] text-heading/55">{L.course} · ca. {L.minutes} min</p>
      </header>

      {phase === "videre" ? (
        <div className="grid min-h-0 flex-1 place-items-center">
          <div className={`${CARD} flex w-full max-w-[640px] flex-col items-center gap-5 p-8 text-center`}>
            <span className="grid size-14 place-items-center rounded-[18px] text-pf-white" style={{ background: ORANGE }}><CheckIcon size={26} weight="bold" /></span>
            <div className="w-full text-left"><SofiaCard title="Godt gået">{L.wrapUp}</SofiaCard></div>
            {finalAssessment && <p className="text-[13.5px] text-heading/65">Din øvelse: <b className="text-heading">{OUTCOME[finalAssessment.outcome].label}</b> · Lektionen er gennemført</p>}
            <div className="flex gap-3">
              <button type="button" onClick={() => setPhase("proev")} className={GHOST}>Se øvelsen igen</button>
              <Link href="/forloeb" className={BTN} style={{ background: ORANGE }}>Næste lektion: {L.next.title}<ArrowRightIcon size={15} weight="bold" /></Link>
            </div>
          </div>
        </div>
      ) : phase === "se" ? (
        <div className="min-h-0 flex-1">{lesson}</div>
      ) : (
        <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="min-h-0">{lesson}</div>
          {/* Desktop: split view. Mobile: the chat slides up full screen, with a way back. */}
          <div className={`${chatOpen ? "fixed inset-0 z-50 flex flex-col bg-[var(--pf-cream)] p-2" : "hidden"} lg:static lg:z-auto lg:flex lg:min-h-0 lg:flex-col lg:bg-transparent lg:p-0`}>{chat}</div>
          {!chatOpen && <button type="button" onClick={() => setChatOpen(true)} className={`${BTN} fixed inset-x-4 bottom-4 z-40 lg:hidden`} style={{ background: ORANGE }}>Tilbage til øvelsen</button>}
        </div>
      )}
    </div>
  );
}
