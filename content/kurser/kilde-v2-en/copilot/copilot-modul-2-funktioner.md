# Copilot · Modul 2: Features

*The tools that make Copilot more than a chat.*

What the module does: The learner knows the five tools the rest of the course builds on. Written December 15, 2026, based on `specifikationer/copilot.md`, `pensumkort-data.json`, `formatregler.md` and the lesson template. Nothing in the module has been tried in a real Copilot account. The facts about notebooks come from Microsoft's help pages, seen December 14, 2026. Everything else is marked TJEK.

## Overblik

| Lesson | Goal type | Format | Help | License | Time |
| --- | --- | --- | --- | --- | --- |
| 2.1 Choose a quick or a thorough answer | Hands-on | Text → Click it yourself → Quiz | Shown | No (TJEK) | 6 min. |
| 2.2 Save your best prompts | Hands-on | Text → Click it yourself → Quiz | Shown | No | 6 min. |
| 2.3 Gather a project in a notebook | Hands-on + writing | Video → Click it yourself → Text field → Quiz | Shown (chain: Notebooks) | Partly | 10 min. |
| 2.4 Use a skill | Hands-on | Video → Click it yourself → Quiz | Shown | TJEK | 6 min. |
| 2.5 Schedule tasks that run on their own | Hands-on | Text → Click it yourself → Quiz | Shown | Yes | 7 min. |

The quiz for each lesson is in `kilde-v2/quiz/copilot-modul-2.json`.

## Afvigelser og spørgsmål

1. **2.4 is not finished.** The specification says: "Do not write the lesson until it has been checked." Where the skills are, how you turn them on and which license they need has not been seen in an account. The lesson has the main data, Miwa's texts, a SE text about the parts that do not depend on the buttons, and the quiz. The video script and the click-it-yourself steps wait for the check.
2. **2.5 uses the source "Delivery data",** which the specification mentions. It does not exist in `content/sandbox-world/`. It is listed as a new file under the lesson.
3. **2.3 The Notebooks chain** continues in Share a notebook with your team in the Collaboration module, not in this module. The teaser points there.

---

# Lektion 2.1: Choose a quick or a thorough answer

