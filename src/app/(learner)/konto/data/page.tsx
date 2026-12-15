import Link from "next/link";
import { Suspense } from "react";
import { ClockIcon, DownloadSimpleIcon, LockSimpleIcon, ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";
import { ActionForm } from "@/components/admin/action-form";
import { format, intlTag } from "@/lib/i18n";
import { employeeDetail } from "@/server/admin/queries";
import { requireUser } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { requestDeletion } from "./actions";
import { DeleteSubmit } from "./knapper";
import { getLocale, getT } from "@/server/i18n/locale";

/** A date in the UI language, Copenhagen time (Danish: 15.12.2026, English: 12/15/2026). */
function dateIn(tag: string) {
  const f = new Intl.DateTimeFormat(tag, { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Europe/Copenhagen" });
  return (d: Date | null | undefined) => (d ? f.format(d) : "");
}

// L10 Mine data: exactly what the admin sees (same query module as the admin screens), export, delete account.
// Platform look (Marco 2026-12-11): two columns that fit the window; a long list scrolls inside its own card.

const CARD = "rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white";

async function Content() {
  const ctx = await guardPage(() => requireUser(), "/konto/data");
  const m = (await getT());
  const formatDate = dateIn(intlTag(await getLocale()));
  const t = m.orgAdmin;
  const a = m.account.data;
  const orgId = ctx.session.activeOrganizationId;
  const org = orgId ? await db().organization.findUnique({ where: { id: orgId }, select: { name: true, type: true } }) : null;
  const detail = org?.type === "BUSINESS" && orgId ? await employeeDetail(db(), orgId, { userId: ctx.user.id }) : null;
  const none = <span className="text-heading/40">{t.members.none}</span>;
  const rows: [string, React.ReactNode][] = detail
    ? [
        [t.members.columns.name, <span key="n" className="break-words">{detail.row.name} · {detail.row.email}</span>],
        [t.members.columns.role, t.roles[detail.row.role]],
        [t.members.columns.jobRole, detail.row.jobRole ? t.jobRoles[detail.row.jobRole] : none],
        [t.members.columns.track, detail.row.tracks.map((x) => x.name).join(", ") || none],
        [t.members.columns.status, t.members.status[detail.row.status]],
        [t.members.columns.score, detail.row.avgBestScorePct === null ? none : <span key="s" className="tabular-nums">{`${detail.row.avgBestScorePct} %`}</span>],
        [t.members.columns.lastActivity, formatDate(detail.row.lastActivityAt) || none],
      ]
    : [];

  return (
    <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      {/* Left: what the admin sees (or that nobody does). */}
      <section data-testid="admin-sees" className={`${CARD} flex min-h-0 flex-col overflow-hidden`}>
        {detail && org ? (
          <>
            <h2 className="border-b border-[var(--pf-ebe4e0)] px-5 py-3.5 text-[16px] font-bold">{format(t.myData.adminSeesTitle, { organization: org.name })}</h2>
            <div className="min-h-0 flex-1 overflow-y-auto px-5 [scrollbar-width:thin]">
              <dl>
                {rows.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)] gap-4 border-t border-[#141416]/[0.06] py-2.5 text-[13.5px] first:border-0">
                    <dt className="text-heading/55">{k}</dt>
                    <dd className="font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              {detail.modules.length > 0 && (
                <>
                  <h3 className="mt-3 border-t border-[#141416]/[0.06] pt-3 text-[12px] font-semibold tracking-[0.04em] text-heading/50 uppercase">{a.modulesTitle}</h3>
                  <ul>
                    {detail.modules.map((mod) => (
                      <li key={mod.slug} className="flex items-center justify-between gap-4 border-t border-[#141416]/[0.06] py-2 text-[13.5px] first:border-0">
                        <span>{mod.title}</span>
                        <span className="flex shrink-0 gap-3 text-[12.5px] text-heading/55">
                          <span>{t.detail.assignmentStatus[mod.status as keyof typeof t.detail.assignmentStatus] ?? mod.status}</span>
                          {mod.bestScorePct !== null && <span>{`${mod.bestScorePct} %`}</span>}
                          {mod.passedAt && <span>{formatDate(mod.passedAt)}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {detail.row.certificates.length > 0 && (
                <>
                  <h3 className="mt-3 border-t border-[#141416]/[0.06] pt-3 text-[12px] font-semibold tracking-[0.04em] text-heading/50 uppercase">{a.certificatesTitle}</h3>
                  <ul>
                    {detail.row.certificates.map((c) => (
                      <li key={`${c.trackName}-${c.level}`} className="flex items-center justify-between gap-4 border-t border-[#141416]/[0.06] py-2 text-[13.5px] first:border-0">
                        <span>{t.members.columns.certificates}: {c.trackName} · {c.levelLabel}</span>
                        <span className="shrink-0 text-[12.5px] text-heading/55">{formatDate(c.issuedAt)}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <h3 className="mt-3 border-t border-[#141416]/[0.06] pt-3 text-[12px] font-semibold tracking-[0.04em] text-heading/50 uppercase">{t.firstLogin.cannotSeeTitle}</h3>
              <ul className="mt-2 flex flex-col gap-1.5">
                {t.firstLogin.cannotSee.map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-[13.5px]"><LockSimpleIcon size={15} className="mt-0.5 shrink-0 text-heading/45" />{line}</li>
                ))}
              </ul>
              <div className="h-3" />
            </div>
          </>
        ) : (
          <div className="flex flex-col gap-3 p-5">
            <h2 className="text-[16px] font-bold">{a.visibilityTitle}</h2>
            <p className="flex items-start gap-2.5 text-[14px]"><ShieldCheckIcon size={18} className="mt-0.5 shrink-0 text-[#2f9b67]" />{t.myData.noAdmin}</p>
          </div>
        )}
      </section>

      {/* Right: retention, export and delete. */}
      <div className="flex min-h-0 flex-col gap-4">
        <p className="flex items-start gap-2 px-1 text-[12.5px] text-heading/55"><ClockIcon size={14} className="mt-0.5 shrink-0" />{t.myData.promptRetention}</p>

        <section className={`${CARD} px-5 py-[clamp(12px,2vh,20px)]`}>
          <h2 className="text-[16px] font-bold">{t.myData.exportTitle}</h2>
          <p className="mt-0.5 text-[13px] text-heading/60">{t.myData.exportBody}</p>
          <a href="/api/me/export" download className="mt-3 inline-flex h-10 items-center gap-1.5 rounded-[8px] px-4 text-[13.5px] font-semibold text-pf-white" style={{ background: "var(--pf-201613)" }}>
            <DownloadSimpleIcon size={15} weight="bold" />
            {t.myData.exportButton}
          </a>
        </section>

        <section className={`${CARD} px-5 py-[clamp(12px,2vh,20px)]`}>
          <h2 className="text-[16px] font-bold">{t.myData.deleteTitle}</h2>
          <p className="mt-0.5 text-[13px] text-heading/60">{t.myData.deleteBody}</p>
          <ActionForm action={requestDeletion} className="mt-3 flex flex-col items-start gap-3">
            <DeleteSubmit>{t.myData.deleteButton}</DeleteSubmit>
          </ActionForm>
        </section>
      </div>
    </div>
  );
}

export default async function MyDataPage() {
  const m = (await getT());
  return (
    <div data-pf-cream>
      <div className="flex flex-col gap-[clamp(12px,2.2vh,20px)] pt-2 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)] lg:pb-[clamp(8px,1.6vh,16px)]">
        <div>
          <Link href="/konto?fane=privatliv" className="text-[13.5px] font-semibold hover:underline">← {m.pages.common.backToSettings}</Link>
          <h1 className="mt-2 text-[28px] font-extrabold leading-tight tracking-[-0.025em]">{m.orgAdmin.myData.title}</h1>
          <p className="mt-1 text-[14px] text-heading/65">{m.account.data.lead}</p>
        </div>
        <Suspense>
          <Content />
        </Suspense>
      </div>
    </div>
  );
}
