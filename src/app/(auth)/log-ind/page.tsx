import { Suspense } from "react";
import { AuthMain } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";
import { redirect } from "next/navigation";
import { safeNextPath } from "@/lib/safe-next";
import { getPendingTwoFactor } from "@/server/auth/authz";

async function Content({ searchParams }: { searchParams: Promise<{ fejl?: string; next?: string; error?: string }> }) {
  const sp = await searchParams;
  // Signed in with the email code but the authenticator code is missing: straight to step 2.
  if (await getPendingTwoFactor()) {
    const next = safeNextPath(sp.next);
    redirect(next ? `/log-ind/to-faktor?next=${encodeURIComponent(next)}` : "/log-ind/to-faktor");
  }
  return <LoginForm error={sp.fejl ?? (sp.error ? "link" : undefined)} next={sp.next} />;
}

export default function LoginPage(props: PageProps<"/log-ind">) {
  return (
    <AuthMain>
      <Suspense>
        <Content searchParams={props.searchParams as Promise<{ fejl?: string; next?: string; error?: string }>} />
      </Suspense>
    </AuthMain>
  );
}
