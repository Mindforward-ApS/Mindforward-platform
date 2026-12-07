import { Suspense, type ReactNode } from "react";
import { SiteFooter } from "@/components/legal/site-footer";
import { AppFrame } from "@/components/shell/app-sidebar";
import { FocusHeader } from "@/components/shell/app-header";
import { getAuthContext } from "@/server/auth/authz";

// Checkout and withdrawal flows. Signed in they open inside the platform shell like every other page (Marco
// 2026-12-01); without a session (withdrawal must work logged out) they keep the quiet bar and legal footer.
function Public({ children }: { children: ReactNode }) {
  return (
    <>
      <FocusHeader />
      <div id="indhold" className="flex flex-1 flex-col">{children}</div>
      <SiteFooter variant="compact" />
    </>
  );
}

async function Shell({ children }: { children: ReactNode }) {
  const ctx = await getAuthContext().catch(() => null);
  return ctx ? <AppFrame>{children}</AppFrame> : <Public>{children}</Public>;
}

export default function BillingLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className="flex flex-1 flex-col">{children}</div>}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}
