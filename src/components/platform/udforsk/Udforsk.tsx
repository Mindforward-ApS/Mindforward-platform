"use client";

// Udforsk (Marco 2026-11-30, his own design): page heading, a light orange banner with fanned course cards, the
// platform's areas as six tiles, popular courses and quick links. Example content until real data is wired in.
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpIcon, BookOpenIcon, DownloadSimpleIcon, FlaskIcon, HeartIcon, PlayIcon, RankingIcon, SquaresFourIcon, TrophyIcon, VideoCameraIcon } from "@phosphor-icons/react";
import { LAB_KURSER } from "@/components/platform/kurser/lab-kurser";
import { Avatar, BOARD, ME, PLACE } from "@/components/platform/leaderboard/Leaderboard";

const nf = new Intl.NumberFormat("da-DK");

export interface UdforskCourse { slug: string; title: string; total: number; href: string }

const ORANGE = "linear-gradient(180deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)";
const AREAS = [
  { Icon: BookOpenIcon, t: "Forløb", d: "Strukturerede forløb fra begynder til superbruger", href: "/forloeb" },
  { Icon: FlaskIcon, t: "Øvemiljø", d: "Øv dig i et sikkert miljø med ægte AI-værktøjer", href: "/sandkasse" },
  { Icon: TrophyIcon, t: "Præstationer", d: "Se dine badges og optjente point", href: "/praestationer" },
  { Icon: RankingIcon, t: "Leaderboard", d: "Se din placering og konkurrér med andre", href: "/leaderboard" },
];
const LEVELS = ["Begynder", "Mellem", "Mellem", "Avanceret"];
const QUICK = [
  { Icon: PlayIcon, t: "Fortsæt hvor du slap", href: "/forloeb" },
  { Icon: SquaresFourIcon, t: "Mine forløb", href: "/forloeb" },
  { Icon: DownloadSimpleIcon, t: "Downloads", href: "/forloeb" },
  { Icon: HeartIcon, t: "Mine favoritter", href: "/forloeb" },
];
const time = (min: number) => (min >= 60 ? `${Math.floor(min / 60)} t. ${min % 60} min.` : `${min} min.`);

function Head({ t, more, href }: { t: string; more: string; href: string }) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-[18px] font-bold tracking-[-0.01em]">{t}</h2>
      <Link href={href} className="inline-flex items-center gap-1.5 text-[13px] font-semibold hover:underline">{more}<ArrowRightIcon size={14} weight="bold" /></Link>
    </div>
  );
}

