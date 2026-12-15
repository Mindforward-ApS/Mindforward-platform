"use client";

// Mine kurser på dashboardet med de nye kurser (Marco 2026-12-09): ét kort pr. modul i Forstå AI og det valgte
// værktøj, i samme kort som før, efter niveau (værktøjets "Kom godt i gang", Forstå AI 1–5, …).
import { MineKurserBoks } from "@/components/platform/oversigt/MineKurserBoks";
import type { KursusSummary } from "@/server/kurser/catalog";
import { modulerIRaekkefoelge } from "@/lib/kurser-raekkefoelge";
import { ModulFelt } from "./ModulFelt";
import { useGennemfoert } from "./kursus-fremdrift";

export function MineKurserNy({
  kurser,
  title,
  tour,
  perView,
  fit,
  slim,
}: {
  kurser: KursusSummary[];
  title?: string;
  tour?: string;
  perView?: 2 | 3;
  fit?: boolean;
  slim?: boolean;
}) {
  const done = useGennemfoert();
  const colorTool = kurser.find((k) => k.tool)?.tool ?? null;
  const cards = modulerIRaekkefoelge(kurser).map(({ kursus: k, m }) => {
    const ready = m.lessons.filter((l) => l.ready);
    const n = ready.filter((l) => done.includes(l.id)).length;
    const next = ready.find((l) => !done.includes(l.id));
    return {
      slug: `${k.slug}-${m.nr}`,
      t: `${m.nr}. ${m.title}`,
      img: "",
      done: n,
      total: ready.length || m.lessons.length,
      min: m.lessons.reduce((s, l) => s + l.minutes, 0),
      stars: 0,
      locked: false,
      href: next ? `/forloeb/${k.slug}/${next.key}` : `/forloeb/${k.slug}#modul-${m.nr}`,
      felt: <ModulFelt kursus={k.title} tool={k.tool} colorTool={colorTool} nr={m.nr} muted={ready.length === 0} className="absolute inset-0" />,
    };
  });
  return <MineKurserBoks courses={cards} title={title} tour={tour} perView={perView} fit={fit} slim={slim} />;
}
