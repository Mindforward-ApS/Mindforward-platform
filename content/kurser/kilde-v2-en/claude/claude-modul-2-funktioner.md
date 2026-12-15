# Claude · Modul 2: Features

*The tools that make Claude more than a chat.*

Written to `lektionsskabelon.md` (with the KLIK SELV section), `specifikationer/claude.md`, and `pensumkort-data.json`. Button names and menu paths are from the UI check of the Danish Claude app on December 14, 2026 (`mindforward-ui-tjek/rapport.md`, personal Max account). Draft, December 15, 2026. The quiz is in `kilde-v2/quiz/claude-modul-2.json`.

## Overblik

| Lektion | Måltype | Format | Hjælp | Kæde | Abonnement | Tid |
| --- | --- | --- | --- | --- | --- | --- |
| 2.1 Choose a quick or a thorough answer | Operation | Text → Click-through → Quiz | Støttet | Models | TJEK | 6 min. |
| 2.2 Keep your work together in a project | Operation + writing | Video → Click-through → Text box → Quiz | Vist | Projects | All, with fewer projects on Free. TJEK | 10 min. |
| 2.3 Connect mail, calendar, and files | Operation | Text → Click-through → Quiz | Vist | ingen | All | 7 min. |
| 2.4 Build your first skill | Operation + writing | Video → Click-through → Text box → Quiz | Vist | Skills | TJEK for Free | 10 min. |
| 2.5 Use a skill | Operation | Text → Click-through → Quiz | Støttet | Skills | TJEK for Free | 6 min. |
| 2.6 Install a plugin | Operation | Text → Click-through → Quiz | Vist | Plugins | All | 6 min. |
| 2.7 Make an artifact you can share | Operation | Video → Click-through → Quiz | Vist | Artifacts | All for docs, presentations, and designs. Paid for more | 7 min. |
| 2.8 Do research with sources | Operation + writing | Video → Click-through → Text box → Quiz | Vist | ingen | Paid. TJEK | 10 min. |
| 2.9 Analyze a spreadsheet | Operation + writing | Video → Click-through → Text box → Quiz | Vist | ingen | TJEK | 10 min. |
| 2.10 Schedule tasks that run on their own | Operation | Text → Click-through → Quiz | Vist | ingen | Paid | 7 min. |

## Afvigelser og spørgsmål

1. **"Hurtigt eller grundigt svar" hedder Indsats i appen.** Det ligger i modelmenuen: Lav, Mellem (Anbefalet), Høj, Ekstra høj og Maks. Ved Maks står "4× eller mere forbrug". Lektion 2.1 bruger appens ord.
2. **Pensumkortet siger, at 2.6 slutter med en video-teaser,** men lektionens første trin er Tekst. Jeg har ikke lavet en video. Miwas afrunding peger i stedet frem mod "Byg et plugin til teamet".
3. **Specifikationens engelske navne er skiftet til appens danske:** Add = Tilføj, Create with Claude = Opret med Claude, Scheduled = Dit bibliotek › Planlagte, Artifacts = Dit bibliotek › Artefakter, Manual/Auto = Manuel/Automatisk.
4. **Tilladelser har fire valg i appen, ikke tre:** Tillad altid, Kræver godkendelse, Spørg altid og Blokeret. Forskellen på "Kræver godkendelse" og "Spørg altid" er ikke afklaret: TJEK.
5. **"Opret med Claude" ligger i menuen Tilføj på siden Plugins.** Det er ikke afklaret, om den laver en skill eller et plugin. 2.4 viser derfor også den sikre vej: Løs opgaven i en samtale, og bed Claude lave en skill ud fra den, fx med /skill-creator.
6. **Ny fil i 2.2:** Specifikationen nævner "retningslinjerne for klager", som ikke findes i `sandbox-world`. Klik selv bruger i stedet FAQ for kundeservice og toneguiden. Laves filen, kan den sættes ind i trin 7.
7. **2.9 bruger en fejl, der allerede ligger i Budget 2026:** Brændstof lægger kun Q1–Q3 sammen. Det er den største "afvigelse", og den er forkert. Det gør pointen "tjek ét tal selv" konkret.
8. **Klik selv har flere trin end specifikationen** i 2.1 (6), 2.2 (8), 2.4 (6), 2.5 (5), 2.7 (6), 2.8 (5), 2.9 (5) og 2.10 (7), fordi appens klikvej er længere. Alle er inden for 4–12.

---

# Lektion 2.1: Choose a quick or a thorough answer

- id: claude-2-1
- Modul: 2 · Features
- Niveau: 2
- Læringsmål (én sætning): You can choose whether Claude answers right away or takes time to think.
- Måltype: Operation
- Hjælp: Støttet
- Kæde: Models
- Rytme: Text → Click-through → Quiz
- Abonnement: TJEK
- Status: Seen December 14, 2026: the model button below the message box › Effort › Low, Medium (Recommended), High, Extra high, Max. Max says "4× or more usage". TJEK: whether Free has Effort, and which levels Free can choose. TJEK: whether Effort applies to all models. TJEK: English UI labels not verified: Recommended, "4× or more usage".
- Anslået tid: 6 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Do you remember the model menu from "Get to know the models"? {fornavn}, at the bottom of the same menu there is one more choice: how carefully Claude thinks before it answers.
- Fallback: Do you remember the model menu from "Get to know the models"? At the bottom of the same menu there is one more choice: how carefully Claude thinks before it answers.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): You can choose how much Claude thinks before it answers. In the app, this is called Effort.

  Use it to get a quick answer to simple things and a thorough answer to the things you would spend time on yourself. A thorough answer takes longer and uses more of your usage.

  How this differs from choosing a model: The model is who answers. Effort is how thoroughly it answers.

  Effort is in the model menu below the message box. You have five levels:

  - **Low:** a quick answer. For rewording a sentence, fixing a typo, or giving three ideas.
  - **Medium:** the app's recommendation. Good for most things.
  - **High and Extra high:** a thorough answer. For comparing several options, finding flaws in a plan, working through numbers, or reading a long document.
  - **Max:** for the very hardest tasks. It uses 4 times as much of your usage or more, so only use it when High is not enough.

  Rule of thumb: Could a skilled colleague answer right away? Choose Low. Would your colleague ask for ten minutes? Choose High.

  An example. Kim has to choose between two freight partners for Funen. With Low, Kim gets a short answer that points to the cheapest one. With High, Claude compares price, delivery time, and terms one by one and tells Kim what to check before signing.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: the message box with a task ready to send ("Compare the two freight partners for zone 3 in the attached overview, and recommend one."), the Fragtpartnere-oversigt file attached, the model menu with Effort and the five levels, a short answer (Low) and a thorough answer (High) written in advance.
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Miwas indledning: The same task twice. First quick, then thorough. See the difference.
- Trin:
  1. instruktion: Open the menu where you choose the model. | mål: The model button below the message box | kvittering: Effort is at the bottom of the menu. | fejlklik: The + button: It opens files and tools. | hint: After 2 wrong clicks, no highlight: It is the same button you used to choose a model.
  2. instruktion: Choose a quick answer. | mål: Effort → Low | kvittering: Low is selected. | fejlklik: Haiku 5.5: That is a model. Here you choose how carefully it thinks. Max: That is the most thorough level. You need the quickest. | hint: After 2 wrong clicks, no highlight: The quickest level is at the top under Effort.
  3. instruktion: Send the task that is ready. | mål: Send | kvittering: That was quick. The answer is three lines and points to the cheapest one. | fejlklik: – | hint: After 2 wrong clicks, no highlight: The Send button is in the message box.
  4. instruktion: Start a new chat. The task is ready again. | mål: New chat | kvittering: Same task, new chat. | fejlklik: The message box in the old chat: Then Claude can see the first answer. Start over. | hint: After 2 wrong clicks, no highlight: New chat is at the top of the sidebar.
  5. instruktion: Now choose a thorough answer. | mål: The model button → Effort → High | kvittering: High is selected. | fejlklik: Max: It uses 4 times as much or more. High is enough here. Medium: That is the app's default. You need to go one level up. | hint: After 2 wrong clicks, no highlight: Go to Effort again, and choose the level above Medium.
  6. instruktion: Send the task. | mål: Send | kvittering: That took longer. The answer compares price, delivery time, and terms one by one and tells Kim what to check. | fejlklik: – | hint: After 2 wrong clicks, no highlight: The Send button is in the message box.