- id: copilot-2-1
- Modul: 2 · Features
- Niveau: 2
- Læringsmål (én sætning): You can choose whether Copilot answers right away or thinks it through first.
- Rytme: kort
- Måltype: Hands-on
- Hjælp: Vist
- Kæde: ingen
- Licens: No. TJEK
- Plankrav hos Microsoft: Copilot Chat on your work account (TJEK: which options users without a license have).
- Status hos Microsoft: Not tried in an account. The English names "Auto", "Quick response" and "Think deeper" are from Microsoft Learn (Overview of Microsoft 365 Copilot Chat), seen December 15, 2026. TJEK: where the choice is placed today, and which options users without a license have.
- Anslået tid: 6 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: You need to shorten an email and compare two quotes from freight partners, {fornavn}. Which of the two tasks would you give a colleague a little extra time for? You have the same choice in Copilot, also when it comes to {opgave_1}. It takes about six minutes.
- Fallback: You need to shorten an email and compare two quotes from freight partners. Which of the two tasks would you give a colleague a little extra time for? You have the same choice in Copilot. It takes about six minutes.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): You can choose whether Copilot gives you a quick answer or a thorough one. A thorough answer means Copilot thinks it through before it answers.

  First, look at what the task needs. An email can be long and still be easy to shorten. A single line in a quote, on the other hand, can mean you have to compare several numbers and terms.

  **Quick or thorough?**

  - **Quick response** is for simple tasks: rewrite a sentence, fix a typo, suggest three subject lines.
  - **Think deeper** is for tasks you would spend time on yourself: compare two quotes, find the flaws in a plan, work through some numbers, read a long document.

  **A rule of thumb.** Imagine you ask a skilled colleague. Do you get an answer right away? Then choose Quick response. Does your colleague say "Let me take a look at that" and ask for ten minutes? Then choose Think deeper.

  **You wait longer for the thorough answer.** In return, it is more carefully worked out. You still need to check that what the answer says is also in the quotes.

  **If you get a thin answer to a hard task,** try again with Think deeper before you rewrite the prompt. Put the two answers side by side, and look at the difference. You learned how to follow up on an answer in Turn an average answer into a good one.

  **Two tasks from Nordlys**

  - **Quick:** "Make this email shorter."
  - **Thorough:** "Compare the two quotes from the freight partners, and recommend one."

  The name of the choice and where it is can change when Microsoft updates Copilot. Look for Think deeper. Copilot may also be set to Auto, where it chooses for you. (TJEK: placement)
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: an empty chat in the practice copy with a task ready to send ("Compare the two quotes from the shipping partners, and recommend one"), the choice between Quick response and Think deeper (TJEK: placement), a quick answer and a thorough answer to the same task (written in advance).
- Miwas indledning: Send the same task in two ways, and see the difference.
- Trin:
  1. instruktion: The task is ready: two quotes from shipping partners need to be compared. Send it as it is, with a quick answer. | mål: Send | kvittering: That was fast. Read the answer. It is short and makes a recommendation without showing why. | fejlklik: The answer choice: Not yet. First send it with a quick answer. | hint: Send lights up
  2. instruktion: Start a new chat so you can try again. | mål: New chat | kvittering: The task is ready again. | fejlklik: The text box: Start a new chat first so the answers do not mix. | hint: New chat lights up
  3. instruktion: Now ask Copilot to think it through before it answers. | mål: The answer choice → Think deeper (TJEK: placement) | kvittering: Think deeper is selected. | fejlklik: Send: You sent it without choosing Think deeper. Try again. | hint: The answer choice lights up
  4. instruktion: Send the task, and see the difference. | mål: Send | kvittering: It took longer. The answer compares price, delivery and terms one by one and says why it recommends one of them. | fejlklik: ingen | hint: Send lights up
- Miwas afrunding: The quick answer recommended one without showing why. The thorough one compared price, delivery and terms. Which of them would you pass on?

## Miwas afrunding
Quick for simple tasks, thorough for the tasks you would spend time on yourself. Sometimes it takes a while to get a prompt just right. Next time, you save the ones you use again and again.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The name of the choice and which options exist with and without a license.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 2.1. Model: the ChatGPT lesson "Choose a quick or a thorough answer". The case uses `content/sandbox-world/files/fragtpartnere-oversigt.csv`. Not tried in an account.

---

# Lektion 2.2: Save your best prompts

- id: copilot-2-2
- Modul: 2 · Features
- Niveau: 2
- Læringsmål (én sætning): You can save a prompt in Copilot, find it again and share it.
- Rytme: kort
- Måltype: Hands-on
- Hjælp: Vist
- Kæde: ingen
- Licens: No
- Plankrav hos Microsoft: Copilot Chat on your work account (TJEK: whether sharing needs a license).
- Status hos Microsoft: Not tried in an account. The English names "Save prompt", "Your prompts", "Share prompt" and "Share to team" in Copilot Prompt Gallery are from Microsoft Support, seen December 15, 2026. TJEK: whether Prompt Gallery has been replaced by "Prompt Lab" (reported on Microsoft Q&A), where the saved prompts are, whether sharing needs a license, and who can see a shared prompt.
- Anslået tid: 6 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: You got an answer you could use for {opgave_1}, {fornavn}. Before you close the chat, take another look at the prompt that made it work. Now you save it in Copilot, so you do not have to write it from scratch next time. It takes about six minutes.
- Fallback: You got an answer you could use. Before you close the chat, take another look at the prompt that made it work. Now you save it in Copilot, so you do not have to write it from scratch next time. It takes about six minutes.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Copilot has a place where you can save your prompts. You save them once and bring them back in a new chat when you need them again.

  It is for the prompts you use often: the weekly status, replies to a certain kind of email, a standard summary. You reuse the recipe, even when the case is a different one, and you start from something that has worked before.

  **How to do it**

  - **Save a prompt.** Find a prompt that gave a good answer, and select Save prompt.
  - **Find it again.** Your saved prompts are all in one place. Open Your prompts in Prompt Gallery, and pick the one you need.
  - **Use it.** Bring it up, change what is different today, and send it.

  **Share it with your team**

  A prompt that works for you often works for your colleagues too. You can share it so they do not have to start from scratch. (TJEK: whether sharing needs a license)

  Read the prompt through with the next case in mind before you share it.

  - **Remove customer names and numbers.** Others may read a prompt you share. Write "[customer]" or "[amount]" instead. "Write a reply to Bølgegrøn Kaffe about the delay" becomes "Write a reply to [customer] about [case]".
  - **Keep what works.** That may be the tone, the length or the order you want the information in.

  You learned how to turn a prompt into a template with fields to fill in in Save your best prompts as templates.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: the history in the practice copy with the chat "Weekly status for operations", the prompt in the chat with a button to save it, the place with saved prompts (TJEK: the name), a new chat.
