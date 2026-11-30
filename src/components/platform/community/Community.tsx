"use client";

// Community (Marco 2026-11-30): colleagues share prompts, tips, questions and wins. Left = title with a team/company
// switch, a composer (with a personal-data warning), type filters + sort, then the feed (prompt blocks you can copy or
// try in the practice environment, solved questions with the best answer, replies). Right = this week's prompt, popular
// topics (filter the feed), the most helpful colleagues and progress towards the "Holdspiller" badge.
// No community backend yet: example posts, marked "Eksempeldata"; new posts and replies live only in this page's state.
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRightIcon, BookmarkSimpleIcon, ChatCircleIcon, CheckCircleIcon, CheckIcon, CopyIcon, FlaskIcon, HeartIcon,
  LightbulbIcon, PaperPlaneRightIcon, QuestionIcon, ShieldCheckIcon, SparkleIcon, TrophyIcon, WarningIcon,
} from "@phosphor-icons/react";
import { initials } from "@/components/platform/leaderboard/Leaderboard";
import { Demo } from "@/components/platform/ui";

type Kind = "prompt" | "tip" | "question" | "win";
type Reply = { name: string; text: string; time: string };
type Post = {
  id: string; name: string; dept: string; team: boolean; time: string; kind: Kind; title: string; body: string;
  prompt?: { tool: string; text: string }; win?: string; answer?: Reply; replies: Reply[]; topics: string[]; likes: number;
};

const ME = "Marco Nielsen";
const KIND: Record<Kind, { label: string; Icon: typeof HeartIcon; bg: string; fg: string }> = {
  prompt: { label: "Prompt", Icon: SparkleIcon, bg: "#fbe1d6", fg: "#e2643f" },
  tip: { label: "Tip", Icon: LightbulbIcon, bg: "#fff1c2", fg: "#b98a00" },
  question: { label: "Spørgsmål", Icon: QuestionIcon, bg: "#dde6fb", fg: "#3d63d1" },
  win: { label: "Sejr", Icon: TrophyIcon, bg: "#d8f1e3", fg: "#2f9b67" },
};
const FILTERS: [Kind | "all", string][] = [["all", "Alle"], ["prompt", "Prompts"], ["tip", "Tips"], ["question", "Spørgsmål"], ["win", "Sejre"]];

