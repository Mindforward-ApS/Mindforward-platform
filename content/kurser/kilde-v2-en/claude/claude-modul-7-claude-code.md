# Claude · Modul 7: Claude Code

*Build small tools without being a developer.*

Written according to `lektionsskabelon.md` (with the KLIK SELV section from December 13), `specifikationer/claude.md` (December 14, 2026), `pensumkort-data.json` and the UI check of the Danish Claude app on December 14, 2026. Draft, December 15, 2026.

| Lektion | Måltype | Format | Hjælp | Kæde | Tid |
| --- | --- | --- | --- | --- | --- |
| 7.1 Find out if Claude Code is for you | Judgment | Text → Light exercise → Quiz | Vist | ingen | 6 min. |
| 7.2 Decide what Claude Code can do | Operation | Text → Click-through → Quiz | Vist | Claude Code | 7 min. |
| 7.3 Build your first tool | Phrasing | Text → Text box → Quiz | Støttet | Claude Code | 9 min. |
| 7.4 Give the project a memory | Phrasing | Text → Text box → Quiz | Selv | Claude Code | 8 min. |
| 7.5 Get Claude Code to check its own work | Oversight | Video → Text box → Quiz | Selv | Claude Code | 9 min. |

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
- Med kontekst: Last module, {fornavn}. "Can you make something that cleans up my invoices?" asks Sara from finance. It sounds like a task for a developer, but Claude Code can also be something for you as {rolle}. Here you find out if you have tasks for it.
- Fallback: Last module. "Can you make something that cleans up my invoices?" asks Sara from finance. It sounds like a task for a developer, but Claude Code can also be something for you. Here you find out if you have tasks for it.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Claude Code is Claude working in a folder of files, and it can write and run small programs. You describe what the program should do. Claude Code reads the files, writes the code, runs it and fixes mistakes along the way. You find it under **Code** in the sidebar.

  It is for building a small tool, cleaning up many files at once or making something that needs to run again and again. You do not need to know how to code, but you need to be able to describe what you want and check the result.

  Invoices are that kind of task. Sara has 40, Kim has 300, and new ones arrive next month.

  Use Claude Code when:

  - **There are many files.** 300 invoices that need new names are too many to do by hand and too many to attach in a chat.
  - **It needs to run again.** New files arrive every month, and the same thing needs to happen to them.
  - **The result is a small program.** A tool you can use again, not a text.

  Stay in regular Claude when the task is a text, a document, a presentation or an analysis. It handles those better and faster.

  Claude Code can run in three places: in the **Cloud**, so it works from the browser, **Local** on your own computer with the Claude app, or on **Other machines**. If Claude Code needs to work with files on your computer, choose Local.

  Claude Code requires a paid plan.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Here are three tasks. Choose the one that belongs in Claude Code, and write one sentence about why. Then write whether something in your work with {opgave_1} could be a task for Claude Code.
- Opgave, egen opgave (fallback): Here are three tasks. Choose the one that belongs in Claude Code, and write one sentence about why. Then write whether you have a task with many files or something that needs to run again.
- Opgave, eksempel-case (Bølgegrøn Kaffe): After the complaint from Bølgegrøn Kaffe, Kim has three things on his list. One of them is the invoices Sara asked about. Choose the one that belongs in Claude Code, and write one sentence about why.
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
Many files or something that needs to run again. Then it is Claude Code. But Claude Code can also change and delete files. Next time, you decide what it can do before it touches a single invoice.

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
- Med kontekst: A button that says "Approve" does not take up much space, {fornavn}. Before you press it, you need to know what will happen to the files afterward. Claude Code can change and delete files. That is why you decide first what it can do.
- Fallback: A button that says "Approve" does not take up much space. Before you press it, you need to know what will happen to the files afterward. Claude Code can change and delete files. That is why you decide first what it can do.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Claude Code can change, move and delete files. That is why you decide how much it can do without asking.

  Then you can try things out without breaking anything. It is the same principle you learned in "Decide what Claude can do without asking", but Claude Code has more options.

  Here is how to start safely:

  - **Make a copy of the folder.** Let Claude Code work on the copies, not the originals. If something goes wrong, you still have your files.
  - **Open only that folder.** Not your whole drive.
  - **Start with planning.** In plan mode, Claude Code shows what it wants to do and changes nothing. Read the plan as if you were the one who had to carry it out. Is the goal right? Which files will be changed? Will anything be deleted or moved? If a step is wrong, write what needs to change, and read the corrected plan.
  - **Let it work when the plan is right.** Only now does it change the files.

  It is easier to fix one line in the plan than to go through 300 wrong file names afterward.

  If you do not understand something Claude Code wants to do, ask for an explanation in plain words before you say yes. If you are still unsure, say no.

  On most plans, Claude Code goes ahead on its own by default. So choose plan mode on purpose when the task is new.

  Check with your IT person before you use Claude Code on a work computer.

  Claude Code requires a paid plan. You practice on a screen that looks like Claude Code.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme (ny skærm, der ligner Claude Code i appen): The sidebar with Code, the Code start page with the folder selector (Start from scratch, Open a folder, Folders) and the location selector (Cloud, Local), the selector for what Claude Code can do, the description ready in the message box, the plan.