- Miwas indledning: Kim writes the same weekly status every Friday. Save Kim's prompt, and use it in a new chat.
- Trin:
  1. instruktion: Open the chat "Weekly status for operations", and find the prompt Kim wrote. | mål: Kim's prompt in the chat "Weekly status for operations" | kvittering: That is the one. It gave a good answer last Friday. | fejlklik: Copilot's answer: That is the answer. You need to save what Kim wrote. | hint: The prompt lights up
  2. instruktion: Save the prompt. | mål: Save prompt (TJEK: placement) | kvittering: Saved. Now it is with your other saved prompts. | fejlklik: Copy: Then you only have it until you copy something else. Save it in Copilot. | hint: Save prompt lights up
  3. instruktion: It is Friday again. Open your saved prompts. | mål: Your prompts (TJEK: the name) | kvittering: Here are all your saved prompts. | fejlklik: The history: It shows old chats. You are looking for your saved prompts. | hint: Your prompts lights up
  4. instruktion: Use the weekly status prompt in a new chat. | mål: "Weekly status for operations" → Use | kvittering: The prompt is in the text box. Change the week number, and send it. | fejlklik: Another prompt: That one is about something else. Find the weekly status. | hint: The weekly status prompt lights up
- Miwas afrunding: The prompt is ready for next Friday. Kim does not have to write the weekly status from scratch.

## Miwas afrunding
The prompt is ready to use again. But you still have to find the contract, the guide and your standard answers to customer questions every time a complaint comes in. Next time, you gather them in one place, in a notebook.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The name of the feature (Prompt Gallery in the PDF, possibly Prompt Lab now), where it is, and whether sharing needs a license.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 2.2. Not tried in an account.

---

# Lektion 2.3: Gather a project in a notebook

- id: copilot-2-3
- Modul: 2 · Features
- Niveau: 2
- Læringsmål (én sætning): You can create a notebook, add references to it and ask questions across them.
- Rytme: dobbelt øvelse
- Måltype: Hands-on + writing
- Hjælp: Vist
- Kæde: Notebooks
- Licens: Partly
- Plankrav hos Microsoft: Partly. Notebooks are available both with and without the add-on license. The account must have SharePoint or OneDrive. Without a license, up to 50 references, and emails, Teams meetings and SharePoint pages cannot be used as references. With a license, more than 300 references.
- Status hos Microsoft: Facts from Microsoft's help pages, seen December 14, 2026. The English names "Notebooks", "All notebooks" and "New notebook" are from Microsoft Support, seen December 15, 2026. Not tried in an account. TJEK: the button for adding references and where you give the notebook its own instructions.
- Anslået tid: 10 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Which files do you usually open when you work on {opgave_2}, {fornavn}? At Nordlys, the same three documents are open every time a complaint comes in. Gather them in a notebook, and Copilot answers only from them. It takes about ten minutes.
- Fallback: A new complaint arrives at Nordlys. Before Kim writes the first line, the same three documents are open as last time. Gather them in a notebook, and Copilot answers only from them. It takes about ten minutes.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): A notebook is a folder for one project. You add your references, which are the files it should use, and Copilot answers only from what you have added.

  It is for tasks that come back and use the same files. You do not have to attach them every time, and the answer builds on your own documents. With a complaint, Kim needs to know the agreement, know what customer service usually replies, and get the tone right.

  **How to use it**

  - **Create a notebook** for one project, and give it a name that says what it is for.
  - **Add references,** for example contracts, meeting minutes and guides that belong to the project.
  - **Ask questions across them.** Copilot finds the answer in all the references at once.
  - **Give it its own instructions** if the notebook should answer in a certain way.

  **Notebook or regular chat?**

  - **Notebook:** The task comes back, and you use the same files.
  - **Chat:** A single question that is done today.

  **With and without a license**

  | | Without a license | With a license |
  | --- | --- | --- |
  | Notebooks | Yes | Yes |
  | Number of references | Up to 50 | More than 300 |
  | Emails, Teams meetings and SharePoint pages as references | No | Yes |

  Your account must have OneDrive or SharePoint before you can create a notebook.

  Only add the references the notebook needs. A file with personal data that has nothing to do with the task does not belong there. You can read about what you may share with Copilot in See what Copilot can access.
