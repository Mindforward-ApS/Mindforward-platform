// English UI strings, same keys as ./da-placement.ts (typecheck fails on a missing or extra key).
import type { daPlacement } from "./da-placement";
import type { Widen } from "./types";
// English UI strings for the placement area (placement test, result, plan, consent, unsubscribe, legal pages,
// cookie banner). Owned by the placement milestone (M5); registered in ./en.ts.
// Legal texts are DRAFTS awaiting lawyer review (docs/10 § 9) and must say so on the page.

const DRAFT = "Draft, awaiting legal review";

export const enPlacement: Widen<typeof daPlacement> = {
  tracks: {
    CHATGPT: "ChatGPT",
    COPILOT: "Microsoft 365 Copilot",
    CLAUDE: "Claude",
  },
  pick: {
    title: "Free AI placement test",
    intro: "Take the test in about 5 minutes. You get your level, three concrete recommendations and a suggestion for your personal plan. You do not need to create an account or give your email.",
    chooseTrack: "Which AI tool do you use at work?",
    unsure: "Don't know / several tools",
    unsureHelp: "We will start you on the ChatGPT track. You can always switch later.",
    disclaimer: "Mindforward is not affiliated with or endorsed by OpenAI, Microsoft, Anthropic or Google. Product names are only used to describe what you learn.",
    eyebrow: "Placement test",
    facts: ["About 5 minutes", "No account or email", "Level, recommendations and plan"],
    trackHelp: {
      CHATGPT: "You use ChatGPT at work or want to get started.",
      COPILOT: "You use Copilot Chat or have a Microsoft 365 Copilot license.",
      CLAUDE: "You use Claude in your work.",
    },
  },
  test: {
    profileTitle: "About you",
    questionsTitle: "Questions",
    progress: "{answered} of {total} answered",
    questionLabel: "Question {n} of {total}",
    aiAnswerLabel: "AI answer",
    submit: "See my result",
    noTimeLimit: "There is no time limit.",
    honeypotLabel: "Leave this field empty",
    eyebrow: "Placement test · {track}",
    loggedInNote: "You are logged in, so the result is saved to your account and your plan is updated.",
    errors: {
      incomplete: "Answer all the questions before you see your result.",
      tooFast: "That was a bit too fast. Read through the questions and try again.",
      expired: "The page has been open for too long. Start the test again.",
      rateLimited: "Many tests have been taken from your connection in the last hour. Please try again later.",
      generic: "Something went wrong. Please try again.",
    },
  },
  result: {
    title: "Your result",
    overall: "Your level: {level}, {label}",
    levelLabels: { 1: "Basics", 2: "Intermediate", 3: "Advanced" },
    score: "{correct} of {total} correct",
    areasTitle: "Level per area",
    areaStates: { SECURE: "Confident", PARTIAL: "Partly", UNCERTAIN: "Unsure" },
    areaScore: "{correct} of {total}",
    recommendationsTitle: "Three recommendations for you",
    planTitle: "Suggested plan",
    planIntro: "The order is based on your answers: the basics first, then your role, then the more advanced topics.",
    planMore: "+ {count} more modules in the full plan",
    minutes: "{minutes} min",
    skippable: "Can be skipped",
    prioritized: "Start here",
    excludedTitle: "For those of you with a Microsoft 365 Copilot license",
    excludedIntro: "These modules require a paid license and are not in your plan right now.",
    saveTitle: "Save your result",
    saveBody: "Create a free account, and we will save your result and build your plan. You get the first modules for free.",
    saveButton: "Save result and continue for free",
    toPlan: "See your plan",
    retake: "Take the test again",
    notFound: "We could not find a result. Take the test to see your level.",
    notFoundTitle: "No result yet",
    levelOf: "Level {level} of 3",
    savedTitle: "Your result is saved",
    savedBody: "Your plan is ready. Start with the first module whenever you are ready.",
  },
  consent: {
    title: "Would you like tips about AI at work?",
    intro: "Completely optional. Your result and your plan are yours, whatever you choose.",
    emailLabel: "Email",
    submit: "Sign up",
    sent: "Thank you. We have sent you an email. Click the link in the email to confirm. Only then are you signed up.",
    privacyLink: "Read how we handle your information",
    errors: {
      notTicked: "Tick the box if you want to sign up.",
      invalidEmail: "Enter a valid email.",
      rateLimited: "You have tried many times. Please try again in an hour.",
      generic: "Something went wrong. Please try again.",
    },
  },
  confirm: {
    title: "Confirm your sign-up",
    body: "Click the button to confirm that you want to receive emails from Mindforward. You can always unsubscribe with one click.",
    button: "Confirm sign-up",
    confirmed: "Thank you, your sign-up is confirmed.",
    expired: "The link has expired. Sign up again from the result page if you still want emails.",
    invalid: "The link is invalid or has already been used.",
    withdrawn: "You unsubscribed after signing up, so the link no longer works. Sign up again if you want emails.",
  },
  unsubscribe: {
    title: "Unsubscribe from Mindforward emails",
    body: "Click the button to unsubscribe {email}. It takes effect right away.",
    button: "Unsubscribe",
    done: "You are unsubscribed and will not get any more marketing emails from us.",
    invalid: "The link is invalid. Write to us if you want to be unsubscribed.",
    unavailable: "Unsubscribing is temporarily unavailable. Please try again later, or write to us.",
  },
  plan: {
    title: "Your plan",
    empty: "You have not taken the placement test yet.",
    takeTest: "Take the placement test",
    track: "Track: {track}",
    level: "Level: {level}, {label}",
    status: { ASSIGNED: "Not started", IN_PROGRESS: "In progress", PASSED: "Passed", REMOVED: "Removed" },
    comingSoon: "Coming soon",
    open: "Open module",
    groups: { LEVEL_1: "Level 1: Basics", ROLE: "Your role", LEVEL_2: "Level 2: Intermediate", LEVEL_3: "Level 3: Advanced" },
  },
  footer: {
    navLabel: "Legal and info",
    placement: "Free placement test",
    privacy: "Privacy policy",
    cookies: "Cookies",
    terms: "Terms of sale",
    accessibility: "Accessibility",
    subprocessors: "Subprocessors",
    cookieSettings: "Cookie settings",
    disclaimer: "Practice environment. Not affiliated with or endorsed by OpenAI, Microsoft, Anthropic or Google.",
  },
  cookieBanner: {
    label: "Cookies",
    title: "We only use necessary cookies",
    body: "Necessary cookies keep you logged in and remember your choices. Statistics cookies are off unless you say yes, and we do not use them yet.",
    necessaryOnly: "Necessary only",
    acceptStatistics: "Accept statistics",
    readMore: "Read about cookies",
  },
  email: {
    marketingConfirm: {
      subject: "Confirm your sign-up for emails from Mindforward",
      preview: "Confirm your sign-up",
      heading: "Confirm your sign-up",
      body: "You have asked to get emails from Mindforward about AI at work. Click the button to confirm. The link works for {days} days.",
      button: "Confirm sign-up",
      fallback: "If the button does not work, copy this link into your browser:",
      notYou: "If you did not ask for this, you do not need to do anything. You will not be signed up.",
    },
  },
  legal: {
    draftBanner: DRAFT,
    versionLine: "Version {version} · Last updated {date}",
    placeholderNote: "Fields in [brackets] will be filled in once the company details are in place.",
    back: "Back",
    updatedLine: "Last updated: {date}",
    // Short intros under the title (Marco 2026-12-01 reference). Presentation copy, not legal wording.
    leads: {
      privacy: "Here you can read how Mindforward collects, uses and protects your personal data.",
      terms: "Here you will find Mindforward's terms for purchases, subscriptions, use of the platform and other services.",
      cookies: "Here you can read how we use cookies on Mindforward and what choices you have.",
      accessibility: "Mindforward works to make our platform accessible to as many people as possible, including users with disabilities.",
      dpa: "This agreement describes how Mindforward processes personal data on behalf of our customers (data controllers).",
      cookieSettings: "Here you can adjust your consent and choose which cookies we may use.",
    },
    dpaTitle: "Data processing agreement",
    cookieSettings: {
      title: "Cookie settings",
      necessary: "Necessary cookies",
      necessaryHint: "Make sure the platform works correctly and remembers your login and your choices. Cannot be turned off.",
      alwaysOn: "Always active",
      statistics: "Statistics cookies",
      statisticsHint: "Help us understand how the platform is used so we can improve it.",
      rejectAll: "Reject non-necessary",
      save: "Save settings",
      saved: "Your choices have been saved.",
    },
    subprocessors: {
      title: "Subprocessors",
      lead: "The suppliers that process personal data for us when you use Mindforward. We have a data processing agreement with each of them.",
      tableCaption: "Subprocessors with purpose, data, location and transfer basis",
      columns: { name: "Supplier", purpose: "Purpose", data: "Data", location: "Location", transfer: "Transfer basis", status: "Status" },
      verified: "Confirmed",
      unverified: "Being verified",
      unverifiedNote: "Rows marked \"Being verified\" will be reviewed in the supplier's console and agreement before launch.",
      changes: "We update the list before we start using a new subprocessor. Business customers are notified under the data processing agreement.",
    },
    pages: {
      privacy: {
        title: "Privacy policy",
        version: "0.1",
        updated: "October 13, 2026",
        sections: [
          {
            heading: "Who is the data controller",
            body: [
              "Mindforward is operated by Esther Gruppen ApS, CVR [to be added], [address to be added]. Contact: [email to be added].",
              "For business customers, we process employees' data on behalf of the company (we are the data processor under a data processing agreement). For private customers, contact persons, the placement test and marketing, we are the data controller ourselves.",
            ],
          },
          {
            heading: "What information we process",
            list: [
              "Account: name, email, login method, organization and role.",
              "Learning: placement test answers (only the options you chose), modules, scores and certificates.",
              "Practice tasks: your prompts in the practice environment are deleted after 30 days. Scores are kept.",
              "Placement test without an account: stored anonymously and deleted if you do not create an account [deadline: LEGAL to verify].",
              "Marketing: only if you have given consent yourself: email, time, source, consent text, IP address and browser.",
              "Security and operations: logs without the content of your prompts.",
            ],
          },
          {
            heading: "Purpose and legal basis",
            list: [
              "To provide the service and your account (contract).",
              "To send service emails such as login links and receipts (contract).",
              "To send marketing by email (your consent, which you can always withdraw).",
              "To comply with bookkeeping rules (legal obligation).",
              "[Other legal bases: LEGAL to verify]",
            ],
          },
          {
            heading: "If you use Mindforward through your employer",
            body: [
              "Your employer can see status, score and certificates, never the texts you write in the practice environment. Your employer's own privacy policy also applies.",
            ],
          },
          {
            heading: "Recipients and subprocessors",
            body: ["We use suppliers for hosting, database, email, background jobs, error monitoring and AI models. The list with location and transfer basis is published on a separate page [LEGAL: to verify per supplier]."],
          },
          {
            heading: "How long we keep data",
            list: [
              "Prompt texts in the practice environment: 30 days.",
              "Account, scores and certificates: as long as the account exists.",
              "Consent to marketing: as long as it applies + 5 years as documentation [LEGAL: to verify].",
              "Unconfirmed sign-ups: deleted after 30 days.",
            ],
          },
          {
            heading: "Your rights",
            body: [
              "You have the right of access, rectification, erasure, restriction, data portability and objection. You can withdraw a consent at any time.",
              "You can complain to the Danish Data Protection Agency, Datatilsynet (datatilsynet.dk).",
            ],
          },
        ],
      },
      cookies: {
        title: "Cookie policy",
        version: "0.1",
        updated: "October 13, 2026",
        sections: [
          {
            heading: "Necessary cookies",
            body: ["These cookies are necessary for the site to work and do not require consent [LEGAL: to verify against the Danish Cookie Order]:"],
            list: [
              "Login session (keeps you logged in).",
              "Your cookie choice (remembers what you have chosen).",
              "Placement test result (a random key so you can see and save your result, for up to 30 days).",
              "Security (protection against misuse of forms).",
            ],
          },
          {
            heading: "Statistics cookies",
            body: [
              "We do not use statistics cookies today. If we start using them, it will only be if you have chosen \"Accept statistics\". This choice is off by default.",
            ],
          },
          {
            heading: "Marketing cookies",
            body: ["We do not use any advertising or tracking cookies."],
          },
          {
            heading: "How to change your choice",
            body: ["Use the \"Cookie settings\" link at the bottom of the page. You can also delete cookies in your browser."],
          },
        ],
      },
      terms: {
        title: "Terms of sale",
        version: "0.1",
        updated: "October 13, 2026",
        sections: [
          {
            heading: "Applies to",
            body: ["These terms apply to purchases of Mindforward from Esther Gruppen ApS, CVR [to be added]. There are separate sections for private customers and companies."],
          },
          {
            heading: "Private customers: price and renewal",
            list: [
              "The price is shown incl. VAT before you buy.",
              "The subscription renews automatically every month until you cancel it.",
              "You can cancel in the app from one day to the next and keep access for the rest of the paid month.",
            ],
          },
          {
            heading: "Private customers: right of withdrawal",
            body: [
              "You have a 14-day right of withdrawal. You can withdraw using the \"Withdraw from agreement\" button in the app or on the withdrawal page. You will get a receipt by email.",
              "[Terms for immediate access and refunds: LEGAL to verify]",
            ],
          },
          {
            heading: "Companies",
            list: [
              "The price per user is shown excl. VAT; the minimum number of users is shown at purchase.",
              "The trial is free and does not require a payment card.",
              "The data processing agreement is an appendix to the agreement.",
              "[Payment, limitation of liability and termination: LEGAL to verify]",
            ],
          },
          {
            heading: "About the practice environment",
            body: ["Mindforward is a practice environment. We are not affiliated with or endorsed by OpenAI, Microsoft, Anthropic or Google. Certificates document completed training."],
          },
          {
            heading: "Complaints",
            body: ["[Complaint options and dispute resolution: LEGAL to verify]"],
          },
        ],
      },
      accessibility: {
        title: "Accessibility statement",
        version: "0.1",
        updated: "October 13, 2026",
        sections: [
          {
            heading: "Our goal",
            body: ["We work to WCAG 2.2 level AA on all pages. [LEGAL: to verify whether the accessibility rules apply to Mindforward as a micro-enterprise]"],
          },
          {
            heading: "Known limitations",
            list: [
              "The practice environment (the sandbox) is made for a computer. The placement test, result, plan and quiz steps work on mobile.",
              "The design is temporary and will be reviewed for contrast and readability.",
            ],
          },
          {
            heading: "Contact us",
            body: ["If you have problems with accessibility, write to [email to be added]. We reply within [deadline]."],
          },
        ],
      },
    },
  },
};
