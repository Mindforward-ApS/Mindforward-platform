"use client";
// Mit hold, version H "Liste" (Marco 2026-11-03: "H er klart bedst"; built for up to 400 people), ported 1:1 to /hold.
// A real people table: search, filters, sort, select many, bulk Skub, pagination; only the table scrolls.
// Real data: the company's active employees (status, best score, last activity, forløb progress, job role as
// department, assigned tool). Never answers or prompt texts. "Skub" has no backend yet: the dialog and the toast are
// example behaviour (marked "Eksempeldata"); nothing is sent.
import Link from "next/link";
import { InviteButton } from "@/components/platform/shell/InviteButton";
import { AdminTabs } from "@/components/platform/shell/AdminTabs";
import { useMemo, useState } from "react";
import { BellRingingIcon, CaretDownIcon, CaretUpIcon, CheckIcon, DownloadSimpleIcon, EnvelopeSimpleIcon, LockSimpleIcon, MagnifyingGlassIcon, SparkleIcon, XIcon } from "@phosphor-icons/react";
import { Demo } from "@/components/platform/ui";
import { useLocale, useT } from "@/components/i18n/I18nProvider";
import { format, intlTag } from "@/lib/i18n/client";
import type { Messages } from "@/lib/i18n/client";

type TT = Messages["pages"]["team"];
/** Number formatting in the UI language. */
const useNum = () => { const tag = intlTag(useLocale()); return (n: number) => n.toLocaleString(tag); };

// The platform orange (Marco 2026-12-10): the same gradient as the dashboard buttons, not the old flat coral.
const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const O = "#8a8a92", GREEN = "var(--pf-5cbf8f)", AMBER = "var(--pf-f0b03c)", INK = "var(--pf-201613)", LINE = "var(--pf-f1e9e4)";
const card = "relative min-w-0 rounded-[10px] bg-pf-white";

export type State = "new" | "idle" | "active" | "done";
export type P = { id: number; name: string; first: string; initials: string; dept: string; role: string; tool: string; progress: number; score: number | null; lastDays: number; state: State };
export interface Dept {
  id: string;
  name: string;
}

const count = (l: P[], s: State) => l.filter((p) => p.state === s).length;
const lastLabel = (p: P, t: TT) => (p.lastDays >= 99 ? t.never : p.lastDays === 0 ? t.today : p.lastDays === 1 ? t.yesterday : format(t.daysAgo, { n: p.lastDays }));
// Labels: t.pages.team.states[state].
const STATE = {
  new: { c: "var(--pf-7d6e68)", bg: "var(--pf-f3eeeb)", bar: "var(--pf-d9ccc5)" },
  idle: { c: "var(--pf-8a5a00)", bg: "var(--pf-fdf3dc)", bar: AMBER },
  active: { c: "#52525b", bg: "#f1f1f3", bar: O },
  done: { c: "var(--pf-2f8a5c)", bg: "var(--pf-e8f6ee)", bar: GREEN },
} as const;

function Pill({ s }: { s: State }) {
  const x = STATE[s];
  const label = useT().pages.team.states[s];
  return <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-[4px] px-2 py-0.5 text-[10.5px] font-semibold" style={{ color: x.c, background: x.bg }}><i className="size-1.5 rounded-full" style={{ background: x.c }} />{label}</span>;
}
function Initials({ p, size = 30 }: { p: P; size?: number }) {
  return <span className="grid shrink-0 place-items-center rounded-full font-semibold" style={{ width: size, height: size, fontSize: size * 0.36, background: STATE[p.state].bg, color: p.state === "new" ? INK : STATE[p.state].c }}>{p.initials}</span>;
}
// ——— Bulk Skub ———
function useBulk() {
  const t = useT().pages.team;
  const [target, setTarget] = useState<{ label: string; list: P[] } | null>(null);
  const [sent, setSent] = useState<Set<number>>(new Set());
  const [toast, setToast] = useState<string | null>(null);
  const send = () => {
    if (!target) return;
    setSent((s) => new Set([...s, ...target.list.map((p) => p.id)]));
    setToast(format(t.toast, { n: target.list.length, who: target.list.length === 1 ? t.person : t.people }));
    setTarget(null);
    setTimeout(() => setToast(null), 2800);
  };
  return { target, setTarget, sent, send, toast };
}
type Bulk = ReturnType<typeof useBulk>;

