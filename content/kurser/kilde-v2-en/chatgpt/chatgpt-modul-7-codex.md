# ChatGPT · Modul 7: Codex

*Get the most out of Codex.*

Written from `lektionsskabelon.md` (with the KLIK SELV section), `specifikationer/chatgpt.md` and `pensumkort-data.json`. Draft, December 15, 2026. All six lessons are new. The quiz is in `kilde-v2/quiz/chatgpt-modul-7.json`.

| Lesson | Format | Help | Time |
| --- | --- | --- | --- |
| 7.1 Give Codex a good task | Text → open task → quiz | Shown (chain: Codex) | 9 min |
| 7.2 Get a plan before Codex builds | Text → open task → quiz | Supported (chain: Codex) | 8 min |
| 7.3 Decide what Codex may do | Text → Try it yourself → quiz | Shown | 6 min |
| 7.4 Build your first tool | Text → open task → quiz | On your own (chain: Codex) | 8 min |
| 7.5 Get Codex to check its own work | Text → open task → quiz | On your own (chain: Codex) | 7 min |
| 7.6 Save what works in AGENTS.md | Text → open task → quiz | On your own (chain: Codex) | 8 min |

Note: The module teaches one habit per lesson and is written for people who are not developers. The same task runs through the whole module: a small tool that renames Nordlys' invoices by customer and date. The learner can pick their own task instead. Codex can't run in the practice copy of ChatGPT. TJEK with Marco: The open tasks are therefore graded on what the learner writes, and the click-through exercise in 7.3 needs its own screen. If the learner has Codex, they can try the text afterwards.

---

# Lektion 7.1: Give Codex a good task

- id: chatgpt-7-1
- Modul: 7 · Codex
- Niveau: 5
- Læringsmål (én sætning): You can write a task for Codex in four parts, so the result is usable the first time.
- Rytme: standard
- Måltype: Phrasing
- Hjælp: Vist
- Kæde: Codex
- Plankrav hos OpenAI (abonnement): All plans, with limits on Free. Requires the ChatGPT app on your computer.
- Status hos OpenAI: Codex is a mode in the ChatGPT app on your computer. You can't choose it on the web or on your phone. The pricing page shows limited Codex on Free and more on Plus (seen December 14, 2026). TJEK: how you choose Codex in the app.
- Anslået tid: 9 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: More invoices are coming next month, {fornavn}. Kim would like to repeat the work without explaining the whole task from scratch. What should a small tool be able to do? It starts with a good task. This takes about nine minutes.
- Fallback: More invoices are coming next month. Kim would like to repeat the work without explaining the whole task from scratch. What should a small tool be able to do? It starts with a good task. This takes about nine minutes.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): **What it is:** Codex is ChatGPT working in a folder of files on your computer. It can write and run small programs that do the work for you.

  **What it's for:** a task you want to do several times, and anything that has to happen to many files at once. For example, giving Kim's invoices consistent names. If the task is a document or a presentation, use Work instead.

  Codex is in the ChatGPT app on your computer, not on the web or on your phone.

  Start with what you know from your work. Write the task in four parts, so you can tell afterward whether the tool works.

  - **Goal:** What should be different afterward?
  - **Context:** Which files and folders is it about?
  - **Limits:** What must it not touch?
  - **Done when:** How will you see that it works?

  The part that is most often missing is "done when". Without it, Codex doesn't know when to stop, and you don't know what to check.

  Read the two versions. Which one would you rather receive yourself?

  Weak version:

  > "Clean up the invoices."

  Good version:

  > "Goal: Every invoice in the folder should be named after the customer and the invoice date, for example Bølgegrøn Kaffe 2026-11-03.pdf. Context: The folder Invoices 2026 with about 300 PDF files. The customer name and date are at the top of the first page. Limits: Don't touch any other folders, and don't delete any files. Done when: All files have the new name, there are still as many files as before, and you show me a list with the old and new names."

  The last part gives both you and Codex something to check.

  Codex is available on Free with limits. The exercise takes place here on the platform, so you can take the lesson without Codex.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): You mentioned {opgave_1}. Find a task there that you do again and again by hand with many files. Describe it for Codex in four parts: goal, context, limits and done when. Remove names and numbers before you write.
