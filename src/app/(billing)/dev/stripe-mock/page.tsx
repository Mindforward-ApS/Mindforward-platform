import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AuthCard, AuthMain } from "@/components/auth/auth-shell";
import { Badge } from "@/components/ui/primitives";
import { DarkSubmit } from "@/components/ui/family-buttons";
import { serverEnv } from "@/lib/env";

import { requireUser } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { payMockCheckout } from "./actions";
import { getT } from "@/server/i18n/locale";

// Stand-in for Stripe's hosted Checkout page when STRIPE_MOCK=1 (tests, e2e, offline dev). 404 otherwise;
// env validation forbids STRIPE_MOCK in production.
async function Content({ searchParams }: { searchParams: Promise<{ session?: string }> }) {
  const { session } = await searchParams;
  if (!serverEnv().STRIPE_MOCK || !session) notFound();
  await guardPage(() => requireUser());
  const t = (await getT()).billing.mock;
  return (
    <AuthCard
      eyebrow={
        <Badge tone="hint" icon="alert" className="normal-case">
          {t.badge}
        </Badge>
      }
      title={t.title}
      lead={t.body}
    >
      <form action={payMockCheckout}>
        <input type="hidden" name="session" value={session} />
        <DarkSubmit className="w-full">{t.pay}</DarkSubmit>
      </form>
    </AuthCard>
  );
}

export default function MockCheckoutPage(props: PageProps<"/dev/stripe-mock">) {
  return (
    <AuthMain>
      <Suspense>
        <Content searchParams={props.searchParams as Promise<{ session?: string }>} />
      </Suspense>
    </AuthMain>
  );
}
