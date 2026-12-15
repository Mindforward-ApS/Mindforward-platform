"use client";

import Link from "next/link";
import { useT } from "@/components/i18n/I18nProvider";

// The legal links at the bottom of sign-up, log-in and onboarding (instead of the full footer, so the split screen
// never scrolls).
const LINKS = [
  ["/privatliv", "privacy"],
  ["/cookies", "cookies"],
  ["/handelsbetingelser", "terms"],
  ["/tilgaengelighed", "accessibility"],
] as const;

export function LegalLine() {
  const p = useT().practice.legal;
  return (
    <nav aria-label={p.label} className="mx-auto flex w-full max-w-[42rem] flex-wrap justify-center gap-x-4 gap-y-1 pt-3 text-[0.75rem] text-web-muted">
      {LINKS.map(([href, key]) => (
        <Link key={href} href={href} className="hover:text-web-ink">
          {p[key]}
        </Link>
      ))}
    </nav>
  );
}
