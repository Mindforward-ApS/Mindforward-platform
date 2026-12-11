import { Suspense } from "react";
import { ActionForm } from "@/components/admin/action-form";
import { AdminTabs } from "@/components/platform/shell/AdminTabs";
import { DownloadSimpleIcon, FileTextIcon } from "@phosphor-icons/react/dist/ssr";
import { splitLine } from "@/components/admin/admin-ui";
import { Badge } from "@/components/ui/primitives";
import { isoDay } from "@/lib/format-date";
import { getMessages } from "@/lib/i18n";
import { assertBusinessOrg } from "@/server/admin/context";
import { requireActiveMembership } from "@/server/auth/authz";
import { ADMIN_ROLES } from "@/server/auth/authz-core";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { buildReportDocument, type ReportDocument } from "@/server/reports/render";
import { loadReportData } from "@/server/reports/report";
import { saveAiPolicyUrl } from "./actions";

// V7 Rapport: "Dokumentation af AI-kompetencetiltag" — period, filters, own notes, CSV + PDF export, preview.

const JOB_ROLES = ["SALES", "HR", "FINANCE", "CUSTOMER_SERVICE", "LEADERSHIP", "OPERATIONS", "OTHER"] as const;

/** The preview, laid out as the printed document: title block, meta, summary figures, employee table. */
const CARD = "rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white";
const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const INK = "var(--pf-201613)";

