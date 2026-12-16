import type { PromptDefinition } from "./prompts/types";
import { gradePromptTaskV1 } from "./prompts/grade-prompt-task.v1";
import { sandboxChatV1 } from "./prompts/sandbox-chat.v1";
import { contentClassifyPromptV1, contentDraftPromptV1, contentVerifyPromptV1 } from "@/server/content-engine/prompts/registry";
import { supportAgentV1 } from "./prompts/support-agent.v1";
import { connectorDemoV1 } from "./prompts/connector-demo.v1";
import { sofiaAssessV1, sofiaHintV1, sofiaReplyV1 } from "./prompts/sofia-tutor.v1";
import { practiceExerciseV1 } from "./prompts/practice-exercise.v1";
import { gradeLessonTaskV1 } from "./prompts/grade-lesson-task.v1";
import { gradeLessonTaskV2 } from "./prompts/grade-lesson-task.v2";
import { miwaChatV1 } from "./prompts/miwa-chat.v1";
import { miwaChatV2 } from "./prompts/miwa-chat.v2";
import { miwaChatV3 } from "./prompts/miwa-chat.v3";

// Prompt registry (docs/02 § 6): all versions per key + the active one. ACTIVE is config, so a prompt can be rolled
// back by changing one line (later: a FeatureFlag value) without touching call sites.

const PROMPTS: Record<string, Record<string, PromptDefinition>> = {
  "sandbox-chat": { v1: sandboxChatV1 },
  "grade-prompt-task": { v1: gradePromptTaskV1 },
  "content-classify": { v1: contentClassifyPromptV1 },
  "content-draft": { v1: contentDraftPromptV1 },
  "content-verify": { v1: contentVerifyPromptV1 },
  "support-agent": { v1: supportAgentV1 },
  "connector-demo": { v1: connectorDemoV1 },
  "sofia-reply": { v1: sofiaReplyV1 },
  "sofia-assess": { v1: sofiaAssessV1 },
  "sofia-hint": { v1: sofiaHintV1 },
  "practice-exercise": { v1: practiceExerciseV1 },
  "grade-lesson-task": { v1: gradeLessonTaskV1, v2: gradeLessonTaskV2 },
  "miwa-chat": { v1: miwaChatV1, v2: miwaChatV2, v3: miwaChatV3 },
};

const ACTIVE: Record<string, string> = {
  "sandbox-chat": "v1",
  "grade-prompt-task": "v1",
  "content-classify": "v1",
  "content-draft": "v1",
  "content-verify": "v1",
  "support-agent": "v1",
  "connector-demo": "v1",
  "sofia-reply": "v1",
  "sofia-assess": "v1",
  "sofia-hint": "v1",
  "practice-exercise": "v1",
  "grade-lesson-task": "v2",
  "miwa-chat": "v3",
};

export class UnknownPromptError extends Error {}

export function getPrompt(key: string, version?: string): PromptDefinition {
  const v = version ?? ACTIVE[key];
  const prompt = v ? PROMPTS[key]?.[v] : undefined;
  if (!prompt) throw new UnknownPromptError(`unknown prompt ${key}@${v ?? "?"}`);
  return prompt;
}

export function promptKeys(): string[] {
  return Object.keys(PROMPTS);
}
