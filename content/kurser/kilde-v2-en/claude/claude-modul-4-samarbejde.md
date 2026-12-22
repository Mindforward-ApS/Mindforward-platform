# Claude · Modul 4: Collaboration

*Use Claude together with your team.*

Written from `lektionsskabelon.md` (with the KLIK SELV section from December 13), `specifikationer/claude.md` (December 14, 2026), `pensumkort-data.json` and the UI check of the Danish Claude app on December 14, 2026. Draft, December 15, 2026.

| Lektion | Måltype | Format | Hjælp | Kæde | Tid |
| --- | --- | --- | --- | --- | --- |
| 4.1 Write a doc you can edit together | Operation | Text → Click-through → Quiz | Støttet | Artifacts | 6 min. |
| 4.2 Share a project with your team | Operation | Text → Click-through → Quiz | Støttet | Projects | 6 min. |
| 4.3 Share a skill with coworkers | Phrasing | Text → Text box → Quiz | Selv | Skills | 7 min. |

Note:

- **This module is mainly for Team and Enterprise.** On a personal plan you can share with a link, but not everything in the module works. The click-through runs in the practice copy, so everyone can take the lessons.
- **The chains continue from module 2:** 4.1 builds on "Make an artifact you can share", 4.2 on "Keep your work together in a project", and 4.3 on "Build your first skill" and "Use a skill". The Skills chain continues in module 5 with "Make your skill better with real tasks".
- **Data security** is covered here, in the sharing lessons: What can your coworkers see, and what do you need to remove before you share?
- **Seen in the Danish app on December 14, 2026:** The **Share** button at the top of a chat opens "Share session" with an invite by email, the access setting "Only invited people" and **Copy link**. Chats in a project are now called **threads**, and the project's files and instructions are on the **Context** tab. Sharing of docs and projects was not seen, because the account is personal (Max), not Team.

---

# Lektion 4.1: Write a doc you can edit together

