import { redirect } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";
import { PfSubmit } from "@/components/admin/PfSubmit";
import { AdminTabs } from "@/components/platform/shell/AdminTabs";
import { format } from "@/lib/i18n";
import { requireActiveMembership } from "@/server/auth/authz";
import { ADMIN_ROLES } from "@/server/auth/authz-core";
import { guardPage } from "@/server/auth/page-guard";
import { billingEnabled } from "@/server/billing/enabled";
import { subscriptionView } from "@/server/billing/view";
import { db } from "@/server/db";
import { confirmCancellation } from "../../../../(learner)/konto/abonnement/actions";
import { getT } from "@/server/i18n/locale";

// B2B: same one-step confirmation as B2C, OWNER only.
async function Content() {
  const t = (await getT()).billing.cancel;
  const ctx = await guardPage(() => requireActiveMembership(ADMIN_ROLES), "/virksomhed/abonnement/opsig");
  // Billing is off while testers have free access (BILLING_ENABLED, Marco 2026-12-16).
  if (!billingEnabled()) redirect("/virksomhed");
  const v = await subscriptionView(db(), ctx.membership.organizationId);
  const back = (
    <Link href="/virksomhed/abonnement" className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-heading/70 hover:text-heading"><ArrowLeftIcon size={14} weight="bold" />{t.back}</Link>
  );
  return (
    <div className="flex flex-col gap-[clamp(12px,2.2vh,20px)] pt-2 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)] lg:pb-[clamp(8px,1.6vh,16px)]">
      <AdminTabs />
      <h1 className="text-[28px] font-extrabold leading-tight tracking-[-0.025em]">{t.title}</h1>
      {!v.canCancel || !v.endDate ? (
        <section className="max-w-[640px] rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-5 py-4">
          <p className="text-[14px] text-heading/75">{t.nothing}</p>
          <div className="mt-3">{back}</div>
        </section>
      ) : (
        <section className="max-w-[640px] rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-5 py-5">
          <p className="text-[15px] leading-relaxed">{format(t.body, { date: v.endDate })}</p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <form action={confirmCancellation}><input type="hidden" name="from" value="virksomhed" /><PfSubmit tone="ink">{t.confirm}</PfSubmit></form>
            {back}
          </div>
        </section>
      )}
    </div>
  );
}

export default function BusinessCancelPage() {
  return (
    <div data-pf-cream>
      <Suspense>
        <Content />
      </Suspense>
    </div>
  );
}
