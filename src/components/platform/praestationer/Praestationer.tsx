"use client";

// Præstationer (Marco 2026-11-30, "lav et forslag"): everything you have earned in one place. Top: level ring with points
// to the next level and four key numbers. Then badges (earned / locked, with a filter), Kursusbeviser (real certificates)
// and Kompetencer (skill bars). Real: streak, lessons done and certificates. Example: points, badges, skills.
import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon, CertificateIcon, ChatCircleDotsIcon, EnvelopeSimpleIcon, FireIcon, LightningIcon, LockSimpleIcon, MicrosoftOutlookLogoIcon, ShieldCheckIcon, SparkleIcon, TableIcon, TargetIcon, TrophyIcon, UsersThreeIcon } from "@phosphor-icons/react";
import { Demo } from "@/components/platform/ui";

export interface PraestationerData {
  streak: number;
  lessonsDone: number;
  certificates: { id: string; title: string; level: string; issued: string; code: string }[];
}

const LEVELS = [["Begynder", 0], ["Øvet", 2000], ["Erfaren", 5000], ["Ekspert", 10000]] as const;
const POINTS = 1840;
const BADGES = [
  { t: "Første prompt", d: "Skrev din første prompt", Icon: ChatCircleDotsIcon, bg: "#d8f1e3", fg: "#2f9b67", got: "2. nov" },
  { t: "AI-sikker", d: "Klarede AI-sikkerhed uden fejl", Icon: ShieldCheckIcon, bg: "#dde6fb", fg: "#3d63d1", got: "9. nov" },
  { t: "Hurtig lærer", d: "3 lektioner på én dag", Icon: LightningIcon, bg: "#fff1c2", fg: "#b98a00", got: "14. nov" },
  { t: "Ild i den", d: "5 dage i træk", Icon: FireIcon, bg: "#fbe1d6", fg: "#e2643f", got: "21. nov" },
  { t: "Mail-mester", d: "10 mails skrevet med AI", Icon: EnvelopeSimpleIcon, bg: "#efe6e1", fg: "#8a817c", need: "6 af 10 mails" },
  { t: "Copilot-pro", d: "Gennemfør Copilot-kurset", Icon: MicrosoftOutlookLogoIcon, bg: "#efe6e1", fg: "#8a817c", need: "Kurset er 35 % færdigt" },
  { t: "Holdspiller", d: "Del 3 tips i Community", Icon: UsersThreeIcon, bg: "#efe6e1", fg: "#8a817c", need: "1 af 3 tips" },
  { t: "Dataknuser", d: "Gennemfør Data og AI", Icon: TableIcon, bg: "#efe6e1", fg: "#8a817c", need: "Ikke startet" },
];
const SKILLS = [["Prompting", 72], ["AI-sikkerhed og data", 88], ["Mails og tekst", 54], ["Møder og referater", 31], ["Analyse med AI", 12]] as const;

function LevelRing({ pct }: { pct: number }) {
  const r = 54, c = 2 * Math.PI * r;
  return (
    <div className="relative size-[132px] shrink-0">
      <svg viewBox="0 0 132 132" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle cx="66" cy="66" r={r} fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="9" />
        <circle cx="66" cy="66" r={r} fill="none" stroke="#ffb27a" strokeWidth="9" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} />
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center"><TrophyIcon size={30} weight="fill" className="mx-auto text-[#ffb27a]" /><b className="mt-1 text-[15px]">Begynder</b></div>
    </div>
  );
}

