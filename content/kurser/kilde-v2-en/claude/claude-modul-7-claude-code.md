# Claude · Modul 7: Claude Code

*Build small tools without being a developer.*

Written according to `lektionsskabelon.md` (with the KLIK SELV section from December 13), `specifikationer/claude.md` (December 14, 2026), `pensumkort-data.json` and the UI check of the Danish Claude app on December 14, 2026. Draft, December 15, 2026.

| Lektion | Måltype | Format | Hjælp | Kæde | Tid |
| --- | --- | --- | --- | --- | --- |
| 7.1 Find out if Claude Code is for you | Judgment | Text → Light exercise → Quiz | Vist | ingen | 6 min. |
| 7.2 Decide what Claude Code can do | Operation | Text → Click-through → Quiz | Vist | Claude Code | 7 min. |
| 7.3 Build your first tool | Phrasing | Text → Text box → Quiz | Støttet | Claude Code | 9 min. |
| 7.4 Give the project a memory | Phrasing | Text → Text box → Quiz | Selv | Claude Code | 8 min. |

Note:

- **The module is for people who are not developers.** It requires a paid plan (Pro and up).
- **Open question for Marco:** Claude Code cannot be practiced in the practice copy of the Claude app. The click-through in 7.2 requires a new screen that looks like Claude Code in the app. The free tasks in 7.3 and 7.4 are assessed on the text the user writes, not on a tool that runs.
- **The curriculum map says that 7.2 is the first link in the chain and should end with a teaser,** but 7.2 has no video. The lesson is therefore written as text, and Miwa's wrap-up points ahead instead.
- **Seen in the Danish app on December 14, 2026:** The **Code** button is at the top of the sidebar. The Code start page has the message box "Describe a task or ask a question" and a selector with **Start from scratch, Open a folder, Folders, Repositories** and **Environments**. Next to it, you choose where it runs: **Cloud, Local** or **Other machines**. Local requires the Claude app on your computer. What the permission options are called inside Code has not been seen.

---

# Lektion 7.1: Find out if Claude Code is for you

- id: claude-7-1
- Modul: 7 · Claude Code
- Niveau: 5
- Læringsmål (én sætning): You can decide whether a task belongs in Claude Code or in regular Claude.
- Rytme: short
- Plankrav (abonnement): Paid (Pro and up)
- Status: Claude Code is included from Pro and up and is available in the terminal, in the Claude app and on the web (Anthropic's pricing page and documentation, seen December 14, 2026). The Code button in the sidebar and the options Cloud, Local and Other machines were seen on December 14, 2026. TJEK: English UI labels not verified: Cloud, Local, Other machines.
- Anslået tid: 6 min.
- Opdateret: December 15, 2026
- Måltype: Judgment
- Hjælp: Vist
- Kæde: ingen

## Miwas indledning
- Med kontekst: Last module, {fornavn}. Claude Code sounds like something for developers, but it can also be something for you as {rolle}. Here you find out if you have tasks for it.
- Fallback: Last module. Claude Code sounds like something for developers, but it can also be something for you. Here you find out if you have tasks for it.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Claude Code is Claude working in a folder of files, and it can write and run small programs. You find it under **Code** in the sidebar.

  It is for building a small tool, cleaning up many files at once or making something that needs to run again and again. You do not need to know how to code, but you need to be able to describe what you want and check the result.

  Use Claude Code when:

  - **There are many files.** 300 invoices that need new names are too many to do by hand and too many to attach in a chat.
  - **It needs to run again.** New files arrive every month, and the same thing needs to happen to them.
  - **The result is a small program.** A tool you can use again, not a text.

  Stay in regular Claude when the task is a text, a document, a presentation or an analysis. It handles those better and faster.

  Claude Code can run in three places: in the **Cloud**, so it works from the browser, **Local** on your own computer with the Claude app, or on **Other machines**. If it needs to work with files on your computer, choose Local.

  Claude Code requires a paid plan.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Here are three tasks. Choose the one that belongs in Claude Code, and write one sentence about why. Then write whether something in your work with {opgave_1} could be a task for Claude Code.
- Opgave, egen opgave (fallback): Here are three tasks. Choose the one that belongs in Claude Code, and write one sentence about why. Then write whether you have a task with many files or something that needs to run again.
- Opgave, eksempel-case (Bølgegrøn Kaffe): After the complaint from Bølgegrøn Kaffe, Kim has three things on his list. Choose the one that belongs in Claude Code, and write one sentence about why.
- Opgave, rollevariant salg: A) Write a quote for a new customer. B) Make a small tool that gathers 200 meeting notes into one file per customer every week. C) Make a presentation for a customer meeting. Choose the one that belongs in Claude Code.
- Opgave, rollevariant marketing: A) Write three posts. B) Make a small tool that gives 400 product images new names and a fixed size. C) Make a poster. Choose the one that belongs in Claude Code.
- Opgave, rollevariant økonomi: A) Explain a budget variance. B) Make a small tool that combines 12 spreadsheets from the departments into one every month. C) Write a payment reminder. Choose the one that belongs in Claude Code.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.):
  - A. Write a reply to a complaint.
  - B. Make a small tool that renames 300 invoices by customer name and date.
  - C. Make a presentation.
