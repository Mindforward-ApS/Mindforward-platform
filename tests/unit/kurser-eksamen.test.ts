import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  certName,
  drawStratified,
  examMaxOpen,
  examPassed,
  examStatus,
  levelGate,
  lockedBy,
  missingLessons,
  moduleGate,
  scoreAnswers,
  type ExamMeta,
} from "@/lib/kurser-eksamen";
import { examFileSchema } from "@/lib/schemas/eksamen";
import { isFremdriftItem, saveableItems } from "@/server/kurser/fremdrift";
import { examMetas, readDraw, signDraw } from "@/server/kurser/eksamen";

const lesson = (id: string, skip: string) => ({ id, skip, nr: id.slice(-3).replace("-", "."), title: id, course: "x", href: `/forloeb/${id}` });
const meta = (level: number, ids: string[], available = true): ExamMeta => ({
  slug: "chatgpt",
  level,
  name: `N${level}`,
  cert: certName(level, "ChatGPT"),
  href: `/forloeb/chatgpt/eksamen/${level}`,
  item: `eksamen:chatgpt-${level}`,
  available,
  lastModule: level,
  lessons: ids.map((id) => lesson(id, `skip:${id.replace(/-\d+$/, "")}`)),
});
const L1 = meta(1, ["forstaa-1-1", "chatgpt-1-1", "chatgpt-1-2"]);
const L2 = meta(2, ["chatgpt-2-1"]);
const L3 = meta(3, ["chatgpt-4-1"], false);
const METAS = [L1, L2, L3];

describe("scoring and the pass rule", () => {
  it("counts right answers; missing answers are wrong", () => {
    expect(scoreAnswers([0, 1, 2, 0], [0, 1, null, 2])).toEqual({ correct: 2, results: [true, true, false, false] });
  });
  it("passes with at least 8 of 10 and the task passed", () => {
    expect(examPassed(8, true)).toBe(true);
    expect(examPassed(10, true)).toBe(true);
    expect(examPassed(7, true)).toBe(false);
    expect(examPassed(10, false)).toBe(false);
  });
  it("names the level certificate", () => {
    expect(certName(2, "ChatGPT")).toBe("Hverdag med ChatGPT");
  });
});

describe("unlocking", () => {
  it("is locked while a covered lesson is missing, and lists it", () => {
    expect(examStatus(L1, METAS, ["chatgpt-1-1"])).toBe("locked");
    expect(missingLessons(L1, ["chatgpt-1-1"]).map((l) => l.id)).toEqual(["forstaa-1-1", "chatgpt-1-2"]);
  });
  it("opens when every covered lesson is done", () => {
    expect(examStatus(L1, METAS, ["forstaa-1-1", "chatgpt-1-1", "chatgpt-1-2"])).toBe("ready");
  });
  it("counts a module skipped by the placement test as done, but never the exam itself", () => {
    const done = ["skip:forstaa-1", "skip:chatgpt-1"];
    expect(examStatus(L1, METAS, done)).toBe("ready");
    expect(lockedBy(2, METAS, done)).toBe(L1);
  });
  it("blocks a level until the exam before it is passed", () => {
    expect(examStatus(L2, METAS, ["chatgpt-2-1"])).toBe("blocked");
    expect(examStatus(L2, METAS, ["chatgpt-2-1", "eksamen:chatgpt-1"])).toBe("ready");
    expect(examStatus(L1, METAS, ["eksamen:chatgpt-1"])).toBe("passed");
  });
  it("says 'soon' while the lessons are not written", () => {
    expect(examStatus(L3, METAS, ["eksamen:chatgpt-1", "eksamen:chatgpt-2"])).toBe("soon");
  });
  it("closes levels above the open levels, also after the exam before is passed", () => {
    expect(examStatus(L2, METAS, ["chatgpt-2-1", "eksamen:chatgpt-1"], 1)).toBe("closed");
    expect(levelGate(2, METAS, ["eksamen:chatgpt-1"], 1)).toEqual({ kind: "closed" });
    expect(levelGate(1, METAS, [], 1)).toBeNull();
    expect(levelGate(2, METAS, [], 4)).toEqual({ kind: "exam", exam: L1 });
    expect(levelGate(2, METAS, ["eksamen:chatgpt-1"], 4)).toBeNull();
  });
  it("KURSER_KUN_INTRO: only module 1 is open, also on level 1, and every exam not passed is closed", () => {
    expect(moduleGate(1, 1, METAS, [], 1, true)).toBeNull();
    expect(moduleGate(2, 1, METAS, [], 1, true)).toEqual({ kind: "closed" });
    expect(moduleGate(4, 1, METAS, [], 4, true)).toEqual({ kind: "closed" });
    expect(moduleGate(2, 1, METAS, [], 1, false)).toBeNull();
    // 2026-12-21: modules are never locked behind an exam; only the open levels close them.
    expect(moduleGate(5, 2, METAS, [], 4, false)).toBeNull();
    expect(moduleGate(5, 2, METAS, [], 1, false)).toEqual({ kind: "closed" });
    expect(examStatus(L1, METAS, L1.lessons.map((l) => l.id), examMaxOpen(1, true))).toBe("closed");
    expect(examStatus(L1, METAS, ["eksamen:chatgpt-1"], examMaxOpen(1, true))).toBe("passed");
    expect(examMaxOpen(3, false)).toBe(3);
  });
});

