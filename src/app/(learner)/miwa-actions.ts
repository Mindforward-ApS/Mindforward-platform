"use server";

import { z } from "zod";
import { AuthzError, requireActiveMembership } from "@/server/auth/authz";
import { gateway, GatewayError } from "@/server/ai/gateway";
import { db } from "@/server/db";
import { TOOL_NAME } from "@/server/kurser/catalog";
import { learnerRetning } from "@/server/kurser/retning";
import { getLocale } from "@/server/i18n/locale";

// Miwa in the top bar panel with real AI (Marco 2026-12-10). Authenticates first and goes through the AI gateway (rate
// limit, PII gate, daily cap, usage log without prompt text). On any failure the panel falls back to the example
// answers, so Miwa never stays silent.

const turns = z.array(z.object({ from: z.enum(["me", "miwa"]), text: z.string().trim().min(1).max(4_000) })).min(1).max(30);
const page = z.string().max(200).regex(/^\/[\w\-/]*$/).catch("/");

export type MiwaResult = { ok: true; text: string } | { ok: false; error: "UNAUTHORIZED" | "INVALID" | "PII" | "LIMIT" | "AI" };

export async function miwaReply(rawTurns: unknown, rawPage: unknown): Promise<MiwaResult> {
  const t = turns.safeParse(rawTurns);
  if (!t.success || t.data.at(-1)?.from !== "me") return { ok: false, error: "INVALID" };
  try {
    const ctx = await requireActiveMembership(["OWNER", "ADMIN", "LEARNER"]);
    const who = { userId: ctx.user.id, organizationId: ctx.membership.organizationId };
    const retning = await learnerRetning(db(), who);
    const tool = retning.tool;
    const g = await gateway();
    const stream = await g.prepareStream({
      feature: "SUPPORT_AGENT",
      promptKey: "miwa-chat",
      ...who,
      userText: t.data.at(-1)!.text,
      dynamicContext: [
        `Brugerens AI-værktøj: ${tool ? TOOL_NAME[tool] : "ikke valgt endnu"}`,
        // Only the chosen course (Marco 2026-12-15): Sofia never suggests another tool's course or lessons.
        tool ? `Brugeren følger kun ${TOOL_NAME[tool]}-forløbet og Forstå AI. Foreslå ikke kurser eller lektioner om andre AI-værktøjer; vil brugeren skifte, sker det under Indstillinger › Dit forløb.` : "Brugeren har ikke valgt forløb endnu; det vælges under Indstillinger › Dit forløb.",
        ...(retning.stillingSlug ? [`Brugerens stilling: ${retning.stillingSlug}`] : []), `Side lige nu: ${page.parse(rawPage)}`, `Svarsprog: ${(await getLocale()) === "en" ? "engelsk" : "dansk"}`].join("\n"),
      dynamicContextLabel: "BRUGER",
      messages: t.data.map((m) => ({ role: m.from === "me" ? ("user" as const) : ("assistant" as const), content: m.text })),
    });
    const r = await stream.run({});
    const text = r.text.trim();
    return text ? { ok: true, text } : { ok: false, error: "AI" };
  } catch (err) {
    if (err instanceof AuthzError) return { ok: false, error: "UNAUTHORIZED" };
    if (err instanceof GatewayError) {
      if (err.code === "PII_BLOCKED" || err.code === "PII_WARNING") return { ok: false, error: "PII" };
      if (err.code === "RATE_LIMITED" || err.code === "USER_CAP") return { ok: false, error: "LIMIT" };
      return { ok: false, error: "AI" };
    }
    console.error("miwa action failed", err instanceof Error ? err.name : "unknown");
    return { ok: false, error: "AI" };
  }
}
