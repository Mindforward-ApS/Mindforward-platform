# Claude · Modul 1: Understand Claude

*Find your way around, and set Claude up for you.*

Written to `lektionsskabelon.md` (with the KLIK SELV section), `specifikationer/claude.md` and `pensumkort-data.json`. Button names and menu paths come from the UI check of the Danish Claude app on December 14, 2026 (`mindforward-ui-tjek/rapport.md`, personal Max account). Draft, December 15, 2026. The quiz is in `kilde-v2/quiz/claude-modul-1.json`.

## Overblik

| Lektion | Måltype | Format | Hjælp | Kæde | Abonnement | Tid |
| --- | --- | --- | --- | --- | --- | --- |
| 1.1 Find your way around Claude | Operation | Video → Click-through → Quiz | Vist | ingen | All | 7 min. |
| 1.2 Check which plan you have | Operation | Video → Click-through → Quiz | Vist | ingen | All | 6 min. |
| 1.3 Get to know the models | Operation | Video → Click-through → Quiz | Vist | Models | All, but the choice depends on your plan | 6 min. |
| 1.4 Attach a file | Operation + writing | Video → Click-through → Text box → Quiz | Vist | ingen | All | 10 min. |
| 1.5 Tell Claude how to answer | Operation + writing | Video → Click-through → Text box → Quiz | Vist | Make it yours | All. TJEK | 10 min. |
| 1.6 Decide what Claude remembers | Operation | Text → Click-through → Quiz | Støttet | Make it yours | TJEK for Free | 6 min. |
| 1.7 Keep your data out of training | Operation | Text → Click-through → Quiz | Selv | Make it yours | All | 6 min. |

## Afvigelser og spørgsmål

1. **Video i 1.1–1.5.** Specifikationen siger "ingen video i modulet", men pensumkortet og formatreglerne siger, at alle lektioner på niveau 1 har video. Jeg har fulgt pensumkortet. Videoerne er bygget af de samme skærme som klik selv. Hver video har også en tekstopsummering.
2. **Chats hedder "sessioner" i appen.** Knappen på startsiden hedder "Ny session", og Søg har fanen Sessioner. Teksten siger "samtale" og nævner appens ord én gang i 1.1.
3. **Klik selv har ét trin mere end specifikationen** i 1.1 (7 i stedet for 6), 1.2 (11 i stedet for 3, fordi brugeren også ser siden med abonnementerne, 15. december 2026), 1.3 (4 i stedet for 3), 1.4 (4 i stedet for 3), 1.6 (7 i stedet for 5) og 1.7 (5 i stedet for 4). Formatreglerne kræver mindst 4 trin, og appens klikvej er længere end specifikationens.
4. **Kontekstindsamlingen** fra det gamle 1.1 er genbrugt, men Miwa stiller kun spørgsmålene, hvis brugeren ikke har svaret i Forstå AI eller et andet forløb.
5. **Det gamle modul 1** (`kilde/claude-forloeb/claude-modul-1-kom-godt-i-gang.md`) er brugt i 1.1 (SE-tekst og kontekst), 1.2 (privat konto og arbejdskonto) og 1.7 (træning og inkognito). "Beskyt din konto" er taget ud, som specifikationen siger.
6. **Instruktionsfeltet (1.5)** hedder Instruktioner og ligger under Indstillinger › Din Claude (set i optagelsen fra 12. december). En Gem-knap er ikke set.

---

# Lektion 1.1: Find your way around Claude

- id: claude-1-1
- Modul: 1 · Understand Claude
- Niveau: 1
- Læringsmål (én sætning): You can find the message box, the sidebar, your old chats, and the settings.
- Måltype: Operation
- Hjælp: Vist
- Kæde: ingen
- Rytme: Video → Click-through → Quiz
- Abonnement: All
- Status: The sidebar was seen in the Danish app on December 14 and 15, 2026: New chat, Search, Projects, Your library, Design, Plugins, then Pinned and Recents. The "⋯" next to a chat has Pin and Rename (seen on the web on December 15). Rename changes the name right in the sidebar. TJEK: whether the sidebar is the same on Free and on a work account. TJEK: English UI labels not verified: Rename, the Chats tab in Search, "Add files, connectors, and more", and whether the English app calls chats sessions.
- Anslået tid: 7 min. (plus about 2 min. if Miwa asks the three questions)
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Hi {fornavn}. I'm Miwa, and I'll be with you all the way through the Claude course. First, I'll show you where things are, so you don't have to search once we get started. It takes about seven minutes.
- Fallback: Hi. I'm Miwa, and I'll be with you all the way through the Claude course. First, I'll show you where things are, so you don't have to search once we get started. It takes about seven minutes.

## Kontekstindsamling (kun denne lektion, og kun hvis brugeren ikke har svaret i et andet forløb)
Miwa asks the questions one at a time in the chat. Role, level, goal, and time come from onboarding and are not asked again.

1. "Which three tasks take up most of your time at work?" → `{opgave_1}`, `{opgave_2}`, `{opgave_3}`
2. "Who do you usually write to? It could be customers, colleagues, suppliers, or others." → `{modtagere}`
3. "Do you have an example of something you wrote recently? Remove names and numbers first. You can also skip this." → saved as a writing sample

- Miwas kvittering, med kontekst: Thanks. Then we'll start from {opgave_1} when you practice.
- Miwas kvittering, fallback: Thanks. You can always tell me more later.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Claude is an AI assistant you write with. It can answer a quick question, and it can also do a whole task for you.

  You use it for everything from a quick question to a finished document: a reply to a complaint, an overview of long meeting notes, or a draft of a memo.

  There are four places on the screen you need to know:

  - **The message box.** This is where you write. The + button in the box opens files, connectors, and tools. Below the box, you choose which model answers.
  - **The chat.** Claude can see everything you have both written in the same chat. If the answer needs adjusting, keep writing. If you change topics, start a new one. The app may also call a chat a session.
  - **The sidebar.** Here you start a new chat with New chat and search your old chats with Search. This is also where you find Projects, Plugins, where you find skills and connectors, and Your library, where the things Claude has made and your scheduled tasks are. You can pin chats you use often.
  - **The settings.** They are under your name in the lower left corner. Here you decide, among other things, what Claude remembers and whether your chats can be used for training.

  Keep one chat per topic. That way, the old doesn't mix with the new, and you can find it again. Give the chat a name that says what it is about.

  Claude is available at claude.ai in your browser, as a desktop app, and as a phone app. If you sign in with the same account, your chats follow you.

  The buttons move when Anthropic updates the app. The names change less often, so look for the name.
