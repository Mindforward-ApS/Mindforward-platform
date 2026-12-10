"use client";

// Trin 4 · Gennemført: a big tick that pops, "Lektion gennemført", XP counting up, three small stats (time, quiz,
// progress in the module) and a card for the next lesson — or the module's mission after its last lesson.
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRightIcon, CheckIcon, FlagIcon } from "@phosphor-icons/react";
import { HexBadge, toneFor } from "@/components/platform/gamification/HexBadge";
import { ACCENT_TEXT, ORANGE_AA } from "@/components/platform/gamification/tokens";

export interface DoneData {
  xpGained: number;
  seconds: number;
  quiz: { right: number; of: number; firstTry: boolean };
  module: { done: number; total: number; completed: boolean };
  next: { kind: "lesson" | "mission" | "course"; href: string; title: string };
  /** Badges unlocked by this lesson (they stay here after the toast/scene). */
  badges: { id: string; name: string; icon: string; tier: "COMMON" | "RARE" }[];
}

function CountUp({ to, calm }: { to: number; calm: boolean }) {
  const [n, setN] = useState(calm ? to : 0);
  useEffect(() => {
    if (calm || to === 0) return;
    let i = 0;
    const t = window.setInterval(() => {
      i = Math.min(to, i + Math.max(1, Math.round(to / 20)));
      setN(i);
      if (i >= to) window.clearInterval(t);
    }, 40);
    return () => window.clearInterval(t);
  }, [to, calm]);
  return <>{calm ? to : n}</>;
}

const dur = (s: number) => (s < 60 ? `${s} sek` : `${Math.round(s / 60)} min`);

export function Done({ d, calm }: { d: DoneData; calm: boolean }) {
  const stats = [
    { t: "Tid brugt", v: dur(d.seconds) },
    { t: "Quiz", v: `${d.quiz.right} af ${d.quiz.of}${d.quiz.firstTry ? " i første forsøg" : ""}` },
    { t: "Modul", v: `${d.module.done} af ${d.module.total}` },
  ];
  return (
    <div className="mx-auto flex max-w-[640px] flex-col items-center text-center">
      <span className={`grid size-24 place-items-center rounded-full text-pf-white ${calm ? "" : "lf-check"}`} style={{ background: ORANGE_AA }} aria-hidden>
        <CheckIcon size={48} weight="bold" />
      </span>
      <h1 className="mt-4 text-[28px] font-extrabold tracking-[-0.025em]">Lektion gennemført</h1>
      <p className="mt-1 text-[22px] font-extrabold tabular-nums" style={{ color: ACCENT_TEXT }}>
        <span aria-hidden>+<CountUp to={d.xpGained} calm={calm} /> XP</span>
        <span className="sr-only">Du fik {d.xpGained} XP.</span>
      </p>
      <dl className="mt-5 grid w-full grid-cols-3 gap-2.5">
        {stats.map((s) => (
          <div key={s.t} className="rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-3 py-3">
            <dt className="text-[12.5px] font-semibold text-heading/65">{s.t}</dt>
            <dd className="mt-0.5 text-[15.5px] font-bold">{s.v}</dd>
          </div>
        ))}
      </dl>
      {d.badges.length > 0 && (
        <section aria-label="Nye badges" className="mt-5 w-full rounded-[10px] border border-[var(--pf-ebe4e0)] bg-[#fffaf6] px-4 py-3.5">
          <p className="text-[12.5px] font-bold uppercase tracking-[0.06em]" style={{ color: ACCENT_TEXT }}>{d.badges.length === 1 ? "Nyt badge" : "Nye badges"}</p>
          <ul className="mt-2 flex flex-wrap justify-center gap-5">
            {d.badges.map((b) => (
              <li key={b.id} className="flex flex-col items-center gap-1.5">
                <span className={calm ? "" : "gm-pop"}><HexBadge icon={b.icon} tone={toneFor(b.tier, true)} size={64} /></span>
                <b className="text-[14px]">{b.name}</b>
              </li>
            ))}
          </ul>
        </section>
      )}
      <Link href={d.next.href} className="mt-5 flex w-full items-center gap-4 rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-4 py-3.5 text-left hover:border-[#141416]/35">
        <span className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-[#ffe9da]" aria-hidden>{d.next.kind === "mission" ? <FlagIcon size={20} weight="fill" style={{ color: ACCENT_TEXT }} /> : <ArrowRightIcon size={20} weight="bold" style={{ color: ACCENT_TEXT }} />}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-[12.5px] font-semibold text-heading/65">{d.next.kind === "mission" ? "Modulets mission" : d.next.kind === "lesson" ? "Næste lektion" : "Forløbet"}</span>
          <b className="block truncate text-[15.5px]">{d.next.title}</b>
        </span>
      </Link>
    </div>
  );
}
