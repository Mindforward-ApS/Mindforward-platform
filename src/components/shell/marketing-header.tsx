import Link from "next/link";
import { SiteLogo } from "@/components/ui/brand";
import { SITE_URL } from "@/lib/config/site";

import { NavLink } from "./nav-link";
import { getT } from "@/server/i18n/locale";

/** Public top bar (niveautest, hjælp): a white bar with the plain "Mindforward" word mark, which leads back to
 *  mindforward.dk, and the family's buttons (Marco 2026-12-12). `tone` is kept for callers; there is no dark variant. */
export async function MarketingHeader(_props: { tone?: "default" | "night" }) {
  const t = (await getT());
  const m = t.shell.marketing;
  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center gap-8 rounded-[10px] bg-web-white/95 px-4 ring-1 ring-web-line backdrop-blur-md sm:h-[72px] sm:px-6">
        <a href={SITE_URL} className="rounded-[8px]" aria-label={`${t.logoLabel} – ${m.website}`}>
          <SiteLogo />
        </a>
        <nav aria-label={t.shell.mainNav} className="hidden h-full items-center gap-6 md:flex">
          <NavLink href="/niveautest">{m.placement}</NavLink>
          <NavLink href="/hjaelp">{m.help}</NavLink>
        </nav>
        <div className="ml-auto flex items-center gap-1 sm:gap-3">
          <Link href="/log-ind" className="hidden px-3 text-[14.5px] font-medium text-web-ink transition-colors hover:text-web-body sm:block">
            {m.login}
          </Link>
          <Link href="/opret" className="inline-flex h-10 items-center rounded-[8px] bg-[#201613] px-5 text-[14.5px] font-semibold whitespace-nowrap text-white transition hover:bg-[#2e1f1c]">
            {m.signup}
          </Link>
        </div>
      </div>
    </header>
  );
}
