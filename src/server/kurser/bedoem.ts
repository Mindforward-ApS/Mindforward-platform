import "server-only";
import { z } from "zod";
import { gateway, GatewayError } from "@/server/ai/gateway";
import { klaret, medBevis, omFravaer } from "@/lib/kurser-bedoemmelse";
import type { Locale } from "@/lib/i18n";
import { findLesson } from "./catalog";
import { isRealVariant, type RoleVariant } from "@/lib/kurser-retning";

// Sofia bedømmer en fri opgave (fri opgave, ret prompten, hvad mangler) i de nye kurser. Kriterierne hentes fra
// lektionen på serveren, så eleven ikke kan sende sine egne. Modellen vurderer hvert kriterium med et citat; platformen
// afviser et ja uden et citat fra svaret og regner udfaldet ud.

const output = z.object({
  criteria: z.array(z.object({ id: z.string(), met: z.boolean(), quote: z.string().nullable(), note: z.string().max(300) })),
  feedback: z.string().max(500),
});

export type Bedoemmelse =
  | { ok: true; passed: boolean; feedback: string; criteria: { id: string; met: boolean; note: string }[] }
  | { ok: false; error: "NOT_FOUND" | "PII" | "AI_UNAVAILABLE" };

export async function bedoemSvar(
  who: { userId: string; organizationId: string },
  input: { slug: string; key: string; block: number; variant: "own" | "example"; answer: string },
  locale: Locale = "da",
  /** The learner's role variant: the example they saw is that variant (when the lesson has a real one). */
  roleVariant: RoleVariant | null = null,
): Promise<Bedoemmelse> {
  // Criteria and task text in the learner's language (the English lesson has the same blocks and criterion ids).
  const found = findLesson(input.slug, input.key, locale);
  const b = found?.lesson.blocks[input.block];
  if (!found || !b || b.kind !== "proev") return { ok: false, error: "NOT_FOUND" };
  const criteria = b.criteria.filter((c) => !(c.onlyOwn && input.variant === "example"));
  const role = roleVariant ? b.tasks.roles[roleVariant] : null;
  const task = input.variant === "own" ? b.tasks.ownFallback || b.tasks.own : isRealVariant(role) ? role : b.tasks.example;
  const context = [
    `Lektion: ${found.lesson.nr} ${found.lesson.title}`,
    `Øvelsestype: ${b.type}`,
    `Svarsprog: ${locale === "en" ? "engelsk" : "dansk"}`,
    `Opgaven: ${task}`,
    b.material ? `Materiale, eleven så: ${b.material}` : null,
    `Kriterier (id: beskrivelse):\n${criteria.map((c) => `- ${c.id}: ${c.text}`).join("\n")}`,
    b.facit ? `Facit (kun til dig, afslør det ikke ordret): ${b.facit}` : null,
  ]
    .filter(Boolean)
    .join("\n");
  try {
    const g = await gateway();
    const { data } = await g.callStructured({
      feature: "GRADE_PROMPT_TASK",
      promptKey: "grade-lesson-task",
      ...who,
      userText: input.answer,
      dynamicContext: context,
      dynamicContextLabel: "OPGAVE",
      messages: [{ role: "user", content: `Elevens svar:\n"""\n${input.answer}\n"""` }],
      schema: output,
      toolName: "bedoemmelse",
    });
    const by = new Map(data.criteria.map((c) => [c.id, c]));
    const result = criteria.map((c) => {
      const v = by.get(c.id);
      const met = v ? medBevis({ id: c.id, met: v.met, quote: v.quote }, input.answer, omFravaer(c.text)) : false;
      return { id: c.id, met, note: v?.note ?? "" };
    });
    const passed = klaret(criteria, (id) => result.find((r) => r.id === id)?.met ?? false);
    return { ok: true, passed, feedback: data.feedback, criteria: result };
  } catch (err) {
    if (err instanceof GatewayError && (err.code === "PII_BLOCKED" || err.code === "PII_WARNING")) return { ok: false, error: "PII" };
    if (!(err instanceof GatewayError)) console.error("grade lesson task failed", err instanceof Error ? err.name : "unknown");
    return { ok: false, error: "AI_UNAVAILABLE" };
  }
}
