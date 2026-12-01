"use client";

// Mine netværk and Mine organisationer (Marco 2026-12-01: the community tabs had no page of their own). Same tab row
// as /community and /beskeder, then three cards like Beskeder: your groups, the open group (header, composer and
// its posts) and the members. No community backend yet: example groups; new posts live only in this page's state.
// The page itself never scrolls.
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type ComponentType } from "react";
import {
  BicycleIcon, BookmarkSimpleIcon, ChatCircleIcon, ChatsCircleIcon, DotsThreeIcon, FireIcon, HeartIcon, LockSimpleIcon,
  MagnifyingGlassIcon, PlusIcon, UserPlusIcon, UsersThreeIcon, type IconProps,
} from "@phosphor-icons/react";
import { CARD, CommunityTabs, MfLogo, ORANGE } from "@/components/platform/community/Community";
import { Avatar, BOARD, ME } from "@/components/platform/leaderboard/Leaderboard";

type Post = { id: string; name: string; time: string; text: string; likes: number; comments: number };
type Group = {
  id: string; name: string; sub: string; about: string; n: number; members: string[]; posts: Post[];
  photo?: string; Icon?: ComponentType<IconProps>; logo?: "mf" | "letter";
};
type Kind = "netvaerk" | "organisationer";

const NETWORKS: Group[] = [
  { id: "venner", name: "Mine venner", sub: "Privat netværk", photo: "Emma Christensen", n: 8, about: "Kolleger, du selv har inviteret. Kun medlemmer kan se opslagene.",
    members: [ME, "Emma Christensen", "Ida Hansen", "Sofie Larsen", "Mathias Kristensen", "Line Dahl", "Daniel Madsen", "Andreas Jensen"],
    posts: [
      { id: "v1", name: "Emma Christensen", time: "for 1 time siden", text: "Nogen der vil prøve ugens øvelse sammen i frokostpausen? Jeg tager kaffe med.", likes: 5, comments: 3 },
      { id: "v2", name: "Ida Hansen", time: "i går", text: "Jeg har lige fået mit første certifikat! Tak for hjælpen med prompts til tilbud, Marco.", likes: 9, comments: 4 },
    ] },
  { id: "study", name: "Study Group – AI", sub: "Lukket gruppe", photo: "Daniel Madsen", n: 12, about: "Vi øver én ny AI-teknik om ugen og deler, hvad der virker.",
    members: [ME, "Daniel Madsen", "Emma Christensen", "Andreas Jensen", "Sofie Larsen", "Thomas Pedersen", "Frederik Nielsen", "Maria Sørensen", "Ida Hansen", "Line Dahl", "Peter Kjær", "Mathias Kristensen"],
    posts: [
      { id: "s1", name: "Daniel Madsen", time: "for 3 timer siden", text: "Ugens udfordring: lav en prompt, der opsummerer et langt mødereferat til 5 punkter. Del jeres bedste bud her.", likes: 14, comments: 9 },
      { id: "s2", name: "Andreas Jensen", time: "i går", text: "Tip: bed om beslutninger, ansvarlige og deadlines hver for sig. Så bliver referatet til noget, man kan handle på.", likes: 21, comments: 6 },
    ] },
  { id: "cykel", name: "Cykel & Performance", sub: "Åben gruppe", Icon: BicycleIcon, n: 6, about: "Træningsplaner, ruter og hvordan AI kan hjælpe med begge dele.",
    members: [ME, "Mathias Kristensen", "Frederik Nielsen", "Peter Kjær", "Thomas Pedersen", "Line Dahl"],
    posts: [
      { id: "c1", name: "Mathias Kristensen", time: "for 2 dage siden", text: "Jeg fik Claude til at lægge en 8-ugers plan op mod Påskeløbet. Den spurgte selv ind til min hvilepuls. Imponeret.", likes: 7, comments: 2 },
    ] },
];
const ORGS: Group[] = [
  { id: "mindforward", name: "Mindforward Team", sub: "Din virksomhed", logo: "mf", n: 24, about: "Alle i virksomheden. Her deler ledelsen nyt om AI-politik, mål og forløb.",
    members: BOARD.map((p) => p.name),
    posts: [
      { id: "m1", name: "Sofie Larsen", time: "for 2 timer siden", text: "Vores AI-politik er opdateret: I må gerne bruge Claude til kundemails, men aldrig med CPR-numre eller kontooplysninger. Læs den under Hjælp.", likes: 18, comments: 5 },
      { id: "m2", name: ME, time: "i går", text: "Flot uge! 18 af jer har trænet mindst 3 dage. Ugens mål er 45 minutter, og vi er tæt på.", likes: 26, comments: 8 },
    ] },
  { id: "ledelsen", name: "Ledelsen", sub: "Afdeling", logo: "letter", n: 6, about: "Ledergruppen. Planlægning af forløb og opfølgning på holdets fremgang.",
    members: [ME, "Sofie Larsen", "Thomas Pedersen", "Andreas Jensen", "Maria Sørensen", "Frederik Nielsen"],
    posts: [
      { id: "l1", name: "Thomas Pedersen", time: "for 4 timer siden", text: "Forslag: vi giver Salg forløbet om tilbud før Q1. Hvem tager det med til teammødet?", likes: 4, comments: 3 },
    ] },
];
const SUGGEST = [
  { name: "Prompt-klubben", n: 34, sub: "Åben gruppe" },
  { name: "HR & AI", n: 9, sub: "Lukket gruppe" },
];
const nf = new Intl.NumberFormat("da-DK");
const pointsOf = (name: string) => BOARD.find((p) => p.name === name);