- Miwas indledning: Kim has copied 300 invoices to the folder "Invoices copy". Claude Code needs to rename them, but first Kim wants to see the plan. Read it while the originals are still untouched.
- Hjælp: markering og hints fra start
- Trin:
  1. instruktion: Open Claude Code. | mål: Code in the sidebar | kvittering: You are in Claude Code. | fejlklik: Projects: Projects are for chats and files. Claude Code is under Code. | hint: Code lights up
  2. instruktion: The files are on Kim's computer. Choose where Claude Code should run. | mål: Local | kvittering: Claude Code runs on your computer and can see the folder. | fejlklik: Cloud: Then it runs in the cloud and cannot see the files on Kim's computer. | hint: Local lights up
  3. instruktion: Open the folder with the copies. | mål: Open a folder → Invoices copy | kvittering: Claude Code now works only in the copies. | fejlklik: Invoices: Those are the originals. Use the copies. | hint: Invoices copy lights up
  4. instruktion: Choose that Claude Code should plan first and not change anything yet. | mål: Plan mode | kvittering: Now Claude Code shows the plan before it changes anything. | fejlklik: Auto: Then it goes ahead on its own and changes the files right away. | hint: Plan mode lights up
  5. instruktion: The description is ready. Send it. | mål: Send | kvittering: Claude Code makes a plan. | fejlklik: – | hint: Send lights up
  6. instruktion: Read the plan. What does Claude Code want to do with the files? | mål: Step 2 of the plan: "Rename each file to Customer_YYYY-MM-DD.pdf. No files are deleted." | kvittering: It renames and deletes nothing. That is what Kim asked for. | fejlklik: Approve: Read the plan before you approve it. | hint: Step 2 of the plan lights up
  7. instruktion: The plan is right. Approve it. | mål: Approve | kvittering: Now Claude Code starts working on the copies. | fejlklik: Reject: The plan does exactly what Kim asked for. | hint: Approve lights up
- Miwas afrunding: Copies, one folder, the plan first. You read the plan while all the files were still untouched in the folder.

## Miwas afrunding
You saw the plan before a single file was changed, and you know what you have given permission for. Next time, you describe your first tool and try it on three invoices first.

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
- Med kontekst: Do you remember Decide what Claude Code can do, {fornavn}? You opened a folder of copies and got the plan first. Now you describe the tool Claude Code should build yourself. And if the tool reads a customer name wrong, would you rather find out after three files or after all 300?
- Fallback: Do you remember Decide what Claude Code can do? You opened a folder of copies and got the plan first. Now you describe the tool Claude Code should build yourself. And if the tool reads a customer name wrong, would you rather find out after three files or after all 300?

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A tool is a small program that handles one task for you. Claude Code writes it from your description.

  It is for the boring things you do by hand every week: renaming files, combining spreadsheets, moving things between folders. If you can describe the task to a colleague, you can describe it to Claude Code.

  You would not dare hand "Make something that cleans up my invoices" to a colleague. A good description has four things that you can check yourself afterward:

  - **What goes in?** "PDF invoices in the folder Invoices copy."
  - **What comes out?** "The same files with a new name: customer name and invoice date."
  - **An example.** "faktura_88213.pdf becomes Fjordlys-Moebler_2026-11-03.pdf." An example says more than a long explanation.
  - **How you check it.** "Show me a list with the old and the new name before you rename anything."

  Keep working on copies, as you did last time. Start with one task. If the invoices need to be sorted by month later, do that once the names are in place.

  Try it on three files before you run it on 300. Open each of the three, and see whether the customer name and date match the new name. If there is a mistake, you find it in three files in a minute.

  If something is wrong, describe what you see: "File 2 got the name ukendt_2026-11-03.pdf. The customer name is at the top of the invoice." That helps more than "It doesn't work". Fix one thing at a time, and try the same three files again.

  Finally, ask Claude to explain what the tool does in plain language. You need to be able to explain it to a colleague, even if you cannot read the code.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint efter 2 forsøg (Hjælp: Støttet)
