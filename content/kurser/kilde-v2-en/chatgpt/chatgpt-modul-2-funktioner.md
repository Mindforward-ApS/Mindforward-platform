# ChatGPT · Modul 2: Features

*The tools that make ChatGPT more than a chat.*

Written to `lektionsskabelon.md` (with the KLIK SELV section), `specifikationer/chatgpt.md` and `pensumkort-data.json`. Builds on the old lessons 1.3, 2.1, 2.2, 2.3, 3.2, 3.3, 4.3, 5.1, 5.2, 6.4 and 7.1, on the step lists in `chatgpt-forloeb/klik-selv.md` and on the finished videos for old 4.3, 5.1, 6.4 and 7.1. Draft, December 15, 2026.

| Lesson | Goal type | Format | Help | Chain | Time |
| --- | --- | --- | --- | --- | --- |
| 2.1 Choose a quick or a thorough answer | Operation | Text → Try it yourself → Quiz | Supported | Models | 6 min |
| 2.2 Keep the work together in a project | Operation + writing | Video → Try it yourself → Text box → Quiz | Shown | Projects | 10 min |
| 2.3 Connect email, calendar and files | Operation | Text → Try it yourself → Quiz | Shown | ingen | 9 min |
| 2.4 Build your own GPT | Operation + writing | Video → Try it yourself → Text box → Quiz | Shown | Agents | 10 min |
| 2.5 Build your first skill | Operation + writing | Video → Try it yourself → Text box → Quiz | Shown | Skills | 10 min |
| 2.6 Use a skill | Operation | Text → Try it yourself → Quiz | Supported | Skills | 6 min |
| 2.7 Write and edit long texts | Phrasing | Text → Text box → Quiz | Shown | ingen | 9 min |
| 2.8 Dictate instead of typing | Phrasing | Text → Text box → Quiz | Shown | ingen | 9 min |
| 2.9 Summarize a recording | Phrasing | Text → Text box → Quiz | Shown | ingen | 9 min |
| 2.10 Do research with sources | Phrasing | Video → Text box → Quiz | Shown | ingen | 10 min |
| 2.11 Analyze a spreadsheet | Phrasing | Video → Text box → Quiz | Shown | ingen | 10 min |
| 2.12 Schedule tasks that run on their own | Operation | Text → Try it yourself → Quiz | Shown | ingen | 8 min |

The module's job: The learner knows the tools that the rest of the course builds on. The module can be split in two if it gets too long: "Features" (2.1–2.6) and "Text, speech and numbers" (2.7–2.12).

The quiz for each lesson is in `kilde-v2/quiz/chatgpt-modul-2.json`.

**Button names:** The English names follow OpenAI's help center. The Danish UI was seen in ChatGPT on the web on December 12, 2026, on an account with Go (`mindforward-video/screenshots/chatgpt/NOTES.md`), and in the finished videos `mfv-chatgpt-4-3`, `-5-1`, `-6-4` and `-7-1`, which build on the same screens and OpenAI's help pages. Anything not seen is marked TJEK.

## Afvigelser og spørgsmål

1. **One exercise per lesson where the curriculum map says so.** Old 2.2, 2.3 and 3.2 had two exercises. The curriculum map gives them one text box. The first exercise has been folded into the text box (2.8) or into SE as a weak and a good version (2.9, 2.11). Criteria and hints are kept.
2. **Old 5.1 had "choose the best".** The curriculum map gives 2.3 a click-through exercise and a quiz. The choice between the three prompts is now step 11 of the click-through exercise.
3. **Scheduled tasks in a project can't read the project's files** (help page, December 14, 2026). The old 6.4 and the finished video let the task build on "the delivery sheet in the project". This is fixed in 2.12. The video `mfv-chatgpt-6-4` needs to be fixed.
4. **New file:** Delivery data from Nordlys (2.11), a transcript of the customer meeting with Bølgegrøn Kaffe (2.9) and a shared skill from customer service (2.6) don't exist in `sandbox-world`.
5. **Complaint guidelines don't exist as a file.** The project, the GPT and the skill use `faq-kundeservice.md` and `tone-of-voice-nordlys.md` instead.

---

# Lektion 2.1: Choose a quick or a thorough answer

- id: chatgpt-2-1
- Modul: 2 · Features
- Niveau: 2
- Måltype: Operation
- Hjælp: Støttet
- Kæde: Models
- Læringsmål (én sætning): You can choose how much ChatGPT thinks before it answers, and you know when that's the right choice.
- Rytme: kort
- Plankrav hos OpenAI: Plan: All, with fewer choices on Free and Go.
- Status hos OpenAI: The slider with Instant, Medium, High and Extra High on paid plans and the Think option on Free and Go were seen on OpenAI's help pages on December 14, 2026. On a Go account the button was called Think (Danish UI "Tænk", seen on the web on December 12, 2026). TJEK: where the slider is and what the steps are called in the UI.
- Anslået tid: 6 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Think of {opgave_1}, {fornavn}. Some things you can handle on the spot, and others you'd rather have time to think about. It's the same for ChatGPT. In "Get to know the models", you chose who answers. Now you choose how thoroughly.
- Fallback: You can write a polite opening to the customer on the spot. Three quotes from shipping carriers, you'd rather have more time to compare. It's the same for ChatGPT. In "Get to know the models", you chose who answers. Now you choose how thoroughly.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): You can choose how much ChatGPT thinks before it answers. Quick for simple things, thorough for the things you would spend time on yourself.

  Judge the task before you write. How many pieces of information need to be weighed against each other?

  - **Quick answer** (Instant in the app) is for simple things: rewrite a sentence, fix a typo, give me three ideas.
  - **Thorough answer** is for hard things: weigh several options, find a mistake in a plan, work through a calculation, read a long document. You wait longer, and the answer is more carefully worked out.

  Rule of thumb: Could a skilled colleague answer without thinking about it? Choose quick. Would your colleague ask for ten minutes? Choose thorough.

  The length of your message doesn't say much about how hard the task is. A long email can be easy to shorten. A one-line question can require reading three agreements.

  Where you choose depends on your plan:

  - **Plus and up:** Below the models there is a slider with four steps: Instant, Medium, High and Extra High.
  - **Free and Go:** There is a button in the message box called Think. Turn it on when the task is hard.

  This is different from choosing a model. The model is who answers. The slider and Think decide how thoroughly it answers.

  ChatGPT doesn't step up on its own. If the answer to a hard task is missing important caveats, ask for a thorough answer before you rewrite the prompt.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: ChatGPT with Kim Lund on Nordlys' Business account, message box with the task "Here are three quotes from shipping carriers. Compare price, delivery time and terms, and recommend one.", the model menu with the slider, a quick answer and a thorough answer to the same task (written in advance).
- Variant til Free og Go: Steps 3 and 4 become one step: "Turn on Think" (goal: Think in the message box). Wrong click: Send: You sent it without turning on Think. Try again. TJEK: whether the variant needs its own screen.
- Hjælp: Støttet. Hint after 2 wrong clicks, no highlighting.
- Miwas indledning: Send the same task in two ways, and see the difference for yourself.
- Trin:
  1. instruktion: The task is ready: three quotes need to be compared. Send it as it is. | mål: Send | kvittering: That was fast. Read the answer. It's short. | fejlklik: The model menu: Not yet. Send it as it is first. | hint: after 2 wrong clicks, no highlighting: "Send the task without changing anything."
  2. instruktion: Start a new conversation. The task is ready again. | mål: New chat | kvittering: Good. | fejlklik: The conversation: Don't stay in the old one. You need to compare two new answers. | hint: after 2 wrong clicks, no highlighting: "A new conversation starts at the top of the sidebar."
  3. instruktion: Find the place where you decide how thoroughly ChatGPT should think. | mål: The model menu (TJEK placement) | kvittering: The slider is below the models. | fejlklik: The plus button: It attaches files. You're looking for the models. | hint: after 2 wrong clicks, no highlighting: "The slider is in the same place as the models."
  4. instruktion: The task needs weighing up. Set the slider so ChatGPT thinks it through carefully. | mål: High | kvittering: Set to High. | fejlklik: Instant: That's the fastest. The task needs a thorough answer. | hint: after 2 wrong clicks, no highlighting: "Choose one of the high steps."
  5. instruktion: Send the task. | mål: Send | kvittering: It took longer, and the answer compares price, delivery and terms one by one. | fejlklik: New chat: You already have a new conversation. Send the task. | hint: after 2 wrong clicks, no highlighting: "Send is next to the message box."