- Video, titel: Gather a project in a notebook
- Video, længde: 1:50
- Video, manuskript: Built from the same screens as the click-it-yourself exercise.
  1. Screen: Kim with three chats about complaints, with the same contract attached every time. Speak: "Kim often gets complaints. Every time, Kim attaches the same files. There is a smarter way."
  2. Screen: Notebooks opens, and a new notebook is created. Speak: "A notebook is a folder for one project. Here, Kim makes one for complaint cases."
  3. Screen: the name "Complaint cases, customer service" is typed. Speak: "Give it a name that says what it is for."
  4. Screen: three files are added: Standard contract 3PL, Customer service FAQ and Tone of voice Nordlys. Speak: "Add the references that belong to it: the contract, the customer service FAQ and the tone guide."
  5. Screen: the question "A customer is complaining about a return fee. What does the contract say, and how should we reply?" and an answer that refers to both the contract and the tone guide. Speak: "Now Copilot answers from all three at once. The rule from the contract and the tone from the tone guide."
  6. Screen: the notebook's own instructions. Speak: "The notebook can also have its own instructions, for example that answers should always be short."
  7. Screen: the notebook in the list. Speak: "With the next complaint, Kim just starts here. The files are ready."
  8. Teaser (8 sec.). Screen: the notebook open, with a colleague looking over Kim's shoulder. Speak: "Kim's colleagues could use it too. Next time, you start here in the notebook."

## KLIK SELV
- Skærme: Copilot in the practice copy with Notebooks, the button for a new notebook, a name field with three suggestions, the file picker with Nordlys' files, and a notebook with a question ready to send.
- Miwas indledning: Create Kim's notebook for complaint cases.
- Trin:
  1. instruktion: Open the place where your notebooks are. | mål: Notebooks (TJEK: placement) | kvittering: This is where the notebooks are. There are none yet. | fejlklik: The history: Those are your chats. You are looking for the notebooks. | hint: Notebooks lights up
  2. instruktion: Create a new notebook. | mål: New notebook | kvittering: An empty notebook. | fejlklik: New chat: That is a regular chat. You need to create a notebook. | hint: New notebook lights up
  3. instruktion: Give the notebook a name. Choose the one that says the most about what it is for. | mål: "Complaint cases, customer service" (the two other suggestions: "Notebook 1" and "Kim") | kvittering: Good name. You can see what it is for. | fejlklik: "Notebook 1": That does not say what it is for. In a month, you will not know what is in it. | hint: "Complaint cases, customer service" lights up
  4. instruktion: Add the three files that belong to complaint cases. | mål: Standard contract 3PL, Customer service FAQ and Tone of voice Nordlys | kvittering: Three references that belong together. | fejlklik: Forklift safety procedure: That is about the warehouse, not about complaints. Choose the ones customer service uses. | hint: The three files light up
  5. instruktion: The question is ready: "A customer is complaining about a return fee. What does the contract say, and how should we reply?" Send it. | mål: Send | kvittering: Copilot answers from both the contract and the tone guide. | fejlklik: ingen | hint: Send lights up
