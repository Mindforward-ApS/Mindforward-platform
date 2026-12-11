import Link from "next/link";
import { Suspense } from "react";
import { AdminTabs } from "@/components/platform/shell/AdminTabs";
import { InviteButton } from "@/components/platform/shell/InviteButton";
import { getMessages } from "@/lib/i18n";
import { assertBusinessOrg } from "@/server/admin/context";
import { orgOverview } from "@/server/admin/queries";
import { getOrgAdoption } from "@/server/adoption/service";
import { requireActiveMembership } from "@/server/auth/authz";
import { ADMIN_ROLES } from "@/server/auth/authz-core";
import { guardPage } from "@/server/auth/page-guard";
import { getEntitlements } from "@/server/billing/entitlements";
import { db } from "@/server/db";

// Admin-dashboard (Marco 2026-12-11, replaces the old Overblik): the platform look, with the AI-adoption totals from the
// employees' weekly check-in, the start checklist and the team in numbers. Only totals: nobody's own answers.

const CARD = "rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white";
const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const INK = "var(--pf-201613)";

const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : null);

/** ISO week number of a "YYYY-MM-DD" day. */
function isoWeek(day: string) {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = Date.UTC(d.getUTCFullYear(), 0, 1);
  return Math.ceil(((d.getTime() - yearStart) / 86_400_000 + 1) / 7);
}

