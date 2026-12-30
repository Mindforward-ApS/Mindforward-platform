// Reads the lessons in content/kurser/kilde-v2 (Markdown after lektionsskabelon.md, with KLIK SELV, Måltype, Hjælp and
// Kæde; the new structure of 15 December 2026) and writes content/kurser/kurser.json, which the platform shows.
// English (Marco 2026-12-15): the same files translated in content/kurser/kilde-v2-en (same folders, file names, field
// names and markers; quiz in kilde-v2-en/quiz) become content/kurser/kurser.en.json. Only lessons present in English are
// taken from there; every other lesson (and every module not written in English) is the Danish one, so the English
// catalog always has the same courses, modules and lesson ids as the Danish. Both files are validated with the same schema.
// Markdown is the source: edit it and run `pnpm kurser:import`. New module files and quiz files are picked up on the
// next run. Modules that are not written yet come from pensumkort-data.json as "Kommer snart" (title only).
// The old content/kurser/kilde is kept untouched as a backup and is not read.
// "Miwa" in the source is the platform's tutor, Sofia (Marco 2026-12-09), so the name is changed here.
// Broken files stop the import with a list of every problem (file and lesson), and kurser.json is not written.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { z } from "zod";
import {
  kurserFileSchema,
  quizQuestionSchema,
  type Block,
  type Criterion,
  type Help,
  type KlikStep,
  type KursusJson,
  type LessonJson,
  type ModuleJson,
} from "../../src/lib/schemas/kurser";
import { lessonIdFor } from "../../src/lib/kurser-lektion-id";
import { parseSort } from "../../src/lib/kurser-sorter";

const ROOT = join(process.cwd(), "content/kurser");
const SRC_DA = join(ROOT, "kilde-v2");
const SRC_EN = join(ROOT, "kilde-v2-en");
/** The folder being read (Danish first, then English). */
let SRC = SRC_DA;
/** The per-lesson plan (titles of modules that are not written yet). Override with KURSER_PENSUMKORT. */
const PENSUMKORT = process.env.KURSER_PENSUMKORT ?? join(homedir(), "Downloads/mindforward-indhold/pensumkort-data.json");

const errors: string[] = [];
const warnings: string[] = [];
let where = "";
const fail = (msg: string) => errors.push(`${where}: ${msg}`);
const warn = (msg: string) => warnings.push(`${where}: ${msg}`);

// ── Quiz: one file per module, kilde-v2/quiz/<slug>-modul-<n>.json ─────────────────────────────────────────────
const quizFileSchema = z.object({ comment: z.string().optional(), lessons: z.record(z.string(), z.array(quizQuestionSchema).min(1)) }).strict();
let QUIZ: Record<string, LessonJson["quiz"]> = {};
let quizUsed = new Set<string>();
function loadQuiz() {
QUIZ = {};
quizUsed = new Set<string>();
const quizDir = join(SRC, "quiz");
if (existsSync(quizDir)) {
  for (const f of readdirSync(quizDir).filter((x) => x.endsWith(".json")).sort()) {
    where = `quiz/${f}`;
    let data: unknown;
    try {
      data = JSON.parse(readFileSync(join(quizDir, f), "utf8"));
    } catch (e) {
      fail(`not valid JSON (${e instanceof Error ? e.message : "parse error"})`);
      continue;
    }
    const parsed = quizFileSchema.safeParse(data);
    if (!parsed.success) {
      for (const i of parsed.error.issues.slice(0, 5)) fail(`${i.path.join(".")}: ${i.message}`);
      continue;
    }
    for (const [id, qs] of Object.entries(parsed.data.lessons)) {
      if (QUIZ[id]) fail(`quiz for ${id} also in another file`);
      QUIZ[id] = qs;
    }
  }
}
}