- Video, titel: A tour of Claude
- Video, længde: 1:05
- Video, manuskript (videoen viser de samme trin som klik selv, i samme rækkefølge):
  1. Skærm: a chat with the sidebar on the left. Speak: "This is Claude. You write with it, and it can both answer a question and do a whole task for you."
  2. Skærm: New chat is clicked. Speak: "On the left is the sidebar. At the top, you start a new chat with New chat."
  3. Skærm: the + button is clicked, and the + menu opens. Speak: "Everything starts in the message box. The + button opens files, connectors, and tools."
  4. Skærm: the model button below the box is highlighted. Speak: "Below the box, you choose which model answers. We'll get to that later."
  5. Skærm: Search is clicked. Speak: "You find your old chats with Search."
  6. Skærm: Search on the Chats tab, and the chat about the late delivery is clicked. Speak: "Search shows your chats. Kim opens the chat about the late delivery."
  7. Skærm: the chat is highlighted. Speak: "Claude can see the whole chat. If the answer needs adjusting, just keep writing. New topic, new chat."
  8. Skærm: "⋯" next to the chat is clicked. Speak: "Give the chat a name so you can find it again. Open the menu next to the chat,"
  9. Skærm: Rename is clicked, and the name "Complaint from Bølgegrøn Kaffe" is typed. Speak: "and choose Rename. Type a name that says what it is about."
  10. Skærm: Plugins is clicked. Speak: "Under Plugins, you find skills and connectors to things like email and your calendar."
  11. Skærm: Kim Lund in the lower left corner is clicked. Speak: "The settings are under your name in the lower left corner."
  12. Skærm: Settings is clicked. Speak: "Choose Settings. You'll use them in the rest of this module."
  13. Skærm: end card. Speak: "That was A tour of Claude. Now you try it yourself."

## KLIK SELV
- Skærme: a chat with the sidebar and message box, the start page with the + menu, Search on the Chats tab, the chat with the "⋯" menu (Pin, Rename) and the name field, the Plugins page, the menu under Kim Lund, Settings.
- Miwas indledning: Now you try it yourself. I'll give you one thing at a time.
- Trin:
  1. instruktion: Start a new chat. | mål: New chat | kvittering: A new chat for a new topic. | fejlklik: An old chat in the sidebar: That's a chat you've already had. Find the button that starts a new one. | hint: New chat is highlighted.
  2. instruktion: Find the button you use to attach a file. | mål: The + button in the message box | kvittering: This is where you attach files and turn on tools. | fejlklik: The model button below the box: This is where you choose a model. You're looking for a plus. | hint: The + button is highlighted.
  3. instruktion: You need to find one of your own chats again. Open Search. | mål: Search | kvittering: Search looks through your chats, projects, and artifacts. | fejlklik: Your library: This is where the things Claude has made are. You're looking for Search at the top of the sidebar. | hint: Search is highlighted.
  4. instruktion: Open the chat about the late delivery. | mål: The chat in Search | kvittering: There it is. | fejlklik: – | hint: The chat is highlighted.
  5. instruktion: Give the chat a name that says what it is about. First, open the menu next to the chat. | mål: "⋯" next to the chat in the sidebar | kvittering: – | fejlklik: – | hint: "⋯" is highlighted.
  6. instruktion: Choose Rename. Type a new name, and press Enter. | mål: Rename, then the name field | kvittering: Now you can find it again a month from now. | fejlklik: Pin: That puts it at the top, but the name stays the same. You need to rename it. | hint: Rename is highlighted.
  7. instruktion: Find the place where you find skills and connectors to things like email and your calendar. | mål: Plugins | kvittering: Skills, connectors, and plugins are all here. You'll use them in the next module. | fejlklik: Projects: A project collects the work on one task. Skills and connectors are under Plugins. | hint: Plugins is highlighted.
  8. instruktion: Open the settings. They are under your name in the lower left corner. First, click your name. | mål: Kim Lund | kvittering: – | fejlklik: – | hint: Kim Lund is highlighted.
  9. instruktion: Choose Settings. | mål: Settings | kvittering: This is where you control, among other things, what Claude remembers and what happens to your data. | fejlklik: – | hint: Settings is highlighted.
- Miwas afrunding: You found it all. Now you know where to look.
- Klikbar version: `mindforward-video/src/klik/claude-1-1.ts`. Video: `out/klik/claude-1-1.mp4`. Afterward, the learner can open Claude directly with tips about Pin, Search, and Settings › Account.

## Miwas afrunding
Now you know where things are. The next step is to find out which plan you have, because it decides what you can do in the rest of the course.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The sidebar items and their names (New chat, Search, Your library, Pinned, Projects, Plugins, Design, Code), what the + button contains, whether chats are called "sessions," and where Rename is.
- Kilde til fakta: UI check December 14, 2026, report lines 1.1.3 and 1.2.2 (Search with tabs, Your library, Pinned, "⋯" with rename, the + button "Add files, connectors, and more"). The old 1.1 in `kilde/claude-forloeb/`.

---

# Lektion 1.2: Check which plan you have

- id: claude-1-2
- Modul: 1 · Understand Claude
- Niveau: 1
- Læringsmål (én sætning): You know which plan you have and whether you are on a work account.
- Måltype: Operation
- Hjælp: Vist
- Kæde: ingen
- Rytme: Video → Click-through → Quiz
- Abonnement: All
- Status: The plan names are from Anthropic's pricing page on December 14, 2026. The plan is shown next to your name in the lower left corner (seen December 14: "name · Max"). The menu under your name has Usage, which opens Settings › Usage, and Upgrade plan, which opens the page with the plans (seen December 12, 2026). TJEK: what the Usage page looks like on Free (seen on Max). TJEK: what Ultra gives beyond Max. Prices are left out of the lesson on purpose. TJEK: English UI labels not verified: Usage, Upgrade plan, "Plans that grow with you", Individual, Team and Enterprise, "Everything in Free, plus", "Access to more Claude models", "Get Pro plan", "Up to 10x more usage than Pro per week", Standard seat, "No model training on your content by default".
- Anslået tid: 6 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: {fornavn}, before we go on, you need to know which plan you have. It decides which features you can use for the rest of the course. It takes about six minutes.
- Fallback: Before we go on, you need to know which plan you have. It decides which features you can use for the rest of the course. It takes about six minutes.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Your plan decides how much you can use Claude and which features you have.

  When you know which one you have, you also know what to expect in the rest of the course. If a lesson needs a different plan than yours, the lesson says so. Then you watch the video and read through the steps, so you know what the feature can do.

  Claude has six plans:

  | Plan | Kind of account | Who it is for |
  | --- | --- | --- |
  | Free | Personal | You want to get started and try Claude out |
  | Pro | Personal | You use Claude every day. Among other things, you get whole tasks and Claude Code |
  | Max | Personal | You use Claude a lot. More usage than Pro |
  | Ultra | Personal | You use Claude a great deal. More usage than Pro |
  | Team | Work account | Teams in a company |
  | Enterprise | Work account | Companies that need more control |

  The difference between the two kinds of accounts:

  - **Personal account.** You have the agreement yourself, and you decide the settings yourself.
  - **Work account.** The company has the agreement. An administrator at your company decides which features are turned on. If you can't find a feature, that may be why.

  All plans have a limit on how much you can use. If you reach it, you get a message and have to wait until it resets. Under your name › Usage, you can see how much you have used.

  Prices and what's included change often. Check Anthropic's pricing page before you choose.
