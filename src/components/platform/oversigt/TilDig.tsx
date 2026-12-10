import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

// "Til dig" on the dashboard (Marco 2026-12-10, replaces I dag): one card with a calm list of what needs you now, a
// skub from the leader, the week's goal, a missed exercise. Text rows, no decorative icons; an orange dot marks what is
// new. Example content until skub and the week goal run on real data. The bell in the top bar stays as it is.

export interface TilDigRow {
  key: string;
  title: string;
  when: string;
  detail?: string;
  href?: string;
  photo?: string;
  isNew?: boolean;
}

export function TilDig({ rows, children }: { rows: TilDigRow[]; children?: ReactNode }) {
  return (
    <div data-tour="til-dig" className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white">
      <ul className="min-h-0 flex-1 overflow-hidden px-3.5">
        {rows.map((r) => {
          const body = (
            <>
              {r.photo && (
                <span aria-hidden className="relative mt-0.5 size-8 shrink-0 overflow-hidden rounded-full">
                  <Image src={r.photo} alt="" fill sizes="32px" className="object-cover" />
                </span>
              )}
              <span className="min-w-0 flex-1 leading-snug">
                <span className="flex items-baseline gap-2">
                  <b className="min-w-0 flex-1 truncate text-[13.5px] font-semibold">{r.title}</b>
                  <span className="shrink-0 text-[12px] text-heading/50">{r.when}</span>
                  {r.isNew && <span aria-label="Ny" className="size-1.5 shrink-0 self-center rounded-full bg-[#FF7A2F]" />}
                </span>
                {r.detail && <span className="mt-0.5 line-clamp-2 block text-[13px] text-heading/65">{r.detail}</span>}
              </span>
            </>
          );
          return (
            <li key={r.key} className="border-t border-[#141416]/[0.06] first:border-0">
              {r.href ? (
                <Link href={r.href} className="-mx-2 flex gap-3 rounded-[6px] px-2 py-3 transition hover:bg-[#f7f7f8]">{body}</Link>
              ) : (
                <div className="flex gap-3 py-3">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
      {children}
    </div>
  );
}