export function Praestationer({ data }: { data: PraestationerData }) {
  const [filter, setFilter] = useState<"alle" | "optjent" | "laast">("alle");
  const next = LEVELS[1];
  const pct = Math.round((POINTS / next[1]) * 100);
  const earned = BADGES.filter((b) => b.got).length;
  const shown = BADGES.filter((b) => filter === "alle" || (filter === "optjent" ? b.got : !b.got));

  return (
    <div className="flex flex-col gap-5 pb-4 text-heading">
      <h1 className="text-[30px] font-bold tracking-[-0.02em]">Præstationer</h1>

      {/* Level + key numbers */}
      <section className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex items-center gap-6 rounded-[20px] p-6 text-pf-white" style={{ background: "radial-gradient(60% 120% at 90% 110%, rgba(226,100,63,.55) 0%, rgba(226,100,63,0) 60%), linear-gradient(135deg, #3a2722 0%, #201613 70%)" }}>
          <LevelRing pct={pct} />
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#ffb27a]">Dit niveau <Demo dark /></p>
            <h2 className="mt-1 text-[26px] font-bold leading-tight !text-pf-white">{POINTS.toLocaleString("da-DK")} point</h2>
            <p className="mt-1 text-[13px] text-pf-white/70">{(next[1] - POINTS).toLocaleString("da-DK")} point til niveau <b className="text-pf-white">{next[0]}</b></p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-pf-white/15"><div className="h-full rounded-full bg-[#ffb27a]" style={{ width: `${pct}%` }} /></div>
            <div className="mt-2 flex justify-between text-[11px] text-pf-white/55">{LEVELS.map(([n]) => <span key={n} className={n === "Begynder" ? "font-semibold text-pf-white" : ""}>{n}</span>)}</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {([[FireIcon, "Dage i træk", `${data.streak}`, "#fbe1d6", "#e2643f"], [TargetIcon, "Lektioner klaret", `${data.lessonsDone}`, "#d8f1e3", "#2f9b67"], [SparkleIcon, "Badges", `${earned} af ${BADGES.length}`, "#fff1c2", "#b98a00"], [CertificateIcon, "Kursusbeviser", `${data.certificates.length}`, "#dde6fb", "#3d63d1"]] as const).map(([Icon, t, v, bg, fg]) => (
            <div key={t} className="flex items-center gap-3 rounded-[16px] bg-pf-white px-4 py-3.5">
              <span className="grid size-10 shrink-0 place-items-center rounded-full" style={{ background: bg, color: fg }}><Icon size={19} weight="fill" /></span>
              <span className="leading-tight"><b className="block text-[20px] font-bold">{v}</b><span className="text-[12px] text-pf-muted">{t}</span></span>
            </div>
          ))}
        </div>
      </section>

      {/* Badges */}
      <section className="rounded-[20px] bg-pf-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-[19px] font-bold">Badges <Demo /></h2>
          <div className="inline-flex rounded-full bg-[var(--pf-f3eeeb)] p-1">
            {([["alle", "Alle"], ["optjent", "Optjent"], ["laast", "Låst"]] as const).map(([k, t]) => (
              <button key={k} type="button" onClick={() => setFilter(k)} aria-pressed={filter === k} className={`rounded-full px-3.5 py-1 text-[12.5px] font-semibold transition ${filter === k ? "bg-[var(--ink)] text-pf-white" : "text-heading hover:bg-pf-white"}`}>{t}</button>
            ))}
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {shown.map((b) => (
            <div key={b.t} className={`flex flex-col items-center rounded-[16px] border px-3 py-4 text-center ${b.got ? "border-[var(--pf-ebe4e0)]" : "border-dashed border-[var(--pf-ebe4e0)] bg-[var(--pf-f7f2ee)]"}`}>
              <span className="relative grid size-14 place-items-center rounded-full" style={{ background: b.bg, color: b.fg }}>
                <b.Icon size={26} weight="fill" />
                {!b.got && <span className="absolute -bottom-1 -right-1 grid size-6 place-items-center rounded-full bg-pf-white text-pf-muted ring-1 ring-[var(--pf-ebe4e0)]"><LockSimpleIcon size={12} weight="fill" /></span>}
              </span>
              <b className="mt-2.5 text-[13.5px] font-semibold">{b.t}</b>
              <span className="mt-0.5 text-[11.5px] leading-snug text-pf-muted">{b.d}</span>
              <span className={`mt-2 rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${b.got ? "bg-[#d8f1e3] text-[#2f9b67]" : "bg-pf-white text-pf-muted"}`}>{b.got ? `Optjent ${b.got}` : b.need}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {/* Certificates (real) */}
        <div className="rounded-[20px] bg-pf-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-[19px] font-bold">Kursusbeviser</h2>
            <Link href="/certifikater" className="text-[12.5px] font-semibold text-[var(--coral)] hover:underline">Administrér</Link>
          </div>
          {data.certificates.length ? (
            <ul className="mt-3 flex flex-col gap-2">
              {data.certificates.map((c) => (
                <li key={c.id} className="flex items-center gap-3 rounded-[12px] bg-[var(--pf-f7f2ee)] px-3.5 py-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#dde6fb] text-[#3d63d1]"><CertificateIcon size={18} weight="fill" /></span>
                  <span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[13.5px] font-semibold">{c.title}</b><span className="text-[11.5px] text-pf-muted">{c.level} · udstedt {c.issued}</span></span>
                  <Link href={`/certifikat/${c.code}`} className="text-[12px] font-semibold text-[var(--coral)] hover:underline">Se</Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-3 flex flex-col items-start gap-3 rounded-[12px] bg-[var(--pf-f7f2ee)] px-4 py-5">
              <span className="grid size-10 place-items-center rounded-full bg-[#dde6fb] text-[#3d63d1]"><CertificateIcon size={20} weight="fill" /></span>
              <p className="text-[13px] text-pf-muted">Du har ingen kursusbeviser endnu. Gennemfør et kursus, så får du dit første bevis, som du kan dele på LinkedIn.</p>
              <Link href="/forloeb" className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--coral)] hover:underline">Gå til kurser <ArrowRightIcon size={12} weight="bold" /></Link>
            </div>
          )}
        </div>

        {/* Skills */}
        <div className="rounded-[20px] bg-pf-white p-5">
          <h2 className="flex items-center gap-2 text-[19px] font-bold">Kompetencer <Demo /></h2>
          <ul className="mt-4 flex flex-col gap-3.5">
            {SKILLS.map(([t, v]) => (
              <li key={t}>
                <div className="flex justify-between text-[13px]"><span className="font-medium">{t}</span><span className="text-pf-muted">{v} %</span></div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[var(--pf-f3eeeb)]"><div className="h-full rounded-full" style={{ width: `${v}%`, background: v >= 70 ? "#2f9b67" : "var(--coral)" }} /></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
