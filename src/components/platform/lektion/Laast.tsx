import Link from "next/link";
import { LockSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { format } from "@/lib/i18n";
import { getT } from "@/server/i18n/locale";

// A locked course (Marco 2026-12-01): it opens when the course before it is finished.
export async function Laast({ title, before }: { title: string; before: { t: string; href: string } }) {
  const t = (await getT()).learn.old;
  return (
    <div data-pf-cream className="flex flex-col items-center justify-center gap-4 py-24 text-center text-heading">
      <span className="grid size-16 place-items-center rounded-full bg-[#201613] text-white"><LockSimpleIcon size={28} weight="fill" /></span>
      <h1 className="text-[28px] font-extrabold tracking-[-0.02em]">{format(t.locked, { title })}</h1>
      <p className="max-w-[440px] text-[15px] text-heading/70">{format(t.lockedBody, { before: before.t })}</p>
      <Link href={before.href} className="mt-2 inline-flex h-11 items-center rounded-[8px] px-6 text-[14px] font-semibold text-white" style={{ background: "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" }}>{format(t.lockedContinue, { before: before.t })}</Link>
    </div>
  );
}