describe("progress items", () => {
  it("accepts lessons, skipped modules and exams", () => {
    for (const ok of ["chatgpt-1-1", "skip:claude-1", "eksamen:chatgpt-1"]) expect(isFremdriftItem(ok)).toBe(true);
    for (const bad of ["Eksamen:x", "eksamen:", "foo:bar", "a b", ""]) expect(isFremdriftItem(bad)).toBe(false);
  });
  it("lets only the exam's own grading save an exam item", () => {
    expect(saveableItems(["chatgpt-1-1", "eksamen:chatgpt-1"])).toEqual(["chatgpt-1-1"]);
    expect(saveableItems(["chatgpt-1-1", "eksamen:chatgpt-1"], true)).toEqual(["chatgpt-1-1", "eksamen:chatgpt-1"]);
  });
});

describe("the draw", () => {
  const seeded = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const bank = [
    ...["forstaa-ai-1-1", "forstaa-ai-1-2", "forstaa-ai-2-1", "forstaa-ai-3-1", "forstaa-ai-4-1", "forstaa-ai-5-1"].map((lesson) => ({ lesson })),
    ...["chatgpt-1-1", "chatgpt-1-1", "chatgpt-1-2", "chatgpt-1-2", "chatgpt-1-3", "chatgpt-1-4", "chatgpt-1-5", "chatgpt-1-5"].map((lesson) => ({ lesson })),
  ];
  it("never asks twice about one lesson when there are enough lessons, and asks about both courses", () => {
    for (let s = 1; s < 200; s++) {
      const q = drawStratified(bank, 10, seeded(s));
      expect(new Set(q).size).toBe(10);
      const lessons = q.map((i) => bank[i]!.lesson);
      expect(new Set(lessons).size).toBe(10);
      // The two courses take turns: a fair split, not mostly one of them.
      expect(lessons.filter((l) => l.startsWith("forstaa-ai")).length).toBe(5);
      expect(lessons.filter((l) => l.startsWith("chatgpt")).length).toBe(5);
    }
  });
  it("fills up with a second question per lesson on small levels", () => {
    const small = ["a-2-1", "a-2-1", "a-2-2", "a-2-2", "a-3-1", "a-3-1", "a-3-2", "a-3-2", "a-3-3", "a-3-3"].map((lesson) => ({ lesson }));
    const q = drawStratified(small, 10, seeded(7));
    expect(new Set(q).size).toBe(10);
  });
});

describe("the draw token", () => {
  const owner = { userId: "u1", organizationId: "o1" };
  const secret = "s".repeat(40);
  const t = signDraw(owner, "chatgpt", 1, [3, 1, 4], 1_000, secret, "a".repeat(24));
  it("reads back for the same person, course and level, with the draw's id", () => {
    expect(readDraw(t, owner, "chatgpt", 1, 2_000, secret)).toEqual({ q: [3, 1, 4], nonce: "a".repeat(24) });
  });
  it("gives every draw its own id", () => {
    const a = readDraw(signDraw(owner, "chatgpt", 1, [1], 1_000, secret), owner, "chatgpt", 1, 2_000, secret);
    const b = readDraw(signDraw(owner, "chatgpt", 1, [1], 1_000, secret), owner, "chatgpt", 1, 2_000, secret);
    expect(a?.nonce).toMatch(/^[a-f0-9]{24}$/);
    expect(a?.nonce).not.toBe(b?.nonce);
  });
  it("is refused for someone else, another level, after expiry or when changed", () => {
    expect(readDraw(t, { userId: "u2", organizationId: "o1" }, "chatgpt", 1, 2_000, secret)).toBeNull();
    expect(readDraw(t, owner, "chatgpt", 2, 2_000, secret)).toBeNull();
    expect(readDraw(t, owner, "chatgpt", 1, 1_000 + 4 * 60 * 60 * 1000, secret)).toBeNull();
    const [body, sig] = t.split(".");
    const forged = Buffer.from(JSON.stringify({ ...JSON.parse(Buffer.from(body!, "base64url").toString()), q: [0, 0, 0] })).toString("base64url");
    expect(readDraw(`${forged}.${sig}`, owner, "chatgpt", 1, 2_000, secret)).toBeNull();
  });
});

describe("the question banks", () => {
  const kurser = JSON.parse(readFileSync("content/kurser/kurser.json", "utf8")) as { courses: { slug: string; modules: { nr: number; level: number; lessons: { nr: string; optional: boolean; pending: boolean; blocks: unknown[] }[] }[] }[] };
  // The levels learners can open (KURSER_AABNE_NIVEAUER, default 1) must have a question for every lesson they cover.
  // Higher levels were remapped to the new structure of 15 December 2026 and get their missing questions before they open.
  const OPEN_LEVELS = 1;
  for (const slug of ["chatgpt", "claude", "copilot"]) {
    it(`${slug}: valid, every question points to a lesson of its level, every covered lesson of an open level has a question`, () => {
      const file = examFileSchema.parse(JSON.parse(readFileSync(`content/kurser/kilde/eksamen/${slug}.json`, "utf8")));
      expect(file.levels.some((l) => l.level === 1)).toBe(true);
      for (const lvl of file.levels) {
        const covered = new Set<string>();
        for (const k of kurser.courses)
          if (k.slug === slug || k.slug === "forstaa-ai")
            for (const m of k.modules) if (m.level === lvl.level) for (const l of m.lessons) if (!l.optional && !l.pending && l.blocks.length) covered.add(`${k.slug}-${l.nr.replace(".", "-")}`);
        const refs = new Set(lvl.questions.map((q) => q.lesson));
        expect([...refs].filter((r) => !covered.has(r))).toEqual([]);
        if (lvl.level <= OPEN_LEVELS) expect([...covered].filter((c) => !refs.has(c))).toEqual([]);
        expect(JSON.stringify(lvl)).not.toContain("!");
      }
    });
  }
  it("level 1 is available for every tool course", () => {
    for (const tool of ["chatgpt", "claude", "copilot"] as const) expect(examMetas(tool).find((m) => m.level === 1)?.available).toBe(true);
  });
});
