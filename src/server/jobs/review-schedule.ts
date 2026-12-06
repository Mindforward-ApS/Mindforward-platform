import { db } from "@/server/db";
import { scheduleDueReviews } from "@/server/gamification/missions";
import { inngest } from "./client";

/** Gamification v1: the review question three days after a module. Rows are created when a module is completed; this
 * daily run is the safety net for modules completed without one. Due questions show on the dashboard. */
export const reviewScheduleJob = inngest.createFunction(
  { id: "gamification.review-schedule", retries: 3, triggers: { cron: "TZ=Europe/Copenhagen 30 6 * * *" } },
  async ({ step }) => {
    const created = await step.run("schedule-due-reviews", () => scheduleDueReviews(db()));
    return { created };
  },
);