- Opgave, egen opgave (fallback): Find a task from your work that you do again and again by hand with many files. Describe it for Codex in four parts: goal, context, limits and done when. Remove names and numbers before you write.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Help Kim with the 300 invoices, including some to Bølgegrøn Kaffe. They are in one folder and are only named with a serial number. They need to be renamed by customer and date. Describe for Codex what should be different afterward, which files it's about, what it must not touch, and how you'll check the result.
- Opgave, rollevariant salg: You have a folder with 80 quotes as PDFs. Codex should collect the customer, date and amount from each quote in one spreadsheet. Write the task in the four parts.
- Opgave, rollevariant marketing: You have a folder with 200 product images in different sizes. Codex should make them the same size and name them by item number. Write the task in the four parts.
- Opgave, rollevariant økonomi: You have twelve monthly bank statements as CSV files. Codex should combine them in one spreadsheet and mark duplicate entries. Write the task in the four parts.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): None. Codex doesn't run in the practice copy. Miwa grades the task text. TJEK: whether the platform should show an expected answer from Codex.
- Kriterier:
  1. id: maal | beskrivelse: Says what should be different afterward.
  2. id: kontekst | beskrivelse: Points to specific files or folders.
  3. id: rammer | beskrivelse: Says what Codex must not touch.
  4. id: faerdig | beskrivelse: Says how the result is checked, for example with a count or a name.
- Hint 1: What do you do today, step by step, when you do the task by hand? And what is different when it's done?
- Hint 2: Write four headings: Goal, Context, Limits, Done when. Write one or two sentences under each. "Done when" must be something you can check: a count, a name or a number.
- Hint 3 (eksempel på god løsning): "Goal: Every invoice in the folder should be named after the customer and the invoice date, for example Bølgegrøn Kaffe 2026-11-03.pdf. Context: The folder Invoices 2026 with about 300 PDF files. The customer name and date are at the top of the first page. Limits: Don't touch any other folders, and don't delete any files. Done when: All files have the new name, there are still as many files as before, and you show me a list with the old and new names."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Make a program that renames my invoices so they make sense."

## Miwas afrunding
Codex can get started on that task. But imagine Codex had understood "clean up" as "delete the old files". You want to discover that while it's still only in a plan. Next time, you ask it to make a plan first, so you can catch mistakes before a single file is changed.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Where Codex is available, and what it requires on Free. The four parts won't go out of date.
- The curriculum map says the lesson is first in the Codex chain and that "the video ends with a teaser" for "Get a plan before Codex builds". The format is text, so the teaser is in Miwa's closing. TJEK with Marco: should the lesson have a video after all?
- Kilde til fakta: OpenAI's help page "ChatGPT Work and Codex", the pricing page and the Codex guide "Best practices", seen December 14, 2026 (via the specification). New lesson.

---

# Lektion 7.2: Get a plan before Codex builds

