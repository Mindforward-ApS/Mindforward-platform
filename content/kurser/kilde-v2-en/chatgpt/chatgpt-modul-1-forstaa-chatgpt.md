# ChatGPT · Modul 1: Understand ChatGPT

*Find your way around, and set ChatGPT up for you.*

Written to `lektionsskabelon.md` (with the KLIK SELV section), `specifikationer/chatgpt.md` and `pensumkort-data.json`. Builds on the old lessons 1.1, 1.2, 1.4, 3.1, 4.1 and 4.2 and on the step lists in `chatgpt-forloeb/klik-selv.md`. Draft, December 15, 2026.

| Lesson | Goal type | Format | Help | Chain | Time |
| --- | --- | --- | --- | --- | --- |
| 1.1 Find your way around ChatGPT | Operation | Video → Try it yourself → Quiz | Shown | none | 8 min |
| 1.2 Check which plan you have | Operation | Video → Try it yourself → Quiz | Shown | none | 6 min |
| 1.3 Get to know the models | Operation | Video → Try it yourself → Quiz | Shown | Models | 6 min |
| 1.4 Attach a file | Operation + writing | Video → Try it yourself → Text box → Quiz | Shown | Files and images | 10 min |
| 1.5 Use an image as input | Phrasing | Text → Text box → Quiz | Supported | Files and images | 8 min |
| 1.6 Tell ChatGPT how to answer | Operation + writing | Video → Try it yourself → Text box → Quiz | Shown | Make it yours | 10 min |
| 1.7 Decide what ChatGPT remembers | Operation | Text → Try it yourself → Quiz | Supported | Make it yours | 6 min |
| 1.8 Keep your data out of training | Operation | Text → Try it yourself → Quiz | On your own | Make it yours | 6 min |

Module's job: The learner can find their way around, knows which plan and which models they have, and has set ChatGPT up for themselves.

The quiz for each lesson is in `kilde-v2/quiz/chatgpt-modul-1.json`.

**Button names:** The English names follow OpenAI's help center and the Danish UI seen in ChatGPT on the web on December 12, 2026, on an account with Go (`mindforward-video/screenshots/chatgpt/NOTES.md`), and in the built videos for the old 1.1, 1.4 and 5.1. Anything that has not been seen is marked TJEK.

## Afvigelser og spørgsmål

1. **The format follows the curriculum map, not the specification.** The curriculum map gives 1.1, 1.3, 1.4 and 1.6 a video where the specification says Read. That is why the old free tasks in 1.1 (three ways to get help) and 1.8 (fix the prompt) and the light exercise in 4.2 (pick the best) have been taken out: the curriculum map gives those lessons a Try it yourself step and a quiz, not a text box. The content lives on in the text and the quiz.
2. **The Try it yourself step in 1.3 has three steps,** as the specification says. The format rules say 4–12. Let us know if it should have a fourth. The Try it yourself step in 1.2 now has nine steps and the question afterwards (December 15, 2026): the learner opens the page with the plans and sees how to switch, without buying anything.
3. **Try it yourself takes place in the learner's own ChatGPT.** The steps therefore point to the learner's own chats and files, not to Nordlys' or Fjordlys Møbler's.
4. **The switch between Chat and Work** has been taken out of 1.1. OpenAI removed the Chat and Work tabs on December 14, 2026 (ChatGPT release notes), and on Free and Go it was never there.
5. **The model menu does not exist on Free and Go.** The Try it yourself step in 1.3 therefore first asks whether the learner has a model menu or only the Think button.
6. **Extra videos and Try it yourself steps (December 15, 2026).** 1.5, 1.7 and 1.8 now have a short video and a Try it yourself step in the same step, even though the curriculum map gives them Text. The format in the table has not been changed. The Try it yourself step in 1.7 makes corrections with the "Spørg eller opdater" field (Danish UI; English label not verified), because the overview has no Delete button per item, and the step with the sources under an answer has been taken out (not seen).

---

# Lektion 1.1: Find your way around ChatGPT

- id: chatgpt-1-1
- Modul: 1 · Understand ChatGPT
- Niveau: 1
- Måltype: Operation
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): You can find the message box, the sidebar, old chats, Plugins and Settings.
- Rytme: standard
- Plankrav hos OpenAI: Plan: All.
- Status hos OpenAI: Sidebar and account menu seen on the web on December 12, 2026 (New chat, search, Library, Plugins, More, Pinned, Recents, Projects, the account menu with Settings). On Go, the Skills tab under Plugins says that Skills are not available for this account. The Chat and Work tabs were removed on December 14, 2026 (ChatGPT release notes). TJEK: whether the sidebar looks the same on all plans, and the English labels Pinned, Recents and the Skills message (English labels not verified).
- Anslået tid: 8 min (about 2 min for the three questions)
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Hi, {fornavn}. I'm with you all the way. First, three short questions, so the exercises are about your work as {rolle}. Then I'll show you around ChatGPT. There, you follow Kim Lund at Nordlys Logistik, who is dealing with a complaint about a late delivery.
- Fallback: Hi. I'm with you all the way. First, three short questions, so the exercises are about your own work. Then I'll show you around ChatGPT. There, you follow Kim Lund at Nordlys Logistik, who is dealing with a complaint about a late delivery.

## Kontekstindsamling (kun denne lektion)
Miwa asks the questions one at a time in the chat. Role, level, goal and time come from the onboarding and are not asked again.

1. "Which three tasks take up most of your time at work?" → `{opgave_1}`, `{opgave_2}`, `{opgave_3}`
2. "Who do you usually write to? It could be customers, colleagues, suppliers or others." → `{modtagere}`
3. "Do you have an example of something you wrote recently? Remove names and numbers first. You can also skip this." → saved as a writing sample (no placeholder in the template yet)

- Miwas kvittering, med kontekst: Thanks. Then we'll start from {opgave_1} when you practice.
- Miwas kvittering, fallback: Thanks. You can always tell me more later.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): ChatGPT is an AI assistant you write and talk to. It can also do whole tasks for you in several steps.

  You can use it for anything from a quick question to a finished document. A short answer takes nothing more than the message box.

  There are four places you need to know:

  - **The message box.** This is where you write. With the plus button, you attach files and images and find tools like research.
  - **The chat.** ChatGPT can see everything you have written in the same chat. If the answer needs adjusting, keep writing, for example "Show me an example of number two." If you change topics, start a new chat. One chat per topic.
  - **The sidebar.** Here you find New chat, search, Library with your files and images, Plugins with the apps and skills you can connect to ChatGPT, and More with your scheduled tasks, among other things. Below them are your chats: Pinned, Recents and Projects.
  - **The account menu.** Click your name at the bottom. Here you see your plan and find Settings.

  Two habits make it easy to find things again. Give a chat a name that says what it is about, for example "Complaint about late delivery". And pin the ones you use often, so they stay at the top.

  If you log in with the same account on your phone and your computer, your chats follow you.

  The buttons move a little when OpenAI updates the app. The names change less often, so look for the name, not the place.
- Video, titel: Find your way around ChatGPT
- Video, længde: 1:07
- Video, manuskript (videoen viser præcis trinene i KLIK SELV, i samme rækkefølge; fil: `mindforward-video/out/klik/chatgpt-1-1.mp4`):
  1. Skærm: Kim's chat about a late delivery. Speak: "ChatGPT is an AI assistant you write and talk to. There are four places you need to know. We'll take them one at a time."
  2. Skærm: The chat, then New chat. Speak: "The first is the chat. ChatGPT can see everything you have written in the same chat. If you change topics, start a new chat."
  3. Skærm: The plus button is clicked, and the menu opens. Speak: "The second is the message box. With the plus button, you attach files and images."
  4. Skærm: The search icon is clicked. Speak: "The third is the sidebar. With the magnifying glass, you find your old chats."
  5. Skærm: Kim types "delivery" in the search and opens the chat. Speak: "Click in the box, and type a word from the chat." "Here it is. Click to open it."
  6. Skærm: The three dots next to the chat, then Pin. Speak: "If you use a chat often, pin it. Click the three dots next to the chat." "Choose Pin. Now it stays at the top under Pinned."
  7. Skærm: Plugins, then the Skills tab. Speak: "Under Plugins, you connect other apps." "Your skills have their own tab."
  8. Skærm: Kim Lund at the bottom, then Settings. Speak: "The fourth is the account menu. Click your name at the bottom. Your plan is shown here too." "This is where you find Settings."
  9. Skærm: Settings. Speak: "The buttons move a little when OpenAI updates the app. Look for the name, not the place. That's it for Find your way around ChatGPT. Now you try."


