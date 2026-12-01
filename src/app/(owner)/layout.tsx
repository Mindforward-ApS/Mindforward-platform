import Link from "next/link";
import { AppFrame } from "@/components/shell/app-sidebar";
import { getMessages } from "@/lib/i18n";

// Platform owner console (GREB_ADMIN), inside the platform shell like every other page (Marco 2026-12-01), with its
// own tab row on top so it is never mistaken for the customer area.
export default function OwnerLayout({ children }: { children: React.ReactNode }) {
  const t = getMessages().shell.owner;
  const items = [
    { href: "/admin", label: t.overview },
    { href: "/admin/indhold", label: t.content },
    { href: "/admin/forbrug", label: t.usage },
  ];
  return (
    <AppFrame>
      <div data-pf-cream className="flex flex-col gap-3">
        <nav aria-label={t.label} className="inline-flex self-start rounded-[12px] border border-[var(--pf-ebe4e0)] bg-pf-white p-[3px]">
          <span className="inline-flex h-8 items-center px-3 text-[12.5px] font-semibold text-heading/55">{t.label}</span>
          {items.map((i) => (
            <Link key={i.href} href={i.href} className="inline-flex h-8 items-center rounded-[9px] px-4 text-[14px] font-medium text-heading hover:bg-[var(--pf-f7f2ee)]">{i.label}</Link>
          ))}
        </nav>
        {children}
      </div>
    </AppFrame>
  );
}
