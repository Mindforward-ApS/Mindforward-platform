import { Suspense, type ReactNode } from "react";
import { SiteFooter } from "@/components/legal/site-footer";
import { AppFrame } from "@/components/shell/app-sidebar";
import { SiteLogo } from "@/components/ui/brand";
import { SITE_URL } from "@/lib/config/site";

import { getAuthContext } from "@/server/auth/authz";
import { getT } from "@/server/i18n/locale";

// Legal pages (Marco 2026-12-01: "hvor er sidebaren og topbaren?"): signed in, they open inside the platform with the
// sidebar and top bar like every other page; not signed in, a clean cream page with the plain "Mindforward" word
// mark at the top and the legal footer (Marco 2026-12-12: no old header or brain logo). Long documents may scroll.
async function Public({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col bg-web-bg font-site text-web-ink">
      <header className="mx-auto w-full max-w-[920px] px-4 pt-6 sm:px-6 sm:pt-8">
        <a href={SITE_URL} className="inline-flex rounded-[8px]" aria-label={(await getT()).logoLabel}>
          <SiteLogo />
        </a>
      </header>
      <div id="indhold" className="mx-auto flex w-full max-w-[920px] flex-1 flex-col px-4 pt-6 pb-16 sm:px-6">{children}</div>
      <SiteFooter variant="compact" width="max-w-[920px]" />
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
