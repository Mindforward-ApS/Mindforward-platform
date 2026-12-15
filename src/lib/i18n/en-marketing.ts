// English UI strings, same keys as ./da-marketing.ts (typecheck fails on a missing or extra key).
import type { daMarketing } from "./da-marketing";
import type { Widen } from "./types";
// English UI strings for the public landing page (/) and shared marketing presentation (help center chrome,
// legal page table of contents). Registered in ./en.ts as `marketing`.
// Rules (CLAUDE.md ALDRIG): no "certification" claims, no legal-requirement or fine claims, no invented numbers, customers,
// quotes or logos, no vendor logos/colors. Prices are NEVER written here — they come from src/lib/config/plans.ts.

export const enMarketing: Widen<typeof daMarketing> = {
  hero: {
    eyebrow: "A practice ground for AI at work",
    title: "Learn AI by doing it.",
    lead: "Mindforward teaches you ChatGPT, Microsoft 365 Copilot and Claude through real work tasks in a practice environment. You get an explained score, help when you are stuck, and a short refresher every month.",
    primary: "Take the free placement test",
    secondary: "For companies",
    facts: ["About 5 minutes", "No email required", "Free"],
  },
  playerMock: {
    figureLabel: "Example of a task step in Mindforward",
    caption: "Example from the module \"Your first good prompt\"",
    module: "Your first good prompt",
    step: "Step 5 of 8",
    stepType: "Write a prompt",
    taskLabel: "Task",
    task: "Bølgegrøn Kaffe has had three late deliveries and is considering switching suppliers. Write a prompt that gets the AI to draft a reply. You must not promise a discount.",
    promptLabel: "Your prompt",
    prompt:
      "Write a draft reply to Hanne, purchasing manager at Bølgegrøn Kaffe. Three deliveries have arrived late because our freight partner is delayed. The next delivery arrives Friday between 7 and 10 a.m. The tone should be calm and responsible. Max 120 words. Do not promise a discount or compensation.",
    chars: "{count} / 2,000 characters",
    attempt: "Attempt 1 of 3",
    hint: "Need help?",
    submitted: "Submitted",
    scoreTitle: "Your score",
    passed: "Passed",
    criterionScore: "{score} of {max}",
    passRule: "Passed at 80 %. Your best attempt counts.",
    criteria: [
      { label: "Clear task", feedback: "You clearly ask for a draft reply.", score: 2, weight: 2 },
      { label: "Relevant context", feedback: "The next delivery and the cause are included.", score: 2, weight: 2 },
      { label: "Audience and tone", feedback: "The recipient and tone are clear.", score: 2, weight: 1 },
      { label: "Format", feedback: "The length is specified.", score: 2, weight: 1 },
      { label: "Constraints", feedback: "Good that a discount is ruled out. Also mention who decides on compensation.", score: 1, weight: 1 },
    ],
  },
  tracksStrip: {
    label: "Tracks for",
  },
  how: {
    eyebrow: "How it works",
    title: "From first test to lasting habit",
    lead: "Short steps that fit into a workday. You learn by trying, not by watching videos.",
    steps: [
      {
        title: "Placement test",
        body: "{questions} questions in about 5 minutes show where you stand in five areas, from prompting to data security.",
      },
      {
        title: "Personal plan",
        body: "You get a plan in the order that makes sense for you: the basics first, then your role, then the advanced topics.",
      },
      {
        title: "Tasks in a sandbox",
        body: "You solve real tasks for the fictional company Nordlys Logistik. Mistakes are free, and no real data is involved.",
      },
      {
        title: "Score and hints",
        body: "Every task gets an explained score. If you get stuck, hints help you move on in three steps.",
      },
      {
        title: "Monthly refresher",
        body: "Every month you get a short package with what is new in your tool and one refresher. 15 minutes at most.",
      },
    ],
  },
  sandbox: {
    eyebrow: "The practice environment",
    title: "Practice on a company that does not exist",
    lead: "Nordlys Logistik ApS is a fictional warehouse and distribution company in Aarhus with a full inbox, calendar, files, customers and budget. Here you practice what you need on the job, without any risk.",
    points: [
      {
        title: "A practice model answers",
        body: "The answers come from our own practice model, not from ChatGPT, Copilot or Claude. You learn the workflows that recur across the tools.",
      },
      {
        title: "Personal data is stopped",
        body: "If you type a CPR, card or account number, the practice environment warns you or blocks it before anything is sent.",
      },
      {
        title: "Concepts rather than buttons",
        body: "The curriculum is built on concepts such as custom assistants, connections and scheduled tasks, so what you learn still holds when the tools change.",
      },
    ],
    mock: {
      figureLabel: "Example of the practice environment with Nordlys Logistik's inbox and a conversation with the practice model",
      inbox: "Inbox",
      mails: [
        { from: "Hanne", subject: "Complaint: 3 late deliveries", time: "16:47" },
        { from: "Mette Krogh", subject: "New AI policy: read before Friday", time: "08:12" },
        { from: "Sara Damgaard", subject: "Q3 budget: any variances?", time: "10:21" },
        { from: "Ali Yilmaz", subject: "Warehouse capacity, weeks 47–51", time: "14:05" },
      ],
      userMessage: "Summarize Hanne's complaint in three points.",
      answer: ["Three deliveries have arrived late (orders 40118, 40127 and 40133).", "The cause is delays at the freight partner.", "Hanne is considering switching suppliers."],
    },
  },
  features: {
    eyebrow: "What you get",
    title: "Built for learning, not for watching",
    items: [
      { title: "Short modules", body: "A module typically takes 5–12 minutes, one step at a time." },
      { title: "Explained score", body: "You see what pulled your score up and down. Try again as often as you like; your best attempt counts." },
      { title: "Certificate", body: "When you have passed a level in your track, you get a PDF certificate that documents completed training." },
      { title: "In Danish", body: "Tasks, feedback and help are in Danish and based on Danish workplaces." },
      { title: "Privacy first", body: "Your prompts are deleted after 30 days. Your employer never sees what you write." },
      { title: "Stays up to date", body: "What is new in the tools becomes short modules, so you do not have to keep track yourself." },
    ],
  },
  tracks: {
    eyebrow: "Tracks",
    title: "Choose the tool you use",
    lead: "The same curriculum, adapted to the tool you have at work. You can switch tracks later.",
    items: {
      CHATGPT: "For you if you use ChatGPT at work, or want to get started.",
      COPILOT: "For both Copilot Chat and those of you with a paid Microsoft 365 Copilot license. The modules show what they require.",
      CLAUDE: "For you if you use Claude to write, summarize and work with documents.",
    },
    unsure: "Not sure which track fits? Start with the placement test.",
  },
  business: {
    eyebrow: "For companies",
    title: "A documented, role-based measure under Article 4",
    lead: "Article 4 of the EU AI Act requires measures that support employees' AI literacy. Mindforward is such a measure, and the report documents what you have done and who has completed what.",
    points: [
      { title: "Seats for the team", body: "Buy the number of seats you need and adjust as you go. Invite employees by email." },
      { title: "Overview for admins", body: "See status, score and certificates per employee, never the texts they write in the practice environment." },
      { title: "Report for documentation", body: "Export the report as a CSV and a PDF for the period you choose." },
      { title: "Data processing agreement", body: "We process your employees' data on your behalf. The agreement is ready in the app." },
    ],
    primary: "Start free trial",
    secondary: "See pricing",
    mock: {
      figureLabel: "Example of the admin overview with practice data",
      title: "Employees",
      sample: "Example with practice data",
      columns: { name: "Employee", track: "Track", status: "Status", score: "Score" },
      rows: [
        { name: "Kim Lund", role: "Customer and sales coordinator", track: "CHATGPT", status: "PASSED", score: 92 },
        { name: "Line Vestergaard", role: "HR and office manager", track: "COPILOT", status: "IN_PROGRESS", score: null },
        { name: "Ali Yilmaz", role: "Operations manager, warehouse", track: "COPILOT", status: "PASSED", score: 85 },
        { name: "Peter Skov", role: "Customer service", track: "CLAUDE", status: "ASSIGNED", score: null },
      ],
      report: "Documentation of AI literacy measures",
      formats: "CSV · PDF",
      noPrompts: "Admins never see prompt texts",
    },
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Start for free. Pay when you want to go further.",
    lead: "Personal is incl. VAT. Business is per user excl. VAT.",
    free: {
      name: "Free",
      unit: "forever",
      description: "Find out where you stand and try the first modules.",
      features: ["Placement test with a personal plan", "{count} free modules", "Practice environment with Nordlys Logistik"],
      cta: "Take the placement test",
    },
    personal: {
      name: "Personal",
      unit: "per month incl. VAT",
      description: "For you if you want to learn at your own expense.",
      features: ["All modules in your track", "Monthly refresher", "Certificate when you have passed a level", "{days}-day right of withdrawal"],
      cancel: "Cancel at any time in the app. You keep access for the rest of the paid month.",
      cta: "Get started",
    },
    business: {
      name: "Business",
      badge: "{days} days free",
      unit: "per user per month excl. VAT",
      inclVat: "{amount} incl. VAT",
      annual: "Or {amount} per user per year excl. VAT",
      description: "For teams of {min} users or more.",
      features: [
        "Free {days}-day trial for up to {users} users, no payment card needed",
        "Admin overview and report as a CSV and a PDF",
        "Data processing agreement",
        "Minimum of {min} users",
      ],
      cta: "Start free trial",
    },
    note: "All prices are in Danish kroner (DKK). Payment by card.",
  },
  faq: {
    eyebrow: "Questions and answers",
    title: "Good to know",
    more: "More answers in the help center",
    items: [
      {
        q: "Does ChatGPT, Copilot or Claude answer in the practice environment?",
        a: "No. The answers in the practice environment come from our own practice model and are labeled \"Practice model\". Mindforward is not affiliated with or endorsed by OpenAI, Microsoft, Anthropic or Google. You learn the workflows that recur across the tools.",
      },
      {
        q: "Do I need to use real data?",
        a: "No. All tasks take place at the fictional company Nordlys Logistik. If you type a CPR, card or account number, the practice environment warns you or blocks it before anything is sent.",
      },
      {
        q: "Can my employer see what I write?",
        a: "No. Your employer can see status, score and certificates, never the texts you write in the practice environment. Prompt texts are deleted after 30 days.",
      },
      {
        q: "What does Article 4 mean for us?",
        a: "Article 4 of the EU AI Act requires measures that support employees' AI literacy. Mindforward is a documented, role-based measure, and the report shows who has been offered training and who has completed what.",
      },
      {
        q: "How long does it take?",
        a: "The placement test takes about 5 minutes. A module typically takes 5–12 minutes, and the monthly package 15 minutes at most.",
      },
      {
        q: "How do I cancel?",
        a: "You cancel in the app under Account → Subscription. As a private customer, you keep access for the rest of the paid month, and your results and certificates stay in place. During the first {days} days, you can also withdraw from the agreement with the \"Withdraw from agreement\" button.",
      },
      {
        q: "What happens when the trial ends?",
        a: "The trial for companies does not require a payment card. If you add a card, the subscription continues automatically. Without a card, access ends when the trial ends.",
      },
      {
        q: "Does it work on mobile?",
        a: "The placement test, result, plan and quiz steps work on mobile. The practice environment with the sandbox tasks is made for a computer.",
      },
    ],
  },
  closing: {
    title: "Find out where you stand",
    body: "Take the free placement test. It takes about 5 minutes, and you see your result right away, without creating an account.",
    primary: "Take the free placement test",
    secondary: "Start a trial for your company",
  },
  help: {
    eyebrow: "Help",
    articleCount: "{count} articles",
    readArticle: "Read article",
    supportTitle: "Didn't find the answer?",
    supportBody: "The support assistant knows the help center and can pass your case on to a person.",
    supportCta: "Ask the support assistant",
    breadcrumb: "Help center",
  },
  legal: {
    toc: "Contents",
  },
};