- id: chatgpt-7-2
- Modul: 7 · Codex
- Niveau: 5
- Læringsmål (én sætning): You ask for a plan on hard tasks, and you can correct the plan before anything is changed.
- Rytme: standard
- Måltype: Phrasing
- Hjælp: Støttet
- Kæde: Codex
- Plankrav hos OpenAI (abonnement): All plans. Requires the ChatGPT app on your computer.
- Status hos OpenAI: TJEK: what planning is called in the app today, and where you turn it on. That is why the lesson asks for the plan in plain words in the task.
- Anslået tid: 8 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: In "Give Codex a good task", you wrote the task in four parts, {fornavn}. Now you ask Codex for a plan before it builds. A plan in English is something you can hold up against your own request and correct. This takes about eight minutes.
- Fallback: In "Give Codex a good task", you wrote the task in four parts. Now you ask Codex for a plan before it builds. A plan in English is something you can hold up against your own request and correct. This takes about eight minutes.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): **What it is:** You can ask Codex to plan first and wait to build. Then it writes what it will do, step by step, and changes nothing until you say yes.

  **What it's for:** tasks that are big, unclear or hard to describe. A small, clear task doesn't need a plan.

  Three ways to ask for it:

  - **Ask for a plan.** "Make a plan first. Show me the steps in English, and wait to change any files until I've approved the plan."
  - **Ask it to question you.** "Ask me about anything you're unsure of before you start."
  - **Ask it to write the plan down.** "Save the plan in a file in the folder, so we can come back to it."

  Read the plan like an order that has come back to you:

  - **Is anything missing?** Has it understood all four parts of the task?
  - **Does it do more than you asked?** Will it change, move or delete files you didn't mention?
  - **Is it guessing?** If it says "I assume" or "probably", it's a guess. Correct it before it builds.

  Point to the step you want changed:

  > "Change step 3. Only work in the copy of the folder, and leave the originals alone."

  Read the revised plan before you say yes.

  Kim asked Codex to rename the invoices without a plan. Codex read 03-11-2026 as March 11, and all the invoices from November got the wrong name. In Denmark, dates are written day-month-year, so it was November 3. With a plan, Kim would have seen the guess before a single file was changed. It's easier to fix one line in the plan than to rename 300 files again.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: Støttet. Hint after 2 attempts.
- Opgave, egen opgave (med pladsholdere): Take the task for {opgave_1} that you wrote in "Give Codex a good task", and ask Codex for a plan. Read the plan it comes back with, and write which steps you want changed before it may start. If you can't try Codex, use the plan below.
- Opgave, egen opgave (fallback): Take the task you wrote in "Give Codex a good task", and ask Codex for a plan. Read the plan, and write which steps you want changed before it may start. If you can't try Codex, use the plan below.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Here is Codex's plan for renaming Kim's 300 invoices, including some to Bølgegrøn Kaffe. Hold it up against Kim's request, and write which steps you want changed before it may start.
- Opgave, rollevariant salg: Codex's plan for your 80 quotes: "1. I read all PDF files in the folder Quotes. 2. I find the customer, date and amount. 3. I assume amounts without 'excl. VAT' include VAT. 4. I enter everything in a new spreadsheet and delete the quotes that appear twice." Write what you want changed.
- Opgave, rollevariant marketing: Codex's plan for your 200 product images: "1. I open all images in the folder Products. 2. I make them 1000 × 1000 pixels and crop the ones that aren't square. 3. I assume the item number is the first number in the file name. 4. I save the new images over the old ones." Write what you want changed.
- Opgave, rollevariant økonomi: Codex's plan for your twelve bank statements: "1. I read all CSV files in the folder Bank. 2. I assume the Amount column uses a period as the decimal separator. 3. I combine them in one sheet. 4. I delete entries that seem to appear twice." Write what you want changed.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Codex's plan as the learner sees it: "Plan: 1. I read all 300 PDF files in the folder Invoices 2026. 2. I find the customer name and date at the top of the first page. 3. I assume dates like 03-11-2026 are month-day-year. 4. I rename each file to Customer name YYYY-MM-DD.pdf. 5. I show you a list with the old and new names when I'm done." What the learner should catch: Codex renames the originals, and the date format is a guess (the Danish format is day-month-year).
- Kriterier:
  1. id: originaler | beskrivelse: Catches that the plan changes the original files, and asks for copies or another solution.
  2. id: gaet | beskrivelse: Catches that something in the plan is a guess, for example the date format, and says what is correct.
  3. id: konkret_aendring | beskrivelse: Asks for a specific change to the plan before Codex may start.