- Miwas afrunding: Same task, two answers. The thorough one weighed price, delivery and terms against each other. Now you know when to ask it to think it through.

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-1`: when to go quick, when to go thorough, and the difference between model and thoroughness.

## Miwas afrunding
Quick for simple things, thorough for hard things. When the customer writes again, you'll need the same files and the same explanation one more time. Next time you'll keep it all in one place.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The slider's steps and placement, the Think button on Free and Go, and the rule that ChatGPT doesn't step up on its own.
- Kilde til fakta: OpenAI's help page "GPT-6 and other models in ChatGPT", seen December 14, 2026, quoted in the specification; ChatGPT on the web with a Go account, seen December 12, 2026 (Think). Old lesson 1.3 and the step list in `klik-selv.md` (changed from Think to the slider). The old exercises "choose the best" and "free task" were removed, because the curriculum map gives the lesson a click-through exercise and a quiz.

---

# Lektion 2.2: Keep your work together in a project

- id: chatgpt-2-2
- Modul: 2 · Features
- Niveau: 2
- Måltype: Operation + writing
- Hjælp: Vist
- Kæde: Projects
- Læringsmål (én sætning): You can create a project with its own instructions and files for a task that comes back, and test whether it answers correctly without any explanation.
- Rytme: dobbelt øvelse
- Plankrav hos OpenAI: Plan: All. TJEK: limits on files and projects on Free.
- Status hos OpenAI: Projects are available on all plans; the project's instructions apply only inside the project and take priority over your own; links to Google Drive and Slack can be used as sources (OpenAI's help page "Projects in ChatGPT", seen December 14, 2026). The "Create project" dialog seen on the web on December 12, 2026. Project settings and Sources from the finished video `mfv-chatgpt-4-3`. TJEK: how to save an answer as a source in the project. TJEK: English label "Sources" not verified.
- Anslået tid: 10 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: What do you almost always have to dig out when you work on {opgave_1}, {fornavn}? At Nordlys, a complaint from Bølgegrøn Kaffe starts with the same files and the same explanation every time. That's what a project is for.
- Fallback: Every time Bølgegrøn Kaffe writes, Kim digs out the same files and gives ChatGPT the same explanation. That's what a project is for.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): A project is a folder for one task or one topic, with its own files, its own instructions and its own conversations. For a single email, a chat is enough. Kim writes with Bølgegrøn Kaffe every week, and then it's nice to be able to find both the files and the reply you worked on last time. That's a project.

  You create a project with the plus next to Projects in the sidebar. Three things apply only inside the project:

  - **Its own instructions.** They are under Project settings. Write what is special about the task: "We always reply within 24 hours and never offer a discount without approval." They apply only in the project and take priority over your own instructions.
  - **Its own files.** Add the contract and your guidelines under Sources once, and every conversation in the project can use them. Choose the documents you usually look things up in. You can also add links to Google Drive and Slack and save a good answer as a source.
  - **Its own conversations.** Everything about the task is in one place, and ChatGPT can build on what you've talked about before in the project.

  Make a project when two of these three things fit the task:

  - It comes back.
  - It uses the same files.
  - It needs a specific tone or specific rules.

  Test the project: Start a new chat in the project and ask a short question without explaining anything. If it answers in the right tone and with knowledge from the files, it works.

  Only add files you're allowed to share on the account you're using. A customer project belongs on your work account.
- Video, titel: Keep the work together in a project
- Video, længde: 1:40
- Video, manuskript:
  1. Skærm: Kim starts three chats in a row and types the same explanation about Bølgegrøn Kaffe in each one.
     Speak: "Some tasks come back week after week, and every time ChatGPT needs the same files and the same explanation. That's what a project is for."
  2. Skærm: The plus next to Projects in the sidebar lights up. The "Create project" dialog opens, and Kim types "Complaints, Bølgegrøn Kaffe".
     Speak: "A project is a folder for one task or one topic. You create it with the plus next to Projects. Give it a name that says what it's for."
  3. Skærm: The project page. Project settings opens, and Kim types: "We always reply within 24 hours and never offer a discount without approval."
     Speak: "Three things apply only inside the project. The first is its own instructions. They apply only here and take priority over your own."
  4. Skærm: Sources opens. Kim adds the customer service FAQ and the tone guide.
     Speak: "The second is its own files. Add them under Sources once. Then every conversation in the project can use them."
  5. Skærm: The list of the project's conversations.
     Speak: "The third is its own conversations. Everything about the task is in one place."
  6. Skærm: Three lines appear and get a check mark: "Comes back", "Same files", "Specific rules".
     Speak: "Make a project when two of the three fit. A single email doesn't need a project. A customer you write to every week does."
  7. Skærm: New chat in the project. Kim types: "The customer asks whether they can get a discount on the next delivery. Write a reply." The answer doesn't promise a discount and says 24 hours.
     Speak: "Test it. Ask a question without explaining anything. If it answers in the right tone and with knowledge from the files, it works."
  8. Skærm: The Share button on the project page. The text "Next time: Share a project with your team" is next to it. (Teaser, 6 sec.)
     Speak: "That's all for Keep the work together in a project. On the next page, you get to try it yourself. And when you get to Collaboration, you'll start right here."

## KLIK SELV
- Skærme: sidebar with Projects and the plus "New project", the "Create project" dialog with three name suggestions, the project page with Sources and Project settings, a file picker with Nordlys' files, a new chat in the project.
- Hjælp: Vist. Highlighting and hints from the start.
- Sammenhæng: Steps 1–6 come before the text box and end in the field for the project's instructions. The text box is where you write them. Step 7 comes after the text box.
- Miwas indledning: Create Kim's project for complaints from Bølgegrøn Kaffe.
- Trin:
  1. instruktion: Make a new project. | mål: The plus next to Projects (New project) | kvittering: Good. | fejlklik: New chat: That's a regular conversation. You're looking for Projects. | hint: The plus next to Projects lights up
  2. instruktion: Give the project a name that says what it's about. Choose the suggestion that fits best. | mål: "Complaints, Bølgegrøn Kaffe" | kvittering: Yes. A name you can find again. | fejlklik: "Project 1": In a month, that won't tell you anything. | hint: The right name lights up
  3. instruktion: Create the project. | mål: Create project | kvittering: The project has been created. | fejlklik: Close: Then the project isn't created. | hint: Create project lights up
  4. instruktion: Add a file that every conversation in the project should use. | mål: Sources → Add | kvittering: Now you can choose the file. | fejlklik: Project settings: That's where you write instructions. Files are under Sources. | hint: Sources lights up
  5. instruktion: Choose the file that says how you reply to customers. | mål: Customer service FAQ | kvittering: Every conversation in the project can use it now. | fejlklik: Price list 2027 draft: It's confidential and doesn't belong in a customer project. | hint: Customer service FAQ lights up
  6. instruktion: Open the project's instructions. | mål: Project settings | kvittering: This is where you write what is special about the task. Now it's your turn. | fejlklik: Sources: Those are the project's files. The instructions are under Project settings. | hint: Project settings lights up
  7. instruktion: Start a new conversation inside the project. | mål: New chat in the project | kvittering: Ask a question without explaining anything, and see whether the answer uses the file and your instructions. | fejlklik: New chat in the sidebar: It's outside the project. | hint: The button in the project lights up
- Miwas afrunding: The project is ready. The FAQ and the instructions will be there the next time the customer writes.

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, solution (Vist)
- Opgave, egen opgave (med pladsholdere): Choose a task within {opgave_1} that comes back. Write the project's instructions, and write which files should be in it. Then ask a short question in the project without repeating the background, and fix the instructions if the answer doesn't fit. Don't include names, personal data or confidential figures.
- Opgave, egen opgave (fallback): Choose a task from your work that comes back. Write the project's instructions, and write which files should be in it. Then ask a short question in the project without repeating the background, and fix the instructions if the answer doesn't fit. Don't include names, personal data or confidential figures.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Write the instructions for the project "Complaints, Bølgegrøn Kaffe", and choose the relevant files from Nordlys. Then ask a new question about the customer without retelling the case, and fix the instructions if the tone is off.
- Opgave, rollevariant salg: Build a project for quotes to Kragsø Vin: Write the instructions, and choose the files. Try it out with a question about a quote for warehouse space, and fix the instructions if the answer doesn't fit.
- Opgave, rollevariant marketing: Build a project for Nordlys' monthly newsletter: Write the instructions, and choose the files. Try it out with a question about a section for December, and fix the instructions if the tone is off.
- Opgave, rollevariant økonomi: Build a project for the monthly budget follow-up: Write the instructions, and choose the files. Try it out with a question about this year's biggest variance, and fix the instructions if the answer doesn't fit.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): The project from the click-through exercise. Nordlys' files: `faq-kundeservice.md`, `tone-of-voice-nordlys.md`, `standardkontrakt-3pl.md`, `prisliste-2026.csv`, `nyhedsbrev-oktober-kladde.md` and Budget 2026. TJEK: that the practice environment uses the project's instructions and files in a new chat in the project.
- Kriterier:
  1. id: instruktioner | beskrivelse: Writes instructions that are specific to the task, such as tone, rules or a fixed format.
  2. id: materiale | beskrivelse: States which files or what material belongs to the project.
  3. id: afproevet | beskrivelse: Asks a new question without repeating the background and judges whether the answer fits.
  4. id: brugbart | beskrivelse: The answer to the test question can be used without major rewriting, possibly after one fix to the instructions.
- Hint 1: What do you explain to ChatGPT every single time you work on this task? That's the project's instructions.
- Hint 2: Write three things: what the project is for, which rules and which tone apply, and which files it needs. Test with a short question.
- Hint 3 (eksempel på god løsning): "Project: Complaints from regular customers. Instructions: Always reply politely and specifically. Start by apologizing, briefly explain what happened, and end with what we'll do now. Never promise compensation before I have approved it. 150 words at most. Files: the standard contract, the customer service FAQ and the tone guide." Then: "The customer asks when they'll hear from us again. Write a reply." Then: "The reply promised a date. I'm adding: Never promise a date I haven't mentioned myself."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: like hint 3
- Testeksempel, svag besvarelse: "Make a project about complaints." No instructions, no test.

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-2`: what applies only inside the project, when to make one, and where to put a customer's files.

## Miwas afrunding
Your recurring task now has its own place, and the files are in the project. A free slot for a customer meeting is something you'll have to find somewhere else. Next time, ChatGPT gets access to your calendar, your email and your files.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Limits on files and projects per plan, the names Project settings and Sources, and how to save an answer as a source. The finished video `mfv-chatgpt-4-3` says "On Free, a project can hold five files". That isn't in the text until it has been checked.
- Kilde til fakta: OpenAI's help page "Projects in ChatGPT", seen December 14, 2026, quoted in the specification; ChatGPT on the web, seen December 12, 2026 (Create project); the finished video `mfv-chatgpt-4-3`. Old lesson 4.3 and the step list in `klik-selv.md` (changed to the Danish button names and Nordlys' real files).

---

# Lektion 2.3: Connect email, calendar and files