## KLIK SELV
- Skærme: an open chat with the sidebar (New chat, search, Library, Plugins, More), the home page with the message box and plus button, the search dialog, the chat menu (Pin, Rename), the Plugins page with the Plugins and Skills tabs, the account menu, Settings. The Try it yourself file: `mindforward-video/src/klik/chatgpt-1-1.ts`.
- Hjælp: Vist. Highlighting and hints from the start.
- Miwas indledning: Now you try. I'll give you one thing at a time. Along the way, you'll find Kim's chat about the late delivery.
- Trin:
  1. instruktion: Start a new chat. | mål: New chat | kvittering: There you go. A new chat for a new topic. | fejlklik: An old chat: That's an old chat. Find the button that starts a new one. | hint: New chat lights up
  2. instruktion: Find the button you use to attach a file. | mål: The plus button in the message box | kvittering: Yes. This is where you attach files and images. | fejlklik: The microphone: That's dictation. You're looking for a plus. | hint: The plus button lights up
  3. instruktion: You need to find one of your own chats again. Open the search. | mål: The search icon at the top of the sidebar | kvittering: Good. The search looks through your chats. | fejlklik: Library: The library shows images and files. The search is the magnifying glass. | hint: The search icon lights up
  4. instruktion: Click in the search box, and type delivery. | mål: The search box, and the user types "delivery" | kvittering: ingen | fejlklik: ingen | hint: The search box lights up
  5. instruktion: Open the chat about the late delivery. | mål: The chat in the search results | kvittering: There it is. | fejlklik: ingen | hint: The chat lights up
  6. instruktion: Pin the chat so it stays at the top. Click the three dots next to the chat in the sidebar. | mål: The three dots next to the chat | kvittering: ingen | fejlklik: ingen | hint: The three dots light up
  7. instruktion: Choose Pin. | mål: Pin | kvittering: Now it's under Pinned. | fejlklik: Rename: Rename gives it a new name. You need to pin it. | hint: Pin lights up
  8. instruktion: Find the place where your skills are. Start in the sidebar. | mål: Plugins | kvittering: ingen | fejlklik: Library: That's your files and images. Skills are under Plugins. | hint: Plugins lights up
  9. instruktion: Open the Skills tab. | mål: The Skills tab | kvittering: Yes. Skills are under Plugins, on their own tab. On Free and Go, it says they are not available. | fejlklik: ingen | hint: The Skills tab lights up
  10. instruktion: Open Settings. It's under your name at the bottom. | mål: Kim Lund | kvittering: ingen | fejlklik: More: More has extra tools. Settings is under your name at the bottom. | hint: Kim Lund lights up
  11. instruktion: Click Settings. | mål: Settings | kvittering: Good. Here you control how ChatGPT answers and what your data may be used for, among other things. | fejlklik: Upgrade plan: That's about your plan. You need Settings. | hint: Settings lights up
- Miwas afrunding: You found it all. The chat about the late delivery is now at the top when the customer writes again.

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-1.json` under `chatgpt-1-1`: when to start a new chat, where old chats and files are, and where to find plugins and skills.

## Miwas afrunding
Now you know where things are, and that you can keep asking in the same chat. Before you move on, take a quick look at which account you're using. Next time, you'll check which plan you have.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The sidebar items and their order, what More contains, what the plus menu contains, and whether Skills comes to Free and Go. New video and Try it yourself made on December 15, 2026 (`out/klik/chatgpt-1-1.mp4`, `src/klik/chatgpt-1-1.ts`).
- Kilde til fakta: ChatGPT on the web, seen December 12, 2026 (`mindforward-video/screenshots/chatgpt/NOTES.md`); the specification for the ChatGPT course, December 14, 2026 (Work, Plugins with the Skills tab); old lesson 1.1 and the step list in `chatgpt-forloeb/klik-selv.md`.

---

# Lektion 1.2: Check which plan you have

- id: chatgpt-1-2
- Modul: 1 · Understand ChatGPT
- Niveau: 1
- Måltype: Operation
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): You know which plan you have, and whether you are on a personal account or a work account.
- Rytme: standard
- Plankrav hos OpenAI: Plan: All.
- Status hos OpenAI: The plans and the ads on Free and Go seen on OpenAI's pricing page on December 14, 2026. The plan is shown under your name at the bottom of the sidebar (seen on the web on December 12, 2026). The Upgrade your plan page was seen on December 15, 2026, on an account with Go; how it looks on Free has not been seen. TJEK: exactly what happens when you hit the limit on each plan, and the English labels on the plan page (Personal, Your current plan, See all plans, Annual, Monthly, and the lines about Codex and model training; English labels not verified). Prices are left out of the lesson on purpose.
- Anslået tid: 6 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Two tabs with ChatGPT can look almost the same, {fornavn}. In one, you're logged in privately. In the other, you're at work. Now you'll find out which plan you're on. It decides what you can follow along with in the rest of the course.
- Fallback: Two tabs with ChatGPT can look almost the same. In one, you're logged in privately. In the other, you're at work. Now you'll find out which plan you're on. It decides what you can follow along with in the rest of the course.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Your plan decides how much you can use ChatGPT and which features you have. You need to know yours, so you know what to expect in the rest of the course.

  ChatGPT has six plans:

  | Plan | Who it's for |
  | --- | --- |
  | Free | Anyone who wants to get started. May show ads. |
  | Go | Individuals who want a little more than Free. May show ads. |
  | Plus | Individuals who use ChatGPT every day. This is where your own GPTs, scheduled tasks and Work on the web and phone start, among other things. |
  | Pro | Individuals who use ChatGPT a lot and need the biggest models. |
  | Business | Companies. Work account. |
  | Enterprise | Larger companies. Work account. |

  The difference between a personal account and a work account:

  - **Personal account.** Free, Go, Plus and Pro. You have the agreement with OpenAI yourself and choose the settings yourself.
  - **Work account.** Business and Enterprise. The company has the agreement. You work in a shared workspace, and an admin decides which features are turned on.

  If you have a shared solution at work, use it for work tasks. If you use a personal account for work, read "Keep your data out of training" first.

  All plans have a limit on how much you can use. If you hit it, you get a message in the chat. Then you can wait until the limit resets, or continue with a simpler answer.

  If a lesson needs a plan you don't have, the lesson says so in the first line. Then you watch the video and read through the steps, so you know what the feature can do.
- Video, titel: Check which plan you have
- Video, længde: 1:15
- Video, manuskript (the video shows exactly the same screens as KLIK SELV, steps 1–9; file: `mindforward-video/out/klik/chatgpt-1-2.mp4`. Kim is on Go, because the page with the plans was seen on an account with Go):
  1. Skærm: The home page. Speak: "Your plan decides how much you can use ChatGPT and which features you have."
  2. Skærm: Kim Lund at the bottom of the sidebar lights up, and Kim clicks. Speak: "Your plan is shown under your name at the bottom of the sidebar. Click your name."
  3. Skærm: The account menu. Kim chooses Upgrade plan. Speak: "It's shown again at the top. Kim has Go. Choose Upgrade plan to see the others."
  4. Skærm: Upgrade your plan, the Personal tab with Go and Plus. Speak: "Here the plans are side by side, with the price and what they give you."
  5. Skærm: Kim clicks Your current plan. Speak: "Yours is marked Your current plan. Go gives higher limits than Free, but may show ads."
  6. Skærm: Kim clicks the line about Codex for automating coding under Plus. Speak: "Plus gives you Codex for coding, agents and bigger projects, among other things."
  7. Skærm: Upgrade to Plus lights up. Speak: "Don't press the Upgrade buttons. They buy the plan."
  8. Skærm: Kim clicks See all plans. Speak: "Below the cards, See all plans also shows Pro."
  9. Skærm: Go, Plus and Pro. Kim clicks the Business tab. Speak: "Pro has the strongest models and more usage than Plus. Free, Go, Plus and Pro are personal plans."
  10. Skærm: The Business tab. Kim clicks the line about model training. Speak: "Business and Enterprise are work accounts. Here the company has the agreement, and an admin decides what is turned on."
  11. Skærm: Kim switches from Annual to Monthly. Speak: "Here your data is not used for training by default. The prices are for annual billing. Switch to Monthly."
  12. Skærm: Kim closes the page with the X. Speak: "Month to month, each license costs a little more. Close the page with the X."
  13. Skærm: End card. Speak: "That's it for Check which plan you have. Now you try."

## KLIK SELV
- Skærme: ChatGPT with the name at the bottom of the sidebar, the account menu and the Upgrade your plan page with the Personal and Business tabs, as it looked on December 15, 2026, on an account with Go (`mindforward-video/screenshots/chatgpt/NOTES.md`). The Try it yourself file: `mindforward-video/src/klik/chatgpt-1-2.ts`. Step 10 is a question in the platform afterwards with six plans and "I can't see it". It is not part of the Try it yourself screen.
- Hjælp: Vist. Highlighting and hints from the start.
- Miwas indledning: Now you'll see what you have and what the other plans give you. We're not buying anything.
- Trin:
  1. instruktion: Open the menu under your name at the bottom of the sidebar. | mål: Kim Lund | kvittering: Your plan is shown at the top of the menu. Kim has Go. | fejlklik: Plugins: Start at the bottom of the sidebar, by your name. | hint: Kim Lund lights up
  2. instruktion: See what the other plans give you. Choose Upgrade plan. | mål: Upgrade plan | kvittering: Here the plans are side by side, with the price and what's included. | fejlklik: Settings: Settings is about how ChatGPT works. The plans are under Upgrade plan. | hint: Upgrade plan lights up
  3. instruktion: Find your own plan. It's the card that says Your current plan. | mål: Your current plan | kvittering: Kim has Go. It gives higher limits than Free, but may show ads. | fejlklik: An Upgrade button: That button buys the plan. We're not buying anything here, we're just looking. | hint: Your current plan lights up
  4. instruktion: Find the plan that includes Codex for coding. Click the line. | mål: The line about Codex for automating coding under Plus | kvittering: Codex, agents and bigger projects start on Plus. | fejlklik: Upgrade to Plus: That button buys the plan. We're not buying anything here, we're just looking. | hint: Look in the card on the right, Plus.
  5. instruktion: Also look at the biggest personal plan. Click See all plans. | mål: See all plans | kvittering: Pro has the strongest models and more usage per week than Plus. | fejlklik: An Upgrade button: as in step 3 | hint: See all plans lights up
  6. instruktion: Switch to the tab for companies. | mål: The Business tab | kvittering: Business is a work account. The company pays per user. | fejlklik: An Upgrade button: as in step 3 | hint: The Business tab lights up
  7. instruktion: Find the line about what the company's data is used for. | mål: The line saying your business data is not used for model training by default | kvittering: On Business, your data is not used for training by default. On a personal account, you have to check it yourself. | fejlklik: Upgrade to Business: as in step 3 | hint: The line is second from the bottom in the Business card.
  8. instruktion: The prices are per month with annual billing. Switch to Monthly. | mål: Monthly | kvittering: If the company pays month to month, each license costs a little more. | fejlklik: Upgrade to Business: as in step 3 | hint: Monthly lights up
  9. instruktion: Close the page again with the X in the top right corner. | mål: The X | kvittering: You're back in ChatGPT, and you haven't bought anything. | fejlklik: An Upgrade button: as in step 3 | hint: The X lights up
  10. instruktion: Which plan do you have? | mål: Et af valgene: "Free", "Go", "Plus", "Pro", "Business", "Enterprise", "I can't see it" | kvittering: Saved. From now on, the lessons tell you whether you can follow along in your own account. | fejlklik: none (all answers are saved) | hint: ingen
- Miwas afrunding: Now you know what you have and what the others give you. If it says Business or Enterprise, you're on a work account.

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-1.json` under `chatgpt-1-2`: the difference between a personal account and a work account, what the plan decides, and what happens when you hit a limit.

