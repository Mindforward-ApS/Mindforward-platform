import { describe, expect, it } from "vitest";
import type { EmailTransport, OutgoingEmail } from "@/server/email/transports";
import { completeOnboarding, saveTrack } from "@/server/onboarding/service";
import { sendWelcomeEmail, welcomeKey } from "@/server/onboarding/welcome";
import { addMember, makeOrg, makeUser, testDb } from "./helpers";

// Welcome mail (SERVICE): exactly once per person, only after the onboarding is finished.

function recorder() {
  const sent: OutgoingEmail[] = [];
  const transport: EmailTransport = {
    name: "test",
    async send(m) {
      sent.push(m);
      return { providerId: null };
    },
  };
  return { sent, transport };
}

const opts = (transport: EmailTransport) => ({ appUrl: "https://app.example.test", transport, allowlist: "@example.test", enforceAllowlist: true });

async function finished(track: "CHATGPT" | "CLAUDE" | "COPILOT" = "CLAUDE") {
  const [org, user] = await Promise.all([makeOrg("PERSONAL"), makeUser()]);
  await addMember(org.id, user.id, "OWNER");
  await testDb().user.update({ where: { id: user.id }, data: { firstName: "Sofie" } });
  const owner = { userId: user.id, organizationId: org.id };
  await saveTrack(testDb(), owner, track);
  return { owner, user };
}

describe("welcome email", () => {
  it("is not sent before the onboarding is finished", async () => {
    const { owner } = await finished();
    const { sent, transport } = recorder();
    expect(await sendWelcomeEmail(testDb(), owner, opts(transport))).toBeNull();
    expect(sent).toHaveLength(0);
  });

  it("is sent once with the chosen tool and the first lesson, and never again", async () => {
    const { owner, user } = await finished("CLAUDE");
    await completeOnboarding(testDb(), owner);
    const { sent, transport } = recorder();

    const first = await sendWelcomeEmail(testDb(), owner, opts(transport));
    expect(first?.status).toBe("SENT");
    expect(sent).toHaveLength(1);
    expect(sent[0]?.subject).toBe("Velkommen til Mindforward, Sofie");
    expect(sent[0]?.text).toContain("lære Claude");
    expect(sent[0]?.text).toContain("https://app.example.test/forloeb/claude/");

    // Finishing again, a double click or a second organization: no second mail.
    await sendWelcomeEmail(testDb(), owner, opts(transport));
    const other = await makeOrg("BUSINESS");
    await addMember(other.id, user.id, "LEARNER");
    await saveTrack(testDb(), { userId: user.id, organizationId: other.id }, "CHATGPT");
    await completeOnboarding(testDb(), { userId: user.id, organizationId: other.id });
    await sendWelcomeEmail(testDb(), { userId: user.id, organizationId: other.id }, opts(transport));

    expect(sent).toHaveLength(1);
    expect(await testDb().emailMessage.count({ where: { userId: user.id, template: "welcome" } })).toBe(1);
    expect(await testDb().emailMessage.findUniqueOrThrow({ where: { idempotencyKey: welcomeKey(user.id) } })).toMatchObject({ category: "SERVICE", status: "SENT" });
  });

  it("follows the user's language", async () => {
    const { owner, user } = await finished("COPILOT");
    await testDb().user.update({ where: { id: user.id }, data: { locale: "en" } });
    await completeOnboarding(testDb(), owner);
    const { sent, transport } = recorder();
    await sendWelcomeEmail(testDb(), owner, opts(transport));
    expect(sent[0]?.subject).toBe("Welcome to Mindforward, Sofie");
    expect(sent[0]?.text).toContain("learn Copilot");
  });
});