- id: chatgpt-2-3
- Modul: 2 · Features
- Niveau: 2
- Måltype: Operation
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): You can connect a plugin, decide what ChatGPT may read and change, and give it a first task that fits the access.
- Rytme: kort
- Plankrav hos OpenAI: Plan: All. TJEK: which plugins Free has.
- Status hos OpenAI: Plugins in the sidebar, the Plugins and Skills tabs and the search box seen on the web on December 12, 2026. "Install plugin", Read and Write, Settings → Plugins → Permissions and "Allow read tools" from the finished video `mfv-chatgpt-5-1` (OpenAI's help pages on managing app permissions and on linking and managing app accounts, December 2026). A plugin can contain connected apps, skills or both; some are verified by OpenAI (help page "Plugins in ChatGPT", seen December 14, 2026). TJEK: when ChatGPT asks before it uses a plugin, and whether you can send email on Free. TJEK: English labels "Search plugins", "Install plugin", "Integrations", "Permissions", "Allow read tools", "Allow all tools" and "Disconnect" not verified.
- Anslået tid: 9 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: You need to find time for a meeting with Bølgegrøn Kaffe, {fornavn}. Until now, you've carried things over to ChatGPT yourself. How much does it really need to be able to do in your calendar to help you?
- Fallback: You need to find time for a meeting with Bølgegrøn Kaffe. Until now, you've carried things over to ChatGPT yourself. How much does it really need to be able to do in your calendar to help you?

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A plugin is a program you connect to ChatGPT, such as your email, your calendar or your shared drive. Then ChatGPT can find and use what you would otherwise have to copy in. For example, it can look for a free meeting time while you stay in the chat.

  You find them under Plugins in the sidebar. A plugin can contain two things: an app, which gives access to your data, and a skill, which is a set way of doing a task.

  When you open the app in a plugin, you see what it can do:

  - **Read** is what it can read and search. It can find a free meeting time.
  - **Write** is what it can create, change and delete. It can book the meeting and send the invitation.

  Once you have installed the plugin, you decide under Settings → Plugins → Permissions what ChatGPT may do without asking:

  - **Start with read access.** Choose Allow read tools. Then it reads without asking, but asks before it changes anything. Most tasks don't need more, and you can always decide on more access later.
  - **Avoid Allow all tools.** Then it does things without asking you first.

  Check who is behind a plugin before you install it. Some are marked as verified by OpenAI.

  You use the plugin by typing @ in the message box and choosing it.

  Anything that sends must go past you. Ask for a draft, and write "Don't send anything until I have approved it". Check three things before you say yes: who gets it, what it promises, and what is attached. Is there an internal file the customer shouldn't have, for example? A sent email is sent.

  On a work account, an administrator decides which plugins are allowed. If you can't see a plugin, ask IT.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: sidebar with Plugins, the Plugins page with the search box "Search plugins", the plugin page for Google Calendar with the app and its Read and Write tools, the "Install plugin" button, Settings with Plugins under Integrations, the app's page with Permissions, the message box with the @ menu and three ready-made prompts. Must match the finished exercise "Connect a plugin" (11 steps). TJEK: that the steps below are the same as in the finished exercise. Google's own sign-in screen isn't shown.
- Hjælp: Vist. Highlighting and hints from the start.
- Miwas indledning: Kim needs to find a meeting time with Bølgegrøn Kaffe. You'll connect Nordlys' calendar and let ChatGPT read it.
- Trin:
  1. instruktion: Find the place where you connect other programs. | mål: Plugins in the sidebar | kvittering: All the plugins are here. | fejlklik: Library: That's your files and images. You're looking for Plugins. | hint: Plugins lights up
  2. instruktion: Find the calendar. The search word is ready. | mål: Search plugins → Google Calendar | kvittering: There it is. | fejlklik: Gmail: That's the email. You need the calendar. | hint: The search box lights up
  3. instruktion: See what the plugin contains. | mål: The Google Calendar app in the plugin | kvittering: Here you see what the app can read and what it can change. | fejlklik: Install plugin: First see what it can do. | hint: The app lights up
  4. instruktion: Find what the app can change. | mål: Write | kvittering: Right. Write is what it can create, change and delete. Read is what it can read. | fejlklik: Read: That's what it can read. You're looking for what it can change. | hint: Write lights up
  5. instruktion: Install the plugin. | mål: Install plugin | kvittering: Installed. Kim has signed in with Nordlys' Google account. | fejlklik: Close: Then it isn't installed. | hint: Install plugin lights up
  6. instruktion: Now you decide what ChatGPT may do. Open the settings. | mål: Kim Lund → Settings | kvittering: Good. | fejlklik: Plugins in the sidebar: That's where you find new plugins. The permissions are in the settings. | hint: Kim Lund lights up
  7. instruktion: Find your plugins in the settings. | mål: Plugins (under Integrations) | kvittering: Here are the plugins you've installed. | fejlklik: Data controls: That's about training. You're looking for Plugins. | hint: Plugins lights up
  8. instruktion: Open the calendar. | mål: Google Calendar | kvittering: Yes. | fejlklik: Another plugin: You need the calendar. | hint: Google Calendar lights up
  9. instruktion: Find the place where you decide what it may do. | mål: Permissions | kvittering: This is where you choose access. | fejlklik: Disconnect: Then you remove the plugin again. | hint: Permissions lights up
  10. instruktion: Let ChatGPT read without asking, but ask before it changes anything. | mål: Allow read tools | kvittering: Selected. It reads on its own and asks before it changes anything. | fejlklik: Allow all tools: Then it also changes things without asking you first. | hint: Allow read tools lights up
  11. instruktion: Back in the chat. Type @, choose Google Calendar, and choose the first task that fits read access. | mål: "Find three free 45-minute slots in my calendar next week between 9 a.m. and 3 p.m. Only read, don't create anything." | kvittering: The answer suggests three times based on the calendar. You book the meeting yourself. | fejlklik: "Book a meeting with the customer on Thursday at 10 a.m., and send the invitation.": That needs ChatGPT to change and send things. Start by letting it read. "Clean up my calendar, and delete what isn't important.": Then you let ChatGPT decide on its own what to delete. | hint: The right prompt lights up
- Miwas afrunding: You gave it access to find free times and let it look first. You're still the one who books the meeting.

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-3`: what a plugin is, what must always go past you, and who decides on a work account.

## Miwas afrunding
You've found time in the calendar, and ChatGPT only got read access. While we wait for the meeting, we'll tackle what comes up in almost every complaint case. Next time you'll build your own version of ChatGPT for it.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The word plugin (previously called apps and connectors), where the permissions are, the names Read, Write, "Allow read tools" and "Allow all tools", which plugins Free has, and whether you can send email on Free.
- Kilde til fakta: ChatGPT on the web, seen December 12, 2026; the finished video `mfv-chatgpt-5-1` (screens from chatgpt.com and OpenAI's help pages); OpenAI's help page "Plugins in ChatGPT", seen December 14, 2026, quoted in the specification. Old lesson 5.1 (the three prompts are now step 11) and the last lines from old 5.2 "Let ChatGPT send your emails".

---

# Lektion 2.4: Build your own GPT

- id: chatgpt-2-4
- Modul: 2 · Features
- Niveau: 2
- Måltype: Operation + writing
- Hjælp: Vist
- Kæde: Agents
- Læringsmål (én sætning): You have built a GPT for a task you do often, and you know when a GPT is enough and when it should be a skill.
- Rytme: dobbelt øvelse
- Plankrav hos OpenAI: Plan: Plus to build. On Free and Go, the learner practices in the practice copy. TJEK: whether Free and Go can use other people's GPTs.
- Status hos OpenAI: Custom GPTs are listed under Plus on the pricing page; scheduled tasks don't work in GPTs; OpenAI has said that GPTs will keep existing and can later be turned into agents in the workspace (OpenAI's pricing page and help pages, seen December 14, 2026). TJEK: where you create a GPT in the app today, what the fields are called, and what the sharing options are called. The screen hasn't been seen since November.
- Anslået tid: 10 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Think of {opgave_1}, {fornavn}. If a new colleague had to do the first draft every time, what would you tell them on their first day? Now you'll give that to a set helper.
- Fallback: Imagine a colleague has to write the first draft of the reply to every new complaint. What would you tell them before the first email arrived? Now you'll give that to a set helper.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): A GPT is your own version of ChatGPT with set instructions and files. You can open it again and again and share it with others.

  You use it for a task you often do the same way, when you don't have access to skills. At Nordlys, Kim collects what Kim usually says about a good complaint reply. It's what everyone on Plus can build in their own account. If you don't have Plus, you practice here on the platform.

  A GPT has three parts:

  - **What it should do, and for whom.** "You write first drafts of replies to complaints from business customers at a logistics company."
  - **How it should answer.** "Polite and specific. Apologize once. 150 words at most. Never promise compensation."
  - **Which files it should build on.** The customer service FAQ and the tone guide.

  Three things look alike:

  - **A project** is a folder for one topic, such as one customer like Bølgegrøn Kaffe.
  - **A GPT** is a set helper for one kind of task, such as complaint replies, no matter which customer wrote.
  - **A skill** is a workflow that ChatGPT brings up on its own when the task fits. It requires Business or Enterprise.

  Test your GPT with three different tasks before you share it. Never put customer data in the files, and check who can open it. Start with only you.

  Scheduled tasks don't work in a GPT.
- Video, titel: Build your own GPT
- Video, længde: 1:50
- Video, manuskript:
  1. Skærm: Kim opens ChatGPT with a new complaint from a business customer.
     Speak: "A GPT is your own version of ChatGPT with set instructions and files. You use it for a task you often do the same way. Kim answers complaints every week, so Kim builds a GPT for that."
  2. Skærm: Kim opens GPTs and chooses to create a new one. (TJEK: placement and button names.)
     Speak: "You create it under GPTs. That requires Plus."
  3. Skærm: The name field. Kim types "Complaint reply drafts".
     Speak: "Give it a name that says what it's for."
  4. Skærm: The instructions field. Two short paragraphs are typed in.
     Speak: "Write what it should do and for whom. And how it should answer: tone, length and what it must never promise."
  5. Skærm: Kim adds the customer service FAQ and the tone guide. The CRM export stays where it is.
     Speak: "Add the files it should build on. Never customer data."
  6. Skærm: The preview window next to it. Kim sends three different complaints one at a time and fixes one line in the instructions.
     Speak: "Test it with three different tasks before you share it. Fix the line that doesn't work."
  7. Skærm: The sharing option. Kim chooses that only Kim can open it. (TJEK: the name of the option.)
     Speak: "Check who can open it. Start with only you."
  8. Skærm: A line with the text "Next time in Skills and agents: Build an agent for the team" above the GPT's page. (Teaser, 7 sec.)
     Speak: "That's all for Build your own GPT. On the next page, you get to try it yourself. Later in the course, you'll start from here when you build an agent for the whole team."

## KLIK SELV
- Skærme: sidebar, the GPTs page with the button to create a new one, the editor with the name, instructions and files fields, a file picker with Nordlys' files, sharing options. TJEK: all screens. They must be built to match the real editor once it has been seen.
- Hjælp: Vist. Highlighting and hints from the start.
- Sammenhæng: The click-through exercise shows the places with ready-made text. The text box afterwards is where you write your own instructions.
- Miwas indledning: Build Kim's GPT for first drafts of complaint replies. I'll give you one thing at a time.
- Trin:
  1. instruktion: Find the place where your GPTs are. | mål: GPTs (TJEK placement) | kvittering: Here are the GPTs you've built and used. | fejlklik: Projects: A project is a folder for one topic. You need to build a set helper. | hint: GPTs lights up
  2. instruktion: Create a new GPT. | mål: Create (TJEK the button's name) | kvittering: The editor is open. | fejlklik: An existing GPT: That just opens it. You need to make a new one. | hint: Create lights up
  3. instruktion: Give it a name that says what it's for. Choose the suggestion that fits best. | mål: "Complaint reply drafts" | kvittering: A name you and your colleagues understand. | fejlklik: "My GPT": It doesn't say what it's for. | hint: The right name lights up
  4. instruktion: The instructions are ready. Put them in the right field. | mål: The instructions field | kvittering: The instructions are in. | fejlklik: Description: It tells others what the GPT is. The instructions are for the GPT itself. (TJEK the field's name) | hint: The field lights up
  5. instruktion: Add the file that says how you reply to customers. | mål: Customer service FAQ | kvittering: Now it builds on your own replies. | fejlklik: CRM export: It contains customer data. Never put customer data in a GPT. | hint: Customer service FAQ lights up
  6. instruktion: Choose who can open it. Start carefully. | mål: Only me (TJEK the name) | kvittering: Saved. Only you can open it until you've tested it. | fejlklik: Anyone with the link: Then others can open it before you've tested it. | hint: Only me lights up
- Miwas afrunding: The GPT is saved, and only you can open it until it has been tested. Now you'll write the instructions for your own.

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, solution (Vist)
- Opgave, egen opgave (med pladsholdere): You spend time on {opgave_1}. Write the instructions for a GPT that helps you with it, in three parts: what it should do and for whom, how it should answer, and which files it should build on. Test it on one task. Don't include names or confidential figures.
- Opgave, egen opgave (fallback): Choose a task you often do the same way. Write the instructions for a GPT that helps you with it, in three parts: what it should do and for whom, how it should answer, and which files it should build on. Test it on one task. Don't include names or confidential figures.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Write the instructions for Kim's GPT, which makes first drafts of replies to complaints from business customers like Bølgegrøn Kaffe. Who does it write to, how should the reply sound, and which files should it use? Test it on the complaint about three late deliveries.
- Opgave, rollevariant salg: Write the instructions for a GPT that writes first drafts of quotes for warehouse space based on the 2026 price list. Test it on a quote for Kragsø Vin.
- Opgave, rollevariant marketing: Write the instructions for a GPT that writes LinkedIn posts in Nordlys' tone. Test it on a post about the Christmas deadlines.
- Opgave, rollevariant økonomi: Write the instructions for a GPT that explains budget variances to management in 100 words at most. Test it on the variance in 'Revenue, warehouse'.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Nordlys' files: `faq-kundeservice.md`, `tone-of-voice-nordlys.md`, `prisliste-2026.csv` and Budget 2026. TJEK: whether the practice environment can run a GPT with the learner's instructions. If it can't, the learner writes the instructions as the first message and tests in the same chat.
- Kriterier:
  1. id: opgave_modtager | beskrivelse: Says what the GPT should do, and for whom.
  2. id: svarform | beskrivelse: Says how it should answer, such as tone, length or what it must not promise.
  3. id: filer | beskrivelse: Points to the files it should build on.
  4. id: intet_fortroligt | beskrivelse: Instructions and files contain no names, customer data or confidential figures. | skal: ja
- Hint 1: What would you tell a new colleague who was taking over the task? That's the instructions.
- Hint 2: Write three short paragraphs with the headings "Task", "How you answer" and "Files".
- Hint 3 (eksempel på god løsning): "Task: You write first drafts of replies to complaints from business customers at a logistics company. A customer service employee reads the draft before it's sent. How you answer: Polite and specific. Apologize once. Briefly explain the cause, and say what we'll do now. Never promise compensation or dates. 150 words at most. Files: Build on the customer service FAQ and the tone guide. If the answer isn't in the files, say so."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: like hint 3
- Testeksempel, svag besvarelse: "You are a helpful assistant who answers complaints. Use the customer list."

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-4`: the difference between a project, a GPT and a skill, the three parts, and what you check before you share.

## Miwas afrunding
You've described what a complaint reply should contain, and you have a set helper for it. Later you'll build an agent the whole team can use. If it's mostly the order of the steps you want to save, bring up one of your good chats. Next time you'll save it as a skill.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Where you create a GPT, the names of the fields, the sharing options, the plan requirement, and OpenAI's plan to turn GPTs into agents in the workspace.
- Kilde til fakta: OpenAI's pricing page and help pages, seen December 14, 2026, quoted in the specification. New lesson. The whole click-through exercise is TJEK.

---

# Lektion 2.5: Build your first skill

- id: chatgpt-2-5
- Modul: 2 · Features
- Niveau: 2
- Måltype: Operation + writing
- Hjælp: Vist
- Kæde: Skills
- Læringsmål (én sætning): You have described a task you do often as a skill with the four parts, and you have tested it on a new example.
- Rytme: dobbelt øvelse
- Plankrav hos OpenAI: Plan: Business and Enterprise. On Free, Go and Plus, everything happens in the practice copy. TJEK: whether Plus has gotten skills.
- Status hos OpenAI: Skills are available on Business, Enterprise and Edu, are under Plugins on the Skills tab, can be made by chatting, in an editor or by uploading a file, and your own skills don't automatically carry over between the desktop app and the web (OpenAI's help page "Skills in ChatGPT", seen December 14, 2026). The Skills tab seen on the web on December 12, 2026. The Add button from the finished video `mfv-chatgpt-7-1`. TJEK: what the three options under Add are called. TJEK: English labels "Add" and "Install" not verified.
- Anslået tid: 10 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Which steps come up again and again when you work on {opgave_1}, {fornavn}? Think of a time you were happy with the result. Now you'll save that approach, so you don't have to explain it again.
- Fallback: Think of a complaint reply you'd like to write again. This time, we'll look at how you got there. Now you'll save that approach, so you don't have to explain it again.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Skills are available on Business and Enterprise. If you have Free, Go or Plus, you practice here on the platform.

  A skill is a saved workflow that ChatGPT can use again. It's for a task you have done at least three times the same way, and that should look the same every time. Then you already have a small recipe. The long explanation is in the Understand AI lesson "Understand what a skill is".

  Tell it four things:

  - **When to use it.** "When I need to reply to a complaint from a business customer."
  - **What it needs.** "The customer's message and what actually happened."
  - **Which steps to take.** "Apologize. Briefly explain the cause. Say what we'll do now. Don't promise compensation."
  - **What the result should look like.** "150 words at most, polite tone, no jargon."

  The fastest way: Do the task well in a chat, and ask ChatGPT to make a skill from the conversation. You can also start under Plugins → Skills → Add and make it by chatting, in an editor or by uploading a file.

  Always test it on a new example, not the one it was made from. If the result doesn't fit, find the step that went wrong, and fix it.

  Never put customer names or anything else confidential in a skill. It may get shared.

  Your skill doesn't automatically carry over between the desktop app and the web.
