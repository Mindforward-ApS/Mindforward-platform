"use client";

// Certifikater på Præstationer med det godkendte certifikat (V7 "Bevis") (Marco 2026-12-09, i stedet for "Dine forløb"): ét kort pr. certifikat, man kan tage,
// altså Forstå AI og kurset til det valgte værktøj. Kortet viser fremdriften mod certifikatet; et gennemført kursus
// fører til Certifikater. Samme kort som Mine kurser.
import type { ReactNode } from "react";
import { MineKurserBoks } from "@/components/platform/oversigt/MineKurserBoks";
import type { KursusSummary } from "@/server/kurser/catalog";
import { useGennemfoert } from "./kursus-fremdrift";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/client";

/** Det godkendte certifikat (V7 "Bevis") i kortets billedfelt; nedtonet, indtil kurset er gennemført (som Samling). */
function Bevis({ cert, done }: { cert: ReactNode; done: boolean }) {
  return (
    <span aria-hidden className="absolute inset-0 grid place-items-center bg-[#f4f4f6]">
      <span className={`block w-[76%] overflow-hidden rounded-[6px] shadow-[0_6px_16px_-10px_rgba(26,15,12,.35)] ring-1 ring-[#efe6e1] ${done ? "" : "opacity-35 grayscale"}`}>{cert}</span>
    </span>
  );
}

export function CertifikatBoks({ kurser, certs }: { kurser: KursusSummary[]; certs: Record<string, ReactNode> }) {
  const done = useGennemfoert();
  const t = useT().learn.certBox;
  const cards = kurser.map((k) => {
    const lessons = k.modules.flatMap((m) => m.lessons);
    const counted = lessons.filter((l) => l.ready && !l.optional);
    const n = counted.filter((l) => done.includes(l.id)).length;
    const finished = counted.length > 0 && n >= counted.length;
    return {
      slug: `certifikat-${k.slug}`,
      t: format(t.card, { course: k.title }),
      img: "",
      done: n,
      total: counted.length || lessons.length,
      min: lessons.reduce((s, l) => s + l.minutes, 0),
      stars: 0,
      locked: false,
      href: finished ? "/certifikater" : `/forloeb/${k.slug}`,
      felt: <Bevis cert={certs[k.slug]} done={finished} />,
    };
  });
  return <MineKurserBoks title={t.title} tour="pr-forloeb" fit moreHref="/certifikater" courses={cards} />;
}
