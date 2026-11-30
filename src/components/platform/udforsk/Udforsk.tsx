"use client";

// Udforsk (Marco 2026-11-30, built after his "Discover" reference with Mindforward content): left = banner, top courses,
// two big cards (Øvemiljø, Community) and three small ones (Præstationer, Spørg Miwa, Hjælp); right = the leaderboard
// (key numbers, team/company switch and the ranking). Courses are real; the leaderboard is example data.
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowDownIcon, ArrowRightIcon, ArrowUpIcon, BookmarkSimpleIcon, ClockCounterClockwiseIcon, FlaskIcon, ListPlusIcon, MinusIcon, QuestionIcon, SparkleIcon, TrophyIcon, UsersThreeIcon } from "@phosphor-icons/react";
import { coverFor } from "@/components/platform/kurser/covers";
import { initials, ROWS } from "@/components/platform/leaderboard/Leaderboard";
import { Demo } from "@/components/platform/ui";

export interface UdforskCourse { slug: string; title: string; total: number; href: string }

const EXAMPLE: UdforskCourse[] = [
  { slug: "chatgpt", title: "ChatGPT", total: 8, href: "/forloeb" },
  { slug: "claude", title: "Claude", total: 8, href: "/forloeb" },
  { slug: "copilot", title: "Copilot", total: 6, href: "/forloeb" },
  { slug: "prompting", title: "Prompting", total: 5, href: "/moduler" },
  { slug: "sikkerhed", title: "AI-sikkerhed", total: 4, href: "/moduler" },
  { slug: "data", title: "Data og AI", total: 6, href: "/moduler" },
];
const nf = new Intl.NumberFormat("da-DK");
const ME = "Marco Nielsen";

function Stat({ label, value, sub, up }: { label: string; value: string; sub: string; up?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[14px] border border-[var(--pf-ebe4e0)] bg-pf-white">
      <div className="flex items-center justify-between bg-[var(--ink)] px-3 py-1.5 text-[11px] font-semibold text-pf-white">{label}<span className="size-1.5 rounded-full bg-[var(--coral)]" /></div>
      <div className="px-3 py-2.5">
        <b className="block text-[22px] font-bold leading-none tracking-[-0.02em] text-heading">{value}</b>
        <span className={`mt-1 inline-flex items-center gap-0.5 text-[11px] font-medium ${up === undefined ? "text-pf-muted" : up ? "text-[var(--pf-2f9b67,#2f9b67)]" : "text-[var(--coral)]"}`}>
          {up === true && <ArrowUpIcon size={10} weight="bold" />}{up === false && <ArrowDownIcon size={10} weight="bold" />}{sub}
        </span>
      </div>
    </div>
  );
}