- Video, titel: Check which plan you have
- Video, længde: 1:14
- Video, manuskript (videoen viser præcis de samme skærme som KLIK SELV, trin 1–9; fil: `mindforward-video/out/klik/claude-1-2.mp4`):
  1. Skærm: the start page. Speak: "Your plan decides how much you can use Claude and which features you have."
  2. Skærm: "Kim Lund · Free" in the lower left corner, Kim clicks. Speak: "You see it next to your name in the lower left corner. Kim has Free. Click it."
  3. Skærm: the menu under the name, Kim chooses Upgrade plan. Speak: "Choose Upgrade plan to see what the others give you."
  4. Skærm: Plans that grow with you, the Individual tab with Pro, Max, and Ultra. Speak: "Here the plans are side by side, with the price and what they give you."
  5. Skærm: Kim clicks Access to more Claude models under Pro. Speak: "Pro has everything in Free and more, including access to more Claude models."
  6. Skærm: Get Pro plan is highlighted. Speak: "Don't press the buttons. They buy the plan."
  7. Skærm: Kim clicks Up to 10x more usage than Pro per week. Speak: "Max and Ultra give up to ten times as much usage as Pro each week."
  8. Skærm: Kim clicks the text next to the asterisk at the bottom. Speak: "The asterisk means there are still limits. How fast you reach them depends on the model, the chat length, and your files."
  9. Skærm: Kim clicks the Team and Enterprise tab. Speak: "Free, Pro, Max, and Ultra are personal plans. You have the agreement yourself. Now the tab for companies."
  10. Skærm: Team and Enterprise. Speak: "Team and Enterprise are work accounts. Here the company has the agreement, and an administrator decides what is turned on."
  11. Skærm: Kim clicks the price for monthly billing for a standard seat. Speak: "A standard seat costs more when the company pays month by month."
  12. Skærm: Kim clicks No model training on your content by default. Speak: "And on Team, your content isn't used for training by default."
  13. Skærm: Kim clicks the arrow in the upper left corner. Speak: "Go back with the arrow. You haven't bought anything."
  14. Skærm: end card. Speak: "That's all for Check which plan you have. Now you try it yourself."

## KLIK SELV
- Skærme: Claude with "Kim Lund · Free" in the lower left corner, the menu under the name, and the page Plans that grow with you with the tabs Individual and Team and Enterprise, built from `mindforward-video/screenshots/abonnementer.md` (seen December 12, 2026). Then a choice panel on the platform with the six plans and "I don't know".
- Sammenhæng: Steps 1–9 take place in the recreated Claude and afterward in the learner's own. The learner sees how to get to the plans and switch, but doesn't buy anything. In steps 10 and 11, the learner answers on the platform. All answers in steps 10 and 11 are correct. The answer is saved and controls what Miwa says about plans in the next lessons.
- Miwas indledning: Now you'll see what you have and what the other plans give you. We won't buy anything.
- Trin:
  1. instruktion: Find your plan. It's next to your name in the lower left corner. Click it. | mål: Kim Lund · Free | kvittering: It says Free. The menu under your name is open. | fejlklik: Another item: You're looking for your name in the lower left corner. | hint: The name and the plan are highlighted.
  2. instruktion: See what the other plans give you. Choose Upgrade plan. | mål: Upgrade plan | kvittering: Here the plans are side by side, with the price and what's included. | fejlklik: Settings: Settings is about how Claude works. The plans are under Upgrade plan. | hint: Upgrade plan is highlighted.
  3. instruktion: Find the plan that gives access to more Claude models. Click the line. | mål: Access to more Claude models under Pro | kvittering: It starts at Pro. Pro has everything in Free and more. | fejlklik: One of the buttons: That button buys the plan. We're not buying anything here, just looking. | hint: Look in the list under Everything in Free, plus.
  4. instruktion: Find how much more Max and Ultra give than Pro. | mål: Up to 10x more usage than Pro per week | kvittering: Up to ten times as much usage as Pro each week. The asterisk means there are still limits. | fejlklik: One of the buttons: as in step 3 | hint: Look in the list on the Max and Ultra card.
  5. instruktion: Read the text next to the asterisk at the bottom. Click it. | mål: The text next to the asterisk | kvittering: How fast you reach the limit depends on the model, how long your chats are, and how large your files are. | fejlklik: One of the buttons: as in step 3 | hint: The text at the bottom is highlighted.
  6. instruktion: Switch to the tab for companies. | mål: The Team and Enterprise tab | kvittering: Team and Enterprise are work accounts. The company pays per seat. | fejlklik: One of the buttons: as in step 3 | hint: The Team and Enterprise tab is highlighted.
  7. instruktion: Find what a standard seat costs if the company pays month by month. | mål: The line with monthly billing under Standard seat | kvittering: If the company pays for a year at a time, the seat is cheaper. | fejlklik: One of the buttons: as in step 3 | hint: Look in the gray box on the Team card.
  8. instruktion: Find the line about what your content is used for. | mål: No model training on your content by default | kvittering: On Team, your content isn't used for training by default. On a personal account, you need to check it yourself. | fejlklik: One of the buttons: as in step 3 | hint: The line is at the bottom of the list on the Team card.
  9. instruktion: Go back to Claude with the arrow in the upper left corner. | mål: The arrow | kvittering: You're back in Claude, and you haven't bought anything. | fejlklik: One of the buttons: as in step 3 | hint: The arrow is highlighted.
  10. instruktion: Which plan does your own Claude show? | mål: Et af valgene "Free", "Pro", "Max", "Ultra", "Team", "Enterprise" eller "I don't know" | kvittering: Thanks. I'll adjust the next lessons to that. If you answered "I don't know," ask your manager or IT. | fejlklik: – | hint: If it says Team or Enterprise, you're on a work account.
  11. instruktion: Do you sign in with your work email, or is it your personal account? | mål: "Work account", "Personal account" eller "I don't know" | kvittering: Good. That matters when we get to what happens to your data. | fejlklik: – | hint: If your company gave you access, it's a work account.
- Miwas afrunding: Now we both know what you have to work with, and you know where to see the other plans.
- Klikbar version: `mindforward-video/src/klik/claude-1-2.ts` (steps 1–9). Steps 10 and 11 are the platform's choice panel. Video: `out/klik/claude-1-2.mp4`.

