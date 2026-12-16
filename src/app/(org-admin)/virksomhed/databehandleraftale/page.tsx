import Link from "next/link";
import { Suspense } from "react";
import { CheckIcon, ClockIcon, LockSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { ActionForm } from "@/components/admin/action-form";
import { LegalText } from "@/components/admin/legal-text";
import { PfSubmitBare as PfSubmit } from "@/components/admin/PfSubmit";
import { AdminTabs } from "@/components/platform/shell/AdminTabs";
import { format, intlTag } from "@/lib/i18n";
import { assertBusinessOrg } from "@/server/admin/context";
import { requireActiveMembership } from "@/server/auth/authz";
import { ADMIN_ROLES } from "@/server/auth/authz-core";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { DPA_VERSION, dpaText } from "@/server/orgs/dpa";
import { acceptDataProcessingAgreement } from "./actions";
import { getLocale, getT } from "@/server/i18n/locale";

/** A date in the UI language, Copenhagen time (Danish: 15.12.2026, English: 12/15/2026). */
function dateIn(tag: string) {
  const f = new Intl.DateTimeFormat(tag, { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Europe/Copenhagen" });
  return (d: Date | null | undefined) => (d ? f.format(d) : "");
}

// V8 Databehandleraftale: text (placeholder pending legal review) + OWNER acceptance before the first invitation.
// Platform look (Marco 2026-12-11): the agreement scrolls inside its own card, so the page itself never does.

const CARD = "rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white";
const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const INPUT = "h-10 w-full rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3 text-[14px] text-heading outline-none focus:border-[#141416]/40";

async function Content({ searchParams }: { searchParams: Promise<{ fra?: string }> }) {
  // From the owner's onboarding: after accepting, back to "Inviter dit hold" (FEJLLISTE 11).
  const fromOnboarding = (await searchParams).fra === "kom-i-gang";
  const ctx = await guardPage(async () => {
    const c = await requireActiveMembership(ADMIN_ROLES);
    await assertBusinessOrg(c.membership.organizationId);
    return c;
  }, "/virksomhed/databehandleraftale");
  const t = (await getT()).orgAdmin.dpa;
  const formatDate = dateIn(intlTag(await getLocale()));
  const o = (await getT()).orgAdmin.overview;
  const org = await db().organization.findUniqueOrThrow({ where: { id: ctx.membership.organizationId }, select: { dpaAcceptedAt: true, dpaVersion: true, cvr: true } });
  const showForm = !org.dpaAcceptedAt && ctx.membership.role === "OWNER";
  return (
    <div className="flex flex-col gap-[clamp(12px,2.2vh,20px)] pt-2 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)] lg:pb-[clamp(8px,1.6vh,16px)]">
      <AdminTabs />
      <div>
        <h1 className="text-[28px] font-extrabold leading-tight tracking-[-0.025em]">{t.title}</h1>
        <p className="mt-1 max-w-[80ch] text-[14px] text-heading/65">{t.intro}</p>
      </div>

      {org.dpaAcceptedAt && (
        <p className={`${CARD} flex items-center gap-2.5 px-5 py-3 text-[13.5px]`}>
          <span aria-hidden className="grid size-5 shrink-0 place-items-center rounded-full text-pf-white" style={{ background: ORANGE }}><CheckIcon size={11} weight="bold" /></span>
          <span data-testid="dpa-accepted">{format(t.accepted, { version: org.dpaVersion ?? DPA_VERSION, date: formatDate(org.dpaAcceptedAt) })}</span>
          {fromOnboarding && (
            <Link href="/kom-i-gang?trin=inviter" className="ml-auto font-semibold underline">{t.backToOnboarding}</Link>
          )}
        </p>
      )}

      <div className={`grid min-h-0 flex-1 gap-4 ${showForm ? "lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]" : ""}`}>
        <section className={`${CARD} flex min-h-[220px] flex-col overflow-hidden`}>
          <div className="flex items-center justify-between gap-3 border-b border-[var(--pf-ebe4e0)] px-5 py-3.5">
            <h2 className="text-[16px] font-bold">{format(t.version, { version: DPA_VERSION })}</h2>
            <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#e6e6e9] px-2 py-0.5 text-[12px] font-semibold text-heading/70">
              {org.dpaAcceptedAt ? <CheckIcon size={12} weight="bold" /> : <ClockIcon size={12} />}
              {org.dpaAcceptedAt ? o.done : o.todo}
            </span>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4 [scrollbar-width:thin]" tabIndex={0} role="region" aria-label={t.title}>
            <div className="max-w-[72ch]">
              <LegalText text={dpaText()} />
            </div>
          </div>
        </section>

        {showForm && (
          <section className={`${CARD} flex flex-col self-start px-5 py-[clamp(14px,2.2vh,20px)]`}>
            <h2 className="text-[16px] font-bold">{t.acceptTitle}</h2>
            <ActionForm action={acceptDataProcessingAgreement} testId="dpa-form" className="mt-3 flex flex-col gap-3">
              {fromOnboarding && <input type="hidden" name="fra" value="kom-i-gang" />}
              <label>
                <span className="mb-1 block text-[13px] font-semibold">{t.name}</span>
                <input name="signerName" required minLength={2} maxLength={120} autoComplete="name" className={INPUT} />
              </label>
              <label>
                <span className="mb-1 block text-[13px] font-semibold">{t.jobTitle}</span>
                <input name="signerTitle" required minLength={2} maxLength={120} className={INPUT} />
              </label>
              <label>
                <span className="mb-1 block text-[13px] font-semibold">{t.cvr}</span>
                <input name="cvr" required pattern="\d{8}" inputMode="numeric" defaultValue={org.cvr ?? ""} className={`${INPUT} tabular-nums`} />
              </label>
              <label className="flex items-start gap-2.5 rounded-[8px] border border-[#e6e6e9] bg-[#f7f7f8] p-3 text-[13.5px]">
                <input type="checkbox" name="accept" required className="mt-0.5 size-4 shrink-0 accent-[#141416]" />
                <span>{t.accept}</span>
              </label>
              <div>
                <PfSubmit className="inline-flex h-10 items-center rounded-[8px] px-4 text-[13.5px] font-semibold text-pf-white disabled:opacity-60" style={{ background: ORANGE }}>
                  {t.submit}
                </PfSubmit>
              </div>
            </ActionForm>
          </section>
        )}
      </div>

      {!org.dpaAcceptedAt && ctx.membership.role !== "OWNER" && (
        <p className={`${CARD} flex items-center gap-2.5 px-5 py-3 text-[13.5px] text-heading/75`}>
          <LockSimpleIcon size={16} className="shrink-0 text-heading/55" />
          {t.ownerOnly}
        </p>
      )}
    </div>
  );
}

export default function DpaPage(props: PageProps<"/virksomhed/databehandleraftale">) {
  return (
    <div data-pf-cream>
      <Suspense>
        <Content searchParams={props.searchParams as Promise<{ fra?: string }>} />
      </Suspense>
    </div>
  );
}
