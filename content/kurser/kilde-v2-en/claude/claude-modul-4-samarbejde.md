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
- Med kontekst: Do you remember Make an artifact you can share, {fornavn}? There you made a memo that sat next to the chat. Now your coworkers will write in it too.
- Fallback: Do you remember Make an artifact you can share? There you made a memo that sat next to the chat. Now your coworkers will write in it too.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A shared doc is a doc that you, your coworkers and Claude all write in. It is an artifact, like the ones you know from Make an artifact you can share, but several people can edit it.

  Use it for anything that needs to live on and be edited by several people: a procedure, a plan for the holiday season, a reply that several people need to approve. An email that only you will send does not need a shared doc.

  - **It starts out private.** Only you can see a new doc until you share it.
  - **Share with named people.** Choose the coworkers who will write in it. Don't share with "anyone with the link" if the doc contains anything internal.
  - **Check before you share.** Does it contain customer data, prices or anything else the recipients must not see? Remove it first. The rules for what you may share are in the Understand AI lesson "Judge what you may paste in".
  - **Use comments.** Put a comment on one specific spot, and ask Claude to fix exactly that spot. Then the rest stays the same.
  - **Say when AI wrote a section.** Your coworkers need to know what to read extra carefully.

  When the doc is done, you can download it as Word, PDF or Markdown.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: The message box with three ready-made messages, the doc next to the chat, Share with invite and access, the comment box in the doc, the chat.
- Miwas indledning: Kim and Peter from customer service will write Nordlys' plan for customer information during the holiday season together.
- Hjælp: hint efter 2 fejlklik, ingen markering
- Trin:
  1. instruktion: Ask Claude for a memo as a doc. Choose the message. | mål: "Create a doc with our plan for customer information during the holiday season, based on the minutes from the operations meeting in week 40." | kvittering: The doc opens next to the chat. It is private until you share it. | fejlklik: "Write the plan here in the chat": Then it becomes a reply in the chat, not a doc others can write in. | hint: Choose the message that asks for a doc.
  2. instruktion: Share the doc with Peter. | mål: Share | kvittering: Sharing is open. | fejlklik: Download: That gives you a file. Peter needs to write in the doc. | hint: The button has the same name as what you want to do.
  3. instruktion: Choose who gets access. | mål: Peter Skov, invited by name | kvittering: Only Peter and you can see the doc. | fejlklik: Anyone with the link: Then anyone who gets the link can see it. The plan is internal. | hint: Choose the option where you decide who can see it.
  4. instruktion: The section about the cut-off is unclear. Put a comment on it. | mål: The cut-off section → Comment | kvittering: The comment is on the section. | fejlklik: The heading: The comment needs to be on the section that needs fixing. | hint: Find the section about when customers need to order.
  5. instruktion: Ask Claude to fix exactly that spot. Choose the text for the comment. | mål: "State clearly that the cut-off is 1:00 p.m. in weeks 47–51, and that customers get notice no later than November 2." | kvittering: Claude fixes only that section. The rest of the doc is unchanged. | fejlklik: "Rewrite the whole thing": Then the parts Peter has already approved change too. | hint: Choose the text that is only about that section.
- Miwas afrunding: The doc is shared with one coworker, and Claude fixed one spot. That is how you write together.

## Miwas afrunding
Private first, shared by name, fixed with comments. That was the last lesson about artifacts. Next time you share a whole project.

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
- Med kontekst: Do you remember Keep your work together in a project, {fornavn}? You made a project for complaints from Bølgegrøn Kaffe. Now Peter from customer service will work in the same project.
- Fallback: Do you remember Keep your work together in a project? You made a project for complaints from Bølgegrøn Kaffe. Now a coworker will work in the same project.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A shared project is a project several people work in, with the same files and the same instructions.

  Use it for a customer or a task your team shares. Then Claude answers the same way no matter who asks, and nobody has to add the files again. A task that only you work on does not need to be shared.

  - **What comes along:** The project's files and instructions. You find them on the **Context** tab in the project.
  - **Your threads:** Chats in a project are now called threads. Whether your coworkers can see your threads depends on your setup. Assume they can until you have checked.
  - **Check the files first.** May everyone you share with see all the files? A draft of new prices or a payroll overview does not belong in a project the whole team can access. Remove it before you share.
  - **Share with the people who need it.** Not with the whole company because it is easiest.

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
- Miwas afrunding: You checked the files, removed the confidential one and shared with one coworker.