## Miwas afrunding
You've checked which account you're using and which plan you have. Next time, you'll see which models it gives you.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The names of the plans, what is listed under Plus on the pricing page, ads on Free and Go, and what happens at the limit. The platform must save the answer in step 3 and use it in lessons with plan requirements.
- Kilde til fakta: OpenAI's pricing page (chatgpt.com/pricing), seen December 14, 2026, quoted in the specification; ChatGPT on the web, seen December 12, 2026 (plan under the name). The Upgrade your plan page (account menu › Upgrade plan) seen in ChatGPT on the web on December 15, 2026, on an account with Go: cards, text and prices in DKK are in `mindforward-video/screenshots/chatgpt/NOTES.md`. New video and Try it yourself made the same day (`out/klik/chatgpt-1-2.mp4`). The video script builds on the old 1.2 "Choose the right account". The section about training has moved to "Keep your data out of training". Two-step verification from the old 1.5 is not included, because it has not been checked.

---

# Lektion 1.3: Get to know the models

- id: chatgpt-1-3
- Modul: 1 · Understand ChatGPT
- Niveau: 1
- Måltype: Operation
- Hjælp: Vist
- Kæde: Models
- Læringsmål (én sætning): You can explain that ChatGPT has several models, and you know which ones you have.
- Rytme: standard
- Plankrav hos OpenAI: Plan: All, but the choice depends on the plan. Free and Go have no model menu.
- Status hos OpenAI: The models seen on OpenAI's help pages on December 14, 2026. On a Go account, there was no model picker, only the Think button (seen December 12, 2026). TJEK: where the model menu is on paid plans, and what the Pro level is called in the menu. This lesson goes out of date faster than any other in the course.
- Anslået tid: 6 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: A comma in an email, and two agreements with different terms, {fornavn}. ChatGPT can help you with both, but they don't need the same thing. Behind the app are several models, and your plan decides which ones you can choose.
- Fallback: A comma in an email, and two agreements with different terms. ChatGPT can help you with both, but they don't need the same thing. Behind the app are several models, and your plan decides which ones you can choose.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Behind ChatGPT are several models. Your plan decides which ones you have.

  The small models are fast and good at simple things, like fixing a typo or finding another word. The big ones are slower and better at hard things, like comparing the terms in two agreements. Learn the principle, not the names. The names change often.

  **Last checked: December 14, 2026**

  | Model | Who has it | What it's for |
  | --- | --- | --- |
  | GPT-5.6 Luna | Free and Go | Everyday tasks. You can ask it to think things through with the Think button. |
  | GPT-6 | Plus, Pro, Business and Enterprise | The default choice. You control how thoroughly it thinks with a slider. |
  | The Pro level | Pro, Business and Enterprise | The hardest tasks. Takes longer. |
  | Separate models in Work and Codex | Depends on the plan | Chosen when you work in Work or Codex, not in the chat. |

  Rule of thumb: Stay on the default. Switch up when the answer is too thin.

  The model menu looks different from account to account, because OpenAI rolls it out in stages. So a colleague may have different choices than you, even on the same plan.

  On Free and Go, there is no model menu. There you only choose whether ChatGPT should think things through. You learn that in "Choose a quick or a thorough answer".
- Video, titel: Get to know the models
- Video, længde: 0:46
- Video, manuskript (videoen viser præcis trinene i KLIK SELV på Free; fil: `mindforward-video/out/klik/chatgpt-1-3.mp4`. The model menu on paid plans is not shown, because it has not been seen):
  1. Skærm: The home page. Speak: "Behind ChatGPT are several models. The small ones are fast and good at simple things. The big ones are slower and better at hard things."
  2. Skærm: Think in the message box lights up. Speak: "On a paid plan, you choose the model in the message box. On Free and Go, there is no model menu. There you only choose whether ChatGPT should think things through."
  3. Skærm: Kim clicks Think. It turns blue. Speak: "Click Think, and it thinks things through before it answers. The answer is more thorough, but it takes longer."
  4. Skærm: Kim clicks Think again. Speak: "A spelling mistake doesn't need that. Click again to turn Think off."
  5. Skærm: Kim types "Fix the spelling mistake in this sentence: We delivers on Friday." and sends it. Speak: "Click in the message box, type the task, and send it."
  6. Skærm: The answer "We deliver on Friday." Speak: "The default is enough for simple things. Switch up when the answer is too thin. The names change often, so learn the principle, not the names. That's it for Get to know the models. Now you try."

