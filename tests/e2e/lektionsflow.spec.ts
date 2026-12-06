import { randomUUID } from "node:crypto";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { waitForLink } from "./outbox";

// Lesson flow v2 + gamification v1 (Marco 2026-12-06): the example lesson "Prompting – hvad er det?" from start to
// finish with the keyboard only, the badge unlock announced as text, calm mode, and axe (WCAG 2.2 AA) on the lesson
// screen and the badge page. E2E_PREVIEW=1 signs in through the preview shortcut instead of a magic link.

const LESSON = "/forloeb/claude/claude-l02-01";

async function signIn(page: Page, path: string) {
  if (process.env.E2E_PREVIEW) {
    // Sign in, reset this demo user's gamification, then open the page.
    await page.goto(`/api/dev/adgang?til=${encodeURIComponent(`/api/dev/gamification?nulstil=1&til=${encodeURIComponent(path)}`)}`);
  } else {
    const email = `lf-${randomUUID().slice(0, 8)}@example.test`;
    await page.goto("/opret");
    await page.getByLabel("Email").fill(email);
    await page.getByRole("button", { name: "Send login-link" }).click();
    await page.goto(await waitForLink(email, "magic-link"));
    await page.goto(path);
  }
  await page.waitForLoadState("networkidle");
  const banner = page.getByRole("button", { name: "Kun nødvendige" });
  if (await banner.count()) await banner.click();
}

/** Keyboard only: Tab until the element has focus, then press the key. */
async function tabTo(page: Page, target: Locator, key = "Enter") {
  for (let i = 0; i < 80; i++) {
    if (await target.evaluate((el) => el === document.activeElement).catch(() => false)) {
      await page.keyboard.press(key);
      return;
    }
    await page.keyboard.press("Tab");
  }
  throw new Error(`could not reach ${target.toString()} with Tab`);
}

async function axe(page: Page, label: string) {
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  const serious = result.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  const summary = serious.map((v) => `${v.id} (${v.impact}): ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
  expect(summary, `${label}\n${summary.join("\n")}`).toEqual([]);
}

test.describe("lesson flow v2", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      try {
        localStorage.setItem("mf-tour-done", "1");
      } catch {
        /* private mode */
      }
    });
  });

  test("the example lesson with the keyboard only: Lær → Prøv → Quiz → Gennemført", async ({ page }) => {
    await signIn(page, LESSON);
    await expect(page.getByRole("heading", { name: "Prompting – hvad er det?" })).toBeVisible();
    await expect(page.getByRole("list", { name: "Lektionens trin" })).toContainText("1. Lær");
    await axe(page, "lesson: Lær");

    // Format: arrow keys in the tablist, the same content behind every format.
    await tabTo(page, page.getByRole("tab", { name: "Læs" }), "ArrowRight");
    await expect(page.getByRole("tab", { name: "Se" })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("heading", { name: "Transskription" })).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("tab", { name: "Hør" })).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("tab", { name: "Læs" })).toHaveAttribute("aria-selected", "true");

    await tabTo(page, page.getByRole("button", { name: /^Fortsæt/ }));
    await expect(page.getByRole("heading", { name: "Prøv det selv" })).toBeVisible();
    await expect(page.getByText("Demodata · intet sendes")).toBeVisible();

    // Blocked until the exercise criterion is met, and the bottom bar says why.
    await expect(page.locator("#lf-reason")).toHaveText("Send en prompt med rolle og format");
    await tabTo(page, page.getByRole("button", { name: /^Fortsæt/ }));
    await expect(page.getByRole("heading", { name: "Prøv det selv" })).toBeVisible();
    await axe(page, "lesson: Prøv");

    await tabTo(page, page.getByRole("button", { name: /Rolle.*brug forslag/ }));
    await tabTo(page, page.getByRole("button", { name: /Format.*brug forslag/ }));
    await expect(page.locator("#lf-strength")).toContainText("Promptstyrke 2/3");
    await tabTo(page, page.getByRole("button", { name: "Send" }));
    await expect(page.locator("#lf-reason")).not.toHaveText("Send en prompt med rolle og format", { timeout: 30_000 });

    await tabTo(page, page.getByRole("button", { name: /^Fortsæt/ }));
    await expect(page.getByText("Spørgsmål 1 af 2")).toBeVisible();
    await axe(page, "lesson: Quiz");

    // Q1 right first time; Q2 wrong first (explanation, try again), then right. Never a timer, never a fail.
    await tabTo(page, page.getByRole("button", { name: /Svar A:/ }));
    await expect(page.getByText("Rigtigt svar.")).toBeVisible();
    await tabTo(page, page.getByRole("button", { name: /Næste spørgsmål/ }));
    await tabTo(page, page.getByRole("button", { name: /Svar A:/ }));
    await expect(page.locator("#lf-expl")).toContainText("Tænk på øvelsen");
    await tabTo(page, page.getByRole("button", { name: /Svar B:/ }));
    await expect(page.getByText("Rigtigt svar.")).toBeVisible();
    await tabTo(page, page.getByRole("button", { name: /Afslut lektion/ }));

    await expect(page.getByRole("heading", { name: "Lektion gennemført" })).toBeVisible({ timeout: 30_000 });
    await expect(page.getByText(/Du fik \d+ XP/)).toBeAttached();
    await expect(page.getByTestId("gm-announcer")).toContainText("Badge låst op");
    await axe(page, "lesson: Gennemført");
  });

  test("the format choice is remembered for the next lesson visit", async ({ page }) => {
    await signIn(page, LESSON);
    await page.getByRole("tab", { name: "Hør" }).click();
    await page.waitForTimeout(500);
    await page.reload();
    await page.waitForLoadState("networkidle");
    await expect(page.getByRole("tab", { name: "Hør" })).toHaveAttribute("aria-selected", "true");
    await page.getByRole("tab", { name: "Læs" }).click();
  });

  test("calm mode removes all motion", async ({ page }) => {
    await signIn(page, LESSON);
    await page.getByRole("button", { name: "Tilgængelighed" }).click();
    await page.getByRole("switch", { name: /Rolig tilstand/ }).click();
    await expect(page.locator("html")).toHaveAttribute("data-a11y-calm", "");
    const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length);
    expect(running).toBe(0);
    await page.getByRole("switch", { name: /Rolig tilstand/ }).click();
  });

  test("badge page: X af Y, hints and axe", async ({ page }) => {
    await signIn(page, "/praestationer/badges");
    await expect(page.getByRole("heading", { name: "Badges" })).toBeVisible();
    await expect(page.getByText(/af \d+/).first()).toBeVisible();
    await expect(page.getByTestId("badge-ren-plade")).toContainText("første forsøg");
    await axe(page, "badges");
  });
});
