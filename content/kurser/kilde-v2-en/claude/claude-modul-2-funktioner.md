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
- Med kontekst: Which of two freight partners is cheaper, {fornavn}? Comparing two prices takes a moment. But what happens when delivery time and terms have to be included too? The choice is at the bottom of the model menu from "Get to know the models".
- Fallback: Which of two freight partners is cheaper? Comparing two prices takes a moment. But what happens when delivery time and terms have to be included too? The choice is at the bottom of the model menu from "Get to know the models".

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): You can choose how thoroughly Claude works on a task before you get an answer. In the app, this is called Effort.

  Think about how you would approach the task yourself. A quick answer suits simple things. A thorough answer suits the things you would spend time on yourself. It takes longer and uses more of your usage.

  You now have two different choices. The model decides who answers. Effort decides how much work the model puts into this particular task. For example, you can keep the same model and ask for a thorough answer.

  Effort is in the model menu below the message box. You have five levels:

  - **Low:** a quick answer. For correcting a text, translating a sentence, or getting three ideas.
  - **Medium:** the app's recommendation. Good for most things.
  - **High and Extra high:** a thorough answer. For comparing several agreements, making a plan, following a calculation with several steps, or reading a long document.
  - **Max:** for the very hardest tasks. It uses 4 times as much of your usage or more, so only use it when High is not enough.

  Rule of thumb: Would a colleague answer on the spot? Choose Low. Would your colleague say "Let me work that out"? Choose High.

  An example. Kim has to choose between two freight partners for Funen. With Low, Kim gets a short answer that points to the cheapest one. With High, Claude compares price, delivery time, and terms one by one and tells Kim what to check before signing.

  If the answer misses something, try a higher level. The rule from "Get to know the models" still applies: If the answer is still too thin, switch models. You still need to check what has been included in the calculation yourself.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: the message box with a task ready to send ("Compare the two freight partners for zone 3 in the attached overview, and recommend one."), the Fragtpartnere-oversigt file attached, the model menu with Effort and the five levels, a short answer (Low) and a thorough answer (High) written in advance.
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Miwas indledning: Compare the two freight partners twice. Keep the question, and only change how thoroughly Claude answers.
- Trin:
  1. instruktion: Open the menu where you choose the model. | mål: The model button below the message box | kvittering: Effort is at the bottom of the menu. | fejlklik: The + button: It opens files and tools. | hint: After 2 wrong clicks, no highlight: It is the same button you used to choose a model.
  2. instruktion: Choose a quick answer. | mål: Effort → Low | kvittering: Low is selected. | fejlklik: Haiku 5.5: That is a model. Here you choose how carefully it thinks. Max: That is the most thorough level. You need the quickest. | hint: After 2 wrong clicks, no highlight: The quickest level is at the top under Effort.
  3. instruktion: Send the task that is ready. | mål: Send | kvittering: That was quick. The answer is three lines and points to the cheapest one. | fejlklik: – | hint: After 2 wrong clicks, no highlight: The Send button is in the message box.
  4. instruktion: Start a new chat. The task is ready again. | mål: New chat | kvittering: Same task, new chat. | fejlklik: The message box in the old chat: Then Claude can see the first answer. Start over. | hint: After 2 wrong clicks, no highlight: New chat is at the top of the sidebar.
  5. instruktion: Now choose a thorough answer. | mål: The model button → Effort → High | kvittering: High is selected. | fejlklik: Max: It uses 4 times as much or more. High is enough here. Medium: That is the app's default. You need to go one level up. | hint: After 2 wrong clicks, no highlight: Go to Effort again, and choose the level above Medium.
  6. instruktion: Send the task. | mål: Send | kvittering: That took longer. The answer compares price, delivery time, and terms one by one and tells Kim what to check. | fejlklik: – | hint: After 2 wrong clicks, no highlight: The Send button is in the message box.
- Miwas afrunding: Same question, two answers. Delivery time and terms were only included in the thorough one. Good thing you saw both.

