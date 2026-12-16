"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { useT } from "@/components/i18n/I18nProvider";
import { OnboardingFrame } from "@/components/onboarding/frame";
import { format } from "@/lib/i18n/client";
import { Choice, ErrorNote, Primary } from "@/components/onboarding/parts";
import type { SideStep } from "@/lib/config/onboarding";
import type { PlacementTest } from "@/lib/schemas/placement";

// The level test in the onboarding frame (Marco 2026-12-12): one question per screen, the profile questions first.
// The answers live in state and travel as hidden fields, so the final submit sends exactly the fields the server action
// has always read (track, startToken, fra, website, jobRole/licenseTier, q01…q12). Correct answers are NOT sent to the
// browser: the server passes the test without `correct`.

export type ClientTest = Omit<PlacementTest, "questions" | "areas"> & { questions: Omit<PlacementTest["questions"][number], "correct">[] };

interface Strings {
  aiAnswerLabel: string;
  submit: string;
  honeypotLabel: string;
}

type Screen =
  | { kind: "profile"; id: string; title: string; help?: string; required: boolean; options: { id: string; text: string }[] }
  | { kind: "question"; id: string; title: string; context?: string; n: number; options: { id: string; text: string }[] };

/** The frame's back arrow is a link; between questions it only steps back in state. */
const BACK = "#forrige";

export function PlacementForm({
  test,
  t,
  action,
  startToken,
  slug,
  returnTo,
  steps,
  exitHref,
  error,
  note,
}: {
  test: ClientTest;
  t: Strings;
  action: (formData: FormData) => Promise<void>;
  startToken: string;
  slug: string;
  /** "kom-i-gang": a signed-in user taking the test inside onboarding goes back to "Din plan er klar". */
  returnTo?: "kom-i-gang";
  /** The onboarding step list for the brown panel (only inside the onboarding). */
  steps?: SideStep[];
  /** Where the back arrow goes from the first screen. */
  exitHref: string;
  error?: string;
  note?: string;
}) {
  const pf = useT().practice.placementForm;
  const total = test.questions.length;
  const screens: Screen[] = [
    ...test.profileQuestions.map((p): Screen => ({ kind: "profile", id: p.id, title: p.question, help: p.help, required: p.required, options: p.options })),
    ...test.questions.map((q, i): Screen => ({ kind: "question", id: q.id, title: q.prompt, context: q.context, n: i + 1, options: q.options })),
  ];
  // The token from the first render: a later re-render (router refresh) must not restart the clock.
  const [token] = useState(startToken);
  const [at, setAt] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const main = useRef<HTMLDivElement>(null);
  const shown = useRef(0);

  const screen = screens[at];
  const last = at === screens.length - 1;
  const chosen = answers[screen.id] ?? "";
  const canGo = Boolean(chosen) || (screen.kind === "profile" && !screen.required);

  // A new question: move focus to its heading (screen readers hear it) and scroll to the top on phones.
  useEffect(() => {
    if (shown.current === at) return;
    shown.current = at;
    const h1 = main.current?.querySelector("h1");
    if (h1) {
      h1.tabIndex = -1;
      h1.style.outline = "none";
      h1.focus({ preventScroll: true });
    }
    main.current?.querySelector("main")?.scrollTo({ top: 0 });
    main.current?.closest("[data-placement-screen]")?.scrollTo({ top: 0 });
  }, [at]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    if (last) return;
    e.preventDefault();
    if (canGo) setAt(at + 1);
  }

  function onBack(e: MouseEvent<HTMLDivElement>) {
    if (at > 0 && (e.target as Element).closest(`a[href="${BACK}"]`)) {
      e.preventDefault();
      setAt(at - 1);
    }
  }

  const lead =
    screen.kind === "question" ? format(pf.questionLead, { n: screen.n, total }) : [pf.aboutYou, screen.help].filter(Boolean).join(" · ");
  const contextText = screen.kind === "question" && screen.context ? screen.context.replace(new RegExp(`^${t.aiAnswerLabel}:\\s*`), "") : null;

  return (
    <div ref={main} onClickCapture={onBack}>
      <OnboardingFrame pct={Math.round(((at + 1) / screens.length) * 100)} backHref={at === 0 ? exitHref : BACK} title={screen.title} lead={lead} steps={steps}>
        <form action={action} onSubmit={onSubmit} className="grid gap-[clamp(10px,2vh,20px)]">
          <input type="hidden" name="track" value={slug} />
          <input type="hidden" name="startToken" value={token} />
          {returnTo && <input type="hidden" name="fra" value={returnTo} />}
          {/* Honeypot: invisible to people, tempting for bots. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label>
              {t.honeypotLabel}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          {screens.map((s) => (s.id !== screen.id && answers[s.id] ? <input key={s.id} type="hidden" name={s.id} value={answers[s.id]} /> : null))}

          {at === 0 && error && <ErrorNote>{error}</ErrorNote>}
          {at === 0 && note && <p className="text-[0.875rem] text-web-muted">{note}</p>}

          {contextText && (
            <div className="rounded-[10px] bg-web-white p-[clamp(10px,1.8vh,16px)] ring-1 ring-web-line">
              <p className="text-[0.75rem] font-semibold tracking-[0.08em] text-web-muted uppercase">{t.aiAnswerLabel}</p>
              <p className="mt-1 text-[0.9375rem] leading-snug whitespace-pre-line text-web-ink">{contextText}</p>
            </div>
          )}

          <fieldset key={screen.id} className="min-w-0">
            <legend className="sr-only">{screen.title}</legend>
            <div className={`grid gap-[clamp(6px,1.1vh,10px)] ${screen.kind === "profile" && screen.options.length > 4 ? "sm:grid-cols-2" : ""}`}>
              {screen.options.map((o) => (
                <Choice
                  key={o.id}
                  name={screen.id}
                  value={o.id}
                  checked={chosen === o.id}
                  onSelect={(v) => setAnswers((a) => ({ ...a, [screen.id]: v }))}
                  title={o.text}
                />
              ))}
            </div>
          </fieldset>

          <Primary disabled={!canGo}>{last ? t.submit : chosen || screen.kind === "question" ? pf.next : pf.skip}</Primary>
        </form>
      </OnboardingFrame>
    </div>
  );
}