- Hint 1: What happens to the files you have now once the plan has been followed all the way through?
- Hint 2: Look for the words "I assume". Is that right for your files?
- Hint 3 (eksempel på god løsning): "Before you start: 1. Make a copy of the folder, and rename only the copies. Don't touch the originals. 2. Our dates are day-month-year, so 03-11-2026 is November 3, 2026. 3. Show me the first ten new names before you do the rest."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "The plan looks fine. Go ahead."

## Miwas afrunding
You caught it before a single file was changed. If Codex later asks permission for something other than what's in the plan, you need to decide again. Next time, you decide what Codex may do.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): What planning is called in the app, and whether it has its own button.
- The specification has a video that shows the task with and without a plan. The curriculum map has Help: Støttet and the text format, so the date format example is in the text instead. TJEK with Marco.
- Kilde til fakta: OpenAI's Codex guide "Best practices", seen December 14, 2026 (via the specification). New lesson.

---

# Lektion 7.3: Decide what Codex may do

- id: chatgpt-7-3
- Modul: 7 · Codex
- Niveau: 5
- Læringsmål (én sætning): You can choose how much Codex may do without asking, and you always work on copies the first time.
- Rytme: standard
- Måltype: Operation
- Hjælp: Vist
- Kæde: ingen
- Plankrav hos OpenAI (abonnement): All plans. Requires the ChatGPT app on your computer. TJEK most of it.
- Status hos OpenAI: Tasks on your computer run in a sandbox, so the risk of changes outside the work folder is lower. The documentation mentions three levels: read only, write in the work folder and full access (OpenAI's documentation, seen December 14, 2026). TJEK: what the options are called in the app, and what the default is. Not seen. TJEK: Codex isn't in the practice copy, so the click-through exercise needs its own screen.
- Anslået tid: 6 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Codex can change and delete files, {fornavn}. Which of your files will it touch? You decide that here, before you give it your invoices. This takes about six minutes.
- Fallback: Codex can change and delete files. Which of your files will it touch? You decide that here, before you give it your files. This takes about six minutes.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): **What it is:** a choice of how much Codex may do on your computer without asking. Codex can change and delete files, so you are the one who sets the limit.

  **What it's for:** trying things out without breaking anything. It's the same idea as in "Decide what ChatGPT can do without asking".

  Codex has three levels:

  - **Read only.** It can see the files but not change them. Good when you just want a plan or an explanation.
  - **Write in the work folder.** It can change files in the folder you chose, but it must ask before it does anything outside the folder or on the internet.
  - **Full access.** It can do anything without asking. You don't need that as a new user.

  Three habits:

  - **Give it one folder, not the whole computer.** Choose the folder with what the task is about.
  - **Work on copies** until you have seen it do the task right. Copy the folder with the invoices, and give Codex the copy. If something goes wrong, you still have the originals.
  - **Let it ask** before it does anything outside the folder or on the internet.

  When Codex asks, read what it's asking permission to do. If you're unsure, you can always ask for an explanation:

  > "Explain in plain words what this does and what could go wrong."

  If you're still unsure, say no, and get help to judge it.

  Codex runs in a sandbox on your computer, so the risk of changes outside the folder is lower. But a file it has deleted in the folder is gone. That's why you use copies.

  Check with your IT person before you use Codex on a work computer.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: The ChatGPT app on the computer with Codex selected; the folder picker with the folders "Invoices 2026" and "Invoices 2026 (copy)"; the choice of what Codex may do, with the three levels; the message box with Kim's task from "Give Codex a good task". TJEK: what the choice and the three levels are called in the app, and where the choice is. The names below are placeholders.
