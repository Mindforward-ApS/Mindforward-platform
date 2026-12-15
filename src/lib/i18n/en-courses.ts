// English UI strings, same keys as ./da-courses.ts (typecheck fails on a missing or extra key).
import type { daCourses } from "./da-courses";
import type { Widen } from "./types";
// Danish UI strings for forløb (/forloeb). Registered in ./da.ts as `courses`.
// Du-form, capital letter only on the first word and proper nouns, no exclamation marks, no emoji.
// The course content itself (titles, lesson text, badges) is data from content/forloeb/forloeb.json.
export const enCourses: Widen<typeof daCourses> = {
  navLabel: "Courses",
  pageTitle: "Courses",
  toolPicker: "Choose tool",
  stats: {
    label: "The course in numbers",
    modules: "{count} modules",
    lessons: "{count} lessons",
    certificates: "{count} certificates",
  },
  level: {
    eyebrow: "Level {nr} · {name}",
    meta: "{modules} modules · {lessons} lessons · {time}",
  },
  module: {
    label: "Module {nr}",
    meta: "{lessons} lessons · {time}",
    progress: "{done} of {total} lessons",
    showLessons: "Show lessons",
    completedLesson: "Completed",
  },
  comingSoon: "Coming soon",
  test: {
    label: "Test after level {nr}",
    meta: "{time} · pass at {pct}%",
  },
  lesson: {
    position: "Module {module} · Lesson {position} of {total}",
    backToCourse: "Back to the course",
    know: "What you need to know",
    tryIt: "Try it yourself",
    openSandbox: "Open practice environment",
    openTool: "Open {tool}",
    newTab: "(opens in a new tab)",
    check: "Check yourself",
    correct: "Correct",
    wrong: "Not quite. Try again.",
    completedNote: "You have completed the lesson.",
    answerError: "Your answer was not saved. Try again in a moment.",
    prev: "Previous",
    next: "Next",
    minutes: "about {minutes} min",
  },
  locked: {
    title: "The lesson is not ready yet",
    body: "It is coming soon. Until then, you can take the lessons that are open.",
  },
  done: {
    title: "Module {nr} is completed",
    body: "You have completed all {total} lessons in {title}.",
    notYetTitle: "Module {nr} is not completed yet",
    notYetBody: "You have {count} lessons left. Answer the quiz question in each of them.",
    back: "Back to the course",
  },
  home: {
    title: "Your courses",
    seeAll: "See the courses",
    start: "Start the course",
    continue: "Continue",
    done: "Module {nr} completed",
    module: "Module {nr} · {title}",
  },
  admin: {
    title: "Courses",
    description: "Lessons completed in the modules that are open. Answers and text are not shown.",
    module: "Module {nr}: {title}",
    progress: "{done} of {total} lessons",
    none: "No courses yet.",
  },
};
