import Link from "next/link";
import { lightButton } from "@/components/ui/family";
import { Icon } from "@/components/ui/icons";
import { getT } from "@/server/i18n/locale";

// Help center presentation helpers (docs/08 § 5). Display only — search and content live in src/server/support/help.ts.

/** First paragraph of an article as plain text, for card teasers. */
export function teaser(body: string, max = 140): string {
  const first = body.split(/\n{2,}/).find((b) => b.trim() && !/^(\d+\.|[-*])\s/.test(b.trim())) ?? "";
  const plain = first.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\s+/g, " ").trim();
  return plain.length > max ? `${plain.slice(0, max).replace(/\s+\S*$/, "")} …` : plain;
}

export function ArticleCard({ href, title, excerpt }: { href: string; title: string; excerpt?: string }) {
  return (
    <li className="group relative flex flex-col gap-1.5 rounded-[10px] border border-[#e6e6e9] bg-white px-4 py-3.5 transition-colors duration-[120ms] hover:border-[#141416]/30">
      <Link href={href} className="flex items-start justify-between gap-3 text-[14px] font-semibold text-[#141416] after:absolute after:inset-0 after:rounded-[10px]">
        {title}
        <Icon name="arrowRight" className="mt-0.5 shrink-0 text-[#141416]/45 transition-[color,transform] duration-[120ms] group-hover:translate-x-0.5 group-hover:text-[#141416]" />
      </Link>
      {excerpt && <p className="text-[13px] leading-snug text-[#141416]/60">{excerpt}</p>}
    </li>
  );
}

export async function SupportCard() {
  const t = (await getT()).marketing.help;
  return (
    <section className="flex flex-col gap-3 rounded-[10px] border border-[#e6e6e9] bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
      <div className="flex flex-col gap-0.5">
        <h2 className="text-[15px] font-bold text-[#141416]">{t.supportTitle}</h2>
        <p className="text-[13px] text-[#141416]/60">{t.supportBody}</p>
      </div>
      <Link href="/konto/support" className={lightButton("app", "shrink-0 self-start sm:self-center")}>
        {t.supportCta}
      </Link>
    </section>
  );
}