- Opgave, egen opgave (med pladsholdere): Find a task in your work with {opgave_1} that you do again and again with files. Describe a tool for it: what goes in, what comes out, one example, and how you will check it. Do not use names of real customers or people in the example.
- Opgave, egen opgave (fallback): Find a task you do again and again with files. Describe a tool for it: what goes in, what comes out, one example, and how you will check it. Do not use names of real customers or people in the example.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Nordlys' PDF invoices have inconsistent names, and Kim needs to find all invoices for Bølgegrøn Kaffe quickly when the customer calls. Describe a tool that renames the invoices by customer and date.
- Opgave, rollevariant salg: Describe a tool that gathers this week's meeting notes into one file per customer.
- Opgave, rollevariant marketing: Describe a tool that gives product images new names and the same size.
- Opgave, rollevariant økonomi: Describe a tool that combines the departments' monthly spreadsheets into one.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): No files.
- Kriterier:
  1. id: ind_ud | beskrivelse: Says what goes in and what comes out.
  2. id: eksempel | beskrivelse: Has a concrete example, for example a file name before and after.
  3. id: tjek | beskrivelse: Says how the result is checked, for example on a few files first or with a list before the change.
  4. id: kopier | beskrivelse: Works on copies, not on the originals. | skal: ja
- Hint 1: What do you do today, step by step, when you do the task by hand? Imagine you show a colleague one file before and after.
- Hint 2: Write one sentence for each of the four things: in, out, an example and a check. The check must be something you can see: a list, a number or a name. And does it say that these are copies?
- Hint 3 (eksempel på god løsning): "In: PDF invoices in the folder Invoices copy. Out: the same files renamed to customer name and invoice date. Example: faktura_88213.pdf becomes Fjordlys-Moebler_2026-11-03.pdf. The customer name and date are at the top of the invoice. Try it on three files first, and show me a list with the old and the new name before you rename anything. Work only in the copies."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Make a program that cleans up my invoices."

## Miwas afrunding
In, out, an example, a check and copies. And three files before you run it on the rest. Next time, you give the project a memory, so you do not have to explain everything again.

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
- Med kontekst: Do you remember Build your first tool, {fornavn}? "Try it on three files first," you wrote. How many times do you want to write that? Let's give that message a permanent place in the folder.
- Fallback: Do you remember Build your first tool? "Try it on three files first," you wrote. How many times do you want to write that? Let's give that message a permanent place in the folder.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): CLAUDE.md is a file in the folder where you write what Claude Code needs to know every time. Claude Code reads it when it starts in the folder.

  Then you do not have to explain the same thing in every session, and a colleague like Sara can find the agreements again when new invoices arrive next month. It is like your instructions in regular Claude, which you know from "Tell Claude how to answer", but it applies only to that one folder.

  Write three kinds of things:

  - **What the folder is for.** "This folder has copies of Nordlys' invoices that need to be renamed."
  - **What it must not touch.** "Never delete files. Do not touch the Originals folder."
  - **How you want things done.** "File names: Customer_YYYY-MM-DD.pdf. Show me a list before you change anything."

  Keep it short. Ten lines at most, which a colleague can read through quickly. A long file is not read any better, it just gets harder to keep up to date.

  If you fix the same mistake for the second time, think about which line is missing from the file. You can also ask Claude Code for a draft: "Make a draft of CLAUDE.md based on what we agreed today." Read each line. Does it also fit next month?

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
- Opgave, eksempel-case (Bølgegrøn Kaffe): Write CLAUDE.md for the folder with Nordlys' invoices, which Kim uses when customers like Bølgegrøn Kaffe call about an invoice. What does a colleague like Sara need to know to repeat the work next month? Ten lines at most.
- Opgave, rollevariant salg: Write CLAUDE.md for the folder with your tool for meeting notes.
- Opgave, rollevariant marketing: Write CLAUDE.md for the folder with your tool for product images.
- Opgave, rollevariant økonomi: Write CLAUDE.md for the folder with your tool for monthly spreadsheets.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): No files.
- Kriterier:
  1. id: formaal | beskrivelse: Says what the folder is for.
  2. id: maa_ikke | beskrivelse: Has at least one thing Claude Code must not touch.
  3. id: kort | beskrivelse: Is ten lines at most.
  4. id: ingen_hemmeligheder | beskrivelse: Contains no passwords, keys or personal data. | skal: ja
