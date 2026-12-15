import { Suspense, type ReactNode } from "react";
import { AppFrame } from "@/components/shell/app-sidebar";
import { getAuthContext } from "@/server/auth/authz";

// Checkout and withdrawal flows. Signed in they open inside the platform shell like every other page (Marco
// 2026-12-01); without a session (withdrawal must work logged out) each page renders the cream split screen from
// log ind (AuthMain, Marco 2026-12-12) — no old bar or footer here.
function Public({ children }: { children: ReactNode }) {
  return (
    <div id="indhold" className="flex flex-1 flex-col bg-web-bg font-site text-web-ink">
      {children}
    </div>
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
