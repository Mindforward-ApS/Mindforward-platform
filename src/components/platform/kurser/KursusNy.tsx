"use client";

// Et kursus (/forloeb/<slug>, Marco 2026-12-09): overskrift med fremdrift, derunder modulerne med deres lektioner.
// Lektioner, der ikke er skrevet endnu (Claude og Copilot), står med "Kommer snart" og det, man lærer.
import Link from "next/link";
import { ArrowLeftIcon, CheckIcon, ClockIcon } from "@phosphor-icons/react";
import type { KursusSummary } from "@/server/kurser/catalog";
import { ModulFelt } from "./ModulFelt";
import { useGennemfoert } from "./kursus-fremdrift";

const BAR = "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";

export function KursusNy({ k, colorTool = null }: { k: KursusSummary; colorTool?: KursusSummary["tool"] }) {
  const done = useGennemfoert();
  const lessons = k.modules.flatMap((m) => m.lessons);
  const ready = lessons.filter((l) => l.ready);
  const n = ready.filter((l) => done.includes(l.id)).length;
  const p = ready.length ? Math.round((n / ready.length) * 100) : 0;
  const minutes = lessons.reduce((s, l) => s + l.minutes, 0);
  const next = ready.find((l) => !done.includes(l.id));

  return (
    <div className="flex flex-col gap-4 text-heading pt-2 lg:-mb-6 lg:-ml-3 lg:h-[calc(100svh-72px-0.5rem)]">
      <header className="flex shrink-0 flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <Link href="/forloeb" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-heading/60 hover:text-heading">
            <ArrowLeftIcon size={13} weight="bold" /> Kurser
          </Link>
          <h1 className="mt-1 text-[26px] leading-tight font-semibold tracking-[-0.02em]">{k.title}</h1>
          <p className="mt-0.5 text-[14px] text-heading/65">
            {k.subtitle} {k.modules.length} moduler · {lessons.length} lektioner · ca. {Math.round(minutes / 60)} timer
          </p>
        </div>
        {k.status === "klar" ? (
          <div className="flex w-full max-w-[360px] items-center gap-4">
            <span className="block h-2 flex-1 overflow-hidden rounded-full bg-[#141416]/[0.07]">
              <span className="block h-full rounded-full" style={{ background: BAR, width: `${Math.max(p, 2)}%` }} />
            </span>
            <span className="shrink-0 text-[13px] font-semibold tabular-nums">{p}% gennemført</span>
            {next && (
              <Link href={`/forloeb/${k.slug}/${next.key}`} className="inline-flex h-9 shrink-0 items-center rounded-[10px] px-4 text-[13px] font-semibold text-white" style={{ background: "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" }}>
                {n ? "Fortsæt" : "Start"}
              </Link>
            )}
          </div>
        ) : (
          <span className="rounded-full bg-[#141416]/[0.06] px-3 py-1.5 text-[12.5px] font-semibold text-heading/70">Lektionerne kommer snart. Her er indholdet.</span>
        )}
      </header>

      <ol className="grid min-h-0 flex-1 content-start gap-3 overflow-y-auto pb-2 [scrollbar-width:none] lg:grid-cols-2">
        {k.modules.map((m) => (
          <li key={m.nr} id={`modul-${m.nr}`} className="rounded-[10px] border border-[#e6e6e9] bg-pf-white p-3">
            <div className="flex items-center gap-4">
              <ModulFelt kursus={k.title} tool={k.tool} colorTool={colorTool} nr={m.nr} muted={!m.lessons.some((l) => l.ready)} className="aspect-[16/9] w-[132px] shrink-0 rounded-[10px]" />
              <div className="min-w-0">
                <span className="block text-[12px] font-semibold text-heading/55">
                  Modul {m.nr} · Niveau {m.level}
                </span>
                <h2 className="text-[17px] leading-tight font-semibold">{m.title}</h2>
                <p className="mt-0.5 text-[13px] text-heading/65">{m.subtitle}</p>
              </div>
            </div>
            <ul className="mt-3 divide-y divide-[#f0f0f2]">
              {m.lessons.map((l) => {
                const isDone = done.includes(l.id);
                const row = (
                  <>
                    <span className={`grid size-7 shrink-0 place-items-center rounded-full text-[12px] font-semibold ${isDone ? "bg-[#e8f6ee] text-[#2f7a4f]" : "bg-[#f4f4f6] text-heading/70"}`}>{isDone ? <CheckIcon size={13} weight="bold" /> : l.nr}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[14px] font-semibold">{l.title}</span>
                      {!l.ready && <span className="block truncate text-[12.5px] text-heading/55">{l.goal}</span>}
                    </span>
                    {l.optional && <span className="shrink-0 rounded-full bg-[#141416]/[0.06] px-2 py-0.5 text-[11.5px] font-semibold text-heading/70">Tilvalg</span>}
                    {l.ready ? (
                      <span className="inline-flex shrink-0 items-center gap-1 text-[12.5px] text-heading/55">
                        <ClockIcon size={13} /> {l.minutes} min
                      </span>
                    ) : (
                      <span className="shrink-0 text-[12px] font-semibold text-heading/45">Kommer snart</span>
                    )}
                  </>
                );
                return (
                  <li key={l.id}>
                    {l.ready ? (
                      <Link href={`/forloeb/${k.slug}/${l.key}`} className="flex items-center gap-3 rounded-[10px] px-1.5 py-2 hover:bg-[#f7f7f8]">
                        {row}
                      </Link>
                    ) : (
                      <div className="flex items-center gap-3 px-1.5 py-2">{row}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