## Miwas afrunding
Now you know what your plan gives you. Next time, you'll see that Claude isn't one thing but several models you can choose between.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The plan names, what Pro gives (whole tasks and Claude Code), the difference between Max and Ultra, where the plan is shown in the app, and the Usage page.
- Kilde til fakta: The specification, lesson 1.2 (Anthropic's pricing page, December 14, 2026). UI check December 14, 2026, the section "Funktioner uden lektion," item 7 (Usage: usage limits). The old 1.2 in `kilde/claude-forloeb/`. The page Plans that grow with you (claude.ai/upgrade), seen in Chrome on December 12, 2026, on an account with Max (`mindforward-video/screenshots/abonnementer.md`). Not seen: the page on a Free account and the button text on Pro and Max for Free. New video and click-through December 15, 2026.
- Ny skærm: the choice panel on the platform that saves the learner's plan.

---

# Lektion 1.3: Get to know the models

- id: claude-1-3
- Modul: 1 · Understand Claude
- Niveau: 1
- Læringsmål (én sætning): You can explain that Claude has several models and choose one that fits the task.
- Måltype: Operation
- Hjælp: Vist
- Kæde: Models
- Rytme: Video → Click-through → Quiz
- Abonnement: All, but the choice depends on your plan
- Status: The model menu was seen on December 14, 2026, on a Max account: Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5, and "More models". TJEK: which models Free has. TJEK: what the default model is (the Max account showed Opus 5.5). This lesson will go out of date faster than any other in the course. Only update the table.
- Anslået tid: 6 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Claude isn't one thing, {fornavn}. Behind the app are several models, and you choose which one answers. If you choose well, you get faster answers for simple things and better answers for hard ones.
- Fallback: Claude isn't one thing. Behind the app are several models, and you choose which one answers. If you choose well, you get faster answers for simple things and better answers for hard ones.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Behind Claude are several models. You choose which one answers with the model button below the message box.

  Each model is good at its own kind of task:

  - **The small ones** are fast and good at simple things: fix a typo, make a sentence friendlier, suggest three subject lines.
  - **The medium ones** handle most everyday work.
  - **The large ones** are slower and better at hard things: read a long contract, find weak spots in a plan, weigh several things against each other. They also use more of your usage.

  Learn the principle, not the names. The names change several times a year, but small, medium, and large stay.

  Rule of thumb: Stay on the model that's selected, and switch up when the answer is too thin.

  If you can't choose a model, it isn't included in your plan.

  **Last checked: December 14, 2026**

  | Model | Size | Use it for | Plan |
  | --- | --- | --- | --- |
  | Haiku 5.5 | Small | Short, simple tasks when you want the answer fast | TJEK |
  | Sonnet 5.5 | Medium | Most everyday work | TJEK |
  | Opus 5.5 | Large | Hard tasks and long documents | Pro and up. Not Free |
  | Fable 5.2 | The most advanced | The hardest things you have | All paid plans. On Pro, you pay extra for it. On Max and Ultra, it can use up to half of the week's usage |

  Under "More models" are older models. You'll rarely need them.
- Video, titel: Several models behind Claude
- Video, længde: 0:54
- Video, manuskript (videoen viser de samme trin som klik selv):
  1. Skærm: the start page. The model button below the message box is visible. Speak: "Claude isn't one thing. Behind the app are several models, and you choose which one answers."
  2. Skærm: the model button is clicked. Speak: "You choose a model with the button below the message box."
  3. Skærm: the model menu with Fable 5.2, Opus 5.5, Sonnet 5.5, and Haiku 5.5. Speak: "These are the ones you can choose between."
  4. Skærm: Haiku 5.5 is highlighted. Speak: "The small ones are fast and good at simple things, like fixing a typo."
  5. Skærm: Sonnet 5.5 is highlighted. Speak: "The medium ones handle most everyday work."
  6. Skærm: Opus 5.5 is highlighted. Speak: "The large ones are slower and better at hard things. In return, they use more of your usage."
  7. Skærm: the model menu. Speak: "If you can't choose a model, it isn't included in your plan."
  8. Skærm: Haiku 5.5 is clicked. Speak: "The task is a typo, so Kim chooses the small model, Haiku."
  9. Skærm: "Fix the typo in: We apologize for the delay and will deliver tomorow." is typed in the box. Speak: "Then Kim types the task in the box,"
  10. Skærm: send is clicked. Speak: "and sends it."
  11. Skærm: the answer "We apologize for the delay and will deliver tomorrow." Speak: "A small model for a small task. Stay on the model that's selected, and switch up when the answer is too thin."
  12. Teaser. Skærm: the model menu, Effort is highlighted. It isn't opened. Speak: "The same menu has one more choice, Effort. You'll see it next time."
  13. Skærm: end card. Speak: "That was Several models behind Claude. Now you try it yourself."
  The video shows no locked model, because we haven't seen what a locked model looks like on Free.

## KLIK SELV
- Skærme: the start page with the model button (Sonnet 5.5), the model menu, the message box where the learner types the task, and the answer.
- Miwas indledning: You need to fix a typo. Find a model that fits.
- Trin:
  1. instruktion: Open the menu where you choose a model. | mål: The model button below the message box | kvittering: These are the models you can choose between. | fejlklik: The + button: It opens files and tools. You choose the model below the message box. | hint: The model button is highlighted.
  2. instruktion: The task is to fix a typo. Choose the small, fast model. | mål: Haiku 5.5 | kvittering: Selected. A typo doesn't need a large model. If you can't choose it in your own Claude, it isn't included in your plan. | fejlklik: Fable 5.2: It's the most advanced. It uses much more of your usage on a task the small one handles fine. | hint: Haiku 5.5 is highlighted.
  3. instruktion: Click in the message box, and type: Fix the typo in: We apologize for the delay and will deliver tomorow. | mål: The message box, then the text | kvittering: – | fejlklik: – | hint: The message box is highlighted.
  4. instruktion: Send the task. | mål: Send | kvittering: The answer should be "We apologize for the delay and will deliver tomorrow." A small model handles that quickly. | fejlklik: The model button: You've chosen a model. Now send the task. | hint: Send is highlighted.
- Miwas afrunding: A small model for a small task. Switch up when the answer is too thin.
- Klikbar version: `mindforward-video/src/klik/claude-1-3.ts`. Video: `out/klik/claude-1-3.mp4`.

## Miwas afrunding
Now you know the models. Next time, you'll use the other choice in the same menu: how carefully Claude should think before it answers.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The whole table: model names and version numbers, which models Free has, the default model, and how Fable counts on Pro, Max, and Ultra. Steps 2–5 of the video show the names and must be recorded again when they change. The rest of the text doesn't mention names.
- Kilde til fakta: UI check December 14, 2026, line 2.1.1 (the model menu and "More models"). The specification, lesson 1.3 (Fable on the plans, Opus not on Free).

---

# Lektion 1.4: Attach a file

- id: claude-1-4
- Modul: 1 · Understand Claude
- Niveau: 1
- Læringsmål (én sætning): You can attach a file and ask it a question whose answer you can look up.
- Måltype: Operation + writing
- Hjælp: Vist
- Kæde: ingen
- Rytme: Video → Click-through → Text box → Quiz
- Abonnement: All
- Status: The click path was seen on December 14, 2026: the + button › "Upload or add files" (⌘U). TJEK: which file types Claude accepts and how large the files can be. The lesson doesn't mention any limits. TJEK: English UI labels not verified: "Upload or add files", Research.
- Anslået tid: 10 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: {fornavn}, a big part of {opgave_1} is probably about finding something in a document. Here you'll learn to give Claude the file, so it answers from the file and not from what it thinks.
- Fallback: A lot of work is about finding something in a document. Here you'll learn to give Claude the file, so it answers from the file and not from what it thinks.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): You can give Claude a file, so it answers from that file. This is called attaching.

  It's for getting an overview of a long document or an answer you can look up. If you ask without a file, Claude answers from what it already knows. It doesn't know your contract.

  Here's how: Press the + button in the message box, and choose "Upload or add files". Choose the file, type your question, and send.

  Claude reads different files differently:

  - **Well:** documents and PDFs with ordinary text, such as a contract, meeting notes, or a guide.
  - **Less well:** scanned pages, handwriting, blurry images, and very long files. Here it can miss something or misread.
  - **Spreadsheets:** it can do calculations on them. You'll learn that in "Analyze a spreadsheet".

  Always ask where in the file the answer is: a section, a clause, or a page. Then you can look it up in half a minute.

  An example. Weak: "What does a return cost?" Good: "What does a return cost according to the contract? Tell me which clause it's in."

  If the file contains names or other personal data, stop before you attach it. What you're allowed to share is covered in the Understand AI lessons about data and rules.
- Video, titel: Give Claude a file
- Video, længde: 0:37
- Video, manuskript (videoen viser de samme trin som klik selv):
  1. Skærm: the start page. Speak: "If you ask Claude about your contract, it doesn't know it. Give it the file, and it answers from that."
  2. Skærm: the + button is clicked. Speak: "Press the plus in the message box,"
  3. Skærm: "Upload or add files" is clicked. Speak: "and choose Upload or add files."
  4. Skærm: the file picker with Nordlys' files. Standard contract 3PL is clicked. Speak: "Choose the file. Here it's Nordlys' standard contract. Never use a file with personal data."
  5. Skærm: Open is clicked. Speak: "Click Open."
  6. Skærm: the file is in the message box. "What does a return cost? Tell me where in the file it says so." is typed and sent. Speak: "Type your question, and ask where the answer is."
  7. Skærm: the answer with a reference to § 7, subsections 2 and 3. Speak: "Now it says where the answer is. Look it up. It takes half a minute."
  8. Skærm: end card. Speak: "If the answer is there, you can use it. If it isn't, ask again. Now you try it yourself."

## KLIK SELV
- Skærme: the start page with the message box, the + menu, the file picker with Nordlys' files (Standard contract 3PL, Customer list December, and two others), the message box with the file, Claude's answer with a reference.
- Sammenhæng: The click-through shows the way with Nordlys' contract. Afterward, the learner attaches one of their own files in their own Claude, and in the open task, the learner asks several questions about a file.
- Miwas indledning: First, you attach Nordlys' contract here. Afterward, you do it with one of your own files.
- Trin:
  1. instruktion: Find the button you attach files with. | mål: The + button | kvittering: This is where you attach files and turn on tools. | fejlklik: The model button: This is where you choose a model. You're looking for a plus in the message box. | hint: The + button is highlighted.
  2. instruktion: Choose to add a file. | mål: Upload or add files | kvittering: Now you can choose the file. | fejlklik: Research: That's for searching the web. You need to add a file. | hint: "Upload or add files" is highlighted.
  3. instruktion: Choose Nordlys' standard contract. Never use a file with names, customer details, or other personal data. | mål: Standard contract 3PL | kvittering: – | fejlklik: Customer list December: The customer list has names and customer details. Choose a file without personal data. | hint: The file is highlighted.
  4. instruktion: Click Open. | mål: Open | kvittering: The file is now in the message box. | fejlklik: – | hint: Open is highlighted.
  5. instruktion: Ask the file a question, and ask where the answer is. For example, type: "What does a return cost? Tell me where in the file it says so." Press Enter to send. | mål: The message box, then a question that asks for the location | kvittering: Claude answers and says where it is. Now you can look it up. | fejlklik: – | hint: The message box is highlighted.
- Miwas afrunding: The answer and where it is. That's how you can check it.
- Klikbar version: `mindforward-video/src/klik/claude-1-4.ts`. Video: `out/klik/claude-1-4.mp4`.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Find a document you use in {opgave_1} that doesn't contain names or other personal data. Attach it, and ask two questions. In one of them, ask Claude to tell you where in the document the answer is. Look up one of the answers, and write in the chat whether it was right.
- Opgave, egen opgave (fallback): Find a document from your work that doesn't contain names or other personal data, such as a guide or a policy. Attach it, and ask two questions. In one of them, ask Claude to tell you where in the document the answer is. Look up one of the answers, and write in the chat whether it was right.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Bølgegrøn Kaffe thinks they paid too much for returns in November. You don't have Nordlys' contract, so use some terms and conditions you're allowed to share, such as those from an online store you shop at. Attach them, and find the rule about returns with its clause or section. Also ask when a return is free. Look up one of the answers, and write whether it was right.
- Opgave, rollevariant salg: Attach your price list, and ask what a specific service costs and where in the price list it says so. Also ask what isn't included in the price. Look up one answer.
- Opgave, rollevariant marketing: Attach your tone of voice or brand guide, and ask how you write to customers and where in the guide it says so. Also ask what you never write. Look up one answer.
- Opgave, rollevariant økonomi: Attach your rules for expenses or purchasing, and ask how large an amount you can approve yourself and where in the rules it says so. Also ask about deadlines. Look up one answer.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): None. The learner attaches their own file in their own Claude.
- Kriterier:
  1. id: vedhaeftet | beskrivelse: Attaches a file in the chat.
  2. id: konkret | beskrivelse: Asks at least one specific question about the file, not just "summarize."
  3. id: sted | beskrivelse: Asks Claude to say where in the file the answer is.
  4. id: tjekket | beskrivelse: Writes in the chat that they looked up at least one answer in the file and whether it was right.