## Miwas afrunding
Now you can choose both who answers and how thoroughly. A single term in an agreement can change the whole recommendation. Where will you keep the files you use week after week? Next time, you collect them in a project.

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
- Med kontekst: When you work on {opgave_1}, which files do you open almost every time, {fornavn}? You can give them a permanent place in a project, together with the rules that apply to the task.
- Fallback: Which files do you look up every time the same customer writes again? You can give them a permanent place in a project, together with the rules that apply to the task.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): A project collects files, instructions, and chats about one task or one topic. The chats in a project are called threads.

  It is for the task you do again and again. Kim answers complaints from the same customer every week and explains everything from the start each time. That is a project. For a single email, a regular chat is enough.

  Make a project when you can tick at least two of these three:

  - **It comes back.** You will need it next week too.
  - **It uses the same files.** For example, an FAQ, a price list, or a contract.
  - **It needs specific rules.** For example, a tone, a length, or something you must never promise.

  Here is how: Open Projects, and choose New project. Give it a name that says what it is for. On the Context tab, you attach the files and write the project's instructions. Then start a thread in the project.

  The project's instructions apply only in the project. They come on top of your own instructions from "Tell Claude how to answer", which still apply everywhere.

  The project remembers on its own. What Claude learns in the project stays in the project.

  New projects have Project coordinator turned on. It splits larger tasks into parts and keeps working in the background. It is in beta.

  Still check whether the answer is actually based on the files and follows the rules.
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
- Miwas indledning: Create a project where you can collect the complaints from Bølgegrøn Kaffe.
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
- Opgave, egen opgave (med pladsholdere): Write the instructions for a project about {opgave_1}. They should only apply to that task: rules, tone, and what Claude should build on. Also write which two files you would add. No names or customer details.
- Opgave, egen opgave (fallback): Choose a task from your work that comes back. Write the instructions for a project about it: rules, tone, and what Claude should build on. Also write which two files you would add. No names or customer details.
- Opgave, eksempel-case (Bølgegrøn Kaffe): You are Kim. Bølgegrøn Kaffe is upset about late deliveries, and you must not promise a discount without asking your manager. Which two files should be close at hand when the customer writes? Name them, and write the instructions that should only apply in the project "Complaints, Bølgegrøn Kaffe".
- Opgave, rollevariant salg: A new quote for warehouse space often starts with the same two files. Which ones will you choose? Write the instructions that should apply to the quotes, and what you never promise.
- Opgave, rollevariant marketing: Which two files do you use every time you write the monthly newsletter? Name them, and write the instructions for the project: the tone and the length.
- Opgave, rollevariant økonomi: You want a project for the comments in the monthly report. Write the instructions, and name the two files the comments should build on.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): FAQ kundeservice and Tone of voice Nordlys (`content/sandbox-world/files/`) for the case.
- Kriterier:
  1. id: saerligt | beskrivelse: The instructions are specific to the task and would not fit everything the user does, such as language or "keep it short", which belongs in the user's own instructions.
  2. id: regel | beskrivelse: Mentions at least one rule, tone, or layout that Claude must follow.
  3. id: filer | beskrivelse: Names two files that belong to the task.
  4. id: intet_fortroligt | beskrivelse: Does not include personal data, customer details, or confidential numbers. | skal: ja
- Hint 1: What would you tell a temp who had to do the task tomorrow?
- Hint 2: Write one rule about the tone and one about what Claude must not promise or do. Then name the two files.
- Hint 3 (eksempel på god løsning): "You help with replies to complaints from one business customer about late deliveries. Answer based on the FAQ, and follow the tone guide. Apologize first, and explain the cause briefly. Never promise a discount or compensation. Instead, write that I will get back to them. No more than 150 words. Files: the customer service FAQ and the tone guide."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Always answer in English, and be friendly."

## Miwas afrunding
Now you have the material for the case in one place. Next time in this chain, you open the project to your colleagues. But if you also need to find time for a meeting with the customer, the answer is somewhere else entirely: in your calendar. You give Claude access to it now.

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
- Med kontekst: When do you have time for a meeting next week, {fornavn}? That question needs access to your calendar. How much access does Claude actually need?
- Fallback: When do you have time for a meeting next week? That question needs access to your calendar. How much access does Claude actually need?

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A connector gives Claude access to another app, for example your calendar, your mail, or your shared drive.

  With access to your calendar, Claude can answer "Which meetings do I have next week?". Then you do not have to copy the meetings into the chat.

  Connectors are on the Plugins page under the Connectors tab, together with skills and plugins. To connect one, you choose the app, click Add, and sign in.

  A connector is made up of several tools: read emails, search files, create an event, send an email. Open the connector, and see what it can do. Each tool has its own permission under the Permissions tab:

  - **Always allow:** Claude uses the tool without asking.
  - **Needs approval and Always ask:** Claude asks you before it uses it.
  - **Blocked:** Claude cannot use it.

  Start with as little access as possible:

  - **Start by letting it read.** Reading is what you need most, and it does not change anything. But a calendar can also hold confidential meetings, so only give the access the task needs.
  - **Set everything that sends or changes something to Always ask.** An email that has been sent cannot be called back. That way, you have time to check both the content and the recipient.
  - **Block what you do not need.**

  On a work account, an admin decides which connectors are allowed. If you are missing one, ask IT.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: the Plugins page with the tabs All, Connectors, and Skills, the list of connectors (Gmail, Google Calendar, Microsoft 365, and more), the Microsoft 365 page with the tabs Overview, Files, and Permissions, the sign-in screen "One last check", the list of tools with the four choices, a chat after "Try in chat".
