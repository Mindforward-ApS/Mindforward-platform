// Læser Nicholas' lektioner (content/kurser/kilde/*.md, skrevet efter lektionsskabelon.md) og skriver
// content/kurser/kurser.json, som platformen viser. Markdown er kilden: ret i den, og kør `pnpm kurser:import`.
// "Miwa" i kilden er platformens tutor, Sofia (Marco 2026-12-09), så navnet skiftes her.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { kurserFileSchema, type Block, type Criterion, type KursusJson, type LessonJson, type ModuleJson } from "../../src/lib/schemas/kurser";

const ROOT = join(process.cwd(), "content/kurser");
const SRC = join(ROOT, "kilde");

// Quiz pr. lektion (id → spørgsmål). Skrevet separat, fordi skabelonen ikke har et quizfelt.
const QUIZ: Record<string, unknown[]> = {};
const quizDir = join(SRC, "quiz");
if (existsSync(quizDir)) for (const f of readdirSync(quizDir).filter((x) => x.endsWith(".json"))) Object.assign(QUIZ, JSON.parse(readFileSync(join(quizDir, f), "utf8")).lessons);

const sofia = (s: string) => s.replace(/\bMiwas\b/g, "Sofias").replace(/\bMiwa\b/g, "Sofia");
// TJEK-noter er til Nicholas og redaktionen, ikke til brugeren: de bliver i Markdown, men fjernes fra det, der vises.
const noTjek = (s: string) => s.replace(/\s*\(TJEK[^)]*\)/g, "").replace(/[ \t]*TJEK:?[^\n]*?(?:\.(?=\s|$)|$)/gm, "");
const clean = (s: string) => sofia(noTjek(s).trim());
const none = (s: string | undefined) => !s || /^(ingen|ikke relevant)\.?$/i.test(s.trim());

/** Felterne i en blok: "- Nøgle: værdi", hvor indrykkede linjer bagefter hører til værdien. */
function fields(lines: string[]) {
  const out: { key: string; value: string }[] = [];
  for (const raw of lines) {
    const top = /^- ([^:]+?):\s?(.*)$/.exec(raw);
    if (top && !raw.startsWith(" ")) out.push({ key: top[1]!.trim(), value: top[2] ?? "" });
    else if (out.length) out[out.length - 1]!.value += "\n" + raw.replace(/^ {2}/, "");
  }
  return out.map((f) => ({ key: f.key, value: f.value.replace(/\s+$/, "") }));
}
const get = (fs: { key: string; value: string }[], prefix: string) => fs.find((f) => f.key.toLowerCase().startsWith(prefix.toLowerCase()))?.value.trim();

function criteria(value: string | undefined): Criterion[] {
  if (!value) return [];
  return value
    .split("\n")
    .map((l) => /^\s*\d+\.\s*id:\s*([^|]+)\|\s*beskrivelse:\s*(.+)$/.exec(l))
    .filter((m): m is RegExpExecArray => m !== null)
    .map((m) => {
      const parts = m[2]!.split("|").map((x) => x.trim());
      const text = parts[0]!;
      return {
        id: m[1]!.trim(),
        text: clean(text.replace(/\s*\(Gælder kun varianten med egen opgave\.\)/, "")),
        must: parts.some((p) => /^skal:\s*ja/i.test(p)),
        onlyOwn: /Gælder kun varianten med egen opgave/.test(text),
      };
    });
}

/** "A: … B: … C: …" i materialet til "vælg den bedste". */
function options(material: string | undefined) {
  if (!material) return [];
  // Som liste: "- A. …" eller "A: …" på hver sin linje.
  const listed = material
    .split("\n")
    .map((l) => /^\s*-?\s*([A-D])[.:]\s+(.+)$/.exec(l))
    .filter((m): m is RegExpExecArray => m !== null)
    .map((m) => ({ letter: m[1]!, text: clean(m[2]!) }));
  if (listed.length >= 2) return listed;
  const parts = material.split(/(?:^|\s)([A-D]):\s/).slice(1);
  const out: { letter: string; text: string }[] = [];
  for (let i = 0; i + 1 < parts.length; i += 2) out.push({ letter: parts[i]!, text: clean(parts[i + 1]!) });
  return out.length >= 2 ? out : [];
}