- Miwas afrunding: The notebook is ready. When the next complaint comes in, the references are ready, and Kim starts here.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Think about {opgave_1}. Describe a notebook for it: Give it a name, choose at least two references that belong together, and write two questions the material can answer. Write the names of the files, not their content, and no customer names.
- Opgave, egen opgave (fallback): Choose a task you do often that uses the same files. Describe a notebook for it: Give it a name, choose at least two references that belong together, and write two questions the material can answer. Write the names of the files, not their content, and no customer names.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Bølgegrøn Kaffe is complaining again, and Kim wants a notebook for complaints from that customer and other business customers. What do you call it? Choose at least two of Nordlys' files as references, and write two questions the references can answer.
- Opgave, rollevariant salg: Describe a notebook for your quotes: a name, at least two references and two questions the references can answer. Think, for example, of Price list 2026 and Sales presentation 2026. No customer names.
- Opgave, rollevariant marketing: Describe a notebook for your newsletter: a name, at least two references and two questions the references can answer. Think, for example, of Tone of voice Nordlys and October newsletter draft. No customer names.
- Opgave, rollevariant økonomi: Describe a notebook for the monthly follow-up: a name, at least two references (for example the budget and guides) and two questions the references can answer. No payroll information.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Nordlys' files in `content/sandbox-world/files/` are shown as a list for the case.
- Kriterier:
  1. id: navn | beskrivelse: The name says what the notebook is for.
  2. id: kilder | beskrivelse: Names at least two references that belong together on the same task.
  3. id: spoergsmaal | beskrivelse: The questions can be answered from the references named.
  4. id: ingen_persondata | beskrivelse: Has no references with personal data that the task does not need. | skal: ja
- Hint 1: Which files do you open every time you do the task?
- Hint 2: Write three things: a name that says what it is for, two or three files, and two questions the files can answer.
- Hint 3 (eksempel på god løsning): "Name: Complaint cases, customer service. References: Standard contract 3PL, Customer service FAQ and Tone of voice Nordlys. Question 1: What does the contract say about the return fee, and where does it say so? Question 2: How do we write a reply to a complaint in our tone?"
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "A notebook with all my files. Question: What should I do?"

## Alternativ uden licens
- Øvelse: The same. Notebooks are also available without a license, with up to 50 references.
- Miwa siger: Without a license, you cannot use emails, Teams meetings and SharePoint pages as references. Files work fine.

## Miwas afrunding
In the notebook, you have gathered what you need to know. Later in the course, you share a notebook with your team. But what about the fixed steps you usually follow when you write the reply itself? Next time, you look at skills.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The limits of 50 and more than 300 references, which kinds of references need a license, and the requirement for OneDrive or SharePoint. The button names have not been seen.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 2.3: Microsoft's help pages about notebooks, seen December 14, 2026. The English names from Microsoft Support ("Get started with Microsoft Copilot Notebooks" and "Add references to your Microsoft Copilot Notebook"), seen December 15, 2026. Not tried in an account.

---

# Lektion 2.4: Use a skill