- Sammenhæng: In the practice copy, Microsoft 365 connects only to Nordlys' practice data. No real sign-in.
- Miwas indledning: Nordlys uses Microsoft 365. Connect Kim's calendar, and decide what Claude may do.
- Trin:
  1. instruktion: Open the page where connectors are. | mål: Plugins | kvittering: This is where plugins, skills, and connectors are. | fejlklik: Projects: A project keeps the work for one task together. Connectors are under Plugins. | hint: Plugins lights up.
  2. instruktion: Show only the connectors. | mål: The Connectors tab | kvittering: Now you only see connectors. | fejlklik: The Skills tab: Those are workflows. You are looking for connectors. | hint: Connectors lights up.
  3. instruktion: Choose the connector that gives access to Kim's calendar. | mål: Microsoft 365 | kvittering: It gives access to mail, calendar, and files. | fejlklik: Google Calendar: Nordlys uses Microsoft 365. Slack: That is for messages. | hint: Microsoft 365 lights up.
  4. instruktion: Connect it. | mål: Add → Approve (in "One last check") | kvittering: Connected. Now you need to decide what Claude may do. | fejlklik: Try in chat: It is not connected yet. | hint: Add lights up, then Approve.
  5. instruktion: Make sure Claude asks you before it creates an event in the calendar. | mål: The Permissions tab → the tool for creating an event (TJEK: name) → Always ask | kvittering: Now Claude asks before it creates an event. It can still read. | fejlklik: Always allow: Then it creates events without asking. Blocked on the read tool: Then Claude cannot read the calendar. | hint: Permissions lights up, then Always ask next to the tool.
  6. instruktion: Try the connector. Ask what Kim has on his calendar next week. | mål: Try in chat → send the question that is ready | kvittering: Claude has read the calendar and shows Kim's meetings next week. It has not changed anything. | fejlklik: – | hint: Try in chat lights up.
- Miwas afrunding: Claude can read Kim's calendar and must ask before it creates anything.

## Miwas afrunding
It may read, but it must ask before it changes anything. A connector gives Claude access to what you need. But how do you get it to follow the same approach every time? Next time, you build your first skill.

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
- Med kontekst: Think of the last time you worked on {opgave_1}, {fornavn}. Which of your corrections have you also made before? If you have done the task the same way at least three times, you can save the way you do it as a skill.
- Fallback: Think of the last text you got help writing. Which of your corrections have you written before? If you have done the task the same way at least three times, you can save the way you do it as a skill.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): A skill is a workflow you save so Claude can use it again. The long explanation is in the Understand AI lesson "Understand what a skill is". Here you build one.

  It is for a task you have done the same way at least three times. Replies to complaints, the weekly status, or a standard quote. A task you have only done once is not ready yet.

  The quickest way starts with a chat where you were happy with the answer:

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

  Never write customer names or confidential numbers in a skill. It is used again, for many customers and maybe by many colleagues. Numbers that can change do not belong there either. Refer to the current price list, so an old price does not stick around.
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
- Miwas indledning: Build a skill for Kim's replies to complaints. Start from the Plugins page.
- Trin:
  1. instruktion: Open the page where your skills are. | mål: Plugins | kvittering: This is where plugins, skills, and connectors are. | fejlklik: Your library: This is where the things Claude has made are. Skills are under Plugins. | hint: Plugins lights up.
  2. instruktion: Find the menu where you make something new. | mål: Add ⌄ | kvittering: Here you can upload, create, or make something together with Claude. | fejlklik: The Skills tab: It shows the skills you have. You need to make a new one. | hint: Add lights up.
  3. instruktion: Choose to make it together with Claude. | mål: Create with Claude | kvittering: Now you describe the task, and Claude builds it. | fejlklik: Upload plugin: That is for a file you already have. Add custom connector: That is for connecting an app. | hint: Create with Claude lights up.
  4. instruktion: Describe the task. Choose the description that is precise enough. | mål: "When a business customer complains about a delivery: find out what went wrong, look up the rule in the FAQ, and write a reply of no more than 150 words in our tone. Never promise a discount." | kvittering: It says when it is used, the steps, and what the reply should look like. | fejlklik: "Reply to complaints": Too vague. When, based on what, and what should the reply look like? "Tell Bølgegrøn Kaffe they get a 10% discount": There is a customer name and a promise. Those must not be in a skill. | hint: The right description lights up.
  5. instruktion: Read Claude's draft, and save the skill. | mål: Save (TJEK: the button's name) | kvittering: Saved. | fejlklik: Close: Then it is not saved. | hint: Save lights up.
  6. instruktion: Find your new skill. | mål: The Skills tab → "Reply to complaints" | kvittering: There it is. You can use it next time. | fejlklik: The Connectors tab: Skills are on the tab next to it. | hint: The Skills tab lights up.
