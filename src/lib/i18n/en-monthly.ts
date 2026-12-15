// English UI strings, same keys as ./da-monthly.ts (typecheck fails on a missing or extra key).
import type { daMonthly } from "./da-monthly";
import type { Widen } from "./types";
// M8 — monthly package, training reminders (SERVICE) and marketing mails (MARKETING).
// SERVICE texts never contain offers, discounts, upsell or prices as a sales argument (docs/09 § 1).

export const enMonthly: Widen<typeof daMonthly> = {
  reminder: {
    d1: {
      subject: "Your monthly package for {month} is ready (about {minutes} min)",
      preview: "This month's new modules and a refresher",
      heading: "Your monthly package for {month} is ready",
      intro: "Here is this month's short package: new modules about what has changed in your tool, and a refresher on something you have learned before. It takes about {minutes} minutes.",
    },
    d14: {
      subject: "Reminder: your monthly package for {month} is waiting",
      preview: "You have not finished this month's package yet",
      heading: "Your monthly package is waiting",
      intro: "You have not completed the monthly package for {month} yet. It takes about {minutes} minutes.",
    },
    d25: {
      subject: "Last reminder about your monthly package for {month}",
      preview: "This month's package is still open",
      heading: "Last reminder for {month}",
      intro: "The monthly package for {month} is still not completed. It takes about {minutes} minutes, and you can do it whenever it suits you.",
    },
    contentsHeading: "Contents",
    moduleLine: "{title} (about {minutes} min)",
    refresherLine: "Refresher: {title} (about {minutes} min)",
    button: "Open the monthly package",
    fallback: "If the button does not work, copy this link into your browser:",
    settings: "You are getting this reminder because training reminders are turned on for your account. You can turn them off here:",
  },
  account: {
    heading: "Training reminders",
    on: "You get an email when the monthly package is ready (on the 1st), and a reminder on the 14th and 25th if you have not finished.",
    off: "Reminders are turned off. You will not get any emails about the monthly package.",
    turnOff: "Turn off reminders",
    turnOn: "Turn on reminders",
    description: "Emails about the monthly package on the 1st, 14th and 25th of the month.",
    statusOn: "On",
    statusOff: "Off",
  },
  orgStatus: {
    pageTitle: "Monthly package",
    heading: "Monthly package for {month}",
    summary: "{done} of {total} employees have completed the monthly package.",
    empty: "No employees have a monthly package this month.",
    columns: { name: "Employee", status: "Status", modules: "Modules", minutes: "Time", completedAt: "Completed" },
    minutes: "about {minutes} min",
    status: { PENDING: "Not started", IN_PROGRESS: "In progress", COMPLETED: "Completed", NONE: "No package" },
    note: "You only see status. Employees' answers and texts are never shown.",
    description: "Status per employee for this month's package.",
    progressLabel: "Share of employees who have completed the monthly package",
  },
  marketing: {
    label: "Marketing from Mindforward",
    sender: "Sender: {name}, CVR {cvr}, {address}",
    why: "You are getting this email because you signed up for emails from Mindforward and confirmed it through a link.",
    unsubscribe: "Unsubscribe with one click",
    fallback: "If the button does not work, copy this link into your browser:",
    nurture1: {
      subject: "Your next step after the AI placement test",
      preview: "A free module to start with",
      heading: "Thank you for taking the AI placement test",
      personal: "You reached level {level} in the {track} track.",
      body: "The fastest way to get better is to practice on real tasks. Start with a free module in the practice environment.",
      button: "Try a free module",
    },
    nurture2: {
      subject: "How others use AI in their workday",
      preview: "A concrete example from an ordinary work week",
      heading: "An everyday example",
      body: "In the practice environment, you work for the fictional company Nordlys Logistik. For example, you write replies to customer emails, summarize a meeting and check whether the AI's answer holds up, the same tasks many people do every week.",
      button: "See the modules",
    },
    nurture3: {
      subject: "AI training for the whole team",
      preview: "Status per employee and a report on what you have trained",
      heading: "When the whole team needs to get started",
      body: "With Mindforward for companies, you get a short placement test, personal courses, status per employee and a report that documents what your employees have trained. It is a documented, role-based measure under Article 4 of the EU AI Act.",
      button: "Read about Mindforward for companies",
    },
    nurture4: {
      subject: "Ready to move forward with AI?",
      preview: "Pick up where the placement test left off",
      heading: "Pick up where you left off",
      body: "Your personal plan is ready. It is based on your result from the placement test.",
      button: "See your plan",
      offerHeading: "Introductory offer",
    },
    newsletter: {
      preview: "News from Mindforward",
      readMore: "Read more",
    },
  },
  campaign: {
    percent: "{value} % off",
    amount: "{value} kr. off",
    endsAt: "Valid through {date}.",
    duration: "Applies to the first {months} months, then {regular}.",
    priorPrice: "Regular price: {price}.",
    intro: "Introductory offer",
  },
};