## KLIK SELV
- Skærme: the learner's own ChatGPT. On a paid plan, a model menu with GPT-6 and the slider; on Free and Go, only the Think button. A question from the platform: "A model menu" or "Only the Think button".
- Hjælp: Vist. Highlighting and hints from the start.
- Miwas indledning: See what your own ChatGPT gives you. On a paid plan, there is a model menu. On Free and Go, there is only the Think button.
- Trin (the platform asks the question "A model menu or only the Think button" before the Try it yourself screen; the Try it yourself file `mindforward-video/src/klik/chatgpt-1-3.ts` shows Free):
  1. instruktion: Find the button by the message box that makes ChatGPT think things through, and click it. | mål: Think | kvittering: Yes. Think gives a more thorough answer, but it takes longer. | fejlklik: The plus button: It attaches files and finds tools. You're looking for Think. | hint: Think lights up
  2. instruktion: A spelling mistake doesn't need it to think things through. Click Think again to turn it off. | mål: Think | kvittering: Good. The default is enough for simple things. | fejlklik: ingen | hint: Think lights up
  3. instruktion: Click in the message box, and type: "Fix the spelling mistake in this sentence: We delivers on Friday." Press Enter. | mål: The message box, and the user types the sentence | kvittering: Right. A spelling mistake needs nothing more than the default. | fejlklik: ingen | hint: The message box lights up
- Miwas afrunding: For a single spelling mistake, the default was enough. Switch up when the answer is too thin.

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-1.json` under `chatgpt-1-3`: when to choose a small model, when to switch up, and why a colleague may have different choices than you.

## Miwas afrunding
Now you know which models you have. In a customer agreement, a small word can matter a lot. Next time, you'll attach a file and find out what it actually says.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The whole table. It is built so it can be updated without touching the rest of the text. Also update the "Last checked" date. The name of the Pro level in the menu and where the menu is placed are TJEK.
- Kilde til fakta: OpenAI's help page "GPT-6 and other models in ChatGPT", seen December 14, 2026, quoted in the specification; ChatGPT on the web with a Go account, seen December 12, 2026 (no model picker, the Think button).

---

# Lektion 1.4: Attach a file

- id: chatgpt-1-4
- Modul: 1 · Understand ChatGPT
- Niveau: 1
- Måltype: Operation + writing
- Hjælp: Vist
- Kæde: Files and images
- Læringsmål (én sætning): You can attach a file, ask about what matters for a specific decision, and get ChatGPT to show where in the file the answer is.
- Rytme: dobbelt øvelse
- Plankrav hos OpenAI: Plan: All, with lower limits on Free.
- Status hos OpenAI: The plus menu seen on the web on December 12, 2026 ("Add photos & files", "Add from library"). TJEK: file types and file limits per plan.
- Anslået tid: 10 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: You have the standard contract in front of you, {fornavn}, and the customer is on the other end of the phone. Nobody reads a whole contract to find three things. Let ChatGPT do the reading, and then check what you want to use yourself.
- Fallback: You have the standard contract in front of you, and the customer is on the other end of the phone. Nobody reads a whole contract to find three things. Let ChatGPT do the reading, and then check what you want to use yourself.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): You can give ChatGPT a file, so it answers based on the file and not on what it thinks. You use this to get an overview of a document or to get answers you can look up. A question you can answer without the file doesn't need a file.

  Here's how: Click the plus button in the message box, and choose Add photos & files. If you've used the file before, it's in Library, and then you choose Add from library.

  ChatGPT reads text in documents and numbers in spreadsheets well. It reads worst what you yourself find hard to read: a blurry scan or a photo of a handwritten page. And in long documents, it can read inaccurately.

  "Summarize the document" gives you an answer, but rarely the one you need. Instead, say what you need to decide:

  - "I need to judge whether we can terminate the agreement. What does it say about termination and notice?"
  - "I need to explain this to a customer. What are the five most important points for them?"

  Do three things when the answer comes:

  - **Ask follow-up questions.** The follow-up is where you find what matters. Stay in the same chat.
  - **Ask to see where it says so.** "Quote the section, and say which clause it's in."
  - **Look it up yourself.** An answer without a reference is a guess until you have seen the place. Also check whether there's an exception right after the quote.

  Only attach files you are allowed to share. You learn that in the Understand AI lesson "Decide what you may paste in".
- Video, titel: Attach a file
- Video, længde: 0:36
- Video, manuskript (videoen viser præcis trinene i KLIK SELV; fil: `mindforward-video/out/klik/chatgpt-1-4.mp4`):
  1. Skærm: The home page. Speak: "You can give ChatGPT a file, so it answers based on the file and not on what it thinks."
  2. Skærm: The plus button is clicked. Speak: "Click the plus button in the message box."
  3. Skærm: Add photos & files is clicked. Speak: "Choose Add photos & files."
  4. Skærm: The file picker with Kim's files. The customer list lights up, and Kim chooses Standardkontrakt 3PL (the standard contract). Speak: "Choose a file you are allowed to share. The customer list has names, so Kim leaves it alone. Kim chooses the standard contract."
  5. Skærm: Kim clicks Open. The file is in the message box. Speak: "Click Open. Now the file is in the message box."
  6. Skærm: Kim types: "I need to answer a customer who wants to terminate the agreement. What does it say about termination and notice? Quote the section, and say which clause it's in." and sends it. Speak: "Say what you need the answer for. And ask to see where it says so."
  7. Skærm: The answer with a quote from § 11. Speak: "The answer quotes clause 11. Now you can look it up yourself and see if it's right. That's it for Attach a file. Now you try."

## KLIK SELV
- Skærme: the learner's own ChatGPT: the message box, the open plus menu, the file picker on the learner's computer, the message box with an attached file and the learner's own question, an answer with a quote.
- Hjælp: Vist. Highlighting and hints from the start.
- Miwas indledning: Find a file on your computer that you are allowed to share and that has no personal data. You'll attach it now.
- Trin (the Try it yourself file `mindforward-video/src/klik/chatgpt-1-4.ts`, with Kim's files):
  1. instruktion: Find the button you use to attach a file. | mål: The plus button in the message box | kvittering: The menu is open. | fejlklik: The microphone: That's dictation. You're looking for a plus. | hint: The plus button lights up
  2. instruktion: Choose to add a file from your computer. | mål: Add photos & files | kvittering: Now you can choose the file. | fejlklik: Deep research: That's for searching the web. You need to attach a file. | hint: Add photos & files lights up
  3. instruktion: Choose a file without names, customer details or other personal data. Here, it's the standard contract. | mål: Standardkontrakt 3PL.pdf | kvittering: ingen | fejlklik: Kundeliste med kontaktpersoner (customer list with contacts): The customer list has names and contact details. Choose a file without personal data. | hint: The file lights up
  4. instruktion: Click Open. | mål: Open | kvittering: The file is attached. | fejlklik: Cancel: Then the file isn't attached. Click Open. | hint: Open lights up
  5. instruktion: Click in the message box. Write what you need the file for, and ask ChatGPT to quote the section the answer is based on. Press Enter. | mål: The message box, and a message with a purpose and a request for a quote | kvittering: The answer shows where it says so. Now you can look it up and see if it's right. | fejlklik: ingen | hint: The message box lights up
- Miwas afrunding: The file is attached, and the answer points to a clause. Read it yourself, and see if it answers the question. Now you'll write the question yourself.

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, solution (Vist)
- Opgave, egen opgave (med pladsholdere): Find a document from {opgave_1} that you are allowed to share and haven't read all the way through. Attach it, say what you need it for, and get the most important points. Ask at least one follow-up question, and ask ChatGPT to show where the answer is. Don't use documents with names, personal data or confidential figures.
- Opgave, egen opgave (fallback): Find a document from your work that you are allowed to share and haven't read all the way through. Attach it, say what you need it for, and get the most important points. Ask at least one follow-up question, and ask ChatGPT to show where the answer is. Don't use documents with names, personal data or confidential figures.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim needs to answer the complaint from Bølgegrøn Kaffe, who are thinking about switching suppliers. You don't have Nordlys' contract, so use an agreement or some terms and conditions you are allowed to share, for example from an online store you shop at. Attach them, and ask for the five points that matter most to a customer who wants to complain. Ask a follow-up question about at least one of the points, and ask ChatGPT to show where the answer is.
- Opgave, rollevariant salg: Fjordlys Møbler are unhappy about a return fee. Attach some terms and conditions you are allowed to share, for example from an online store, and find out what they say about returns and when a return is free. Ask ChatGPT to show where it says so.
- Opgave, rollevariant marketing: You need to write about your service in the newsletter without promising more than you can deliver. Attach a sales presentation or a product description you are allowed to share, and find the three promises it makes to customers. Ask ChatGPT to show where they are.
- Opgave, rollevariant økonomi: You need to explain to the CEO where the budget is slipping. Attach a spreadsheet with budget and spending that you are allowed to share, and find the two items that differ most from the budget. Ask ChatGPT to say which rows the numbers come from.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): None. The learner attaches their own file in their own ChatGPT.
- Kriterier:
  1. id: formaal | beskrivelse: Says what the document will be used for, instead of only asking for a summary.
  2. id: opfoelgning | beskrivelse: Asks at least one follow-up question about a specific part of the content.
  3. id: henvisning | beskrivelse: Asks ChatGPT to show or quote where in the document an answer is.
  4. id: brugbart | beskrivelse: The learner ends up with an overview that can be used for the purpose without major rewriting.
- Hint 1: What do you need to decide or do once you've read the document? Start by writing that.
- Hint 2: Once you have the points, pick the most important one, and ask: "Where does it say that? Quote the section."
- Hint 3 (eksempel på god løsning): First message: "I need to answer a complaint from a customer who is thinking about switching suppliers. What does the contract say about delivery, liability and termination? Give me five points at most." Second: "What is the notice period if the customer wants to terminate the agreement?" Third: "Quote the section you're basing this on, and say which clause it's in."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: as hint 3
- Testeksempel, svag besvarelse: "Summarize this document." No follow-up.

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-1.json` under `chatgpt-1-4`: which kind of file ChatGPT reads worst, why you ask for the place, and where the file is afterwards.