- id: claude-4-1
- Modul: 4 · Collaboration
- Niveau: 3
- Læringsmål (én sætning): You can create a doc, share it with named coworkers, and ask Claude to fix one specific spot with a comment.
- Rytme: short
- Plankrav (abonnement): All plans to create it. TJEK for sharing.
- Status: Docs start out private and can be downloaded as Word, PDF and Markdown (Anthropic's help pages, seen December 14, 2026). Docs are under "Create" in Your library (seen December 14, 2026). TJEK: how to share a doc on each plan, who you can share with, and how comments work. TJEK: English UI labels not verified: Docs, Share, Download, Comment, Only invited people, Anyone with the link.
- Anslået tid: 6 min.
- Opdateret: December 15, 2026
- Måltype: Operation
- Hjælp: Støttet
- Kæde: Artifacts

## Miwas indledning
- Med kontekst: Who gets to read along before you send an important message, {fornavn}? In Make an artifact you can share, you made a memo that sat next to the chat. Now your coworkers will write in it too. At Nordlys, the holiday plan has a time in it that someone needs to check before the customers are told.
- Fallback: Who gets to read along before you send an important message? In Make an artifact you can share, you made a memo that sat next to the chat. Now your coworkers will write in it too. At Nordlys, the holiday plan has a time in it that someone needs to check before the customers are told.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A shared doc is a doc that you, your coworkers and Claude can edit together. It is an artifact, like the ones you know from Make an artifact you can share, but several people can write in it.

  Use it when several people need to contribute to the same text: a procedure, a plan for the holiday season, a reply that several people need to approve. An email that only you will send does not need a shared doc.

  Here is how you keep track of the edits.

  - **Start with a private draft.** Only you can see a new doc until you share it.
  - **Choose your coworkers by name.** Share with the people who will write in it. Don't share with "anyone with the link" if the doc contains anything internal.
  - **Read it through before you share.** Does it contain customer data, prices or an internal comment the recipients must not see? Remove it first. The rules for what you may share are in the Understand AI lesson "Judge what you may paste in".
  - **Put the comment where the error is.** Ask Claude to fix exactly that spot. Then the rest stays as it is.
  - **Say when AI wrote a section.** A short comment is enough: "Claude wrote the draft. I've checked the times." Then your coworkers know what to read extra carefully.

  At Nordlys, the order deadline in the Christmas weeks has been agreed at 1:00 p.m. If a draft says 2:00 p.m., that one hour can decide whether the customer makes the deadline. That's why a coworker needs to read along, and that's why you fix the one spot that's wrong and not the whole plan.

  You can download the doc as Word, PDF or Markdown when you all agree on the content.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: The message box with three ready-made messages, the doc next to the chat, Share with invite and access, the comment box in the doc, the chat.
- Miwas indledning: Kim and Peter from customer service will write Nordlys' plan for customer information during the holiday season together. Make the doc, share it with Peter, and fix the one spot that's unclear.
- Hjælp: hint efter 2 fejlklik, ingen markering
- Trin:
  1. instruktion: Ask Claude for a memo as a doc. Choose the message. | mål: "Create a doc with our plan for customer information during the holiday season, based on the minutes from the operations meeting in week 40." | kvittering: The doc opens next to the chat. It is private until you share it. | fejlklik: "Write the plan here in the chat": Then it becomes a reply in the chat, not a doc others can write in. | hint: Choose the message that asks for a doc.
  2. instruktion: Share the doc with Peter. | mål: Share | kvittering: Sharing is open. | fejlklik: Download: That gives you a file. Peter needs to write in the doc. | hint: The button has the same name as what you want to do.
  3. instruktion: Choose who gets access. | mål: Peter Skov, invited by name | kvittering: Only Peter and you can see the doc. | fejlklik: Anyone with the link: Then anyone who gets the link can see it. The plan is internal. | hint: Choose the option where you decide who can see it.
  4. instruktion: The section about the cut-off is unclear. Put a comment on it. | mål: The cut-off section → Comment | kvittering: The comment is on the section. | fejlklik: The heading: The comment needs to be on the section that needs fixing. | hint: Find the section about when customers need to order.
  5. instruktion: Ask Claude to fix exactly that spot. Choose the text for the comment. | mål: "State clearly that the cut-off is 1:00 p.m. in weeks 47–51, and that customers get notice no later than November 2." | kvittering: Claude fixes only that section. The rest of the doc is unchanged. | fejlklik: "Rewrite the whole thing": Then the parts Peter has already approved change too. | hint: Choose the text that is only about that section.
- Miwas afrunding: One hour's difference can decide whether the customer makes the deadline. The doc is shared with one coworker, and Claude fixed the one spot that was unclear.

## Miwas afrunding
The plan is fixed: private first, shared by name, fixed with a comment. That was the last lesson about artifacts. But what happens if the next coworker answers from an old file? Next time you share a whole project, so you all work from the same sources.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): How docs are shared, who you can share with on each plan, and how comments are added. The button name Share was seen on chats, not on docs: TJEK.
- Kilde til fakta: `specifikationer/claude.md` 4.1; UI check December 14, 2026 (`claude-3.1.4-del-session-desktop.jpg`: Share, Only invited people, Copy link); the Nordlys file `moedereferat-driftsmoede-uge-40.md` (cut-off at 1:00 p.m. in weeks 47–51, notice no later than November 2).

---

# Lektion 4.2: Share a project with your team

- id: claude-4-2
- Modul: 4 · Collaboration
- Niveau: 3
- Læringsmål (én sætning): You can share a project, you know what your coworkers get access to, and you remove what they must not see before you share.
- Rytme: short
- Plankrav (abonnement): Team and Enterprise. TJEK
- Status: The project's files and instructions are on the Context tab, and chats in a project are called threads (seen in the desktop app on December 14, 2026). TJEK, most of it: how sharing projects works today, what your coworkers can see, whether others can see your own threads in the project, and where the share button is. TJEK: English UI labels not verified: Threads, Context, Remove, Download, Share, Entire organization.
- Anslået tid: 6 min.
- Opdateret: December 15, 2026
- Måltype: Operation
- Hjælp: Støttet
- Kæde: Projects