- Video, titel: Build your first skill
- Video, længde: 1:40
- Video, manuskript:
  1. Skærm: Kim on Nordlys' Business account. A chat where Kim has just replied well to a complaint.
     Speak: "A skill is a saved workflow. It tells ChatGPT how to do a certain kind of task, step by step and in the same format every time. Skills are available on Business and Enterprise."
  2. Skærm: Three lines slide in: "Your instructions: everything you do", "Project: one customer", "Skill: one kind of task, across everything".
     Speak: "Your instructions apply to everything you do. A project keeps one customer together. A skill can be used across conversations and projects, and it can be shared."
  3. Skærm: Kim types in the same chat: "Make a skill from the way we just replied to the complaint."
     Speak: "Make a skill when you have done the task at least three times the same way. The fastest way is to ask ChatGPT to make it from a conversation where the task was done well."
  4. Skærm: ChatGPT shows the skill with four headings: When, Needs, Steps, Result. Kim clicks Install.
     Speak: "It needs four things: when to use it, what it needs, the steps, and what the result looks like."
  5. Skærm: Plugins → the Skills tab. The new skill is in the list. Add lights up.
     Speak: "Your skills are under Plugins, on the Skills tab. Under Add, you can also make one by chatting or in an editor."
  6. Skærm: Kim sends a new complaint from another customer. The answer forgets to say when the customer will hear from Nordlys. Kim fixes step three.
     Speak: "Always test it on a new example. If something goes wrong, fix the step that went wrong."
  7. Skærm: A customer name in the skill is crossed out.
     Speak: "Never put customer names in a skill. It may get shared."
  8. Skærm: The Skills tab with the filters for your own and shared skills. The text "Next time: Use a skill" is above it. (Teaser, 6 sec.)
     Speak: "That's all for Build your first skill. On the next page, you get to try it yourself. And next time, you'll start right here, on the Skills tab."

## KLIK SELV
- Skærme: ChatGPT with Kim Lund on Nordlys' Business account, the Plugins page with the Plugins and Skills tabs, the Add menu with three options, a chat where the skill is made, three ready-made descriptions of the task, the skill with the Install button.
- Hjælp: Vist. Highlighting and hints from the start.
- Miwas indledning: Build Kim's skill for complaint replies. It's made by chatting.
- Trin:
  1. instruktion: Find the place where skills are. | mål: Plugins in the sidebar | kvittering: Good. | fejlklik: Library: That's your files and images. Skills are under Plugins. | hint: Plugins lights up
  2. instruktion: Open the skills tab. | mål: Skills | kvittering: Here are your skills and the ones others have shared with you. | fejlklik: The Plugins tab: It shows programs you can connect. You're looking for Skills. | hint: The Skills tab lights up
  3. instruktion: Make a new skill. | mål: Add | kvittering: You can make one by chatting, in an editor or by uploading a file. | fejlklik: A skill in the list: That just opens it. You need to make a new one. | hint: Add lights up
  4. instruktion: Choose to make it by chatting with ChatGPT. | mål: Create in a chat (TJEK the English name) | kvittering: A chat opens where you describe the task. | fejlklik: Upload file: You don't have a file. Make it by chatting. | hint: The option lights up
  5. instruktion: Describe the task. Choose the description that is precise enough for a skill. | mål: "When a business customer complains about a delivery: Apologize specifically, explain the cause in one sentence, say what we'll do now and when the customer will hear from us. Don't promise compensation. 150 words at most." | kvittering: It has when, steps and format. The skill will be written from it. | fejlklik: "Make a skill that replies well to complaints.": It says neither when, which steps nor what the reply should look like. | hint: The right description lights up
  6. instruktion: ChatGPT has written the skill. Install it. | mål: Install | kvittering: Installed. It's now on the Skills tab. | fejlklik: Share: Test it before you share it. | hint: Install lights up
- Miwas afrunding: The skill is installed. Now you'll write the four things for your own.

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, solution (Vist)
- Opgave, egen opgave (med pladsholdere): Choose a task within {opgave_1} that you do the same way every time. Describe it as a skill with the four parts. Test it on a new example, and fix at least one step afterwards. Don't include names, personal data or confidential figures.
- Opgave, egen opgave (fallback): Choose a task from your work that you do the same way every time. Describe it as a skill with the four parts. Test it on a new example, and fix at least one step afterwards. Don't include names, personal data or confidential figures.
- Opgave, eksempel-case (Bølgegrøn Kaffe): The reply to Bølgegrøn Kaffe is ready, and Kim wants to save the approach. Describe a skill for complaint replies with the four parts, so it can be used for other complaints. Test it on a new complaint from another customer, and fix at least one step based on the result.
- Opgave, rollevariant salg: Describe a skill for following up after a sales meeting with the four parts. Test it on a meeting with Kragsø Vin about warehouse space, and fix at least one step.
- Opgave, rollevariant marketing: Describe a skill for LinkedIn posts in Nordlys' tone with the four parts. Test it on a post about the Christmas deadlines, and fix at least one step.
- Opgave, rollevariant økonomi: Describe a skill for the monthly explanation of budget variances with the four parts. Test it on Budget 2026, and fix at least one step.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): A new, short complaint from a made-up customer for testing: "Hi. Our pallet storage was invoiced twice in October. This is the second time this year. What's going on?" (new text in the practice environment). TJEK: whether the practice environment can save and run a skill. If it can't, the learner writes the skill in the chat and asks ChatGPT to follow it on the new example.
- Kriterier:
  1. id: hvornaar | beskrivelse: States what kind of task the skill is for.
  2. id: trin_format | beskrivelse: Describes the steps and a fixed format for the result.
  3. id: nyt_eksempel | beskrivelse: Tests the skill on a different example than the one it was written from, and fixes at least one step.
  4. id: kan_deles | beskrivelse: The skill contains no names or confidential information. | skal: ja