- Miwas indledning: Kim has made a copy of the invoice folder. Set up Codex so it can only change the copy.
- Trin:
  1. instruktion: Open the folder Codex should work in. Take the copy. | mål: Invoices 2026 (copy) | kvittering: Good. If something goes wrong, the originals are untouched. | fejlklik: Invoices 2026: Those are the originals. The first time, you work on a copy. | hint: The folder with the copy lights up
  2. instruktion: Find the choice of what Codex may do. | mål: Access (TJEK: the name) | kvittering: Here you decide how much it may do without asking. | fejlklik: Model: That's how much it thinks. You're looking for what it may do. | hint: The choice lights up
  3. instruktion: Choose that it may only change files in the folder. | mål: Write in the work folder (TJEK: the name) | kvittering: Now it can rename the files in the copy, and it must ask before it does anything else. | fejlklik: Full access: Then it may do anything without asking. You don't need that. Or: Read only: Then it can't rename the files. | hint: The middle level lights up
  4. instruktion: The task is ready in the message box. Start it. | mål: Send | kvittering: Codex is at work in the copy. If it asks about something outside the folder, read before you answer. | fejlklik: – | hint: Send lights up
- Miwas afrunding: One folder, one copy and as little access as possible. That's how you start every new task in Codex.

## Miwas afrunding
Now the folder is sorted out, and so is what Codex may do. How many invoices do you need to spot the first mistake? Next time, you build the invoice tool in small steps.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): What the levels are called, what the default is, and where the choice is. The three habits won't go out of date.
- The click-through exercise needs a Codex screen, which the practice copy doesn't have. The steps are provisional, taken from the specification.
- Kilde til fakta: OpenAI's documentation for Codex, seen December 14, 2026 (via the specification). New lesson.

---

# Lektion 7.4: Build your first tool

- id: chatgpt-7-4
- Modul: 7 · Codex
- Niveau: 5
- Læringsmål (én sætning): You have built a small tool in small steps.
- Rytme: standard
- Måltype: Phrasing
- Hjælp: Selv
- Kæde: Codex
- Plankrav hos OpenAI (abonnement): All plans, with limits on Free. Requires the ChatGPT app on your computer.
- Status hos OpenAI: The lesson is about habits, not buttons. TJEK: whether the practice copy should show the result of the first three files as a screen.
- Anslået tid: 8 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: In "Get a plan before Codex builds", you corrected the plan, {fornavn}. Now Codex builds the tool, and you steer it in small steps. Start with three invoices that look a little different. This takes about eight minutes.
- Fallback: In "Get a plan before Codex builds", you corrected the plan. Now Codex builds the tool, and you steer it in small steps. Start with three invoices that look a little different. This takes about eight minutes.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): **What it is:** a small program that does one task for you. For example, one that renames all new invoices by customer and date every time you run it.

  **What it's for:** not having to do the same manual task every week. You build it once and use it again.

  Three habits:

  - **Build in small steps.** Ask Codex to do one thing at a time, and look at the result after each step.
  - **Try it on three files before you run it on 300.** If there's a mistake, it hits three files and not all of them. And you have time to open each one and see if the name fits.
  - **Ask Codex to explain the tool in plain language.** "Explain what the tool does, step by step, without code." Then you can judge for yourself whether it does the right thing.

  When something goes wrong, describe what you saw and what you expected. Don't just ask it to try again. Which of these two messages gives it more to work with?

  - "It doesn't work."
  - "Invoice 2 got the name Unknown 2026-10-14.pdf. The customer's name is in the top right corner of that invoice."

  "It doesn't work" gives Codex nothing to go on. With the file and the place, it can look exactly where things went wrong. Fix one thing at a time, and try the same three files again.

  Kim's tool was built in three steps:

  - **First three files.** Two came out right. The third got the wrong date.
  - **Then a fix.** Kim wrote what happened, what was expected, and which file it was about.
  - **Then all 300.** Only once the three were right.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: Selv. No hints. The hint fields below are used only for the test set and the "Tag med" page.
