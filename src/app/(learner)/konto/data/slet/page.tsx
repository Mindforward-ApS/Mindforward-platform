import Link from "next/link";
import { Suspense } from "react";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr";
import { ActionForm } from "@/components/admin/action-form";

import { requireUser } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";
import { confirmDeletion } from "../actions";
import { DeleteSubmit } from "../knapper";
import { getT } from "@/server/i18n/locale";

// Landing page for the deletion mail. GET never deletes (mail scanners follow links); the button does.
// Platform look (Marco 2026-12-11).

async function Content({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  await guardPage(() => requireUser(), `/konto/data/slet?token=${encodeURIComponent(token ?? "")}`);
  const m = (await getT());
  const t = m.orgAdmin.myData;
  return (
    <section className="max-w-[640px] rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white p-5">
      <p role="alert" className="flex items-start gap-2.5 rounded-[8px] border border-[#EC333B]/30 px-4 py-3 text-[14px]">
        <WarningIcon size={18} weight="fill" className="mt-0.5 shrink-0 text-[#EC333B]" />
        <span><b className="block font-semibold">{m.account.data.deleteWarning}</b><span className="text-heading/75">{t.confirmBody}</span></span>
      </p>
      <ActionForm action={confirmDeletion} className="mt-4 flex flex-col gap-4">
        <input type="hidden" name="token" value={token ?? ""} />
        <div className="flex flex-wrap items-center justify-end gap-2.5">
          <Link href="/konto/data" className="inline-flex h-10 items-center rounded-[8px] border border-[#e6e6e9] bg-pf-white px-4 text-[13.5px] font-semibold transition hover:border-[#141416]/30">{m.account.data.keepAccount}</Link>
          <DeleteSubmit>{t.confirmButton}</DeleteSubmit>
        </div>
      </ActionForm>
    </section>
  );
}

export default async function ConfirmDeletionPage(props: PageProps<"/konto/data/slet">) {
  return (
    <div data-pf-cream>
      <div className="flex flex-col gap-[clamp(12px,2.2vh,20px)] pt-2 text-heading">
        <div>
          <Link href="/konto/data" className="text-[13.5px] font-semibold hover:underline">← {(await getT()).pages.myDataBack}</Link>
          <h1 className="mt-2 text-[28px] font-extrabold leading-tight tracking-[-0.025em]">{(await getT()).orgAdmin.myData.confirmTitle}</h1>
        </div>
        <Suspense>
          <Content searchParams={props.searchParams as Promise<{ token?: string }>} />
        </Suspense>
      </div>
    </div>
  );
}
