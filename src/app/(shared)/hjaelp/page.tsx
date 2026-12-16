import { Suspense } from "react";
import { Stage } from "@/components/courses/course-ui";
import { ArticleCard, SupportCard, teaser } from "@/components/marketing/help";
import { Icon } from "@/components/ui/icons";
import { Hjaelp } from "@/components/platform/hjaelp/Hjaelp";
import { lightButton } from "@/components/ui/family";
import { format } from "@/lib/i18n";
import { getAuthContext } from "@/server/auth/authz";
import { billingEnabled } from "@/server/billing/enabled";
import { db } from "@/server/db";
import { helpArticleUrl, helpIndex } from "@/server/support/help";
import { getT } from "@/server/i18n/locale";

// Help center (docs/08 § 5). Signed out: the public article list + full-text search (?q=), no personal data.
// Signed in: the platform Hjælpecenter (Marco 2026-11-30) inside the app frame, fed by the same articles; the top
// bar's search lands here with ?q= as the starting query.

async function Results({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const t = (await getT()).support.help;
  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? raw[0] : raw)?.trim().slice(0, 200) ?? "";
  if (!q) return null;
  const hits = helpIndex().search(q, 5);
  return (
    <section className="flex max-w-read flex-col gap-4" data-testid="help-results">
      <h2 className="text-title-3 text-ink">{format(t.results, { q })}</h2>
      {hits.length === 0 && (
        <p className="rounded-[10px] border border-dashed border-[#e6e6e9] bg-white px-6 py-8 text-center text-body-sm text-[#141416]/60">{t.noResults}</p>
      )}
      <ul className="flex flex-col gap-3">
        {hits.map((h) => (
          <ArticleCard key={h.slug} href={helpArticleUrl(h.slug)} title={h.title} excerpt={h.excerpt} />
        ))}
      </ul>
    </section>
  );
}

async function SearchForm({ defaultValue }: { defaultValue?: string }) {
  const t = (await getT()).support.help;
  return (
    <form action="/hjaelp" method="get" role="search" className="flex flex-col gap-2">
      <label htmlFor="help-q" className="text-label text-web-white">
        {t.searchLabel}
      </label>
      <div className="flex gap-2">
        <span className="relative flex-1">
          <Icon name="search" size={18} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-subtle" />
          <input
            id="help-q"
            name="q"
            type="search"
            maxLength={200}
            defaultValue={defaultValue}
            placeholder={t.searchPlaceholder}
            className="h-12 w-full rounded-[8px] border border-[#e6e6e9] bg-white pr-3 pl-11 text-body text-[#141416] transition-[border-color,box-shadow] duration-[120ms] placeholder:text-[#141416]/45 focus:border-[#141416]/40 focus:outline-none"
          />
        </span>
        <button type="submit" className={lightButton("lg")}>
          {t.searchButton}
        </button>
      </div>
    </form>
  );
}

async function Search({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const raw = (await searchParams).q;
  return <SearchForm defaultValue={(Array.isArray(raw) ? raw[0] : raw)?.slice(0, 200)} />;
}

async function Gate({ sp }: { sp: Promise<{ q?: string | string[] }> }) {
  const ctx = await getAuthContext();
  if (!ctx) return <PublicHelp sp={sp} />;
  const raw = (await sp).q;
  const q = (Array.isArray(raw) ? raw[0] : raw)?.trim().slice(0, 200) ?? "";
  // Employees in a company get no subscription help (Marco 2026-12-10).
  const orgId = ctx.session.activeOrganizationId;
  const m = orgId ? await db().membership.findFirst({ where: { userId: ctx.user.id, organizationId: orgId, deactivatedAt: null }, select: { role: true, organization: { select: { type: true } } } }) : null;
  const employee = m?.organization.type === "BUSINESS" && m.role === "LEARNER";
  return (
    <div data-pf-cream>
      <Hjaelp initialQuery={q} employee={employee} billing={billingEnabled()} />
    </div>
  );
}

export default async function HelpCenterPage(props: PageProps<"/hjaelp">) {
  const sp = props.searchParams as Promise<{ q?: string | string[] }>;
  return (
    <Suspense>
      <Gate sp={sp} />
    </Suspense>
  );
}

async function PublicHelp({ sp }: { sp: Promise<{ q?: string | string[] }> }) {
  const t = (await getT()).support.help;
  const m = (await getT()).marketing.help;
  const articles = helpIndex().all();
  return (
    <main className="flex flex-1 flex-col">
      {/* Same chocolate stage as the rest of the app's page headers (forløb), not the old white marketing band. */}
      <div className="mx-auto w-full max-w-app px-4 pt-6 sm:px-6 lg:pt-8">
        <Stage>
          <div className="flex max-w-read flex-col gap-6">
            <div className="flex flex-col gap-3">
              <p className="text-overline text-web-stage-text uppercase">{m.eyebrow}</p>
              <h1 className="text-title-1 text-web-white sm:text-display">{t.title}</h1>
              <p className="text-body-lg text-web-stage-text">{t.intro}</p>
            </div>
            <Suspense fallback={<SearchForm />}>
              <Search searchParams={sp} />
            </Suspense>
          </div>
        </Stage>
      </div>

      <div className="mx-auto flex w-full max-w-app flex-col gap-12 px-4 pt-10 pb-20 sm:px-6 sm:pt-12">
        <Suspense>
          <Results searchParams={sp} />
        </Suspense>
        <section className="flex flex-col gap-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-title-3 text-ink">{t.allArticles}</h2>
            <span className="text-body-sm text-ink-subtle tabular-nums">{format(m.articleCount, { count: articles.length })}</span>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <ArticleCard key={a.slug} href={helpArticleUrl(a.slug)} title={a.title} excerpt={teaser(a.body)} />
            ))}
          </ul>
        </section>
        <SupportCard />
      </div>
    </main>
  );
}