- id: copilot-2-4
- Modul: 2 · Features
- Niveau: 2
- Læringsmål (én sætning): You can find a skill in Copilot, turn it on and use it.
- Rytme: kort
- Måltype: Hands-on
- Hjælp: Vist
- Kæde: ingen
- Licens: TJEK
- Plankrav hos Microsoft: TJEK. Unknown whether skills need a license.
- Status hos Microsoft: Venter. The specification says: Do not write the lesson until the skills have been seen in a real account. TJEK, everything: where the skills are, how you turn them on, how you can see that Copilot is using one, whether users can make their own, and which license they need. Nicholas confirmed on December 14, 2026, that they are called "færdigheder" in Danish. Microsoft Support uses "skills" in English and mentions "Agents & Skills" and the setting "Let Copilot use this skill automatically" (seen December 15, 2026).
- Anslået tid: 6 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Two customers can complain about very different things, {fornavn}. Still, you want the same fixed parts in both replies. A skill makes Copilot solve a task in fixed steps, every time. It takes about six minutes.
- Fallback: Two customers can complain about very different things. Still, you want the same fixed parts in both replies. A skill makes Copilot solve a task in fixed steps, every time. It takes about six minutes.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): A skill is a fixed way of working that Copilot can use. When it is turned on, Copilot solves the task in the same steps every time.

  It is for tasks that should be done the same way every time, for example the first draft of a reply to a complaint, meeting minutes or a weekly status. Then the result does not depend on how you happened to write the prompt today.

  ChatGPT and Claude also call it a skill.

  **How to use a skill**

  - **Find it** among Copilot's skills. (TJEK: where they are)
  - **Turn it on.** (TJEK: how)
  - **Give Copilot the task** as you normally would.
  - **Check that it is in use.** Copilot shows when it uses a skill. (TJEK: how you can see it)

  Still check dates, amounts and agreements. All the fixed parts can be in place, even if the delivery date is wrong.

  You learned what a skill is and when it pays to make one in Understand what a skill is.
- Video, titel: Use a skill
- Video, længde: 1:20
- Video, manuskript: Venter. To be written when the skills have been seen in a real account. The video should show a skill being chosen and solving a task in fixed steps.

## KLIK SELV
- Skærme: Venter på tjekket.
- Miwas indledning: Venter.
- Trin: Venter. The steps can only be written once the skills have been seen in a real account.
- Miwas afrunding: Venter.

## Miwas afrunding
Now you know how Copilot solves a task the same way every time. So far, it has been about replying when a customer complains. What if you spotted the delay first yourself? Next time, you set up a task that runs on its own.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): All of it. The feature has not been seen in an account.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 2.4. Nicholas, December 14, 2026: that they are called "færdigheder" in Danish. Microsoft Support, "Create and edit skills with Copilot", seen December 15, 2026: the English name "skills". In the order the specification sets, the lesson is finished last.

---

# Lektion 2.5: Schedule tasks that run on their own

- id: copilot-2-5
- Modul: 2 · Features
- Niveau: 2
- Læringsmål (én sætning): You can set up a recurring task that runs at a set time.
- Rytme: kort
- Måltype: Hands-on
- Hjælp: Vist
- Kæde: ingen
- Licens: Yes
- Plankrav hos Microsoft: Needs the add-on license. Without a license, the click-it-yourself exercise is done in the practice copy.
- Status hos Microsoft: From the PDF's check on December 14, 2026: The feature used to be called scheduled prompts and is now managed in Task Hub. It needs a license. Microsoft Support (seen December 15, 2026) calls them "Scheduled tasks": you select the Tasks icon in the Copilot app and then the Scheduled tab, and you can create one from a prompt with "Schedule this". Not tried in an account. TJEK: how many scheduled tasks you can have, and the button names in the form.
- Anslået tid: 7 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Monday at 8 am, {fornavn}. Imagine that a status on last week's late deliveries is ready before the first customer calls. Is there something in {opgave_1} that you do at the same time every week? Then Copilot can do it on its own. It takes about seven minutes.
- Fallback: Monday at 8 am. Imagine that a status on last week's late deliveries is ready before the first customer calls. Copilot can run a task like that on its own. It takes about seven minutes.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A scheduled task is a prompt that runs on its own at a time you choose. Copilot does the task and has the result ready for you.

  It is for things that come back: a status every Monday, an overview of the week's meetings, a summary of new complaints. At Nordlys, Kim wants to know which deliveries were late last week. If the status arrives Monday morning, Kim can see where to follow up.

  **Tell it four things**

  - **When:** for example, every Monday at 8 am.
  - **What it should do, and in which format:** for example, "a status in five bullet points".
  - **What it should build on:** the files or emails the answer should come from.
  - **Who gets the result.**

  Read the two descriptions. Which one could you do the task from yourself?

  - "Make a status."
  - "Make a status on last week's late deliveries: the number, the three customers with the most delays, and the cause if it is in the data. Five bullet points. Send it to me."

  **Send the result to yourself first.** Compare the first statuses with the data they build on. Is anything missing? Are the numbers right? Then you can see whether it is good enough before others get it.

  **Clean up once a month.** Go through your scheduled tasks, and delete the ones you do not use. A task nobody reads is a waste. And an empty status can mean that everything was delivered on time, but also that someone moved the file.

  You find all your scheduled tasks in one overview: select Tasks, and then Scheduled. (TJEK: placement)

  The feature needs a license. If you do not have a license, you can still practice in the practice copy.

  You learned how to write a prompt that is precise enough in Write your first good prompt.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: the overview of scheduled tasks in the practice copy (empty), the form for a new task with a choice of time, three ready-made descriptions and a choice of source, and a confirmation. The source Delivery data exists in the practice copy.