- Hint 1: Which steps do you take every time, without thinking about it? Write them in order.
- Hint 2: Use the four headings: when, what it needs, the steps, the format. Test with an example you haven't used before.
- Hint 3 (eksempel på god løsning): "Skill: Reply to a complaint from a business customer. Used when a customer complains about a delivery. Needs: the customer's message and what actually happened. Steps: 1. Apologize specifically. 2. Explain the cause in one sentence. 3. Write what we'll do now and when the customer will hear from us. 4. Don't promise compensation. Format: 150 words at most, polite, no jargon." Then a test with a new complaint. Then: "The reply forgot to say when the customer will hear from us. I'm changing step 3 to: Always write when the customer will hear from us. Only use a date I have confirmed, and ask me if it's missing."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: like hint 3
- Testeksempel, svag besvarelse: "Make a skill that replies well to complaints from Bølgegrøn Kaffe."

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-5`: when a task is ready to become a skill, the fastest way to make one, and what must never be in it.

## Miwas afrunding
Now you have your own way of handling a complaint, saved and tested. Customer service has shared one too. Next time you'll use both.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The plan requirement (TJEK for Plus), the names of the options under Add, and whether skills carry over between desktop and web. The four parts and the rule about testing on a new example don't go out of date.
- Kilde til fakta: OpenAI's help page "Skills in ChatGPT", seen December 14, 2026, quoted in the specification; ChatGPT on the web, seen December 12, 2026 (the Skills tab); the finished video `mfv-chatgpt-7-1`. Old lesson 7.1 "Save a workflow as a skill" (exercise, criteria and hints are kept; criterion 4 is now a must-pass criterion).

---

# Lektion 2.6: Use a skill

- id: chatgpt-2-6
- Modul: 2 · Features
- Niveau: 2
- Måltype: Operation
- Hjælp: Støttet
- Kæde: Skills
- Læringsmål (én sætning): You can use your own skill and a shared skill, and see that ChatGPT uses it.
- Rytme: kort
- Plankrav hos OpenAI: Plan: Business and Enterprise. TJEK. On Free, Go and Plus, everything happens in the practice copy.
- Status hos OpenAI: ChatGPT uses a skill on its own when the task fits (OpenAI's help page "Skills in ChatGPT", seen December 14, 2026). TJEK: whether you can choose a skill directly in the message box, how you see that it has been used, and what the groups in the list are called (installed, created by you, shared with you, shared by the workspace).
- Anslået tid: 6 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Do you remember "Build your first skill", {fornavn}? Now there are several kinds of skills in the list. We'll find the one customer service has shared with you and try it on a complaint you know.
- Fallback: Do you remember "Build your first skill"? Now there are several kinds of skills in the list. We'll find the one customer service has shared with you and try it on a complaint you know.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Once you have a skill, ChatGPT brings it up on its own when the task fits. You get the same result every time without writing the prompt again. That's why the description of when to use it matters.

  You see your skills under Plugins, on the Skills tab. They are in four groups:

  - **Installed:** the skills ChatGPT can use for you now.
  - **Created by you:** the ones you built yourself.
  - **Shared with you:** the ones a colleague has shared with you.
  - **Shared by your workspace:** the ones the company has made available to everyone.

  You use a skill by giving ChatGPT a task that fits it. Write the task in your own words, as you usually do. If it fits the skill, ChatGPT uses it. Read the answer, and look for the steps you expected: Does it follow the skill's steps and format? If it doesn't, check that the skill is installed.

  If you get a skill from outside, read it before you install it. Check who made it and what it asks ChatGPT to do. Are there steps you would hesitate to ask a colleague to carry out? A skill is instructions, and ChatGPT follows them.

  Even when the structure fits, a date can be wrong. Compare with the customer's email before you send anything.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: ChatGPT with Kim Lund on Nordlys' Business account, the Plugins page with the Skills tab, the list with the groups, the shared skill "Reply to complaints" from customer service with the Install button, a new chat with the complaint from Bølgegrøn Kaffe ready in the message box, an answer that follows the skill's format.
- Hjælp: Støttet. Hint after 2 wrong clicks, no highlighting.
- Miwas indledning: Customer service has shared a skill for complaint replies with Kim. Find it, and use it on the complaint from Bølgegrøn Kaffe.
- Trin:
  1. instruktion: Find the place where your skills are. | mål: Plugins in the sidebar | kvittering: Good. | fejlklik: Projects: Projects are folders for a topic. Skills are somewhere else. | hint: after 2 wrong clicks, no highlighting: "The same place as in 'Build your first skill'."
  2. instruktion: Open the skills tab. | mål: Skills | kvittering: Here are your own and the ones others have shared. | fejlklik: The Plugins tab: It shows programs. You're looking for skills. | hint: after 2 wrong clicks, no highlighting: "There are two tabs at the top."
  3. instruktion: Find the skill that customer service has shared with you. | mål: Shared with you → Reply to complaints | kvittering: There it is. Shared by customer service. | fejlklik: Created by you: Those are your own. You're looking for one a colleague has shared. | hint: after 2 wrong clicks, no highlighting: "Look for the group with what others have shared with you."
  4. instruktion: Install it so ChatGPT can use it. | mål: Install | kvittering: Installed. | fejlklik: Share: You don't need to pass it on. You need to use it. | hint: after 2 wrong clicks, no highlighting: "It has to be installed before ChatGPT can use it."
  5. instruktion: Start a new chat, and send the complaint from Bølgegrøn Kaffe that's ready. | mål: New chat → Send | kvittering: The answer follows the skill's steps: it apologizes, explains, and says what happens now and when. | fejlklik: An old conversation: Start a new chat for the new complaint. | hint: after 2 wrong clicks, no highlighting: "New chat first, then Send."
- Miwas afrunding: ChatGPT found the skill on its own, and you can recognize the steps in the answer. Now you can judge whether the text fits the customer.

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-6`: where your skills are, who may have shared a skill with you, and what you check before you get one from outside.

## Miwas afrunding
Now you have both built and used a skill. Most of the complaint reply can be used, but one paragraph sounds like a letter from a government office. Next time you'll fix a long draft one paragraph at a time.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The names of the groups, whether you can choose a skill directly in the message box, and how the app shows that a skill has been used.
- Kilde til fakta: OpenAI's help page "Skills in ChatGPT", seen December 14, 2026, quoted in the specification. New lesson. **New file:** the shared skill "Reply to complaints" from customer service in the practice copy.

---

# Lektion 2.7: Write and edit long texts

- id: chatgpt-2-7
- Modul: 2 · Features
- Niveau: 2
- Måltype: Phrasing
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): You can get a long draft and fix it one section at a time instead of asking for a whole new text.
- Rytme: standard
- Plankrav hos OpenAI: Plan: All.
- Status hos OpenAI: Canvas no longer exists. Long answers come in a card called Writing, with buttons to copy and expand (seen on the web on December 12, 2026). TJEK: whether you can select text in the card and ask for a change only there, and whether the card keeps earlier versions. TJEK: English label "Writing" not verified (Danish UI "Skrivning").
- Anslået tid: 9 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: When you write to {modtagere}, {fornavn}, there's often a sentence you want to keep word for word. Now you'll get the rest fixed without losing it.
- Fallback: The first sentence in the reply to the customer is spot on. The next one is three lines long. Now you'll fix the one without losing the other.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Long answers come as a writing block you can edit. The app calls it Writing. You use it for texts longer than half a page: a reply to a complaint, a memo, a newsletter. The block can be expanded, so you can read and edit as in a document.

  The most important habit is to fix the text, not start over. If you ask for "a new version", you get a completely different text, and the good parts of the first draft disappear. So first find what you want to keep. If the opening is good, it shouldn't be rewritten just because the ending is unclear.

  Do this:

  1. Get a first draft.
  2. Read it, and find the one place that is weakest.
  3. Ask for a change only there: "Make the second paragraph shorter, and keep the rest unchanged."
  4. Read the paragraph in context, and repeat until the text is ready.

  Two things save time:

  - **Stop after three fixes.** If you need to fix more than that, the request wasn't good enough. Did you say what the customer was most unhappy about, for example? Then it's faster to start over with a better description.
  - **Fix the small things yourself.** You can type directly in the block. It's often faster to fix a word than to explain to ChatGPT which word to fix.

  Read the whole text before you send it. Check names, dates and promises. Has a new agreement slipped in while you fixed the language? How to check is in the Understand AI lesson "Check the work before you send it".
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, solution (Vist)
- Opgave, egen opgave (med pladsholdere): You mentioned {opgave_1}. Choose a longer text from that work that you need to write soon. Get a draft, and fix it at least twice, one place at a time. Say at least once what should stay unchanged. Remove names, personal data and confidential figures before you type.
- Opgave, egen opgave (fallback): Choose a longer text you need to write soon, such as an email, a memo or a guide. Get a draft, and fix it at least twice, one place at a time. Say at least once what should stay unchanged. Remove names, personal data and confidential figures before you type.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim needs to reply to the complaint from Bølgegrøn Kaffe. Ask for a draft of the reply, and fix it in at least two rounds, one place at a time. Write at least once what should stay unchanged. Finally, read the email the way the customer would read it.
- Opgave, rollevariant salg: You need to write a quote for warehouse space for Kragsø Vin. Get a draft based on the 2026 price list, and fix it at least twice, one place at a time. Say at least once what should stay unchanged.
- Opgave, rollevariant marketing: You need to finish the October newsletter. Attach the draft, get a new draft, and fix it at least twice, one place at a time. Say at least once what should stay unchanged.
- Opgave, rollevariant økonomi: You need to write half a page for management about why revenue is above budget. Get a draft based on Budget 2026, and fix it at least twice, one place at a time. Say at least once what should stay unchanged.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): The complaint from Bølgegrøn Kaffe in the practice environment's email. `prisliste-2026.csv`, `nyhedsbrev-oktober-kladde.md` and Budget 2026 for the role variants. TJEK: whether the practice environment shows long answers as a block that can be edited section by section.
- Kriterier:
  1. id: afgraenset_rettelse | beskrivelse: Asks for a change in a specific part of the text instead of asking for a whole new text.
  2. id: flere_runder | beskrivelse: Fixes the text at least twice.
  3. id: bevar_resten | beskrivelse: Says at least once what should stay as it is.
  4. id: brugbart | beskrivelse: The final text can be used without major rewriting.
