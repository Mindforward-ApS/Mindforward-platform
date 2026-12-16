"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useT } from "@/components/i18n/I18nProvider";

// "Til dig" on the dashboard (Marco 2026-12-10, replaces I dag): one card with a calm list of what needs you now. Text
// rows, no decorative icons; a dot marks what is new. Only real rows (Marco 2026-12-15): the next lesson and an exam
// that is ready. With nothing to show, the card says you are up to date.
// The card takes the free height in the column and shows only the rows that fit whole (no row is cut in half); with three
// or more rows the spare height is shared out between them, fewer rows sit at the top.
// A row can bring its own content (`node`): the weekly AI check-in for companies (Marco 2026-12-16), first while unanswered.

export interface TilDigRow {
  key: string;
  title: string;
  when: string;
  detail?: string;
  href?: string;
  photo?: string;
  isNew?: boolean;
  /** Own content instead of title/detail (the AI check-in). An empty node hides the row. */
  node?: ReactNode;
}

export function TilDig({ rows: all, max = 4, empty, children }: { rows: TilDigRow[]; max?: number; empty?: ReactNode; children?: ReactNode }) {
  // At most `max` messages (Marco 2026-12-10: four).
  const rows = all.slice(0, max);
  const isNew = useT().app.forYou.isNew;
  const list = useRef<HTMLUListElement>(null);
  const [fit, setFit] = useState(rows.length);
  useLayoutEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const measure = () => {
      const items = [...ul.children] as HTMLElement[];
      items.forEach((li) => (li.hidden = false));
      const n = Math.max(1, items.filter((li) => li.offsetTop + li.offsetHeight <= ul.clientHeight + 1).length);
      // Set it on the DOM too: when the count is unchanged React does not render again.
      items.forEach((li, i) => (li.hidden = i >= n));
      setFit(n);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(ul);
    // A row with its own content can change height (the AI check-in's next question), so watch it too.
    [...ul.children].forEach((li) => li.hasAttribute("data-own") && ro.observe(li));
    return () => ro.disconnect();
  }, [rows.length]);
  return (
    <div data-tour="til-dig" className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white">
      {rows.length === 0 && empty && <div className="px-3.5 py-3">{empty}</div>}
      {rows.length > 0 && <ul ref={list} className="relative flex min-h-0 flex-1 flex-col overflow-hidden px-3.5">
        {rows.map((r, i) => {
          if (r.node) return (
            <li key={r.key} data-own hidden={i >= fit} className={`flex shrink-0 border-t ${rows.length >= 3 ? "grow" : ""} border-[#141416]/[0.06] first:border-0 empty:hidden [&[hidden]]:hidden`}>{r.node}</li>
          );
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
                  {r.isNew && <span aria-label={isNew} className="size-1.5 shrink-0 self-center rounded-full bg-[#141416]/70" />}
                </span>
                {r.detail && <span className="mt-0.5 line-clamp-2 block text-[13px] text-heading/65">{r.detail}</span>}
              </span>
            </>
          );
          return (
            <li key={r.key} hidden={i >= fit} className={`flex shrink-0 border-t ${rows.length >= 3 ? "grow" : ""} border-[#141416]/[0.06] first:border-0 [&[hidden]]:hidden`}>
              {r.href ? (
                <Link href={r.href} className="-mx-2 flex flex-1 items-center gap-3 rounded-[6px] px-2 py-3 transition hover:bg-[#f7f7f8]">{body}</Link>
              ) : (
                <div className="flex flex-1 items-center gap-3 py-3">{body}</div>
              )}
            </li>
          );
        })}
      </ul>}
      {children}
    </div>
  );
}