- Miwas afrunding: Same task, two answers. Low for simple things, High for the things you would think about yourself.

## Miwas afrunding
Now you can choose both who answers and how thoroughly. Next time, you keep the work for one task together in a project.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The name Effort, the five levels, "Recommended" next to Medium, "4× or more usage" next to Max, and whether Free has the choice.
- Kilde til fakta: UI check December 14, 2026, line 2.1.1 (the model menu and Effort). Fragtpartnere-oversigt in `content/sandbox-world/files/`.

---

# Lektion 2.2: Keep your work together in a project

- id: claude-2-2
- Modul: 2 · Features
- Niveau: 2
- Læringsmål (én sætning): You can create a project with files and instructions.
- Måltype: Operation + writing
- Hjælp: Vist
- Kæde: Projects
- Rytme: Video → Click-through → Text box → Quiz
- Abonnement: All, with fewer projects on Free. TJEK
- Status: Seen December 14, 2026: Projects › New project with the fields Name, "What are you working on? (optional)", Context (optional), and Project coordinator (Beta, turned on). Inside the project (desktop): the tabs Threads and Context (Instructions, Upload files, Project storage). Chats in a project are called threads. Old projects are labeled "Classic". TJEK: how many projects Free can have. TJEK: the button that creates the project. TJEK: whether the tabs are the same on web and desktop. TJEK: English UI labels not verified: New project, Name, "What are you working on? (optional)", Context, Project coordinator, Threads, Instructions, Upload files, Project storage, Classic.
- Anslået tid: 10 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: {fornavn}, does {opgave_1} come back every week with the same files and the same rules? Then you should not have to explain it all again. Here you keep it together in a project.
- Fallback: Do you have a task that comes back every week with the same files and the same rules? Then you should not have to explain it all again. Here you keep it together in a project.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): A project is a folder for one task or one topic, with its own files, its own instructions, and its own chats. The chats in a project are called threads.

  It is for the task you do again and again. Kim answers complaints from the same customer every week. That is a project. A single email does not need one.

  Make a project when the task meets two of these three:

  - **It comes back.** You will need it next week too.
  - **It uses the same files.** For example, an FAQ, a price list, or a contract.
  - **It needs specific rules.** For example, a tone, a length, or something you must never promise.

  Here is how: Open Projects, and choose New project. Give it a name that says what it is for. On the Context tab, you attach the files and write the project's instructions. Then start a thread in the project.

  The project's instructions apply only in the project. Your own instructions from "Tell Claude how to answer" still apply everywhere.

  The project remembers on its own. What Claude learns in the project stays in the project.

  New projects have Project coordinator turned on. It splits larger tasks into parts and keeps working in the background. It is in beta.
- Video, titel: One place for one task
- Video, længde: 1:45
- Video, manuskript:
  1. Skærm: three separate chats about Bølgegrøn Kaffe in the sidebar. Speak: "Kim answers complaints from the same customer every week. Each time, Kim explains it all again. A project can handle that."
  2. Skærm: Projects in the sidebar is highlighted, New project is highlighted. Speak: "Open Projects, and choose New project."
  3. Skærm: the dialog with Name. The name "Complaints, Bølgegrøn Kaffe" is typed. Speak: "Give it a name that says what it is for."
  4. Skærm: the project opens. The Context tab is highlighted. Speak: "On the Context tab, you collect what Claude needs."
  5. Skærm: Upload files. FAQ kundeservice and Tone of voice Nordlys are added. Speak: "Kim attaches two files: the FAQ and the tone guide."
  6. Skærm: Instructions. Three lines are typed: "Answer based on the FAQ. Follow the tone guide. Never promise a discount." Speak: "And writes the project's rules. They apply only here."
  7. Skærm: the Threads tab. A new thread: "The customer asks what a return costs." The answer: DKK 18, free if the mistake is ours, in Nordlys' tone. Speak: "Now Kim asks without explaining anything. The answer builds on the files and follows the rules."
  8. Skærm: the project in the sidebar. Speak: "Next week, everything is ready."
  9. Teaser (5–10 sec.). Skærm: the same project open with Kim Lund as the only member. Speak: "The complaints are not just Kim's. Next time, the colleagues need to join the project."

## KLIK SELV
- Skærme: the sidebar with Projects, the New project dialog, the project with the Threads and Context tabs, the file picker with Nordlys' files, the Instructions field.
- Sammenhæng: Steps 1–7 create the project and open the Instructions field. Then the user writes the instructions in the open task. Step 8 comes after the open task.
- Miwas indledning: You are making a project for the complaints from Bølgegrøn Kaffe.
- Trin:
  1. instruktion: Find Projects in the sidebar. | mål: Projects | kvittering: This is where your projects are. | fejlklik: New chat: That is a regular chat. You are looking for Projects. | hint: Projects lights up.
  2. instruktion: Make a new project. | mål: New project | kvittering: Now you can give it a name. | fejlklik: A project labeled Classic: That is an old project. You need to make a new one. | hint: New project lights up.
  3. instruktion: Give the project a name that says what it is for. Choose the best suggestion. | mål: "Complaints, Bølgegrøn Kaffe" | kvittering: A name you can find again. | fejlklik: "Project 1": That will mean nothing in a month. "Customers": That is too broad. The project is about one customer. | hint: The right name lights up.
  4. instruktion: Create the project. | mål: The button that creates the project (TJEK: name) | kvittering: The project is created. | fejlklik: Project coordinator: You can leave it as it is. Create the project. | hint: The button lights up.
  5. instruktion: Find the place in the project where files and instructions are kept. | mål: The Context tab | kvittering: This is where you collect what Claude needs in the project. | fejlklik: The Threads tab: This is where the chats are. The files are on the other tab. | hint: Context lights up.
  6. instruktion: Attach the files that every answer to the customer should build on. | mål: Upload files → FAQ kundeservice and Tone of voice Nordlys | kvittering: Now every thread in the project can use them. | fejlklik: Budget 2026: It does not belong in a customer project. Prisliste 2027 udkast: It is confidential and not in effect yet. | hint: The two files light up.
  7. instruktion: Open the project's instructions. | mål: Instructions | kvittering: This is where you write what is special about the project. Now it is your turn. | fejlklik: Project storage: It shows how much space the files take up. | hint: Instructions lights up.
  8. instruktion: (After the open task) Start a thread in the project. | mål: The Threads tab → new thread | kvittering: Ask a question without explaining anything, and see whether the answer uses the files and follows the rules. | fejlklik: New chat in the sidebar: It is outside the project and does not know the files. | hint: The Threads tab lights up.
- Miwas afrunding: The project is ready. Everything about the customer is now in one place.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Write the instructions for a project for {opgave_1}. Write what is special about that task: rules, tone, and what Claude should build on. No names or customer details.
- Opgave, egen opgave (fallback): Think of a task that comes back every week. Write the instructions for a project for it: rules, tone, and what Claude should build on. No names or customer details.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Write the instructions for the project "Complaints, Bølgegrøn Kaffe". The project has the customer service FAQ and the tone guide. The customer is upset about late deliveries, and Kim must not promise a discount without asking his manager.
- Opgave, rollevariant salg: Write the instructions for a project for quotes to one specific type of customer, for example online stores. Write what the quotes should build on and what you never promise.
- Opgave, rollevariant marketing: Write the instructions for a project for the monthly newsletter. Write what it should build on, the tone, and the length.
- Opgave, rollevariant økonomi: Write the instructions for a project for the month-end close. Write which files are the basis and how the numbers should be shown.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): FAQ kundeservice and Tone of voice Nordlys (`content/sandbox-world/files/`) for the case.
- Kriterier:
  1. id: saerligt | beskrivelse: The instructions are about this specific task and not about everything the user does.
  2. id: regel | beskrivelse: Mentions at least one rule or one tone that Claude must follow.
  3. id: ikke_generelt | beskrivelse: Does not include anything that applies to everything the user does, such as language or "keep it short", which belongs in the user's own instructions.