const POSTS: Post[] = [
  {
    id: "p1", name: "Mette Holm", dept: "Salg", team: true, time: "2 t siden", kind: "prompt", likes: 24, topics: ["tilbud", "mails"],
    title: "Tilbud ud fra tre stikord",
    body: "Jeg bruger den her, hver gang en kunde ringer og vil have et tilbud samme dag. Udfyld de tre stikord, så har du et udkast på et minut.",
    prompt: { tool: "ChatGPT", text: "Du er sælger hos Nordlys Logistik. Skriv et kort tilbud til [kunde] ud fra disse stikord: [stikord 1], [stikord 2], [stikord 3]. Hold tonen venlig og konkret, højst 120 ord, og slut med en tydelig frist for svar." },
    replies: [
      { name: "Line Dahl", text: "Prøvede den i morges. Fristen til sidst gør en kæmpe forskel.", time: "1 t siden" },
      { name: "Jonas Berg", text: "Virker også til ændringer i en ordre, hvis man bytter ordet tilbud ud.", time: "40 min siden" },
    ],
  },
  {
    id: "p2", name: "Jonas Berg", dept: "Kundeservice", team: false, time: "5 t siden", kind: "question", likes: 11, topics: ["copilot", "mails"],
    title: "Hvordan får jeg Copilot til at skrive kortere svar?",
    body: "Mine svar til kunder bliver altid tre afsnit for lange. Er der nogen, der har et godt trick?",
    answer: { name: "Sara Lind", text: "Skriv antal ord direkte i prompten, fx \"højst 60 ord\". Og bed den starte med selve svaret, ikke med en indledning.", time: "4 t siden" },
    replies: [{ name: "Emma Vang", text: "Jeg beder den også om at skrive, som om kunden læser det på mobilen.", time: "3 t siden" }],
  },
  {
    id: "p3", name: "Ali Hassan", dept: "Økonomi", team: false, time: "I går", kind: "win", likes: 31, topics: ["rapporter", "excel"],
    title: "Månedsrapporten på 20 minutter i stedet for to timer",
    body: "Jeg lod Claude skrive første udkast til kommentarerne i månedsrapporten ud fra tallene. Jeg retter stadig det hele igennem, men jeg starter ikke længere fra et blankt ark.",
    win: "Sparer ca. 1½ time om måneden",
    replies: [{ name: "Peter Kjær", text: "Må jeg låne din opsætning? Vi har samme rapport i Drift.", time: "I går" }],
  },
  {
    id: "p4", name: "Sara Lind", dept: "HR", team: true, time: "I går", kind: "tip", likes: 18, topics: ["sikkerhed"],
    title: "Anonymisér, før du indsætter",
    body: "En lille vane, der har reddet mig flere gange: erstat navne med A, B og C, før du sætter en tekst ind. Svaret bliver lige så godt, og du deler ikke noget, du ikke må.",
    replies: [],
  },
  {
    id: "p5", name: "Line Dahl", dept: "Salg", team: true, time: "2 dage siden", kind: "question", likes: 4, topics: ["referater"],
    title: "Hvilken prompt bruger I til mødereferater?",
    body: "Jeg får enten et referat, der er lige så langt som mødet, eller tre linjer uden beslutningerne. Hvad skriver I?",
    replies: [],
  },
  {
    id: "p6", name: "Peter Kjær", dept: "Drift", team: false, time: "3 dage siden", kind: "prompt", likes: 15, topics: ["copilot", "procedurer"],
    title: "Tjekliste ud fra en lang procedure",
    body: "Vores procedurer er på 12 sider. Den her giver en tjekliste, folk faktisk bruger på lageret.",
    prompt: { tool: "Copilot", text: "Lav en tjekliste ud fra proceduren i det vedhæftede dokument. Højst 10 punkter, ét verbum først i hvert punkt, og markér de punkter, der handler om sikkerhed." },
    replies: [],
  },
];
const WEEKLY = { name: "Emma Vang", dept: "Kundeservice", tool: "ChatGPT", likes: 42, text: "Læs kundens mail herunder. Skriv tre forslag til et svar: et kort, et venligt og et meget præcist. Brug ikke ord som \"desværre\" eller \"beklager ulejligheden\"." };
const HELPERS = [{ name: "Sara Lind", dept: "HR", n: 12 }, { name: "Mette Holm", dept: "Salg", n: 9 }, { name: "Jonas Berg", dept: "Kundeservice", n: 7 }];
const TOPICS = ["mails", "tilbud", "copilot", "referater", "sikkerhed", "excel", "rapporter", "procedurer"];
// Catches the most obvious personal data (CPR numbers, card numbers) before anything is shared.
const PII = /\b\d{6}-?\d{4}\b|\b(?:\d[ -]?){13,16}\b/;

function Avatar({ name, size = 36 }: { name: string; size?: number }) {
  return <span className={`grid shrink-0 place-items-center rounded-full font-semibold text-pf-white ${name === ME ? "bg-[var(--coral)]" : "bg-[var(--ink)]"}`} style={{ width: size, height: size, fontSize: size * 0.36 }}>{initials(name)}</span>;
}

function KindChip({ kind }: { kind: Kind }) {
  const k = KIND[kind];
  return <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold" style={{ background: k.bg, color: k.fg }}><k.Icon size={12} weight="fill" />{k.label}</span>;
}