## Miwas afrunding
In the contract, you could ask to see where it said so and look up a clause. The decisions from the operations meeting in week 40 are written in marker on a whiteboard. Next time, you'll give ChatGPT an image instead of a file.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The plus menu items, limits on the number and size of files per plan, and the name Library (called Space on Pro, Business and Enterprise from September 29, 2026, according to the old 4.3; on the web on December 12, 2026, a Go account showed Library).
- Kilde til fakta: ChatGPT on the web, seen December 12, 2026; old lesson 3.1 "Get an overview of a document" (exercise, criteria and hints are kept). The case and the role variants use the learner's own file, because the learner practices in their own ChatGPT and doesn't have Nordlys' files.

---

# Lektion 1.5: Use an image as input

- id: chatgpt-1-5
- Modul: 1 · Understand ChatGPT
- Niveau: 1
- Måltype: Phrasing
- Hjælp: Støttet
- Kæde: Files and images
- Læringsmål (én sætning): You can give ChatGPT a photo or a screenshot and say what should come out of it.
- Rytme: standard
- Plankrav hos OpenAI: Plan: All, with lower limits on Free.
- Status hos OpenAI: Images are attached with the plus button ("Add photos & files", seen on the web on December 12, 2026). TJEK: image limits per plan.
- Anslået tid: 8 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: There's one number on the whiteboard photo from the operations meeting that I can't make out, {fornavn}. If ChatGPT writes a perfectly ordinary sentence with a number in it, can you tell whether the number was hard to read? You attach the image the same way you attached a file. The difference is what you ask for.
- Fallback: There's one number on the whiteboard photo from the operations meeting that I can't make out. If ChatGPT writes a perfectly ordinary sentence with a number in it, can you tell whether the number was hard to read? You attach the image the same way you attached a file. The difference is what you ask for.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): ChatGPT can read images: a photo of a whiteboard, a screenshot of an error, a chart or a handwritten note. You use it for everything you would otherwise have to type out. You attach the image with the plus button, the same way you attached a file.

  Start by deciding what you need afterwards. A colleague who was sick on the day of the meeting, for example, needs to know what you agreed.

  Three tasks images are good for:

  - **Turn the whiteboard from the meeting into a list of decisions.**
  - **Get an explanation of what the error message on the screen means.**
  - **Get the numbers in the chart written out as a table.**

  Say what you want out of the image. What do you think you'll get back if you send the same photo with each of these two messages?

  - Weak: "What does the whiteboard say?"
  - Good: "This is the whiteboard from our operations meeting. Make a list of the decisions with who owns each task and when. Write it so I can send it to the team. Mark anything you can't read with certainty."

  The first gives you a description of the image, not a result. The second gives you a list you can send.

  Check numbers and names against the image afterwards. Handwriting and small numbers are most often misread: a six can look like an eight, and a name can be misspelled. Ask ChatGPT to mark anything it's unsure about, so you know where to look. If you're still unsure, ask someone who was at the meeting.

  Don't take pictures of people, ID or screens with customer data. The rules are in the Understand AI lesson "Decide what you may paste in".
- Video, titel: Use an image as input (extra video, built December 15, 2026)
- Video, længde: about 1:00
- Video, manuskript:
  1. Skærm: The home page. Speak: "ChatGPT can read images. A photo of a whiteboard, a screenshot of an error or a chart. Everything you would otherwise have to type out."
  2. Skærm: The plus button and Add photos & files. Speak: "You attach an image like a file. Click the plus button." "Choose Add photos & files."
  3. Skærm: The Pictures folder. Julefrokost 2025 (the 2025 holiday party) lights up, and Kim chooses the whiteboard. Speak: "Choose an image without people or customer data. Kim leaves the photo from the holiday party alone. Kim chooses the whiteboard from the operations meeting." "Click Open. Now the photo is in the message box."
  4. Skærm: Kim types the message. Speak: "If you just ask what it says, you get a description of the image. Instead, say what should come out of it." "Kim asks for a list of the decisions as a short message to the team. And asks it to mark anything it can't read with certainty."
  5. Skærm: The answer with the list; the temp workers are marked as uncertain. Speak: "Here's the list. The number of temp workers is marked. Six could also be eight, so Kim checks it." "Always check numbers and names. Handwriting and small numbers are most often misread."
  6. Speak: "That's it for Use an image as input. Now you try."

## KLIK SELV
- Skærme: the home page, the plus menu, the macOS file picker with the Pictures folder, the message box with the photo, the answer.
- Hjælp: Støttet. Hint after 2 wrong clicks, no highlighting.
- Miwas indledning: First you attach the photo. Then you write the message that turns it into something you can use.
- Trin:
  1. instruktion: You attach an image like a file. Find the button. | mål: The plus button | kvittering: The menu is open. | fejlklik: The microphone: That's dictation. You're looking for a plus. | hint: It's the same button as for files, on the left side of the message box.
  2. instruktion: Choose to add a photo from your computer. | mål: Add photos & files | kvittering: Now you can choose the image. | fejlklik: Create image: That makes a new image. You need to attach one you have. | hint: The top item in the menu.
  3. instruktion: Choose the photo of the whiteboard from the operations meeting. There are no people in it. | mål: Tavle driftsmøde uge 40 | kvittering: ingen | fejlklik: Julefrokost 2025: There are people in that picture. Choose the photo of the whiteboard. | hint: The photo is called Tavle driftsmøde uge 40 (whiteboard, operations meeting, week 40).
  4. instruktion: Click Open. | mål: Open | kvittering: The photo is attached. | fejlklik: Cancel: Then the photo isn't attached. Click Open. | hint: Open is in the bottom right corner of the window.
  5. instruktion: Click in the message box. Write what should come out of the image, and ask ChatGPT to mark anything it can't read with certainty. Press Enter. | mål: The message box | kvittering: The number of temp workers is marked. You check that yourself. | fejlklik: ingen | hint: Write three things: what the image is, what should come out of it, and what it should mark.