- Hint 1: What does Claude need to know about this specific task that does not apply to your other work?
- Hint 2: Think of three things: what the answers should build on, what tone they should have, and what Claude must never promise.
- Hint 3 (eksempel på god løsning): "The project is about complaints from one business customer about late deliveries. Answer based on the FAQ, and follow the tone guide. Start by apologizing for what went wrong, and say what we will do now. Never promise a discount or compensation. Instead, write that I will get back to them."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Always answer in English and keep it short. Be helpful."

## Miwas afrunding
Now you have one place for one task. Next time in this chain, you open the project to your colleagues. First, Claude needs access to your mail and your calendar.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The fields in New project, Project coordinator (beta, turned on), the Threads and Context tabs, the word "threads", the Classic label, and the number of projects on Free.
- Kilde til fakta: UI check December 14, 2026, lines 2.1.2 and 3.1.3. The specification, lesson 2.2.
- Ny fil (valgfri): Guidelines for complaints, which the specification mentions.

---

# Lektion 2.3: Connect mail, calendar, and files

- id: claude-2-3
- Modul: 2 · Features
- Niveau: 2
- Læringsmål (én sætning): You can connect an app and decide what Claude may read and change.
- Måltype: Operation
- Hjælp: Vist
- Kæde: ingen
- Rytme: Text → Click-through → Quiz
- Abonnement: All
- Status: Seen December 14, 2026: Plugins with the tabs All, Connectors, and Skills. A plugin has the tabs Overview, Files, and Permissions and the button "Try in chat". Under Permissions, each tool has four choices: Always allow, Needs approval, Always ask, and Blocked. To connect: Add › sign in in the browser › "One last check" › approve. TJEK: the difference between "Needs approval" and "Always ask". TJEK: what the tool for creating a calendar event is called in the Microsoft 365 connector. TJEK: what it looks like on a work account, where the admin controls the connectors. TJEK: English UI labels not verified: All, Connectors, Overview, Files, Permissions, "Try in chat", Always allow, Needs approval, Always ask, Blocked, Add, "One last check", Approve.
- Anslået tid: 7 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: {fornavn}, how often do you copy an email or a meeting into Claude? With a connector, Claude can find it on its own. You decide what it may do.
- Fallback: How often do you copy an email or a meeting into Claude? With a connector, Claude can find it on its own. You decide what it may do.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A connector gives Claude access to another app, for example your mail, your calendar, or your shared drive.

  It lets Claude find and use the things you would otherwise copy in. "What is on my calendar next week?" is something it can answer once your calendar is connected.

  Connectors are on the Plugins page under the Connectors tab, together with skills and plugins. To connect one, you choose the app, click Add, and sign in.

  A connector is made up of several tools: read emails, search files, create an event, send an email. Each tool has its own permission under the Permissions tab:

  - **Always allow:** Claude uses the tool without asking.
  - **Needs approval and Always ask:** Claude asks you before it uses it.
  - **Blocked:** Claude cannot use it.

  Three rules:

  - **Start by letting it read.** Reading is what you need most, and it does not change anything.
  - **Set everything that sends or changes something to Always ask.** An email that has been sent cannot be called back.
  - **Block what you do not need.**

  On a work account, an admin decides which connectors are allowed. If you cannot find one, ask IT.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: the Plugins page with the tabs All, Connectors, and Skills, the list of connectors (Gmail, Google Calendar, Microsoft 365, and more), the Microsoft 365 page with the tabs Overview, Files, and Permissions, the sign-in screen "One last check", the list of tools with the four choices, a chat after "Try in chat".
- Sammenhæng: In the practice copy, Microsoft 365 connects only to Nordlys' practice data. No real sign-in.
- Miwas indledning: Nordlys uses Microsoft 365. Connect Kim's calendar so Claude can read it, but cannot create events without asking.
- Trin:
  1. instruktion: Open the page where connectors are. | mål: Plugins | kvittering: This is where plugins, skills, and connectors are. | fejlklik: Projects: A project keeps the work for one task together. Connectors are under Plugins. | hint: Plugins lights up.
  2. instruktion: Show only the connectors. | mål: The Connectors tab | kvittering: Now you only see connectors. | fejlklik: The Skills tab: Those are workflows. You are looking for connectors. | hint: Connectors lights up.
  3. instruktion: Choose the connector that gives access to Kim's calendar. | mål: Microsoft 365 | kvittering: It gives access to mail, calendar, and files. | fejlklik: Google Calendar: Nordlys uses Microsoft 365. Slack: That is for messages. | hint: Microsoft 365 lights up.
  4. instruktion: Connect it. | mål: Add → Approve (in "One last check") | kvittering: Connected. Now you need to decide what Claude may do. | fejlklik: Try in chat: It is not connected yet. | hint: Add lights up, then Approve.
  5. instruktion: Make sure Claude asks you before it creates an event in the calendar. | mål: The Permissions tab → the tool for creating an event (TJEK: name) → Always ask | kvittering: Now Claude asks before it creates an event. It can still read. | fejlklik: Always allow: Then it creates events without asking. Blocked on the read tool: Then Claude cannot read the calendar. | hint: Permissions lights up, then Always ask next to the tool.
  6. instruktion: Try the connector. Ask what Kim has on his calendar next week. | mål: Try in chat → send the question that is ready | kvittering: Claude has read the calendar and shows Kim's meetings next week. It has not changed anything. | fejlklik: – | hint: Try in chat lights up.
- Miwas afrunding: Claude can now read Kim's calendar, but asks before it creates anything.

## Miwas afrunding
It may read, but it must ask before it changes anything. Next time, you build your first skill, so Claude does a task the same way every time.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The tabs on Plugins, the four choices under Permissions, the sign-in flow, which connectors exist, and what the tools are called.
- Kilde til fakta: UI check December 14, 2026, lines 3.2.1–3.2.2 and the section "Nyt fra desktop-optagelsen" (Permissions, adding a connector). The specification, lesson 2.3. The connectors' names from `content/sandbox-connectors/catalog.json`.

---

# Lektion 2.4: Build your first skill

- id: claude-2-4
- Modul: 2 · Features
- Niveau: 2
- Læringsmål (én sætning): You have built a skill from a task you do often.
- Måltype: Operation + writing
- Hjælp: Vist
- Kæde: Skills
- Rytme: Video → Click-through → Text box → Quiz
- Abonnement: TJEK for Free
- Status: Seen December 14, 2026: Plugins › Add ⌄ with Upload plugin, Add custom connector, Create a plugin, Create with Claude, and Add marketplace. In a chat: /skill-creator. "Record a skill" has not been found. TJEK: whether "Create with Claude" makes a skill or a plugin. TJEK: how the skill is saved at the end. TJEK: whether Free can make skills. TJEK: English UI labels not verified: Add, Upload plugin, Add custom connector, Create a plugin, Create with Claude, Add marketplace, Save, Close, Skills tab.
- Anslået tid: 10 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: {fornavn}, have you done {opgave_1} the same way at least three times? Then you can save the way you do it as a skill, and Claude will do the same next time.
- Fallback: Do you have a task you have done the same way at least three times? Then you can save the way you do it as a skill, and Claude will do the same next time.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): A skill is a saved workflow that Claude can use again. The long explanation is in the Understand AI lesson "Understand what a skill is". Here you build one.

  It is for a task you have done the same way at least three times. Replies to complaints, the weekly status, or a standard quote. A task you have only done once is not ready yet.

  The quickest way:

  - **Do the task well in a chat.** Adjust the answer until it is the way you want it.
  - **Ask Claude to make a skill from the chat.** For example, write "Make a skill from the way we solved this". You can also type /skill-creator in the message box.
  - **Read it through, and save it.**

  You can also start from the Plugins page: Choose Add and Create with Claude, and describe the task.

  Whichever way you choose, the skill must say four things: when it is used, what it needs, the steps, and what the result looks like.

  An example of the steps in a skill for complaints:

  > 1. Read the complaint, and find out what went wrong.
  > 2. Look up the rule in the FAQ.
  > 3. Write a reply of no more than 150 words in Nordlys' tone. Start with an apology, and say what we will do now.
  > 4. Do not promise a discount. Write that Kim will get back to them.

  Never write customer names or confidential numbers in a skill. It is used again, for many customers and maybe by many colleagues.
