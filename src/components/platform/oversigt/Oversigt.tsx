// Oversigt (/hjem), ported 1:1 from the approved platform dashboard (mindforward-platform "/", Marco 2026-11-04;
// his "CampusHub" reference in Mindforward colours). Real data: greeting, "Fortsæt" target, Mine kurser, next
// module task, latest feedback, Fremskridt and the streak. Example data (marked "Eksempeldata"): the day calendar and
// the Øvetid split per tool (no calendar or practice-time tracking exists yet).
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, GraduationCapIcon } from "@phosphor-icons/react/dist/ssr";
import { DagPanel, type DagTask } from "./DagPanel";
import { FortsaetLaering } from "./FortsaetLaering";
import { AnbefaletTilDig, Badges, Streak as StreakKort, type Anbefalet } from "./OevOgOptjen";
import type { MineKurserCourse } from "./MineKurser";
import { getT } from "@/server/i18n/locale";
import { format, type Messages } from "@/lib/i18n";

export interface OversigtData {
  greeting: string;
  initials: string;
  /** The AI tools the learner chose at sign-up (course slugs). */
  tools: string[];
  photo: string | null;
  continueHref: string;
  today: string;
  courses: MineKurserCourse[];
  nextTask: { title: string; minutes: number; href: string } | null;
  feedback: { title: string; score: number; when: string; href: string; good: string[]; better: string[] } | null;
  progress: { total: number; done: number; started: number };
  streak: { days: number; week: boolean[] };
  recommended: Anbefalet[];
}



// With Marco's preview login the hero shows his own cut-out photo instead of the stock person (Marco 2026-11-30).
export async function Hero({ greeting, href, photo, compact, noPerson }: { greeting: string; href: string; photo: boolean; compact?: boolean; noPerson?: boolean }) {
  const to = (await getT()).app.overview;
  return (
    <div className={`relative min-h-[188px] overflow-hidden rounded-[10px] px-5 py-5 text-pf-white sm:px-[34px] sm:py-6 ${compact ? "flex flex-col justify-center !py-0" : ""}`} style={compact ? { background: "radial-gradient(120% 45% at 30% 0%, oklch(0.42 0.08 32 / 0.45), transparent 70%), linear-gradient(180deg, #2e1f1c 0%, #201613 45%, #1a0f0c 100%)" } : { background: "radial-gradient(70% 85% at 58% 108%, var(--pf-ffc46e) 0%, var(--pf-f0803a) 16%, var(--pf-e2643f) 32%, var(--pf-rgba-170-62-30-9) 52%, var(--pf-rgba-60-18-4-0) 82%), radial-gradient(45% 70% at 92% 60%, var(--pf-rgba-226-100-63-55) 0%, transparent 70%), radial-gradient(70% 90% at 25% 112%, var(--pf-rgba-226-100-63-85) 0%, var(--pf-rgba-130-38-6-45) 45%, transparent 72%), linear-gradient(180deg, var(--pf-0b0806) 0%, var(--pf-1a0d06) 45%, var(--pf-3d1606) 100%)" }}>
      {!noPerson && <Image src={photo ? "/img/hero-marco.webp" : "/img/mf-hero-wave.webp"} alt="" width={1100} height={998} priority className={`pointer-events-none absolute bottom-0 hidden h-[100%] w-auto -translate-x-1/2 sm:block ${compact ? "left-[82%]" : "left-[61%]"}`} style={{ filter: "drop-shadow(0 0 22px var(--pf-rgba-255-140-60-45))" }} />}
      {noPerson && <Image src="/img/sofia-4.webp" alt="Sofia" width={574} height={1800} className="pointer-events-none absolute right-10 top-4 hidden h-[260%] w-auto sm:block" />}
      <div className={`relative z-[2] ${compact ? "max-w-[620px]" : "max-w-[420px]"}`}>
        <p className={`text-[13px] font-medium text-pf-white/80`}>{compact ? to.weekGoal : greeting}</p>
        <h1 className={`mt-2 text-[clamp(1.75rem,5vw,2.125rem)] font-bold leading-[1.08] tracking-[-0.025em] !text-pf-white`}>{compact ? to.weekGoalTitle : to.heroTitle}</h1>
        <p className={`mt-2 max-w-[300px] text-[13px] leading-[1.5] text-pf-white/80`}>{compact ? to.weekGoalBody : to.heroBody}</p>
        {compact && <Link href={href} className="mt-3 inline-flex h-9 items-center gap-2 rounded-[8px] px-4 text-[13px] font-semibold text-white transition hover:-translate-y-px" style={{ background: "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" }}>{to.takeLesson} <ArrowRightIcon size={13} weight="bold" /></Link>}
        {!compact && <Link href={href} className="mt-4 inline-flex h-11 items-center gap-2.5 rounded-[8px] bg-pf-white px-5 text-[14px] font-semibold text-[var(--pf-111)] transition duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pf-white motion-safe:hover:-translate-y-px">{to.continueWhere} <ArrowRightIcon size={15} weight="bold" /></Link>}
      </div>
      {!compact && (<div aria-hidden className="absolute left-[42%] top-[40%] z-[2] hidden size-[108px] -rotate-[9deg] place-items-center rounded-[10px] border border-pf-white/40 bg-gradient-to-br from-pf-white/25 to-pf-white/[0.08] shadow-[0_20px_40px_rgba(0,0,0,.25),inset_0_1px_0_rgba(255,255,255,.35)] backdrop-blur-[14px] md:grid"><GraduationCapIcon size={50} weight="fill" /></div>)}
      {!compact && (<div className="absolute left-[74.6%] top-[22%] z-[2] hidden h-[172px] w-[142px] rotate-[5deg] flex-col justify-between rounded-[10px] border border-pf-white/40 bg-gradient-to-br from-pf-white/25 to-pf-white/[0.08] px-4 py-[18px] shadow-[0_20px_40px_rgba(0,0,0,.25),inset_0_1px_0_rgba(255,255,255,.35)] backdrop-blur-[14px] md:flex">
        <p className="text-[17.5px] font-medium leading-[1.32] tracking-[-0.01em]">{to.quoteA}<span className="text-[var(--pf-ffb27a)]">{to.quoteB}</span>{to.quoteC}</p>
        <div className="relative h-[3px] rounded-[3px] bg-pf-white/30"><span className="absolute inset-y-0 left-0 w-[34%] rounded-[3px] bg-pf-white" /></div>
      </div>)}
    </div>
  );
}







