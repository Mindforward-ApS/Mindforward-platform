"use client";

// Certifikater (Marco 2026-12-11, replaces the old "Mine certifikater"): one card per certificate the learner can earn,
// Forstå AI and the course for their tool, with the approved V7 certificate. Greyed out until every lesson is done;
// the platform does not issue it yet, so a finished course says it is on its way.
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react";
import type { KursusSummary } from "@/server/kurser/catalog";
import { useGennemfoert } from "@/components/platform/kurser/kursus-fremdrift";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/client";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const CARD = "rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white";

export function CertifikaterSide({ kurser, certs }: { kurser: KursusSummary[]; certs: Record<string, ReactNode> }) {
  const done = useGennemfoert();
  const tc = useT().app.certificates;
  return (
    <div className="flex flex-col gap-5 pt-2 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)] lg:pb-[clamp(8px,1.6vh,16px)]">
      <div>
        <h1 className="text-[28px] font-extrabold leading-tight tracking-[-0.025em]">{tc.title}</h1>
        <p className="mt-1 text-[14px] text-heading/65">{tc.sub}</p>
      </div>
      <ul className="grid min-h-0 flex-1 gap-4 lg:grid-cols-2">
        {kurser.map((k) => {
          const lessons = k.modules.flatMap((m) => m.lessons);
          const counted = lessons.filter((l) => l.ready && !l.optional);
          const n = counted.filter((l) => done.includes(l.id)).length;
          const total = counted.length || lessons.length;
          const finished = counted.length > 0 && n >= counted.length;
          const pct = total ? Math.round((n / total) * 100) : 0;
          const next = counted.find((l) => !done.includes(l.id));
          return (
            <li key={k.slug} className={`${CARD} flex min-h-0 flex-col overflow-hidden`}>
              <div className="grid min-h-0 flex-1 place-items-center bg-[#f4f4f6] p-[clamp(12px,3vh,32px)]">
                <div className={`w-full max-w-[560px] overflow-hidden rounded-[6px] shadow-[0_10px_24px_-14px_rgba(26,15,12,.4)] ring-1 ring-[#efe6e1] ${finished ? "" : "opacity-40 grayscale"}`}>{certs[k.slug]}</div>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[var(--pf-ebe4e0)] px-5 py-4">
                <div className="min-w-[200px] flex-1">
                  <b className="block text-[16px] font-semibold">{format(tc.cardTitle, { course: k.title })}</b>
                  <span className="mt-1.5 flex items-center gap-3">
                    <span className="block h-1.5 flex-1 overflow-hidden rounded-full bg-[#ececef]">
                      <span className="block h-full rounded-full" style={{ width: `${Math.max(pct, 2)}%`, background: BAR }} />
                    </span>
                    <span className="shrink-0 text-[12.5px] tabular-nums text-heading/60">{format(tc.lessonsOf, { n, total })}</span>
                  </span>
                  <span className="mt-1 block text-[12.5px] text-heading/55">
                    {finished ? tc.finished : tc.locked}
                  </span>
                </div>
                {!finished && (
                  <Link href={next ? `/forloeb/${k.slug}/${next.key}` : `/forloeb/${k.slug}`} className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-[8px] px-4 text-[13.5px] font-semibold text-pf-white" style={{ background: ORANGE }}>
                    {n > 0 ? tc.continueCourse : tc.startCourse}<ArrowRightIcon size={14} weight="bold" />
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
