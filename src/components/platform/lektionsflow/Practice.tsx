"use client";

// Trin 2 · Prøv: a practice chat that works like the real tool, with demo data only. The learner builds the prompt from
// parts (chips fill in a suggestion; every part is also a labelled field and colour is never the only signal), sees
// "Promptstyrke X/N" live and sends it. Missing parts give a generic answer and a tip from Sofia; all parts give a short,
// usable answer. The exercise is config (PracticeExercise), so new exercises need no new code.
import { useEffect, useRef, useState } from "react";
import { PaperPlaneTiltIcon, PlusIcon } from "@phosphor-icons/react";
import { sendPractice } from "@/app/(learner)/forloeb/flow-actions";
import { gamification } from "@/components/platform/gamification/store";
import { ACCENT_TEXT, ORANGE_AA } from "@/components/platform/gamification/tokens";
import { evaluatePractice } from "@/lib/lesson-flow";
import type { FlowView, LessonRef } from "@/server/lessonflow/service";
import { Typed } from "./parts";

// Part tints from the platform palette (grey, sand, light grey); each part also carries its label.
const TINTS = ["#e4e4e7", "#fff1c2", "#f4f4f6", "#e4e4e7", "#fff1c2"];

type Msg = { from: "me"; parts: Record<string, string> } | { from: "ai"; text: string; typed: boolean };

export interface PracticeState {
  sends: number;
  passedOnce: boolean;
}

