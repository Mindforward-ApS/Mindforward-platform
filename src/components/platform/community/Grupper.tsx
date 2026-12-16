"use client";

// Mine netværk and Mine organisationer (Marco 2026-12-01: the community tabs had no page of their own). Same tab row
// as /community and /beskeder, then one card: your groups and the open group (header, composer and its posts);
// the members column was removed and it is one card (Marco 2026-12-01). No community backend yet: example groups; new posts live only in this page's state.
// The page itself never scrolls.
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type ComponentType } from "react";
import {
  BicycleIcon, BookmarkSimpleIcon, ChatCircleIcon, ChatsCircleIcon, DotsThreeIcon, HeartIcon, LockSimpleIcon,
  MagnifyingGlassIcon, PlusIcon, UserPlusIcon, UsersThreeIcon, type IconProps,
} from "@phosphor-icons/react";
import { CARD, CommunityTabs, MfLogo, ORANGE } from "@/components/platform/community/Community";
import { Avatar, BOARD, ME } from "@/components/platform/leaderboard/Leaderboard";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/client";

type Post = { id: string; name: string; time: string; text: string; likes: number; comments: number };
type GroupId = "venner" | "study" | "cykel" | "mindforward" | "ledelsen";
type Group = {
  id: GroupId; name: string; sub: string; about: string; n: number; members: string[]; posts: Post[]; open?: boolean;
  photo?: string; Icon?: ComponentType<IconProps>; logo?: "mf" | "letter";
};
type Kind = "netvaerk" | "organisationer";
// Example groups. Name, sub, about and each post's time and text come from t.pages.groups.items[id] (posts in order).
type GroupBase = Omit<Group, "name" | "sub" | "about" | "posts"> & { posts: Omit<Post, "time" | "text">[] };

const NETWORKS: GroupBase[] = [
  { id: "venner", photo: "Emma Christensen", n: 8,
    members: [ME, "Emma Christensen", "Ida Hansen", "Sofie Larsen", "Mathias Kristensen", "Line Dahl", "Daniel Madsen", "Andreas Jensen"],
    posts: [
      { id: "v1", name: "Emma Christensen", likes: 5, comments: 3 },
      { id: "v2", name: "Ida Hansen", likes: 9, comments: 4 },
    ] },
  { id: "study", photo: "Daniel Madsen", n: 12,
    members: [ME, "Daniel Madsen", "Emma Christensen", "Andreas Jensen", "Sofie Larsen", "Thomas Pedersen", "Frederik Nielsen", "Maria Sørensen", "Ida Hansen", "Line Dahl", "Peter Kjær", "Mathias Kristensen"],
    posts: [
      { id: "s1", name: "Daniel Madsen", likes: 14, comments: 9 },
      { id: "s2", name: "Andreas Jensen", likes: 21, comments: 6 },
    ] },
  { id: "cykel", open: true, Icon: BicycleIcon, n: 6,
    members: [ME, "Mathias Kristensen", "Frederik Nielsen", "Peter Kjær", "Thomas Pedersen", "Line Dahl"],
    posts: [
      { id: "c1", name: "Mathias Kristensen", likes: 7, comments: 2 },
    ] },
];
const ORGS: GroupBase[] = [
  { id: "mindforward", logo: "mf", n: 24,
    members: BOARD.map((p) => p.name),
    posts: [
      { id: "m1", name: "Sofie Larsen", likes: 18, comments: 5 },
      { id: "m2", name: ME, likes: 26, comments: 8 },
    ] },
  { id: "ledelsen", logo: "letter", n: 6,
    members: [ME, "Sofie Larsen", "Thomas Pedersen", "Andreas Jensen", "Maria Sørensen", "Frederik Nielsen"],
    posts: [
      { id: "l1", name: "Thomas Pedersen", likes: 4, comments: 3 },
    ] },
];
// Suggested groups; names and subs from t.pages.groups.suggestions (same order).
const SUGGEST = [{ id: "prompt", n: 34 }, { id: "hr", n: 9 }];