- Miwas indledning: Kim wants a status on late deliveries every Monday morning. Set up Kim's Monday status.
- Trin:
  1. instruktion: Open the overview of your scheduled tasks. | mål: Tasks → Scheduled (TJEK: placement in Task Hub) | kvittering: This is where your scheduled tasks are. There are none yet. | fejlklik: The history: Those are your old chats. You are looking for tasks that run on their own. | hint: The overview lights up
  2. instruktion: Create a new scheduled task. | mål: New task (TJEK: the name) | kvittering: A new task. First, it needs to know when. | fejlklik: New chat: That is a regular chat. You need to create a task that runs on its own. | hint: New task lights up
  3. instruktion: Choose to have it run every Monday at 8 am. | mål: Weekly → Monday → 8:00 AM | kvittering: It runs every Monday at 8 am. | fejlklik: Daily: Then it also runs on weekends. Kim needs it on Mondays. | hint: Monday lights up
  4. instruktion: Choose the description that is precise enough. | mål: "Make a status on last week's late deliveries: the number, the three customers with the most delays and the reason, if it is in the data. Five bullet points. Send it to me." (the two other suggestions: "Make a status." and "Tell me everything about our deliveries.") | kvittering: It says what to include, in which format, and who gets it. | fejlklik: "Make a status.": Copilot does not know what the status should be about. Choose the one that says what, how and to whom. | hint: The precise description lights up
  5. instruktion: Choose what it should build on. | mål: Delivery data | kvittering: Now the status builds on delivery data, not on a guess. | fejlklik: Price list 2026: The prices say nothing about delays. Choose Delivery data. | hint: Delivery data lights up
  6. instruktion: Save the task. | mål: Save | kvittering: Saved. The first status arrives on Monday at 8 am, and it goes to you. | fejlklik: Cancel: Then what you set up is lost. | hint: Save lights up
- Miwas afrunding: The task is set to run every Monday at 8 am. Check the first status against the delivery data, and remember to clean up once a month.

## Alternativ uden licens
- Øvelse: The same click-it-yourself exercise in the practice copy.
- Miwa siger: Scheduled tasks need a license, so you cannot set them up in your own Copilot. Without a license, you can save the prompt and run it yourself every Monday. If your team needs the feature, talk to IT.

## Miwas afrunding
When, what, what it builds on, and who gets it. The Monday status is for you. When a new customer comes to visit, you need to explain something completely different. That was the module about Copilot's features. The next module is about presentations and images.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The name Task Hub and the English names (Scheduled tasks, Tasks, Scheduled, Schedule this), how many scheduled tasks you can have, and the license requirement. Microsoft Support says scheduled prompts in the old setup stop running after December 31, 2026, unless they are recreated as scheduled tasks.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 2.5, "Facts from the PDF's check". Microsoft Support, "Schedule your most used Copilot prompts", seen December 15, 2026. Model: the ChatGPT lesson "Schedule tasks that run on their own". Not tried in an account.
- Ny fil: Delivery data for Nordlys (late deliveries per customer and week), so the practice copy has a source to choose. It does not exist in `content/sandbox-world/` today.