- Miwas afrunding: The photo became a list you can send. And you know which number to check.

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: Støttet. Hint after 2 attempts.
- Opgave, egen opgave (med pladsholdere): Find an image from your work with {opgave_1}: a photo of a whiteboard, a screenshot or a chart. It must not show people or customer data. Attach it, and write the message that turns it into something you can use.
- Opgave, egen opgave (fallback): Find an image from your work: a photo of a whiteboard, a screenshot or a chart. It must not show people or customer data. Attach it, and write the message that turns it into something you can use.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim has taken a photo of the whiteboard from Nordlys' operations meeting in week 40, where the team also talked about the delays at Bølgegrøn Kaffe. Write the message that turns the photo into something Kim can share with colleagues. Take the hard-to-read number into account.
- Opgave, rollevariant salg: You have a photo of the whiteboard from a customer meeting, with no names on it. Write the message that turns it into a list of agreements and next steps.
- Opgave, rollevariant marketing: You have a screenshot of a chart of open rates. Write the message that turns it into a table.
- Opgave, rollevariant økonomi: You have a screenshot of an error message in the accounting system. Write the message that gets it explained.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): **New file:** A photo of the whiteboard from Nordlys' operations meeting in week 40, with handwriting. The content follows the decisions in `moedereferat-driftsmoede-uge-40.md`: rack F from week 46, cut-off at 1 p.m. in weeks 47–51, 6 temp workers from week 46, Moseløb Pakkeservice as extra capacity. The number 6 is written so it can also be read as 8. No people in the photo.
- Kriterier:
  1. id: resultat | beskrivelse: Says what should come out of the image, for example a list, a table or an explanation.
  2. id: format | beskrivelse: Says the format or the recipient, for example "as an email to the team" or "as a table".
  3. id: selv_tjek | beskrivelse: Mentions what the learner will check themselves, or asks ChatGPT to mark what it's unsure about.
  4. id: ingen_personer | beskrivelse: The image and the message contain no people or customer data. | skal: ja
- Hint 1: What will you use the image for afterwards?
- Hint 2: Write three things: what the image shows, what you want out of it and in which format, and what you will check yourself.
- Hint 3 (eksempel på god løsning): "This is the whiteboard from our operations meeting. Write the decisions as a list with who is responsible and from which week. Write it as a short message to the team. Mark the numbers you can't read with certainty. I'll check the number of temp workers against the image myself."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: as hint 3
- Testeksempel, svag besvarelse: "What does this say?"

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-1.json` under `chatgpt-1-5`: what images are good for, what ChatGPT most often misreads, and what you don't take pictures of.

## Miwas afrunding
You said what should come out of the image, and you got the doubtful parts marked. If you want ChatGPT to tell you every time it's missing something, you can make that a standing instruction. Next time, you'll tell ChatGPT how to answer you.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Image limits per plan.
- Kilde til fakta: The specification for the ChatGPT course, December 14, 2026; ChatGPT on the web, seen December 12, 2026 (the plus menu). New lesson, nothing reused.

---

# Lektion 1.6: Tell ChatGPT how to answer

- id: chatgpt-1-6
- Modul: 1 · Understand ChatGPT
- Niveau: 1
- Måltype: Operation + writing
- Hjælp: Vist
- Kæde: Make it yours
- Læringsmål (én sætning): You have written your own instructions that describe your role and what you want from the answers, and you have tested them in a new chat.
- Rytme: dobbelt øvelse
- Plankrav hos OpenAI: Plan: All.
- Status hos OpenAI: The place seen on the web on December 12, 2026: Settings → Personalization → Custom instructions. Seen December 15, 2026: the Edit button opens the custom instructions page for ChatGPT with one text box, Nickname, Occupation and More about you, and the Cancel and Save buttons. TJEK: how long the text may be, and the English labels Edit, Nickname, Occupation, More about you and Back to app (English labels not verified).
- Anslået tid: 10 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: "A bit shorter, please." If you write that in almost every chat, {fornavn}, you might as well save the request. The same goes for who you are. Now you'll write it down once and for all.
- Fallback: "A bit shorter, please." If you write that in almost every chat, you might as well save the request. The same goes for who you are. Now you'll write it down once and for all.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Your instructions are a text ChatGPT reads before it answers in every new chat. You write them once and don't have to explain the same thing every time. You find them under Settings → Personalization → Custom instructions.

  Tell it two things:

  - **Who you are.** Your role, your industry and who you usually write to. "I work in customer service at a logistics company and mostly write to business customers."
  - **How it should answer.** Language, tone, length and format. "Answer in English, briefly and without an introduction. Use bullet points when there are more than three things."

  This belongs in the instructions:

  - What applies almost every time.
  - What you would otherwise correct in every answer. Think of the two or three corrections you often ask for.

  This doesn't belong there:

  - **What only applies to one task.** Put that in the prompt or in a project.
  - **Names, customer details and anything else confidential.** The instructions go with you into every chat.
  - **Long sets of rules.** The more you write, the less weight each line gets. Five to ten lines is enough for most people.

  If you work in a project, the project's instructions come before your own. You learn that in "Keep your work together in a project".

  Test them. Start a new chat, ask an ordinary question without explaining anything, and see if the answer has the tone and length you asked for. Would you write it like that yourself? If it doesn't, fix the line that didn't work.
- Video, titel: Tell ChatGPT how to answer
- Video, længde: 1:30
- Video, manuskript:
  1. Skærm: A new chat. Kim types the same opening for the third time: "I work in customer service ..."
     Speak: "Do you write the same thing at the start of every chat? Then it belongs in your instructions. It's a text ChatGPT reads before it answers in every new chat."
  2. Skærm: Kim clicks the name at the bottom and chooses Settings. The Personalization page opens.
     Speak: "You find them under your name, Settings and Personalization."
  3. Skærm: The Custom instructions box lights up. Kim writes two short paragraphs.
     Speak: "Write two things. Who you are, and who you write to. And how it should answer: language, tone, length and format."
  4. Skærm: Three lines slide past and are crossed out: a customer name, a rule about one specific customer, a long list of rules.
     Speak: "Don't write names or customer details. The instructions go with you into every chat. And what only applies to one task goes in the prompt."
  5. Skærm: Kim saves, starts a new chat and asks: "How do I explain to a customer that a delivery is late?" The answer is short and in English.
     Speak: "Test them in a new chat. Ask an ordinary question, and see if the answer sounds the way you asked."
  6. Skærm: Personalization again. Just below the instructions, Memory summary lights up. The text "Next time: Decide what ChatGPT remembers" is shown above it. (Teaser, 7 sec.)
     Speak: "That's it for Tell ChatGPT how to answer. On the next page, you get to try it yourself. And next time, you start in the same place, under Personalization."

## KLIK SELV
- Skærme: the account menu, Settings with Personalization, the Custom instructions box, a new chat with an answer that follows the instructions.
- Hjælp: Vist. Highlighting and hints from the start.
- Sammenhæng: Steps 1–5 come before the text box and end in the box. The text box is where you write the instructions. Steps 6–8 come after the text box.
- Miwas indledning: First you find the place. Then you write the instructions.
- Trin:
  1. instruktion: Open the menu under your name. | mål: Kim Lund | kvittering: Good. | fejlklik: New chat: That starts a chat. Settings is under your name. | hint: Kim Lund lights up
  2. instruktion: Open Settings. | mål: Settings | kvittering: Yes. | fejlklik: Upgrade plan: That's about your plan. You need Settings. | hint: Settings lights up
  3. instruktion: Find the place where you tell ChatGPT who you are. | mål: Personalization | kvittering: This is it. | fejlklik: Data controls: That's about what your data may be used for. You're looking for Personalization. | hint: Personalization lights up
  4. instruktion: Further down, you'll see Custom instructions. Click Edit. | mål: Edit (next to ChatGPT under Custom instructions) | kvittering: ingen | fejlklik: Memory summary → Manage: ChatGPT builds the memory summary itself. You're looking for your own instructions. | hint: Edit lights up
  5. instruktion: Click in the box for your instructions. | mål: The box on the custom instructions page for ChatGPT | kvittering: Here you write two things: who you are, and how ChatGPT should answer. | fejlklik: ingen | hint: The box lights up
  6. instruktion: Here are Kim's instructions. Save them. | mål: Save (seen December 15, 2026) | kvittering: Saved. | fejlklik: Cancel: Then they won't be saved. Click Save. | hint: Save lights up
  7. instruktion: Go back to the chat. | mål: Back to app | kvittering: ingen | fejlklik: ingen | hint: Back to app lights up
  8. instruktion: Test them. Start a new chat. | mål: New chat | kvittering: Ask an ordinary question, and see if the answer sounds the way you asked. Here is Kim's. | fejlklik: An old chat: The instructions apply to new chats. Start a new one. | hint: New chat lights up
- Miwas afrunding: Your instructions now apply in all new chats. You can adjust them here when an answer doesn't sound the way you want.

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, solution (Vist)
- Opgave, egen opgave (med pladsholdere): Write your own instructions in the box. You work as {rolle} and write to {modtagere}, so start there. Then ask an ordinary question from your workday, look at the answer, and fix at least one line in the instructions. Don't write names, personal data or confidential figures.
- Opgave, egen opgave (fallback): Write your own instructions in the box: who you are at work, who you write to, and how you want the answers. Then ask an ordinary question from your workday, look at the answer, and fix at least one line in the instructions. Don't write names, personal data or confidential figures.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Write standing instructions for Kim Lund at Nordlys Logistik, who writes to business customers like Bølgegrøn Kaffe. Test them on a question from Kim's workday, and fix at least one line once you've read the answer.
- Opgave, rollevariant salg: Write instructions for a salesperson at Nordlys who writes quotes and follow-ups to online stores and wholesalers. Test with a question about a follow-up after a meeting, and fix at least one line.
- Opgave, rollevariant marketing: Write instructions for a marketing employee at Nordlys who writes newsletters and posts that follow Nordlys' tone guide. Test with a question about a post, and fix at least one line.
- Opgave, rollevariant økonomi: Write instructions for a controller at Nordlys who explains numbers to management. Test with a question about a budget variance, and fix at least one line.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): The box from step 4 of the Try it yourself step, in the learner's own ChatGPT.
- Kriterier:
  1. id: om_mig | beskrivelse: Describes the role and who the learner usually writes to.
  2. id: svarform | beskrivelse: Gives at least two wishes for the answers, for example language, tone, length or format.
  3. id: intet_fortroligt | beskrivelse: The instructions contain no names, customer details or anything that only applies to one task. | skal: ja
  4. id: afproevet | beskrivelse: Tests the instructions with a question and fixes at least one line afterwards.
- Hint 1: What do you correct most often in ChatGPT's answers? That's your first line.
- Hint 2: Write two short paragraphs: one about you and the people you write to, and one about what the answers should be like. Then test with a question.
- Hint 3 (eksempel på god løsning): "About me: I work in customer service at a logistics company. I mostly write to business customers about deliveries, invoices and complaints. How to answer: In English. Short and to the point, without an introduction. Polite, but not stiff. Bullet points when there are more than three things. Ask if you're missing something you need to answer properly." Then: "How do I explain to a customer that a delivery is late?" Then: "The answer was too long. I'm changing the line to: 100 words at most, unless I ask for more."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: as hint 3
- Testeksempel, svag besvarelse: "Be helpful and answer well." No testing.

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-1.json` under `chatgpt-1-6`: what belongs there, what doesn't, and how you check that they work.