- Video, titel: From a good chat to a skill
- Video, længde: 1:45
- Video, manuskript:
  1. Skærm: a chat where Kim has gotten a good reply to a complaint and adjusted it twice. Speak: "Kim has answered complaints the same way many times. This reply is good. Now the way he does it needs to be saved."
  2. Skærm: Kim types "Make a skill from the way we solved this." Speak: "Kim asks Claude to make a skill from the chat."
  3. Skærm: Claude shows a draft with four parts: when, what it needs, steps, and result. Speak: "Claude writes when the skill is used, what it needs, the steps, and what the reply should look like."
  4. Skærm: the draft. The line "Bølgegrøn Kaffe" is highlighted and changed to "the customer". Speak: "Kim reads it through. There is a customer name. It has to go, because the skill should work for all customers."
  5. Skærm: the skill is saved. Speak: "Then Kim saves it."
  6. Skærm: the Plugins page › the Skills tab with the new skill. Speak: "Now it is under Plugins together with your other skills."
  7. Skærm: Plugins › Add ⌄ open, "Create with Claude" is highlighted. Speak: "You can also start here and describe the task to Claude."
  8. Teaser (5–10 sec.). Skærm: a new, empty chat with the cursor in the message box. Speak: "The skill is ready. Next time, you use it here."

## KLIK SELV
- Skærme: the Plugins page, the Add ⌄ menu, the "Create with Claude" chat, three finished descriptions to choose from, Claude's draft of the skill, the skill under the Skills tab.
- Sammenhæng: The click-through shows the way from the Plugins page. In the open task, the user writes the four things for their own skill.
- Miwas indledning: Kim wants a skill for replies to complaints. Start from the Plugins page.
- Trin:
  1. instruktion: Open the page where your skills are. | mål: Plugins | kvittering: This is where plugins, skills, and connectors are. | fejlklik: Your library: This is where the things Claude has made are. Skills are under Plugins. | hint: Plugins lights up.
  2. instruktion: Find the menu where you make something new. | mål: Add ⌄ | kvittering: Here you can upload, create, or make something together with Claude. | fejlklik: The Skills tab: It shows the skills you have. You need to make a new one. | hint: Add lights up.
  3. instruktion: Choose to make it together with Claude. | mål: Create with Claude | kvittering: Now you describe the task, and Claude builds it. | fejlklik: Upload plugin: That is for a file you already have. Add custom connector: That is for connecting an app. | hint: Create with Claude lights up.
  4. instruktion: Describe the task. Choose the description that is precise enough. | mål: "When a business customer complains about a delivery: find out what went wrong, look up the rule in the FAQ, and write a reply of no more than 150 words in our tone. Never promise a discount." | kvittering: It says when it is used, the steps, and what the reply should look like. | fejlklik: "Reply to complaints": Too vague. When, based on what, and what should the reply look like? "Tell Bølgegrøn Kaffe they get a 10% discount": There is a customer name and a promise. Those must not be in a skill. | hint: The right description lights up.
  5. instruktion: Read Claude's draft, and save the skill. | mål: Save (TJEK: the button's name) | kvittering: Saved. | fejlklik: Close: Then it is not saved. | hint: Save lights up.
  6. instruktion: Find your new skill. | mål: The Skills tab → "Reply to complaints" | kvittering: There it is. You can use it next time. | fejlklik: The Connectors tab: Skills are on the tab next to it. | hint: The Skills tab lights up.
- Miwas afrunding: Your first skill is saved.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Take {opgave_1}, or another task you have done the same way at least three times. Write the four things for a skill: when it is used, what it needs, the steps, and what the result looks like. No names or confidential numbers.
- Opgave, egen opgave (fallback): Take a task you have done the same way at least three times. Write the four things for a skill: when it is used, what it needs, the steps, and what the result looks like. No names or confidential numbers.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim answers complaints from business customers like Bølgegrøn Kaffe several times a week. Write the four things for a skill that replies to a complaint from a business customer.
- Opgave, rollevariant salg: Write the four things for a skill that writes a follow-up after a sales meeting.
- Opgave, rollevariant marketing: Write the four things for a skill that makes three social media posts from a newsletter.
- Opgave, rollevariant økonomi: Write the four things for a skill that writes a friendly reminder for an overdue invoice.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): intet
- Kriterier:
  1. id: hvornaar | beskrivelse: Says when the skill should be used.
  2. id: trin | beskrivelse: Has steps that Claude must follow, in order.
  3. id: resultat | beskrivelse: Says what the result should look like: length, format, or tone.
  4. id: ingen_navne | beskrivelse: Does not include names of customers or people, or confidential numbers. | skal: ja
- Hint 1: What do you do yourself, step by step, when you do the task?
- Hint 2: Write four headings: When. What it needs. Steps. Result. Fill in one at a time. Write "the customer" instead of a name.
- Hint 3 (eksempel på god løsning): "When: when a business customer complains about a late or wrong delivery. What it needs: the complaint and the order number. Steps: 1. Find out what went wrong. 2. Look up the rule in the FAQ. 3. Write a reply that starts with an apology and says what we will do now. 4. Do not promise a discount. Result: a reply of no more than 150 words in our tone, ready to send."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Reply nicely to Bølgegrøn Kaffe, and give them a 10% discount on the next invoice."

## Miwas afrunding
Your skill is built. Next time, you use it on a real complaint and see that Claude follows the steps.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The Add menu and its items, "Create with Claude", /skill-creator, how a skill is saved, and whether Free can make skills.
- Kilde til fakta: UI check December 14, 2026, line 3.2.4 (the Add menu and /skill-creator) and "Kunne ikke tjekkes" ("Record a skill"). The specification, lesson 2.4.

---

# Lektion 2.5: Use a skill