function BulkDialog({ b }: { b: Bulk }) {
  const t = b.target;
  const { team: tt, common } = useT().pages;
  const num = useNum();
  const [text, setText] = useState("");
  const [mail, setMail] = useState(true);
  const [forLabel, setForLabel] = useState<string | null>(null);
  if (t && forLabel !== t.label) {
    setForLabel(t.label);
    setMail(true);
    setText(t.list.every((p) => p.state === "new") ? tt.msgNew : tt.msgStarted);
  }
  return (
    <>
      {t && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-[var(--pf-201613)]/40 p-4 backdrop-blur-[2px]" onClick={() => b.setTarget(null)}>
          <div role="dialog" aria-modal aria-label={format(tt.dialogLabel, { label: t.label })} className="w-full max-w-[500px] rounded-[10px] bg-pf-white p-6 shadow-[0_30px_80px_-20px_rgba(32,22,19,.5)]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full text-pf-white" style={{ background: ORANGE }}><BellRingingIcon size={20} weight="fill" /></span>
              <div className="min-w-0 flex-1"><p className="flex items-center gap-2 text-[16px] font-semibold text-heading">{format(tt.dialogTitle, { n: num(t.list.length), who: t.list.length === 1 ? tt.person : tt.people })} <Demo /></p><p className="text-[12px] text-pf-muted">{t.label}</p></div>
              <button onClick={() => b.setTarget(null)} aria-label={common.close} className="grid size-8 place-items-center rounded-full text-pf-muted hover:bg-[var(--pf-f3eeeb)]"><XIcon size={15} /></button>
            </div>
            <div className="mt-4 flex -space-x-2">{t.list.slice(0, 8).map((p) => <span key={p.id} className="rounded-full ring-2 ring-pf-white"><Initials p={p} size={30} /></span>)}{t.list.length > 8 && <span className="grid size-[30px] place-items-center rounded-full bg-[var(--pf-201613)] text-[10px] font-semibold text-pf-white ring-2 ring-pf-white">+{t.list.length - 8}</span>}</div>
            <label className="mt-5 block text-[12px] font-semibold text-heading" htmlFor="bulk-text">{tt.message}</label>
            <textarea id="bulk-text" value={text} onChange={(e) => setText(e.target.value)} rows={4} className="mt-1.5 w-full resize-none rounded-[10px] border border-[var(--pf-ece4df)] p-3 text-[13.5px] leading-[1.55] text-heading outline-none focus:border-[var(--pf-201613)]" />
            <p className="mt-1 flex items-center gap-1 text-[11px] text-pf-muted"><SparkleIcon size={12} weight="fill" style={{ color: O }} />{tt.placeholderHint}</p>
            <label className="mt-4 flex cursor-pointer items-center justify-between rounded-[10px] bg-[var(--pf-f7f2ee)] px-3.5 py-3">
              <span className="flex items-center gap-2 text-[13px] text-heading"><EnvelopeSimpleIcon size={16} />{tt.alsoMail}</span>
              <button type="button" role="switch" aria-checked={mail} onClick={() => setMail(!mail)} className="relative h-6 w-10 rounded-full transition" style={{ background: mail ? INK : "var(--pf-d9ccc5)" }}><span className="absolute top-0.5 size-5 rounded-full bg-pf-white transition-all" style={{ left: mail ? 18 : 2 }} /></button>
            </label>
            <p className="mt-3 flex items-center gap-1.5 text-[11.5px] text-pf-muted"><LockSimpleIcon size={13} />{tt.private}</p>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => b.setTarget(null)} className="h-10 rounded-[8px] px-4 text-[13px] font-medium text-heading hover:bg-[var(--pf-f3eeeb)]">{common.cancel}</button>
              <button onClick={b.send} disabled={!text.trim()} className="inline-flex h-10 items-center gap-1.5 rounded-[8px] px-5 text-[13px] font-semibold text-pf-white disabled:opacity-40" style={{ background: ORANGE }}><BellRingingIcon size={14} weight="fill" />{format(t.list.length === 1 ? tt.sendOne : tt.sendMany, { n: num(t.list.length) })}</button>
            </div>
          </div>
        </div>
      )}
      {b.toast && <div role="status" className="fixed bottom-20 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-[var(--pf-201613)] px-4 py-2.5 text-[13px] font-medium text-pf-white shadow-[0_12px_32px_rgba(32,22,19,.35)]"><CheckIcon size={13} weight="bold" className="mr-1.5 inline" style={{ color: GREEN }} />{b.toast}</div>}
    </>
  );
}

