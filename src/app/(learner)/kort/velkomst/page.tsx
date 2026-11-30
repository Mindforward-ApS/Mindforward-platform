import type { Metadata } from "next";
import { Suspense } from "react";
import { Hero } from "@/components/platform/oversigt/Oversigt";
import { avatarUrl } from "@/lib/avatar";
import { requireActiveMembership } from "@/server/auth/authz";
import { guardPage } from "@/server/auth/page-guard";

export const metadata: Metadata = { title: "Kort · Velkomst" };

// Card lab (Marco 2026-11-30: "work with every single card"): one card at a time, at its real size on the real
// background, so it can be judged and changed on its own. First card: the welcome card from the dashboard.
async function Content() {
  const ctx = await guardPage(() => requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]), "/kort/velkomst");
  const first = ctx.user.name?.trim().split(/\s+/)[0];
  const src = avatarUrl(ctx.user);
  const photo = src === "/img/profil-marco.webp";
  return (
    <div data-pf-cream className="flex flex-col gap-4">
      <p className="text-[13px] text-[#201613]/55">Kort 1 · Velkomstkort (som det ser ud nu, i fuld størrelse)</p>
      <div className="flex gap-4 pr-[340px]">
        <div className="h-[188px] w-[calc(50%+170px)]"><Hero compact noPerson greeting={first ? `Goddag, ${first}` : "Goddag"} href="/forloeb" photo={photo} /></div>
        {/* Profile card on the right: only the photo with an orange ring. */}
        <section className="fixed inset-y-0 right-0 z-30 flex w-[340px] flex-col items-center bg-white pt-10">
          {/* Orange progress ring, not full: how far you are toward today's goal. */}
          <span className="relative size-[156px]">
            <svg viewBox="0 0 156 156" className="absolute inset-0 size-full -rotate-90" aria-hidden>
              <circle cx="78" cy="78" r="72" fill="none" stroke="#f3eeeb" strokeWidth="3.2" />
              <circle cx="78" cy="78" r="72" fill="none" stroke="#e2643f" strokeWidth="6" strokeLinecap="round" strokeDasharray={2 * Math.PI * 72} strokeDashoffset={2 * Math.PI * 72 * (1 - 0.65)} />
            </svg>
            {src ? <img src={src} alt="" className="absolute inset-[12px] size-[132px] rounded-full object-cover" /> : <span className="absolute inset-[12px] grid place-items-center rounded-full bg-[#201613] text-[34px] font-semibold text-white">{(first ?? "?")[0]}</span>}
          </span>
          <p className="relative mt-0 text-[15px] font-semibold tabular-nums text-[#e2643f]">65<span className="absolute left-full">%</span></p>
        </section>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense>
      <Content />
    </Suspense>
  );
}