- id: claude-2-5
- Modul: 2 · Features
- Niveau: 2
- Læringsmål (én sætning): You can use your own skill and a ready-made skill in a chat and in a project.
- Måltype: Operation
- Hjælp: Støttet
- Kæde: Skills
- Rytme: Text → Click-through → Quiz
- Abonnement: TJEK for Free
- Status: The specification (Anthropic's help pages, December 14, 2026): You find skills by typing a slash or clicking the + button. Public plugins are labeled Verified or Community. The slash menu was seen December 14, 2026. TJEK: how you can see that Claude is using a skill. TJEK: whether the labels are translated in other languages. TJEK: whether Free can use skills. TJEK: English UI labels not verified: Skills tab.
- Anslået tid: 6 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Do you remember the skill you built in "Build your first skill"? {fornavn}, now it is time to use it on a real complaint.
- Fallback: Do you remember the skill you built in "Build your first skill"? Now it is time to use it on a real complaint.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Once you have a skill, you can start it in two ways: You choose it yourself, or Claude brings it up when the task fits.

  It is for getting the same result every time, without writing the prompt again. It works both in a regular chat and in a project.

  Here is how:

  - **See which skills you have.** They are on the Plugins page under the Skills tab.
  - **Choose one yourself.** Type a slash (/) in the message box, or click the + button, and choose the skill. Then you are sure it is used.
  - **Let Claude find it.** If you describe a task that fits the skill, Claude can start using it on its own.
  - **Check that it is in use.** Claude shows when it uses a skill. Check that the answer follows the steps.

  You can also use skills that others have made. They come with a plugin when you install it. Check who made them before you use them:

  - **Verified:** a public plugin that is labeled as checked.
  - **Community:** a public plugin that other users have made. Read what it does before you use it.

  Plugins come up in "Install a plugin".
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: a new chat, the slash menu with Kim's skill "Reply to complaints" and two other skills, the message box with the complaint from Bølgegrøn Kaffe ready, Claude's answer with a line that shows the skill was used (TJEK: what it looks like).
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Miwas indledning: Bølgegrøn Kaffe has complained again. Use your skill.
- Trin:
  1. instruktion: Start a new chat. | mål: New chat | kvittering: A new chat. | fejlklik: An old chat: Start over, so only the skill guides the answer. | hint: After 2 wrong clicks, no highlight: New chat is at the top of the sidebar.
  2. instruktion: Open the list of your skills from the message box. | mål: Type / in the message box | kvittering: Here are your skills. | fejlklik: Plugins in the sidebar: You can see them there, but you start them from the message box. | hint: After 2 wrong clicks, no highlight: Type a slash in the message box. The + button works too.
  3. instruktion: Choose your skill for complaints. | mål: "Reply to complaints" | kvittering: The skill is selected. | fejlklik: Another skill: That one is for something else. Find the one you built. | hint: After 2 wrong clicks, no highlight: You built it in the last lesson.
  4. instruktion: The complaint is ready in the message box. Send it. | mål: Send | kvittering: The answer starts with an apology, builds on the FAQ, and does not promise a discount. Those are the steps from your skill. | fejlklik: – | hint: After 2 wrong clicks, no highlight: The Send button is in the message box.
  5. instruktion: Find the place that shows Claude used the skill. | mål: The line next to the answer that shows the skill (TJEK) | kvittering: There it is. Now you know the answer followed your workflow. | fejlklik: The answer text: Look above the answer. | hint: After 2 wrong clicks, no highlight: It is shown next to the answer, not in it.
- Miwas afrunding: The same recipe, without writing the prompt again.

## Miwas afrunding
Your skill works. In the module on skills and plugins, you make it so good that your colleagues can use it too. Next time, you look at plugins: packages of skills and connectors.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The slash menu, the fact that skills are also in the + menu, how Claude shows that a skill is in use, and the Verified and Community labels.
- Kilde til fakta: The specification, lesson 2.5 (the help pages). UI check December 14, 2026, line 1.2.3 and the image claude-3.2.4-skraastreg-menu.png (the slash menu).

---

# Lektion 2.6: Install a plugin

- id: claude-2-6
- Modul: 2 · Features
- Niveau: 2
- Læringsmål (én sætning): You can find, assess, and install a plugin.
- Måltype: Operation
- Hjælp: Vist
- Kæde: Plugins
- Rytme: Text → Click-through → Quiz
- Abonnement: All
- Status: Seen December 14, 2026: Plugins brings together plugins, skills, and connectors. A plugin has the tabs Overview, Files, and Permissions and the button "Try in chat". The specification: Your own come first. Public plugins are labeled Verified or Community. On Team and Enterprise, an owner decides which plugins members may add. TJEK: what the install button is called (Add has been seen for connectors). TJEK: whether the catalog has a plugin for customer service. TJEK: English UI labels not verified: All, Overview, Files, Permissions, "Try in chat", Always ask, Blocked, Add.
- Anslået tid: 6 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: {fornavn}, you have built a skill and connected a calendar. A plugin is those two things in one package. Here you find a ready-made plugin, assess it, and install it.
- Fallback: You have built a skill and connected a calendar. A plugin is those two things in one package. Here you find a ready-made plugin, assess it, and install it.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A plugin is a package that brings together skills and connectors for one purpose, for example sales, finance, or customer service.

  It gives you a complete setup with one install, so you do not have to build it yourself.

  The difference between the three:

  - **A connector** gives access to an app, for example your calendar.
  - **A skill** is a workflow, for example replying to a complaint.
  - **A plugin** is a package with both.

  All three are on the Plugins page. Your own come first.

  Check three things before you install:

  - **Who is behind it?** Look at the label. Verified is checked. Community is made by other users.
  - **What does it contain?** The Overview and Files tabs show which skills and connectors come with it.
  - **What does it get access to?** The Permissions tab shows what each tool may do. Set everything that sends or changes something to Always ask, as you learned in "Connect mail, calendar, and files".

  If in doubt, leave it. A plugin can get access to your mail and your company's files.

  On Team and Enterprise, an owner decides which plugins members may add. If you cannot install one, ask IT.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: the Plugins page with the All tab and a search, three customer service plugins (one Verified, one Community, and one with no description), the plugin's page with the tabs Overview, Files, and Permissions, the install button.
- Miwas indledning: Kim wants to try a ready-made plugin for customer service. Find one you are comfortable installing.
- Trin:
  1. instruktion: Open the page with plugins. | mål: Plugins | kvittering: Your own come first. The public ones are below them. | fejlklik: Projects: Plugins is further down the sidebar. | hint: Plugins lights up.
  2. instruktion: Find a plugin for customer service. | mål: The All tab → "Customer Service" (Verified) | kvittering: It is labeled Verified. | fejlklik: "Customer Service Pro" (Community, no description): It may be fine, but you do not know who is behind it or what it does. Choose one you can assess. | hint: "Customer Service" lights up.
  3. instruktion: See which skills and connectors come with it. | mål: The Overview tab | kvittering: Two skills and a connector for mail. | fejlklik: Try in chat: First, see what it contains. | hint: Overview lights up.
  4. instruktion: See what the plugin gets access to. | mål: The Permissions tab | kvittering: It can read and send mail. "Send mail" is set to Always allow. | fejlklik: The Files tab: It shows the contents. Access is on another tab. | hint: Permissions lights up.
  5. instruktion: Make sure it asks you before it sends an email. | mål: "Send mail" → Always ask | kvittering: Now it asks before anything is sent. | fejlklik: Blocked on "Read mail": Then it cannot read the customer's email, and then it cannot help you. | hint: Always ask next to "Send mail" lights up.
  6. instruktion: Install the plugin. | mål: The install button (TJEK: Add) | kvittering: Installed. The two skills are now in the slash menu. | fejlklik: – | hint: The button lights up.
- Miwas afrunding: You checked the label, the contents, and the access before you installed.

## Miwas afrunding
Label, contents, and access. Those are the three things you check every time. Next time in this chain, you build your own plugin for the team. First, you need to see how Claude makes something you can share.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The tabs on Plugins and on a plugin, the Verified and Community labels, the install button, and who decides on Team and Enterprise.
- Kilde til fakta: UI check December 14, 2026, lines 3.2.1–3.2.2 and "Nyt fra desktop-optagelsen" (the Overview, Files, and Permissions tabs and the "Try in chat" button). The specification, lesson 2.6.
- Ny skærm: three fictional customer service plugins in the practice copy. They must not look like real plugins.

---

# Lektion 2.7: Make an artifact you can share

- id: claude-2-7
- Modul: 2 · Features
- Niveau: 2
- Læringsmål (én sætning): You can get Claude to make something that lives on outside the chat, and share it.
- Måltype: Operation
- Hjælp: Vist
- Kæde: Artifacts
- Rytme: Video → Click-through → Quiz
- Abonnement: All for docs, presentations, and designs. Paid for more
- Status: Seen December 14, 2026: Your library › Artifacts › "Create something new" with Docs, Slides, Spreadsheets (Beta), Design, Data, and Whiteboard (Beta). In the message box, / gives the items Doc, Slides, Design, and Dashboard. An artifact opens in the right-hand panel with "Ask Claude". The specification: Data requires a paid plan. A new artifact is visible only to you until you share it. TJEK: how to share, and who you can share with on each plan. TJEK: whether you can edit a doc directly. TJEK: English UI labels not verified: "Create something new", Docs, Slides, Spreadsheets (Beta), Design, Data, Whiteboard (Beta), "Ask Claude", Share, Close.
- Anslået tid: 7 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: {fornavn}, an answer in the chat scrolls up and out of sight. If you need to use it again or pass it on, it should be an artifact.
- Fallback: An answer in the chat scrolls up and out of sight. If you need to use it again or pass it on, it should be an artifact.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): An artifact is something Claude makes that you can open, edit, come back to, and share: a doc, a presentation, a design, a spreadsheet, or a small page.

  It is for anything you need to use again or pass on. A memo for the operations meeting is an artifact. An answer you read once can just stay in the chat.

  Here is how:

  - **Ask for it.** Write that you want it as a doc, or type / in the message box, and choose Doc, Slides, Design, or Dashboard.
  - **Open it.** The artifact opens in a panel next to the chat.
  - **Edit it.** Ask for changes in the chat, or use "Ask Claude" in the panel.
  - **Find it again.** Everything you have made is under Your library › Artifacts.
  - **Share it.** A new artifact is private. Only you can see it until you share it.

  Under Your library › Artifacts, you can also start from scratch with "Create something new": Docs, Slides, Spreadsheets, Design, Data, and Whiteboard. Everyone can make docs, slides, and designs. Data requires a paid plan. Spreadsheets and Whiteboard are in beta.

  Only share what the recipient is allowed to see. What you may share, and with whom, comes up in the module on working together.