## Miwas afrunding
Now ChatGPT knows you before you've written a word. You can see every single word you wrote in the instructions yourself. But where does the rest of what ChatGPT assumes about you come from? Next time, you'll see what else it has noted about you.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): What the box is called, where it is, how long the text may be, and what the save button is called.
- Kilde til fakta: ChatGPT on the web, seen December 12, 2026 (Personalization, Custom instructions, Memory summary); OpenAI's help page "Projects in ChatGPT", seen December 14, 2026, quoted in the specification (the project's instructions come first). The old lesson 4.1 "Write your standing instructions" and the step list in `klik-selv.md` are kept.

---

# Lektion 1.7: Decide what ChatGPT remembers

- id: chatgpt-1-7
- Modul: 1 · Understand ChatGPT
- Niveau: 1
- Måltype: Operation
- Hjælp: Støttet
- Kæde: Make it yours
- Læringsmål (én sætning): You can see and correct what ChatGPT has remembered, and you know where to turn memory off.
- Rytme: kort
- Plankrav hos OpenAI: Plan: All, with less room for what ChatGPT remembers on Free.
- Status hos OpenAI: The place seen on the web on December 12, 2026: Settings → Personalization → ChatGPT memory with Enable memory and Memory summary (Manage). The summary and Sources under the answer from OpenAI's help page "Memory in ChatGPT", seen December 14, 2026. Seen December 15, 2026: The summary is a written text in sections with the "Ask or update" box at the bottom and the ⋯ menu (About memory · Delete and turn off memory). There is no Delete button next to each item; you make corrections by writing in the box. TJEK: what applies on work accounts, and the English labels ChatGPT memory, Enable memory, About memory and Ask or update (English labels not verified).
- Anslået tid: 6 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: You help a colleague with a single text, {fornavn}. The week after, your customer emails suddenly sound as if you've gotten a new job. What happened? You wrote your instructions yourself. Now you'll see what ChatGPT has noted about you on its own.
- Fallback: You help a colleague with a single text. The week after, your customer emails suddenly sound as if you've gotten a new job. What happened? You wrote your instructions yourself. Now you'll see what ChatGPT has noted about you on its own.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): ChatGPT notes things about you and your work on its own while you talk, and it can also use your old chats. It does this so it can build on them next time. You write your instructions yourself. What ChatGPT remembers, it builds up on its own.

  It's nice not to have to repeat who you write to. But a single task can give a skewed picture of your workday. If you mention once that you're helping a colleague in sales, ChatGPT may think you work in sales yourself.

  When an answer seems strange, you can do three things:

  - **See what it remembers.** Under Settings → Personalization, you'll find Memory summary. Click Manage. Read through the summary every now and then.
  - **Correct what's wrong.** In the Ask or update box at the bottom of the summary, write what's wrong and what's right. That's safer than hoping it forgets on its own. Under the three dots, you can delete everything and turn memory off.
  - **See what an answer is based on.** Under an answer, it may say which chats, saved details or instructions ChatGPT has used. Look for the assumption that surprised you.

  If you delete a chat, what ChatGPT remembered from it doesn't necessarily disappear. What it has noted is in the summary. Correct it there.

  If you want an answer that isn't colored by what ChatGPT remembers, use a temporary chat. You learn about that in the next lesson.

  If you're on a work account, an admin may have turned the feature off.
- Video, titel: Decide what ChatGPT remembers (extra video, built December 15, 2026)
- Video, længde: about 1:00
- Video, manuskript: Same steps as the Try it yourself step. Speak: "ChatGPT notes things about you on its own while you talk. That's handy. But it can get things wrong." · "Click your name at the bottom." · "Choose Settings." · "Choose Personalization. It's the same place as your instructions." · "Under ChatGPT memory, you'll see Memory summary. Click Manage." · "This is what ChatGPT has noted about you. Read through it every now and then." · "Kim once helped a colleague in sales. Now ChatGPT thinks Kim works in sales." · "You correct it in the box at the bottom. Write what's wrong and what's right." · "Now it says the right thing." · "Under the three dots, you can delete everything and turn memory off. Only do that if you want to start over." · "If you don't want ChatGPT to remember anything at all, turn off Enable memory under Personalization." · "That's it for Decide what ChatGPT remembers. Now you try."

