"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRightIcon, CheckIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";

// Searchable list of user-friendly industries in the platform look. Each row is a submit button for the server action
// (works without JS too: the search field simply does nothing then). The list scrolls inside its card.

const CARD = "rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white";

export function IndustryPicker({
  industries,
  current,
  action,
  t,
  back,
}: {
  industries: { id: string; name: string }[];
  current: string | null;
  action: (formData: FormData) => void | Promise<void>;
  t: { search: string; searchPlaceholder: string; empty: string };
  back?: { href: string; label: string };
}) {
  const [q, setQ] = useState("");
  const shown = useMemo(() => {
    const needle = q.trim().toLocaleLowerCase("da");
    return needle ? industries.filter((i) => i.name.toLocaleLowerCase("da").includes(needle)) : industries;
  }, [q, industries]);
  return (
    <section className={`${CARD} flex min-h-0 flex-1 flex-col`}>
      <div className="flex flex-wrap items-center gap-2.5 border-b border-[var(--pf-ebe4e0)] p-4">
        <label className="relative min-w-[220px] flex-1">
          <span className="sr-only">{t.search}</span>
          <MagnifyingGlassIcon size={17} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-heading/45" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="h-10 w-full rounded-[8px] border border-[#e6e6e9] bg-pf-white pr-3 pl-9 text-[14px] text-heading outline-none placeholder:text-heading/40 focus:border-[#141416]/40"
          />
        </label>
        {back && (
          <Link href={back.href} className="inline-flex h-10 items-center rounded-[8px] border border-[#e6e6e9] bg-pf-white px-4 text-[13.5px] font-semibold transition hover:border-[#141416]/30">
            {back.label}
          </Link>
        )}
      </div>
      <div className="relative min-h-0 flex-1 overflow-y-auto p-4 [scrollbar-width:thin]">
        {shown.length === 0 ? (
          <p className="rounded-[8px] border border-dashed border-[#e6e6e9] px-4 py-8 text-center text-[13.5px] text-heading/60">{t.empty}</p>
        ) : (
          <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3" data-testid="industry-list">
            {shown.map((i) => (
              <li key={i.id}>
                <form action={action}>
                  <input type="hidden" name="industryId" value={i.id} />
                  <button
                    type="submit"
                    className={`group flex w-full items-center justify-between gap-3 rounded-[8px] border px-4 py-3 text-left text-[14px] font-semibold transition hover:border-[#141416]/30 ${i.id === current ? "border-[#141416]/40 bg-[#f7f7f8]" : "border-[#e6e6e9] bg-pf-white"}`}
                  >
                    {i.name}
                    {i.id === current ? <CheckIcon size={16} weight="bold" className="shrink-0 text-[#FF7A2F]" /> : <ArrowRightIcon size={15} className="shrink-0 text-heading/40 transition group-hover:translate-x-0.5" />}
                  </button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
