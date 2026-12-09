import type { Metadata } from "next";
import { PostHogAnalytics } from "@/components/analytics/posthog-analytics";
import { CookieBanner } from "@/components/legal/cookie-banner";
import { Spotlight } from "@/components/motion/spotlight";
import { clientEnv } from "@/lib/env.client";
import { defaultLocale, getMessages } from "@/lib/i18n";
import "./globals.css";

const t = getMessages();

export const metadata: Metadata = {
  title: t.meta.title,
  description: t.meta.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={defaultLocale} className="h-full antialiased" suppressHydrationWarning>
      <head>
        {/* Folded sidebar and dark mode before the first paint, so the page never jumps or flashes white (Marco 2026-12-09). */}
        <script dangerouslySetInnerHTML={{ __html: `try{var c=document.cookie.split("; ");if(c.indexOf("mf-slim=1")>-1)document.documentElement.dataset.slim="1";if(c.indexOf("mf-theme=dark")>-1)document.documentElement.dataset.theme="dark"}catch(e){}` }} />
      </head>
      <body className="flex min-h-full flex-col bg-bg font-sans text-fg">
        <CookieBanner t={t.placement.cookieBanner} />
        {clientEnv.NEXT_PUBLIC_POSTHOG_KEY && <PostHogAnalytics apiKey={clientEnv.NEXT_PUBLIC_POSTHOG_KEY} apiHost={clientEnv.NEXT_PUBLIC_POSTHOG_HOST} />}
        <Spotlight />
        {children}
      </body>
    </html>
  );
}
