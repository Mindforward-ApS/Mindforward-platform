import Link from "next/link";

// The legal links at the bottom of sign-up, log-in and onboarding (instead of the full footer, so the split screen
// never scrolls).
const LINKS = [
  ["/privatliv", "Privatliv"],
  ["/cookies", "Cookies"],
  ["/handelsbetingelser", "Handelsbetingelser"],
  ["/tilgaengelighed", "Tilgængelighed"],
] as const;

export function LegalLine() {
  return (
    <nav aria-label="Juridisk" className="mx-auto flex w-full max-w-[42rem] flex-wrap justify-center gap-x-4 gap-y-1 pt-3 text-[0.75rem] text-web-muted">
      {LINKS.map(([href, label]) => (
        <Link key={href} href={href} className="hover:text-web-ink">
          {label}
        </Link>
      ))}
    </nav>
  );
}