function block(name: string, body: string[]): Block | null {
  const fs = fields(body);
  const label = name;
  if (/^SE\b/.test(name)) {
    const type = get(fs, "Type") ?? "tekst";
    return {
      kind: "se",
      label,
      type,
      text: clean(get(fs, "Tekst eller opsummering") ?? ""),
      video: none(get(fs, "Video, titel")) ? null : { title: clean(get(fs, "Video, titel")!), length: clean(get(fs, "Video, længde") ?? ""), script: clean(get(fs, "Video, manuskript") ?? "") },
    };
  }
  if (/^PRØV\b/.test(name)) {
    const type = (get(fs, "Type") ?? "fri opgave").replace(/\?$/, "");
    const material = get(fs, "Materiale til øvelsen");
    const facit = get(fs, "Facit");
    const opts = type.startsWith("vælg den bedste") ? options(material) : [];
    const answer = opts.length && facit ? (/^\**([A-D])\b/.exec(facit.trim())?.[1] ?? null) : null;
    const role = (k: string) => {
      const v = get(fs, `Opgave, rollevariant ${k}`);
      return none(v) ? null : clean(v!);
    };
    return {
      kind: "proev",
      label,
      type,
      tasks: {
        own: clean(get(fs, "Opgave, egen opgave (med") ?? ""),
        ownFallback: clean(get(fs, "Opgave, egen opgave (fallback") ?? ""),
        example: clean(get(fs, "Opgave, eksempel-case") ?? ""),
        roles: { salg: role("salg"), marketing: role("marketing"), oekonomi: role("økonomi") },
      },
      // Materialet vises kun, hvor det er noget, brugeren skal se (prompten i "ret prompten" og "hvad mangler").
      // I de andre typer er feltet noter til platformen (filer, hvad der vises hvor).
      material: none(material) || /^Ingen\b/.test(material!.trim()) || !/^(ret prompten|hvad mangler)/.test(type) ? null : clean(material!.replace(/^[^"\n]{1,70}:\s*(?=")/, "").replace(/\s+TJEK:[\s\S]*$/, "")),
      options: opts,
      answer,
      criteria: criteria(get(fs, "Kriterier")),
      hints: [get(fs, "Hint 1"), get(fs, "Hint 2"), get(fs, "Hint 3")].map((h) => clean(h ?? "")),
      facit: none(facit) ? null : clean(facit!),
    };
  }
  return null;
}

function lesson(text: string): LessonJson {
  const lines = text.split("\n");
  const head = /^# Lektion (\d+\.\d+):\s*(.+)$/.exec(lines[0]!)!;
  const sections: { name: string; body: string[] }[] = [{ name: "_meta", body: [] }];
  for (const l of lines.slice(1)) {
    const h = /^## (.+)$/.exec(l);
    if (h) sections.push({ name: h[1]!.trim(), body: [] });
    else sections[sections.length - 1]!.body.push(l);
  }
  const meta = fields(sections[0]!.body);
  const intro = fields(sections.find((s) => /indledning$/.test(s.name))?.body ?? []);
  const outro = sections.find((s) => /afrunding$/.test(s.name))?.body.join("\n").trim() ?? "";
  const blocks = sections.map((s) => block(s.name, s.body)).filter((b): b is Block => b !== null);
  const plan = get(meta, "Plankrav") ?? "";
  const status = get(meta, "Status") ?? "";
  return {
    id: get(meta, "id")!,
    nr: head[1]!,
    title: clean(head[2]!),
    goal: clean(get(meta, "Læringsmål") ?? ""),
    level: Number(get(meta, "Niveau") ?? 1),
    rhythm: get(meta, "Rytme") ?? "standard",
    minutes: Number(/(\d+)/.exec(get(meta, "Anslået tid") ?? "10")?.[1] ?? 10),
    plan: clean(plan),
    status: clean(status),
    optional: /tilvalg|tæller ikke i certifikatet/i.test(plan + status),
    tjek: (text.match(/\bTJEK\b/g) ?? []).length,
    intro: { withContext: clean(get(intro, "Med kontekst") ?? ""), fallback: clean(get(intro, "Fallback") ?? "") },
    blocks,
    outro: clean(outro),
    quiz: (QUIZ[get(meta, "id")!] ?? []) as LessonJson["quiz"],
  };
}

