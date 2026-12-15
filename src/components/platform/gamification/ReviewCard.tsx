"use client";

// Gentagelse (spec 2, "Efter modulet"): three days after a module Sofia (the course tutor) asks one question from it on the dashboard.
// About 30 seconds, no timer, never fails: a wrong answer explains and the learner can try again.
import Image from "next/image";
import { useState } from "react";
import { CheckCircleIcon } from "@phosphor-icons/react";
import { answerReviewQuestion } from "@/app/(learner)/gamification-actions";
import { gamification } from "./store";
import { ACCENT_TEXT } from "./tokens";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n";

export interface DueReview {
  id: string;
  moduleTitle: string;
  question: string;
  options: string[];
}

export function ReviewCard({ r }: { r: DueReview }) {
  const tr = useT().app.review;
  const [wrong, setWrong] = useState<number[]>([]);
  const [right, setRight] = useState<number | null>(null);
  const [explanation, setExplanation] = useState("");
  const [busy, setBusy] = useState(false);
  const pick = async (i: number) => {
    if (busy || right !== null || wrong.includes(i)) return;
    setBusy(true);
    const res = await answerReviewQuestion({ reviewId: r.id, chosen: i });
    setBusy(false);
    if (!res.ok) return;
    if (res.correct) {
      setRight(i);
      gamification.announce(res.gamification);
    } else {
      setWrong((w) => [...w, i]);
      setExplanation(res.explanation ?? "");
    }
  };
  return (
    <section aria-labelledby="rv-title" className="rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white p-4" data-testid="gentagelse">
      <div className="flex items-start gap-3">
        <Image src="/img/sofia-avatar.webp" alt="" width={40} height={40} className="size-10 shrink-0 rounded-full object-cover" />
        <div className="min-w-0 flex-1">
          <p className="text-[12.5px] font-semibold" style={{ color: ACCENT_TEXT }}>{format(tr.eyebrow, { module: r.moduleTitle })}</p>
          <h2 id="rv-title" className="mt-0.5 text-[15.5px] font-bold leading-snug">{r.question}</h2>
        </div>
      </div>
      {right === null ? (
        <ul className="mt-3 flex flex-col gap-1.5">
          {r.options.map((o, i) => (
            <li key={o}>
              <button type="button" onClick={() => void pick(i)} aria-disabled={wrong.includes(i) || undefined} className={`flex w-full items-center gap-2.5 rounded-[10px] border px-3 py-2 text-left text-[14px] ${wrong.includes(i) ? "border-[#B42318] bg-[#fdeeed]" : "border-[var(--pf-ebe4e0)] hover:border-[#141416]/35"}`}>
                <b className="text-[13px]" aria-hidden>{"ABCD"[i]}</b><span className="min-w-0 flex-1">{o}</span>{wrong.includes(i) && <span className="text-[12.5px] font-bold text-[#B42318]">{tr.wrong}</span>}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p role="status" className="mt-3 flex items-center gap-2 text-[14.5px] font-semibold text-[#1F7A4D]"><CheckCircleIcon size={18} weight="fill" aria-hidden />{tr.right}</p>
      )}
      <p aria-live="polite" className="mt-2 text-[13.5px] leading-snug">{right === null && explanation ? format(tr.notQuite, { explanation }) : ""}</p>
    </section>
  );
}