async function Content() {
  const ctx = await guardPage(async () => {
    const c = await requireActiveMembership(ADMIN_ROLES);
    await assertBusinessOrg(c.membership.organizationId);
    return c;
  }, "/virksomhed");
  const t = getMessages().orgAdmin.overview;
  const orgId = ctx.membership.organizationId;
  const now = new Date();
  const [o, ent] = await Promise.all([orgOverview(db(), orgId, ctx.user.id, now), getEntitlements(db(), orgId, now)]);
  const a = await getOrgAdoption(db(), orgId, o.active, now);
  const seatsUsed = o.active + o.invited;
  const checklist: [string, boolean, string][] = [
    [t.checklist.dpa, o.organization.dpaAcceptedAt !== null, "/virksomhed/databehandleraftale"],
    [t.checklist.invite, o.anyInvitationSent, "/hold"],
    [t.checklist.tryModule, o.actorTriedModule, "/forloeb"],
    [t.checklist.policy, o.organization.aiPolicyUrl !== null, "/virksomhed/rapport"],
  ];
  const doneCount = checklist.filter(([, d]) => d).length;
  const w = a.thisWeek;
  const kpis: [string, string, string][] = [
    ["Bruger AI hver uge", pct(w.usedAi, w.answered) === null ? "—" : `${pct(w.usedAi, w.answered)} %`, "af dem, der har svaret i denne uge"],
    ["Bruger det, de har lært", pct(w.applied, w.answered) === null ? "—" : `${pct(w.applied, w.answered)} %`, "har brugt noget fra Mindforward"],
    ["Har lært noget nyt", pct(w.learnedNew, w.answered) === null ? "—" : `${pct(w.learnedNew, w.answered)} %`, "en ny skill eller funktion"],
    ["Svaret i denne uge", `${w.answered} af ${a.members}`, "aktive medarbejdere"],
  ];

  return (
    <div className="flex flex-col gap-[clamp(12px,2.2vh,20px)] pt-2 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)] lg:pb-[clamp(8px,1.6vh,16px)]">
      <AdminTabs />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] font-extrabold leading-tight tracking-[-0.025em]">Admin-dashboard</h1>
          <p className="mt-1 text-[14px] text-heading/65">{o.organization.name} · {seatsUsed} af {ent.seatLimit} pladser i brug · <Link href="/virksomhed/abonnement" className="font-semibold text-heading underline decoration-heading/30 underline-offset-2 hover:decoration-heading">Tilføj pladser</Link></p>
        </div>
        <InviteButton isCompanyAdmin trigger={{ label: "Inviter", className: "inline-flex h-10 items-center gap-1.5 rounded-[8px] px-4 text-[13.5px] font-semibold text-pf-white", style: { background: INK } }} />
      </div>

      <ul className="grid shrink-0 grid-cols-2 gap-3 lg:grid-cols-4" data-testid="overview-stats">
        {kpis.map(([label, value, sub]) => (
          <li key={label} className={`${CARD} px-5 py-[clamp(10px,1.8vh,16px)]`}>
            <span className="block text-[13px] font-semibold text-heading/65">{label}</span>
            <b className="mt-1 block text-[30px] font-extrabold leading-none tracking-[-0.02em] tabular-nums">{value}</b>
            <span className="mt-1.5 block text-[12.5px] text-heading/55">{sub}</span>
          </li>
        ))}
      </ul>

      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        {/* AI use per week: share of those who answered that used AI; this week in orange. */}
        <section className={`${CARD} flex min-h-[140px] flex-col p-5`} data-testid="overview-chart">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-[16px] font-bold">AI-brug pr. uge</h2>
            <span className="text-[12.5px] text-heading/55">Andel, der har brugt AI, af dem der har svaret</span>
          </div>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-[auto_1fr] gap-3">
            <div className="flex flex-col justify-between pb-6 text-right text-[11.5px] tabular-nums text-heading/45"><span>100 %</span><span>50 %</span><span>0 %</span></div>
            <div className="relative flex min-h-0 items-stretch gap-3">
              <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 bottom-6 flex flex-col justify-between">
                {[0, 1, 2].map((i) => <span key={i} className="border-t border-dashed border-[#141416]/10" />)}
              </div>
              {a.weeks.map((wk, i) => {
                const p = pct(wk.usedAi, wk.answered);
                const last = i === a.weeks.length - 1;
                return (
                  <div key={wk.weekStart} className="relative flex flex-1 flex-col items-center gap-1.5">
                    <div className="flex w-full flex-1 items-end justify-center">
                      <span title={p === null ? "Ingen svar" : `${p} % (${wk.usedAi} af ${wk.answered})`} className="block w-[min(44px,70%)] rounded-t-[4px]" style={{ height: `${Math.max(p ?? 0, p === null ? 0 : 3)}%`, background: last ? ORANGE : "var(--lt-bar, #e9e7ec)" }} />
                    </div>
                    <span className={`text-[11.5px] tabular-nums ${last ? "font-bold text-heading" : "text-heading/50"}`}>Uge {isoWeek(wk.weekStart)}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <p className="mt-3 text-[12px] text-heading/50">Tallene er samlede. Ingen kan se den enkeltes svar eller tekst.</p>
        </section>

        <div className="flex min-h-0 flex-col gap-4">
          <section className={`${CARD} flex flex-col px-5 py-[clamp(12px,2vh,20px)]`} data-testid="onboarding-checklist">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-[16px] font-bold">Kom godt i gang</h2>
              <span className="text-[12.5px] tabular-nums text-heading/55">{doneCount} af {checklist.length} færdige</span>
            </div>
            <ol className="mt-2 flex flex-col">
              {checklist.map(([label, done, href]) => (
                <li key={label} className="border-t border-[#141416]/[0.06] first:border-0">
                  <Link href={href} className="-mx-2 flex items-center gap-3 rounded-[6px] px-2 py-[clamp(6px,1.2vh,10px)] text-[13.5px] transition hover:bg-[#f7f7f8]">
                    <span aria-hidden className={`grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-bold ${done ? "text-pf-white" : "border border-[#141416]/20 text-heading/40"}`} style={done ? { background: ORANGE } : undefined}>{done ? "✓" : ""}</span>
                    <span className={`min-w-0 flex-1 ${done ? "text-heading/55 line-through decoration-heading/25" : "font-semibold"}`}>{label}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>

          <section className={`${CARD} flex min-h-0 flex-1 flex-col px-5 py-[clamp(12px,2vh,20px)]`}>
            <h2 className="text-[16px] font-bold">Holdet</h2>
            <dl className="mt-2 grid grid-cols-3 gap-3">
              {[["Aktive", o.active], ["Inviterede", o.invited], ["Certifikater", o.certificates]].map(([l, v]) => (
                <div key={String(l)}>
                  <dd className="text-[24px] font-extrabold leading-none tabular-nums">{v}</dd>
                  <dt className="mt-1 text-[12.5px] text-heading/55">{l}</dt>
                </div>
              ))}
            </dl>
            <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 border-t border-[#141416]/[0.06] pt-2.5 text-[12.5px] font-semibold">
              <Link href="/hold" className="hover:underline">Se holdet</Link>
              <Link href="/virksomhed/abonnement" className="hover:underline">Abonnement</Link>
              <Link href="/virksomhed/data" className="hover:underline">Data og GDPR</Link>
              <Link href="/virksomhed/databehandleraftale" className="hover:underline">Aftale</Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default function OverviewPage() {
  return (
    <div data-pf-cream>
      <Suspense>
        <Content />
      </Suspense>
    </div>
  );
}
