"use client";

// Mine kurser på dashboardet med de nye kurser (Marco 2026-12-09): ét kort pr. modul i Forstå AI og det valgte
// værktøj, i samme kort som før. Moduler, man er i gang med, står først.
import { MineKurserBoks } from "@/components/platform/oversigt/MineKurserBoks";
import type { KursusSummary } from "@/server/kurser/catalog";
import { ModulFelt } from "./ModulFelt";
import { useGennemfoert } from "./kursus-fremdrift";

export function MineKurserNy({ kurser, title, tour, perView, fit }: { kurser: KursusSummary[]; title?: string; tour?: string; perView?: 2 | 3; fit?: boolean }) {
  const done = useGennemfoert();
  const cards = kurser
    .flatMap((k) =>
      k.modules.map((m) => {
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
          felt: <ModulFelt kursus={k.title} tool={k.tool} nr={m.nr} muted={ready.length === 0} className="absolute inset-0" />,
          started: n > 0 && n < ready.length,
        };
      }),
    )
    .sort((a, b) => Number(b.started) - Number(a.started));
  return <MineKurserBoks courses={cards} title={title} tour={tour} perView={perView} fit={fit} />;
}
