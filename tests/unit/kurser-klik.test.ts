import { describe, expect, it } from "vitest";
import raw from "../../content/kurser/kurser.json";
import { SYNCED } from "@/components/platform/kurser/klik/lessons";
import { klikLesson } from "@/components/platform/kurser/klik";
import { KLIK_ITEM, klikItem, klikPrefix } from "@/lib/kurser-valg";
import { isFremdriftItem } from "@/server/kurser/fremdrift";

// "Prøv selv" click simulations: the saved result item, and the contract every lesson definition must keep
// (synced from mindforward-video/src/klik, see its README.md).

type L = { id: string; blocks: { kind: string }[] };
const lessons = new Map<string, L>((raw as { courses: { modules: { lessons: L[] }[] }[] }).courses.flatMap((c) => c.modules.flatMap((m) => m.lessons.map((l) => [l.id, l] as const))));

describe("klik result item", () => {
  it("round-trips through KLIK_ITEM and stays out of the general progress save", () => {
    const item = klikItem("chatgpt-1-1", "hint", [0, 2, 1, 0], 73.4);
    expect(item).toBe("klik:chatgpt-1-1.hint.0-2-1-0.t73");
    expect(item.startsWith(klikPrefix("chatgpt-1-1"))).toBe(true);
    expect(KLIK_ITEM.test(item)).toBe(true);
    expect(isFremdriftItem(item)).toBe(false);
  });
  it("clamps misses and seconds", () => {
    expect(klikItem("claude-1-3", "selv", [], 1e9)).toBe("klik:claude-1-3.selv.0.t99999");
    expect(klikItem("claude-1-3", "loesning", [500], -3)).toBe("klik:claude-1-3.loesning.99.t0");
  });
});

describe("klik lesson definitions", () => {
  const ids = [...new Set([...Object.keys(SYNCED), "chatgpt-1-1"])];
  it.each(ids)("%s matches a lesson with a KLIK SELV block and is well formed", (id) => {
    const def = klikLesson(id);
    expect(def, `no definition for ${id}`).not.toBeNull();
    expect(def!.id).toBe(id);
    expect(lessons.get(id)?.blocks.some((b) => b.kind === "klik"), `${id} has no KLIK SELV block in kurser.json`).toBe(true);
    expect(["chatgpt", "claude"]).toContain(def!.app);
    expect(def!.steps.length).toBeGreaterThan(0);
    for (const s of def!.steps) {
      expect(s.task.trim()).not.toBe("");
      expect([s.target].flat().length).toBeGreaterThan(0);
      expect(`${s.task} ${s.done ?? ""} ${s.hint ?? ""}`).not.toMatch(/!/);
    }
    if (def!.aabn) {
      expect(def!.aabn.url).toMatch(/^https:\/\//);
      expect(def!.aabn.tips.every((t) => t.trim() && !t.includes("!"))).toBe(true);
    }
  });
});

describe("lesson video list", () => {
  // src/server/kurser/video-filer.json is the server's view of public/video/kurser (written by `pnpm klik:sync`), so
  // the server never looks into public/ at runtime (that traced 100 MB of video into the functions).
  it("matches the files in public/video/kurser", async () => {
    const { readdirSync } = await import("node:fs");
    const { default: list } = await import("@/server/kurser/video-filer.json");
    const onDisk = readdirSync("public/video/kurser").filter((f) => f.endsWith(".mp4")).sort();
    expect(list).toEqual(onDisk);
  });
});
