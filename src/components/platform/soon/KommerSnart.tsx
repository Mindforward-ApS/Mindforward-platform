import Link from "next/link";
import { getT } from "@/server/i18n/locale";

// Placeholder for menu items without a page yet (Leaderboard, Community, Spørg Miwa — Marco 2026-11-29).
export async function KommerSnart({ title }: { title: string }) {
  const t = (await getT()).platform.soon;
  return (
    <section className="app-card flex flex-col items-start gap-3 p-8">
      <span className="rounded-full bg-[var(--hover-fill)] px-3 py-1 text-[0.75rem] font-semibold text-pf-muted">{t.title}</span>
      <h1 className="text-[1.75rem] font-semibold text-heading">{title}</h1>
      <p className="max-w-md text-[0.9375rem] text-pf-muted">{t.body}</p>
      <Link href="/hjem" className="mt-2 inline-flex h-10 items-center rounded-[10px] bg-[var(--coral)] px-4 text-[0.875rem] font-semibold text-pf-white">
        {t.back}
      </Link>
    </section>
  );
}