function BulkBtn({ b, label, list, dark, small }: { b: Bulk; label: string; list: P[]; dark?: boolean; small?: boolean }) {
  const t = useT().pages.team;
  const num = useNum();
  const open = list.filter((p) => !b.sent.has(p.id));
  if (!list.length) return null;
  if (!open.length) return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 font-semibold ${small ? "h-7 text-[11px]" : "h-9 text-[12px]"}`} style={{ color: "var(--pf-2f8a5c)", background: dark ? "var(--pf-rgba-92-191-143-15)" : "var(--pf-e8f6ee)" }}><CheckIcon size={12} weight="bold" />{t.nudged}</span>;
  return <button onClick={() => b.setTarget({ label, list: open })} className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-[8px] px-3.5 font-semibold text-pf-white transition hover:-translate-y-px ${small ? "h-7 text-[11px]" : "h-9 text-[12px]"}`} style={{ background: ORANGE }}><BellRingingIcon size={small ? 12 : 13} weight="fill" />{t.nudge}{list.length > 1 ? ` ${num(open.length)}` : ""}</button>;
}

function Header({ sub }: { sub: string }) {
  const all = useT().pages;
  return (
    <header className="flex flex-wrap items-end justify-between gap-3 px-1 pt-1">
      <div><AdminTabs /><h1 className="mt-4 text-[28px] font-semibold leading-none tracking-[-0.025em] text-heading">{all.team.title}</h1><p className="mt-1.5 text-[12.5px] text-pf-muted">{sub}</p></div>
      <div className="flex items-center gap-2"><Link href="/virksomhed/rapport" className="inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-pf-white px-3.5 text-[12.5px] font-medium text-heading hover:bg-[var(--pf-f3eeeb)]"><DownloadSimpleIcon size={14} />{all.team.export}</Link><InviteButton isCompanyAdmin trigger={{ label: all.common.invite, className: "inline-flex h-9 items-center gap-1.5 rounded-[8px] px-3.5 text-[12.5px] font-semibold text-pf-white", style: { background: INK } }} /></div>
    </header>
  );
}