export function Udforsk({ courses }: { courses: UdforskCourse[] }) {
  void courses;
  const ranked = [...BOARD].sort((a, b) => b.points - a.points);
  const me = ranked.find((p) => p.name === ME);
  const myRank = me ? ranked.indexOf(me) + 1 : 0;
  const first = LAB_KURSER[0];
  return (
    <div className="grid grid-cols-4 gap-4 text-heading lg:-mb-6 lg:grid-rows-[minmax(0,1fr)] lg:h-[calc(100svh-5rem)]">
      <h1 className="sr-only">Udforsk</h1>
      <div className="col-span-3 flex min-h-0 flex-col gap-3.5">

      {/* Banner */}
      <section className="relative flex h-[224px] shrink-0 flex-col justify-center overflow-hidden rounded-[22px] px-8 py-5 text-pf-white" style={{ background: "radial-gradient(120% 45% at 30% 0%, oklch(0.42 0.08 32 / 0.45), transparent 70%), linear-gradient(180deg, #2e1f1c 0%, #201613 45%, #1a0f0c 100%)" }}>
        <span className="self-start rounded-full bg-pf-white/10 px-3 py-0.5 text-[12px] font-semibold text-[#FFC542]">Kom i gang</span>
        <p className="mt-2.5 text-[34px] font-extrabold leading-none tracking-[-0.03em]">Lær. Øv. Anvend. <span className="bg-clip-text text-transparent" style={{ backgroundImage: ORANGE }}>Med AI.</span></p>
        <p className="mt-2 max-w-[34rem] text-[15px] leading-snug text-pf-white/75">Alt du skal bruge for at forstå, bruge og mestre AI, samlet på ét sted.</p>
        <div className="mt-3.5 flex items-center gap-5">
          <Link href="/forloeb" className="inline-flex h-11 items-center gap-2 rounded-full px-6 text-[14px] font-semibold text-pf-white shadow-[0_8px_18px_-8px_rgba(236,51,59,.6)]" style={{ background: ORANGE }}>Start dit første forløb <ArrowRightIcon size={15} weight="bold" /></Link>
          <Link href="/forloeb" className="inline-flex items-center gap-2.5 text-[14px] font-semibold"><span className="grid size-9 place-items-center rounded-full bg-pf-white shadow-sm"><PlayIcon size={14} weight="fill" className="text-[#FF7A2F]" /></span>Se hvordan det virker</Link>
        </div>

        {/* Fanned course cards */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-[2%] w-[380px]">
          <div className="absolute left-0 top-[44px] h-[140px] w-[118px] -rotate-[8deg] rounded-[16px] bg-pf-white/90 p-3 shadow-[0_12px_30px_-14px_rgba(120,50,10,.35)]">
            <span className="grid size-14 place-items-center rounded-[12px] bg-[#fff3e8]"><Image src="/img/logos/claude.png" alt="" width={34} height={34} /></span>
            <i className="mt-4 block h-1.5 w-16 rounded-full bg-[#f3e2d4]" /><i className="mt-1.5 block h-1.5 w-10 rounded-full bg-[#f3e2d4]" />
          </div>
          <div className="absolute right-0 top-[42px] h-[140px] w-[118px] rotate-[8deg] rounded-[16px] bg-pf-white/90 p-3 shadow-[0_12px_30px_-14px_rgba(120,50,10,.35)]">
            <span className="ml-auto grid size-14 place-items-center rounded-[12px] bg-[#fff3e8]"><Image src="/img/logos/gamma.png" alt="" width={34} height={34} /></span>
            <i className="mt-4 ml-auto block h-1.5 w-16 rounded-full bg-[#f3e2d4]" /><i className="ml-auto mt-1.5 block h-1.5 w-10 rounded-full bg-[#f3e2d4]" />
          </div>
          <div className="absolute left-1/2 top-[18px] w-[220px] -translate-x-1/2 -rotate-[3deg] rounded-[18px] bg-pf-white p-2.5 text-heading shadow-[0_18px_40px_-16px_rgba(120,50,10,.45)]">
            <div className="relative h-[116px] overflow-hidden rounded-[12px]">
              <Image src={first.img} alt="" fill sizes="220px" className="object-cover" />
              <span className="absolute bottom-2.5 left-2.5 grid size-8 place-items-center rounded-full bg-pf-white/90"><PlayIcon size={12} weight="fill" className="text-[#FF7A2F]" /></span>
            </div>
            <b className="mt-2 block px-1 text-[13px] font-bold">{first.t}</b>
            <span className="mt-1.5 flex items-center gap-2 px-1 pb-1">
              <i className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#f3e2d4]"><i className="block h-full rounded-full" style={{ width: `${Math.round((first.done / first.total) * 100)}%`, background: "linear-gradient(90deg, #FFC542 0%, #FF7A2F 50%, #EC333B 100%)" }} /></i>
              <span className="text-[11px] font-semibold">{Math.round((first.done / first.total) * 100)}%</span>
            </span>
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="shrink-0">
        <Head t="Udforsk platformen" more="Se alle funktioner" href="/udforsk" />
        <div className="mt-2 grid grid-cols-4 gap-3">
          {AREAS.map(({ Icon, t, d, href }) => (
            <Link key={t} href={href} className="group relative h-[118px] rounded-[16px] border border-[var(--pf-ebe4e0)] bg-pf-white p-4 transition hover:-translate-y-px hover:shadow-[0_10px_24px_-16px_rgba(32,22,19,.4)]">
              <Icon size={26} weight="duotone" className="text-[#FF7A2F]" />
              <ArrowRightIcon size={14} weight="bold" className="absolute right-4 top-4 transition group-hover:translate-x-0.5" />
              <b className="mt-1.5 block text-[15px] font-bold">{t}</b>
              <span className="mt-0.5 block text-[12px] leading-snug text-heading/65">{d}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular courses */}
      <section className="shrink-0">
        <Head t="Populære læringsforløb" more="Se alle forløb" href="/forloeb" />
        <div className="mt-2 grid grid-cols-3 gap-4">
          {LAB_KURSER.slice(0, 3).map((k, i) => (
            <Link key={k.t} href={k.href} className="group overflow-hidden rounded-[16px] border border-[var(--pf-ebe4e0)] bg-pf-white transition hover:-translate-y-px hover:shadow-[0_10px_24px_-16px_rgba(32,22,19,.4)]">
              <div className="relative aspect-video">
                <Image src={k.img} alt="" fill sizes="320px" className="object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-[rgba(32,22,19,.55)] px-2.5 py-0.5 text-[11.5px] font-semibold text-pf-white backdrop-blur">{LEVELS[i]}</span>
              </div>
              <div className="flex items-center gap-3 px-4 py-3">
                <span className="min-w-0 flex-1">
                  <b className="block truncate text-[14.5px] font-bold">{k.t}</b>
                  <span className="mt-1 flex items-center gap-1.5 text-[12px] text-heading/60"><VideoCameraIcon size={14} />{k.total} moduler · {time(k.min)}</span>
                </span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full text-pf-white" style={{ background: ORANGE }}><PlayIcon size={13} weight="fill" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Quick links */}
      <section className="mt-auto shrink-0">
        <h2 className="text-[18px] font-bold tracking-[-0.01em]">Hurtig navigation</h2>
        <div className="mt-2 grid grid-cols-4 gap-3">
          {QUICK.map(({ Icon, t, href }) => (
            <Link key={t} href={href} className="flex h-[46px] items-center justify-center gap-2.5 rounded-[14px] border border-[var(--pf-ebe4e0)] bg-pf-white text-[14px] font-semibold transition hover:-translate-y-px">
              <Icon size={20} />{t}
            </Link>
          ))}
        </div>
      </section>
      </div>

      {/* Leaderboard, a quick upright view */}
      <aside className="flex min-h-0 flex-col rounded-[20px] border border-[var(--pf-ebe4e0)] bg-pf-white p-4 pb-2">
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-bold tracking-[-0.01em]">Leaderboard</h2>
          <Link href="/leaderboard" className="inline-flex items-center gap-1.5 text-[13px] font-semibold hover:underline">Se alt<ArrowRightIcon size={14} weight="bold" /></Link>
        </div>
        <div className="mt-3 flex items-center gap-3 rounded-[14px] bg-[#f7f2ee] p-3">
          <Avatar name={ME} size={44} ring="#FF7A2F" />
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block text-[12px] text-heading/60">Din placering</span>
            <b className="block text-[18px] font-extrabold">Nr. {myRank} <span className="text-[12.5px] font-medium text-heading/60">af {BOARD.length}</span></b>
            <span className="mt-0.5 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#2f9b67]"><ArrowUpIcon size={11} weight="bold" />2 pladser op</span>
          </span>
          <b className="bg-clip-text text-[15px] font-extrabold text-transparent" style={{ backgroundImage: ORANGE }}>{nf.format(me?.points ?? 0)}</b>
        </div>
        {/* Full-width line: your own place above, everyone else below. */}
        <div className="-mx-4 mb-[13px] mt-3.5 border-t border-[var(--pf-ebe4e0)]" />
        <ol className="relative -left-2 flex min-h-0 flex-1 flex-col flex-wrap content-start overflow-hidden">
          {ranked.map((p, i) => (
            <li key={p.name} className={`flex w-full items-center gap-3 border-t border-[#f3eeeb] px-1 py-2 first:border-0 ${p.name === ME ? "rounded-[10px] bg-[#fff4ec]" : ""}`}>
              <span className="w-5 text-center text-[13px] font-bold" style={{ color: PLACE[i]?.crown }}>{i + 1}</span>
              <Avatar name={p.name} size={34} ring={PLACE[i]?.ring} />
              <span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[13px] font-bold">{p.name}</b><span className="text-[11.5px] text-heading/55">{p.dept}</span></span>
              <b className="text-[13px] font-bold">{nf.format(p.points)}</b>
            </li>
          ))}
        </ol>
      </aside>
    </div>
  );
}
