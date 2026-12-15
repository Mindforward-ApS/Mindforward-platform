import { Suspense } from "react";
import { ClockIcon, DownloadSimpleIcon, TrashIcon } from "@phosphor-icons/react/dist/ssr";
import { ActionForm } from "@/components/admin/action-form";
import { PfSubmitBare as PfSubmit } from "@/components/admin/PfSubmit";
import { AdminTabs } from "@/components/platform/shell/AdminTabs";

import { assertBusinessOrg } from "@/server/admin/context";
import { requireActiveMembership } from "@/server/auth/authz";
import { ADMIN_ROLES } from "@/server/auth/authz-core";
import { guardPage } from "@/server/auth/page-guard";
import { db } from "@/server/db";
import { eraseEmployeeData } from "./actions";
import { getT } from "@/server/i18n/locale";

// /virksomhed/data (§ 10a): export the org's training data and delete an employee's data, as the controller's
// instruction to Mindforward (processor). Exports go through the same allow-listed report data (no free text).
// Platform look (Marco 2026-12-11): tabs, cards and the button family.

const CARD = "rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white";
const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const INPUT = "h-10 w-full rounded-[8px] border border-[#e6e6e9] bg-pf-white px-3 text-[14px] text-heading outline-none focus:border-[#141416]/40";

async function Content() {
  const ctx = await guardPage(async () => {
    const c = await requireActiveMembership(ADMIN_ROLES);
    await assertBusinessOrg(c.membership.organizationId);
    return c;
  }, "/virksomhed/data");
  const t = (await getT()).orgAdmin.orgData;
  const members = await db().membership.findMany({
    where: { organizationId: ctx.membership.organizationId, role: { not: "OWNER" } },
    orderBy: { createdAt: "asc" },
    select: { id: true, user: { select: { name: true, email: true } } },
  });
  return (
    <div className="flex flex-col gap-[clamp(12px,2.2vh,20px)] pt-2 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)] lg:pb-[clamp(8px,1.6vh,16px)]">
      <AdminTabs />
      <div>
        <h1 className="text-[28px] font-extrabold leading-tight tracking-[-0.025em]">{t.title}</h1>
        <p className="mt-1 max-w-[80ch] text-[14px] text-heading/65">{t.intro}</p>
      </div>

      <p className={`${CARD} flex items-start gap-2.5 px-5 py-3 text-[13.5px] text-heading/75`}>
        <ClockIcon size={17} className="mt-0.5 shrink-0 text-heading/55" />
        {t.retention}
      </p>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className={`${CARD} flex flex-col px-5 py-[clamp(14px,2.2vh,20px)]`}>
          <h2 className="text-[16px] font-bold">{t.exportTitle}</h2>
          <p className="mt-0.5 text-[13px] text-heading/60">{t.exportBody}</p>
          <form method="post" action="/api/virksomhed/rapport" className="mt-auto pt-4">
            <input type="hidden" name="format" value="csv" />
            <button type="submit" className="inline-flex h-10 items-center gap-1.5 rounded-[8px] px-4 text-[13.5px] font-semibold text-pf-white" style={{ background: ORANGE }}>
              <DownloadSimpleIcon size={15} weight="bold" />
              {t.exportButton}
            </button>
          </form>
        </section>

        <section className={`${CARD} flex flex-col px-5 py-[clamp(14px,2.2vh,20px)]`}>
          <h2 className="text-[16px] font-bold">{t.deleteTitle}</h2>
          <p className="mt-0.5 text-[13px] text-heading/60">{t.deleteBody}</p>
          <ActionForm action={eraseEmployeeData} testId="erase-form" className="mt-4 flex flex-col gap-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <label>
                <span className="mb-1 block text-[13px] font-semibold">{t.deleteLabel}</span>
                <select name="memberId" required className={INPUT}>
                  {members.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.user.name} · {m.user.email}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className="mb-1 block text-[13px] font-semibold">{t.deleteConfirm}</span>
                <input name="confirm" required autoComplete="off" className={`${INPUT} font-mono`} />
              </label>
            </div>
            <div className="flex justify-end">
              <PfSubmit className="inline-flex h-10 items-center gap-1.5 rounded-[8px] border border-[#e6e6e9] bg-pf-white px-4 text-[13.5px] font-semibold text-[#b42318] transition hover:border-[#b42318]/40 disabled:opacity-50">
                <TrashIcon size={15} />
                {t.deleteButton}
              </PfSubmit>
            </div>
          </ActionForm>
        </section>
      </div>
    </div>
  );
}

export default function OrgDataPage() {
  return (
    <div data-pf-cream>
      <Suspense>
        <Content />
      </Suspense>
    </div>
  );
}
