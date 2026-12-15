import type { Metadata } from "next";
import { Suspense } from "react";
import { PostHogAnalytics } from "@/components/analytics/posthog-analytics";
import { LocaleRoot } from "@/components/i18n/LocaleRoot";
import { CookieBanner } from "@/components/legal/cookie-banner";
import { Spotlight } from "@/components/motion/spotlight";
import { clientEnv } from "@/lib/env.client";
import { defaultLocale } from "@/lib/i18n";
import { getT } from "@/server/i18n/locale";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t.meta.title, description: t.meta.description };
}

async function Banner() {
  const t = await getT();
  return <CookieBanner t={t.placement.cookieBanner} />;
}

// The UI language (Dansk/English, Marco 2026-12-15) is per request, so everything below <body> renders inside one
// Suspense boundary: LocaleRoot reads the language and gives it to client components (useT); server components use getT.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={defaultLocale} className="h-full antialiased" suppressHydrationWarning>
      <head>
        {/* Folded sidebar, dark mode and language before the first paint, so the page never jumps or flashes white (Marco 2026-12-09). */}
        <script dangerouslySetInnerHTML={{ __html: `try{var c=document.cookie.split("; ");if(c.indexOf("mf-slim=1")>-1)document.documentElement.dataset.slim="1";if(c.indexOf("mf-theme=dark")>-1)document.documentElement.dataset.theme="dark";if(c.indexOf("mf-locale=en")>-1)document.documentElement.lang="en"}catch(e){}` }} />
      </head>
      <body className="flex min-h-full flex-col bg-bg font-sans text-fg">
        <Suspense fallback={null}>
          <LocaleRoot>
            <Banner />
            {clientEnv.NEXT_PUBLIC_POSTHOG_KEY && <PostHogAnalytics apiKey={clientEnv.NEXT_PUBLIC_POSTHOG_KEY} apiHost={clientEnv.NEXT_PUBLIC_POSTHOG_HOST} />}
            <Spotlight />
            {children}
          </LocaleRoot>
        </Suspense>
      </body>
    </html>
  );
}
