"use client";

// Certifikater på Præstationer (Marco 2026-12-09, i stedet for "Dine forløb"): ét kort pr. certifikat, man kan tage,
// altså Forstå AI og kurset til det valgte værktøj. Kortet viser fremdriften mod certifikatet; et gennemført kursus
// fører til Mine certifikater. Samme kort som Mine kurser.
import { MineKurserBoks } from "@/components/platform/oversigt/MineKurserBoks";
import type { KursusSummary } from "@/server/kurser/catalog";
import { useGennemfoert } from "./kursus-fremdrift";

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";

/** Et lille kursusbevis: lyst papir, kursets navn og et orange segl. */
function Bevis({ title, done }: { title: string; done: boolean }) {
  return (
    <span aria-hidden className="absolute inset-0 grid place-items-center bg-[#f4f4f6]">
      <span className={`relative flex h-[78%] w-[70%] flex-col items-center justify-center gap-1 rounded-[6px] border border-[#e6e1dd] bg-[#fffdfb] shadow-[0_6px_16px_-10px_rgba(26,15,12,.35)] ${done ? "" : "opacity-70"}`}>
        <span className="text-[9px] font-semibold tracking-[0.14em] text-[#141416]/50 uppercase">Kursusbevis</span>
        <span className="text-[15px] leading-tight font-bold tracking-[-0.01em] text-[#141416]">{title}</span>
        <span className="mt-1 h-px w-1/2 bg-[#141416]/15" />
        <span className="absolute -right-2.5 -bottom-2.5 grid size-9 place-items-center rounded-full text-[10px] font-bold text-white shadow" style={{ background: ORANGE }}>
          MF
        </span>
      </span>
    </span>
  );
}

export function CertifikatBoks({ kurser }: { kurser: KursusSummary[] }) {
  const done = useGennemfoert();
  const cards = kurser.map((k) => {
    const lessons = k.modules.flatMap((m) => m.lessons);
    const counted = lessons.filter((l) => l.ready && !l.optional);
    const n = counted.filter((l) => done.includes(l.id)).length;
    const finished = counted.length > 0 && n >= counted.length;
    return {
      slug: `certifikat-${k.slug}`,
      t: `Certifikat: ${k.title}`,
      img: "",
      done: n,
      total: counted.length || lessons.length,
      min: lessons.reduce((s, l) => s + l.minutes, 0),
      stars: 0,
      locked: false,
      href: finished ? "/certifikater" : `/forloeb/${k.slug}`,
      felt: <Bevis title={k.title} done={finished} />,
    };
  });
  return <MineKurserBoks title="Certifikater" tour="pr-forloeb" fit moreHref="/certifikater" courses={cards} />;
}