- Opgave, egen opgave (med pladsholdere): You have tried your tool for {opgave_1} on three files. One came out wrong. Write to Codex what you see, what should have been there, and how the fix should be tested. If you haven't tried yet, use Kim's three files below.
- Opgave, egen opgave (fallback): You have tried your tool on three files. One came out wrong. Write to Codex what you see, what should have been there, and how the fix should be tested. If you haven't tried yet, use Kim's three files below.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim has run the invoice tool on three files. Look at the three new file names. The invoice to Bølgegrøn Kaffe got the wrong date. Write to Codex what you see, what needs fixing, and how the fix should be tested.
- Opgave, rollevariant salg: Your tool has read three quotes into the spreadsheet. For one of them, the amount is shown without VAT, even though the quote includes VAT. Write the message to Codex.
- Opgave, rollevariant marketing: Your tool has redone three product images. In one of them, the top of the product is cut off. Write the message to Codex.
- Opgave, rollevariant økonomi: Your tool has combined three bank statements. In one of them, DKK 1.250,50 (Danish format for 1,250.50) has turned into DKK 125,050. Write the message to Codex.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): The result of the first three files, as the learner sees it: "40118.pdf → Fjordlys Møbler 2026-10-14.pdf. 40127.pdf → Bølgegrøn Kaffe 2026-03-11.pdf. 40133.pdf → Kragsø Vin 2026-11-20.pdf." The date on invoice 40127 is 03-11-2026, which means November 3, 2026.
- Kriterier:
  1. id: hvad_skete | beskrivelse: Says what happened.
  2. id: forventet | beskrivelse: Says what was expected.
  3. id: eksempel | beskrivelse: Gives a specific example of the file it's about.
  4. id: ny_proeve | beskrivelse: Asks for a new test on a few files before running all of them. | skal: ja
- Hint 1: What do you see, and what did you expect to see? What would a coworker need to know to find the mistake?
- Hint 2: Write three things: what you saw, what you expected, and which file. End with what it should do now.
- Hint 3 (eksempel på god løsning): "Invoice 40127 became Bølgegrøn Kaffe 2026-03-11.pdf. The invoice says 03-11-2026, which is November 3, so the name should be Bølgegrøn Kaffe 2026-11-03.pdf. Our dates are day-month-year. Fix it, and run it again on the same three files. Show me the new names before you do the rest."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "One of the dates is wrong. Try again, and run them all."

## Miwas afrunding
Three files, one precise fix and then the rest. But how will Kim notice if two invoices in the big pile end up with exactly the same name? Next time, you ask Codex to check its own work before you trust it.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Plan requirements on Free. The habits won't go out of date.
- The specification has a video that shows the tool being built in three steps. The curriculum map has Help: Selv and the text format, so the three steps are in the text. TJEK with Marco.
- The must-pass criterion "new test on a few files" follows the specification, even though the template only uses must-pass criteria for personal data and confidential information.
- Kilde til fakta: OpenAI's Codex guide "Best practices", seen December 14, 2026 (via the specification). New lesson.

---

# Lektion 7.5: Get Codex to check its own work

- id: chatgpt-7-5
- Modul: 7 · Codex
- Niveau: 5
- Læringsmål (én sætning): You always ask Codex to test and review the result, and you do a spot check yourself.
- Rytme: standard
- Måltype: Phrasing
- Hjælp: Selv
- Kæde: Codex
- Plankrav hos OpenAI (abonnement): All plans. Requires the ChatGPT app on your computer.
- Status hos OpenAI: The lesson is about habits, not buttons.
- Anslået tid: 7 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: In "Build your first tool", you got the tool running, {fornavn}. Imagine every single file name in the folder looks right. Could an invoice still be missing? Now you make sure the tool also does the right thing. This takes about seven minutes.
- Fallback: In "Build your first tool", you got the tool running. Imagine every single file name in the folder looks right. Could an invoice still be missing? Now you make sure the tool also does the right thing. This takes about seven minutes.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): **What it is:** Codex can do more than build. It can also try out what it has built and review it for mistakes.

  **What it's for:** catching what you can't see yourself when you don't read code. "It works" from Codex means the tool ran. It doesn't mean the result is right.

  Ask for three things every time:

  - **Try out the tool, and show me the result.** Not "it went well", but the list of what happened to the files, and how many files there are before and after.
  - **Tell me what can go wrong.** For example, two invoices to the same customer on the same day that would get the same name. Then one could be overwritten, even though every name looks right.
  - **Review what you made as if someone else wrote it.** Then it looks for mistakes instead of defending its work.

  One thing you do yourself:

  - **Do a spot check.** Open five random files, and check that the name matches what's in the file. A count doesn't tell you whether the date is right.

  Put a line like this at the end of every task:

  > "When you're done: Try the tool on three files, and show me the old and new names. Count the files before and after. Write what can go wrong. Then review your work as if a coworker had made it."

  If something doesn't add up, ask Codex to stop and explain the difference before it fixes anything.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: Selv. No hints. The hint fields below are used only for the test set and the "Tag med" page.