- Hint 1: Read the draft. Which one place would you fix first if you were doing it yourself?
- Hint 2: Point to the place, and say what should happen to it: "Make the introduction shorter" or "Make the third paragraph more specific". Add "keep the rest".
- Hint 3 (eksempel på god løsning): First message: "Write a reply to a regular customer who is complaining about a late delivery. Apologize for the delay, briefly explain what went wrong, and describe what we're following up on. Polite tone, 200 words at most." Second: "Make the first paragraph shorter, and keep the rest unchanged." Third: "The last paragraph is too vague. Write that we're looking into the delay with the warehouse. Don't promise a new delivery date."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: like hint 3
- Testeksempel, svag besvarelse: "Write a reply to a complaint." Then: "Make a new version." Then: "Try again."

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-7`: how to fix one section without getting the whole text rewritten, when to start over, and what to check before you send.

## Miwas afrunding
You fixed the text instead of betting on a whole new one. The email is for the customer. At the next meeting, your colleagues need to hear what happened. Next time you'll explain it out loud instead of typing.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The name Writing, the block's buttons, selecting text, and versions. The workflow of fixing one place at a time doesn't go out of date.
- Kilde til fakta: ChatGPT on the web, seen December 12, 2026 (the Writing card); the specification for the ChatGPT course, December 14, 2026 (Canvas no longer exists). Old lesson 2.1 is kept.

---

# Lektion 2.8: Dictate instead of typing

- id: chatgpt-2-8
- Modul: 2 · Features
- Niveau: 2
- Måltype: Phrasing
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): You can dictate a long message with all the background you would otherwise skip, and you know when that's faster than typing.
- Rytme: standard
- Plankrav hos OpenAI: Plan: All.
- Status hos OpenAI: The microphone (Dictate) and the button to talk with ChatGPT (Start voice) seen in the message box on the web on December 12, 2026; the dictation itself couldn't be seen. OpenAI changed its voice feature around December 11, 2026. TJEK: the whole lesson against today's voice feature, including whether dictation has a time limit. TJEK: English label "Start voice" not verified (Danish UI "Start Stemme").
- Anslået tid: 9 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: If I were sitting next to you, {fornavn}, how would you explain the task with {opgave_1} to me? You'd say much more than you usually type. Now you'll talk to ChatGPT instead of typing.
- Fallback: Imagine you need to tell a colleague about the complaint from Bølgegrøn Kaffe. You'd say much more than you usually type. Now you'll talk to ChatGPT instead of typing.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): When you dictate, you talk, and ChatGPT writes it down as your message. You use it for long explanations, where you would otherwise write too little. A short message is faster to type.

  You talk faster than you type. That's why ChatGPT learns more when you dictate: the background, the caveats and the things you're unsure about. When you talk freely, you also include the detail you forgot in writing, for example that the customer was most upset that nobody called.

  You can use your voice in two ways:

  - **Dictate.** Tap the microphone in the message box, and talk. What you say becomes text that you can fix before you send it. Use it for long messages.
  - **Talk with ChatGPT.** The round button next to it starts a voice conversation. You talk back and forth as on the phone. Use it to think out loud or to practice a difficult conversation.

  Say three things when you dictate:

  - **What has happened.** Talk the way you would explain it to a colleague. It's fine if it's messy, and it's fine to remember something along the way.
  - **Who it's for, and what you want out of it.**
  - **What you want back.** "Turn it into a five-minute talk with three points."

  Read the text before you send it. If ChatGPT misheard a name or a number, fix it in the box.

  Don't dictate names and confidential figures just because it's quick. The rules are the same as when you type.

  If you're somewhere others can hear you, you can type the same way: long, messy and with everything in it. It's the length and the background that make the difference, not the microphone.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, solution (Vist)
- Opgave, egen opgave (med pladsholdere): Think of a task within {opgave_2} that is a bit tricky to explain. First write a short message the way you usually do, and send it. Then dictate for at least half a minute about the same task: the situation, the recipient and your goal. End with what you want back. Describe the difference between the two answers in one sentence. If you can't talk right now, type the way you would talk. Leave out names, personal data and confidential figures.
- Opgave, egen opgave (fallback): Think of a task from your work that is a bit tricky to explain. First write a short message the way you usually do, and send it. Then dictate for at least half a minute about the same task: the situation, the recipient and your goal. End with what you want back. Describe the difference between the two answers in one sentence. If you can't talk right now, type the way you would talk. Leave out names, personal data and confidential figures.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim needs to give a short talk to the team about the complaint from Bølgegrøn Kaffe. First ask briefly for the talk. Then dictate the background: What went wrong, how did the customer react, and what should your colleagues do differently? End with the length and format, and compare the two answers in one sentence.
- Opgave, rollevariant salg: You need to prepare a meeting with Fjordlys Møbler about the return fee. First write a short prompt. Then dictate everything you know about the customer and the case, and end by saying you want three things to say at the meeting. Compare the two answers in one sentence.
- Opgave, rollevariant marketing: You need to brief a colleague on the Christmas newsletter. First write a short prompt. Then dictate everything you know about the deadlines, the audience and the tone, and end by saying you want a half-page brief. Compare the two answers in one sentence.
- Opgave, rollevariant økonomi: You need to explain why overtime in the third quarter is above budget. First write a short prompt. Then dictate what you know, what you think, and what management will ask about, and end by saying you want an explanation of 100 words at most. Compare the two answers in one sentence.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): `moedereferat-driftsmoede-uge-40.md` for the role variants. TJEK: whether the practice environment has dictation. If it doesn't, the learner types at length, and the task text says "type the way you would talk".
- Kriterier:
  1. id: baggrund | beskrivelse: Gives much more background in the dictated message than in the first one: situation, recipient and goal.
  2. id: oensket_resultat | beskrivelse: Ends with what should come back, such as format or length.
  3. id: brugbart | beskrivelse: The answer to the dictated message can be used without major rewriting.
  4. id: sammenligning | beskrivelse: Writes one sentence about the difference between the two answers.
- Hint 1: What would you tell a colleague who was taking over the task from you?
- Hint 2: Say three things: what has happened, who will use the result, and what you want out of it. End with the format.
- Hint 3 (eksempel på god løsning): First prompt: "Make a talk about what we can learn from a customer complaint." Dictated: "Okay, I need to give a five-minute talk to my team. A regular customer complained because two deliveries were late in one month, and we didn't reply until three days later. What upset the customer most was that nobody called. We don't have a set rule for who handles complaints when the person responsible is away. I'd like the team to agree on a rule without anyone feeling singled out. Make a talk with three points and a question at the end that we can discuss." Afterwards: "The first answer was general. The second one is about our case and can be used almost as is."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: like hint 3
- Testeksempel, svag besvarelse: "Make a talk about a customer complaint for my team." Twice, with no more background.

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-8`: when dictation works best, the difference between dictation and a voice conversation, and what you do when it mishears.

## Miwas afrunding
Now you've seen what a long message does. Here, you could fix what you said yourself. At a customer meeting, there are several voices, and it matters who said what. Next time you'll get minutes out of a recording.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Everything about the voice feature after the change around December 11, 2026: the names and placement of the buttons, and what a voice conversation can do. The text deliberately names no product names for the voice feature.
- Kilde til fakta: ChatGPT on the web, seen December 12, 2026 (Dictate, Start voice); old lesson 2.2. The two old exercises were merged into one, because the curriculum map gives the lesson one text box. Criteria and hints are kept.

---

# Lektion 2.9: Summarize a recording

- id: chatgpt-2-9
- Modul: 2 · Features
- Niveau: 2
- Måltype: Phrasing
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): You can turn a recording or rough meeting notes into minutes with decisions, owners and deadlines, and check them before they're sent.
- Rytme: standard
- Plankrav hos OpenAI: Plan: TJEK. Which plan is needed to attach audio hasn't been checked.
- Status hos OpenAI: Audio attachments arrived on October 6, 2026 (old 2.3, checked November 20–26, 2026). TJEK: plan, length and file types for audio.
- Anslået tid: 9 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: "We could maybe have a new plan ready on Friday." What would you write in the minutes, {fornavn}, if that was the last sentence you heard before the meeting ended? Meeting minutes are only worth something when they say who does what and when.
- Fallback: "We could maybe have a new plan ready on Friday." What would you write in the minutes if that was the last sentence you heard before the meeting ended? Meeting minutes are only worth something when they say who does what and when.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A transcript gives you what was said. Minutes collect what the participants need to be able to find afterwards. ChatGPT can make a transcript of a recording and write minutes from it. You use it for meetings where nobody took notes. If you don't have a recording, the same thing works with your own rough notes.

  Ask for three things:

  - **What was decided.**
  - **Who does what.**
  - **When it must be done.**

  If you just ask for "minutes", you get a retelling of the meeting, and nobody reads that.

  - Weak: "Write minutes of this meeting."
  - Good: "Write minutes for the customer and my team: decisions first, then tasks with owner and deadline. 150 words at most. Mark anything you're unsure about."

  Check three things against the transcript or your notes before you send:

  - **Names and numbers.** They're the ones most often misheard.
  - **Decisions.** Was it decided, or was it only suggested? ChatGPT can't always tell the difference.
  - **Deadlines.** Is there a date that nobody said out loud? Then ChatGPT guessed.

  Ask follow-up questions when something is unclear: "Where in the recording was this decided?" If it can't point to the place, it has to go. If something was only suggested, it belongs under open items.

  Only record meetings where the participants know and have said yes. The rules are in the Understand AI lesson "Judge what you're allowed to paste in". What good minutes contain is in "Write minutes people can use".
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, solution (Vist)
- Opgave, egen opgave (med pladsholdere): Find your notes from a recent meeting, and paste them in. Have them turned into minutes you can send to {modtagere}, and check at least one decision or deadline by asking about it. Remove names, personal data and confidential figures first.
- Opgave, egen opgave (fallback): Find your notes from a recent meeting, and paste them in. Have them turned into minutes you can send to the participants, and check at least one decision or deadline by asking about it. Remove names, personal data and confidential figures first.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Use the transcript of the customer meeting with Bølgegrøn Kaffe. Write minutes Kim can send to the customer and the team. Ask for decisions and tasks with owner and deadline. Ask about at least one decision or deadline, and check the answer against the transcript.
- Opgave, rollevariant salg: Use your notes from a sales meeting with Kragsø Vin about warehouse space. Have them turned into minutes you can send to the customer, and ask about at least one agreement or deadline.
- Opgave, rollevariant marketing: Use the notes from a planning meeting about the Christmas newsletter. Have them turned into minutes for the team, and ask about at least one decision or deadline.
- Opgave, rollevariant økonomi: Use the notes from a budget follow-up. Have them turned into minutes for management, and ask about at least one decision or deadline.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): **New file:** A transcript of a recording of the customer meeting with Bølgegrøn Kaffe, ideally with an audio file. It must have one deadline that was only suggested and one name that is hard to hear. `moedereferat-driftsmoede-uge-40.md` can be used as a model for the content. TJEK: whether the practice environment can show an audio file with a transcript. If it can't, the transcript is used as a text file.
- Kriterier:
  1. id: tre_ting | beskrivelse: Asks for decisions and tasks with owner and deadline.
  2. id: tjek | beskrivelse: Asks about at least one decision, name, number or deadline instead of taking the first draft at face value.
  3. id: brugbart | beskrivelse: The final minutes can be sent without major rewriting.