function Face({ g, size }: { g: Group; size: number }) {
  if (g.logo === "mf") return <MfLogo size={size} />;
  if (g.logo === "letter") return <span className="grid shrink-0 place-items-center rounded-full bg-[#201613] font-extrabold text-pf-white" style={{ width: size, height: size, fontSize: size * 0.42 }}>{g.name[0]}</span>;
  if (g.photo) return <Avatar name={g.photo} size={size} />;
  const Icon = g.Icon ?? UsersThreeIcon;
  return <span className="grid shrink-0 place-items-center rounded-full bg-[var(--ink)] text-pf-white" style={{ width: size, height: size }}><Icon size={size * 0.5} /></span>;
}

export function Grupper({ kind }: { kind: Kind }) {
  const net = kind === "netvaerk";
  const all = net ? NETWORKS : ORGS;
  const wanted = useSearchParams().get("g");
  const [sel, setSel] = useState(all.find((g) => g.id === wanted)?.id ?? all[0].id);
  const [q, setQ] = useState("");
  const [draft, setDraft] = useState("");
  const [extra, setExtra] = useState<Record<string, Post[]>>({});
  const [liked, setLiked] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [joined, setJoined] = useState<string[]>([]);
  const g = all.find((x) => x.id === sel) ?? all[0];
  const list = all.filter((x) => !q || x.name.toLowerCase().includes(q.toLowerCase()));
  const posts = [...(extra[g.id] ?? []), ...g.posts];
  const title = net ? "Mine netværk" : "Mine organisationer";
  const members = [...g.members].sort((a, b) => (pointsOf(b)?.points ?? 0) - (pointsOf(a)?.points ?? 0));

  const share = () => {
    const text = draft.trim();
    if (!text) return;
    setExtra((e) => ({ ...e, [g.id]: [{ id: `${g.id}-n${posts.length}`, name: ME, time: "lige nu", text, likes: 0, comments: 0 }, ...(e[g.id] ?? [])] }));
    setDraft("");
  };

  return (
    <div className="flex flex-col gap-3.5 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)]">
      <h1 className="sr-only">{title}</h1>
      <CommunityTabs active={net ? 1 : 2} action={<button type="button" className="ml-auto inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14px] font-semibold text-pf-white shadow-[0_8px_18px_-8px_rgba(236,51,59,.6)]" style={{ background: ORANGE }}><PlusIcon size={16} weight="bold" />{net ? "Opret netværk" : "Opret organisation"}</button>} />

      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[300px_minmax(0,1fr)_300px]">
        {/* Your groups */}
        <aside className={`${CARD} flex min-h-0 flex-col p-4`}>
          <h2 className="text-[16px] font-bold">{title}</h2>
          <label className="relative mt-3 block">
            <span className="sr-only">Søg</span>
            <MagnifyingGlassIcon size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-heading/50" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={net ? "Søg i netværk …" : "Søg i organisationer …"} className="h-10 w-full rounded-[12px] border border-[var(--pf-ebe4e0)] bg-[#faf7f5] pl-10 pr-3 text-[13.5px] outline-none placeholder:text-heading/45 focus:border-[#FF7A2F]" />
          </label>
          <ul className="-mx-2 mt-2 min-h-0 flex-1 overflow-y-auto [scrollbar-width:none]">
            {list.map((x) => (
              <li key={x.id}>
                <button type="button" onClick={() => setSel(x.id)} aria-pressed={x.id === g.id} className={`flex w-full items-center gap-3 rounded-[14px] p-2.5 text-left transition ${x.id === g.id ? "bg-[#fff1e6]" : "hover:bg-[#faf7f5]"}`}>
                  <Face g={x} size={42} />
                  <span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[14px] font-bold">{x.name}</b><span className="mt-0.5 block text-[12.5px] text-heading/55">{x.n} medlemmer · {x.sub}</span></span>
                </button>
              </li>
            ))}
            {list.length === 0 && <li className="px-2.5 py-6 text-center text-[13px] text-heading/55">Intet matcher.</li>}
          </ul>
          {net && (
            <div className="mt-2 border-t border-[#f3eeeb] pt-3">
              <h3 className="text-[14px] font-bold">Forslag til dig</h3>
              <ul className="mt-2 space-y-2">
                {SUGGEST.map((s) => {
                  const on = joined.includes(s.name);
                  return (
                    <li key={s.name} className="flex items-center gap-2.5">
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#fff1e6] text-[#d9541e]"><UsersThreeIcon size={18} /></span>
                      <span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[13px] font-bold">{s.name}</b><span className="text-[11.5px] text-heading/55">{s.n} medlemmer</span></span>
                      <button type="button" onClick={() => setJoined((j) => (on ? j.filter((x) => x !== s.name) : [...j, s.name]))} className={`h-8 shrink-0 rounded-full px-3 text-[12px] font-semibold transition ${on ? "bg-[#f3eeeb] text-heading/70" : "border border-[var(--pf-ebe4e0)] hover:bg-[#faf7f5]"}`}>{on ? "Medlem" : "Bliv medlem"}</button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </aside>

        {/* The open group */}
        <main className="flex min-h-0 flex-col gap-3 overflow-y-auto [scrollbar-width:none]">
          <section className={`${CARD} shrink-0 p-5`}>
            <div className="flex items-center gap-4">
              <Face g={g} size={60} />
              <span className="min-w-0 flex-1 leading-tight">
                <b className="block truncate text-[20px] font-extrabold tracking-[-0.02em]">{g.name}</b>
                <span className="mt-1 flex items-center gap-1.5 text-[13px] text-heading/55">{g.sub !== "Åben gruppe" && <LockSimpleIcon size={13} className="shrink-0" />}{g.sub} · {g.n} medlemmer</span>
              </span>
            </div>
            <div className="mt-3 flex items-center gap-4">
              <p className="min-w-0 flex-1 text-[14px] leading-relaxed text-heading/75">{g.about}</p>
              <Link href="/beskeder" className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-[var(--pf-ebe4e0)] px-4 text-[13px] font-semibold hover:bg-[#faf7f5]"><ChatsCircleIcon size={17} />Skriv til gruppen</Link>
              <button type="button" className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[13px] font-semibold text-pf-white" style={{ background: ORANGE }}><UserPlusIcon size={17} weight="bold" />Inviter</button>
            </div>
            <div className="mt-4 flex items-center gap-3 border-t border-[#f3eeeb] pt-4">
              <Avatar name={ME} size={40} />
              <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && share()} placeholder={`Skriv et opslag til ${g.name} …`} className="h-11 flex-1 rounded-[12px] border border-[var(--pf-ebe4e0)] bg-[#faf7f5] px-4 text-[14px] outline-none placeholder:text-heading/45 focus:border-[#FF7A2F]" />
              <button type="button" onClick={share} disabled={!draft.trim()} className="inline-flex h-11 items-center rounded-full border border-[var(--pf-ebe4e0)] px-5 text-[14px] font-semibold transition hover:bg-[#faf7f5] disabled:opacity-50">Del</button>
            </div>
          </section>

          {posts.map((p) => {
            const like = liked.includes(p.id), keep = saved.includes(p.id);
            return (
              <article key={p.id} className={`${CARD} shrink-0 p-4`}>
                <header className="flex items-center gap-3">
                  <Avatar name={p.name} size={40} />
                  <span className="min-w-0 flex-1 leading-tight"><b className="block text-[14px] font-bold">{p.name}</b><span className="text-[12px] text-heading/55">{p.time} · {g.name}</span></span>
                  <button type="button" aria-label="Flere handlinger" className="grid size-8 place-items-center rounded-full hover:bg-[#f7f2ee]"><DotsThreeIcon size={20} weight="bold" /></button>
                </header>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-heading/85">{p.text}</p>
                <footer className="mt-3 flex items-center gap-4 border-t border-[#f3eeeb] pt-2.5 text-[13px] text-heading/65">
                  <button type="button" onClick={() => setLiked((l) => (like ? l.filter((x) => x !== p.id) : [...l, p.id]))} className={`inline-flex items-center gap-1.5 ${like ? "text-[#EC333B]" : ""}`}><HeartIcon size={17} weight={like ? "fill" : "regular"} />{p.likes + (like ? 1 : 0)}</button>
                  <span className="inline-flex items-center gap-1.5"><ChatCircleIcon size={17} />{p.comments} kommentarer</span>
                  <button type="button" aria-label="Gem" onClick={() => setSaved((s) => (keep ? s.filter((x) => x !== p.id) : [...s, p.id]))} className="ml-auto"><BookmarkSimpleIcon size={18} weight={keep ? "fill" : "regular"} className={keep ? "text-[#FF7A2F]" : ""} /></button>
                </footer>
              </article>
            );
          })}
        </main>

        {/* Members */}
        <aside className={`${CARD} flex min-h-0 flex-col p-4`}>
          {!net && (
            <div className="mb-4 grid shrink-0 grid-cols-2 gap-2">
              <span className="rounded-[12px] bg-[#faf7f5] px-3 py-2.5"><b className="block bg-clip-text text-[18px] font-extrabold text-transparent" style={{ backgroundImage: ORANGE }}>{Math.round(g.n * 0.75)} / {g.n}</b><span className="text-[11.5px] text-heading/55">trænet i denne uge</span></span>
              <span className="rounded-[12px] bg-[#faf7f5] px-3 py-2.5"><b className="block text-[18px] font-extrabold">{g.n * 3 + 7}</b><span className="text-[11.5px] text-heading/55">forløb gennemført</span></span>
            </div>
          )}
          <div className="flex shrink-0 items-center justify-between"><h2 className="text-[16px] font-bold">Medlemmer</h2><span className="text-[12.5px] tabular-nums text-heading/55">{g.n}</span></div>
          <ul className="-mx-1 mt-2 min-h-0 flex-1 space-y-1 overflow-y-auto [scrollbar-width:none]">
            {members.map((m) => {
              const p = pointsOf(m);
              return (
                <li key={m} className="flex items-center gap-2.5 rounded-[12px] px-1 py-1.5">
                  <Avatar name={m} size={34} />
                  <span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[13.5px] font-bold">{m === ME ? `${m} (dig)` : m}</b>{p && <span className="text-[12px] text-heading/55">{p.dept}</span>}</span>
                  {p && <span className="inline-flex shrink-0 items-center gap-1 text-[12px] text-heading/65"><FireIcon size={13} weight="fill" className="text-[#FF7A2F]" />{nf.format(p.points)}</span>}
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </div>
  );
}