- Opgave, egen opgave (med pladsholdere): Write the lines you'll end your task for {opgave_1} with, so Codex checks its own work. What do you know for certain about the result before the tool has run? Also write what your own spot check is.
- Opgave, egen opgave (fallback): Write the lines you'll end your next Codex task with, so it checks its own work. What do you know for certain about the result before the tool has run? Also write what your own spot check is.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim's invoice tool is ready for all 300 invoices, including the ones to Bølgegrøn Kaffe. Write the lines Kim should end the task with, so Codex shows what happened and says what can go wrong. Also write what Kim's own spot check is.
- Opgave, rollevariant salg: Your tool collects the customer, date and amount from 80 quotes in a spreadsheet. Write the lines you end the task with, and what your own spot check is.
- Opgave, rollevariant marketing: Your tool makes 200 product images the same size and gives them new names. Write the lines you end the task with, and what your own spot check is.
- Opgave, rollevariant økonomi: Your tool combines twelve bank statements and marks duplicate entries. Write the lines you end the task with, and what your own spot check is.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): None. Codex doesn't run in the practice copy. Miwa grades the text.
- Kriterier:
  1. id: proev_af | beskrivelse: Asks Codex to try out the result and show it.
  2. id: kan_gaa_galt | beskrivelse: Asks Codex to say what can go wrong.
  3. id: stikproeve | beskrivelse: Describes a spot check the learner does themselves.
- Hint 1: What would you ask a coworker to show you before you trust the work?
- Hint 2: Ask for three things: a result you can see, what can go wrong, and a review. A count that must not change is a good result to ask for. Then write how many files you'll open yourself.
- Hint 3 (eksempel på god løsning): "When you're done: Run the tool on five invoices, and show me the old and new names. Count the files before and after. Write what can go wrong, for example two invoices to the same customer on the same day. Review your work as if a coworker had made it. My own spot check: I open five random invoices and check that the customer and date in the name match the invoice."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Check that it works."

## Miwas afrunding
Now you don't just trust "it works". Kim keeps the originals, tries three copies and counts the files afterward. That's worth writing down, so Kim doesn't have to remember it all next month. Next time, you save what works, so you don't have to write it again.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Nothing. The lesson is about habits.
- Kilde til fakta: OpenAI's Codex guide "Best practices", seen December 14, 2026 (via the specification). New lesson.

---

# Lektion 7.6: Save what works in AGENTS.md

