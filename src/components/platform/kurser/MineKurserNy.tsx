"use client";

// Mine kurser på dashboardet med de nye kurser (Marco 2026-12-09): ét kort pr. modul i Forstå AI og det valgte
// værktøj, i samme kort som før, efter niveau (værktøjets "Kom godt i gang", Forstå AI 1–5, …). Nummereret efter
// pladsen i planen; moduler over de åbne niveauer står som låst.
import { MineKurserBoks } from "@/components/platform/oversigt/MineKurserBoks";
import type { KursusSummary } from "@/server/kurser/catalog";
import { modulerIRaekkefoelge } from "@/lib/kurser-raekkefoelge";
import { ModulFelt } from "./ModulFelt";
import { useGennemfoert } from "./kursus-fremdrift";
import { useLockLabel } from "./LaastSloer";
import { moduleGate, type ExamMeta } from "@/lib/kurser-eksamen";

export function MineKurserNy({
  kurser,
  title,
  tour,
  perView,
  fit,
  slim,
  maxOpen = 99,
  exams = [],
  veil = false,
  introOnly = false,
}: {
  kurser: KursusSummary[];
  title?: string;
  tour?: string;
  perView?: 2 | 3;
  fit?: boolean;
  slim?: boolean;
  /** The highest level learners can open (KURSER_AABNE_NIVEAUER); modules above it show as locked. */
  maxOpen?: number;
  /** The chosen tool's level exams: a level behind an exam not passed yet is locked too (with the veil). */
  exams?: ExamMeta[];
  /** KURSER_LAAST_SLOER: locked modules are blurred with a lock on top and cannot be clicked. */
  veil?: boolean;
  /** KURSER_KUN_INTRO: only module 1 of each course is open. */
  introOnly?: boolean;
}) {
  const done = useGennemfoert();
  const colorTool = kurser.find((k) => k.tool)?.tool ?? null;
  const lockLabel = useLockLabel(exams, done, maxOpen, introOnly);
  // Numbered by their place in the plan (FEJLLISTE 25): two courses are mixed, so their own module numbers would repeat.
  const cards = modulerIRaekkefoelge(kurser).map(({ kursus: k, m }, i) => {
    const ready = m.lessons.filter((l) => l.ready);
    const n = ready.filter((l) => done.includes(l.id)).length;
    const next = ready.find((l) => !done.includes(l.id));
    return {
      slug: `${k.slug}-${m.nr}`,
      t: `${i + 1}. ${m.title}`,
      img: "",
      done: n,
      total: ready.length || m.lessons.length,
      min: m.lessons.reduce((s, l) => s + l.minutes, 0),
      stars: 0,
      locked: moduleGate(m.nr, m.level, exams, done, maxOpen, introOnly) !== null,
      veil: veil ? lockLabel(m.nr, m.level) : null,
      href: next ? `/forloeb/${k.slug}/${next.key}` : `/forloeb/${k.slug}#modul-${m.nr}`,
      felt: <ModulFelt kursus={k.title} tool={k.tool} colorTool={colorTool} nr={m.nr} muted={ready.length === 0} className="absolute inset-0" />,
    };
  });
  return <MineKurserBoks courses={cards} title={title} tour={tour} perView={perView} fit={fit} slim={slim} />;
}
