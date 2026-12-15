import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCard, SupportCard } from "@/components/marketing/help";
import { Markdown } from "@/components/player/markdown";
import { Icon } from "@/components/ui/icons";
import { format, intlTag, type Locale } from "@/lib/i18n";
import { helpArticleUrl, helpIndex } from "@/server/support/help";
import { getLocale, getT } from "@/server/i18n/locale";

// One help article (docs/08 § 5). Static: articles are repo content, prerendered at build.

export function generateStaticParams() {
  return helpIndex()
    .all()
    .map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props: PageProps<"/hjaelp/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const a = helpIndex().get(slug);
  return { title: a ? `${a.title} · ${(await getT()).support.help.title}` : (await getT()).support.help.title };
}

function formatDay(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(intlTag(locale), { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Copenhagen" }).format(new Date(`${iso}T12:00:00Z`));
}

export default function HelpArticlePage(props: PageProps<"/hjaelp/[slug]">) {
  return (
    <Suspense>
      <Content params={props.params} />
    </Suspense>
  );
}

async function Content({ params }: { params: PageProps<"/hjaelp/[slug]">["params"] }) {
  const t = (await getT()).support.help;
  const m = (await getT()).marketing.help;
  const { slug } = await params;
  const index = helpIndex();
  const article = index.get(slug);
  if (!article) notFound();
  const related = article.related.map((r) => index.get(r)).filter((a) => a !== undefined);
  // Platform look (Marco 2026-12-12): the article sits in one white 10px card that scrolls inside; inside the app frame
  // the page itself never scrolls (the card fills the height left under the top bar).
  return (
    <main
      data-testid="help-article"
      className="mx-auto flex w-full max-w-[860px] flex-1 flex-col gap-3 px-4 pt-6 pb-10 text-[#141416] sm:px-6 in-[.app-panel]:max-w-none in-[.app-panel]:px-0 in-[.app-panel]:pt-2 in-[.app-panel]:pb-0 lg:h-[calc(100svh-5.5rem)] lg:in-[.app-panel]:h-[calc(100svh-6.5rem)]"
    >
      <nav aria-label={m.breadcrumb} className="shrink-0">
        <Link href="/hjaelp" className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold hover:underline">
          <Icon name="arrowLeft" size={15} />
          {t.back}
        </Link>
      </nav>
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[10px] border border-[#e6e6e9] bg-white">
        <div className="min-h-0 flex-1 overflow-y-auto">
          <article className="mx-auto flex max-w-[720px] flex-col gap-6 px-5 py-6 sm:px-8 sm:py-8">
            <header className="flex flex-col gap-1.5 border-b border-[#f0f0f2] pb-5">
              <p className="text-[12px] font-semibold tracking-[0.08em] text-[#141416]/50 uppercase">{m.breadcrumb}</p>
              <h1 className="text-[28px] leading-tight font-extrabold tracking-[-0.025em]">{article.title}</h1>
              <p className="text-[13px] text-[#141416]/55">{format(t.updated, { date: formatDay(article.updatedAt, await getLocale()) })}</p>
            </header>
            <div className="text-[15.5px] leading-relaxed text-[#141416]/85 [&_li+li]:mt-1 [&_ol]:marker:text-[#141416]/45 [&_strong]:font-semibold [&_strong]:text-[#141416] [&_ul]:marker:text-[#141416]/45">
              <Markdown text={article.body} />
            </div>
            {related.length > 0 && (
              <section className="flex flex-col gap-3 border-t border-[#f0f0f2] pt-5">
                <h2 className="text-[17px] font-bold">{t.related}</h2>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {related.map((r) => (
                    <ArticleCard key={r.slug} href={helpArticleUrl(r.slug)} title={r.title} />
                  ))}
                </ul>
              </section>
            )}
            <SupportCard />
          </article>
        </div>
      </div>
    </main>
  );
}