// ── Text helpers ───────────────────────────────────────────────────────────────────────────────────────────────
const sofia = (s: string) => s.replace(/\bMiwas\b/g, "Sofias").replace(/\bMiwa\b/g, "Sofia");
// TJEK notes are for the writers and the editors, not the learner: they stay in Markdown but are removed from what is shown.
const noTjek = (s: string) => s.replace(/\s*\(TJEK[^)]*\)/g, "").replace(/[ \t]*TJEK:?[^\n]*?(?:\.(?=\s|$)|$)/gm, "");
const clean = (s: string) => sofia(noTjek(s).trim());
const none = (s: string | undefined) => !s || /^(ingen|ikke relevant|none|not relevant|n\/a|–|-)\.?$/i.test(s.trim());
const orEmpty = (s: string | undefined) => (none(s) ? "" : clean(s!));

/** The fields of a block: "- Key: value", where indented lines after it belong to the value. */
function fields(lines: string[]) {
  const out: { key: string; value: string }[] = [];
  for (const raw of lines) {
    const top = /^- ([^:]+?):\s?(.*)$/.exec(raw);
    if (top && !raw.startsWith(" ")) out.push({ key: top[1]!.trim(), value: top[2] ?? "" });
    else if (out.length) out[out.length - 1]!.value += "\n" + raw.replace(/^ {2}/, "");
  }
  return out.map((f) => ({ key: f.key, value: f.value.replace(/\s+$/, "") }));
}
type Fields = ReturnType<typeof fields>;
const get = (fs: Fields, prefix: string) => fs.find((f) => f.key.toLowerCase().startsWith(prefix.toLowerCase()))?.value.trim();

/** "Vist" / "Støttet" / "Selv" (also in longer sentences like "ingen hints (Selv)"). */
function helpOf(value: string | undefined): Help | null {
  if (!value) return null;
  // The English files keep the Danish keyword (Vist/Støttet/Selv); the English words are a fallback.
  if (/\bselv\b|ingen hints|\bon your own\b|\bno hints\b/i.test(value)) return "selv";
  if (/støttet|efter 2|\bsupported\b|after (2|two) /i.test(value)) return "stoettet";
  if (/\bvist\b|hint 1, hint 2|\bshown\b/i.test(value)) return "vist";
  return null;
}

const ONLY_OWN = /Gælder kun varianten med egen opgave|Applies only to the (variant|version) with (your|their) own task/i;
const ONLY_OWN_NOTE = /\s*\((Gælder kun varianten med egen opgave|Applies only to the (variant|version) with (your|their) own task)\.\)/i;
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
        text: clean(text.replace(ONLY_OWN_NOTE, "")),
        must: parts.some((p) => /^(skal:\s*ja|must:\s*yes)/i.test(p)),
        onlyOwn: ONLY_OWN.test(text),
      };
    });
}