export function Udforsk({ courses: real }: { courses: UdforskCourse[] }) {
  const [scope, setScope] = useState<"team" | "all">("team");
  const courses = real.length ? [...real, ...EXAMPLE.filter((e) => !real.some((r) => r.slug === e.slug))].slice(0, 6) : EXAMPLE;
  const ranked = ROWS.filter((r) => scope === "all" || r.team).sort((a, b) => b.points - a.points);
  const me = ranked.find((r) => r.name === ME);
  const teamPoints = ROWS.filter((r) => r.team).reduce((s, r) => s + r.points, 0);

  return (
    <div className="grid gap-6 text-heading xl:-mb-6 xl:h-[calc(100svh-5rem)] xl:grid-cols-[minmax(0,1fr)_340px]">
      {/* Left */}
      <div className="flex min-w-0 flex-col gap-5">
        <div className="flex items-center justify-between">
          <h1 className="text-[30px] font-bold tracking-[-0.02em]">Udforsk</h1>
          <div className="flex gap-1.5 text-heading">
            {[[BookmarkSimpleIcon, "Gemte", "/forloeb"], [ClockCounterClockwiseIcon, "Senest set", "/forloeb"], [ListPlusIcon, "Alle moduler", "/moduler"]].map(([I, t, h]) => {
              const Icon = I as typeof BookmarkSimpleIcon;
              return <Link key={t as string} href={h as string} aria-label={t as string} title={t as string} className="grid size-9 place-items-center rounded-full hover:bg-pf-white"><Icon size={20} /></Link>;
            })}
          </div>
        </div>

        {/* Banner */}
        <Link href="/forloeb" className="relative block h-[212px] shrink-0 overflow-hidden rounded-[20px] px-7 py-6 text-pf-white" style={{ background: "radial-gradient(55% 120% at 80% 110%, #ffb27a 0%, rgba(255,178,122,0) 60%), linear-gradient(135deg, #3a2722 0%, #201613 45%, #b8482a 100%)" }}>
          <span className="flex items-center gap-1.5 text-[12px] font-semibold text-pf-white/85"><SparkleIcon size={14} weight="fill" className="text-[#ffb27a]" />Mindforward</span>
          <p className="mt-4 max-w-[17rem] text-[24px] font-extrabold uppercase leading-[1.05] tracking-[-0.01em]">Din næste AI-færdighed venter</p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#ffb27a]">Se alle kurser <ArrowRightIcon size={13} weight="bold" /></span>
          <Image src="/img/miwa-star.webp" alt="" width={150} height={162} className="pointer-events-none absolute bottom-[-18px] right-10 h-[205px] w-auto drop-shadow-[0_14px_24px_rgba(0,0,0,.35)]" />
          <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">{[0, 1, 2, 3].map((i) => <i key={i} className={`h-1.5 rounded-full ${i === 0 ? "w-5 bg-pf-white" : "w-1.5 bg-pf-white/40"}`} />)}</span>
        </Link>

        {/* Top courses */}
        <section className="shrink-0">
          <div className="flex items-baseline justify-between">
            <h2 className="text-[19px] font-bold tracking-[-0.01em]">Topkurser <span className="text-[12px] font-medium text-pf-muted">(denne uge)</span></h2>
            <Link href="/forloeb" className="text-[12.5px] font-semibold text-[var(--coral)] hover:underline">Se alle</Link>
          </div>
          <div className="mt-3 grid grid-cols-6 gap-2 text-center">
            {courses.map((c) => (
              <Link key={c.slug} href={c.href} className="group flex flex-col items-center">
                <span className="relative size-[62px] overflow-hidden rounded-full ring-1 ring-[var(--pf-ebe4e0)] transition group-hover:ring-2 group-hover:ring-[var(--coral)]">
                  <Image src={coverFor(c.slug)} alt="" fill sizes="62px" className="object-cover" />
                </span>
                <b className="mt-2 w-full truncate text-[12.5px] font-semibold">{c.title}</b>
                <span className="text-[11px] text-pf-muted">{c.total} lektioner</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Two big + three small */}
        {/* This row takes up any space left, so the left column ends level with the leaderboard. */}
        <div className="grid min-h-[152px] flex-1 grid-cols-2 gap-3">
          <Link href="/sandkasse" className="relative h-full overflow-hidden rounded-[18px] border border-[var(--pf-ebe4e0)] p-4 transition hover:-translate-y-px" style={{ background: "#fbe1d6" }}>
            <b className="relative z-[1] block max-w-[7rem] text-[18px] font-bold leading-tight">Øvemiljø</b>
            <span className="relative z-[1] mt-1 block text-[12px] text-heading/70">Øv på rigtige opgaver</span>
            <FlaskIcon aria-hidden size={130} weight="duotone" className="absolute -bottom-4 right-3 text-[var(--coral)]" />
          </Link>
          <Link href="/community" className="relative h-full overflow-hidden rounded-[18px] border border-[var(--pf-ebe4e0)] p-4 transition hover:-translate-y-px" style={{ background: "#fff1c2" }}>
            <b className="relative z-[1] block max-w-[7rem] text-[18px] font-bold leading-tight">Community</b>
            <span className="relative z-[1] mt-1 block text-[12px] text-heading/70">Del tips med kolleger</span>
            <UsersThreeIcon aria-hidden size={130} weight="duotone" className="absolute -bottom-4 right-3 text-[#c79300]" />
          </Link>
        </div>
        <div className="grid shrink-0 grid-cols-3 gap-3">
          {([[TrophyIcon, "Præstationer", "/praestationer", "#b98a00"], [SparkleIcon, "Spørg Miwa", "/miwa", "var(--coral)"], [QuestionIcon, "Hjælp", "/hjaelp", "#3d63d1"]] as const).map(([Icon, t, h, c]) => (
            <Link key={t} href={h} className="flex h-[92px] flex-col items-center justify-center gap-2 rounded-[18px] border border-[var(--pf-ebe4e0)] bg-pf-white transition hover:-translate-y-px">
              <Icon size={26} weight="duotone" style={{ color: c }} /><span className="text-[13px] font-semibold">{t}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Right: the leaderboard */}
      <aside className="flex min-h-0 flex-col rounded-[20px] bg-pf-white p-4 xl:-mr-3 xl:h-[calc(100%+0.75rem)] xl:rounded-b-none xl:rounded-r-none">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-[16px] font-bold">Leaderboard <Demo /></h2>
          <Link href="/leaderboard" className="text-[12px] font-semibold text-[var(--coral)] hover:underline">Se alt</Link>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <Stat label="Din placering" value={me ? `#${ranked.indexOf(me) + 1}` : "–"} sub="2 pladser op" up />
          <Stat label="Dine point" value={nf.format(me?.points ?? 0)} sub="+180 i denne uge" up />
          <Stat label="Din streak" value={`${me?.streak ?? 0} dage`} sub="Rekord: 12 dage" />
          <Stat label="Holdets point" value={nf.format(teamPoints)} sub="-3 % fra sidste uge" up={false} />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {([["team", "Mit hold"], ["all", "Hele virksomheden"]] as const).map(([k, t]) => (
            <button key={k} type="button" onClick={() => setScope(k)} aria-pressed={scope === k} className={`h-10 rounded-full border text-[13px] font-semibold transition ${scope === k ? "border-[var(--ink)] bg-[var(--ink)] text-pf-white" : "border-[var(--pf-ebe4e0)] text-heading hover:bg-[var(--pf-f7f2ee)]"}`}>{t}</button>
          ))}
        </div>
        <ol className="mt-2 min-h-0 flex-1 overflow-y-auto">
          {ranked.map((r, i) => {
            const mine = r.name === ME;
            return (
              <li key={r.name} className={`flex items-center gap-3 border-b border-[var(--pf-f3eeeb)] px-1 py-2.5 last:border-0 ${mine ? "rounded-[10px] bg-[var(--pf-fde8dc)]/50" : ""}`}>
                <span className={`grid size-9 shrink-0 place-items-center rounded-full text-[12px] font-semibold text-pf-white ${mine ? "bg-[var(--coral)]" : "bg-[var(--ink)]"}`}>{initials(r.name)}</span>
                <span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[13px] font-bold uppercase tracking-[0.02em]">{i + 1}. {r.name}{mine && <span className="ml-1 normal-case text-[var(--coral)]">(dig)</span>}</b><span className="text-[11px] text-pf-muted">{r.dept}</span></span>
                <span className="text-right leading-tight"><b className="block text-[13px]">{nf.format(r.points)}</b>
                  <span className={`inline-flex items-center gap-0.5 text-[11px] font-medium ${r.trend === 1 ? "text-[#2f9b67]" : r.trend === -1 ? "text-[var(--coral)]" : "text-pf-muted"}`}>
                    {r.trend === 1 ? <ArrowUpIcon size={10} weight="bold" /> : r.trend === -1 ? <ArrowDownIcon size={10} weight="bold" /> : <MinusIcon size={10} />}{r.streak} dage
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </aside>
    </div>
  );
}