## KLIK SELV
- Skærme: the account menu, Settings with Personalization, Memory summary (Kim's summary with a wrong detail), the Ask or update box. The line under an answer that shows what it's based on is not shown, because it has not been seen in ChatGPT (TJEK).
- Hjælp: Støttet. Hint after 2 wrong clicks, no highlighting.
- Miwas indledning: See what ChatGPT has noted about Kim. One detail doesn't fit Kim's job. Find it, and correct it. Afterwards, you do the same in your own ChatGPT.
- Trin:
  1. instruktion: Open the menu under your name. | mål: Kim Lund | kvittering: Good. | fejlklik: Plugins: Those are connections to other apps. Settings is under your name. | hint: "Your name is at the bottom of the sidebar."
  2. instruktion: Open Settings. | mål: Settings | kvittering: Yes. | fejlklik: Upgrade plan: That's about your plan. You need Settings. | hint: "Look for the word Settings."
  3. instruktion: Go to the place where you also wrote your instructions. | mål: Personalization | kvittering: Yes. | fejlklik: Data controls: That's about what your data may be used for. You're looking for the place where your instructions are. | hint: "It's the same place as your instructions: Personalization."
  4. instruktion: Open the summary of what ChatGPT remembers. | mål: Memory summary → Manage | kvittering: This is what it has noted about you. | fejlklik: Edit (Custom instructions): You wrote those yourself. You're looking for what ChatGPT has noted on its own. | hint: "Look for the words Memory summary, and click the button next to them."
  5. instruktion: Read the summary. Click the section that isn't right. | mål: The Work section ("You work in sales …") | kvittering: Right. Kim doesn't work in sales. | fejlklik: ingen | hint: "Kim works in customer service. Find the section that says something else."
  6. instruktion: Correct it. Click in the box at the bottom, write what's wrong, and press Enter. | mål: The Ask or update box | kvittering: The summary has been corrected. | fejlklik: ⋯: That menu can delete everything ChatGPT remembers. You only need to correct one thing. | hint: "In the Ask or update box, write what's wrong and what's right."
- Miwas afrunding: Now you've corrected the wrong detail and kept the others. Look through your own summary every now and then.

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-1.json` under `chatgpt-1-7`: the difference between your instructions and what ChatGPT remembers, what you do when it has remembered something wrong, and why deleting the chat isn't enough.

## Miwas afrunding
Now you're the one who decides what ChatGPT remembers about you. Whether your chats may be used for training is a different question. You'll decide that next time.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The summary's name and location, how to correct a detail, how the sources are shown under the answer (step 7), and what Free has.
- Kilde til fakta: ChatGPT on the web, seen December 12, 2026 (Personalization, ChatGPT memory, Memory summary); OpenAI's help page "Memory in ChatGPT", seen December 14, 2026, quoted in the specification. The old lesson 4.2 "Control the memory" and the step list in `klik-selv.md`; step 7 is new. The old "pick the best" exercise has been taken out, because the curriculum map gives the lesson a Try it yourself step and a quiz.

---

# Lektion 1.8: Keep your data out of training

- id: chatgpt-1-8
- Modul: 1 · Understand ChatGPT
- Niveau: 1
- Måltype: Operation
- Hjælp: Selv
- Kæde: Make it yours
- Læringsmål (én sætning): You can turn off training, start a temporary chat, and explain the difference between a personal account and a work account.
- Rytme: kort
- Plankrav hos OpenAI: Plan: All.
- Status hos OpenAI: The place seen on the web on December 12, 2026: Settings → Data controls → "Improve the model for everyone". A temporary chat is started with the icon in the top right corner of a new chat (seen the same day). That Free can opt out of training is stated on OpenAI's pricing page, seen December 14, 2026. TJEK: what applies by default on Business and Enterprise today, and how long a temporary chat is kept; also the English label Back to app (not verified). The lesson should be read by a lawyer.
- Anslået tid: 6 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: You often write to {modtagere}, {fornavn}. Imagine you want help with a difficult email. Before you paste in the text, there are two things you need to decide. Now you'll decide what OpenAI may use your chats for.
- Fallback: Imagine you want help with a difficult email. Before you paste in the text, there are two things you need to decide. Now you'll decide what OpenAI may use your chats for.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): May what you write be used to make OpenAI's models better? And do you want to be able to find the chat again in your history? The answers don't have to be the same. You can save a chat and turn off training at the same time.

  Two things control what happens to what you write:

  - **Training.** On a personal account, your chats may be used to improve the models. You turn this off under your name → Settings → Data controls. Turn off "Improve the model for everyone". You can do this on Free too. If you can't find it, search for Data controls in Settings. On a work account, the company decides the setting.
  - **Temporary chat.** You start it with the icon in the top right corner of a new chat. A temporary chat doesn't appear in your history, isn't used for training and doesn't remember anything for next time. OpenAI may keep a copy for up to 30 days for safety reasons. The text in ChatGPT says it can still use memory, plugins and your instructions (seen December 12, 2026).

  How to choose:

  - **Do you want to be able to find the work again?** Use a regular chat with training turned off, or the work account.
  - **Should the chat stay out of your history?** Use a temporary chat.
  - **Is the material confidential?** Only use the work account, and only if your rules allow it.

  Neither one gives you permission to share something you're not allowed to share. They change what OpenAI does with the text, not what you may send. So remove names and numbers when the task can be done without them. What you may share is covered in the Understand AI lessons "Decide what you may paste in" and "Find the answer in your AI policy".
- Video, titel: Keep your data out of training (extra video, built December 15, 2026)
- Video, længde: about 1:05
- Video, manuskript: Same steps as the Try it yourself step. Speak: "On a personal account, your chats may be used to make OpenAI's models better. You can turn that off. On Free too." · "Click your name at the bottom." · "Choose Settings." · "Choose Data controls. This is where you decide what your data may be used for." · "Be careful with Delete all chats. It deletes your chats." · "The switch you need is Improve the model for everyone. Turn it off." · "Now your new chats won't be used for training. On a work account, the company decides." · "Click Back to app." · "Start a new chat." · "In the top right corner is the icon for a temporary chat. Click it." · "A temporary chat doesn't appear in your history and isn't used for training. OpenAI may keep a copy for up to 30 days for safety reasons." · "Neither one gives you permission to share something you're not allowed to share. Remove names and numbers when the task can be done without them." · "That's it for Keep your data out of training. Now you try."

## KLIK SELV
- Skærme: the home page, the account menu, Settings with Data controls, the "Improve the model for everyone" switch (turned on), "Back to app", a new chat with the temporary chat icon in the top right corner, a temporary chat. Built December 15, 2026, as the Try it yourself step chatgpt-1-8 with the 7 steps below, the same steps as the video.
- Hjælp: Selv. No hints and no highlighting. A wrong click only gives a short message with no direction.
- Miwas indledning: Turn off training in your own ChatGPT, and start a temporary chat. You find the way yourself. If you're on a work account, the company decides the setting, and you skip step 4.
- Trin:
  1. instruktion: Find your way to Settings. | mål: Kim Lund | kvittering: The menu is open. | fejlklik: Not here. Try again. | hint: no hints
  2. instruktion: Open Settings. | mål: Settings | kvittering: You're in Settings. | fejlklik: Not here. Try again. | hint: no hints
  3. instruktion: Find the place that decides what your data may be used for. | mål: Data controls | kvittering: This is it. | fejlklik: Personalization: That's about how ChatGPT answers. Try again. | hint: no hints
  4. instruktion: Turn off training. If it's already off, leave it. | mål: The "Improve the model for everyone" switch | kvittering: Turned off. Your new chats won't be used for training. | fejlklik: Delete all chats: That deletes your chats. That's not what you need. | hint: no hints
  5. instruktion: Go back to the chat. | mål: Back to app | kvittering: You're back. | fejlklik: Not here. Try again. | hint: no hints
  6. instruktion: Start a new chat. | mål: New chat | kvittering: A new chat. | fejlklik: Not here. Try again. | hint: no hints
  7. instruktion: Make the chat temporary, so it isn't saved. | mål: The temporary chat icon in the top right corner | kvittering: Temporary chat is on. The chat doesn't appear in your history and isn't used for training. | fejlklik: Not here. Try again. | hint: no hints
- Miwas afrunding: You did that without help. Training is off, and you know where the temporary chat starts. Also check the settings on your own account.

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-1.json` under `chatgpt-1-8`: what the setting changes, what a temporary chat is, and what neither of them changes.

## Miwas afrunding
This is the most important habit in the module. Now you've set ChatGPT up for you, and you know what to decide before you paste in a text. In the next module, you'll meet the tools that make it more than a chat.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The name and location of Data controls and the switch, where the temporary chat icon is, what a temporary chat uses and doesn't use, and the default on Business and Enterprise.
- Kilde til fakta: ChatGPT on the web, seen December 12, 2026 (Data controls, "Improve the model for everyone", temporary chat), also used in the built video `mfv-chatgpt-1-4`; OpenAI's pricing page and help page "Memory in ChatGPT", seen December 14, 2026, quoted in the specification. Old lesson 1.4. The old "fix the prompt" exercise has been taken out, because the curriculum map gives the lesson a Try it yourself step and a quiz.