- Hint 1: What do you want to be able to look up afterward? Ask about that.
- Hint 2: Write in your question: "Tell me where in the document it says so." Then open the file, and find the spot.
- Hint 3 (eksempel på god løsning): File: a standard contract. First message: "What does a return cost according to the contract? Tell me which clause it's in." Second message: "When is a return free?" Third message: "I looked up § 7. 18 kr. per return is right, and subsection 3 says it's free when the mistake is ours."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: as hint 3
- Testeksempel, svag besvarelse: No file attached. One message: "What does a return usually cost at a logistics company?"

## Miwas afrunding
The answer and where it is. You'll need that habit for the rest of the course. Next time, you'll tell Claude how to answer you, so you don't have to say it every time.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The button name "Upload or add files" and the shortcut ⌘U, file types and size limits (not mentioned), and what Claude reads poorly.
- Kilde til fakta: UI check December 14, 2026, line 1.2.2 (the + menu). Clause 7 of the contract in `content/sandbox-world/files/standardkontrakt-3pl.md`.

---

# Lektion 1.5: Tell Claude how to answer

- id: claude-1-5
- Modul: 1 · Understand Claude
- Niveau: 1
- Læringsmål (én sætning): You have written your own instructions that apply in all new chats.
- Måltype: Operation + writing
- Hjælp: Vist
- Kæde: Make it yours
- Rytme: Video → Click-through → Text box → Quiz
- Abonnement: All. TJEK
- Status: The field is called Instructions and is under Settings › Your Claude (seen in the recording from December 12 on a Max account, with the text "e.g. keep explanations short and precise"). No Save button has been seen. TJEK: whether the field saves automatically and whether it exists on Free. TJEK: English UI labels not verified: the placeholder text in Instructions, Settings › Account, Capabilities.
- Anslået tid: 10 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: {fornavn}, how often do you explain to Claude that you work as {rolle} and that you write to {modtagere}? Here you write it once, so Claude knows it in all new chats.
- Fallback: How often do you explain to Claude who you are and how you want the answer? Here you write it once, so Claude knows it in all new chats.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): You can write a short text that Claude reads before it answers in every new chat. It's called your instructions.

  It saves you from explaining the same thing every time: who you are, what you do, and how you want the answers. The field is called Instructions and is under Settings › Your Claude.

  Tell it two things:

  - **Who you are.** Your role and who you usually write to.
  - **How Claude should answer.** Language, length, tone, and format.

  What doesn't belong here:

  - **Things that only apply to one task.** Rules for one customer belong in a project. That comes in "Collect your work in a project".
  - **Names and customer details.** Your instructions go with you into every chat.
  - **Long sets of rules.** Five to ten lines are enough. The longer it gets, the more the important parts get lost.

  Here's what Kim Lund's instructions look like:

  > I work in customer service at a logistics company. I mostly write to business customers and to colleagues in the warehouse.
  > Answer in English.
  > Write briefly and to the point, and address me directly.
  > Use bullet points when there are more than three things.
  > Ask if you're missing something important before you write a long answer.
  > Don't use exclamation marks.

  Try them out in a new chat. Does the answer sound the way you asked? If not, change one line at a time.