- Miwas afrunding: Your first skill is ready.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Take {opgave_1}, or another task you have done the same way at least three times. Write the four things for a skill: when it should be used, what it needs, which steps it should take, and what the result should look like. No names or confidential numbers.
- Opgave, egen opgave (fallback): Choose a task you have done at least three times the same way. Write the four things for a skill: when it should be used, what it needs, which steps it should take, and what the result should look like. No names or confidential numbers.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim answers complaints from business customers several times a week. Write a skill for those replies. Use the Bølgegrøn Kaffe case as inspiration, and describe the four things so the workflow also fits other customers.
- Opgave, rollevariant salg: Describe the four things in a skill that helps you follow up after a customer meeting.
- Opgave, rollevariant marketing: Describe the four things in a skill that makes social media posts from a newsletter and follows your tone guide.
- Opgave, rollevariant økonomi: Describe the four things in a skill that writes a friendly reminder for an overdue invoice.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): intet
- Kriterier:
  1. id: hvornaar | beskrivelse: Says when the skill should be used.
  2. id: trin | beskrivelse: Has at least three steps that Claude must follow, in order.
  3. id: resultat | beskrivelse: Says what the result should look like: length, tone, or layout.
  4. id: ingen_navne | beskrivelse: Does not include names of customers or people, personal data, or numbers that are confidential or change. | skal: ja
- Hint 1: What do you always do first when you do the task? And then?
- Hint 2: Write four short sections: When. What it needs. Steps. Result. Fill in one at a time. Write "the customer" instead of a name.
- Hint 3 (eksempel på god løsning): "When: when I need to reply to a complaint from a business customer about a late or wrong delivery. What it needs: the customer's message and the order number. Steps: 1. Find out what went wrong. 2. Look up the rule in the FAQ. 3. Apologize, and say what we will do now. 4. Do not promise a discount or compensation. Result: a reply of no more than 150 words in a friendly tone without jargon, ready to send."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "A skill that replies to Bølgegrøn Kaffe and gives them a 10% discount on the next invoice."

## Miwas afrunding
You have saved the approach itself. Next time, you use it on a new complaint and see whether Claude follows the steps.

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
- Med kontekst: Bølgegrøn Kaffe has written again, {fornavn}. Can you get the same short, friendly reply without repeating all your corrections? That is what the skill from "Build your first skill" is for.
- Fallback: Bølgegrøn Kaffe has written again. Can you get the same short, friendly reply without repeating all your corrections? That is what the skill from "Build your first skill" is for.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): You can choose a skill yourself or let Claude bring it up when the task fits.

  The goal is that the approach stays the same, while the answer itself fits the new case. You do not have to write the prompt again. It works both in a regular chat and in a project, where the fixed steps can use the project's files.

  Here is how:

  - **See which skills you have.** They are on the Plugins page under the Skills tab.
  - **Choose it yourself.** Type a slash (/) in the message box, or click the + button, and choose the skill from the list. Then you are sure it is used.
  - **Let Claude choose.** Describe the task as you usually would. If it fits the skill, Claude can start using it on its own.
  - **Check that it is in use.** Claude shows when it uses a skill. Does the answer follow the steps you described? If you are unsure, choose the skill yourself, and try again.

  You can also use skills that others have made. They come with a plugin when you install it. Notice the label:

  - **Verified:** a public plugin that is labeled as checked.
  - **Community:** a public plugin that other users have made.

  Check who is behind it, and read what the skill does before you use it. What information does it use, and what does it ask Claude to do?

  Plugins come up in "Install a plugin".
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: a new chat, the slash menu with Kim's skill "Reply to complaints" and two other skills, the message box with the complaint from Bølgegrøn Kaffe ready, Claude's answer with a line that shows the skill was used (TJEK: what it looks like).
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Miwas indledning: Bølgegrøn Kaffe has complained again. Use your skill on the new complaint.
- Trin:
  1. instruktion: Start a new chat. | mål: New chat | kvittering: A new chat. | fejlklik: An old chat: Start over, so only the skill guides the answer. | hint: After 2 wrong clicks, no highlight: New chat is at the top of the sidebar.
  2. instruktion: Open the list of your skills from the message box. | mål: Type / in the message box | kvittering: Here are your skills. | fejlklik: Plugins in the sidebar: You can see them there, but you start them from the message box. | hint: After 2 wrong clicks, no highlight: Type a slash in the message box. The + button works too.
  3. instruktion: Choose your skill for complaints. | mål: "Reply to complaints" | kvittering: The skill is selected. | fejlklik: Another skill: That one is for something else. Find the one you built. | hint: After 2 wrong clicks, no highlight: You built it in the last lesson.
  4. instruktion: The complaint is ready in the message box. Send it. | mål: Send | kvittering: The answer starts with an apology, builds on the FAQ, and does not promise a discount. Those are the steps from your skill. | fejlklik: – | hint: After 2 wrong clicks, no highlight: The Send button is in the message box.
  5. instruktion: Find the place that shows Claude used the skill. | mål: The line next to the answer that shows the skill (TJEK) | kvittering: There it is. Now you know the answer followed your workflow. | fejlklik: The answer text: Look above the answer. | hint: After 2 wrong clicks, no highlight: It is shown next to the answer, not in it.
- Miwas afrunding: The apology came first, and the customer got no promises of a discount. Those are two things you can check in the next reply.