- Video, titel: From answer to doc
- Video, længde: 1:30
- Video, manuskript:
  1. Skærm: a chat with a long answer about the operations meeting. Speak: "The answer is good, but it scrolls out of sight. Kim needs to send it to his colleagues."
  2. Skærm: Kim types "Make it a memo I can send to the operations meeting." Speak: "Ask for it as a doc."
  3. Skærm: a card with the memo in the chat. It opens in the panel on the right. Speak: "Now it is an artifact. It opens next to the chat."
  4. Skærm: Kim uses "Ask Claude" in the panel: "Make point three shorter." The line changes. Speak: "You edit it without searching through the chat."
  5. Skærm: Your library › Artifacts with the memo at the top. Speak: "Everything you have made is in Your library. This is where you find it again next week."
  6. Skærm: the share button is highlighted. Speak: "A new artifact is private. Only you can see it until you share it."
  7. Teaser (5–10 sec.). Skærm: the memo in the panel with two empty spots for colleagues at the top. Speak: "Next time, you write in the same doc, several people at once."

## KLIK SELV
- Skærme: a chat with an answer about the operations meeting in week 40, the message box with three ready-made messages to choose from, the artifact card, the panel on the right with "Ask Claude", Your library › Artifacts, the share dialog (TJEK).
- Miwas indledning: Kim needs to send a memo from the operations meeting to his colleagues. Make it a doc.
- Trin:
  1. instruktion: Ask Claude to turn the answer into a memo you can send. Choose the message that does it. | mål: "Make it a one-page memo I can send to the operations meeting." | kvittering: Claude has made a doc. | fejlklik: "Make the answer shorter": Then it gets shorter, but it stays in the chat. | hint: The right message lights up.
  2. instruktion: Open the doc. | mål: The artifact card in the chat | kvittering: It opens next to the chat. | fejlklik: The + button: The doc is already made. Click on it. | hint: The card lights up.
  3. instruktion: Point three is too long. Ask for it to be shorter without leaving the doc. | mål: Ask Claude in the panel → "Make point three shorter." | kvittering: Point three is fixed. The rest is the same. | fejlklik: The message box in the chat: That works too, but here you edit the doc directly. | hint: Ask Claude lights up.
  4. instruktion: It is next week. Find the memo again. | mål: Your library | kvittering: This is where the things Claude has made are. | fejlklik: Search: That works too, but everything you have made is collected in Your library. | hint: Your library lights up.
  5. instruktion: Open the list of artifacts, and find the memo. | mål: Artifacts → "Memo, operations meeting week 40" | kvittering: There it is. | fejlklik: Scheduled: Those are tasks that run on their own. | hint: Artifacts lights up, then the memo.
  6. instruktion: Share the memo. | mål: The share button (TJEK: name and location) | kvittering: Now the people you share it with can see it. Until now, it was only you. | fejlklik: Close: Then you are still the only one who can see it. | hint: The button lights up.
- Miwas afrunding: A memo you can edit, find again, and share.

## Miwas afrunding
Now your work lives on after the chat. Next time in this chain, you and your colleagues write in the same doc. First, you will see how Claude searches many places and shows its sources.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The word "artifact" and the name Your library › Artifacts, the items in "Create something new" and in the slash menu, "Ask Claude" in the panel, which types require a paid plan, and how to share.
- Kilde til fakta: UI check December 14, 2026, lines 1.2.3 and 1.2.4. The specification, lesson 2.7. The minutes from the operations meeting in week 40 in `content/sandbox-world/files/`.

---

# Lektion 2.8: Do research with sources

- id: claude-2-8
- Modul: 2 · Features
- Niveau: 2
- Læringsmål (én sætning): You can order research that shows its sources.
- Måltype: Operation + writing
- Hjælp: Vist
- Kæde: ingen
- Rytme: Video → Click-through → Text box → Quiz
- Abonnement: Paid. TJEK
- Status: Seen December 14, 2026: the + button › Research (an option you turn on). Web search is always included. The pricing page lists Research under Pro. TJEK: whether Free has Research. TJEK: how the report and the sources are shown. TJEK: English UI labels not verified: Research, "Upload or add files".
- Anslået tid: 10 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: {fornavn}, some questions cannot be answered with one search. Here you ask Claude to search many places and show where the answer comes from.
- Fallback: Some questions cannot be answered with one search. Here you ask Claude to search many places and show where the answer comes from.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Research is a feature where Claude searches many places, reads, and puts together an answer with sources.

  It is for questions that need more sources than a regular search, for example "What do other logistics companies do about delays before Christmas?". Claude can find a single fact, such as opening hours, without Research. Web search is always included.

  Research takes longer. Claude searches in several rounds and delivers a report.

  Here is how: Click the + button, and choose Research. Write the task, and send it.

  Include four things in the task:

  - **What the answer is for.** For example, a talk at the operations meeting.
  - **What it is about, and what it is not about.** For example, only Danish companies, only the last two years.
  - **Which sources you trust.** For example, trade associations, newspapers, and the companies' own websites.
  - **What the answer should look like.** For example, five points with a source next to each.

  Open at least one source yourself, and see whether it says what Claude writes. How to check sources is covered in the Understand AI lessons on fact-checking.

  Research requires a paid plan. If you have Free, you practice here in the practice copy.
- Video, titel: An answer with sources
- Video, længde: 1:40
- Video, manuskript:
  1. Skærm: the message box. Speak: "Kim has to give a talk about delays before Christmas. That takes more than one search."
  2. Skærm: the + button opens, Research is highlighted and turned on. Speak: "Click the plus, and turn on Research."
  3. Skærm: the task is typed with purpose, scope, sources, and format. Speak: "Say what the answer is for, what it is about, which sources you trust, and what it should look like."
  4. Skærm: Claude shows that it is searching in several rounds. Speak: "Claude searches in several rounds. It takes a few minutes."
  5. Skærm: the report with five points and a source next to each. Speak: "You get a report with the sources next to each point."
  6. Skærm: a source is opened. Speak: "Open at least one source yourself, and see whether it says what Claude writes."
  7. Skærm: the report again. Speak: "If the source does not say it, ask Claude where it comes from."

## KLIK SELV
- Skærme: the message box, the + menu with Research, a research task that is ready, Claude's progress, the report with sources, a source opened.
- Variant: If the user has Free (saved in "Check which plan you have"), Miwa first says: "Research requires a paid plan. Here you practice in the practice copy."
- Miwas indledning: Kim needs an overview of what others do about delays before Christmas. Order a research report.
- Trin:
  1. instruktion: Open the menu where you turn on tools. | mål: The + button | kvittering: This is where files and tools are. | fejlklik: The model button: Here you choose the model and effort. Research is in the + menu. | hint: The + button lights up.
  2. instruktion: Turn on research. | mål: Research | kvittering: Research is turned on. | fejlklik: Upload or add files: That is for your own files. You need to search the web. | hint: Research lights up.
  3. instruktion: The task is ready. Send it. | mål: Send | kvittering: Claude searches in several rounds. It takes a little time. | fejlklik: – | hint: Send lights up.
  4. instruktion: The report is ready. Open it. | mål: The report | kvittering: Five points with a source next to each. | fejlklik: – | hint: The report lights up.
  5. instruktion: Open the source for the first point, and see whether it says the same thing. | mål: The source for point 1 | kvittering: The source says the same thing. That habit is what makes the report trustworthy. | fejlklik: The source for another point: Start with the first one. | hint: The source for point 1 lights up.