function Face({ g, size }: { g: Group; size: number }) {
  if (g.logo === "mf") return <MfLogo size={size} />;
  if (g.logo === "letter") return <span className="grid shrink-0 place-items-center rounded-full bg-[#201613] font-extrabold text-pf-white" style={{ width: size, height: size, fontSize: size * 0.42 }}>{g.name[0]}</span>;
  if (g.photo) return <Avatar name={g.photo} size={size} />;
  const Icon = g.Icon ?? UsersThreeIcon;
  return <span className="grid shrink-0 place-items-center rounded-full bg-[var(--ink)] text-pf-white" style={{ width: size, height: size }}><Icon size={size * 0.5} /></span>;
}

export function Grupper({ kind }: { kind: Kind }) {
  const net = kind === "netvaerk";
  const pages = useT().pages;
  const tg = pages.groups;
  const all: Group[] = (net ? NETWORKS : ORGS).map((b) => {
    const x = tg.items[b.id];
    return { ...b, name: x.name, sub: x.sub, about: x.about, posts: b.posts.map((p, i) => ({ ...p, time: x.posts[i]?.time ?? "", text: x.posts[i]?.text ?? "" })) };
  });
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
  const title = net ? tg.networks : tg.organizations;

  const share = () => {
    const text = draft.trim();
    if (!text) return;
    setExtra((e) => ({ ...e, [g.id]: [{ id: `${g.id}-n${posts.length}`, name: ME, time: pages.common.justNow, text, likes: 0, comments: 0 }, ...(e[g.id] ?? [])] }));
    setDraft("");
  };

  return (
    <div className="flex flex-col gap-3.5 text-heading lg:-mb-6 lg:h-[calc(100svh-5rem)]">
      <h1 className="sr-only">{title}</h1>
      <CommunityTabs active={net ? 1 : 2} action={<button type="button" className="ml-auto inline-flex h-11 items-center gap-2 rounded-[8px] px-5 text-[14px] font-semibold text-pf-white shadow-[0_8px_18px_-8px_rgba(236,51,59,.6)]" style={{ background: ORANGE }}><PlusIcon size={16} weight="bold" />{net ? tg.createNetwork : tg.createOrganization}</button>} />

      <div className={`${CARD} grid min-h-0 flex-1 overflow-hidden lg:grid-cols-[300px_minmax(0,1fr)]`}>
        {/* Your groups */}
        <aside className="flex min-h-0 flex-col border-r border-[#f0f0f2] p-4">
          <h2 className="text-[16px] font-bold">{title}</h2>
          <label className="relative mt-3 block">
            <span className="sr-only">{pages.common.search}</span>
            <MagnifyingGlassIcon size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-heading/50" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={net ? tg.searchNetworks : tg.searchOrganizations} className="h-10 w-full rounded-[10px] border border-[var(--pf-ebe4e0)] bg-[#f7f7f8] pl-10 pr-3 text-[13.5px] outline-none placeholder:text-heading/45 focus:border-[#141416]/35" />
          </label>
          <ul className="-mx-2 mt-2 min-h-0 flex-1 overflow-y-auto [scrollbar-width:none]">
            {list.map((x) => (
              <li key={x.id}>
                <button type="button" onClick={() => setSel(x.id)} aria-pressed={x.id === g.id} className={`flex w-full items-center gap-3 rounded-[10px] p-2.5 text-left transition ${x.id === g.id ? "bg-[#ececef]" : "hover:bg-[#f7f7f8]"}`}>
                  <Face g={x} size={42} />
                  <span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[14px] font-bold">{x.name}</b><span className="mt-0.5 block text-[12.5px] text-heading/55">{format(tg.memberLine, { n: x.n, sub: x.sub })}</span></span>
                </button>
              </li>
            ))}
            {list.length === 0 && <li className="px-2.5 py-6 text-center text-[13px] text-heading/55">{tg.nothing}</li>}
          </ul>
          {net && (
            <div className="mt-2 border-t border-[#f0f0f2] pt-3">
              <h3 className="text-[14px] font-bold">{tg.suggested}</h3>
              <ul className="mt-2 space-y-2">
                {SUGGEST.map((x, i) => ({ ...x, ...tg.suggestions[i] })).map((s) => {
                  const on = joined.includes(s.id);
                  return (
                    <li key={s.id} className="flex items-center gap-2.5">
                      <span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[13px] font-bold">{s.name}</b><span className="text-[11.5px] text-heading/55">{format(pages.common.members, { n: s.n })}</span></span>
                      <button type="button" onClick={() => setJoined((j) => (on ? j.filter((x) => x !== s.id) : [...j, s.id]))} className={`h-8 shrink-0 rounded-[8px] px-3 text-[12px] font-semibold transition ${on ? "bg-[#f0f0f2] text-heading/70" : "border border-[var(--pf-ebe4e0)] hover:bg-[#f7f7f8]"}`}>{on ? tg.member : tg.join}</button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </aside>

        {/* The open group */}
        <main className="flex min-h-0 flex-col overflow-y-auto [scrollbar-width:none]">
          <section className="shrink-0 border-b border-[#f0f0f2] p-5">
            <div className="flex items-center gap-4">
              <Face g={g} size={60} />
              <span className="min-w-0 flex-1 leading-tight">
                <b className="block truncate text-[20px] font-extrabold tracking-[-0.02em]">{g.name}</b>
                <span className="mt-1 flex items-center gap-1.5 text-[13px] text-heading/55">{!g.open && <LockSimpleIcon size={13} className="shrink-0" />}{g.sub} · {format(pages.common.members, { n: g.n })}</span>
              </span>
            </div>
            <div className="mt-3 flex items-center gap-4">
              <p className="min-w-0 flex-1 text-[14px] leading-relaxed text-heading/75">{g.about}</p>
              <Link href="/beskeder" className="inline-flex h-10 shrink-0 items-center gap-2 rounded-[8px] border border-[var(--pf-ebe4e0)] px-4 text-[13px] font-semibold hover:bg-[#f7f7f8]"><ChatsCircleIcon size={17} />{tg.writeGroup}</Link>
              <button type="button" className="inline-flex h-10 shrink-0 items-center gap-2 rounded-[8px] px-4 text-[13px] font-semibold text-pf-white" style={{ background: ORANGE }}><UserPlusIcon size={17} weight="bold" />{pages.common.invite}</button>
            </div>
            <div className="mt-4 flex items-center gap-3 border-t border-[#f0f0f2] pt-4">
              <Avatar name={ME} size={40} />
              <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && share()} placeholder={format(tg.composer, { name: g.name })} className="h-11 flex-1 rounded-[10px] border border-[var(--pf-ebe4e0)] bg-[#f7f7f8] px-4 text-[14px] outline-none placeholder:text-heading/45 focus:border-[#141416]/35" />
              <button type="button" onClick={share} disabled={!draft.trim()} className="inline-flex h-11 items-center rounded-[8px] border border-[var(--pf-ebe4e0)] px-5 text-[14px] font-semibold transition hover:bg-[#f7f7f8] disabled:opacity-50">{tg.share}</button>
            </div>
          </section>

          {posts.map((p) => {
            const like = liked.includes(p.id), keep = saved.includes(p.id);
            return (
              <article key={p.id} className="shrink-0 border-b border-[#f0f0f2] px-5 py-4 last:border-b-0">
                <header className="flex items-center gap-3">
                  <Avatar name={p.name} size={40} />
                  <span className="min-w-0 flex-1 leading-tight"><b className="block text-[14px] font-bold">{p.name}</b><span className="text-[12px] text-heading/55">{p.time} · {g.name}</span></span>
                  <button type="button" aria-label={pages.common.moreActions} className="grid size-8 place-items-center rounded-full hover:bg-[#f4f4f5]"><DotsThreeIcon size={20} weight="bold" /></button>
                </header>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-heading/85">{p.text}</p>
                <footer className="mt-3 flex items-center gap-4 border-t border-[#f0f0f2] pt-2.5 text-[13px] text-heading/65">
                  <button type="button" onClick={() => setLiked((l) => (like ? l.filter((x) => x !== p.id) : [...l, p.id]))} className={`inline-flex items-center gap-1.5 ${like ? "text-[#EC333B]" : ""}`}><HeartIcon size={17} weight={like ? "fill" : "regular"} />{p.likes + (like ? 1 : 0)}</button>
                  <span className="inline-flex items-center gap-1.5"><ChatCircleIcon size={17} />{format(pages.common.comments, { n: p.comments })}</span>
                  <button type="button" aria-label={pages.community.save} onClick={() => setSaved((s) => (keep ? s.filter((x) => x !== p.id) : [...s, p.id]))} className="ml-auto"><BookmarkSimpleIcon size={18} weight={keep ? "fill" : "regular"} className={keep ? "text-heading" : ""} /></button>
                </footer>
              </article>
            );
          })}
        </main>

      </div>
    </div>
  );
}