function ReportPreview({ doc }: { doc: ReportDocument }) {
  const t = getMessages().orgAdmin.report;
  return (
    <article className="flex flex-col gap-8 rounded-[10px] border border-line bg-surface px-6 py-8 sm:px-10 sm:py-12 print:border-0 print:p-0">
      <header className="flex flex-col gap-4 border-b border-line pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-overline text-ink-muted uppercase">{t.documentLabel}</p>
          {doc.watermark && (
            <Badge tone="hint" icon="clock">
              {doc.watermark}
            </Badge>
          )}
        </div>
        <h3 className="text-title-1 text-ink">{doc.title}</h3>
        <p className="text-body-lg text-ink">{doc.subtitle}</p>
        <p className="max-w-read text-body text-ink-muted">{doc.intro}</p>
      </header>

      <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
        {doc.meta.map((line) => {
          const [k, v] = splitLine(line);
          return (
            <div key={line} className="flex min-w-0 flex-col gap-0.5">
              <dt className="text-caption text-ink-muted">{k}</dt>
              <dd className="text-body break-words text-ink">{v}</dd>
            </div>
          );
        })}
      </dl>

      <section className="flex flex-col gap-3">
        <h4 className="text-title-3 text-ink">{t.summaryTitle}</h4>
        <dl className="grid grid-cols-2 overflow-hidden rounded-md border border-line lg:grid-cols-4">
          {doc.summary.map((line, i) => {
            const [k, v] = splitLine(line);
            return (
              <div key={line} className={`flex flex-col justify-between gap-2 p-4 ${i % 2 === 1 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
                <dt className="text-caption text-ink-muted">{k}</dt>
                <dd className="text-title-2 text-ink tabular-nums">{v}</dd>
              </div>
            );
          })}
        </dl>
      </section>

      {doc.notes && (
        <section className="flex flex-col gap-2">
          <h4 className="text-title-3 text-ink">{t.notesTitle}</h4>
          <p className="text-body whitespace-pre-line text-ink">{doc.notes}</p>
        </section>
      )}

      <section className="flex flex-col gap-3">
        <h4 className="text-title-3 text-ink">{t.tableTitle}</h4>
        <div tabIndex={0} className="overflow-x-auto rounded-[10px] border border-line print:overflow-visible">
          <table className="w-full border-collapse text-left text-body-sm">
            <thead>
              <tr>
                {doc.header.map((h) => (
                  <th key={h} scope="col" className="bg-sunken px-3 py-2.5 align-bottom text-caption font-semibold tracking-[0.02em] text-ink-muted">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {doc.rows.map((row) => (
                <tr key={row[1]} className="border-t border-line">
                  {row.map((cell, i) => (
                    <td key={i} className={`px-3 py-3 align-top text-ink ${i === 5 || i === 6 ? "text-right tabular-nums" : ""} ${i === 0 ? "whitespace-nowrap" : i === 1 ? "break-all" : "min-w-24"}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {doc.contentVersions.length > 0 && (
        <section className="flex flex-col gap-2 border-t border-line pt-6">
          <h4 className="text-label text-ink-muted">{t.contentVersionsTitle}</h4>
          <p className="font-mono text-mono text-ink-muted">{doc.contentVersions.join(" · ")}</p>
        </section>
      )}
    </article>
  );
}

async function Content({ searchParams }: { searchParams: Promise<{ fejl?: string; ko?: string }> }) {
  const ctx = await guardPage(async () => {
    const c = await requireActiveMembership(ADMIN_ROLES);
    await assertBusinessOrg(c.membership.organizationId);
    return c;
  }, "/virksomhed/rapport");
  const sp = await searchParams;
  const t = getMessages().orgAdmin.report;
  const orgId = ctx.membership.organizationId;
  const now = new Date();
  const [org, tracks] = await Promise.all([
    db().organization.findUniqueOrThrow({ where: { id: orgId }, select: { createdAt: true, aiPolicyUrl: true } }),
    db().track.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" }, select: { id: true, displayName: true } }),
  ]);
  const preview = buildReportDocument(await loadReportData(db(), { organizationId: orgId, from: org.createdAt, to: now }, now));

  const input = "h-10 w-full rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3 text-[14px] text-heading outline-none focus:border-[#141416]/40";
  const label = "mb-1 block text-[13px] font-semibold";
  return (
    <div className="flex flex-col gap-[clamp(12px,2.2vh,20px)] pt-2 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)] lg:pb-[clamp(8px,1.6vh,16px)]">
      <AdminTabs />
      <div>
        <h1 className="text-[28px] font-extrabold leading-tight tracking-[-0.025em]">Rapport</h1>
        <p className="mt-1 text-[14px] text-heading/65">{t.lead}</p>
      </div>
      {sp.fejl === "noter" && <p role="alert" className="rounded-[8px] border border-[#EC333B]/30 bg-pf-white px-4 py-2.5 text-[13.5px] text-[#b42318]">{getMessages().orgAdmin.errors.reportNotesBanned}</p>}
      {sp.fejl === "input" && <p role="alert" className="rounded-[8px] border border-[#EC333B]/30 bg-pf-white px-4 py-2.5 text-[13.5px] text-[#b42318]">{t.inputError}</p>}
      {sp.ko && <p role="status" className="rounded-[8px] border border-[#2f9b67]/30 bg-pf-white px-4 py-2.5 text-[13.5px] text-[#1f6f49]">{t.queued}</p>}

      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] print:block">
        <div className="flex min-h-0 flex-col gap-4 print:hidden">
          <section className={`${CARD} px-5 py-[clamp(12px,2vh,20px)]`}>
            <h2 className="text-[16px] font-bold">{t.exportTitle}</h2>
            <p className="mt-0.5 text-[13px] text-heading/60">{t.exportDescription}</p>
            <form method="post" action="/api/virksomhed/rapport" className="mt-3 flex flex-col gap-3" data-testid="report-form">
              <div className="grid gap-3 sm:grid-cols-2">
                <label><span className={label}>{t.from}</span><input type="date" name="from" defaultValue={isoDay(org.createdAt)} className={input} /></label>
                <label><span className={label}>{t.to}</span><input type="date" name="to" defaultValue={isoDay(now)} className={input} /></label>
                <label><span className={label}>{t.track}</span>
                  <select name="trackId" defaultValue="" className={input}>
                    <option value="">{t.all}</option>
                    {tracks.map((tr) => <option key={tr.id} value={tr.id}>{tr.displayName}</option>)}
                  </select>
                </label>
                <label><span className={label}>{t.jobRole}</span>
                  <select name="jobRole" defaultValue="" className={input}>
                    <option value="">{t.all}</option>
                    {JOB_ROLES.map((r) => <option key={r} value={r}>{getMessages().orgAdmin.jobRoles[r]}</option>)}
                  </select>
                </label>
              </div>
              <label><span className={label}>{t.notes}</span><textarea name="notes" rows={1} maxLength={4000} className={`${input} h-auto resize-none py-2`} /></label>
              <div className="flex flex-wrap gap-2.5">
                <button type="submit" name="format" value="csv" className="inline-flex h-10 items-center gap-1.5 rounded-[8px] px-4 text-[13.5px] font-semibold text-pf-white" style={{ background: ORANGE }}><DownloadSimpleIcon size={15} weight="bold" />{t.csv}</button>
                <button type="submit" name="format" value="pdf" className="inline-flex h-10 items-center gap-1.5 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-4 text-[13.5px] font-semibold transition hover:border-[#141416]/30"><FileTextIcon size={15} />{t.pdf}</button>
              </div>
            </form>
          </section>

          <section className={`${CARD} px-5 py-[clamp(12px,2vh,20px)]`}>
            <h2 className="text-[16px] font-bold">{t.aiPolicyTitle}</h2>
            <p className="mt-0.5 text-[13px] text-heading/60">{t.aiPolicyDescription}</p>
            <ActionForm action={saveAiPolicyUrl}>
              <div className="mt-3 flex gap-2.5">
                <label className="min-w-0 flex-1"><span className="sr-only">{t.policyUrl}</span><input type="url" name="aiPolicyUrl" defaultValue={org.aiPolicyUrl ?? ""} maxLength={500} placeholder="https://" className={input} /></label>
                <button type="submit" className="h-10 shrink-0 rounded-[8px] px-4 text-[13.5px] font-semibold text-pf-white" style={{ background: INK }}>{t.policySave}</button>
              </div>
            </ActionForm>
          </section>
        </div>

        {/* The preview scrolls inside its own card, so the page itself never does. */}
        <section className={`${CARD} flex min-h-0 flex-col overflow-hidden`} data-testid="report-preview">
          <div className="border-b border-[var(--pf-ebe4e0)] px-5 py-3.5 print:hidden">
            <h2 className="text-[16px] font-bold">{t.preview}</h2>
            <p className="mt-0.5 text-[12.5px] text-heading/55">{t.previewNote}</p>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto p-4 [scrollbar-width:thin]">
            <ReportPreview doc={preview} />
          </div>
        </section>
      </div>
    </div>
  );
}

export default function ReportPage(props: PageProps<"/virksomhed/rapport">) {
  return (
    <div data-pf-cream>
      <Suspense>
        <Content searchParams={props.searchParams as Promise<{ fejl?: string; ko?: string }>} />
      </Suspense>
    </div>
  );
}