## Miwas afrunding
Your skill works. In the module on skills and plugins, you make it so good that your colleagues can use it too. But what if customer service needs both a skill for complaints and a connector to mail? Those two things can be combined in a plugin. You look at that next time.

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
- Med kontekst: {fornavn}, you have built a skill and connected a calendar. A plugin is those two things in one ready-made package. What will you check before you install a package that others have made?
- Fallback: You have built a skill and connected a calendar. A plugin is those two things in one ready-made package. What will you check before you install a package that others have made?

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A plugin brings together skills and connectors for one purpose, for example customer service, sales, or finance.

  You get a complete setup with one install instead of building it yourself. Start by looking at what is in the package.

  Imagine that you need to answer a complaint from your inbox:

  - **A connector** gives Claude access to an app, for example your mail.
  - **A skill** is a workflow, for example how the complaint should be answered.
  - **A plugin** is a package with both.

  All three are on the Plugins page. Your own come first.

  Check three things before you install:

  - **Who is behind it?** Look at the label. Verified is checked. Community is made by other users.
  - **What does it contain?** The Overview and Files tabs show which skills and connectors come with it.
  - **What does it get access to?** The Permissions tab shows what each tool may do. A customer service plugin has no reason to read your accounts. Set everything that sends or changes something to Always ask, as you learned in "Connect mail, calendar, and files".

  If in doubt, leave it. A plugin can get access to your mail and your company's files. Only install the ones you need. That makes it easier to keep track of the permissions you have given.

  On Team and Enterprise, an owner decides which plugins members may add. If you cannot install one, ask IT.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: the Plugins page with the All tab and a search, three customer service plugins (one Verified, one Community, and one with no description), the plugin's page with the tabs Overview, Files, and Permissions, the install button.
- Miwas indledning: Kim wants to try a ready-made plugin for customer service. Find one, and check it before you install.
- Trin:
  1. instruktion: Open the page with plugins. | mål: Plugins | kvittering: Your own come first. The public ones are below them. | fejlklik: Projects: Plugins is further down the sidebar. | hint: Plugins lights up.
  2. instruktion: Find a plugin for customer service. | mål: The All tab → "Customer Service" (Verified) | kvittering: It is labeled Verified. | fejlklik: "Customer Service Pro" (Community, no description): It may be fine, but you do not know who is behind it or what it does. Choose one you can assess. | hint: "Customer Service" lights up.
  3. instruktion: See which skills and connectors come with it. | mål: The Overview tab | kvittering: Two skills and a connector for mail. | fejlklik: Try in chat: First, see what it contains. | hint: Overview lights up.
  4. instruktion: See what the plugin gets access to. | mål: The Permissions tab | kvittering: It can read and send mail. "Send mail" is set to Always allow. | fejlklik: The Files tab: It shows the contents. Access is on another tab. | hint: Permissions lights up.
  5. instruktion: Make sure it asks you before it sends an email. | mål: "Send mail" → Always ask | kvittering: Now it asks before anything is sent. | fejlklik: Blocked on "Read mail": Then it cannot read the customer's email, and then it cannot help you. | hint: Always ask next to "Send mail" lights up.
  6. instruktion: Install the plugin. | mål: The install button (TJEK: Add) | kvittering: Installed. The two skills are now in the slash menu. | fejlklik: – | hint: The button lights up.
- Miwas afrunding: You looked at the label, the contents, and the permissions before you chose to install the package.

## Miwas afrunding
Label, contents, and access. Those are the three things you check every time. Next time in this chain, you build your own plugin for the team. Now you have the tools to write a good reply. But how do your colleagues benefit from what is in your chat? You will see that first.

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
- Med kontekst: Your colleagues need your overview for the operations meeting, {fornavn}. How do you give it to them without sending the whole chat? An answer in the chat scrolls up and out of sight. An artifact stays.
- Fallback: Your colleagues need your overview for the operations meeting. How do you give it to them without sending the whole chat? An answer in the chat scrolls up and out of sight. An artifact stays.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): An artifact is a piece of work Claude makes that you can open, edit, come back to, and share: a doc, a presentation, a design, a spreadsheet, or a small page.

  It is for anything you need to use again or pass on. A memo for the operations meeting is an artifact. An answer you read once can just stay in the chat.

  Here is how:

  - **Ask for it.** Write that you want it as a doc, or type / in the message box, and choose Doc, Slides, Design, or Dashboard.
  - **Open it.** The artifact opens in a panel next to the chat.
  - **Edit it.** Ask for changes in the chat, or use "Ask Claude" in the panel.
  - **Find it again.** Everything you have made is under Your library › Artifacts.
  - **Share it.** A new artifact is private. Only you can see it until you share it.

  Under Your library › Artifacts, you can also start from scratch with "Create something new": Docs, Slides, Spreadsheets, Design, Data, and Whiteboard. Everyone can make docs, slides, and designs. Data requires a paid plan. Spreadsheets and Whiteboard are in beta.

  Read the text through the recipient's eyes before you share. What does "as agreed yesterday" mean to a colleague who was not in the chat?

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
- Miwas indledning: Kim needs to send a memo from the operations meeting to his colleagues. Turn the answer into a doc, and share it.
- Trin:
  1. instruktion: Ask Claude to turn the answer into a memo you can send. Choose the message that does it. | mål: "Make it a one-page memo I can send to the operations meeting." | kvittering: Claude has made a doc. | fejlklik: "Make the answer shorter": Then it gets shorter, but it stays in the chat. | hint: The right message lights up.
  2. instruktion: Open the doc. | mål: The artifact card in the chat | kvittering: It opens next to the chat. | fejlklik: The + button: The doc is already made. Click on it. | hint: The card lights up.
  3. instruktion: Point three is too long. Ask for it to be shorter without leaving the doc. | mål: Ask Claude in the panel → "Make point three shorter." | kvittering: Point three is fixed. The rest is the same. | fejlklik: The message box in the chat: That works too, but here you edit the doc directly. | hint: Ask Claude lights up.
  4. instruktion: It is next week. Find the memo again. | mål: Your library | kvittering: This is where the things Claude has made are. | fejlklik: Search: That works too, but everything you have made is collected in Your library. | hint: Your library lights up.
  5. instruktion: Open the list of artifacts, and find the memo. | mål: Artifacts → "Memo, operations meeting week 40" | kvittering: There it is. | fejlklik: Scheduled: Those are tasks that run on their own. | hint: Artifacts lights up, then the memo.
  6. instruktion: Share the memo. | mål: The share button (TJEK: name and location) | kvittering: Now the people you share it with can see it. Until now, it was only you. | fejlklik: Close: Then you are still the only one who can see it. | hint: The button lights up.
