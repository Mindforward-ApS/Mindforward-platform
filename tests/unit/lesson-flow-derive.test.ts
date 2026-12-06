import { describe, expect, it } from "vitest";
import { lessonFlowSchema } from "@/lib/schemas/course";
import { evaluatePractice } from "@/lib/lesson-flow";
import { DEMO_FORLOEB } from "@/server/courses/demo-forloeb";
import { loadCourseFile } from "@/server/courses/seed";
import { deriveFlow } from "@/server/lessonflow/derive";

// Every lesson on Kurser uses the four-step flow (Marco 2026-12-06): lessons without their own `flow` get one built
// from their content. Every ready lesson and every example-course lesson must give a valid flow.
describe("derived lesson flow", () => {
  it("every ready lesson in forloeb.json gives a valid flow", () => {
    let n = 0;
    for (const t of loadCourseFile().tracks)
      for (const l of t.levels)
        for (const m of l.modules)
          for (const x of m.lessons) {
            if (!x.content) continue;
            const flow = x.content.flow ?? deriveFlow({ title: x.title, toolName: t.toolName, know: x.content.know, tryIt: x.content.tryIt, quiz: x.content.quiz });
            expect(lessonFlowSchema.safeParse(flow).success, x.id).toBe(true);
            n++;
          }
    expect(n).toBeGreaterThan(15);
  });

  it("every example-course lesson gives a valid flow with its own check question", () => {
    for (const c of DEMO_FORLOEB)
      for (const l of c.lessons) {
        const flow = deriveFlow({ title: l.t, toolName: "Claude", know: [...l.know], tryIt: { text: c.tryIt }, quiz: { question: l.q, options: [...l.opts], correctIndex: l.a } });
        expect(lessonFlowSchema.safeParse(flow).success, `${c.slug} ${l.t}`).toBe(true);
        expect(flow.quiz[0]).toMatchObject({ question: l.q, correctIndex: l.a });
      }
  });

  it("the derived exercise only needs the task to pass", () => {
    const flow = deriveFlow({ title: "T", toolName: "Claude", know: ["a"], tryIt: { text: "Gør X" }, quiz: { question: "Q", options: ["a", "b", "c"], correctIndex: 0 } });
    expect(evaluatePractice(flow.practice, { task: "Skriv en mail" }).complete).toBe(true);
    expect(evaluatePractice(flow.practice, { role: "Du er sælger" }).complete).toBe(false);
  });
});
