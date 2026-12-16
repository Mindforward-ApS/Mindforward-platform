import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon, LockSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { format } from "@/lib/i18n/client";
import { getT } from "@/server/i18n/locale";

// A lesson on a level that is not open yet (Marco 2026-12-14): a calm note with the way forward, never a dead end.
// Either an earlier level's exam must be passed first, or the level is not opened yet ("Åbner snart").

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";

/** `moduleOnly`: locked because only the intro module is open (KURSER_KUN_INTRO), not because of the level. */
export async function NiveauLaast({ title, level, course, exam, moduleOnly = false }: { title: string; level: number; course: { title: string; href: string }; exam: { level: number; href: string } | null; moduleOnly?: boolean }) {
  const t = (await getT()).learn.levelLocked;
  return (
    <div className="flex flex-col gap-3 pt-2 text-heading lg:-ml-3">
      <section className="max-w-[640px] rounded-[10px] border bg-pf-white p-6" style={{ borderColor: "var(--pf-ebe4e0)" }} data-testid="niveau-laast">
        <span aria-hidden className="grid size-11 place-items-center rounded-full bg-[#f4f4f6] text-heading/70">
          <LockSimpleIcon size={20} weight="bold" />
        </span>
        <h1 className="mt-4 text-[24px] leading-tight font-semibold tracking-[-0.02em]">{title}</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-heading/75">
          {moduleOnly ? t.moduleSoon : exam ? format(t.examFirst, { level, exam: exam.level }) : format(t.soon, { level })}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link href={course.href} className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-4 text-[13.5px] font-semibold transition hover:border-[#141416]/30">
            <ArrowLeftIcon size={15} weight="bold" aria-hidden />
            {course.title}
          </Link>
          {exam && (
            <Link href={exam.href} className="inline-flex h-10 items-center gap-2 rounded-[8px] px-5 text-[13.5px] font-semibold text-pf-white hover:brightness-105" style={{ background: ORANGE }}>
              {format(t.toExam, { level: exam.level })}
              <ArrowRightIcon size={15} weight="bold" aria-hidden />
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