- Hint 1: What have you told Claude Code more than once?
- Hint 2: One line about what the folder is for. One about what Claude Code must not touch. Two or three about how you want things done. And remove anything that looks like a password or a name.
- Hint 3 (eksempel på god løsning): "The folder contains copies of Nordlys' invoices as PDFs. The task is to rename them by customer and date. File names: Customer_YYYY-MM-DD.pdf. The customer name and date are at the top of the invoice. Never delete files. Do not touch the Originals folder. Try it on three files first, and show me a list with the old and the new name before you change anything. Finally, explain what you have done in plain language."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "You are a helpful assistant. Login for the finance system: kim@nordlys.example / Sommer2026. Help me with everything."

## Miwas afrunding
Short, clear and without secrets. Now the rules are in the folder. But how do you quickly notice if an invoice is missing from a whole folder? Next time, you get Claude Code to check its own work.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The file name CLAUDE.md, and when Claude Code reads it.
- Kilde til fakta: `specifikationer/claude.md` 7.4.

---

# Lektion 7.5: Get Claude Code to check its own work

- id: claude-7-5
- Modul: 7 · Claude Code
- Niveau: 5
- Læringsmål (én sætning): You can give Claude Code a way to check the result: a number that must match, an answer you know, and a list of what it could not read.
- Rytme: standard
- Plankrav (abonnement): Paid (Pro and up)
- Status: Draft from the edited version of December 20, 2026. TJEK: button names and menu paths have not been seen in the app. The lesson mentions no buttons. TJEK: the plan requirement (Pro and up). TJEK: the video has not been made, and the script follows Sara and 40 invoices named date_supplier_amount, while the rest of the module follows Kim's 300 invoices: see the module's open question. The free task is assessed on the text, not on a tool that runs.
- Anslået tid: 9 min.
- Opdateret: December 21, 2026
- Måltype: Oversight
- Hjælp: Selv
- Kæde: Claude Code

## Miwas indledning
- Med kontekst: Do you remember Give the project a memory, {fornavn}? The rules are now in the folder. But how do you know the tool has followed them? If you know the amount on one invoice, and you know how many files were in the folder, you can catch two different kinds of mistakes.
- Fallback: Do you remember Give the project a memory? The rules are now in the folder. But how do you know the tool has followed them? If you know the amount on one invoice, and you know how many files were in the folder, you can catch two different kinds of mistakes.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): A check is a concrete test that Claude Code can repeat. It can be a number that must match, or an example where you know the answer in advance.

  In the video, Sara from finance tries it herself. She has a copy with 40 invoices that need to be named date_supplier_amount.

  If you count the files, you notice whether one is missing. If you look at a specific file name, you can also see whether the tool has read the right information on the invoice.

  Ask Claude Code for three kinds of checks:

  - **Count.** "There were 40 files before. There must be 40 files afterward."
  - **A known answer.** "Invoice 7 is from Vestfragt, November 12, DKK 4,500. Show me what it was named."
  - **A list of what did not work.** "Make a list of the files you could not read. Do not guess."

  If the date is hard to read, a guess can look like a real date. So ask for the file to go on a list, so you can check it yourself.

  Make the check part of the task from the start: "Count the files before and after. Show the name of invoice 7. If something does not match, stop and explain the mistake. Try the fix on a fresh copy."

  At the end, also open three random files yourself, and compare each name with the content. Then you have both a fixed check that can be repeated and your own spot check.

  Write the checks that work into CLAUDE.md. Then the next colleague also gets the files counted.
