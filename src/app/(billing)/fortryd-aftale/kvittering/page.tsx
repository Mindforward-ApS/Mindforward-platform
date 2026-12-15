import { Suspense } from "react";
import { AuthCard, AuthMain } from "@/components/auth/auth-shell";
import { CheckoutRow } from "@/components/billing/checkout-parts";
import { appCard } from "@/components/ui/family";
import { Notice } from "@/components/ui/primitives";
import { serverEnv } from "@/lib/env";
import { format } from "@/lib/i18n";
import { getAuthContext } from "@/server/auth/authz";
import { formatDate, formatTime } from "@/server/billing/time";
import { verifyReceiptToken } from "@/server/billing/withdrawal";
import { db } from "@/server/db";
import { getT } from "@/server/i18n/locale";

// Receipt with date and time (§ 20 a). Reachable without login through a signed link (HMAC of the id). Logged out: the
// cream split screen; logged in: a white platform card (Marco 2026-12-12). Every line of the receipt is kept.
async function Content({ searchParams }: { searchParams: Promise<{ id?: string; t?: string }> }) {
  const t = (await getT()).billing.withdrawal;
  const [{ id, t: token }, ctx] = await Promise.all([searchParams, getAuthContext().catch(() => null)]);
  const request = id && token && verifyReceiptToken(serverEnv().BETTER_AUTH_SECRET, id, token) ? await db().withdrawalRequest.findUnique({ where: { id } }) : null;

  if (!request) {
    if (!ctx) {
      return (
        <AuthMain>
          <AuthCard title={t.receiptTitle}>
            <Notice tone="error">{t.receiptInvalid}</Notice>
          </AuthCard>
        </AuthMain>
      );
    }
    return (
      <div data-pf-cream className="flex flex-col gap-4 pt-2 text-heading">
        <h1 className="text-[28px] leading-tight font-extrabold tracking-[-0.025em]">{t.receiptTitle}</h1>
        <div className="max-w-[640px]">
          <Notice tone="error">{t.receiptInvalid}</Notice>
        </div>
      </div>
    );
  }

  const date = formatDate(request.submittedAt);
  const time = formatTime(request.submittedAt);
  const rows = (
    <dl className={`flex flex-col gap-2.5 px-5 py-4 ${appCard}`}>
      <CheckoutRow label={t.receivedLabel} value={format(t.receivedValue, { date, time })} />
      <CheckoutRow label={t.agreementLabel} value={request.agreementReference} />
      <CheckoutRow label={t.name} value={request.name} />
      <CheckoutRow label={t.email} value={request.email} />
    </dl>
  );

  if (!ctx) {
    return (
      <AuthMain>
        <section role="status" data-testid="withdrawal-receipt">
          <AuthCard title={t.receiptTitle} lead={<p className="text-web-ink">{format(t.receiptBody, { date, time })}</p>}>
            {rows}
            <p className="text-[0.875rem] leading-relaxed text-web-muted">{format(t.receiptNext, { email: request.email })}</p>
          </AuthCard>
        </section>
      </AuthMain>
    );
  }
  return (
    <section role="status" data-testid="withdrawal-receipt" data-pf-cream className="flex max-w-[640px] flex-col gap-4 pt-2 text-heading">
      <header>
        <h1 className="text-[28px] leading-tight font-extrabold tracking-[-0.025em]">{t.receiptTitle}</h1>
        <p className="mt-1.5 text-[15px] leading-relaxed">{format(t.receiptBody, { date, time })}</p>
      </header>
      {rows}
      <p className="text-[13.5px] leading-relaxed text-heading/65">{format(t.receiptNext, { email: request.email })}</p>
    </section>
  );
}

export default function WithdrawalReceiptPage(props: PageProps<"/fortryd-aftale/kvittering">) {
  return (
    <Suspense>
      <Content searchParams={props.searchParams as Promise<{ id?: string; t?: string }>} />
    </Suspense>
  );
}