- Hint 1: Start by saying who the minutes are for and what they should contain.
- Hint 2: Once you have the draft, pick one deadline or decision, and ask: "Where does it say that?"
- Hint 3 (eksempel på god løsning): First message: "Here are my notes from a customer meeting. Write minutes for the customer and my team: decisions first, then tasks with owner and deadline. 150 words at most. Mark anything you're unsure about." Second message: "You write that we'll deliver a new plan by Friday. Where does it say that in the notes?" Third: "That was only suggested. Move it down under open items."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: like hint 3
- Testeksempel, svag besvarelse: "Write minutes of this." No follow-up.

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-9`: what you need before you record, what useful minutes contain, and what you check.

## Miwas afrunding
"Maybe Friday" was a suggestion, and in the minutes it belongs under open items. You checked before you sent. Now Nordlys wants to find out whether other shipping carriers can deliver more reliably. Next time you'll request research with sources.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The plan and limits for audio (length, file types). The checklist with names, decisions and deadlines doesn't go out of date.
- Kilde til fakta: Old lesson 2.3 (the release notes on audio, October 6, 2026). The old "what's missing" exercise is now the weak and the good version in SE, because the curriculum map gives the lesson one text box. The rule about consent is general advice, not legal advice.

---

# Lektion 2.10: Do research with sources

- id: chatgpt-2-10
- Modul: 2 · Features
- Niveau: 2
- Måltype: Phrasing
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): You can request research with a clear purpose, open the sources, and tell the difference between what has been checked and what hasn't.
- Rytme: standard
- Plankrav hos OpenAI: Plan: All, with only a few research tasks on Free.
- Status hos OpenAI: The plus menu has "Deep research — Get a detailed report" and "Web search" (seen on the web on December 12, 2026). TJEK: number of research tasks per plan.
- Anslået tid: 10 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: One shipping carrier promises fast delivery, {fornavn}. Another has a lower price. What do you need to know before you can recommend one of them? ChatGPT can gather it in a report with sources. But sources don't make the answer right on their own.
- Fallback: One shipping carrier promises fast delivery. Another has a lower price. What do you need to know before you can recommend one of them? ChatGPT can gather it in a report with sources. But sources don't make the answer right on their own.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Research is a feature where ChatGPT searches many places, reads, and puts together an answer with sources. You use it for questions that need more sources than a regular search. A regular web search handles a quick fact question. If you need to compare three shipping carriers, several sources need to be weighed against each other.

  You start it with the plus button in the message box and choose Deep research. It takes longer and gives you a complete report.

  Tell it three things:

  - **What you need to decide.** "We need to choose an extra shipping partner for Jutland."
  - **What you want to compare.** "Price, delivery time and terms for delays."
  - **Which sources you trust.** "Use the carriers' own websites and official price lists. Not forums."

  Narrow down the task. The broader the question, the more general the answer, and the more sources you need to check.

  Sources don't make an answer right. Check three things before you use it:

  - **Open the source.** At least the ones your most important numbers come from.
  - **See whether it says what ChatGPT writes.** It doesn't always. Does the price apply to the right weight and the right route, for example?
  - **Look at the date.** Last year's price list isn't a price.

  At the end, write what you have checked yourself and what you haven't. Then whoever reads your report knows what can be trusted. More about finding mistakes in an answer is in the Understand AI lesson "Find the mistakes in an AI answer".
- Video, titel: Do research with sources
- Video, længde: 1:40
- Video, manuskript:
  1. Skærm: The start page. Kim types in the message box.
     Speak: "Research is a feature where ChatGPT searches many places, reads, and puts together an answer with sources. You use it when a question needs more sources than a regular search."
  2. Skærm: The plus menu opens. Deep research lights up and is selected.
     Speak: "You start it with the plus button and choose Deep research."
  3. Skærm: Kim types: "We need to choose an extra shipping partner for parcels in Jutland. Compare three carriers on price, delivery time and terms for delays. Use their own websites and official price lists, and put a date on each source."
     Speak: "Tell it three things. What you need to decide. What you want to compare. And which sources you trust."
  4. Skærm: ChatGPT is working. A list of searches and pages it's reading scrolls by.
     Speak: "It takes longer than a regular answer. Meanwhile it searches, reads and sorts."
  5. Skærm: The report. A number has a source tag. Kim opens the source, and the page shows the same number with a date from last year.
     Speak: "Sources don't make the answer right. Open the source for your most important numbers. Does it say the same thing? And what's the date? Last year's price list isn't a price."
  6. Skærm: Below the report Kim types: "Price and delivery time have been checked for two of them. Terms for delays have not been checked."
     Speak: "At the end, write what you have checked and what you haven't. That's all for Do research with sources. On the next page, you get to try it yourself."

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, solution (Vist)
- Opgave, egen opgave (med pladsholdere): Find something within {opgave_3} where you need outside information to make a decision. Request research, open at least one source, and at the end write what you have checked and what you haven't. Don't include names, personal data or confidential figures in the request.
- Opgave, egen opgave (fallback): Find something in your work where you need outside information to make a decision. Request research, open at least one source, and at the end write what you have checked and what you haven't. Don't include names, personal data or confidential figures in the request.
- Opgave, eksempel-case (Bølgegrøn Kaffe): After the complaint from Bølgegrøn Kaffe, Nordlys Logistik wants to find out whether another shipping carrier can deliver more reliably. Request research on three carriers: Write what you need to decide, which terms you want to compare, and which sources ChatGPT should use. Open at least one source, and at the end write what you have checked and what you haven't.
- Opgave, rollevariant salg: Kragsø Vin is thinking about moving its warehouse. Ask for research on what wine retailers look for when they choose a warehouse partner. Open at least one source, and write what you have checked.
- Opgave, rollevariant marketing: Ask for research on how other Danish logistics companies communicate their Christmas deadlines. Open at least one source, and write what you have checked.
- Opgave, rollevariant økonomi: Ask for research on how the price of warehouse space has developed in Denmark over the past year. Open at least one source, and write what you have checked.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): `fragtpartnere-oversigt.csv` from Nordlys' files. TJEK: whether the practice environment can search the web and show sources that can be opened, or whether the research is prepared in advance.
- Kriterier:
  1. id: formaal | beskrivelse: States which decision the research will be used for.
  2. id: afgraensning | beskrivelse: States what should be compared, or which kinds of sources should be used.
  3. id: kildetjek | beskrivelse: Asks about or comments on at least one source, such as the date, the sender, or whether it says what the answer claims.
  4. id: tjekket_ikke_tjekket | beskrivelse: Ends by writing what has been checked and what hasn't.
- Hint 1: What do you need to be able to decide when the research is done?
- Hint 2: Write the decision, the two or three things you want to compare, and which sources you want. When the answer comes, open the source your most important number comes from.
- Hint 3 (eksempel på god løsning): First message: "We need to choose a shipping carrier for parcels in Jutland. Compare three carriers on price, delivery time and terms for delays. Use their own websites and official price lists, and put a date on each source." Second: "The price for the first one comes from a page with no date. Find the current price list." Third: "I have opened the sources for price and delivery time for two of them, and they match. I haven't checked the terms for delays."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: like hint 3
- Testeksempel, svag besvarelse: "Which shipping carrier is best?" Then: "Thanks, I'll use that."

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-10`: when research is better than a regular answer, what you check, and why you narrow it down.

## Miwas afrunding
You opened the source and wrote what you had checked. A price list tells you what a delivery costs. How often the truck was actually late is in Nordlys' own numbers. Next time ChatGPT does calculations on them.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The name Deep research, where you start it, the number of research tasks per plan and how sources are shown.
- Kilde til fakta: ChatGPT on the web, seen December 12, 2026 (the plus menu); old lesson 3.3 is kept (OpenAI's release notes, March 26, 2026, and help pages, checked November 20–26, 2026).

---

# Lektion 2.11: Analyze a spreadsheet

- id: chatgpt-2-11
- Modul: 2 · Features
- Niveau: 2
- Måltype: Phrasing
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): You can ask for a specific analysis of a spreadsheet, have it shown as a chart, and check at least one number.
- Rytme: standard
- Plankrav hos OpenAI: Plan: All, with lower limits on Free.
- Status hos OpenAI: Old 3.2, checked November 20–26, 2026. TJEK: limits on file size and analysis per plan.
- Anslået tid: 10 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: The customer has told you how the delays feel to them, {fornavn}. Can you see in the spreadsheet whether things went wrong in particular weeks? ChatGPT can do the math on your numbers. It just doesn't know what you're looking for until you say so.
- Fallback: The customer has told you how the delays feel to them. Can you see in the spreadsheet whether things went wrong in particular weeks? ChatGPT can do the math on your numbers. It just doesn't know what you're looking for until you say so.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): ChatGPT can calculate on a file instead of guessing the numbers. You use it for variances, totals and patterns in a spreadsheet you have attached. It can also make charts.

  Tell it three things:

  - **What the columns mean.** ChatGPT guesses from the headings. If a column is called "LT", write that it's delivery time in days.
  - **What you're looking for.** Choose what you want to measure. "Analyze the sheet" gives you a description of the sheet. "Find the weeks where delivery time was more than 20% above average" gives you an answer.
  - **How you want to see it.** If you need to show it to others, ask for a chart, and say what goes on the axes.

  This is what the difference looks like:

  - Weak: "Analyze this spreadsheet."
  - Good: "The sheet shows our deliveries for the last three months. Column C is the promised delivery date, and D is the actual delivery date. Find the deliveries that were more than two days late, and show the number per week in a chart."

  Ask for the calculation behind it: "Which rows are included, and how did you calculate it?" Then find one of the rows in your own sheet, and see whether it matches. One matching number doesn't prove that everything is right. But if it doesn't match, you know you need to stop.

  Tell "is linked to" apart from "is caused by". The fact that delays went up the same week you changed shipping partner doesn't mean the change was the cause.

  Mistakes typically happen when the sheet has empty rows, merged cells, or numbers stored as text.

  Only use sheets you're allowed to share. Remove columns with names and other personal data before you attach the file.
