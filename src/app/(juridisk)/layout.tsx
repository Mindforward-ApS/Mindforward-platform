import { Suspense, type ReactNode } from "react";
import { SiteFooter } from "@/components/legal/site-footer";
import { AppFrame } from "@/components/shell/app-sidebar";
import { MarketingHeader } from "@/components/shell/marketing-header";
import { getAuthContext } from "@/server/auth/authz";

// Legal pages (Marco 2026-12-01: "hvor er sidebaren og topbaren?"): signed in, they open inside the platform with the
// sidebar and top bar like every other page; not signed in, they keep the public header and legal footer.
function Public({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col bg-site-bg font-site text-site-ink">
      <MarketingHeader />
      <div id="indhold" className="mx-auto flex w-full max-w-[920px] flex-1 flex-col px-4 pt-8 pb-20 sm:px-6">{children}</div>
      <SiteFooter />
    </div>
  );
}

async function Shell({ children }: { children: ReactNode }) {
  const ctx = await getAuthContext();
  return ctx ? <AppFrame><div data-pf-cream data-legal-fill>{children}</div></AppFrame> : <Public>{children}</Public>;
}

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className="flex flex-1 flex-col">{children}</div>}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}
