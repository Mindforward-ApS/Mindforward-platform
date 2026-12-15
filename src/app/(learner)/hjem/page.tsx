import type { Metadata } from "next";
import { Suspense } from "react";
import { MineKurserNy } from "@/components/platform/kurser/MineKurserNy";
import { chosenTool, summary, visibleKurser } from "@/server/kurser/catalog";
import { Laeringstid } from "@/components/platform/oversigt/Laeringstid";
import { TilDig } from "@/components/platform/oversigt/TilDig";
import { SofiaKort } from "@/components/platform/oversigt/SofiaKort";
import { Vaerktoejer } from "@/components/platform/oversigt/Vaerktoejer";
import { StreakKort } from "@/components/platform/oversigt/StreakKort";
import { demoStreak } from "@/components/platform/demo-data";
import { db } from "@/server/db";
import { activityStreak } from "@/server/platform/views";
import { DashboardExtras } from "@/components/platform/gamification/DashboardExtras";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { getT } from "@/server/i18n/locale";
import { format } from "@/lib/i18n";
import { getLocale } from "@/server/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getT()).app.nav.dashboard };
}


// Dashboard (Marco 2026-12-02 reference; 2026-12-06: no greeting, the Fortsæt lektion card replaced by the Miwa chat
// card): Miwa chat card, then Din læringsplan and Til dig side by side. "Til dig" is example content.
async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/hjem");
  const t = (await getT()).app;
  const ty = t.forYou;
  // Real streak when there is one, otherwise the shared example (same as the top bar and Præstationer).
  const real = await activityStreak(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId }).catch(() => null);
  const { streak, week } = real?.streak ? real : demoStreak;

  const tool = await chosenTool(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId });
  const org = await db().organization.findUnique({ where: { id: ctx.membership.organizationId }, select: { type: true } });
  const isBusiness = org?.type === "BUSINESS";
  const firstName = ctx.user.name.split(/\s+/)[0] ?? "";
  // Sofia-kortet peger på første lektion i det første kursus (fremdriften i de nye kurser ligger i browseren indtil videre).
  const k0 = visibleKurser(tool, (await getLocale()))[0]!;
  const l0 = k0.modules[0]!.lessons[0]!;
  const first = { course: k0.title, title: l0.title, nr: l0.nr, total: k0.modules.reduce((s, m) => s + m.lessons.length, 0), href: `/forloeb/${k0.slug}/${l0.nr.replace(".", "-")}` };

  // Never scrolls (Marco): the page fills the window; the hero takes what is left and shrinks on short screens.
  return (
    <div data-pf-cream data-pf-dash className="flex flex-col gap-[clamp(10px,2.2vh,20px)] pt-2 text-heading lg:-mb-6 lg:-ml-3 lg:h-[calc(100svh-72px-0.5rem)]">
      {/* Two columns that each fill the window (Marco 2026-12-10: Mine kurser lower, more room for Mød Sofia so her
          answers can be read). Left: Mød Sofia takes all free height, then Mine kurser and Værktøjer. Right: Læringstid,
          the streak and I dag, where Dagens øvelse takes the free height. Both columns end at the same line. */}
      <div className="grid gap-5 lg:min-h-0 lg:flex-1 lg:grid-cols-[1.75fr_1fr] lg:pb-[clamp(8px,1.6vh,16px)]">
        <div className="flex min-w-0 flex-col gap-[clamp(10px,2.2vh,20px)] lg:min-h-0">
          <div data-tour="miwa-kort" className="min-h-[170px] lg:min-h-[170px] lg:flex-1"><SofiaKort name={(ctx.user.name || "").split(/\s+/)[0] ?? ""} k={{ course: first.course, done: 0, total: first.total, nextTitle: first.title, nextHref: first.href, weekMinutes: 145 }} /></div>
          {/* Mine kurser: low cards with the picture on the left (Marco 2026-12-10). */}
          {/* Mine kurser: whole 16:9 pictures (nothing cut off); Mød Sofia takes the spare height, so there are no gaps. */}
          <div className="flex min-w-0 shrink-0">
            <MineKurserNy slim fit title={t.dashboard.learningPlan} kurser={visibleKurser(tool, (await getLocale())).map(summary)} />
          </div>
          <div className="min-w-0 shrink-0">
            <Vaerktoejer />
          </div>
        </div>

        {/* Right column: Læringstid, streak and Til dig */}
        <section data-miwa-cover className="flex min-h-0 flex-col lg:border-l lg:border-[#141416]/10 lg:pl-5">
          {/* Learning time per week, above the streak and Til dig (Marco 2026-12-06); the same height as before; Til dig takes the free height with as many messages as fit (Marco 2026-12-10). */}
          <div className="mb-[clamp(10px,2.2vh,20px)] hidden h-[clamp(140px,calc(100svh-600px),280px)] min-w-0 shrink-0 lg:block"><Laeringstid /></div>
          {/* Streak in full size under Læringstid; I dag moves down under it (Marco 2026-12-07). */}
          <div className="mb-[clamp(10px,2vh,20px)] hidden lg:block"><StreakKort streak={streak} week={week} /></div>
          <h2 className="text-[22px] font-extrabold tracking-[-0.02em]">{ty.title}</h2>
          <div className="mt-[clamp(6px,1.3vh,12px)] flex min-h-0 flex-1 flex-col gap-[clamp(6px,1.3vh,12px)]">
            {/* Til dig (Marco 2026-12-10, replaces Dagens øvelse, Fra din leder and the time saver card): one list of
                what needs you now. Example rows until skub and the week goal run on real data. */}
            <TilDig max={4}
              rows={[
                { key: "skub", ...ty.nudge, isNew: true, detail: format(ty.nudge.detail, { name: firstName }) },
                { key: "uge", ...ty.week, href: first.href },
                { key: "oevelse", ...ty.exercise, href: "/sandkasse" },
                { key: "tildelt", ...ty.assigned, href: "/forloeb/forstaa-ai" },
                { key: "sofia", ...ty.sofia },
                { key: "playbook", ...ty.playbook, href: "/playbook" },
              ]}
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