- id: chatgpt-7-6
- Modul: 7 · Codex
- Niveau: 5
- Læringsmål (én sætning): You can write a short file with fixed information that Codex reads every time, and you keep it up to date.
- Rytme: standard
- Måltype: Phrasing
- Hjælp: Selv
- Kæde: Codex
- Plankrav hos OpenAI (abonnement): All plans. Requires the ChatGPT app on your computer.
- Status hos OpenAI: AGENTS.md is read automatically. OpenAI recommends starting with the basics and adding rules when mistakes repeat (the Codex guide "Best practices", seen December 14, 2026).
- Anslået tid: 8 min
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Imagine a colleague takes over the folder tomorrow, {fornavn}. How will both your colleague and Codex know that the dates on the invoices are day-month-year? In "Get Codex to check its own work", you wrote the lines you end every task with. Now you save them, so Codex reads them on its own. This takes about eight minutes.
- Fallback: Imagine a colleague takes over the folder tomorrow. How will both your colleague and Codex know which rules apply there? In "Get Codex to check its own work", you wrote the lines you end every task with. Now you save them, so Codex reads them on its own. This takes about eight minutes.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): **What it is:** AGENTS.md is a small text file in the folder that Codex reads on its own every time it works there. It's like "Tell ChatGPT how to answer", but it applies only to that one folder.

  **What it's for:** not having to repeat yourself. When a message has worked twice, it belongs in the file. For Kim, the file is the place for what you discovered when the tool was tried on the invoices.

  Write four things:

  - **What the folder is for.**
  - **What things should be named.**
  - **What Codex must never touch.**
  - **How it checks its work.**

  Keep it short, ten lines at most. A short, precise file works better than a long, vague one. Choose the rules that apply every time. Never write passwords or personal data in it.

  Add a rule when the same mistake happens a second time. The first time, you fix it in the task.

  You can ask Codex for a draft: "Write an AGENTS.md based on what we agreed today." Read the file, and fix anything that only applied to the latest task.

  Here is what Kim's file could look like:

  > The folder contains Nordlys' invoices as PDFs.
  > Files are named Customer name YYYY-MM-DD.pdf.
  > Dates on the invoices are day-month-year.
  > Never change or delete anything in the folder Originals.
  > Work on a copy, and try three files first.
  > When you're done: show the old and new names, and write what can go wrong.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: Selv. No hints. The hint fields below are used only for the test set and the "Tag med" page.
- Opgave, egen opgave (med pladsholdere): Write AGENTS.md for the folder you use for {opgave_1}: what the folder is for, the fixed rules, and how the work is checked. Ten lines at most. No passwords, names or other personal data.
- Opgave, egen opgave (fallback): Write AGENTS.md for a folder you work in: what the folder is for, the fixed rules, and how the work is checked. Ten lines at most. No passwords, names or other personal data.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Write ten lines at most for AGENTS.md in the folder with Nordlys' invoices, including the ones to Bølgegrøn Kaffe. Explain the purpose, write what must never happen, and how the result is checked. Leave out passwords and personal data.
- Opgave, rollevariant salg: Write AGENTS.md for the folder with quotes that your tool reads into the spreadsheet. Ten lines at most. No customer names or contact details.
- Opgave, rollevariant marketing: Write AGENTS.md for the folder with product images. Ten lines at most.
- Opgave, rollevariant økonomi: Write AGENTS.md for the folder with bank statements. Ten lines at most. No account numbers or passwords.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): None. Codex doesn't run in the practice copy. Miwa grades the text.
- Kriterier:
  1. id: formaal | beskrivelse: Says what the folder is for.
  2. id: maa_ikke | beskrivelse: Has at least one thing Codex must not touch.
  3. id: tjek | beskrivelse: Says how the work is checked.
  4. id: kort_sikker | beskrivelse: Is ten lines at most and contains no passwords or personal data. | skal: ja
- Hint 1: What have you written to Codex more than once?
- Hint 2: Write four things: what the folder is for, what things should be named, what it must not touch, and how it checks. One line for each is enough. Count the lines.
- Hint 3 (eksempel på god løsning): "The folder contains Nordlys' invoices as PDFs. Files are named Customer name YYYY-MM-DD.pdf. Dates on the invoices are day-month-year. Never change or delete anything in the folder Originals. Work on a copy, and try three files first. When you're done: show the old and new names, and write what can go wrong."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Be thorough and make no mistakes. Login for the accounting system: kim.lund / Nordlys2026."

## Miwas afrunding
Now the folder remembers what you taught Codex. Kim can open it again next month and find both the tool and the rules. That was the last lesson about Codex. Which recurring task would you like to make a little easier? Bring it to the final project, where you build your own workflow.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Whether Codex still reads AGENTS.md automatically, and whether the file is still called that.
- Kilde til fakta: OpenAI's Codex guide "Best practices", seen December 14, 2026 (via the specification). New lesson.
