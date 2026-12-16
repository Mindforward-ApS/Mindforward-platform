"use client";

// The admin dashboard's tabs (Marco 2026-12-11: "Mit hold skal ind i admindashboard"): Overblik, Mit hold and Rapport
// read as one dashboard, reached from one item in the sidebar. Same look as the Værktøjer tabs on the dashboard.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useT } from "@/components/i18n/I18nProvider";

const TABS = [
  { href: "/virksomhed", t: "overview" },
  { href: "/hold", t: "team" },
  { href: "/virksomhed/rapport", t: "report" },
] as const;

export function AdminTabs() {
  const path = usePathname();
  const tt = useT().app.adminTabs;
  return (
    <nav aria-label={tt.aria} data-tour="admin-faner" className="flex w-fit rounded-[8px] bg-[#141416]/[0.05] p-0.5">
      {TABS.map(({ href, t }) => {
        const on = path === href;
        return (
          <Link key={href} href={href} data-tour={t === "report" ? "admin-fane-rapport" : undefined} aria-current={on ? "page" : undefined} className={`flex h-8 items-center rounded-[6px] px-3.5 text-[13px] font-semibold transition ${on ? "bg-pf-white text-heading shadow-[0_1px_2px_rgba(20,20,22,.1)]" : "text-heading/60 hover:text-heading"}`}>
            {tt[t]}
          </Link>
        );
      })}
    </nav>
  );
}