/** Én modulfil: "# Forløb · Modul N: Titel", en kursiv undertitel og lektionerne. */
function moduleFile(path: string): ModuleJson {
  const text = readFileSync(path, "utf8");
  const head = /^# .+?Modul (\d+):\s*(.+)$/m.exec(text)!;
  const subtitle = /^\*(.+)\*$/m.exec(text)?.[1] ?? "";
  const lessons = text
    .split(/\n(?=# Lektion \d)/)
    .slice(1)
    .map((chunk) => lesson(chunk.replace(/\n---\s*$/, "")));
  return { nr: Number(head[1]), title: clean(head[2]!), subtitle: clean(subtitle), level: lessons[0]?.level ?? 1, lessons };
}

/** struktur.md for Claude og Copilot: overblikstabellen og én tabel pr. modul. Lektionerne er ikke skrevet endnu. */
function structureFile(path: string, prefix: string): ModuleJson[] {
  const text = readFileSync(path, "utf8");
  const rows = (table: string) =>
    table
      .split("\n")
      .filter((l) => l.startsWith("|") && !/^\|\s*-/.test(l))
      .slice(1)
      .map((l) => l.split("|").slice(1, -1).map((c) => c.trim()));
  const overview = rows(/## Overblik\n+([\s\S]+?)\n\n/.exec(text)![1]!);
  return overview.map(([niveau, modul, undertitel]) => {
    const [nr, title] = modul!.split(" · ");
    // Hele afsnittet til næste "## "; tabellen er linjerne, der starter med "|".
    const section = new RegExp(`## Modul ${nr} · [^\\n]+\\n([\\s\\S]*?)(?=\\n## |$)`).exec(text);
    const lessons = section
      ? rows((/(?:^\|.*\n?)+/m.exec(section[1]!)?.[0] ?? "")).map(([n, t, learn, exercise, plan, status]) => ({
          id: `${prefix}-${n!.replace(".", "-")}`,
          nr: n!,
          title: clean(t!),
          goal: clean(learn ?? ""),
          level: Number(niveau),
          rhythm: "standard",
          minutes: 10,
          plan: clean(plan ?? ""),
          status: clean(status ?? ""),
          optional: /tilvalg|tæller ikke i certifikatet/i.test(plan ?? ""),
          tjek: ((status ?? "") + (plan ?? "")).includes("TJEK") ? 1 : 0,
          intro: { withContext: "", fallback: "" },
          blocks: [],
          outro: "",
          quiz: [],
          exercise: clean(exercise ?? ""),
        }))
      : [];
    return { nr: Number(nr), title: clean(title!), subtitle: clean(undertitel ?? ""), level: Number(niveau), lessons };
  });
}

const modulesIn = (dir: string, prefix: string) =>
  readdirSync(join(SRC, dir))
    .filter((f) => f.startsWith(prefix) && f.endsWith(".md"))
    .sort((a, b) => Number(/modul-(\d+)/.exec(a)![1]) - Number(/modul-(\d+)/.exec(b)![1]))
    .map((f) => moduleFile(join(SRC, dir, f)));

/** Claude og Copilot: strukturen, hvor de moduler, der er skrevet (claude-modul-N-*.md), erstatter deres struktur. */
function withWritten(structure: ModuleJson[], written: ModuleJson[]): { status: "klar" | "kommer-snart"; modules: ModuleJson[] } {
  const modules = structure.map((m) => written.find((w) => w.nr === m.nr) ?? m);
  return { status: written.length ? "klar" : "kommer-snart", modules };
}

const courses: KursusJson[] = [
  {
    slug: "forstaa-ai",
    tool: null,
    title: "Forstå AI",
    subtitle: "Det, alle skal kunne, uanset hvilket værktøj de bruger.",
    status: "klar",
    modules: modulesIn("forstaa-ai", "forstaa-ai-modul-"),
  },
  {
    slug: "chatgpt",
    tool: "chatgpt",
    title: "ChatGPT",
    subtitle: "Fra første samtale til egne agenter i ChatGPT.",
    status: "klar",
    modules: modulesIn("chatgpt-forloeb", "chatgpt-modul-"),
  },
  {
    slug: "claude",
    tool: "claude",
    title: "Claude",
    subtitle: "Fra første samtale til Claude Code.",
    ...withWritten(structureFile(join(SRC, "claude-forloeb/struktur.md"), "claude"), modulesIn("claude-forloeb", "claude-modul-")),
  },
  {
    slug: "copilot",
    tool: "copilot",
    title: "Copilot",
    subtitle: "Copilot i Word, Outlook, Excel og Teams.",
    ...withWritten(structureFile(join(SRC, "copilot-forloeb/struktur.md"), "copilot"), modulesIn("copilot-forloeb", "copilot-modul-")),
  },
];

const file = kurserFileSchema.parse({ generatedFrom: "content/kurser/kilde (Nicholas, 8. december 2026)", courses });
writeFileSync(join(ROOT, "kurser.json"), JSON.stringify(file, null, 2) + "\n");
for (const c of file.courses) {
  const lessons = c.modules.flatMap((m) => m.lessons);
  console.log(`${c.title}: ${c.modules.length} moduler, ${lessons.length} lektioner, ${lessons.filter((l) => l.blocks.length).length} skrevet, ${lessons.reduce((n, l) => n + l.tjek, 0)} TJEK`);
}