// ——— H · Liste ———
function Th({ k, sort, setSort, children, className = "" }: { k: SortKey; sort: { k: SortKey; dir: 1 | -1 }; setSort: (s: { k: SortKey; dir: 1 | -1 }) => void; children: React.ReactNode; className?: string }) {
  return (
    <th className={`font-semibold ${className}`}><button onClick={() => setSort({ k, dir: sort.k === k ? (sort.dir === 1 ? -1 : 1) : -1 })} className="inline-flex items-center gap-1 uppercase hover:text-heading">{children}{sort.k === k && (sort.dir === 1 ? <CaretUpIcon size={11} /> : <CaretDownIcon size={11} />)}</button></th>
  );
}
type SortKey = "name" | "progress" | "score" | "lastDays";
const PAGE = 25;
export function HoldListe({ people, depts, tools, orgName }: { people: P[]; depts: Dept[]; tools: string[]; orgName: string }) {
  const deptName = (id: string) => depts.find((d) => d.id === id)?.name ?? id;
  const all = useT().pages;
  const t = all.team;
  const num = useNum();
  const b = useBulk();
  const [q, setQ] = useState("");
  const [dept, setDept] = useState("alle");
  const [state, setState] = useState<State | "alle">("alle");
  const [tool, setTool] = useState("alle");
  const [sort, setSort] = useState<{ k: SortKey; dir: 1 | -1 }>({ k: "lastDays", dir: -1 });
  const [page, setPage] = useState(0);
  const [sel, setSel] = useState<Set<number>>(new Set());
  const list = useMemo(() => {
    const n = q.trim().toLowerCase();
    return people
      .filter((p) => (!n || p.name.toLowerCase().includes(n) || p.role.toLowerCase().includes(n)) && (dept === "alle" || p.dept === dept) && (state === "alle" || p.state === state) && (tool === "alle" || p.tool === tool))
      .sort((a, z) => { const x = a[sort.k] ?? -1, y = z[sort.k] ?? -1; return (x > y ? 1 : x < y ? -1 : 0) * sort.dir; });
  }, [people, q, dept, state, tool, sort]);
  const pages = Math.max(1, Math.ceil(list.length / PAGE));
  const p0 = Math.min(page, pages - 1);
  const rows = list.slice(p0 * PAGE, p0 * PAGE + PAGE);
  const allOnPage = rows.length > 0 && rows.every((r) => sel.has(r.id));
  const toggle = (id: number) => setSel((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const reset = () => setPage(0);

  const chips: [State | "alle", string, number][] = [["alle", t.chips.alle, people.length], ["new", t.chips.new, count(people, "new")], ["idle", t.chips.idle, count(people, "idle")], ["active", t.chips.active, count(people, "active")], ["done", t.chips.done, count(people, "done")]];
  const selected = people.filter((p) => sel.has(p.id));
  return (
    <div data-pf-fill className="flex flex-col gap-3 lg:h-[max(600px,calc(100svh-5.9rem))]">
      <Header sub={format(t.sub, { org: orgName, n: num(people.length), employees: people.length === 1 ? t.employee : t.employees, d: depts.length, departments: depts.length === 1 ? t.department : t.departments })} />
      <section className="flex flex-wrap gap-2">
        {chips.map(([k, t, n]) => <button key={k} onClick={() => { setState(k); reset(); }} aria-pressed={state === k} className={`inline-flex h-9 items-center gap-2 rounded-[8px] px-4 text-[12.5px] font-medium transition ${state === k ? "bg-[var(--pf-201613)] text-pf-white" : "bg-pf-white text-heading hover:bg-[var(--pf-f3eeeb)]"}`}>{k !== "alle" && <i className="size-2 rounded-full" style={{ background: STATE[k as State].bar }} />}{t}<span className={`tabular-nums ${state === k ? "text-pf-white/60" : "text-pf-muted"}`}>{n}</span></button>)}
      </section>
      <section className={`${card} flex min-h-0 flex-1 flex-col p-[18px] pb-3`}>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <label className="relative min-w-[220px] flex-1"><span className="sr-only">{all.common.search}</span><MagnifyingGlassIcon size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-pf-muted" /><input value={q} onChange={(e) => { setQ(e.target.value); reset(); }} placeholder={format(t.searchPlaceholder, { n: people.length })} className="h-9 w-full rounded-[10px] border border-[var(--pf-ece4df)] pl-9 pr-3 text-[12.5px] outline-none focus:border-[var(--pf-201613)]" /></label>
          {[[t.deptLabel, dept, setDept, [["alle", t.allDepts], ...depts.map((d) => [d.id, d.name])]], [t.toolLabel, tool, setTool, [["alle", t.allTools], ...tools.map((x) => [x, x])]]].map(([label, val, set, opts]) => (
            <label key={label as string} className="relative"><span className="sr-only">{label as string}</span><select value={val as string} onChange={(e) => { (set as (v: string) => void)(e.target.value); reset(); }} className="h-9 appearance-none rounded-[10px] border border-[var(--pf-ece4df)] bg-pf-white pl-3 pr-8 text-[12.5px] font-medium text-heading outline-none">{(opts as string[][]).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select><CaretDownIcon size={12} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-pf-muted" /></label>
          ))}
          <span className="ml-auto text-[12px] tabular-nums text-pf-muted">{format(t.peopleCount, { n: num(list.length) })}</span>
        </div>
        {sel.size > 0 && (
          <div className="mt-3 flex shrink-0 flex-wrap items-center gap-3 rounded-[10px] px-3.5 py-2.5 text-pf-white" style={{ background: INK }}>
            <span className="text-[13px] font-semibold">{format(t.selected, { n: sel.size })}</span>
            <button onClick={() => setSel(new Set())} className="text-[12px] text-pf-white/60 underline underline-offset-4 hover:text-pf-white">{t.deselect}</button>
            <span className="ml-auto flex gap-2">
              <Link href="/virksomhed/rapport" className="inline-flex h-8 items-center gap-1.5 rounded-[8px] bg-pf-white/10 px-3 text-[12px] font-medium hover:bg-pf-white/15"><DownloadSimpleIcon size={13} />{t.export}</Link>
              <BulkBtn b={b} label={format(t.selectedPeople, { n: sel.size })} list={selected} dark small />
            </span>
          </div>
        )}
        <div className="mt-3 min-h-0 flex-1 overflow-auto overscroll-contain">
          <table className="w-full min-w-[880px] text-left">
            <thead className="sticky top-0 z-[1] bg-pf-white text-[10.5px] tracking-[0.07em] text-pf-muted"><tr className="border-b" style={{ borderColor: LINE }}>
              <th className="w-10 py-2.5 pl-2"><input type="checkbox" aria-label={t.selectAll} checked={allOnPage} onChange={() => setSel((s) => { const n = new Set(s); rows.forEach((r) => (allOnPage ? n.delete(r.id) : n.add(r.id))); return n; })} className="size-4 accent-[var(--pf-201613)]" /></th>
              <Th k="name" sort={sort} setSort={setSort}>{t.cols.name}</Th><th className="font-semibold uppercase">{t.cols.dept}</th><th className="font-semibold uppercase">{t.cols.status}</th><Th k="progress" sort={sort} setSort={setSort}>{t.cols.progress}</Th><Th k="score" sort={sort} setSort={setSort} className="text-right">{t.cols.score}</Th><Th k="lastDays" sort={sort} setSort={setSort} className="pl-6">{t.cols.last}</Th><th className="pr-2" />
            </tr></thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.id} className={`border-b text-[12.5px] last:border-0 ${sel.has(p.id) ? "bg-[var(--pf-fbf6f3)]" : "hover:bg-[var(--pf-fbf8f6)]"}`} style={{ borderColor: LINE }}>
                  <td className="py-2.5 pl-2"><input type="checkbox" aria-label={format(t.select, { name: p.name })} checked={sel.has(p.id)} onChange={() => toggle(p.id)} className="size-4 accent-[var(--pf-201613)]" /></td>
                  <td><span className="flex items-center gap-2.5"><Initials p={p} /><span className="min-w-0"><b className="block truncate font-semibold text-heading">{p.name}</b><small className="text-[11px] text-pf-muted">{p.role} · {p.tool}</small></span></span></td>
                  <td className="text-heading">{deptName(p.dept)}</td>
                  <td><Pill s={p.state} /></td>
                  <td><span className="flex items-center gap-2"><span className="h-1.5 w-24 overflow-hidden rounded-full bg-[var(--pf-f3eeeb)]"><span className="block h-full rounded-full" style={{ width: `${p.progress}%`, background: STATE[p.state].bar }} /></span><small className="w-8 text-[11px] tabular-nums text-pf-muted">{p.progress}%</small></span></td>
                  <td className="text-right font-semibold tabular-nums text-heading">{p.score ?? "–"}</td>
                  <td className={`pl-6 tabular-nums ${p.lastDays > 3 && p.lastDays < 99 ? "font-semibold text-[var(--pf-8a5a00)]" : "text-pf-muted"}`}>{lastLabel(p, t)}</td>
                  <td className="pr-2 text-right">{(p.state === "new" || p.state === "idle") && <BulkBtn b={b} label={p.name} list={[p]} small />}</td>
                </tr>
              ))}
              {rows.length === 0 && <tr><td colSpan={8} className="py-16 text-center text-[13px] text-pf-muted">{t.noMatch}</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="flex shrink-0 items-center justify-between border-t pt-3 text-[12px] text-pf-muted" style={{ borderColor: LINE }}>
          <span className="tabular-nums">{format(t.showing, { from: list.length ? p0 * PAGE + 1 : 0, to: Math.min(list.length, (p0 + 1) * PAGE), n: num(list.length) })}</span>
          <span className="flex items-center gap-1">
            <button disabled={p0 === 0} onClick={() => setPage(p0 - 1)} className="h-8 rounded-[8px] px-3 font-medium text-heading hover:bg-[var(--pf-f3eeeb)] disabled:opacity-30">{t.prev}</button>
            <span className="px-2 tabular-nums">{format(t.page, { p: p0 + 1, n: pages })}</span>
            <button disabled={p0 >= pages - 1} onClick={() => setPage(p0 + 1)} className="h-8 rounded-[8px] px-3 font-medium text-heading hover:bg-[var(--pf-f3eeeb)] disabled:opacity-30">{t.next}</button>
          </span>
        </div>
      </section>
      <BulkDialog b={b} />
    </div>
  );
}
