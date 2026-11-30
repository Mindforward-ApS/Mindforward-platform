"use client";

// Leaderboard (Marco 2026-11-30, built after his rankings reference in Mindforward colours and content):
// a coral banner with a team/company switch, the top 3 as cards, then the full ranking with search, filters and a
// table. No leaderboard backend yet: example colleagues (initials only, no invented faces), marked "Eksempeldata".
import { useMemo, useState } from "react";
import { ArrowDownIcon, ArrowUpIcon, CaretDownIcon, InfoIcon, MagnifyingGlassIcon, MinusIcon } from "@phosphor-icons/react";
import { Demo } from "@/components/platform/ui";

export type Row = { name: string; dept: string; team: boolean; streak: number; done: number; points: number; trend: 1 | 0 | -1 };

export const ROWS: Row[] = [
  { name: "Mette Holm", dept: "Salg", team: true, streak: 14, done: 96, points: 2480, trend: 1 },
  { name: "Jonas Berg", dept: "Kundeservice", team: false, streak: 11, done: 91, points: 2310, trend: -1 },
  { name: "Sara Lind", dept: "HR", team: true, streak: 9, done: 88, points: 2195, trend: 0 },
  { name: "Ali Hassan", dept: "Økonomi", team: false, streak: 7, done: 84, points: 1980, trend: 1 },
  { name: "Marco Nielsen", dept: "Ledelse", team: true, streak: 6, done: 79, points: 1840, trend: 1 },
  { name: "Line Dahl", dept: "Salg", team: true, streak: 5, done: 75, points: 1655, trend: -1 },
  { name: "Peter Kjær", dept: "Drift", team: false, streak: 3, done: 68, points: 1420, trend: 0 },
  { name: "Emma Vang", dept: "Kundeservice", team: false, streak: 2, done: 61, points: 1290, trend: -1 },
];
const DEPTS = ["Alle afdelinger", ...Array.from(new Set(ROWS.map((r) => r.dept)))];
const PERIODS = ["Denne uge", "Denne måned", "Hele tiden"];
const MEDAL = [
  { ring: "ring-[#f3c64a]", bg: "bg-[#fff6d8]", fg: "text-[#b98a00]", card: "border-[#f3dc8f]" },
  { ring: "ring-[#c9ccd3]", bg: "bg-[#f1f2f4]", fg: "text-[#6b7280]", card: "border-[var(--pf-ebe4e0)]" },
  { ring: "ring-[#e0a37a]", bg: "bg-[#fbeadf]", fg: "text-[#b3622f]", card: "border-[#efc6a8]" },
];
export const initials = (n: string) => n.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
const nf = new Intl.NumberFormat("da-DK");

function Avatar({ name, me, size = 36 }: { name: string; me?: boolean; size?: number }) {
  return <span className={`grid shrink-0 place-items-center rounded-full font-semibold ${me ? "bg-[var(--coral)] text-pf-white" : "bg-[var(--ink)] text-pf-white"}`} style={{ width: size, height: size, fontSize: size * 0.36 }}>{initials(name)}</span>;
}

function Select({ value, onChange, options, label }: { value: string; onChange: (v: string) => void; options: string[]; label: string }) {
  return (
    <label className="flex flex-col gap-1.5 text-[12px] font-semibold text-heading">
      {label}
      <span className="relative">
        <select value={value} onChange={(e) => onChange(e.target.value)} className="h-10 w-48 appearance-none rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white pl-3 pr-8 text-[13px] font-normal text-heading outline-none focus:border-[var(--ink)]">
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
        <CaretDownIcon size={13} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-pf-muted" />
      </span>
    </label>
  );
}

