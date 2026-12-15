import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { PF_BTN, PF_BTN_WHITE, PF_CARD, PF_ORANGE, ProfileShell } from "@/components/profile/profile-shell";
import type { DemoPanelData } from "@/components/profile/demo-panel";
import { RecommendationList, type RecommendationCard } from "@/components/profile/recommendation-list";
import { format, intlTag } from "@/lib/i18n";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { canRunDemo } from "@/server/connectors/demo";
import type { ConnectorPlatformKey } from "@/server/connectors/scoring";
import { platformForUser, recommendationsFor } from "@/server/connectors/service";
import { db } from "@/server/db";
import { getLocale, getT } from "@/server/i18n/locale";

/** A date in the UI language, Copenhagen time (Danish: 15.12.2026, English: 12/15/2026). */
function dateIn(tag: string) {
  const f = new Intl.DateTimeFormat(tag, { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Europe/Copenhagen" });
  return (d: Date | null | undefined) => (d ? f.format(d) : "");
}

// Step 3: ranked connectors for the learner's industry, systems and AI platform, with "Prøv den". Platform look; "Færdig"
// goes to the dashboard.

const PLATFORMS: ConnectorPlatformKey[] = ["CHATGPT", "COPILOT", "CLAUDE"];

async function Content({ searchParams }: { searchParams: Promise<{ platform?: string }> }) {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/profil/anbefalinger");
  const scope = { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
  const sp = await searchParams;
  const asked = PLATFORMS.find((p) => p === sp.platform?.toUpperCase());
  const platform = asked ?? (await platformForUser(db(), scope)) ?? "CHATGPT";
  const [rec, canDemo] = await Promise.all([recommendationsFor(db(), scope, platform), canRunDemo(db(), scope.organizationId)]);
  if (!rec) redirect("/profil/virksomhed");
  const t = (await getT()).profile;
  const formatDate = dateIn(intlTag(await getLocale()));
  const platformName = t.platforms[platform];
  const industry = rec.profile.industry?.name ?? "";

  const demoIds = rec.recommended.map((r) => r.demoId).filter((d): d is string => Boolean(d));
  const [demos, systems, checked] = await Promise.all([
    db().connectorDemo.findMany({ where: { id: { in: demoIds } }, select: { id: true, title: true, prompt: true, data: true } }),
    db().system.findMany({ where: { id: { in: rec.profile.selectedSystemIds } }, select: { id: true, name: true } }),
    db().connectorAvailability.aggregate({ where: { platform }, _max: { lastVerifiedAt: true } }),
  ]);
  const systemName = new Map(systems.map((s) => [s.id, s.name]));
  const cards: RecommendationCard[] = rec.recommended.map((r) => {
    const d = demos.find((x) => x.id === r.demoId);
    return {
      id: r.id,
      name: r.name,
      status: r.status === "THIRD_PARTY" ? "THIRD_PARTY" : "OFFICIAL",
      sourceUrl: r.sourceUrl,
      useCase: r.useCase,
      coveredTasks: r.coveredTasks,
      matchedSystems: r.matchedSystemIds.map((id) => systemName.get(id)).filter((n): n is string => Boolean(n)),
      demo: d ? { demoId: d.id, title: d.title, prompt: d.prompt, data: d.data as DemoPanelData["data"] } : null,
    };
  });

  return (
    <ProfileShell step={3} eyebrow={format(t.results.eyebrow, { industry })} title={t.results.title} lead={format(t.results.lead, { platform: platformName })}>
      <section className={`${PF_CARD} flex min-h-0 flex-1 flex-col`}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--pf-ebe4e0)] px-4 py-3">
          <span className="text-[13px] font-semibold text-heading/60">{t.results.platformLabel}</span>
          <nav aria-label={t.results.platformLabel} className="flex rounded-[8px] bg-[#141416]/[0.05] p-0.5">
            {PLATFORMS.map((p) => (
              <Link
                key={p}
                href={`/profil/anbefalinger?platform=${p.toLowerCase()}`}
                aria-current={p === platform ? "page" : undefined}
                className={`flex h-8 items-center rounded-[6px] px-3 text-[13px] font-semibold transition ${p === platform ? "bg-pf-white text-heading shadow-[0_1px_2px_rgba(20,20,22,.1)]" : "text-heading/60 hover:text-heading"}`}
              >
                {t.platforms[p]}
              </Link>
            ))}
          </nav>
        </div>
        {/* The list scrolls inside the card, so the page never does. */}
        <div className="relative min-h-0 flex-1 overflow-y-auto p-4 [scrollbar-width:thin]">
          {cards.length === 0 ? (
            <p className="rounded-[8px] border border-dashed border-[#e6e6e9] px-4 py-8 text-center text-[13.5px] text-heading/60">{format(t.results.none, { platform: platformName })}</p>
          ) : (
            <RecommendationList
              items={cards}
              platform={platform}
              platformName={platformName}
              canDemo={canDemo}
              t={{ official: t.results.official, thirdParty: t.results.thirdParty, covers: t.results.covers, usesYourSystem: t.results.usesYourSystem, source: t.results.source, tryIt: t.results.tryIt, tryLocked: t.results.tryLocked, demo: { ...t.demo, generic: t.demo.errors.generic } }}
            />
          )}
          {rec.unavailable.length > 0 && (
            <section className="mt-3 flex flex-col gap-2 rounded-[8px] border border-dashed border-[#e6e6e9] p-4" data-testid="unavailable">
              <h2 className="text-[14.5px] font-bold">{format(t.results.unavailableTitle, { platform: platformName })}</h2>
              <p className="text-[13px] text-heading/60">{format(t.results.unavailableLead, { platform: platformName })}</p>
              <ul className="flex flex-wrap gap-1.5">
                {rec.unavailable.map((u) => (
                  <li key={u.id} className="rounded-[6px] border border-[#e6e6e9] bg-pf-white px-2 py-0.5 text-[12.5px] font-medium">{u.name}</li>
                ))}
              </ul>
              {checked._max.lastVerifiedAt && <p className="text-[12px] text-heading/50">{format(t.results.checkedOn, { date: formatDate(checked._max.lastVerifiedAt) })}</p>}
            </section>
          )}
          <p className="mt-3 text-[12px] text-heading/50">{t.results.disclaimer}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--pf-ebe4e0)] px-4 py-3">
          <Link href="/hjem" className={`${PF_BTN} text-pf-white`} style={{ background: PF_ORANGE }}>{t.results.done}<ArrowRightIcon size={14} weight="bold" /></Link>
          <Link href="/profil/systemer" className={PF_BTN_WHITE}>{t.results.change}</Link>
        </div>
      </section>
    </ProfileShell>
  );
}

export default function RecommendationsPage(props: PageProps<"/profil/anbefalinger">) {
  return (
    <Suspense>
      <Content searchParams={props.searchParams as Promise<{ platform?: string }>} />
    </Suspense>
  );
}