- Miwas afrunding: You have ordered research and checked a source.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Find a question from {opgave_1} that needs several sources. Write a research task for Claude with the purpose, the scope, the sources you trust, and what the answer should look like. Send it, and then write which source you checked yourself.
- Opgave, egen opgave (fallback): Find a question from your work that needs several sources. Write a research task for Claude with the purpose, the scope, the sources you trust, and what the answer should look like. Send it, and then write which source you checked yourself.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Bølgegrøn Kaffe has complained about delays in December. Kim wants to know what other Danish logistics companies do about delays before Christmas. Write the research task, send it, and write which source you checked.
- Opgave, rollevariant salg: Write a research task about what your three biggest competitors offer new customers this year.
- Opgave, rollevariant marketing: Write a research task about how companies in your industry use newsletters for regular customers.
- Opgave, rollevariant økonomi: Write a research task about how fuel prices have changed over the last two years, and what that means for transport companies.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): intet
- Kriterier:
  1. id: formaal | beskrivelse: Says what the answer is for.
  2. id: afgraensning | beskrivelse: Limits the topic, for example by country, period, or industry.
  3. id: kilder | beskrivelse: Asks for sources or says which sources Claude should use.
  4. id: tjekket | beskrivelse: Writes in the chat which source they opened themselves, and whether it matched.
- Hint 1: What do you need the answer for? Start with that.
- Hint 2: Write four things: what the answer is for, what it is about and not about, which sources you trust, and what the answer should look like. Then open one source.
- Hint 3 (eksempel på god løsning): "I am giving a talk at the operations meeting about delays before Christmas. Find out what Danish logistics companies have done over the last two years to avoid or handle delays in December. Use trade associations, trade media, and the companies' own websites. Give me five points with a source next to each." Afterward: "I opened the source for point 2. It says the same thing."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "What do you do about delays?" No sources checked.

## Miwas afrunding
An answer with sources, and you checked one of them yourself. Next time, you let Claude do the math on a spreadsheet instead of guessing the numbers.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): That Research is in the + menu, that web search is always included, which plan Research requires, and how the report shows the sources.
- Kilde til fakta: UI check December 14, 2026, line 2.1.4. The specification, lesson 2.8 (the pricing page lists Research under Pro).

---

# Lektion 2.9: Analyze a spreadsheet

- id: claude-2-9
- Modul: 2 · Features
- Niveau: 2
- Læringsmål (én sætning): You can get calculations and a chart from a file and check them.
- Måltype: Operation + writing
- Hjælp: Vist
- Kæde: ingen
- Rytme: Video → Click-through → Text box → Quiz
- Abonnement: TJEK
- Status: Attaching was seen December 14, 2026 (the + button › "Upload or add files"). TJEK: whether Claude calculates in code by default. TJEK: which plan it requires. The Data template under Artifacts requires a paid plan (the specification). TJEK: English UI labels not verified: "Upload or add files".
- Anslået tid: 10 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: {fornavn}, numbers are where a wrong answer costs the most. Here you let Claude do the math on a spreadsheet and check that the numbers hold up.
- Fallback: Numbers are where a wrong answer costs the most. Here you let Claude do the math on a spreadsheet and check that the numbers hold up.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Claude can calculate from a file instead of guessing the numbers. You attach the spreadsheet, and Claude works out totals, variances, and patterns.

  It is for spreadsheets you have attached: Where are we furthest from the budget? Which customers are the least satisfied? Which week was the warehouse full?

  Here is how:

  - **Attach the spreadsheet**, as you learned in "Attach a file".
  - **Ask a specific question.** "Which three line items are furthest from the budget?" is better than "What do the numbers say?"
  - **Ask for the calculation behind it.** Then you can see which cells and formulas the answer is based on.
  - **Ask for a chart** if you need to show the numbers to others.
  - **Check at least one number yourself** in the spreadsheet.

  Why check? The spreadsheet itself can have an error. In Nordlys' Budget 2026, the formula for Fuel only adds up three quarters. If you just ask for the biggest variance, you get Fuel. If you ask for the calculation behind it, you see the error.

  Tell the difference between "is linked to" and "is caused by". Did overtime go up at the same time as the number of parcels? Then they are linked. Whether one caused the other, you only know once you have asked the people who were there.
- Video, titel: Three numbers and a chart
- Video, længde: 1:45
- Video, manuskript:
  1. Skærm: the + button › "Upload or add files" › Budget 2026. Speak: "Kim attaches Budget 2026."
  2. Skærm: the question "Which three line items are furthest from the budget? Show the variance in kroner." Speak: "Ask a specific question."
  3. Skærm: the answer: Fuel DKK 435,000 better than budget, Warehouse revenue DKK 430,000 over, Pick/pack revenue DKK 400,000 over. Speak: "Claude does the math and finds three line items."
  4. Skærm: "Make a chart of the variances." A bar chart appears. Speak: "If you need to show it to others, ask for a chart."
  5. Skærm: "Show the calculation behind Fuel." Claude shows that the formula only includes Q1 to Q3. With Q4, the variance is DKK 125,000 over budget. Speak: "Ask for the calculation behind it. Here it turns out that the formula in the spreadsheet is missing a quarter. Fuel is not the best line item. It is over budget."
  6. Skærm: the spreadsheet open with the cell highlighted. Speak: "Check at least one number yourself. That is how you catch the error before it ends up in a report."

## KLIK SELV
- Skærme: the message box, the + menu, the file picker, three ready-made messages to choose from at each step, the answers written in advance, a bar chart.
- Sammenhæng: When the user has to choose a message, three ready-made suggestions are shown. The open task comes afterward.
- Miwas indledning: Kim's manager wants to know where Nordlys is furthest from the budget in 2026. Find out, and check the number.
- Trin:
  1. instruktion: Attach Budget 2026. | mål: The + button → Upload or add files → Budget 2026 | kvittering: The spreadsheet is in the message box. | fejlklik: Prisliste 2026: Those are prices, not the budget. Research: The answer is in your own file. | hint: The + button lights up, then Budget 2026.
  2. instruktion: Ask about the biggest variances. Choose the most specific question. | mål: "Which three line items are furthest from the budget? Show the variance in kroner." | kvittering: Claude points to Fuel, Warehouse revenue, and Pick/pack revenue. | fejlklik: "What do the numbers say?": Too vague. What do you want to know? | hint: The specific question lights up.
  3. instruktion: Kim's manager wants it shown visually. Ask for a chart. | mål: "Make a bar chart of the three variances." | kvittering: A bar chart with the three line items. | fejlklik: "Make it look nice": Claude does not know what you mean. Ask for a chart. | hint: The message with the chart lights up.
  4. instruktion: Fuel looks too good. Ask for the calculation behind it. | mål: "Show the calculation behind Fuel. Which cells is it based on?" | kvittering: The formula in the spreadsheet only adds up Q1–Q3. With Q4, Fuel is DKK 125,000 over budget, not DKK 435,000 under. | fejlklik: "Are you sure?": Claude answers yes or no. You need to see the calculation. | hint: The message about the calculation lights up.
  5. instruktion: Open the spreadsheet, and find the cell with the total for Fuel. | mål: Cell F8 (the formula =SUM(B8:D8)) | kvittering: There is the error. The formula should have been =SUM(B8:E8). You found it because you checked. | fejlklik: Another cell: Find the Fuel row and the Total column. | hint: The cell lights up.