export function Leaderboard() {
  const [scope, setScope] = useState<"team" | "all">("team");
  const [q, setQ] = useState("");
  const [dept, setDept] = useState(DEPTS[0]);
  const [period, setPeriod] = useState(PERIODS[0]);
  const [info, setInfo] = useState(false);

  const ranked = useMemo(() => ROWS.filter((r) => scope === "all" || r.team).sort((a, b) => b.points - a.points), [scope]);
  const rows = ranked.filter((r) => (dept === DEPTS[0] || r.dept === dept) && r.name.toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <div className="flex flex-col gap-6 text-heading xl:h-[calc(100svh-5rem)] xl:overflow-hidden">
      {/* Banner */}
      <section className="relative flex shrink-0 items-center justify-between gap-6 overflow-hidden rounded-[24px] px-8 py-7 text-pf-white" style={{ background: "radial-gradient(60% 120% at 15% 100%, #ffb27a 0%, rgba(255,178,122,0) 60%), linear-gradient(135deg, #f0803a 0%, #e2643f 55%, #c94a2a 100%)" }}>
        <div className="relative">
          <p className="text-[13px] font-semibold text-pf-white/85">Placering</p>
          <h1 className="mt-1 text-[52px] font-extrabold leading-none tracking-[-0.04em] !text-pf-white">Leaderboard</h1>
        </div>
        <div className="relative inline-flex shrink-0 rounded-full bg-pf-white/15 p-1">
          {([["team", "Mit hold"], ["all", "Hele virksomheden"]] as const).map(([k, t]) => (
            <button key={k} type="button" onClick={() => setScope(k)} aria-pressed={scope === k} className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition ${scope === k ? "bg-[var(--ink)] text-pf-white" : "text-pf-white hover:bg-pf-white/15"}`}>{t}</button>
          ))}
        </div>
      </section>

      {/* Top 3 */}
      <section className="shrink-0">
        <h2 className="flex items-center gap-2.5 text-[24px] font-bold tracking-[-0.02em]">Førende lige nu <Demo /></h2>
        <div className="mt-3 grid gap-4 md:grid-cols-3">
          {ranked.slice(0, 3).map((r, i) => (
            <article key={r.name} className={`overflow-hidden rounded-[16px] border bg-pf-white ${MEDAL[i].card}`}>
              <div className="flex items-center gap-3 px-4 py-4">
                <Avatar name={r.name} me={r.name === "Marco Nielsen"} size={48} />
                <div className="min-w-0 flex-1 leading-tight">
                  <b className="block truncate text-[13px] font-bold uppercase tracking-[0.02em]">{r.name}</b>
                  <span className="text-[18px] font-semibold">{nf.format(r.points)} <span className="text-[13px] font-normal text-pf-muted">point</span></span>
                </div>
                <span className={`grid size-9 place-items-center rounded-full text-[14px] font-bold ring-2 ${MEDAL[i].ring} ${MEDAL[i].bg} ${MEDAL[i].fg}`}>{i + 1}</span>
              </div>
              <div className="grid grid-cols-3 border-t border-[var(--pf-f3eeeb)] text-[11px]">
                {[["Afdeling", r.dept], ["Streak", `${r.streak} dage`], ["Gennemført", `${r.done}%`]].map(([k, v], j) => (
                  <div key={k} className={`px-4 py-3 ${j ? "border-l border-[var(--pf-f3eeeb)]" : ""}`}><span className="block font-medium uppercase tracking-[0.04em] text-pf-muted">{k}</span><b className="mt-0.5 block text-[13px] font-semibold">{v}</b></div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Full ranking: fills the rest of the window and scrolls inside, the column headings stay visible. */}
      <section className="flex min-h-0 flex-1 flex-col">
        <h2 className="text-[24px] font-bold tracking-[-0.02em]">Samlet placering</h2>
        <div className="mt-3 flex flex-wrap items-end gap-4">
          <label className="flex flex-col gap-1.5 text-[12px] font-semibold">
            Søg efter en kollega
            <span className="flex h-10 w-56 items-center gap-2 rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-3 focus-within:border-[var(--ink)]">
              <MagnifyingGlassIcon size={15} className="text-pf-muted" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Søg på navn" className="min-w-0 flex-1 bg-transparent text-[13px] font-normal outline-none placeholder:text-pf-muted" />
            </span>
          </label>
          <Select label="Afdeling" value={dept} onChange={setDept} options={DEPTS} />
          <Select label="Periode" value={period} onChange={setPeriod} options={PERIODS} />
          <button type="button" onClick={() => setInfo(!info)} aria-expanded={info} className="ml-auto inline-flex h-10 items-center gap-2 rounded-[10px] border border-[var(--pf-ebe4e0)] bg-pf-white px-3.5 text-[13px] font-semibold hover:bg-[var(--pf-f7f2ee)]"><InfoIcon size={15} />Sådan tæller point</button>
        </div>
        {info && (
          <p className="mt-3 rounded-[12px] bg-pf-white px-4 py-3 text-[13px] text-pf-muted">
            Du får <b className="text-heading">100 point</b> for en gennemført lektion, <b className="text-heading">50 point</b> for en øvelse i øvemiljøet og <b className="text-heading">10 point</b> for hver dag i din streak. Kun kolleger, der selv har slået leaderboard til, bliver vist.
          </p>
        )}

        <div className="mt-4 min-h-0 flex-1 overflow-y-auto rounded-[16px] border border-[var(--pf-ebe4e0)] bg-pf-white">
          <table className="w-full text-left text-[13px]">
            <thead className="sticky top-0 z-[1] bg-[var(--pf-f7f2ee)] text-[12px] font-semibold text-heading">
              <tr>{["Placering", "Kollega", "Afdeling", "Streak", "Gennemført", "Point"].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const rank = ranked.indexOf(r) + 1, me = r.name === "Marco Nielsen";
                return (
                  <tr key={r.name} className={`border-t border-[var(--pf-f3eeeb)] ${me ? "bg-[var(--pf-fde8dc)]/50" : ""}`}>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-2 text-[15px] font-bold">{rank}.
                        {r.trend === 1 ? <ArrowUpIcon size={12} weight="bold" className="text-[var(--pf-5cbf8f)]" /> : r.trend === -1 ? <ArrowDownIcon size={12} weight="bold" className="text-[var(--coral)]" /> : <MinusIcon size={12} className="text-pf-muted" />}
                      </span>
                    </td>
                    <td className="px-4 py-3"><span className="flex items-center gap-3"><Avatar name={r.name} me={me} size={30} /><b className="font-bold uppercase tracking-[0.02em]">{r.name}{me && <span className="ml-1.5 normal-case text-[var(--coral)]">(dig)</span>}</b></span></td>
                    <td className="px-4 py-3">{r.dept}</td>
                    <td className="px-4 py-3">{r.streak} dage</td>
                    <td className="px-4 py-3">{r.done}%</td>
                    <td className="px-4 py-3 font-bold">{nf.format(r.points)}</td>
                  </tr>
                );
              })}
              {rows.length === 0 && <tr><td colSpan={6} className="px-4 py-8 text-center text-pf-muted">Ingen kolleger matcher din søgning.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
