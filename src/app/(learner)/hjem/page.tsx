import type { Metadata } from "next";
import { Suspense } from "react";
import { MineKurserNy } from "@/components/platform/kurser/MineKurserNy";
import { chosenTool, summary, visibleKurser } from "@/server/kurser/catalog";
import { Laeringstid } from "@/components/platform/oversigt/Laeringstid";
import { TilDig } from "@/components/platform/oversigt/TilDig";
import { SofiaKort } from "@/components/platform/oversigt/SofiaKort";
import { Vaerktoejer } from "@/components/platform/oversigt/Vaerktoejer";
import { StreakKort } from "@/components/platform/oversigt/StreakKort";
import { db } from "@/server/db";
import { activityStreak } from "@/server/platform/views";
import { DashboardExtras } from "@/components/platform/gamification/DashboardExtras";
import { redirect } from "next/navigation";
import { requireActiveMembership } from "@/server/auth/authz";
import { needsOnboarding } from "@/server/onboarding/service";
import { PREVIEW_DEMO_EMAIL } from "@/lib/avatar";
import { guardPage } from "@/server/auth/page-guard";
import { getT } from "@/server/i18n/locale";
import { format } from "@/lib/i18n";
import { getLocale } from "@/server/i18n/locale";
import { dashboardKurser } from "@/server/kurser/oversigt";
import type { TilDigRow } from "@/components/platform/oversigt/TilDig";
import { EXAM_MINUTES } from "@/lib/kurser-eksamen";
import { examMetas, introOnly, lockedVeil, openLevels } from "@/server/kurser/eksamen";
import { getAdoption } from "@/server/adoption/service";
import { showAdoptionRow } from "@/lib/adoption-step";
import { AdoptionRow } from "@/components/platform/oversigt/AdoptionRow";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getT()).app.nav.dashboard };
}