- Video, titel: Write it once
- Video, længde: 1:05
- Video, manuskript (videoen viser de samme trin som klik selv):
  1. Skærm: a chat where Kim once again types "I work in customer service at a logistics company, answer briefly and in English". Speak: "Kim writes the same thing at the start of every chat: who Kim is and what the answer should be like. Kim doesn't need to."
  2. Skærm: the same chat. Speak: "You can write it once in your instructions. Claude reads them before it answers in every new chat."
  3. Skærm: Kim Lund in the lower left corner is clicked. Speak: "Open the menu under your name,"
  4. Skærm: Settings is clicked. Speak: "and choose Settings."
  5. Skærm: the Your Claude tab is clicked. Speak: "Go to Your Claude."
  6. Skærm: the Instructions field is highlighted. Speak: "At the top is the Instructions field. Write two things: who you are and how Claude should answer."
  7. Skærm: the field is clicked, and Kim's instructions are typed. Speak: "Kim writes Kim's role and who Kim writes to. Then language, length, tone, and format."
  8. Skærm: the field with Kim's instructions. Speak: "Five to ten lines are enough. Don't write any names or customer details. Your instructions go with you into every chat."
  9. Skærm: the same. Speak: "Rules that only apply to one customer belong in a project. That comes later in the course."
  10. Skærm: the X is clicked. Speak: "Close the settings."
  11. Skærm: New chat is clicked. Speak: "Try them out in a new chat."
  12. Skærm: Kim types "Write a reply to a customer who's asking about the Christmas deadline." Speak: "Kim asks about the Christmas deadline."
  13. Skærm: the answer is short, in English, and in bullet points. Speak: "The answer is short, in English, and in bullet points, without Kim asking for it."
  14. Skærm: end card. Speak: "If the answer doesn't sound the way you asked, change one line at a time. Now you try it yourself."

## KLIK SELV
- Skærme: a chat, the menu under Kim Lund, Settings › Account, Settings › Your Claude with the Instructions field, the start page.
- Sammenhæng: Steps 1–4 find the field. The learner writes their instructions in the open task and afterward in their own Claude. Steps 5 and 6 show that they apply to new chats.
- Miwas indledning: First, you find the place. Then you write your instructions.
- Trin:
  1. instruktion: Open the menu under your name. | mål: Kim Lund | kvittering: This is where the settings are. | fejlklik: The + button: It belongs to the message box. Your name is in the lower left corner. | hint: Kim Lund is highlighted.
  2. instruktion: Open the settings. | mål: Settings | kvittering: This is where you control how Claude works for you. | fejlklik: – | hint: Settings is highlighted.
  3. instruktion: Find the place that's about you and Claude. | mål: Your Claude | kvittering: This is where the Instructions field is. | fejlklik: Privacy: That's about training. You're looking for the Your Claude tab. | hint: Your Claude is highlighted.
  4. instruktion: Click in the field where you tell Claude who you are and how it should answer. | mål: Instructions | kvittering: This is where you write your instructions. Kim's are here. You'll write your own in the task afterward. | fejlklik: – | hint: The field is highlighted.
  5. instruktion: Close the settings. | mål: The X in the upper right corner | kvittering: Claude reads your instructions before it answers in every new chat. | fejlklik: – | hint: The X is highlighted.
  6. instruktion: Your instructions apply to new chats. Start a new chat. | mål: New chat | kvittering: Ask an ordinary question, and see if the answer sounds the way you asked. | fejlklik: An old chat: Your instructions apply to new chats. Start a new one. | hint: New chat is highlighted.
- Miwas afrunding: Your instructions now apply in all new chats.
- Klikbar version: `mindforward-video/src/klik/claude-1-5.ts`. Video: `out/klik/claude-1-5.mp4`. The save step was taken out, because no Save button has been seen.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Write your own instructions. You work as {rolle} and mostly write to {modtagere}. Tell Claude who you are and how it should answer. No more than ten lines, and no names or customer details.
- Opgave, egen opgave (fallback): Write your own instructions. Tell Claude what you work with, who you usually write to, and how it should answer. No more than ten lines, and no names or customer details.
- Opgave, eksempel-case (Bølgegrøn Kaffe): You're Kim Lund in customer service at Nordlys Logistik. Right now, you're spending a lot of time on the complaint from Bølgegrøn Kaffe. Write Kim's instructions. Remember that they should apply to all chats, not just the complaint.
- Opgave, rollevariant salg: You work in sales and write quotes and follow-ups to new and existing customers. Write your instructions.
- Opgave, rollevariant marketing: You work in marketing and write newsletters, posts, and copy for the website. Write your instructions.
- Opgave, rollevariant økonomi: You work in finance and write to suppliers, colleagues, and management about invoices and budgets. Write your instructions.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): none
- Kriterier:
  1. id: hvem | beskrivelse: Says what the learner works with or who they write to.
  2. id: hvordan | beskrivelse: Says how Claude should answer: language, length, tone, or format.
  3. id: generelt | beskrivelse: Contains no names, customer details, or anything that only applies to one customer or task. | skal: ja
  4. id: kort | beskrivelse: Is no more than ten lines.
- Hint 1: Imagine explaining to a new colleague who you are and how you like things done. What do you say first?
- Hint 2: Write two parts: first who you are, then how Claude should answer. Take out everything that's about one specific customer.
- Hint 3 (eksempel på god løsning): "I work in customer service at a logistics company and mostly write to business customers and colleagues in the warehouse. Answer in English. Write briefly and to the point, and address me directly. Use bullet points when there are more than three things. Ask if you're missing something important. Don't use exclamation marks."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: as hint 3
- Testeksempel, svag besvarelse: "My name is Kim Lund. We have a complaint from Bølgegrøn Kaffe about delivery in week 49. Answer well."

