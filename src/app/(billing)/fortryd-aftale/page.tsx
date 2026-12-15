import { Suspense, type ReactNode } from "react";
import { AuthCard, AuthMain } from "@/components/auth/auth-shell";
import { appCard, appField, authField } from "@/components/ui/family";
import { DarkSubmit } from "@/components/ui/family-buttons";
import { Icon } from "@/components/ui/icons";
import { Notice } from "@/components/ui/primitives";

import { getAuthContext } from "@/server/auth/authz";
import { currentSubscription } from "@/server/billing/entitlements";
import { agreementLabel, isWithdrawalOpen } from "@/server/billing/withdrawal";
import { db } from "@/server/db";
import { submitWithdrawalForm } from "./actions";
import { getT } from "@/server/i18n/locale";

// Fortryd aftale (forbrugeraftaleloven § 20 a): every field and text is legally required and kept as is. Logged out it
// is the cream split screen from log ind; logged in it sits in the platform as white cards (Marco 2026-12-12).

type Look = "auth" | "app";
type Known = { name: string; email: string; agreement: string | null } | null;

/** Logged-in B2C owner with an agreement in the withdrawal period: prefill name, email and agreement. */
async function prefill(): Promise<Known> {
  const ctx = await getAuthContext();
  if (!ctx?.session.activeOrganizationId) return null;
  const membership = await db().membership.findFirst({
    where: { userId: ctx.user.id, organizationId: ctx.session.activeOrganizationId, role: "OWNER", deactivatedAt: null },
    select: { organization: { select: { id: true, type: true } } },
  });
  if (!membership) return { name: ctx.user.name, email: ctx.user.email, agreement: null };
  const sub = await currentSubscription(db(), membership.organization.id);
  const withdrawn = sub ? (await db().withdrawalRequest.count({ where: { subscriptionId: sub.id } })) > 0 : false;
  const open = sub && isWithdrawalOpen({ orgType: membership.organization.type, status: sub.status, withdrawalDeadlineAt: sub.withdrawalDeadlineAt, alreadyWithdrawn: withdrawn }, new Date());
  return { name: ctx.user.name, email: ctx.user.email, agreement: open && sub ? agreementLabel(sub.planKey, sub.createdAt) : null };
}

function Label({ look, label, help, children }: { look: Look; label: string; help?: string; children: ReactNode }) {
  return (
    <label className={look === "auth" ? "grid gap-[clamp(4px,0.8vh,8px)]" : "grid gap-1.5"}>
      <span className={look === "auth" ? "text-[0.9375rem] font-medium text-web-ink" : "text-[13.5px] font-semibold text-heading"}>{label}</span>
      {children}
      {help && <span className={look === "auth" ? "text-[0.8125rem] text-web-muted" : "text-[12.5px] text-heading/60"}>{help}</span>}
    </label>
  );
}

async function Form({ look, known, error }: { look: Look; known: Known; error?: string }) {
  const t = (await getT()).billing.withdrawal;
  const field = look === "auth" ? authField : appField;
  return (
    <>
      {error === "invalid" && <Notice tone="error">{t.invalid}</Notice>}
      {error === "rate" && <Notice tone="error">{t.rateLimited}</Notice>}
      <form action={submitWithdrawalForm} className={look === "auth" ? "grid gap-[clamp(10px,2vh,20px)]" : "grid gap-4"}>
        <Label look={look} label={t.name}>
          <input className={field} name="name" required defaultValue={known?.name ?? ""} autoComplete="name" />
        </Label>
        {known?.agreement ? (
          <Label look={look} label={t.agreement}>
            <span className="relative">
              <select className={`${field} appearance-none pr-10`} name="agreement" defaultValue={known.agreement}>
                <option value={known.agreement}>{known.agreement}</option>
              </select>
              <Icon name="chevronDown" className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-web-muted" />
            </span>
          </Label>
        ) : (
          <Label look={look} label={t.agreement} help={t.agreementHelp}>
            <input className={field} name="agreement" required />
          </Label>
        )}
        <Label look={look} label={t.email}>
          <input className={field} name="email" type="email" required defaultValue={known?.email ?? ""} autoComplete="email" inputMode="email" />
        </Label>
        <div className={look === "auth" ? "pt-1" : "border-t border-[#f0f0f2] pt-4"}>
          {look === "auth" ? <DarkSubmit className="w-full">{t.confirm}</DarkSubmit> : <DarkSubmit size="app">{t.confirm}</DarkSubmit>}
        </div>
      </form>
    </>
  );
}

async function Steps({ look }: { look: Look }) {
  const t = (await getT()).billing.withdrawal;
  return (
    <ol className={look === "auth" ? "grid gap-[clamp(4px,1vh,10px)]" : "grid gap-3"}>
      {t.steps.map((step, i) => (
        <li key={step} className={`flex items-start gap-2.5 ${look === "auth" ? "text-[0.8125rem] leading-snug text-web-body" : "text-[13.5px] leading-snug text-heading/75"}`}>
          <span className="grid size-5 shrink-0 place-items-center rounded-[4px] bg-[#f0f0f2] text-[11.5px] font-semibold text-[#141416]/75 tabular-nums">{i + 1}</span>
          <span className="pt-px">{step}</span>
        </li>
      ))}
    </ol>
  );
}

async function Gate({ searchParams }: { searchParams: Promise<{ fejl?: string }> }) {
  const t = (await getT()).billing.withdrawal;
  const [sp, ctx, known] = await Promise.all([searchParams, getAuthContext().catch(() => null), prefill().catch(() => null)]);
  if (!ctx) {
    return (
      <AuthMain>
        <AuthCard title={t.title} lead={t.intro}>
          <Form look="auth" known={known} error={sp.fejl} />
          <section aria-labelledby="steps-heading" className="grid gap-[clamp(6px,1.2vh,12px)] border-t border-web-line pt-[clamp(10px,2vh,20px)]">
            <h2 id="steps-heading" className="text-[0.875rem] font-semibold text-web-ink">
              {t.stepsTitle}
            </h2>
            <Steps look="auth" />
          </section>
        </AuthCard>
      </AuthMain>
    );
  }
  return (
    <div data-pf-cream className="flex flex-col gap-[clamp(12px,2.2vh,20px)] pt-2 text-heading">
      <header>
        <h1 className="text-[28px] leading-tight font-extrabold tracking-[-0.025em]">{t.title}</h1>
        <p className="mt-1.5 max-w-[640px] text-[14px] leading-relaxed text-heading/65">{t.intro}</p>
      </header>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section aria-labelledby="form-heading" className={`${appCard} p-5`}>
          <h2 id="form-heading" className="mb-4 text-[17px] font-bold">
            {t.formTitle}
          </h2>
          <Form look="app" known={known} error={sp.fejl} />
        </section>
        <section aria-labelledby="steps-heading" className={`${appCard} p-5`}>
          <h2 id="steps-heading" className="mb-4 text-[17px] font-bold">
            {t.stepsTitle}
          </h2>
          <Steps look="app" />
        </section>
      </div>
    </div>
  );
}

export default function WithdrawalPage(props: PageProps<"/fortryd-aftale">) {
  return (
    <Suspense>
      <Gate searchParams={props.searchParams as Promise<{ fejl?: string }>} />
    </Suspense>
  );
}