// The 3–5 most important things today, in order: the next lesson, the module task, fixing the latest feedback, a short
// practice, and (example) the team meeting.
function todayTasks(data: OversigtData, t: Messages["app"]["overview"]): DagTask[] {
  const lesson = data.courses.find((c) => c.next)?.next;
  const tasks: DagTask[] = [];
  if (lesson) tasks.push({ id: "lesson", title: lesson.title, meta: format(t.nextLesson, { min: lesson.minutes }), href: lesson.href });
  if (data.nextTask) tasks.push({ id: "task", title: data.nextTask.title, meta: format(t.task, { min: data.nextTask.minutes }), href: data.nextTask.href });
  if (data.feedback?.better.length) tasks.push({ id: "fix", title: format(t.fix, { title: data.feedback.title }), meta: data.feedback.better[0], href: data.feedback.href });
  tasks.push({ id: "practice", title: t.practice, meta: t.keepStreak, href: "/sandkasse" });
  tasks.push({ id: "meeting", title: t.meeting, meta: "16.00 – 17.00", href: "/beskeder", demo: true });
  return tasks.slice(0, 5);
}

export async function Oversigt({ data }: { data: OversigtData }) {
  const t = (await getT()).app;
  return (
    // Cream page background like the website (var(--pf-f7f2ee)) behind the whole dashboard, so the white cards stand out
    // with a clear edge, and the cards fill the full width (Marco 2026-11-02).
    // xl: two columns (Marco 2026-11-30): the cards on the left, the day panel (profile, calendar, today's tasks) on the right,
    // both filling the window from under the top bar to the bottom.
    <div data-pf-cream data-pf-fill data-pf-dagpanel className="flex flex-col gap-4 xl:grid xl:grid-cols-[minmax(0,1fr)_320px]">
      {/* Left column, top to bottom (Marco 2026-11-30, after his reference): hero, Fortsæt læringen, Øv og optjen, Anbefalet til dig. */}
      <div className="flex min-w-0 flex-col gap-4">
        {/* Fixed sizes on every screen (Marco 2026-11-30): the cards never grow or shrink with the window. */}
        <section className="h-[188px] shrink-0 [&>*]:h-full [&>*]:min-h-0"><Hero greeting={data.greeting} href={data.continueHref} photo={data.photo === "/img/profil-marco.webp"} /></section>
        <div className="min-h-[240px] min-w-0 shrink-0 [&>*]:h-full"><FortsaetLaering courses={data.courses} tools={data.tools} /></div>
        <section className="min-w-0">
          <h2 className="text-[18px] font-semibold tracking-[-0.01em] text-heading">{t.practiceAndEarn.title}</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2"><StreakKort days={data.streak.days} week={data.streak.week} /><Badges /></div>
        </section>
        <AnbefaletTilDig items={data.recommended} />
      </div>
      {/* Keeps the right column free; the panel itself is fixed to the window edge on wide screens. */}
      <div aria-hidden className="hidden xl:block" />
      <DagPanel greeting={data.greeting} initials={data.initials} photo={data.photo} tasks={todayTasks(data, t.overview)} />
    </div>
  );
}