## Miwas afrunding
Now Claude knows who you are and how you want the answers. Next time, you'll look at what Claude has written down about you on its own. It isn't always right.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The field's name and location (Settings › Your Claude › Instructions), whether it saves automatically, and whether Free has the field.
- Kilde til fakta: The specification, lesson 1.5 (the pricing page: "User preferences"). UI check December 14, 2026: Settings is under the name in the lower left corner, and Settings has the tabs Your Claude, Privacy, and Capabilities. The Instructions field was seen in the recording from December 12 (Max account).

---

# Lektion 1.6: Decide what Claude remembers

- id: claude-1-6
- Modul: 1 · Understand Claude
- Niveau: 1
- Læringsmål (én sætning): You can view, correct, and delete what Claude has remembered, and turn it off for a single chat.
- Måltype: Operation
- Hjælp: Støttet
- Kæde: Make it yours
- Rytme: Video → Click-through → Quiz
- Abonnement: All. Anthropic's help page (seen December 15, 2026) says memory is on for Free, Pro, Max, and Ultra. The page has only been seen on a Max account.
- Status: Seen on December 14, 2026, in the recording from December 12: Settings › Your Claude › Memory with "Search and reference chats", "Generate memory from chats", "Include sensitive topics in memory", and "Your memory" with the Manage button ("View, add to, edit, or delete what's in memory."). The + menu has the item Memory (on and off for a single chat). TJEK: what the page inside "Your memory" looks like and how you delete a single item. That's why the video and the click-through only show the way to Manage. TJEK: what it looks like on a work account. TJEK: English UI labels not verified: the description text under "Your memory", Memory in the + menu, Settings › Account, Capabilities.
- Anslået tid: 6 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Remember when you wrote your instructions in "Tell Claude how to answer"? You wrote those yourself. {fornavn}, now you'll see what Claude has written down about you on its own, and correct what's wrong.
- Fallback: Remember when you wrote your instructions in "Tell Claude how to answer"? You wrote those yourself. Now you'll see what Claude has written down about you on its own, and correct what's wrong.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Claude takes its own notes about you and your work while you chat. This is called Claude's memory.

  It lets Claude build on what it knows next time without you explaining everything again. The difference from your instructions: You write your instructions yourself. Claude writes its memory itself.

  It can go wrong. If you mention a colleague in sales a few times, Claude may think you work in sales yourself. Then the answers are written for the wrong person.

  Four things you can do:

  - **See what it remembers.** Go to Settings › Your Claude › Memory, and open "Your memory".
  - **Correct or delete.** If something is wrong or out of date, remove it.
  - **Turn it off for one chat.** Press the + button, and turn off Memory before you send your first message. Then you get an answer that isn't colored by what Claude knows about you.
  - **Turn it off completely.** Under Memory, you can turn off "Generate memory from chats".

  Each project has its own memory, separate from everything else. What Claude learns in a customer project stays in the project.

  On a work account, an administrator may have turned the feature off. Then you won't see it.

  Look through the list once in a while. It takes two minutes.
- Video, titel: What Claude remembers
- Video, længde: 1:04
- Video, manuskript (videoen viser de samme trin som klik selv):
  1. Skærm: a chat. Speak: "Claude takes its own notes about you while you chat. This is called Claude's memory."
  2. Skærm: the same. Speak: "You write your instructions yourself. Claude writes its memory itself, and it isn't always right."
  3. Skærm: Kim Lund in the lower left corner is clicked. Speak: "Open the menu under your name,"
  4. Skærm: Settings is clicked. Speak: "and choose Settings."
  5. Skærm: the Your Claude tab is clicked. Speak: "Go to Your Claude."
  6. Skærm: "Generate memory from chats" is highlighted. Speak: "Under Memory, you control all of it. If you don't want Claude to remember anything at all, turn off Generate memory from chats."
  7. Skærm: Manage next to "Your memory" is clicked. Speak: "Next to Your memory, press Manage. There you can read, correct, and delete what Claude has written down."
  8. Skærm: "Your memory" is highlighted. Speak: "If something is wrong, like that you work in sales, delete it. Otherwise, Claude answers the wrong person."
  9. Skærm: the X is clicked. Speak: "Close the settings."
  10. Skærm: New chat is clicked. Speak: "If you want an answer that isn't colored by what Claude knows about you, start a new chat."
  11. Skærm: the + button is clicked. Speak: "Press the plus,"
  12. Skærm: Memory is clicked and turned off. Speak: "and turn off Memory before you send your first message."
  13. Skærm: the + menu with Memory turned off. Speak: "Now the chat doesn't use what Claude remembers, and it won't be remembered."
  14. Skærm: end card. Speak: "Each project has its own memory. On a work account, an administrator may have turned the feature off. Look through the list once in a while. Now you try it yourself."

## KLIK SELV
- Skærme: a chat, the menu under Kim Lund, Settings › Account, Settings › Your Claude with the Memory section, a new chat with the + menu and the Memory item. The page inside "Your memory" hasn't been seen and isn't shown. The learner opens their own afterward.
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Miwas indledning: See what your own Claude has noted about you, and delete what isn't right.
- Trin:
  1. instruktion: Open the settings. | mål: Kim Lund → Settings | kvittering: You're in the settings. | fejlklik: The + button: It belongs to the message box. | hint: After 2 wrong clicks, no highlight: The settings are under your name in the lower left corner.
  2. instruktion: Find the place where Claude's memory is. | mål: Your Claude | kvittering: This is where the Memory section is. | fejlklik: Privacy: That's about training. Capabilities: That's about tools. | hint: After 2 wrong clicks, no highlight: It's on the tab that's about Claude and you.
  3. instruktion: Find the button that opens what Claude has noted about you. | mål: Your memory → Manage | kvittering: This is where you open Claude's memory. There you can read, correct, and delete. You'll do that in your own Claude afterward. | fejlklik: The "Generate memory from chats" switch: It turns everything off. First, you need to see what it says. | hint: After 2 wrong clicks, no highlight: It's next to Your memory.
  4. instruktion: Close the settings. | mål: The X in the upper right corner | kvittering: – | fejlklik: – | hint: After 2 wrong clicks, no highlight: The X is in the upper right corner.
  5. instruktion: You want an answer that isn't colored by what Claude knows about you. Start a new chat. | mål: New chat | kvittering: A new chat. You haven't sent anything yet. | fejlklik: An old chat: Memory is turned off before you send your first message in a new chat. | hint: After 2 wrong clicks, no highlight: Start a new chat at the top of the sidebar.
  6. instruktion: Turn off memory for this chat. | mål: The + button → Memory (off) | kvittering: Turned off. This chat doesn't use what Claude remembers and won't be remembered. | fejlklik: The model button: This is where you choose a model. The option is in the + menu. | hint: After 2 wrong clicks, no highlight: It's in the same place as the files.
- Miwas afrunding: Now you know where to see what Claude remembers and how to get an answer without it. Open your own "Your memory", and delete what isn't right.
- Klikbar version: `mindforward-video/src/klik/claude-1-6.ts`. Video: `out/klik/claude-1-6.mp4`. The steps inside "Your memory" were taken out, because the page hasn't been seen.

