import type { Metadata } from "next";
import { Suspense } from "react";
import { Plan, PlanEmpty, type PlanData, type PlanRow, type PlanStatus } from "@/components/platform/plan/Plan";
import { getMessages } from "@/lib/i18n";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { catalogToPlanModules, type PlanGroup, type PlanItem } from "@/server/placement/plan-generator";
import { getCatalog } from "@/server/placement/content";
import { latestUserResult, resultView } from "@/server/placement/service";

export const metadata: Metadata = { title: "Din plan" };

// L1 "Min plan" (docs/01 § 4.1 step 6): the plan from the latest placement result in the active organization,
// with Assignment status for modules that exist; modules not yet published show "Kommer snart".
// New look 2026-12-01 (components/platform/plan). Without a test result the preview shows an example plan.

const GROUPS: PlanGroup[] = ["LEVEL_1", "ROLE", "LEVEL_2", "LEVEL_3"];

function build(items: PlanItem[], statusOf: Map<string, PlanStatus>, track: string, level: string, demo?: boolean): PlanData {
  const t = getMessages().placement.plan;
  const groups = GROUPS.map((g) => ({ g, items: items.filter((i) => i.group === g) })).filter((x) => x.items.length > 0);
  const ordered = groups.flatMap((x) => x.items);
  // Where the learner is now: the module already started, else the first one waiting.
  const next = ordered.find((i) => statusOf.get(i.moduleId) === "IN_PROGRESS") ?? ordered.find((i) => statusOf.get(i.moduleId) === "ASSIGNED");
  const available = ordered.filter((i) => statusOf.has(i.moduleId) && statusOf.get(i.moduleId) !== "REMOVED");
  const row = (i: PlanItem, n: number): PlanRow => ({ id: i.moduleId, n, title: i.title, minutes: i.minutes, status: statusOf.get(i.moduleId), current: next?.moduleId === i.moduleId, skippable: i.skippable });
  let n = 0;
  return {
    track,
    level,
    passed: available.filter((i) => statusOf.get(i.moduleId) === "PASSED").length,
    total: available.length,
    next: next && { id: next.moduleId, title: next.title, minutes: next.minutes, group: t.groups[next.group], resume: statusOf.get(next.moduleId) === "IN_PROGRESS" },
    groups: groups.map(({ g, items }) => ({ key: g, label: t.groups[g], rows: items.map((i) => row(i, ++n)) })),
    demo,
  };
}

// Example plan for the preview (demo user without a niveautest): Claude track, role Ledelse, a few modules done.
function demoPlan(): PlanData {
  const modules = catalogToPlanModules(getCatalog())
    .filter((m) => m.tracks.includes("CLAUDE") && (m.type !== "ROLE" || m.roles.includes("LEADERSHIP")))
    .sort((a, b) => a.sortOrder - b.sortOrder);
  const items: PlanItem[] = modules.map((m) => ({
    moduleId: m.id, title: m.title, level: m.level, type: m.type, minutes: m.minutes, skippable: false, prioritized: false,
    group: m.type === "ROLE" ? "ROLE" : m.level === 1 ? "LEVEL_1" : m.level === 2 ? "LEVEL_2" : "LEVEL_3",
  }));
  const ordered = GROUPS.flatMap((g) => items.filter((i) => i.group === g));
  const statusOf = new Map<string, PlanStatus>();
  ordered.forEach((i, k) => { if (k < ordered.length - 3) statusOf.set(i.moduleId, k < 4 ? "PASSED" : k === 4 ? "IN_PROGRESS" : "ASSIGNED"); });
  return build(items, statusOf, "Claude", "1 — Grundlag", true);
}

async function Content() {
  const t = getMessages().placement;
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/plan");
  const organizationId = ctx.membership.organizationId;
  const result = await latestUserResult(db(), ctx.user.id, organizationId);
  const view = result ? await resultView(db(), result) : null;
  if (!view) return process.env.PREVIEW_AUTO_LOGIN === "1" ? <Plan data={demoPlan()} /> : <PlanEmpty />;

  const assignments = await db().assignment.findMany({
    where: { organizationId, userId: ctx.user.id },
    select: { status: true, module: { select: { slug: true } } },
  });
  // Playable modules without an Assignment yet are "Ikke startet" (same label as ASSIGNED) and can be opened.
  const statusOf = new Map<string, PlanStatus>(view.plan.items.filter((i) => view.available.has(i.moduleId)).map((i) => [i.moduleId, "ASSIGNED"]));
  for (const a of assignments) statusOf.set(a.module.slug, a.status as PlanStatus);
  const level = view.plan.score.level;
  return <Plan data={build(view.plan.items, statusOf, t.tracks[view.track], `${level} — ${t.result.levelLabels[level]}`)} />;
}

export default function PlanPage() {
  return (
    <div data-pf-cream>
      <Suspense>
        <Content />
      </Suspense>
    </div>
  );
}