// Dashboard (Marco 2026-12-02 reference; 2026-12-06: no greeting, the Fortsæt lektion card replaced by the Sofia chat
// card): Sofia chat card, then Din læringsplan and Til dig side by side. Everything is the learner's real data
// (Marco 2026-12-15: no example content for real users).
async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/hjem");
  const owner = { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
  // Independent reads in one round trip (speed, 2026-12-16).
  const [m, onboardingOpen, streakRow, tool, org, locale] = await Promise.all([
    getT(),
    // An unfinished onboarding continues where it stopped (audit 15 Dec: half-done sign-ups ended on the dashboard).
    // (Not for the preview demo user, who goes straight in on preview deployments.)
    ctx.user.email !== PREVIEW_DEMO_EMAIL ? needsOnboarding(db(), owner) : false,
    // Real streak (0 and no flames when there is no activity yet).
    activityStreak(db(), owner).catch(() => null),
    chosenTool(db(), owner),
    db().organization.findUnique({ where: { id: ctx.membership.organizationId }, select: { type: true } }),
    getLocale(),
  ]);
  if (onboardingOpen) redirect("/kom-i-gang?trin=tilgaengelighed");
  const t = m.app;
  const ty = t.forYou;
  const { streak, week } = streakRow ?? { streak: 0, week: Array<boolean>(7).fill(false) };
  const isBusiness = org?.type === "BUSINESS";
  // Learning time, next lesson, a ready exam and progress from the database (the new courses); the weekly AI check-in
  // (companies only, Marco 2026-12-16) at the same time — it is first in Til dig until this week's answers are in.
  const [mine, adoption] = await Promise.all([
    dashboardKurser(db(), owner, tool, locale),
    isBusiness ? getAdoption(db(), owner.userId, owner.organizationId).catch(() => null) : null,
  ]);
  const k0 = visibleKurser(tool, locale)[0]!;
  const nextHref = mine.next?.href ?? `/forloeb/${k0.slug}`;
  // Til dig: only real rows. Skub and the week goal have no data yet, so they are not shown.
  const rows: TilDigRow[] = [
    ...(adoption && showAdoptionRow(isBusiness, adoption) ? [{ key: "ai-tjek", title: "", when: "", node: <AdoptionRow a={adoption} /> }] : []),
    ...(mine.exam ? [{ key: "eksamen", title: ty.exam.title, detail: format(ty.exam.detail, { cert: mine.exam.cert }), when: format(t.common.m, { m: EXAM_MINUTES }), href: mine.exam.href, isNew: true }] : []),
    ...(mine.next ? [{ key: "lektion", title: ty.nextLesson.title, detail: format(ty.nextLesson.detail, { title: mine.next.title, course: mine.next.course }), when: format(t.common.m, { m: mine.next.minutes }), href: mine.next.href }] : []),
  ];

  // Never scrolls (Marco): the page fills the window; the hero takes what is left and shrinks on short screens.
  return (
    <div data-pf-cream data-pf-dash className="flex flex-col gap-[clamp(10px,2.2vh,20px)] pt-2 text-heading lg:-mb-6 lg:-ml-3 lg:h-[calc(100svh-72px-0.5rem)]">
      {/* Two columns that each fill the window (Marco 2026-12-10: Mine kurser lower, more room for Mød Sofia so her
          answers can be read). Left: Mød Sofia takes all free height, then Mine kurser and Værktøjer. Right: Læringstid,
          the streak and I dag, where Dagens øvelse takes the free height. Both columns end at the same line. */}
      <div className="grid gap-5 lg:min-h-0 lg:flex-1 lg:grid-cols-[1.75fr_1fr] lg:pb-[clamp(8px,1.6vh,16px)]">
        <div className="flex min-w-0 flex-col gap-[clamp(10px,2.2vh,20px)] lg:min-h-0">
          <div data-tour="miwa-kort" className="min-h-[170px] lg:min-h-[170px] lg:flex-1"><SofiaKort name={(ctx.user.name || "").split(/\s+/)[0] ?? ""} k={{ course: mine.next?.course ?? k0.title, done: mine.done, total: mine.total, nextTitle: mine.next?.title ?? null, nextHref, weekMinutes: mine.weekMinutes }} /></div>
          {/* Mine kurser: low cards with the picture on the left (Marco 2026-12-10). */}
          {/* Mine kurser: whole 16:9 pictures (nothing cut off); Mød Sofia takes the spare height, so there are no gaps. */}
          <div className="flex min-w-0 shrink-0">
            <MineKurserNy slim fit title={t.dashboard.learningPlan} kurser={visibleKurser(tool, locale).map(summary)} maxOpen={openLevels()} exams={tool ? examMetas(tool, locale) : []} veil={lockedVeil()} introOnly={introOnly()} />
          </div>
          <div className="min-w-0 shrink-0">
            <Vaerktoejer />
          </div>
        </div>

        {/* Right column: Læringstid, streak and Til dig */}
        <section data-miwa-cover className="flex min-h-0 flex-col lg:border-l lg:border-[#141416]/10 lg:pl-5">
          {/* Learning time per week, above the streak and Til dig (Marco 2026-12-06); the same height as before; Til dig takes the free height with as many messages as fit (Marco 2026-12-10). */}
          <div className="mb-[clamp(10px,2.2vh,20px)] hidden h-[clamp(140px,calc(100svh-600px),280px)] min-w-0 shrink-0 lg:block"><Laeringstid days={mine.days} today={mine.today} /></div>
          {/* Streak in full size under Læringstid; I dag moves down under it (Marco 2026-12-07). */}
          <div className="mb-[clamp(10px,2vh,20px)] hidden lg:block"><StreakKort streak={streak} week={week} /></div>
          <h2 className="text-[22px] font-extrabold tracking-[-0.02em]">{ty.title}</h2>
          <div className="mt-[clamp(6px,1.3vh,12px)] flex min-h-0 flex-1 flex-col gap-[clamp(6px,1.3vh,12px)]">
            {/* Til dig (Marco 2026-12-10, replaces Dagens øvelse, Fra din leder and the time saver card): one list of
                what needs you now, from real data only. */}
            <TilDig max={4} rows={rows}
              empty={<p className="text-[13.5px] leading-snug text-heading/70">{ty.upToDate}</p>}
            />
            {/* Gamification v1: Sofia's review question (when due); the time saver only for personal accounts. */}
            <div data-gami className="contents"><DashboardExtras saver={!isBusiness} /></div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense>
      <Content />
    </Suspense>
  );
}