- Miwas afrunding: Your colleagues can now open the memo directly. You can edit it and find it again.

## Miwas afrunding
Your colleagues have the overview. Next time in this chain, you all write in the same doc. First, there is one question left that your own files cannot answer: What do other logistics companies do when deliveries are late in the run-up to Christmas? That needs Claude to search many places and show its sources.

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
- Med kontekst: A company writes "We always let you know in good time". What does that tell you about the rest of the industry, {fornavn}? Not much. Some questions need several sources, and you need to be able to see where the answer comes from.
- Fallback: A company writes "We always let you know in good time". What does that tell you about the rest of the industry? Not much. Some questions need several sources, and you need to be able to see where the answer comes from.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): With Research, Claude searches many places, reads, and puts together an answer with sources.

  It is for questions where you need to compare several sources, for example "What do other logistics companies do about delays before Christmas?". Claude can find a single fact, such as opening hours, without Research. Web search is always included.

  Research takes longer. Claude searches in several rounds and delivers a report.

  Here is how: Click the + button, and choose Research. Write the task, and send it.

  Include four things in the task:

  - **What the answer is for.** For example, a talk at the operations meeting.
  - **What it is about, and what it is not about.** For example, only Danish companies, only the last two years.
  - **Which sources you trust.** For example, trade associations, newspapers, and the companies' own websites.
  - **What the answer should look like.** For example, five points with a source next to each.

  "What do others do about delays?" is hard to check afterward. With the four things, you know what the report needs to do.

  Open at least one source yourself, and see whether it actually says what Claude writes. How to check sources is covered in the Understand AI lessons on fact-checking.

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
- Miwas indledning: Kim needs an overview of what others do about delays before Christmas. Order a research report, and then check a source.
- Trin:
  1. instruktion: Open the menu where you turn on tools. | mål: The + button | kvittering: This is where files and tools are. | fejlklik: The model button: Here you choose the model and effort. Research is in the + menu. | hint: The + button lights up.
  2. instruktion: Turn on research. | mål: Research | kvittering: Research is turned on. | fejlklik: Upload or add files: That is for your own files. You need to search the web. | hint: Research lights up.
  3. instruktion: The task is ready. Send it. | mål: Send | kvittering: Claude searches in several rounds. It takes a little time. | fejlklik: – | hint: Send lights up.
  4. instruktion: The report is ready. Open it. | mål: The report | kvittering: Five points with a source next to each. | fejlklik: – | hint: The report lights up.
  5. instruktion: Open the source for the first point, and see whether it says the same thing. | mål: The source for point 1 | kvittering: The source says the same thing. That habit is what makes the report trustworthy. | fejlklik: The source for another point: Start with the first one. | hint: The source for point 1 lights up.