## Miwas indledning
- Med kontekst: Tomorrow a coworker takes over, {fornavn}. Which files and instructions need to come along, so the customer gets the same message? In Keep your work together in a project, you made a project for complaints from Bølgegrøn Kaffe. Now Peter from customer service will work in the same project.
- Fallback: Tomorrow a coworker takes over. Which files and instructions need to come along, so the customer gets the same message? In Keep your work together in a project, you made a project for complaints from Bølgegrøn Kaffe. Now a coworker will work in the same project.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): In a shared project, several coworkers work with the same files and the same instructions.

  It is useful in customer service, where Bølgegrøn Kaffe may reach you one day and a coworker the next. Then Claude answers the same way no matter who asks, and nobody has to add the files again. A task that only you work on does not need to be shared.

  Go through the project before you invite others.

  - **What comes along:** The project's files and instructions. You find them on the **Context** tab in the project.
  - **The files.** May everyone you share with see all the files? A draft of new prices or a payroll overview does not belong in a project the whole team can access. Remove it before you share.
  - **The instructions.** Is there anything that only makes sense for you? Replace "Write in my tone" with something like "Answer briefly and kindly in English".
  - **The name.** Can your coworkers find the right case? "Complaints, Bølgegrøn Kaffe" is easier to recognize than "Kim's project".
  - **Your threads.** Chats in a project are now called threads. Whether your coworkers can see your threads depends on your setup. Assume they can until you have checked.

  Only share with the coworkers who work on the case. Not with the whole company because it is easiest. Also agree on who keeps the files up to date. Who replaces the price list, for example, when the new one takes effect?

  Sharing projects requires Team or Enterprise. You practice in the practice copy, so you can take the lesson on any plan.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: The sidebar with Projects, the project "Complaints, Bølgegrøn Kaffe" with the Threads and Context tabs, the files in the project, the share window with the team's names.
- Miwas indledning: Peter will work in Kim's project about Bølgegrøn Kaffe. Check it before you share.
- Hjælp: hint efter 2 fejlklik, ingen markering
- Trin:
  1. instruktion: Open the project about complaints from Bølgegrøn Kaffe. | mål: Projects → Complaints, Bølgegrøn Kaffe | kvittering: The project is open. | fejlklik: Your library: That is where your artifacts are. The project is under Projects. | hint: You made it in Keep your work together in a project.
  2. instruktion: See which files are in the project. | mål: The Context tab | kvittering: This is where the instructions and the files are. This is what Peter gets access to. | fejlklik: Threads: Those are the chats in the project. The files are somewhere else. | hint: The files and instructions are on the other tab.
  3. instruktion: The team must not see one of the files yet. Find it. | mål: Price list 2027 draft | kvittering: Correct. It is a confidential draft and does not belong in a shared project. | fejlklik: Customer service FAQ: It was made for customer service. Peter is welcome to see it. | hint: Look for the file that is a draft and has not been decided yet.
  4. instruktion: Remove the file from the project. | mål: The file's menu → Remove | kvittering: The file is removed from the project. | fejlklik: Download: Then you have the file, but it is still in the project. | hint: Open the menu next to the file.
  5. instruktion: Share the project with Peter. | mål: Share → Peter Skov | kvittering: Peter can now use the project's files and instructions. | fejlklik: Entire organization: Only Peter needs the project. | hint: Choose only the coworker who needs it.
- Miwas afrunding: You removed what the team shouldn't see before you shared. And you only shared with the coworker who needs the project.

## Miwas afrunding
Check the files, remove anything confidential, and share with the people who need it. Now Peter can find the sources. He also wants to know how you get a useful draft out of them. Next time you share a way of working: your skill.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Almost everything about sharing projects is TJEK. The Threads and Context tabs were seen in the desktop app. Steps 4 and 5 were written without known button names.
- Kilde til fakta: `specifikationer/claude.md` 4.2; UI check December 14, 2026 (`claude-3.1.3-traade-kontekst-desktop.jpg`); the Nordlys file `prisliste-2027-udkast.csv` is marked confidential in `files.json`.

---

# Lektion 4.3: Share a skill with coworkers

