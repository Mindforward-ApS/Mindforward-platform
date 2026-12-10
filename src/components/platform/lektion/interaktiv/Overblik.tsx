"use client";

// Course overview (spec 2026-12-01, screen 10): the module's lessons with status Gennemført (all blocks visited) and
// Løst (all exercises solved). Same look as Kurser: brown card on top, white cards below.
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@phosphor-icons/react";
import { LEKTIONER, store, useStore } from "./store";
import { BAR, BROWN, CARD, ORANGE } from "./ui";

export function Overblik() {
  const status = useStore(() => store.status(), {});
  const real = LEKTIONER.filter((l) => l.href);
  const done = real.filter((l) => status[l.slug]?.gennemfoert).length;
  const solved = real.filter((l) => status[l.slug]?.loest).length;
  const next = real.find((l) => !status[l.slug]?.gennemfoert) ?? real[0];

  return (
    <div className="flex flex-col gap-3.5 text-heading">
      <section className="relative flex flex-wrap items-center justify-between gap-6 overflow-hidden rounded-[10px] p-7 text-pf-white" style={{ background: BROWN }}>
        <div>
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#FFC542]">ChatGPT · Modul 1</p>
          <h1 className="mt-1 text-[28px] font-extrabold tracking-[-0.02em]" style={{ color: "#fff" }}>Kom godt i gang med prompts</h1>
          <p className="mt-1 text-[14px] text-pf-white/70">{done} af {real.length} lektioner gennemført · {solved} løst</p>
          <span className="mt-3 block h-2 w-[320px] max-w-full overflow-hidden rounded-full bg-pf-white/15"><span className="block h-full rounded-full" style={{ width: `${(done / real.length) * 100}%`, background: BAR }} /></span>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/lektion/projekt" className="inline-flex h-11 items-center rounded-[8px] border border-pf-white/30 px-5 text-[14px] font-semibold text-pf-white hover:bg-pf-white/10">Mit projekt og min kontekst</Link>
          <Link href={next.href} className="inline-flex h-11 items-center gap-2 rounded-[8px] px-6 text-[14px] font-semibold text-pf-white" style={{ background: ORANGE }}>{done === real.length ? "Gennemgå igen" : `${done === 0 ? "Start" : "Fortsæt"}: Lektion ${next.nr}`}<ArrowRightIcon size={15} weight="bold" /></Link>
        </div>
      </section>

      <section className={`${CARD} divide-y divide-[#f0f0f2]`}>
        {LEKTIONER.map((l) => {
          const s = status[l.slug] ?? {};
          const row = (
            <>
              <span className={`grid size-9 shrink-0 place-items-center rounded-full text-[13px] font-bold ${s.gennemfoert ? "text-pf-white" : "border border-[#141416]/20"}`} style={s.gennemfoert ? { background: ORANGE } : undefined}>{s.gennemfoert ? <CheckIcon size={15} weight="bold" /> : l.nr}</span>
              <span className="min-w-0 flex-1 leading-tight"><b className={`block text-[15px] ${l.href ? "" : "text-heading/45"}`}>Lektion {l.nr}: {l.titel}</b><span className="mt-0.5 block text-[12.5px] text-heading/55">{l.type}{l.href ? ` · ca. ${l.min} min` : ""}</span></span>
              <span className="flex shrink-0 gap-1.5">
                {s.gennemfoert && <span className="rounded-full bg-[#f0f0f2] px-2.5 py-0.5 text-[12px] font-semibold text-heading/75">Gennemført</span>}
                {s.loest && <span className="rounded-full bg-[#fff1c2] px-2.5 py-0.5 text-[12px] font-bold text-[#7a5600]">Løst</span>}
              </span>
            </>
          );
          return <div key={l.slug}>{l.href ? <Link href={l.href} className="flex items-center gap-4 px-5 py-4 transition hover:bg-[#f7f7f8]">{row}</Link> : <div className="flex items-center gap-4 px-5 py-4">{row}</div>}</div>;
        })}
      </section>
    </div>
  );
}