- Miwas afrunding: You have ordered research and checked one claim. Do the same with the conclusions you want to use.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Find a question from {opgave_1} that needs several sources. Write a research task for Claude with the purpose, the scope, the sources you trust, and what the answer should look like. Also write which source you will check yourself.
- Opgave, egen opgave (fallback): Find a question from your work that needs several sources. Write a research task for Claude with the purpose, the scope, the sources you trust, and what the answer should look like. Also write which source you will check yourself.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Bølgegrøn Kaffe has complained about delays in December. Kim wants to find out how other Danish logistics companies tell their customers about delays before Christmas. Write the research task for Claude. Which source will you open first yourself, and why?
- Opgave, rollevariant salg: You need to know what three competitors charge for warehouse space per pallet. Write the research task, and write which source you will check yourself.
- Opgave, rollevariant marketing: You need to know which topics Danish logistics companies write about on LinkedIn. Write the research task, and write which source you will check yourself.
- Opgave, rollevariant økonomi: You need to know how fuel prices have changed over the last two years, and what that means for transport companies. Write the research task, and write which source you will check yourself.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): intet
- Kriterier:
  1. id: formaal | beskrivelse: Says what the answer is for.
  2. id: afgraensning | beskrivelse: Limits the topic, for example by country, period, or industry.
  3. id: kilder | beskrivelse: Says which sources Claude should use or avoid.
  4. id: tjekket | beskrivelse: Says which source the user will check or has checked themselves.
- Hint 1: What will you do once you have the answer? Write that first.
- Hint 2: Add a country and a period. Then write which sources you trust and what the answer should look like. Finally, choose the source you will open yourself.
- Hint 3 (eksempel på god løsning): "At the operations meeting, I need to suggest how we tell customers about delays in December. Find out what Danish logistics companies have done over the last two years. Use the companies' own websites and trade associations, not blogs. Give me five points with a source next to each. I will check the source the conclusion relies on most myself."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Find everything about delays."

## Miwas afrunding
In a report, you follow a reference back to the source. In a spreadsheet, you can do something similar with a calculation. Next time, you let Claude do the math on a spreadsheet instead of guessing the numbers.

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
- Med kontekst: Imagine you have to explain a number at the next operations meeting, {fornavn}. Can you find the rows behind it? Here you let Claude do the math on a spreadsheet and check that the numbers hold up.
- Fallback: Imagine you have to explain a number at the next operations meeting. Can you find the rows behind it? Here you let Claude do the math on a spreadsheet and check that the numbers hold up.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Claude can calculate from a file instead of guessing the numbers. You attach the spreadsheet, and Claude works out totals, variances, and patterns.

  It is for spreadsheets you have attached: Where are we furthest from the budget? Which customers are the least satisfied? Which week was the warehouse full?

  Here is how:

  - **Attach the spreadsheet**, as you learned in "Attach a file".
  - **Ask a specific question.** "Which three line items are furthest from the budget?" is better than "What do the numbers say?"
  - **Ask for the calculation behind it.** Then you can see which cells and formulas the answer is based on, and whether the right rows are included.
  - **Ask for a chart** if you need to show the numbers to others.
  - **Check at least one number yourself** in the spreadsheet. One check can reveal an error. It does not guarantee that the rest is right.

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
- Miwas indledning: Kim's manager wants to know where Nordlys is furthest from the budget in 2026. Find the variances in Budget 2026, and check a number.
- Trin:
  1. instruktion: Attach Budget 2026. | mål: The + button → Upload or add files → Budget 2026 | kvittering: The spreadsheet is in the message box. | fejlklik: Prisliste 2026: Those are prices, not the budget. Research: The answer is in your own file. | hint: The + button lights up, then Budget 2026.
  2. instruktion: Ask about the biggest variances. Choose the most specific question. | mål: "Which three line items are furthest from the budget? Show the variance in kroner." | kvittering: Claude points to Fuel, Warehouse revenue, and Pick/pack revenue. | fejlklik: "What do the numbers say?": Too vague. What do you want to know? | hint: The specific question lights up.
  3. instruktion: Kim's manager wants it shown visually. Ask for a chart. | mål: "Make a bar chart of the three variances." | kvittering: A bar chart with the three line items. | fejlklik: "Make it look nice": Claude does not know what you mean. Ask for a chart. | hint: The message with the chart lights up.
  4. instruktion: Fuel looks too good. Ask for the calculation behind it. | mål: "Show the calculation behind Fuel. Which cells is it based on?" | kvittering: The formula in the spreadsheet only adds up Q1–Q3. With Q4, Fuel is DKK 125,000 over budget, not DKK 435,000 under. | fejlklik: "Are you sure?": Claude answers yes or no. You need to see the calculation. | hint: The message about the calculation lights up.
  5. instruktion: Open the spreadsheet, and find the cell with the total for Fuel. | mål: Cell F8 (the formula =SUM(B8:D8)) | kvittering: There is the error. The formula should have been =SUM(B8:E8). You found it because you checked. | fejlklik: Another cell: Find the Fuel row and the Total column. | hint: The cell lights up.