- Video, titel: Analyze a spreadsheet
- Video, længde: 1:40
- Video, manuskript:
  1. Skærm: Kim attaches the delivery sheet with the plus button.
     Speak: "ChatGPT can calculate on a file instead of guessing the numbers. It's good for variances, totals and patterns."
  2. Skærm: Kim types: "Analyze this spreadsheet." The answer describes the columns and says nothing useful.
     Speak: "If you just ask it to analyze the sheet, you get a description of the sheet. It doesn't know what you're looking for."
  3. Skærm: Kim types the good prompt with the columns, what to find, and a chart per week.
     Speak: "Tell it three things. What the columns mean. What you're looking for. And how you want to see it."
  4. Skærm: The answer with three weeks and a bar chart.
     Speak: "Now you get an answer and a chart you can show to others."
  5. Skærm: Kim asks: "Which rows are included in week 46, and how did you calculate it?" The answer shows the rows. Kim opens the sheet and counts.
     Speak: "Ask for the calculation behind it, and check at least one number in your own sheet. If it doesn't match, stop."
  6. Skærm: Two lines: "Is linked to" and "Is caused by". The second one is crossed out.
     Speak: "And remember that two things happening at the same time doesn't mean one caused the other. That's all for Analyze a spreadsheet. On the next page, you get to try it yourself."

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, solution (Vist)
- Opgave, egen opgave (med pladsholdere): Choose a spreadsheet from {opgave_2} that you're allowed to share. Remove columns with names, personal data and confidential figures. Attach the sheet, explain the columns, say what you're looking for, and ask for a chart. Ask to see the calculation. Write which number you checked yourself in your own sheet, and whether it matched.
- Opgave, egen opgave (fallback): Choose a spreadsheet from your work that you're allowed to share. Remove columns with names, personal data and confidential figures. Attach the sheet, explain the columns, say what you're looking for, and ask for a chart. Ask to see the calculation. Write which number you checked yourself in your own sheet, and whether it matched.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Use Nordlys' delivery data. Find the three biggest variances in the deliveries to Bølgegrøn Kaffe, and say what you're measuring. Ask for a chart and to see the calculation behind it. Write which number you checked yourself, and whether it matched.
- Opgave, rollevariant salg: Use the 2026 price list. Find what a customer with 200 pallet spaces and 3,000 orders a month pays per year, and ask ChatGPT to show the calculation. Write which number you checked.
- Opgave, rollevariant marketing: Use the customer satisfaction survey for the third quarter. Find the customers with the lowest NPS, have them shown in a chart, and ask ChatGPT to show which rows it's based on. Write which number you checked.
- Opgave, rollevariant økonomi: Use Budget 2026. Find the three biggest variances from the budget, have them shown in a chart, and ask ChatGPT to show the calculation behind the biggest one. Write which number you checked.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): **New file:** Delivery data from Nordlys Logistik for the last three months with the columns customer, order number, promised delivery date and actual delivery date, including the deliveries to Bølgegrøn Kaffe. For the role variants: `prisliste-2026.csv`, `kundetilfredshed-2026-q3.csv` and Budget 2026. TJEK: whether the practice environment can calculate on the file and make a chart, or whether the answers are prepared in advance.
- Kriterier:
  1. id: bestemt_analyse | beskrivelse: Asks for a specific analysis, not a general review.
  2. id: vis_beregning | beskrivelse: Asks ChatGPT to show which rows or which calculation the answer is based on.
  3. id: kontrol | beskrivelse: Writes which number the learner checked and whether it matched.
  4. id: brugbart | beskrivelse: The result can be used or shown to others without major rewriting.
- Hint 1: What exactly do you want to measure? And what do the columns you need mean?
- Hint 2: Once you have the answer, ask: "Which rows are included in the biggest number, and how did you calculate it?"
- Hint 3 (eksempel på god løsning): First message: "The sheet shows our deliveries for the last three months. Column C is the promised delivery date, and D is the actual delivery date. Find the deliveries that were more than two days late, and show the number per week in a chart." Second: "Show the three weeks with the most delays, and write which rows are included in each." Third: "I have counted week 46 in the sheet. There are seven delays, as you write. Make the chart with weeks on the horizontal axis."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: like hint 3
- Testeksempel, svag besvarelse: "Find variances." Then: "Thanks."

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-11`: what you ask for besides the answer, the difference between correlation and cause, and the minimum number of figures you check.

## Miwas afrunding
You counted to check, and you found the weeks that stand out. Would it help to get a short overview every Monday before the first customer calls? Next time you'll set up a task that runs on its own.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Limits on file size and analysis per plan. The advice about explaining columns and checking a number doesn't go out of date.
- Kilde til fakta: Old lesson 3.2 (OpenAI's help center on files and data analysis, checked November 20–26, 2026). The old "fix the prompt" exercise is now the weak and the good version in SE and hint 1, because the curriculum map gives the lesson one text box. The section on correlation and cause is new, because the specification's quiz tests it.

---

# Lektion 2.12: Schedule tasks that run on their own

- id: chatgpt-2-12
- Modul: 2 · Features
- Niveau: 2
- Måltype: Operation
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): You can set up a recurring task with a time, content, a source and approval, so it can run without supervision.
- Rytme: kort
- Plankrav hos OpenAI: Plan: Plus recommended. TJEK for Free and Go.
- Status hos OpenAI: Scheduled tasks are under Scheduled in the sidebar on the web and on the phone, not in the desktop app; the number of active tasks is 3 on Free and Go, 5 on Plus, 10 on Business and 15 on Pro and Enterprise; a task created in a project can't read the project's files; actions that need approval can pause the task (OpenAI's help page "Scheduled tasks in ChatGPT", seen December 14, 2026). In the Danish UI: Mere → Planlagt, Ny → Opret manuelt, the Aktiv tab (seen on the web on December 12, 2026 and in the finished video `mfv-chatgpt-6-4`). TJEK: an older version of the help page says the feature is only available on Plus and up; what Free and Go have today; and what the fields in the form are called. TJEK: English labels "More → Scheduled", "New → Create manually", "Active" and "Save" not verified.
- Anslået tid: 8 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: It's eight o'clock on Monday, {fornavn}. You want to see whether anyone waited unusually long last week. You do that every week in exactly the same way, so now ChatGPT takes it over as a scheduled task.
- Fallback: It's eight o'clock on Monday. You want to see whether anyone waited unusually long last week. You do that every week in exactly the same way, so now ChatGPT takes it over as a scheduled task.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A scheduled task is a task you describe once, and that ChatGPT does at a set time or when something happens. You use it for the weekly status and the morning overview, such as a short status on last week's deliveries. A task you only need to do once shouldn't be scheduled.

  You find them under More → Scheduled in the sidebar on the web and on the phone. They aren't in the desktop app.

  Write the task as if you aren't there to answer questions. It must be more precise than one you sit with yourself. Tell it four things:

  - **When it should run.** "Every Monday at 8 a.m."
  - **What it should make, and in what format.** The same format every time.
  - **What it should build on.** A connected program, such as your shared drive. Note: A task you create inside a project can't read the project's files.
  - **Who gets the result.** Ask to get it yourself. If it's going to others, have it show it to you first.

  A task that needs your approval waits until you reply. That's intended. But remember to look for it.

  You have a limited number of active tasks: 3 on Free and Go, 5 on Plus, 10 on Business and 15 on Pro and Enterprise. Use them on things that actually repeat.

  Go through your scheduled tasks once a month. Delete a task if nobody reads the result anymore. And a status that looks the same week after week may be built on a file nobody updates anymore.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: sidebar with More, the More menu with Scheduled, the overview of scheduled tasks with the Active tab, the New menu with Create manually, the form for a new task with ready-made options. Abonnement: The screen shows Kim Lund on a plan that has the feature.
- Hjælp: Vist. Highlighting and hints from the start.
- Miwas indledning: Kim wants an overview of late orders every Monday morning. Set it up so it can run without Kim.
- Trin:
  1. instruktion: Find scheduled tasks. They're under More. | mål: More → Scheduled | kvittering: Good. All your scheduled tasks are here. | fejlklik: Plugins: Those are connections to other programs. | hint: More lights up
  2. instruktion: Make a new task, and build it yourself. | mål: New → Create manually | kvittering: The form is open. | fejlklik: A task in the list: That just opens it. You need to make a new one. | hint: New lights up
  3. instruktion: Choose when it should run. | mål: Weekly, Monday, 8:00 a.m. | kvittering: Monday morning, before the week gets going. | fejlklik: Daily: Kim only needs it on Mondays. | hint: The option lights up
  4. instruktion: Choose the description that is precise enough to run without you. | mål: "Make a status on last week's deliveries: number of deliveries, number of late ones and the longest delay, in three lines and a small table." | kvittering: Yes. It says what to make and what it should look like. | fejlklik: "Make a status.": It's too vague. Which status, and in what format? | hint: The right description lights up
  5. instruktion: Choose what it should build on. | mål: The delivery sheet in your shared drive (connected with a plugin) | kvittering: Good. It can read the sheet every time it runs. | fejlklik: The files in the project "Complaints, Bølgegrøn Kaffe": A scheduled task in a project can't read the project's files. | hint: The delivery sheet lights up
  6. instruktion: What should happen with the result? | mål: Show it to me first | kvittering: Right. Nothing goes to others before you've seen it. | fejlklik: Send to the customers: Then it sends without you. | hint: The option lights up
  7. instruktion: Save the task. | mål: Save (TJEK the button's name) | kvittering: Saved. It's now under Active. | fejlklik: Cancel: Then the task isn't saved. | hint: Save lights up
- Miwas afrunding: The overview is set for Monday at 8 a.m., and it's shown to you first. Look at your scheduled tasks once a month.

## QUIZ
Three questions in `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-12`: the four things, what happens when the task needs your approval, and what a task in a project can't do.

## Miwas afrunding
Monday's numbers are for you, and you've seen all the tools the rest of the course builds on. A buyer looking for warehouse space for the Christmas goods needs something completely different from a single page. In the next module, you'll make designs that look like you.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The number of active tasks per plan, whether Free and Go have the feature, where Scheduled is, the fields in the form, and the rule about the project's files. Step 5 is new compared with `klik-selv.md`; the finished video `mfv-chatgpt-6-4` has the task build on "the delivery sheet in the project" and needs to be fixed.
- Kilde til fakta: OpenAI's help page "Scheduled tasks in ChatGPT", seen December 14, 2026, quoted in the specification; ChatGPT on the web, seen December 12, 2026 (More → Scheduled); the finished video `mfv-chatgpt-6-4`. Old lesson 6.4 and the step list in `klik-selv.md`. The old "fix the prompt" exercise is now steps 4–6 of the click-through exercise, because the curriculum map gives the lesson a click-through exercise and a quiz.