- Miwas afrunding: Three numbers, a chart, and an error you caught because you asked for the calculation.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Find a spreadsheet from {opgave_1} without names or confidential numbers. Attach it, and write what you want to know. Ask for the calculation behind it, and write which number you check yourself in the spreadsheet, and whether it matched.
- Opgave, egen opgave (fallback): Find a spreadsheet from your work without names or confidential numbers. Attach it, and write what you want to know. Ask for the calculation behind it, and write which number you check yourself in the spreadsheet, and whether it matched.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Attach Kundetilfredshed 2026 Q3 (customer satisfaction). Find out which customers are the least satisfied, and whether Bølgegrøn Kaffe is among them. Ask for the calculation behind it, and write which number you checked.
- Opgave, rollevariant salg: Attach an export of your sales by month, and ask which months stand out. Ask for the calculation, and check one number.
- Opgave, rollevariant marketing: Attach the numbers for your newsletters, and ask which topics get the most clicks. Ask for the calculation, and check one number.
- Opgave, rollevariant økonomi: Attach a budget, and ask where the variances are biggest. Ask for the calculation, and check one number.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Kundetilfredshed 2026 Q3 (`content/sandbox-world/files/kundetilfredshed-2026-q3.csv`) for the case.
- Kriterier:
  1. id: konkret | beskrivelse: Asks the spreadsheet a specific question, not just "what do the numbers say".
  2. id: beregning | beskrivelse: Asks for the calculation behind the answer.
  3. id: tjekket | beskrivelse: Writes which number they checked themselves in the spreadsheet, and whether it matched.
- Hint 1: What would you like to be able to tell your manager afterward? Ask about that.
- Hint 2: Write your question, and add: "Show the calculation behind it." Then open the spreadsheet, and find one of the numbers.
- Hint 3 (eksempel på god løsning): "Which three customers have the lowest score in Q3? Show the score and the calculation behind it." Afterward: "I checked Bølgegrøn Kaffe's score in the spreadsheet. It matches."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Analyze this." No calculation and nothing checked.

## Miwas afrunding
The answer, the calculation, and one number you checked yourself. Next time, you set up a task that Claude does every week without you.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Whether Claude calculates in code by default, how charts are shown, and which plan it requires.
- Kilde til fakta: UI check December 14, 2026, line 1.2.2 (attaching). Budget 2026 in `content/sandbox-world/budget.json`: row 8 (Fuel) has the formula =SUM(B8:D8), which is missing Q4. With Q4, the total for Fuel is DKK -1,925,000 against a budget of DKK -1,800,000.

---

# Lektion 2.10: Schedule tasks that run on their own

- id: claude-2-10
- Modul: 2 · Features
- Niveau: 2
- Læringsmål (én sætning): You can set up a recurring task that runs at a set time.
- Måltype: Operation
- Hjælp: Vist
- Kæde: ingen
- Rytme: Text → Click-through → Quiz
- Abonnement: Paid
- Status: Seen December 14, 2026: Your library › Scheduled › New ⌄ with "Create with Claude", "Configure manually", and "Start from a template". The "New scheduled task" dialog has Name, Instructions, a selector with Auto, Default model, and Trigger: Schedule (Daily and a time), GitHub event, or API, plus Advanced settings. Scheduled tasks run in the cloud and can be paused by tools that need approval. TJEK: whether Schedule has the option "Weekly" and a day of the week (the specification mentions hourly, daily, weekly, weekdays, and manual). TJEK: that the selector with Auto also has Manual. TJEK: the button that saves. TJEK: English UI labels not verified: New, "Create with Claude", "Configure manually", "Start from a template", "New scheduled task", Name, Instructions, Auto, Manual, Default model, Trigger, Schedule, Daily, Weekly, GitHub event, API, Advanced settings, Save, Cancel.
- Anslået tid: 7 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: {fornavn}, is there something in {opgave_1} you do every week at the same time? Then Claude can do it before you get in.
- Fallback: Is there something you do every week at the same time? Then Claude can do it before you get in.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A scheduled task is a task you describe once, and Claude does it at a set time.

  It is for the weekly status and the morning overview. Kim wants a list of late orders every Monday at 7 a.m. That is a scheduled task. Something you only need once is not.

  The task runs in the cloud, so your computer does not need to be on.

  Include four things in the instructions:

  - **When.** For example, every Monday at 7 a.m.
  - **What, and in which format.** For example, a table with order, customer, and number of days late.
  - **What it builds on.** For example, the order list and the calendar.
  - **Who gets the result.** For example, only you.

  Choose on purpose whether Claude should ask first (Manual) or go ahead on its own (Auto). The task runs without you being there. Choose ask first when it can send or change something. If it asks, it pauses until you have answered. You learn more about this in "Decide what Claude can do without asking".

  Here is how: Go to Your library › Scheduled, and choose New and Configure manually. Fill in the name and instructions, choose Schedule, and save.

  Look through your scheduled tasks once a month. Delete the ones you do not use.

  Scheduled tasks require a paid plan. If you have Free, you practice here in the practice copy.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: the sidebar with Your library, Scheduled with an empty list, the New ⌄ menu, the "New scheduled task" dialog with three ready-made names and three ready-made instructions to choose from, Trigger with Schedule, the selector with Auto and Manual.
- Variant: If the user has Free (saved in "Check which plan you have"), Miwa first says: "Scheduled tasks require a paid plan. Here you practice in the practice copy."
- Miwas indledning: Kim wants a list of late orders every Monday at 7 a.m. Set it up.
- Trin:
  1. instruktion: Find your scheduled tasks. | mål: Your library → Scheduled | kvittering: This is where tasks that run on their own are. The list is empty. | fejlklik: Projects: A project keeps a task together, but does not run on its own. Artifacts: That is what Claude has made. | hint: Your library lights up, then Scheduled.
  2. instruktion: Make a new task, and fill it in yourself. | mål: New ⌄ → Configure manually | kvittering: The "New scheduled task" dialog is open. | fejlklik: Start from a template: You can do that too, but here you fill it in yourself. | hint: New lights up, then Configure manually.
  3. instruktion: Give the task a name you will recognize. | mål: "Late orders, Monday" | kvittering: A name that says what it does. | fejlklik: "Task 1": In a month, you will not know what it does. | hint: The right name lights up.
  4. instruktion: Choose the instructions that are precise enough to run without you. | mål: "Make a table of orders that are more than one day late: order, customer, number of days. Base it on the order list from Friday. Show it only to me." | kvittering: It says what to make, based on what, in which format, and for whom. | fejlklik: "Make a status": Too vague. Which status, based on what? "Write to the customers with late orders that we are sorry": Then it sends to the customers without you having seen it. | hint: The right instructions light up.
  5. instruktion: Choose when it should run. | mål: Trigger → Schedule → Weekly, Monday at 7 a.m. (TJEK: the option's name) | kvittering: Monday morning, before the week gets going. | fejlklik: Daily: Kim only needs it on Mondays. GitHub event: That is for developers. | hint: Schedule lights up, then Monday at 7 a.m.
  6. instruktion: Make sure Claude asks first before it does something you have not asked for. | mål: The selector with Auto → Manual | kvittering: Now it asks first. The task pauses until you have answered. | fejlklik: Auto: Then it goes ahead on its own without you being there. Default model: Here you choose the model. You are looking for the field that says Auto. | hint: The selector lights up, then Manual.
  7. instruktion: Save the task. | mål: Save (TJEK: the button's name) | kvittering: Saved. It runs for the first time on Monday at 7 a.m., even if your computer is off. | fejlklik: Cancel: Then it is not saved. | hint: Save lights up.
- Miwas afrunding: It runs on Monday. Look through your scheduled tasks once a month.

## Miwas afrunding
Now a task runs without you being there. You now have the tools the rest of the course builds on. In the next module, you make designs and presentations that look like your company.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Where Scheduled is (Your library), the New menu, the fields in "New scheduled task", the options under Schedule, the names Manual and Auto, and that the tasks run in the cloud.
- Kilde til fakta: UI check December 14, 2026, lines 4.2.4 and 4.1.3 (permission mode Manual/Auto). The specification, lesson 2.10 (Anthropic's documentation on scheduled tasks).
