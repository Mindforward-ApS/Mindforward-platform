import { redirect } from "next/navigation";
import { Suspense } from "react";
import { BuyForm } from "@/components/billing/buy-form";
import { CheckoutRow, PlanChoice } from "@/components/billing/checkout-parts";
import { Icon, type IconName } from "@/components/ui/icons";
import Link from "next/link";
import { appCard, lightButton } from "@/components/ui/family";
import { Notice } from "@/components/ui/primitives";
import { format } from "@/lib/i18n";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { billingEnabled } from "@/server/billing/enabled";
import { checkoutConsent } from "@/server/billing/consent-text";
import { currentSubscription } from "@/server/billing/entitlements";
import { describePrice, loadDisplayPlan } from "@/server/billing/plans";
import { formatDkk, splitInclusive } from "@/server/billing/vat";
import { db } from "@/server/db";
import { buyB2C } from "./actions";
import { getT } from "@/server/i18n/locale";

const ERRORS = {
  CONSENTS_REQUIRED: "consentsRequired",
  NOT_PERSONAL: "notPersonal",
  ALREADY_SUBSCRIBED: "alreadySubscribed",
  RATE_LIMITED: "rateLimited",
} as const;

// Page order follows docs/07 § 8.1: plan → information before purchase → declarations → bold price → "Køb".
// On wide screens the declarations and button sit in a summary column to the right; on phones they stack in that order.
// Platform look (Marco 2026-12-12): white 10px cards on the grey page, fits 1470×835 without scrolling. The consent
// checkboxes, their texts and the checkout action are legally required and unchanged.
async function Content({ searchParams }: { searchParams: Promise<{ fejl?: string; afbrudt?: string }> }) {
  const m = (await getT()).billing;
  const t = m.checkout;
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/koeb");
  // Billing is off while testers have free access (BILLING_ENABLED, Marco 2026-12-16).
  if (!billingEnabled()) redirect("/hjem");
  const sp = await searchParams;
  const org = await db().organization.findUniqueOrThrow({ where: { id: ctx.membership.organizationId }, select: { type: true } });
  if (org.type !== "PERSONAL" || ctx.membership.role !== "OWNER") return <div className="max-w-[640px]"><Notice>{t.notPersonal}</Notice></div>;
  const sub = await currentSubscription(db(), ctx.membership.organizationId);
  if (sub && ["ACTIVE", "TRIALING", "PAST_DUE"].includes(sub.status)) {
    return (
      <section className={`flex max-w-[640px] flex-col gap-4 p-5 ${appCard}`}>
        <Notice>{t.alreadySubscribed}</Notice>
        <div>
          <Link href="/konto/abonnement" className={lightButton("app")}>
            {m.account.title}
            <Icon name="arrowRight" size={15} />
          </Link>
        </div>
      </section>
    );
  }
  const plan = await loadDisplayPlan(db(), "B2C_MONTHLY");
  const price = describePrice(plan);
  const interval = plan.interval ? m.interval[plan.interval] : "";
  const errorKey = sp.fejl && sp.fejl in ERRORS ? ERRORS[sp.fejl as keyof typeof ERRORS] : undefined;
  const info: [IconName, string][] = [
    ["check", t.what],
    ["clock", t.renews],
    ["shield", t.cancelAnyTime],
    ["lock", t.payment],
  ];

  return (
    <>
      {(errorKey || sp.afbrudt) && (
        <div className="flex max-w-[640px] flex-col gap-2">
          {errorKey && <Notice tone="error">{t[errorKey]}</Notice>}
          {sp.afbrudt && <Notice>{t.canceled}</Notice>}
        </div>
      )}
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div className="flex flex-col gap-5">
          <section aria-labelledby="plan-heading" className="flex flex-col gap-2">
            <h2 id="plan-heading" className="text-[12px] font-semibold tracking-[0.08em] text-heading/55 uppercase">
              {t.planTitle}
            </h2>
            <PlanChoice
              name={m.planNames.B2C_MONTHLY}
              amount={formatDkk(price.grossOre)}
              unit={format(m.price.inclVat, { amount: "", interval }).trim()}
              selectedLabel={t.selected}
            />
          </section>
          <section aria-labelledby="info-heading" className={`p-5 ${appCard}`}>
            <h2 id="info-heading" className="text-[17px] font-bold text-heading">
              {t.infoTitle}
            </h2>
            <div className="mt-3.5 flex flex-col gap-4" data-testid="pre-purchase-info">
              <ul className="flex flex-col gap-3">
                {info.map(([icon, text]) => (
                  <li key={icon} className="flex items-start gap-3 text-[14px] leading-snug text-heading">
                    <span className="grid size-6 shrink-0 place-items-center rounded-[4px] bg-[#f0f0f2] text-heading/65">
                      <Icon name={icon} size={14} />
                    </span>
                    <p className="pt-0.5">{text}</p>
                  </li>
                ))}
              </ul>
              <p className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[#f0f0f2] pt-3.5 text-[13.5px]">
                <Link href="/handelsbetingelser" className="font-semibold text-heading underline decoration-heading/25 underline-offset-[3px] hover:decoration-heading">
                  {t.termsLink}
                </Link>
                <Link href="/privatliv" className="font-semibold text-heading underline decoration-heading/25 underline-offset-[3px] hover:decoration-heading">
                  {t.privacyLink}
                </Link>
              </p>
            </div>
          </section>
        </div>
        <section aria-labelledby="summary-heading" className="flex flex-col gap-2">
          <h2 id="summary-heading" className="text-[12px] font-semibold tracking-[0.08em] text-heading/55 uppercase">
            {t.summaryTitle}
          </h2>
          <div className={`flex flex-col gap-3.5 p-5 ${appCard}`}>
            <dl className="flex flex-col gap-2">
              <CheckoutRow label={t.planTitle} value={m.planNames.B2C_MONTHLY} />
              {plan.interval && <CheckoutRow label={t.summaryBilled} value={m.intervalPaid[plan.interval]} />}
              <CheckoutRow label={t.summaryBinding} value={t.summaryNoBinding} />
              <CheckoutRow label={t.summaryVat} value={formatDkk(splitInclusive(price.grossOre).vatOre)} />
            </dl>
            <div className="border-t border-[#f0f0f2] pt-3.5">
              <BuyForm
                action={buyB2C}
                immediateAccessText={checkoutConsent.immediateAccess}
                withdrawalLossAckText={checkoutConsent.withdrawalLossAck}
                renewLine={t.renewLine}
                price={price.headline}
                buyLabel={t.buy}
                requiredHint={t.consentsRequired}
                legend={t.declarationsTitle}
              />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default async function BuyPage(props: PageProps<"/koeb">) {
  return (
    <div data-pf-cream className="flex flex-col gap-[clamp(12px,2.2vh,20px)] pt-2 text-heading">
      <h1 className="text-[28px] leading-tight font-extrabold tracking-[-0.025em]">{(await getT()).billing.checkout.title}</h1>
      <Suspense>
        <Content searchParams={props.searchParams as Promise<{ fejl?: string; afbrudt?: string }>} />
      </Suspense>
    </div>
  );
}