/** "A: … B: … C: …" in the material for "vælg den bedste". */
function options(material: string | undefined) {
  if (!material) return [];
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

/** A KLIK SELV step where the learner picks an answer ("Et af valgene: Free, Go … eller "Ved ikke"", or a quoted list). */
function choicesOf(goal: string): string[] | null {
  const g = noTjek(goal).trim();
  if (!/^(Et|Ét|One) (af|of)\b/.test(g) && !g.startsWith('"')) return null;
  const quoted = [...g.matchAll(/"([^"]+)"/g)].map((m) => m[1]!.trim());
  const list = /(?:valgene|the choices|the options):?\s*([^.]+?)(?:\.\s|\.?$)/.exec(g)?.[1];
  const items = quoted.length >= 2 || !list ? quoted : list.split(/,\s*|\s+(?:eller|or)\s+/).map((x) => x.replace(/"/g, "").trim()).filter(Boolean);
  return items.length >= 2 ? items : null;
}

const STEP_PARTS = ["instruktion", "mål", "kvittering", "fejlklik", "hint"] as const;
function klikSteps(value: string | undefined): KlikStep[] {
  if (!value) return [];
  const out: KlikStep[] = [];
  for (const line of value.split("\n")) {
    const m = /^\s*(\d+)\.\s+(.+)$/.exec(line);
    if (!m) continue;
    const parts = m[2]!.split(/\s+\|\s+/);
    const byKey: Partial<Record<(typeof STEP_PARTS)[number], string>> = {};
    for (const p of parts) {
      const kv = /^(instruktion|mål|kvittering|fejlklik|hint):\s*(.*)$/.exec(p.trim());
      if (kv) byKey[kv[1] as (typeof STEP_PARTS)[number]] = kv[2]!;
    }
    const missing = STEP_PARTS.filter((k) => byKey[k] === undefined);
    if (missing.length) {
      fail(`KLIK SELV step ${m[1]} is missing ${missing.join(", ")} (expected "instruktion: … | mål: … | kvittering: … | fejlklik: … | hint: …")`);
      continue;
    }
    out.push({
      instruction: clean(byKey.instruktion!),
      goal: clean(byKey.mål!),
      receipt: orEmpty(byKey.kvittering),
      wrong: orEmpty(byKey.fejlklik),
      hint: orEmpty(byKey.hint),
      choices: choicesOf(byKey.mål!),
    });
  }
  return out;
}

function block(name: string, body: string[], lessonHelp: Help): Block | null {
  const fs = fields(body);
  const label = name;
  if (/^SE\b/.test(name)) {
    const type = (get(fs, "Type") ?? "tekst").toLowerCase();
    const text = clean(get(fs, "Tekst eller opsummering") ?? "");
    if (!text) fail("SE has no text (Tekst eller opsummering)");
    return {
      kind: "se",
      label,
      type,
      text,
      video: none(get(fs, "Video, titel")) ? null : { title: clean(get(fs, "Video, titel")!), length: clean(get(fs, "Video, længde") ?? ""), script: clean(get(fs, "Video, manuskript") ?? "") },
      teaser: orEmpty(get(fs, "Teaser til næste lektion")),
    };
  }
  if (/^PRØV\b/.test(name)) {
    const type = (get(fs, "Type") ?? "fri opgave").replace(/\?$/, "");
    const material = get(fs, "Materiale til øvelsen");
    const facit = get(fs, "Facit");
    const opts = type.startsWith("vælg den bedste") ? options(material) : [];
    if (type.startsWith("vælg den bedste") && opts.length < 2) fail(`PRØV "${type}" has no options A/B/C in Materiale til øvelsen`);
    const answer = opts.length && facit ? (/^\**([A-D])\b/.exec(facit.trim())?.[1] ?? null) : null;
    if (opts.length && !answer) fail(`PRØV "${type}" has no facit letter`);
    const sorted = type === "sortér" ? parseSort(material && clean(material), facit && clean(facit)) : null;
    if (sorted && !sorted.ok) fail(`PRØV "sortér": ${sorted.error}`);
    const role = (k: string) => {
      const v = get(fs, `Opgave, rollevariant ${k}`);
      return none(v) ? null : clean(v!);
    };
    const own = clean(get(fs, "Opgave, egen opgave (med") ?? "");
    const example = clean(get(fs, "Opgave, eksempel-case") ?? "");
    if (!own && !example) fail("PRØV has neither an own task nor an example case");
    return {
      kind: "proev",
      label,
      type,
      tasks: {
        own,
        ownFallback: clean(get(fs, "Opgave, egen opgave (fallback") ?? ""),
        example,
        roles: { salg: role("salg"), marketing: role("marketing"), oekonomi: role("økonomi") },
      },
      // The material is shown only where the learner needs to see it (the prompt in "ret prompten" and "hvad mangler").
      // In the other types the field is notes for the platform (files, what is shown where).
      material: none(material) || /^(Ingen|None)\b/.test(material!.trim()) || !/^(ret prompten|hvad mangler)/.test(type) ? null : clean(material!.replace(/^[^"\n]{1,70}:\s*(?=")/, "").replace(/\s+TJEK:[\s\S]*$/, "")),
      options: opts,
      answer,
      ...(sorted?.ok ? { sort: sorted.sort } : {}),
      criteria: criteria(get(fs, "Kriterier")),
      // "ingen" in a Selv lesson means no hint: never shown.
      hints: [get(fs, "Hint 1"), get(fs, "Hint 2"), get(fs, "Hint 3")].map((h) => orEmpty(h)),
      facit: none(facit) ? null : clean(facit!),
      help: helpOf(get(fs, "Hints vises") ?? get(fs, "Hjælp i øvelsen")) ?? lessonHelp,
    };
  }
  if (/^KLIK SELV\b/.test(name)) {
    const steps = klikSteps(get(fs, "Trin"));
    if (!steps.length) {
      // "Venter": the steps can be written only when the feature has been seen in a real account.
      warn("KLIK SELV has no steps yet (skipped)");
      return null;
    }
    return { kind: "klik", label, intro: orEmpty(get(fs, "Miwas indledning")), outro: orEmpty(get(fs, "Miwas afrunding")), help: helpOf(get(fs, "Hjælp")) ?? lessonHelp, steps };
  }
  return null;
}

function lesson(text: string, slug: string, moduleNr: number): LessonJson | null {
  const lines = text.split("\n");
  const head = /^# Lektion (\d+)\.(\d+):\s*(.+)$/.exec(lines[0]!);
  if (!head) {
    fail(`bad lesson heading "${lines[0]}" (expected "# Lektion N.N: Titel")`);
    return null;
  }
  const nr = `${head[1]}.${head[2]}`;
  const sections: { name: string; body: string[] }[] = [{ name: "_meta", body: [] }];
  for (const l of lines.slice(1)) {
    const h = /^## (.+)$/.exec(l);
    if (h) sections.push({ name: h[1]!.trim(), body: [] });
    else sections[sections.length - 1]!.body.push(l);
  }
  const meta = fields(sections[0]!.body);
  const id = get(meta, "id") ?? "";
  const prevWhere = where;
  where = `${prevWhere} › Lektion ${nr}${id ? ` (${id})` : ""}`;
  try {
    const expected = lessonIdFor(slug, nr);
    if (id !== expected) fail(`id is "${id}", expected "${expected}"`);
    if (Number(head[1]) !== moduleNr) fail(`lesson ${nr} is in the file for module ${moduleNr}`);
    const level = Number(get(meta, "Niveau"));
    if (!Number.isInteger(level) || level < 1 || level > 5) fail(`Niveau "${get(meta, "Niveau") ?? ""}" is not 1–5`);
    const help = helpOf(get(meta, "Hjælp"));
    if (!help) fail(`Hjælp "${get(meta, "Hjælp") ?? ""}" is not Vist, Støttet or Selv`);
    const goalType = clean(get(meta, "Måltype") ?? "");
    if (!goalType) fail("Måltype is missing");
    const chainRaw = get(meta, "Kæde");
    if (chainRaw === undefined) fail("Kæde is missing");
    const introSection = sections.find((s) => /indledning$/.test(s.name));
    const intro = fields(introSection?.body ?? []);
    if (!introSection) fail(`"## Miwas indledning" is missing`);
    const outro = sections.find((s) => /afrunding$/.test(s.name))?.body.join("\n").trim() ?? "";
    const blocks = sections.map((s) => block(s.name, s.body, help ?? "vist")).filter((b): b is Block => b !== null);
    if (!blocks.some((b) => b.kind === "se")) fail(`"## SE" is missing`);
    const plan = get(meta, "Plankrav") ?? get(meta, "Abonnement") ?? "";
    const status = get(meta, "Status") ?? "";
    const alt = sections.find((s) => /^Alternativ uden licens/i.test(s.name));
    const altText = alt ? orEmpty(get(fields(alt.body), "Miwa siger")) : "";
    if (alt && !altText) warn(`"## Alternativ uden licens" has no "- Miwa siger:" line (nothing shown)`);
    const quiz = QUIZ[id] ?? [];
    if (quiz.length) quizUsed.add(id);
    else warn("no quiz");
    return {
      id,
      nr,
      title: clean(head[3]!),
      goal: clean(get(meta, "Læringsmål") ?? ""),
      level: Number.isInteger(level) ? level : 1,
      goalType,
      help: help ?? "vist",
      chain: none(chainRaw) ? null : clean(chainRaw!),
      still: orEmpty(get(intro, "Stillbillede")),
      pending: /^(Venter|Pending|Waiting)\b/i.test(status),
      noLicence: altText || null,
      rhythm: get(meta, "Rytme") ?? "standard",
      minutes: Number(/(\d+)/.exec(get(meta, "Anslået tid") ?? "10")?.[1] ?? 10),
      plan: clean(plan),
      status: clean(status),
      optional: /tilvalg|tæller ikke i certifikatet/i.test(plan + status),
      tjek: (text.match(/\bTJEK\b/g) ?? []).length,
      intro: { withContext: clean(get(intro, "Med kontekst") ?? ""), fallback: clean(get(intro, "Fallback") ?? "") },
      blocks,
      outro: clean(outro),
      quiz,
    };
  } finally {
    where = prevWhere;
  }
}

/** One module file: "# Forløb · Modul N: Titel", an italic subtitle and the lessons. Other top-level pages in the file
 *  (fx "# Tag med: Modul 3 · Design" at the end) are not lessons and are skipped, so they never end up in the last lesson. */
function moduleFile(dir: string, file: string, slug: string): ModuleJson | null {
  where = `${dir}/${file}`;
  const text = readFileSync(join(SRC, dir, file), "utf8");
  const head = /^# .+?Modul (\d+):\s*(.+)$/m.exec(text);
  if (!head) {
    fail(`no module heading (expected "# … · Modul N: Titel")`);
    return null;
  }
  const nr = Number(head[1]);
  if (Number(/modul-(\d+)/.exec(file)?.[1]) !== nr) fail(`file name says module ${/modul-(\d+)/.exec(file)?.[1]}, heading says ${nr}`);
  const subtitle = /^\*(.+)\*$/m.exec(text)?.[1] ?? "";
  const chunks = text.split(/\n(?=# )/);
  const skipped = chunks.slice(1).filter((c) => !/^# Lektion \d/.test(c)).map((c) => c.split("\n")[0]!);
  if (skipped.length) warn(`skipped ${skipped.map((s) => `"${s}"`).join(", ")}`);
  const lessons = chunks
    .filter((c) => /^# Lektion \d/.test(c))
    .map((chunk) => lesson(chunk.replace(/\n---\s*$/, "").replace(/\n+$/, ""), slug, nr))
    .filter((l): l is LessonJson => l !== null);
  if (!lessons.length) {
    fail("no lessons");
    return null;
  }
  const ids = lessons.map((l) => l.id);
  if (new Set(ids).size !== ids.length) fail("duplicate lesson ids");
  const levels = [...new Set(lessons.map((l) => l.level))];
  if (levels.length > 1) fail(`lessons have different levels (${levels.join(", ")})`);
  return { nr, title: clean(head[2]!), subtitle: clean(subtitle), level: lessons[0]!.level, lessons };
}

// ── Pensumkort: modules that are not written yet ───────────────────────────────────────────────────────────────
const pensumSchema = z.array(
  z.object({
    id: z.string(),
    mods: z.array(z.object({ title: z.string(), sub: z.string(), lvl: z.number().int(), lessons: z.array(z.object({ n: z.string(), t: z.string() }).passthrough()) }).passthrough()),
  }).passthrough(),
);
const PENSUM = (() => {
  if (!existsSync(PENSUMKORT)) {
    warnings.push(`pensumkort: ${PENSUMKORT} not found, modules that are not written are left out`);
    return [];
  }
  const parsed = pensumSchema.safeParse(JSON.parse(readFileSync(PENSUMKORT, "utf8")));
  if (!parsed.success) {
    warnings.push(`pensumkort: unexpected shape, modules that are not written are left out`);
    return [];
  }
  return parsed.data;
})();

function plannedModules(slug: string): ModuleJson[] {
  const course = PENSUM.find((c) => (c.id === "forstaa" ? "forstaa-ai" : c.id) === slug);
  return (course?.mods ?? []).map((m, i) => {
    const nr = Number(/Modul (\d+)/.exec(m.title)?.[1] ?? i + 1);
    return {
      nr,
      title: m.title.replace(/^Modul \d+\s*·\s*/, ""),
      subtitle: m.sub,
      level: m.lvl,
      lessons: m.lessons.map((l, j) => {
        const lnr = /^\d+\.\d+$/.test(l.n) ? l.n : `${nr}.${j + 1}`;
        return {
          id: lessonIdFor(slug, lnr),
          nr: lnr,
          title: l.t,
          goal: "",
          level: m.lvl,
          goalType: typeof l.typ === "string" ? l.typ : "",
          help: helpOf(typeof l.sup === "string" ? l.sup : undefined) ?? "vist",
          chain: typeof l.chain === "string" && l.chain ? l.chain : null,
          still: "",
          pending: true,
          noLicence: null,
          rhythm: "standard",
          minutes: 10,
          plan: "",
          status: "",
          optional: false,
          tjek: 0,
          intro: { withContext: "", fallback: "" },
          blocks: [],
          outro: "",
          quiz: [],
        };
      }),
    };
  });
}

/** The written modules (<slug>-modul-N-*.md) and, for the numbers not written yet, the plan from the pensumkort. */
function course(dir: string, slug: string): { status: "klar" | "kommer-snart"; modules: ModuleJson[] } {
  const path = join(SRC, dir);
  const files = existsSync(path) ? readdirSync(path).filter((f) => new RegExp(`^${slug}-modul-\\d+-.*\\.md$`).test(f)) : [];
  const written = files.map((f) => moduleFile(dir, f, slug)).filter((m): m is ModuleJson => m !== null);
  const nrs = written.map((m) => m.nr);
  if (new Set(nrs).size !== nrs.length) errors.push(`${dir}: two files for the same module`);
  const planned = plannedModules(slug).filter((p) => !nrs.includes(p.nr));
  const modules = [...written, ...planned].sort((a, b) => a.nr - b.nr);
  return { status: written.length ? "klar" : "kommer-snart", modules };
}

/** Course names and subtitles (the course files only carry module titles). */
const META: Record<"da" | "en", Record<KursusJson["slug"], { title: string; subtitle: string }>> = {
  da: {
    "forstaa-ai": { title: "Forstå AI", subtitle: "Det, alle skal kunne, uanset hvilket værktøj de bruger." },
    chatgpt: { title: "ChatGPT", subtitle: "Fra første samtale til Codex og dit eget slutprojekt." },
    claude: { title: "Claude", subtitle: "Fra første samtale til Claude Code." },
    copilot: { title: "Copilot", subtitle: "Copilot i Word, Outlook, Excel og Teams." },
  },
  en: {
    "forstaa-ai": { title: "Understand AI", subtitle: "What everyone needs to know, whatever tool they use." },
    chatgpt: { title: "ChatGPT", subtitle: "From your first chat to Codex and your own final project." },
    claude: { title: "Claude", subtitle: "From your first chat to Claude Code." },
    copilot: { title: "Copilot", subtitle: "Copilot in Word, Outlook, Excel and Teams." },
  },
};
const TOOLS: Record<KursusJson["slug"], KursusJson["tool"]> = { "forstaa-ai": null, chatgpt: "chatgpt", claude: "claude", copilot: "copilot" };
const SLUGS = Object.keys(TOOLS) as KursusJson["slug"][];

function build(locale: "da" | "en"): KursusJson[] {
  SRC = locale === "da" ? SRC_DA : SRC_EN;
  loadQuiz();
  const out = SLUGS.map((slug) => ({ slug, tool: TOOLS[slug], ...META[locale][slug], ...course(slug, slug) }));
  for (const id of Object.keys(QUIZ)) if (!quizUsed.has(id)) warnings.push(`${locale} quiz: questions for "${id}", but no written lesson has that id`);
  return out;
}

/** English catalog = the Danish structure with every lesson (and module title) that exists in English swapped in. */
function mergeEnglish(da: KursusJson[], en: KursusJson[]): { courses: KursusJson[]; english: number; danish: number } {
  let english = 0;
  let danish = 0;
  const courses = da.map((dc) => {
    const ec = en.find((c) => c.slug === dc.slug)!;
    return {
      ...dc,
      title: ec.title,
      subtitle: ec.subtitle,
      modules: dc.modules.map((dm) => {
        const em = ec.modules.find((m) => m.nr === dm.nr);
        const written = em?.lessons.some((l) => l.blocks.length) ?? false;
        return {
          ...dm,
          ...(written && em ? { title: em.title, subtitle: em.subtitle } : {}),
          lessons: dm.lessons.map((dl) => {
            const el = written ? em?.lessons.find((l) => l.id === dl.id && l.blocks.length) : undefined;
            if (dl.blocks.length) {
              if (el) english++;
              else danish++;
            }
            // Flags that steer the platform (level, optional, pending) always follow the Danish source.
            return el ? { ...el, level: dl.level, optional: dl.optional, pending: dl.pending } : dl;
          }),
        };
      }),
    };
  });
  return { courses, english, danish };
}

function report(errs: string[], what: string) {
  if (!errs.length) return;
  console.error(`\n${what}: ${errs.length} problem(s).`);
  for (const e of errs) console.error(`  x ${e}`);
}

const daCourses = build("da");
const daErrors = errors.splice(0);
const daParsed = kurserFileSchema.safeParse({ generatedFrom: "content/kurser/kilde-v2 (ny opbygning, 15. december 2026)", courses: daCourses });
if (!daParsed.success) for (const i of daParsed.error.issues.slice(0, 20)) daErrors.push(`schema: courses.${i.path.join(".")}: ${i.message}`);

const enAvailable = existsSync(SRC_EN);
const enCourses = enAvailable ? build("en") : [];
const enErrors = errors.splice(0);

if (warnings.length) {
  console.log(`Notes (${warnings.length}):`);
  for (const w of warnings) console.log(`  - ${w}`);
}
if (daErrors.length || !daParsed.success) {
  report(daErrors, "Danish import stopped");
  console.error("kurser.json and kurser.en.json were NOT written.");
  process.exit(1);
}

const file = daParsed.data;
writeFileSync(join(ROOT, "kurser.json"), JSON.stringify(file, null, 2) + "\n");
console.log("");
for (const c of file.courses) {
  const written = c.modules.filter((m) => m.lessons.some((l) => l.blocks.length));
  const lessons = written.flatMap((m) => m.lessons);
  const planned = c.modules.length - written.length;
  console.log(
    `${c.title}: ${written.length} moduler skrevet${planned ? ` (+${planned} kommer)` : ""}, ${lessons.length} lektioner, ${lessons.reduce((n, l) => n + l.quiz.length, 0)} quizspørgsmål, ${lessons.filter((l) => l.blocks.some((b) => b.kind === "klik")).length} med klik selv, ${lessons.reduce((n, l) => n + l.tjek, 0)} TJEK`,
  );
}

if (!enAvailable) {
  console.log("\nEnglish: content/kurser/kilde-v2-en not found, kurser.en.json not written.");
} else {
  const merged = mergeEnglish(file.courses, enCourses);
  const enParsed = kurserFileSchema.safeParse({ generatedFrom: "content/kurser/kilde-v2-en (English, Danish fallback per lesson)", courses: merged.courses });
  if (!enParsed.success) for (const i of enParsed.error.issues.slice(0, 20)) enErrors.push(`schema: courses.${i.path.join(".")}: ${i.message}`);
  if (enErrors.length || !enParsed.success) {
    report(enErrors, "English import stopped");
    console.error("kurser.en.json was NOT written (kurser.json was).");
    process.exit(1);
  }
  writeFileSync(join(ROOT, "kurser.en.json"), JSON.stringify(enParsed.data, null, 2) + "\n");
  console.log(`\nEnglish (kurser.en.json): ${merged.english} lessons in English, ${merged.danish} fall back to Danish.`);
  for (const c of enParsed.data.courses) {
    const lessons = c.modules.flatMap((m) => m.lessons).filter((l) => l.blocks.length);
    const enIds = new Set(enCourses.find((e) => e.slug === c.slug)!.modules.flatMap((m) => m.lessons).filter((l) => l.blocks.length).map((l) => l.id));
    console.log(`  ${c.title}: ${lessons.filter((l) => enIds.has(l.id)).length}/${lessons.length} lessons in English, ${lessons.reduce((n, l) => n + (enIds.has(l.id) ? l.quiz.length : 0), 0)} English quiz questions`);
  }
}