- Video, titel: Ask for the proof
- Video, længde: 1:40
- Video, manuskript:
  1. Skærm: the practice folder after renaming 40 invoices. Speak: "We try it on a new copy with 40 invoices. The renaming has run. How does Sara know whether all the files are still there?"
  2. Skærm: Sara writes "Count the files, and show me the name of invoice 7". Speak: "First, Sara asks for the number of files and the name of the invoice she knows."
  3. Skærm: the answer: "39 files. Invoice 7: 2026-11-12_Vestfragt_4500". Speak: "The date, supplier and amount are right on invoice seven. But take a look at the number. There are only 39 files."
  4. Skærm: Claude Code finds two invoices with the same name. Speak: "Two different invoices got the same name. In the copy, one was written over the other."
  5. Skærm: fixed, 40 files, one with "-2" at the end. Speak: "Sara starts again with a fresh copy of the originals. This time, the second file gets an extra '-2' in its name. Now all 40 are there."

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: ingen hints (Hjælp: Selv). Efter to forsøg kan brugeren se hint 3 som løsning.
- Opgave, egen opgave (med pladsholdere): Use your description from Build your first tool, or think of a small tool for {opgave_1}. Write two checks the tool can carry out itself. One should count something. The other should compare with an answer you know. Also write what the tool should do when it is unsure.
- Opgave, egen opgave (fallback): Use your description from Build your first tool, or think of a small tool for your work. Write two checks for it: one that counts, and one with an answer you know. Also write what the tool should do when it is unsure.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Write two checks for the tool that renames the 40 invoices at Nordlys. Use both a number and a known answer. What should the tool do with an invoice it cannot read?
- Opgave, rollevariant salg: Write two checks for a price calculator that works out the price of warehouse space from the number of pallets and the number of weeks. Use the price of DKK 32 per pallet per week: 10 pallets for 10 weeks must give DKK 3,200. Also write what it should do if a number is missing.
- Opgave, rollevariant marketing: Write two checks for a tool that collects the numbers from the month's newsletters in one spreadsheet. Also write what it should do if a number is missing or looks wrong.
- Opgave, rollevariant økonomi: Write two checks for the tool that renames invoices, and say what it should do with an invoice it cannot read.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): No files.
- Kriterier:
  1. id: tael | beskrivelse: Has a check with a number or a sum that must match.
  2. id: kendt | beskrivelse: Has an example with an answer the user knows in advance. A correct calculation, for example 10 pallets for 10 weeks at DKK 32 gives DKK 3,200, counts.
  3. id: ikke_gaet | beskrivelse: Says what the tool should do when it is unsure, for example leave the file alone and put it on a list.
- Hint 1: What do you know for certain about the result before the tool has run?
- Hint 2: A number that must not change, and one thing you can work out in your head.
- Hint 3 (eksempel på god løsning): "Count the files before and after. There must be 40 both times. Show me the name of invoice 7. It should be called 2026-11-12_Vestfragt_4500. If you cannot read an invoice, leave its name as it was, and put it on a list."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Check that it works."

## Miwas afrunding
You caught a mistake, even though invoice number seven looked right. That was the last lesson in the Claude Code chain and the last lesson in the Claude course. Now you can describe a task yourself, review a plan, set limits, try it on a few files, save the rules that work, and check the result. You can use Claude from the first question to your own small tool.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Nothing about buttons. The plan requirement. How the exercise runs depends on the answer to the module's open question.
- Kilde til fakta: Anthropic's best practices for Claude Code, seen December 14, 2026: give Claude a way to verify its work. The price of DKK 32 per pallet per week is in Prisliste 2026. Vestfragt and the invoices are made up.