export function Practice({ v, lesson, calm, state, onState, onMiwa }: {
  v: FlowView;
  lesson: LessonRef;
  calm: boolean;
  state: PracticeState;
  onState: (s: PracticeState) => void;
  onMiwa: (line: string) => void;
}) {
  const ex = v.practice;
  const [parts, setParts] = useState<Record<string, string>>(() => Object.fromEntries(ex.parts.map((p) => [p.id, ""])));
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const evaln = evaluatePractice(ex, parts);
  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: calm ? "auto" : "smooth" });
  }, [msgs.length, busy, calm]);

  const send = async () => {
    if (busy || evaln.strength === 0) return;
    setBusy(true);
    setError("");
    const sent = { ...parts };
    setMsgs((m) => [...m, { from: "me", parts: sent }]);
    const r = await sendPractice(lesson, sent);
    setBusy(false);
    if (!r.ok) {
      setError(r.error === "PII" ? "Det ligner personoplysninger. Skriv noget opdigtet i stedet, og prøv igen." : "Beskeden kunne ikke sendes. Prøv igen.");
      return;
    }
    setMsgs((m) => [...m, { from: "ai", text: r.reply, typed: false }]);
    onState({ sends: state.sends + 1, passedOnce: state.passedOnce || r.passed });
    const firstMissing = ex.parts.find((p) => !r.met[p.id]);
    onMiwa(r.passed ? (firstMissing ? `${ex.success} ${ex.tips[firstMissing.id] ?? ""}`.trim() : ex.success) : ex.tips[r.missing[0] ?? ""] ?? "Lidt generisk. Prøv at tilføje flere dele.");
    gamification.announce(r.gamification);
  };

  const tint = (id: string) => TINTS[ex.parts.findIndex((p) => p.id === id)] ?? "#ececef";
  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="text-[22px] font-extrabold tracking-[-0.02em]">Prøv det selv</h1>
        <span className="rounded-full border border-[#141416]/15 bg-[#f7f7f8] px-2.5 py-0.5 text-[12px] font-semibold">Demodata · intet sendes</span>
      </div>
      <p className="max-w-[70ch] text-[14.5px] leading-relaxed">{ex.instruction}</p>

      {/* Chat (looks like a chat tool, never like a vendor's app) */}
      <section aria-label="Øvemiljø" className="flex min-h-[clamp(240px,40vh,460px)] flex-1 flex-col overflow-hidden rounded-[10px] border border-[var(--pf-ebe4e0)] bg-[#fbfbfc]">
        <div ref={box} className="relative min-h-0 flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
          {msgs.length === 0 && <p className="text-[13.5px] text-heading/65">Byg din prompt nedenfor, og send den. Svaret kommer her.</p>}
          {msgs.map((m, i) =>
            m.from === "me" ? (
              <div key={i} className="flex justify-end">
                <p className="max-w-[88%] rounded-[10px] rounded-br-[6px] border border-[var(--pf-ebe4e0)] bg-pf-white px-3.5 py-2.5 text-[14px] leading-relaxed">
                  <span className="sr-only">Din prompt: </span>
                  {ex.parts.filter((p) => m.parts[p.id]?.trim()).map((p) => (
                    <span key={p.id} className="mr-1 rounded-[6px] px-1 py-0.5 [box-decoration-break:clone]" style={{ background: tint(p.id) }}>
                      <span className="mr-1 text-[10.5px] font-bold uppercase tracking-wide text-heading/70">{p.label}</span>{m.parts[p.id]!.trim()}
                    </span>
                  ))}
                </p>
              </div>
            ) : (
              <div key={i} className="max-w-[92%] rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-4 py-3">
                <p className="text-[12px] font-semibold text-heading/65">Øvemodel</p>
                <p className="mt-1 text-[14px] leading-relaxed"><Typed text={m.text} calm={calm || m.typed} onDone={() => { if (!m.typed) setMsgs((all) => all.map((x, j) => (j === i && x.from === "ai" ? { ...x, typed: true } : x))); }} /></p>
              </div>
            ),
          )}
          {busy && <p className="text-[13.5px] text-heading/65">Øvemodel skriver …</p>}
          {error && <p role="alert" className="text-[13.5px] font-semibold text-[#B42318]">{error}</p>}
        </div>

        {/* Prompt builder */}
        <form onSubmit={(e) => { e.preventDefault(); void send(); }} className="shrink-0 border-t border-[var(--pf-ebe4e0)] bg-pf-white p-3">
          <fieldset>
            <legend className="sr-only">Byg din prompt</legend>
            <div className="flex flex-col gap-2">
              {ex.parts.map((p) => {
                const filled = evaln.met[p.id];
                return (
                  <div key={p.id} className="flex items-center gap-2">
                    <label htmlFor={`lf-part-${p.id}`} className="inline-flex w-[92px] shrink-0 items-center gap-1.5 rounded-[8px] px-2 py-1 text-[12.5px] font-bold" style={{ background: tint(p.id) }}>
                      {p.label}{ex.requiredParts.includes(p.id) && <span className="sr-only"> (skal med)</span>}
                    </label>
                    <input
                      id={`lf-part-${p.id}`}
                      value={parts[p.id] ?? ""}
                      onChange={(e) => setParts((x) => ({ ...x, [p.id]: e.target.value }))}
                      placeholder={p.help}
                      aria-describedby="lf-strength"
                      className="h-10 min-w-0 flex-1 rounded-[10px] border border-[var(--pf-ebe4e0)] bg-[#fbfbfc] px-3 text-[14px] outline-none placeholder:text-heading/55 focus:border-[#141416]/35"
                    />
                    {!filled && (
                      <button type="button" onClick={() => setParts((x) => ({ ...x, [p.id]: p.example }))} className="inline-flex h-10 shrink-0 items-center gap-1 rounded-[8px] border border-[#141416]/15 px-3 text-[12.5px] font-semibold hover:bg-[#f7f7f8]">
                        <PlusIcon size={13} weight="bold" aria-hidden />{p.label}<span className="sr-only">: brug forslag</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </fieldset>
          <div className="mt-2.5 flex items-center gap-3">
            <div id="lf-strength" className="flex items-center gap-2 text-[13px] font-semibold" aria-live="polite">
              <span className="flex gap-1" aria-hidden>
                {ex.parts.map((p) => <span key={p.id} className="h-2 w-6 rounded-full" style={{ background: evaln.met[p.id] ? ACCENT_TEXT : "#e4e4e7" }} />)}
              </span>
              Promptstyrke {evaln.strength}/{evaln.of}
            </div>
            <button type="submit" disabled={busy || evaln.strength === 0} className="ml-auto inline-flex h-10 items-center gap-2 rounded-[8px] px-5 text-[14px] font-semibold text-pf-white disabled:opacity-50" style={{ background: ORANGE_AA }}>
              Send<PaperPlaneTiltIcon size={15} weight="fill" aria-hidden />
            </button>
          </div>
          <p className="mt-2 text-[11.5px] text-heading/65">Øvemiljø. Ikke tilknyttet eller godkendt af OpenAI, Microsoft, Anthropic eller Google. Skriv ikke personoplysninger.</p>
        </form>
      </section>
    </div>
  );
}
