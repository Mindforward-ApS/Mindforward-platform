import "server-only";
import type { PrismaClient } from "@/generated/prisma/client";
import type { SandboxState } from "@/server/sandbox/reducer";
import { recordEvent } from "./engine";
import { prismaStore } from "./store";

// Gamification v1 from the øvemiljø (server side, so it cannot be faked from the browser): a prompt sent, a connector
// connected, an automation built from start to finish (created, switched on and test-run). Best effort: a failure here
// never breaks the sandbox.
export async function sandboxGamification(db: PrismaClient, owner: { userId: string; organizationId: string }, events: { type: string; actor?: string; payload: unknown }[], state: SandboxState) {
  try {
    const store = prismaStore(db);
    for (const e of events) {
      const p = (e.payload ?? {}) as Record<string, unknown>;
      if (e.type === "CHAT_MESSAGE_SENT" && e.actor === "USER") await recordEvent(store, owner, "PRACTICE_SENT", { where: "oevemiljoe" });
      if (e.type === "CONNECTOR_PERMISSION_GRANTED" && typeof p.connectorId === "string") {
        await recordEvent(store, owner, "CONNECTOR_ADDED", { connectorId: p.connectorId }, `connector:${p.connectorId}`);
      }
    }
    if (state.automations.some((a) => a.enabled && a.testRuns > 0)) await recordEvent(store, owner, "AUTOMATION_BUILT", {}, "automation-built");
  } catch (err) {
    console.error("sandbox gamification failed", err instanceof Error ? err.name : "unknown");
  }
}