function CopyButton({ text, dark }: { text: string; dark?: boolean }) {
  const [done, setDone] = useState(false);
  const copy = () => {
    void navigator.clipboard?.writeText(text).then(() => { setDone(true); setTimeout(() => setDone(false), 1600); }).catch(() => {});
  };
  return (
    <button type="button" onClick={copy} className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold transition ${dark ? "bg-pf-white/12 text-pf-white hover:bg-pf-white/20" : "border border-[var(--pf-ebe4e0)] bg-pf-white text-heading hover:bg-[var(--pf-f7f2ee)]"}`}>
      {done ? <CheckIcon size={13} weight="bold" /> : <CopyIcon size={13} />}{done ? "Kopieret" : "Kopiér"}
    </button>
  );
}

function PromptBlock({ tool, text }: { tool: string; text: string }) {
  return (
    <div className="mt-3 rounded-[12px] border border-[var(--pf-ebe4e0)] bg-[var(--pf-f7f2ee)] p-3.5">
      <span className="text-[11px] font-semibold uppercase tracking-[0.04em] text-pf-muted">Prompt · {tool}</span>
      <p className="mt-1.5 text-[13px] leading-relaxed text-heading">{text}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <CopyButton text={text} />
        <Link href="/sandkasse/chatgpt" className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[var(--ink)] px-3 text-[12px] font-semibold text-pf-white hover:opacity-90"><FlaskIcon size={13} />Prøv i øvemiljøet</Link>
      </div>
    </div>
  );
}

function PostCard({ post, liked, saved, onLike, onSave, onReply }: { post: Post; liked: boolean; saved: boolean; onLike: () => void; onSave: () => void; onReply: (text: string) => void }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const solved = post.kind === "question" && post.answer;
  const count = post.replies.length + (post.answer ? 1 : 0);
  const send = () => { if (!draft.trim()) return; onReply(draft.trim()); setDraft(""); };

  return (
    <article className="rounded-[16px] border border-[var(--pf-ebe4e0)] bg-pf-white p-5">
      <header className="flex items-center gap-3">
        <Avatar name={post.name} size={40} />
        <div className="min-w-0 flex-1 leading-tight">
          <b className="block truncate text-[13px] font-bold uppercase tracking-[0.02em]">{post.name}{post.name === ME && <span className="ml-1 normal-case text-[var(--coral)]">(dig)</span>}</b>
          <span className="block truncate text-[12px] text-pf-muted">{post.dept} · {post.time}</span>
        </div>
        {solved && <span className="inline-flex items-center gap-1 rounded-full bg-[#d8f1e3] px-2 py-0.5 text-[11px] font-semibold text-[#2f9b67]"><CheckCircleIcon size={12} weight="fill" />Løst</span>}
        <KindChip kind={post.kind} />
      </header>

      <h3 className="mt-3.5 text-[16px] font-bold tracking-[-0.01em]">{post.title}</h3>
      <p className="mt-1 text-[13.5px] leading-relaxed text-heading/80">{post.body}</p>

      {post.prompt && <PromptBlock {...post.prompt} />}
      {post.win && <p className="mt-3 inline-flex items-center gap-1.5 rounded-[10px] bg-[#d8f1e3] px-3 py-2 text-[12.5px] font-semibold text-[#2f9b67]"><TrophyIcon size={14} weight="fill" />{post.win}</p>}
      {post.answer && (
        <div className="mt-3 rounded-[12px] border border-[#bfe6cf] bg-[#f1faf5] p-3.5">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#2f9b67]"><CheckCircleIcon size={13} weight="fill" />Bedste svar · {post.answer.name}</span>
          <p className="mt-1.5 text-[13px] leading-relaxed text-heading">{post.answer.text}</p>
        </div>
      )}

      {post.topics.length > 0 && <div className="mt-3 flex flex-wrap gap-1.5">{post.topics.map((t) => <span key={t} className="text-[12px] font-medium text-pf-muted">#{t}</span>)}</div>}

      <footer className="mt-4 flex items-center gap-1 border-t border-[var(--pf-f3eeeb)] pt-3 text-[12.5px] font-semibold">
        <button type="button" onClick={onLike} aria-pressed={liked} className={`inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 transition hover:bg-[var(--pf-f7f2ee)] ${liked ? "text-[var(--coral)]" : "text-heading"}`}>
          <HeartIcon size={16} weight={liked ? "fill" : "regular"} />{post.likes + (liked ? 1 : 0)}
        </button>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-heading transition hover:bg-[var(--pf-f7f2ee)]">
          <ChatCircleIcon size={16} />{count === 0 ? (post.kind === "question" ? "Svar" : "Kommentér") : `${count} ${count === 1 ? "svar" : "svar"}`}
        </button>
        <button type="button" onClick={onSave} aria-pressed={saved} aria-label="Gem opslag" className={`ml-auto grid size-8 place-items-center rounded-full transition hover:bg-[var(--pf-f7f2ee)] ${saved ? "text-[var(--coral)]" : "text-heading"}`}>
          <BookmarkSimpleIcon size={16} weight={saved ? "fill" : "regular"} />
        </button>
      </footer>

      {open && (
        <div className="mt-3 flex flex-col gap-3">
          {post.replies.map((r, i) => (
            <div key={i} className="flex gap-2.5">
              <Avatar name={r.name} size={28} />
              <div className="min-w-0 flex-1 rounded-[12px] bg-[var(--pf-f7f2ee)] px-3 py-2">
                <span className="text-[12px]"><b className="font-bold">{r.name}</b> <span className="text-pf-muted">· {r.time}</span></span>
                <p className="mt-0.5 text-[13px] leading-relaxed">{r.text}</p>
              </div>
            </div>
          ))}
          {post.replies.length === 0 && !post.answer && <p className="text-[12.5px] text-pf-muted">Ingen svar endnu. Vær den første.</p>}
          <div className="flex items-center gap-2.5">
            <Avatar name={ME} size={28} />
            <span className="flex h-10 flex-1 items-center gap-2 rounded-full border border-[var(--pf-ebe4e0)] bg-pf-white pl-4 pr-1 focus-within:border-[var(--ink)]">
              <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Skriv et svar …" aria-label="Skriv et svar" className="min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-pf-muted" />
              <button type="button" onClick={send} disabled={!draft.trim()} aria-label="Send svar" className="grid size-8 place-items-center rounded-full bg-[var(--ink)] text-pf-white disabled:opacity-30"><PaperPlaneRightIcon size={14} weight="fill" /></button>
            </span>
          </div>
        </div>
      )}
    </article>
  );
}

export function Community() {
  const [posts, setPosts] = useState(POSTS);
  const [scope, setScope] = useState<"team" | "all">("all");
  const [filter, setFilter] = useState<Kind | "all">("all");
  const [sort, setSort] = useState<"new" | "top">("new");
  const [topic, setTopic] = useState<string | null>(null);
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [text, setText] = useState("");
  const [kind, setKind] = useState<Kind>("tip");
  const [shared, setShared] = useState(1);
  const pii = PII.test(text);

  const toggle = (set: Set<string>, id: string) => { const n = new Set(set); if (n.has(id)) n.delete(id); else n.add(id); return n; };
  const visible = useMemo(() => {
    const list = posts.filter((p) => (scope === "all" || p.team) && (filter === "all" || p.kind === filter) && (!topic || p.topics.includes(topic)));
    return sort === "top" ? [...list].sort((a, b) => b.likes - a.likes) : list;
  }, [posts, scope, filter, topic, sort]);

  const share = () => {
    const body = text.trim();
    if (!body || pii) return;
    const [first, ...rest] = body.split(/(?<=[.?!])\s+/);
    setPosts([{ id: `n${Date.now()}`, name: ME, dept: "Ledelse", team: true, time: "Lige nu", kind, title: first, body: rest.join(" "), replies: [], topics: [], likes: 0 }, ...posts]);
    if (kind === "tip" || kind === "prompt") setShared((s) => s + 1);
    setText(""); setFilter("all"); setTopic(null); setSort("new");
  };

  return (
    <div className="grid gap-6 text-heading xl:-mb-6 xl:h-[calc(100svh-5rem)] xl:grid-cols-[minmax(0,1fr)_340px]">
      {/* Left: composer + feed. The feed scrolls inside, so the composer and filters stay in view. */}
      <div className="flex min-h-0 min-w-0 flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="flex items-center gap-2.5 text-[30px] font-bold tracking-[-0.02em]">Community <Demo /></h1>
          <div className="inline-flex rounded-full border border-[var(--pf-ebe4e0)] bg-pf-white p-1">
            {([["team", "Mit hold"], ["all", "Hele virksomheden"]] as const).map(([k, t]) => (
              <button key={k} type="button" onClick={() => setScope(k)} aria-pressed={scope === k} className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition ${scope === k ? "bg-[var(--ink)] text-pf-white" : "text-heading hover:bg-[var(--pf-f7f2ee)]"}`}>{t}</button>
            ))}
          </div>
        </div>

        {/* Composer */}
        <section className="shrink-0 rounded-[16px] border border-[var(--pf-ebe4e0)] bg-pf-white p-4">
          <div className="flex gap-3">
            <Avatar name={ME} size={40} />
            <textarea value={text} onChange={(e) => setText(e.target.value)} rows={2} placeholder="Del en prompt, et tip eller et spørgsmål med dine kolleger …" aria-label="Skriv et opslag" className="min-h-[52px] flex-1 resize-none bg-transparent pt-2 text-[14px] outline-none placeholder:text-pf-muted" />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--pf-f3eeeb)] pt-3">
            {(Object.keys(KIND) as Kind[]).map((k) => {
              const K = KIND[k];
              return (
                <button key={k} type="button" onClick={() => setKind(k)} aria-pressed={kind === k} className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[12px] font-semibold transition ${kind === k ? "border-transparent" : "border-[var(--pf-ebe4e0)] text-heading hover:bg-[var(--pf-f7f2ee)]"}`} style={kind === k ? { background: K.bg, color: K.fg } : undefined}>
                  <K.Icon size={13} weight={kind === k ? "fill" : "regular"} />{K.label}
                </button>
              );
            })}
            <span className={`ml-auto items-center gap-1.5 text-[12px] md:inline-flex ${pii ? "inline-flex font-semibold text-[var(--coral)] max-md:order-last max-md:ml-0 max-md:w-full" : "hidden text-pf-muted"}`}>
              {pii ? <WarningIcon size={14} weight="fill" /> : <ShieldCheckIcon size={14} />}
              {pii ? "Det ligner et CPR- eller kortnummer. Fjern det først." : "Del aldrig kunde- eller personoplysninger"}
            </span>
            <button type="button" onClick={share} disabled={!text.trim() || pii} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--coral)] px-4 text-[13px] font-semibold text-pf-white transition hover:opacity-90 disabled:opacity-40 max-md:ml-auto">
              Del <PaperPlaneRightIcon size={13} weight="fill" />
            </button>
          </div>
        </section>

        {/* Filters */}
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {FILTERS.map(([k, t]) => (
            <button key={k} type="button" onClick={() => setFilter(k)} aria-pressed={filter === k} className={`h-9 rounded-full px-4 text-[13px] font-semibold transition ${filter === k ? "bg-[var(--ink)] text-pf-white" : "bg-pf-white text-heading hover:bg-[var(--pf-ebe4e0)]"}`}>{t}</button>
          ))}
          {topic && (
            <button type="button" onClick={() => setTopic(null)} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--pf-fde8dc)] px-3.5 text-[13px] font-semibold text-[var(--coral)]">#{topic} <span aria-hidden>×</span><span className="sr-only">Fjern emne</span></button>
          )}
          <div className="ml-auto inline-flex rounded-full bg-pf-white p-1 text-[12.5px] font-semibold">
            {([["new", "Nyeste"], ["top", "Populære"]] as const).map(([k, t]) => (
              <button key={k} type="button" onClick={() => setSort(k)} aria-pressed={sort === k} className={`rounded-full px-3 py-1 transition ${sort === k ? "bg-[var(--pf-f7f2ee)] text-heading" : "text-pf-muted hover:text-heading"}`}>{t}</button>
            ))}
          </div>
        </div>

        {/* Feed */}
        <div className="flex min-h-0 flex-1 flex-col gap-4 xl:-mr-2 xl:overflow-y-auto xl:pb-6 xl:pr-2">
          {visible.map((p) => (
            <PostCard
              key={p.id}
              post={p}
              liked={liked.has(p.id)}
              saved={saved.has(p.id)}
              onLike={() => setLiked(toggle(liked, p.id))}
              onSave={() => setSaved(toggle(saved, p.id))}
              onReply={(r) => setPosts(posts.map((x) => (x.id === p.id ? { ...x, replies: [...x.replies, { name: ME, text: r, time: "Lige nu" }] } : x)))}
            />
          ))}
          {visible.length === 0 && (
            <div className="rounded-[16px] border border-dashed border-[var(--pf-ebe4e0)] px-6 py-10 text-center">
              <ChatCircleIcon size={28} className="mx-auto text-pf-muted" />
              <p className="mt-2 text-[14px] font-semibold">Ingen opslag her endnu</p>
              <p className="mt-0.5 text-[13px] text-pf-muted">Skift filter, eller del det første selv.</p>
            </div>
          )}
        </div>
      </div>

      {/* Right panel */}
      <aside className="flex min-h-0 flex-col gap-5 overflow-y-auto rounded-[20px] bg-pf-white p-4 xl:-mr-3 xl:h-[calc(100%+0.75rem)] xl:rounded-b-none xl:rounded-r-none">
        {/* This week's prompt */}
        <section className="relative overflow-hidden rounded-[16px] p-4 text-pf-white" style={{ background: "radial-gradient(70% 90% at 100% 110%, #ffb27a 0%, rgba(255,178,122,0) 60%), linear-gradient(135deg, #3a2722 0%, #201613 55%, #8a4e3b 100%)" }}>
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#ffb27a]"><SparkleIcon size={13} weight="fill" />Ugens prompt</span>
          <p className="mt-2.5 text-[13px] leading-relaxed text-pf-white/90">“{WEEKLY.text}”</p>
          <div className="mt-3 flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-full bg-pf-white text-[10px] font-semibold text-[var(--ink)]">{initials(WEEKLY.name)}</span>
            <span className="min-w-0 flex-1 text-[12px] leading-tight"><b className="block">{WEEKLY.name}</b><span className="text-pf-white/60">{WEEKLY.dept} · {WEEKLY.tool}</span></span>
            <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-pf-white/80"><HeartIcon size={13} weight="fill" className="text-[#ffb27a]" />{WEEKLY.likes}</span>
          </div>
          <div className="mt-3.5 flex gap-2">
            <CopyButton text={WEEKLY.text} dark />
            <Link href="/sandkasse/chatgpt" className="inline-flex h-8 items-center gap-1.5 rounded-full bg-pf-white px-3 text-[12px] font-semibold text-[var(--ink)] hover:opacity-90"><FlaskIcon size={13} />Prøv den</Link>
          </div>
        </section>

        {/* Popular topics */}
        <section>
          <h2 className="text-[15px] font-bold">Populære emner</h2>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {TOPICS.map((t) => (
              <button key={t} type="button" onClick={() => setTopic(topic === t ? null : t)} aria-pressed={topic === t} className={`h-8 rounded-full border px-3 text-[12.5px] font-semibold transition ${topic === t ? "border-[var(--coral)] bg-[var(--pf-fde8dc)] text-[var(--coral)]" : "border-[var(--pf-ebe4e0)] text-heading hover:bg-[var(--pf-f7f2ee)]"}`}>#{t}</button>
            ))}
          </div>
        </section>

        {/* Most helpful */}
        <section>
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-bold">Mest hjælpsomme</h2>
            <Link href="/leaderboard" className="text-[12px] font-semibold text-[var(--coral)] hover:underline">Leaderboard</Link>
          </div>
          <ol className="mt-1">
            {HELPERS.map((h, i) => (
              <li key={h.name} className="flex items-center gap-3 border-b border-[var(--pf-f3eeeb)] py-2.5 last:border-0">
                <Avatar name={h.name} size={34} />
                <span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[13px] font-bold uppercase tracking-[0.02em]">{i + 1}. {h.name}</b><span className="text-[11px] text-pf-muted">{h.dept}</span></span>
                <span className="text-right leading-tight"><b className="block text-[13px]">{h.n}</b><span className="text-[11px] text-pf-muted">svar</span></span>
              </li>
            ))}
          </ol>
        </section>

        {/* Badge progress */}
        <Link href="/praestationer" className="mt-auto flex items-center gap-3 rounded-[14px] border border-[var(--pf-ebe4e0)] p-3.5 transition hover:bg-[var(--pf-f7f2ee)]">
          <span className={`grid size-11 shrink-0 place-items-center rounded-full ${shared >= 3 ? "bg-[#fff1c2] text-[#b98a00]" : "bg-[#efe6e1] text-[#8a817c]"}`}><TrophyIcon size={20} weight="fill" /></span>
          <span className="min-w-0 flex-1">
            <b className="block text-[13px]">{shared >= 3 ? "Holdspiller er låst op" : "Holdspiller-badge"}</b>
            <span className="text-[11.5px] text-pf-muted">Del 3 tips eller prompts · {Math.min(shared, 3)} af 3</span>
            <span className="mt-1.5 block h-1 rounded-full bg-[var(--pf-f3eeeb)]"><span className="block h-full rounded-full bg-[var(--coral)] transition-all" style={{ width: `${(Math.min(shared, 3) / 3) * 100}%` }} /></span>
          </span>
          <ArrowRightIcon size={14} className="text-pf-muted" />
        </Link>
      </aside>
    </div>
  );
}
