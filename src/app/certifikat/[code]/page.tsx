import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/auth-shell";
import { PrintButton } from "@/components/certificate/print-button";
import { BrandPanel } from "@/components/onboarding/frame";
import { LegalLine } from "@/components/onboarding/legal-line";
import { appCard } from "@/components/ui/family";
import { Icon } from "@/components/ui/icons";
import { Notice } from "@/components/ui/primitives";
import { CERTIFICATE_DISCLAIMER } from "@/lib/config/certificates";
import { formatDateDa } from "@/lib/format-date";

import { findPublicCertificate } from "@/server/certificates/service";
import { db } from "@/server/db";
import { getT } from "@/server/i18n/locale";

// Public verification page (docs/05 § 8, § 10a): only when the holder opted in; shows name, track, level, date.
// Not indexed by search engines; unknown and disabled codes look the same. No route-group layout: the cream split
// screen from log ind (Marco 2026-12-12), with the brown panel and the legal links left out when printing.

export const metadata: Metadata = { robots: { index: false, follow: false } };

function Row({ label, children, mono = false }: { label: string; children: React.ReactNode; mono?: boolean }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-[0.8125rem] text-web-muted">{label}</dt>
      <dd className={mono ? "font-mono text-[0.9375rem] tracking-[0.04em] text-web-ink" : "text-[0.9375rem] font-medium text-web-ink"}>{children}</dd>
    </div>
  );
}

async function Content({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const m = (await getT());
  const t = m.orgAdmin.certificatePublic;
  const v = m.certificateVerify;
  const lookup = safeDecode(code).slice(0, 32);
  const cert = await findPublicCertificate(db(), lookup);
  if (!cert) {
    return (
      <AuthCard eyebrow={t.title} title={v.notFoundTitle}>
        <Notice tone="error">{t.notFound}</Notice>
      </AuthCard>
    );
  }
  return (
    <div className="flex flex-col gap-[clamp(12px,2.4vh,24px)]">
      <div className="flex items-center justify-between gap-4 print:hidden">
        <p className="flex flex-col items-start gap-1.5 text-[0.875rem] text-web-body sm:flex-row sm:items-center sm:gap-2">
          <span className="inline-flex items-center gap-1 rounded-[4px] bg-[#e8f3ec] px-2 py-0.5 text-[12px] font-semibold text-[#1f6b43]">
            <Icon name="shield" size={12} />
            {v.verified}
          </span>
          {v.verifiedBody}
        </p>
        <PrintButton>{v.print}</PrintButton>
      </div>
      <article data-testid="public-certificate" className={`overflow-hidden ${appCard}`}>
        <div className="flex flex-col gap-[clamp(16px,3.4vh,36px)] px-6 py-[clamp(20px,4vh,44px)] sm:px-10">
          <div className="flex items-start justify-between gap-4">
            <span className="text-[22px] leading-none font-extrabold tracking-[-0.03em] text-web-ink">Mindforward</span>
            <span className="hidden rounded-[4px] bg-[#e8f3ec] px-2 py-0.5 text-[12px] font-semibold text-[#1f6b43] print:inline-flex">{v.verified}</span>
          </div>
          <header className="flex flex-col gap-2">
            <h1 className="text-[0.8125rem] font-medium tracking-[0.08em] text-web-muted uppercase">{t.title}</h1>
            <p className="text-[clamp(1.75rem,4.4vh,2.5rem)] leading-tight font-semibold tracking-[-0.02em] break-words text-web-ink">{cert.holderName}</p>
            <p className="text-[clamp(1rem,2.2vh,1.125rem)] text-web-body">
              {v.hasCompleted} <span className="font-semibold text-web-ink">{cert.levelLabel}</span>
            </p>
          </header>
          <dl className="grid gap-x-8 gap-y-[clamp(10px,2vh,20px)] border-t border-web-line pt-[clamp(14px,2.8vh,28px)] sm:grid-cols-2">
            <Row label={t.track}>{cert.trackName}</Row>
            <Row label={t.level}>{cert.levelLabel}</Row>
            <Row label={t.issued}>{formatDateDa(cert.issuedAt)}</Row>
            <Row label={v.code} mono>
              {lookup.trim().toUpperCase()}
            </Row>
          </dl>
        </div>
        <footer className="border-t border-web-line bg-[#f7f7f8] px-6 py-4 text-[0.8125rem] text-web-muted sm:px-10">{CERTIFICATE_DISCLAIMER}</footer>
      </article>
    </div>
  );
}

export default function PublicCertificatePage(props: PageProps<"/certifikat/[code]">) {
  return (
    <div className="grid min-h-svh bg-web-bg font-site lg:h-svh lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:overflow-hidden print:block print:h-auto print:bg-white">
      <div className="contents print:hidden">
        <BrandPanel />
      </div>
      <main id="indhold" className="flex flex-col px-5 py-6 sm:px-10 lg:h-svh lg:overflow-y-auto lg:px-[clamp(40px,7vw,120px)] lg:py-[clamp(16px,3.4vh,56px)] print:h-auto print:p-0">
        <span className="text-[22px] leading-none font-extrabold tracking-[-0.03em] text-web-ink lg:hidden print:hidden">Mindforward</span>
        <div className="mx-auto flex w-full max-w-[42rem] flex-1 flex-col justify-center py-[clamp(8px,2.4vh,40px)] print:max-w-none">
          <Suspense>
            <Content params={props.params} />
          </Suspense>
        </div>
        <div className="print:hidden">
          <LegalLine />
        </div>
      </main>
    </div>
  );
}

/** Malformed %-sequences must not 500 — treat them as an unknown code. */
function safeDecode(raw: string): string {
  try {
    return decodeURIComponent(raw);
  } catch {
    return "";
  }
}