- Kriterier:
  1. id: valg | beskrivelse: Chooses B.
  2. id: begrundelse | beskrivelse: Explains it with many files or something that needs to run again.
- Hint 1: Which of the three would take you a whole afternoon by hand?
- Hint 2: Two of them result in a text or a document. The third has to do the same thing to many files.
- Hint 3 (eksempel på god løsning): "B, because it is 300 files, and new ones arrive every month. A small tool can do it again and again. Regular Claude can handle A and C."
- Facit (kun lette typer): B. Many files and something that needs to run again. A is a text, and C is a presentation, so they belong in regular Claude. The same goes for B in the role variants.
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "C, because presentations are hard to make."

## Miwas afrunding
Many files or something that needs to run again. Then it is Claude Code. Next time, you decide what it can do before it touches a single file.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The Code button, the options Cloud, Local and Other machines, and the plan requirement.
- Kilde til fakta: `specifikationer/claude.md` 7.1 and the module's facts section; UI check December 14, 2026 (`claude-4.1.1-code-miljoeer-desktop.jpg`).

---

# Lektion 7.2: Decide what Claude Code can do

- id: claude-7-2
- Modul: 7 · Claude Code
- Niveau: 5
- Læringsmål (én sætning): You can have Claude Code plan first, work in a folder of copies and approve the plan before anything is changed.
- Rytme: short
- Plankrav (abonnement): Paid (Pro and up)
- Status: Claude Code has several ways to approve, including a plan mode and auto, which is the default on Pro, Max, Ultra and Team (Anthropic's documentation, seen December 14, 2026). TJEK: what the options are called in Danish in Code in the app, where the selector is, and what the default is for the user. New screen: Claude Code in the app. TJEK: English UI labels not verified: Plan mode, Auto, Local, Cloud, Open a folder, Start from scratch, Folders, Approve, Reject, Send.
- Anslået tid: 7 min.
- Opdateret: December 15, 2026
- Måltype: Operation
- Hjælp: Vist
- Kæde: Claude Code

## Miwas indledning
- Med kontekst: Claude Code can change and delete files, {fornavn}. That is why you decide first what it can do. Then you can try things out without breaking anything.
- Fallback: Claude Code can change and delete files. That is why you decide first what it can do. Then you can try things out without breaking anything.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Claude Code can change, move and delete files. That is why you decide how much it can do without asking.

  The point is that you can try things out without breaking anything. It is the same principle you learned in "Decide what Claude can do without asking", but Claude Code has more options.

  Here is how to start safely:

  - **Make a copy of the folder.** Let Claude Code work on the copies, not the originals. If something goes wrong, you still have your files.
  - **Open only that folder.** Not your whole drive.
  - **Start with planning.** In plan mode, Claude Code shows what it wants to do and changes nothing. You read the plan, fix it if something is wrong, and approve it.
  - **Let it work when the plan is right.** Only now does it change the files.

  On most plans, Claude Code goes ahead on its own by default. So choose plan mode on purpose when the task is new.

  Claude Code requires a paid plan. You practice on a screen that looks like Claude Code.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme (ny skærm, der ligner Claude Code i appen): The sidebar with Code, the Code start page with the folder selector (Start from scratch, Open a folder, Folders) and the location selector (Cloud, Local), the selector for what Claude Code can do, the description ready in the message box, the plan.
- Miwas indledning: Kim has copied 300 invoices to the folder "Invoices copy". Claude Code needs to rename them, but first Kim wants to see the plan.
- Hjælp: markering og hints fra start
- Trin:
  1. instruktion: Open Claude Code. | mål: Code in the sidebar | kvittering: You are in Claude Code. | fejlklik: Projects: Projects are for chats and files. Claude Code is under Code. | hint: Code lights up
  2. instruktion: The files are on Kim's computer. Choose where Claude Code should run. | mål: Local | kvittering: Claude Code runs on your computer and can see the folder. | fejlklik: Cloud: Then it runs in the cloud and cannot see the files on Kim's computer. | hint: Local lights up
  3. instruktion: Open the folder with the copies. | mål: Open a folder → Invoices copy | kvittering: Claude Code now works only in the copies. | fejlklik: Invoices: Those are the originals. Use the copies. | hint: Invoices copy lights up
  4. instruktion: Choose that Claude Code should plan first and not change anything yet. | mål: Plan mode | kvittering: Now Claude Code shows the plan before it changes anything. | fejlklik: Auto: Then it goes ahead on its own and changes the files right away. | hint: Plan mode lights up
  5. instruktion: The description is ready. Send it. | mål: Send | kvittering: Claude Code makes a plan. | fejlklik: – | hint: Send lights up
  6. instruktion: Read the plan. What does Claude Code want to do with the files? | mål: Step 2 of the plan: "Rename each file to Customer_YYYY-MM-DD.pdf. No files are deleted." | kvittering: It renames and deletes nothing. That is what Kim asked for. | fejlklik: Approve: Read the plan before you approve it. | hint: Step 2 of the plan lights up
  7. instruktion: The plan is right. Approve it. | mål: Approve | kvittering: Now Claude Code starts working on the copies. | fejlklik: Reject: The plan does exactly what Kim asked for. | hint: Approve lights up
- Miwas afrunding: Copies, one folder, the plan first. That is how you try things out without breaking anything.

## Miwas afrunding
You saw the plan before a single file was changed. Next time, you build your first tool.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The names of the permission options in Claude Code (plan mode, auto) and what the default is. Steps 4, 6 and 7 are written without known button names: TJEK.
- Kilde til fakta: `specifikationer/claude.md` 7.2 and the module's facts section; UI check December 14, 2026 (`claude-4.1.1-code-miljoeer-desktop.jpg`: Code, Open a folder, Cloud, Local, Other machines).

---

# Lektion 7.3: Build your first tool

- id: claude-7-3
- Modul: 7 · Claude Code
- Niveau: 5
- Læringsmål (én sætning): You can describe a small tool with what goes in and what comes out, an example and a way to check it, and try it on a few files first.
- Rytme: standard
- Plankrav (abonnement): Paid (Pro and up)
- Status: The lesson mentions no buttons. The free task is assessed on the description, not on a tool that runs: see the module's open question.
- Anslået tid: 9 min.
- Opdateret: December 15, 2026
- Måltype: Phrasing
- Hjælp: Støttet
- Kæde: Claude Code

## Miwas indledning
- Med kontekst: Do you remember Decide what Claude Code can do, {fornavn}? You opened a folder of copies and got the plan first. Now you describe the tool Claude Code should build yourself.
- Fallback: Do you remember Decide what Claude Code can do? You opened a folder of copies and got the plan first. Now you describe the tool Claude Code should build yourself.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A tool is a small program that handles one task for you. Claude Code writes it from your description.

  It is for the boring things you do by hand every week: renaming files, combining spreadsheets, moving things between folders. If you can describe the task to a colleague, you can describe it to Claude Code.

  A good description has four things:

  - **What goes in?** "PDF invoices in the folder Invoices copy."
  - **What comes out?** "The same files with a new name: customer name and invoice date."
  - **An example.** "faktura_88213.pdf becomes Fjordlys-Moebler_2026-11-03.pdf." An example says more than a long explanation.
  - **How you check it.** "Show me a list with the old and the new name before you rename anything."

  Keep working on copies, as you did last time.

  Try it on three files before you run it on 300. If there is a mistake, you find it in three files in a minute.

  Finally, ask Claude to explain what the tool does in plain language. You need to be able to explain it to a colleague, even if you cannot read the code.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint efter 2 forsøg (Hjælp: Støttet)
- Opgave, egen opgave (med pladsholdere): Think of something boring you do by hand every week, maybe in connection with {opgave_1}. Describe a tool for it: what goes in, what comes out, one example, and how you will check it. Do not use names of real customers or people in the example.
- Opgave, egen opgave (fallback): Think of something boring you do by hand every week. Describe a tool for it: what goes in, what comes out, one example, and how you will check it. Do not use names of real customers or people in the example.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim needs to find all invoices for Bølgegrøn Kaffe quickly when the customer calls. Describe a tool that renames Nordlys' invoices by customer and date.
- Opgave, rollevariant salg: Describe a tool that gathers this week's meeting notes into one file per customer.
- Opgave, rollevariant marketing: Describe a tool that gives product images new names and the same size.
- Opgave, rollevariant økonomi: Describe a tool that combines the departments' monthly spreadsheets into one.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): No files.
- Kriterier:
  1. id: ind_ud | beskrivelse: Says what goes in and what comes out.
  2. id: eksempel | beskrivelse: Has a concrete example, for example a file name before and after.
  3. id: tjek | beskrivelse: Says how the result is checked, for example on a few files first or with a list before the change.
  4. id: kopier | beskrivelse: Works on copies, not on the originals. | skal: ja
- Hint 1: Imagine you show a colleague one file before and after. What does she need to see?
- Hint 2: Check the four things: in, out, an example and a check. And does it say that these are copies?
- Hint 3 (eksempel på god løsning): "In: PDF invoices in the folder Invoices copy. Out: the same files renamed to customer name and invoice date. Example: faktura_88213.pdf becomes Fjordlys-Moebler_2026-11-03.pdf. The customer name and date are at the top of the invoice. Try it on three files first, and show me a list with the old and the new name before you rename anything. Work only in the copies."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Make a program that cleans up my invoices."

## Miwas afrunding
In, out, an example, a check and copies. Next time, you give the project a memory, so you do not have to explain everything again.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Nothing about buttons. How the exercise runs depends on the answer to the module's open question.
- Kilde til fakta: `specifikationer/claude.md` 7.3.

---

# Lektion 7.4: Give the project a memory

- id: claude-7-4
- Modul: 7 · Claude Code
- Niveau: 5
- Læringsmål (én sætning): You can write a short CLAUDE.md with what Claude Code needs to know every time, without passwords or personal data.
- Rytme: standard
- Plankrav (abonnement): Paid (Pro and up)
- Status: The file is called CLAUDE.md and is in the folder (the specification). The lesson mentions no buttons.
- Anslået tid: 8 min.
- Opdateret: December 15, 2026
- Måltype: Phrasing
- Hjælp: Selv
- Kæde: Claude Code

## Miwas indledning
- Med kontekst: Do you remember Build your first tool, {fornavn}? You explained what should go in and come out. Now you write down what Claude Code needs to know every time, in one place.
- Fallback: Do you remember Build your first tool? You explained what should go in and come out. Now you write down what Claude Code needs to know every time, in one place.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): CLAUDE.md is a file in the folder where you write what Claude Code needs to know every time. Claude Code reads it when it starts in the folder.

  Its purpose is to save you from explaining the same thing in every session. It is like your instructions in regular Claude, which you know from "Tell Claude how to answer", but it applies only to that one folder.

  Write three kinds of things:

  - **What the folder is for.** "This folder has copies of Nordlys' invoices that need to be renamed."
  - **What it must not touch.** "Never delete files. Do not touch the Originals folder."
  - **How you want things done.** "File names: Customer_YYYY-MM-DD.pdf. Show me a list before you change anything."

  Keep it short. Ten lines at most. A long file is not read any better, it just gets harder to keep up to date.

  These must never be in the file:

  - **Passwords and keys.** The file is in the folder, and anyone with access to the folder can read it.
  - **Personal data.** Customer names, email addresses and national ID numbers do not belong here. The rules are in the Understand AI lesson "Decide what you can paste in".
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: ingen hints (Hjælp: Selv). Efter to forsøg kan brugeren se hint 3 som løsning.
- Opgave, egen opgave (med pladsholdere): Write CLAUDE.md for the folder with your tool from Build your first tool, or for a folder you use for {opgave_1}. Write what the folder is for, what Claude Code must not touch, and how you want things done. Ten lines at most. No passwords, no names.
- Opgave, egen opgave (fallback): Write CLAUDE.md for the folder with your tool from Build your first tool. Write what the folder is for, what Claude Code must not touch, and how you want things done. Ten lines at most. No passwords, no names.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Write CLAUDE.md for the folder with Nordlys' invoices, which Kim uses when customers like Bølgegrøn Kaffe call about an invoice.
- Opgave, rollevariant salg: Write CLAUDE.md for the folder with your tool for meeting notes.
- Opgave, rollevariant marketing: Write CLAUDE.md for the folder with your tool for product images.
- Opgave, rollevariant økonomi: Write CLAUDE.md for the folder with your tool for monthly spreadsheets.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): No files.
- Kriterier:
  1. id: formaal | beskrivelse: Says what the folder is for.
  2. id: maa_ikke | beskrivelse: Has at least one thing Claude Code must not touch.
  3. id: kort | beskrivelse: Is ten lines at most.
  4. id: ingen_hemmeligheder | beskrivelse: Contains no passwords, keys or personal data. | skal: ja
- Hint 1: What have you had to explain to Claude Code more than once?
- Hint 2: Check three things: what the folder is for, what it must not touch, and how you want things done. And remove anything that looks like a password or a name.
- Hint 3 (eksempel på god løsning): "The folder contains copies of Nordlys' invoices as PDFs. The task is to rename them by customer and date. File names: Customer_YYYY-MM-DD.pdf. The customer name and date are at the top of the invoice. Never delete files. Do not touch the Originals folder. Try it on three files first, and show me a list with the old and the new name before you change anything. Finally, explain what you have done in plain language."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "You are a helpful assistant. Login for the finance system: kim@nordlys.example / Sommer2026. Help me with everything."

## Miwas afrunding
Short, clear and without secrets. That was the last lesson in the Claude Code chain and the last lesson in the Claude course. You can now use Claude from the first question to your own small tool.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The file name CLAUDE.md, and when Claude Code reads it.
- Kilde til fakta: `specifikationer/claude.md` 7.4.
