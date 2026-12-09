import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { MineKurserNy } from "@/components/platform/kurser/MineKurserNy";
import { chosenTool, summary, visibleKurser } from "@/server/kurser/catalog";
import { Laeringstid } from "@/components/platform/oversigt/Laeringstid";
import { SofiaKort } from "@/components/platform/oversigt/SofiaKort";
import { Vaerktoejer } from "@/components/platform/oversigt/Vaerktoejer";
import { StreakKort } from "@/components/platform/oversigt/StreakKort";
import { demoStreak } from "@/components/platform/demo-data";
import { db } from "@/server/db";
import { activityStreak } from "@/server/platform/views";
import { DashboardExtras } from "@/components/platform/gamification/DashboardExtras";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";

export const metadata: Metadata = { title: "Dashboard" };

const CARD = "rounded-[18px] border border-[var(--pf-ebe4e0)] bg-pf-white";
// Secondary button (Marco 2026-12-09: "hænger ikke sammen"): like the arrows and the Værktøjer switch, white with a thin
// grey edge, dark text, 8 px corners. Orange is kept for the one main action.
const OUTLINE = "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3 text-[13px] font-semibold text-[#141416] transition hover:border-[#141416]/25 hover:bg-[#f7f7f8]";

// Dashboard (Marco 2026-12-02 reference; 2026-12-06: no greeting, the Fortsæt lektion card replaced by the Miwa chat
// card): Miwa chat card, then Mine kurser and I dag side by side. Course data = the example courses on Kurser; "Fra din leder" is example content.
async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/hjem");
  // Real streak when there is one, otherwise the shared example (same as the top bar and Præstationer).
  const real = await activityStreak(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId }).catch(() => null);
  const { streak, week } = real?.streak ? real : demoStreak;

  const tool = await chosenTool(db(), { userId: ctx.user.id, organizationId: ctx.membership.organizationId });
  // Sofia-kortet peger på første lektion i det første kursus (fremdriften i de nye kurser ligger i browseren indtil videre).
  const k0 = visibleKurser(tool)[0]!;
  const l0 = k0.modules[0]!.lessons[0]!;
  const first = { course: k0.title, title: l0.title, nr: l0.nr, total: k0.modules.reduce((s, m) => s + m.lessons.length, 0), href: `/forloeb/${k0.slug}/${l0.nr.replace(".", "-")}` };

  // Never scrolls (Marco): the page fills the window; the hero takes what is left and shrinks on short screens.
  return (
    <div data-pf-cream data-pf-dash className="flex flex-col gap-[clamp(10px,2.2vh,20px)] pt-2 text-heading lg:-mb-6 lg:-ml-3 lg:h-[calc(100svh-72px-0.5rem)]">
      {/* Mød Sofia in the left half, where the "Fortsæt lektion" card was; she answers in the card (Marco 2026-12-06).
          weekMinutes = this week's example total in Læringstid. */}
      <div className="grid min-h-[140px] flex-[1000_1_0%] gap-5 lg:max-h-[250px] lg:grid-cols-[1.75fr_1fr]">
        <div data-tour="miwa-kort" className="min-h-[150px]"><SofiaKort k={{ course: first.course, done: 0, total: first.total, nextTitle: first.title, nextHref: first.href, weekMinutes: 145 }} /></div>
        {/* Learning time per week, beside the Miwa card and above I dag (Marco 2026-12-06). */}
        <div className="hidden min-h-[150px] min-w-0 lg:block lg:pl-5"><Laeringstid /></div>
      </div>

      {/* One grid for both columns (Marco 2026-12-09, no jump on load): left = Mine kurser, a free row, Værktøjer and a
          free row of the same height (Mine kurser → Værktøjer = Værktøjer → bottom, Marco 2026-12-06). I dag spans the
          first three rows, so it ends exactly level with Værktøjer, and Dagens øvelse takes the free height. */}
      <div className="grid flex-[1_0_auto] gap-5 lg:grid-cols-[1.75fr_1fr] lg:grid-rows-[auto_minmax(20px,1fr)_auto_minmax(20px,1fr)] lg:gap-y-0">
        {/* Mine kurser: one box with arrows, two course cards per view (Marco 2026-12-06 reference, no book icon). */}
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          <MineKurserNy kurser={visibleKurser(tool).map(summary)} />
        </div>
        <div className="min-w-0 lg:col-start-1 lg:row-start-3">
          <Vaerktoejer />
        </div>

        {/* I dag */}
        <section className="flex min-h-0 flex-col lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:border-l lg:border-[#141416]/10 lg:pl-5">
          {/* Streak in full size under Læringstid; I dag moves down under it (Marco 2026-12-07). */}
          <div className="mb-[clamp(10px,2vh,20px)] hidden lg:block"><StreakKort streak={streak} week={week} /></div>
          <h2 className="text-[22px] font-extrabold tracking-[-0.02em]">I dag</h2>
          <div className="mt-[clamp(6px,1.3vh,12px)] flex min-h-0 flex-1 flex-col gap-[clamp(6px,1.3vh,12px)]">
            {/* Dagens øvelse fills the free height in the column, so there is no gap at the bottom (Marco 2026-12-09). */}
            <div data-tour="dagens-oevelse" className={`${CARD} flex min-h-0 flex-1 items-center gap-x-4 p-3`}>
              <span className="relative aspect-[124/72] w-[clamp(96px,9vw,160px)] shrink-0 self-center overflow-hidden rounded-[12px] [@media(max-height:800px)]:hidden"><Image src="/img/kort-mails.webp" alt="" fill sizes="160px" className="object-cover" /></span>
              <span className="min-w-[150px] flex-1 self-center leading-tight"><b className="block text-[18px] font-semibold">Dagens øvelse</b><span className="mt-1 block text-[13.5px] text-heading/70">Forbedr en kundemail med AI</span></span>
            </div>
            <div data-tour="fra-leder" className={`${CARD} flex flex-wrap items-center gap-x-4 gap-y-2 p-4`}>
              <span className="min-w-[180px] flex-1 leading-tight"><b className="block text-[18px] font-semibold">Fra din leder</b><b className="mt-1 block text-[14.5px]">Gennemfør lektion {first.nr} i {first.course}</b><span className="mt-0.5 block text-[13px] text-heading/65">En del af jeres AI-kompetenceforløb for teamet.</span></span>
              <Link href={first.href} className={OUTLINE}>Inden fredag</Link>
            </div>
            {/* Gamification v1: Miwa's review question (when due) and the time saver. */}
            <div data-gami className="contents"><DashboardExtras /></div>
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