## Miwas afrunding
Check the files, remove anything confidential, and share with the people who need it. Next time you share a way of working: your skill.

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
- Med kontekst: Do you remember Use a skill, {fornavn}? Your skill answers complaints the way you want. Now your coworkers will use it, and they need to know what it does.
- Fallback: Do you remember Use a skill? Your skill answers complaints the way you want. Now your coworkers will use it, and they need to know what it does.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): When you share a skill, you give your coworkers your way of working. Then everyone does the task the same way, with the same steps and the same result.

  Share a skill when the whole team has the task. If only you have it, there is no reason to share.

  Before you share:

  - **Check that it contains no customer names or confidential numbers.** A skill that works for one customer is not done. It has to work for everyone.
  - **Check who you share with.** The coworkers who have the task, not the whole company.

  Then write three lines for your coworkers. Without them, they don't know when to use it or why it does what it does.

  - **What it is for:** "Answers complaints about late deliveries from business customers."
  - **What it needs:** "The customer's email and the order number."
  - **What it can't do:** "It does not grant compensation. You or your manager decides that."

  On Team and Enterprise you can share what you made yourself with specific people or the whole organization. That requires a work account. You write the three lines here, so you can take the lesson on any plan.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: ingen hints (Hjælp: Selv). Efter to forsøg kan brugeren se hint 3 som løsning.
- Opgave, egen opgave (med pladsholdere): Take the skill you built in Build your first skill, or a skill for {opgave_1}. Write the three lines for your coworkers: what it is for, what it needs and what it can't do. Don't write customer names or confidential numbers.
- Opgave, egen opgave (fallback): Take the skill you built in Build your first skill, or a task your whole team does. Write the three lines for your coworkers: what it is for, what it needs and what it can't do. Don't write customer names or confidential numbers.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim shares his skill for answering complaints from business customers, the one he built after the complaint from Bølgegrøn Kaffe, with Peter and the rest of customer service. Write the three lines.
- Opgave, rollevariant salg: You share a skill that writes follow-up emails after customer meetings. Write the three lines for the sales team.
- Opgave, rollevariant marketing: You share a skill that writes three versions of a LinkedIn post in your brand voice. Write the three lines for the marketing team.
- Opgave, rollevariant økonomi: You share a skill that explains variances in a budget. Write the three lines for the finance team.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen filer.
- Kriterier:
  1. id: formaal | beskrivelse: Says what the skill is for.
  2. id: input | beskrivelse: Says what the skill needs to work.
  3. id: graense | beskrivelse: Says what the skill can't do or must not be used for.
- Hint 1: Picture a new coworker who has never seen the skill. What does she need to know to use it correctly?
- Hint 2: Check that you have all three: for, needs, can't do.
- Hint 3 (eksempel på god løsning): "For: Answers complaints about late deliveries from business customers in our tone. Needs: the customer's email and the order number. Can't do: grant compensation or promise new delivery dates. You or your manager decides that."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "It's good for complaints. Try it."

## Miwas afrunding
Three lines, and your coworkers know when to use your skill. Next time you test it on real tasks, so it holds up when others use it.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): How to share a skill, and whether it has to be in a plugin to be shared.
- Kilde til fakta: `specifikationer/claude.md` 4.3 (Anthropic's help pages about sharing plugins, seen December 14, 2026).