- id: claude-4-3
- Modul: 4 · Collaboration
- Niveau: 3
- Læringsmål (én sætning): You can share a skill and write three lines that tell your coworkers what it does, what it needs and what it can't do.
- Rytme: standard
- Plankrav (abonnement): Team and Enterprise. TJEK
- Status: On Team and Enterprise you can share a plugin you made yourself with specific people or the whole organization (Anthropic's help pages, seen December 14, 2026). TJEK: how to share a single skill, and whether it has to be in a plugin.
- Anslået tid: 7 min.
- Opdateret: December 15, 2026
- Måltype: Phrasing
- Hjælp: Selv
- Kæde: Skills

## Miwas indledning
- Med kontekst: Do you remember Use a skill, {fornavn}? Your skill answers complaints the way you want. Now a coworker wants to try it. What do you need to tell them so they can use it without you?
- Fallback: Do you remember Use a skill? Your skill answers complaints the way you want. Now Peter wants to try it. What does he need to know when you go to lunch and he's alone with the next complaint?

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): When you share a skill, you give your coworkers your way of working. Then everyone does the task the same way, with the same steps and the same result.

  Share a skill when the whole team has the task. If only you have it, there is no reason to share.

  Before you share, try being the coworker who will take over the work:

  - **Check that it contains no customer names or confidential numbers.** A skill that works for one customer is not done. It has to work for everyone.
  - **Check who you share with.** The coworkers who have the task, not the whole company.

  Then write three lines for your coworkers. Without them, they don't know when to use it or why it does what it does. They need to be able to get started without knowing the chat you built your skill from.

  - **What it is for:** "Answers complaints about late deliveries from business customers."
  - **What it needs:** "The customer's email and the order number."
  - **What it can't do:** "It does not grant compensation. You or your manager decides that."

  Then Peter can see what he needs to decide himself before the reply goes out to the customer.

  On Team and Enterprise you can share what you made yourself with specific people or the whole organization. That requires a work account. You write the three lines here, so you can take the lesson on any plan.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: ingen hints (Hjælp: Selv). Efter to forsøg kan brugeren se hint 3 som løsning.
- Opgave, egen opgave (med pladsholdere): Take the skill you built in Build your first skill, or a skill for {opgave_1}. Write the three lines for your coworkers: what it is for, what it needs and what it can't do. Don't write customer names or confidential numbers.
- Opgave, egen opgave (fallback): Take the skill you built in Build your first skill, or a skill you could make for a task your whole team does. Write the three lines for your coworkers: what it is for, what it needs and what it can't do. Don't write customer names or confidential numbers.
- Opgave, eksempel-case (Bølgegrøn Kaffe): You are Kim. You built your skill for replies to complaints after the complaint from Bølgegrøn Kaffe. Now you share it with Peter in customer service. Write the three lines that go with it. Don't write customer names or confidential numbers.
- Opgave, rollevariant salg: You want to share a skill that writes follow-ups after customer meetings. Write the three lines for the other salespeople.
- Opgave, rollevariant marketing: You want to share a skill that writes three versions of a LinkedIn post in your brand voice. Write the three lines for the others who also write posts.
- Opgave, rollevariant økonomi: You want to share a skill that explains variances in a budget. Write the three lines for your coworkers in finance.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen filer.
- Kriterier:
  1. id: formaal | beskrivelse: Says what the skill is for.
  2. id: input | beskrivelse: Says what the skill needs to work.
  3. id: graense | beskrivelse: Says at least one thing the skill can't do, doesn't do or must not be used for.
  4. id: intet_fortroligt | beskrivelse: Contains no customer names or confidential numbers. | skal: ja
- Hint 1: Picture a new coworker who has never seen the skill. What would you say if she asked: "What does it do?"
- Hint 2: Write one line for each: for, needs, can't do. The last one is the one your coworkers need most.
- Hint 3 (eksempel på god løsning): "For: Writes the first draft of replies to complaints about late deliveries from business customers in our tone. Needs: the customer's email and the order number. Can't do: grant compensation or promise new delivery dates. You or your manager decides that."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Here's my skill. It's good for complaints. Try it."

## Miwas afrunding
Three lines, and your coworkers know when to use your skill. Peter has tried it and has a question: "Does the customer really need to read the whole explanation of how we work in the warehouse?" You look at that in the next module, in Make your skill better with real tasks. There you test it on real tasks, so it holds up when others use it.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): How to share a skill, and whether it has to be in a plugin to be shared.
- Kilde til fakta: `specifikationer/claude.md` 4.3 (Anthropic's help pages about sharing plugins, seen December 14, 2026).