## Miwas afrunding
Now you decide what Claude remembers about you. Next time, you'll look at what happens to your chats once they leave the screen.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The names "Your Claude", "Your memory", "Generate memory from chats", the Memory item in the + menu, how you delete a single item, whether Free has the feature, and what an administrator can turn off.
- Kilde til fakta: UI check December 14, 2026, line 2.1.3 (the recording from December 12). The specification, lesson 1.6 (Anthropic's help pages: turn off in the + menu before the first message, memory per project, an administrator can turn it off).

---

# Lektion 1.7: Keep your data out of training

- id: claude-1-7
- Modul: 1 · Understand Claude
- Niveau: 1
- Læringsmål (én sætning): You can turn off training, start an incognito chat, and you know the difference between a personal account and a work account.
- Måltype: Operation
- Hjælp: Selv
- Kæde: Make it yours
- Rytme: Video → Click-through → Quiz
- Abonnement: All
- Status: Seen on December 14, 2026, in the recording: Settings › Privacy › the switch "Help improve our AI models" (it was on for a personal Max account). TJEK: whether the switch is on by default on all personal accounts. TJEK: what the page looks like on Team and Enterprise. TJEK: where the ghost icon is. A lawyer must read the lesson before it's published. TJEK: English UI labels not verified: Preferences (heading on the Privacy page).
- Anslået tid: 6 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Remember turning off memory for a single chat in "Decide what Claude remembers"? {fornavn}, now we'll go one step further: What happens to what you write once it leaves the screen? This time, you'll do the clicks without help.
- Fallback: Remember turning off memory for a single chat in "Decide what Claude remembers"? Now we'll go one step further: What happens to what you write once it leaves the screen? This time, you'll do the clicks without help.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A setting decides whether your chats can be used to make Claude's models better. This is called training.

  It's there to keep your work to yourself. If it's on, what you write can be used when Anthropic trains new models.

  Two things control it:

  - **The training setting.** On a personal account, you decide yourself. Go to Settings › Privacy, and turn off "Help improve our AI models". Check it, even if you've never touched it. On a work account (Team and Enterprise), the company decides.
  - **Incognito chat.** Start it with the ghost icon. An incognito chat isn't saved in your list of chats, isn't remembered, and isn't used for training. Anthropic keeps it for 30 days by default. You can't start one inside a project. On Team and Enterprise, incognito chats are included when the company exports its data.

  How to choose:

  - **Work you want to find again:** a regular chat with training turned off, or your work account.
  - **Something that shouldn't be in your history:** an incognito chat.
  - **Confidential material:** only on your work account, and only if your rules allow it.

  Neither of these gives you permission to share something you're not allowed to share. They control what Anthropic does with the text. Your rules decide what you're allowed to send. That's covered in the Understand AI lessons about data and rules.
- Video, titel: Keep your data out of training
- Video, længde: 0:55
- Video, manuskript (videoen viser de samme trin som klik selv):
  1. Skærm: the start page. Speak: "One setting decides whether your chats can be used to make Claude's models better. This is called training."
  2. Skærm: the same. Speak: "If it's on, what you write can be used when Anthropic trains new models."
  3. Skærm: Kim Lund in the lower left corner is clicked. Speak: "Open the menu under your name,"
  4. Skærm: Settings is clicked. Speak: "and choose Settings."
  5. Skærm: the Privacy tab is clicked. Speak: "Go to Privacy."
  6. Skærm: "Help improve our AI models" is highlighted. Speak: "Under Preferences, you'll see Help improve our AI models. On a personal account, you decide yourself."
  7. Skærm: the switch is clicked and turned off. Speak: "Turn it off. Check it, even if you've never touched it."
  8. Skærm: the switch is off. Speak: "On a work account, meaning Team and Enterprise, the company decides this setting."
  9. Skærm: the X is clicked. Speak: "Close the settings."
  10. Skærm: the ghost in the upper right corner is clicked. Speak: "If a chat shouldn't be saved at all, press the ghost in the upper right corner."
  11. Skærm: an empty incognito chat. Speak: "An incognito chat isn't saved in the list, isn't remembered, and isn't used for training. Anthropic keeps it for 30 days."
  12. Skærm: end card. Speak: "Neither of these gives you permission to share something you're not allowed to. Your rules decide what you're allowed to send. Now you try it yourself."

## KLIK SELV
- Skærme: the learner's own Claude: the menu under the name, Settings › Privacy with the switch "Help improve our AI models" (on), the start page with the ghost icon, an empty incognito chat.
- Hjælp: Selv. Ingen hints og ingen markering. Kvittering og feedback på fejlklik vises stadig.
- Variant: On a personal account, the switch can be turned off. On a work account, the switch may be missing or locked, and then the learner skips step 4. TJEK.
- Miwas indledning: Make sure your chats aren't used for training, and start a chat that won't be saved. If you're on a work account, the company decides the setting, and then you skip step 4.
- Trin:
  1. instruktion: Open the menu under your name. | mål: Kim Lund | kvittering: – | fejlklik: The + button: It belongs to the message box. | hint: ingen hints
  2. instruktion: Open the settings. | mål: Settings | kvittering: You're in the settings. | fejlklik: – | hint: ingen hints
  3. instruktion: Find the place that's about what happens to your chats. | mål: Privacy | kvittering: This is where you control training. | fejlklik: Your Claude: This is where Claude's memory is. Training is somewhere else. | hint: ingen hints
  4. instruktion: Make sure your chats aren't used to improve the models. If the switch is already off, leave it. | mål: The switch "Help improve our AI models" (off) | kvittering: Turned off. Your new chats won't be used for training. | fejlklik: Another switch: It controls something else. Read the text next to the switches. | hint: ingen hints
  5. instruktion: Close the settings. | mål: The X in the upper right corner | kvittering: You're on the start page. | fejlklik: – | hint: ingen hints
  6. instruktion: Start a chat that won't be saved in your history. | mål: The ghost icon (incognito) | kvittering: An incognito chat. It isn't saved in the list, isn't remembered, and isn't used for training. | fejlklik: The + button → Memory: Then the chat won't be remembered, but it's still saved in the list. | hint: ingen hints
- Miwas afrunding: Training is turned off, and you know how to start a chat that won't be saved.
- Klikbar version: `mindforward-video/src/klik/claude-1-7.ts`. Video: `out/klik/claude-1-7.mp4`.

## Miwas afrunding
Now you've set Claude up for you: your instructions, Claude's memory, and your data. In the next module, you'll use the tools that make Claude more than a chat. First, you'll see how to choose between a quick answer and a thorough one.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The switch's name and location, the default on personal accounts, the ghost icon, how long incognito chats are kept (30 days), that they can't be started in a project, and how it works on Team and Enterprise.
- Kilde til fakta: UI check December 14, 2026, line 1.1.1 (the recording from December 12). The specification, lesson 1.7 (the pricing page and the help pages about incognito chats). The old 1.4 in `kilde/claude-forloeb/`.