- Miwas afrunding: Three numbers, a chart, and an error you caught because you asked for the calculation and checked it yourself. That is what makes the answer useful.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Think of a spreadsheet you use for {opgave_1} without names or confidential numbers. Write what you want to know about the numbers, what you ask Claude to show, and which number you check yourself in the spreadsheet.
- Opgave, egen opgave (fallback): Think of a spreadsheet from your work without names or confidential numbers. Write what you want to know about the numbers, what you ask Claude to show, and which number you check yourself in the spreadsheet.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Use Lagerbelægning uge 40–52 (warehouse occupancy, weeks 40–52). When is the warehouse at risk of being full before the Christmas goods from Bølgegrøn Kaffe arrive? Write your question, ask for the calculation behind it, and choose a number you will check yourself.
- Opgave, rollevariant salg: You have the CRM export. Write what you want to know about which customers are buying less than last year, what you ask Claude to show, and which number you check yourself.
- Opgave, rollevariant marketing: You have Kundetilfredshed 2026 Q3 (customer satisfaction). Write what you want to know about what customers are least satisfied with, what you ask Claude to show, and which number you check yourself.
- Opgave, rollevariant økonomi: You have Budget 2026. Write what you want to know about the variances, what you ask Claude to show, and which number you check yourself.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Lagerbelægning uge 40–52 (`content/sandbox-world/files/lagerbelaegning-uge-40-52.csv`) for the case. Kundetilfredshed 2026 Q3 (`content/sandbox-world/files/kundetilfredshed-2026-q3.csv`), the CRM export (`content/sandbox-world/crm.json`), and Budget 2026 (`content/sandbox-world/budget.json`) for the role variants.
- Kriterier:
  1. id: konkret | beskrivelse: Asks the spreadsheet a specific question, not just "what do the numbers say".
  2. id: beregning | beskrivelse: Asks for the calculation behind the answer or which rows it is based on.
  3. id: tjekket | beskrivelse: Says which number the user will check or has checked themselves in the spreadsheet.
  4. id: intet_personligt | beskrivelse: Does not use a spreadsheet with personal data or confidential numbers. | skal: ja
- Hint 1: What is the one question the numbers should answer?
- Hint 2: Write your question, and add: "Show the calculation for each number." Then choose the number you will look up in the spreadsheet yourself.
- Hint 3 (eksempel på god løsning): "In which weeks from week 40 to 52 is occupancy above 85 percent? Show pallet spaces in use and in total for each week, and the calculation behind it. Write what the numbers show and what you are guessing. I will check week 49 in the spreadsheet myself: 3,864 of 4,200 pallet spaces."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "What do the numbers say?"

## Miwas afrunding
It is useful to spot a variance when you open a spreadsheet. It is even better to get it in time to do something about it. Next time, you set up a task that Claude does every week without you.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Whether Claude calculates in code by default, how charts are shown, and which plan it requires.
- Kilde til fakta: UI check December 14, 2026, line 1.2.2 (attaching). Budget 2026 in `content/sandbox-world/budget.json`: row 8 (Fuel) has the formula =SUM(B8:D8), which is missing Q4. With Q4, the total for Fuel is DKK -1,925,000 against a budget of DKK -1,800,000. The case in the open task is based on `content/sandbox-world/files/lagerbelaegning-uge-40-52.csv` (highest occupancy in week 49: 92 percent, 3,864 of 4,200 pallet spaces).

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
- Med kontekst: If you could have the first part of {opgave_1} done before you get in, {fornavn}, what should be ready for you?
- Fallback: Which task would you like to have done before you get in on Monday morning?

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A scheduled task is a task you describe once, and Claude does it at a set time.

  Think of the first thing you usually check on Monday morning. Kim wants a list of late orders every Monday at 7 a.m. That is a scheduled task. Something you only need once is not.

  The task runs in the cloud. Your computer does not need to be on.

  Make four things clear in the instructions:

  - **When.** For example, every Monday at 7 a.m.
  - **What, and in which format.** For example, a table with order, customer, and number of days late.
  - **What it builds on.** For example, the order list and the calendar.
  - **Who gets the result.** Start with yourself.

  "Make a status every week" gives you something new each time. "Make a table of orders that are more than one day late. Base it on the order list. Show it only to me" gives you something you can act on.

  Choose on purpose whether Claude should ask first (Manual) or go ahead on its own (Auto). The task runs without you being there. Start with asking first, especially when it can send or change something. If it asks, it pauses until you have answered. We go into more depth on this in "Decide what Claude can do without asking".

  Here is how: Go to Your library › Scheduled, and choose New and Configure manually. Fill in the name and instructions, choose Schedule, and save.

  Look through your scheduled tasks once a month. Delete the ones you no longer read.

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
- Miwas afrunding: It runs on Monday. Read the first list, and see whether you can act on it. Change the instructions if something is missing.

## Miwas afrunding
On Monday at 7 a.m., you get the list of delays. You can use it internally. You now have the tools the rest of the course builds on. A new customer has a different question: "Is there room for our Christmas goods?" In the next module, Design, you give the answer on one page.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Where Scheduled is (Your library), the New menu, the fields in "New scheduled task", the options under Schedule, the names Manual and Auto, and that the tasks run in the cloud.
- Kilde til fakta: UI check December 14, 2026, lines 4.2.4 and 4.1.3 (permission mode Manual/Auto). The specification, lesson 2.10 (Anthropic's documentation on scheduled tasks).
