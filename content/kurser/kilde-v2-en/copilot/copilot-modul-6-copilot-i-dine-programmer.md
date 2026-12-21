# Copilot · Modul 6: Copilot in your apps

*Use it all in Outlook, Teams, Word, and Excel.*

New edition December 15, 2026, based on `lektionsskabelon.md` (with the KLIK SELV section), `specifikationer/copilot.md`, the format rules, and the curriculum map. Nothing in this module has been tried in a real Copilot account. Button names and menus are therefore written in general terms, and everything uncertain is marked TJEK in Status. Level 3. The quiz is in `kilde-v2/quiz/copilot-modul-6.json`.

The module comes after Agents, because here learners take instructions, files, skills, and agents into the apps they work in every day. Each lesson takes place in a practice copy of the app.

| Lesson | Goal type | Help | Format | Rhythm | License | Time |
| --- | --- | --- | --- | --- | --- | --- |
| 6.1 Reply to emails in Outlook | Hands-on + writing | Vist (chain: Outlook) | Video → Klik selv → Text field → Quiz | dobbelt øvelse | No | 10 min. |
| 6.2 Get an overview of your inbox | Hands-on | Støttet (chain: Outlook) | Text → Klik selv → Quiz | kort | Partly | 6 min. |
| 6.3 Get a summary of your Teams meeting | Oversight | Vist | Video → Klik selv → Quiz | kort | Yes | 8 min. |
| 6.4 Write and edit in Word | Hands-on + writing | Vist | Video → Klik selv → Text field → Quiz | dobbelt øvelse | 2,000+ | 10 min. |
| 6.5 Understand and write formulas in Excel | Hands-on | Vist (chain: Excel) | Text → Klik selv → Quiz | kort | 2,000+ | 7 min. |
| 6.6 Find patterns in your numbers | Hands-on + writing | Støttet (chain: Excel) | Text → Klik selv → Text field → Quiz | dobbelt øvelse | 2,000+ | 10 min. |

Note: "2,000+" means that, according to news articles, Copilot in Word, Excel, and PowerPoint only requires a license in companies with more than 2,000 users. Microsoft has not confirmed this (TJEK). The curriculum map gives 6.5 a teaser for 6.6, but 6.5 has no video. The teaser is therefore placed in Miwa's wrap-up.

---

# Lektion 6.1: Reply to emails in Outlook

- id: copilot-6-1
- Modul: 6 · Copilot in your apps
- Niveau: 3
- Måltype: Hands-on + writing
- Hjælp: Vist
- Kæde: Outlook
- Læringsmål (én sætning): You can get a draft reply in Outlook, fix the tone and facts, and press Send yourself.
- Rytme: dobbelt øvelse
- Licens: No
- Plankrav hos Microsoft: Copilot Chat is available in the side pane in Outlook, even without a license.
- Status hos Microsoft: Facts from the PDF's check on December 14, 2026: Copilot Chat is available in the side pane in Outlook, even without a license. TJEK: whether you can get a draft directly in the email without a license, or only through the side pane. TJEK: what the draft button is called (Microsoft's English help calls it "Draft with Copilot").
- Anslået tid: 10 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Here's the complaint from Bølgegrøn Kaffe again, {fornavn}. Now you reply in Outlook. When you write to {modtagere} yourself, which sentence do you read one extra time before you send?
- Fallback: Here's the complaint from Bølgegrøn Kaffe again. Now you reply in Outlook. Which sentence would you read one extra time before you send?

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Copilot in Outlook writes a draft reply while you are in the email. Copilot Chat is available in the side pane in Outlook, even without a license.

  It is for the emails that take time to word: complaints, rejections, replies with lots of facts. You get a draft to edit instead of a blank page. In the video, Kim replies to the complaint from Bølgegrøn Kaffe.

  Here is how:

  - **Ask for a draft.** State the tone and length, and say what the email must not promise. "Friendly and specific, 150 words max. Don't promise compensation."
  - **Fix the tone.** If it sounds too stiff or too soft, ask for a new tone. You learned how tone works in "Write emails in the right tone".
  - **Check the facts.** Names, dates, and promises. Compare them with the email and your files, as you learned in "Check the work before you send it". Has anyone said yes to what you're promising the customer?
  - **You press Send yourself.** Copilot writes the draft. You are the one who sends it, and your name is at the bottom.
- Video, titel: From complaint to reply
- Video, længde: 1:50
- Video, manuskript:
  1. Skærm: Outlook. The complaint from Hanne at Bølgegrøn Kaffe is open: three late deliveries, next delivery Friday 7–10 am.
     Speak: "Kim has received a complaint from Bølgegrøn Kaffe. Three deliveries arrived late, and the customer wants a reply."
  2. Skærm: Copilot opens. Kim types: "Write a reply. Friendly and specific tone, 150 words max. Don't promise compensation. The sales manager decides that."
     Speak: "Kim asks for a draft. She states the tone and length, and she says what the email must not promise."
  3. Skærm: The draft. It is correct but stiff. Kim types: "Make it more personal, and apologize once."
     Speak: "The draft is correct, but it sounds like a letter from a government office. She asks for a new tone."
  4. Skærm: The new draft. The date of the next delivery says Thursday. Kim selects it.
     Speak: "Now she checks the facts. The draft says Thursday. The customer's email says Friday between seven and ten."
  5. Skærm: Kim corrects the date and reads the email through one last time.
     Speak: "She corrects the date and reads the whole thing through."
  6. Skærm: Kim presses Send.
     Speak: "Finally, she presses Send herself. Copilot wrote the draft. It's Kim's name at the bottom."
  7. Skærm (teaser, 8 sec.): The inbox with many unread emails and a long thread at the top.
     Speak: "Next time, you start here, in a full inbox, with a thread nobody can face reading from the start."

## KLIK SELV
- Skærme: Outlook with the complaint from Bølgegrøn Kaffe; Copilot in the side pane with three ready-made suggestions for each message; two drafts, where the second has the wrong day; the Send button. The screen clearly shows that it is a practice copy.
- Hjælp: markering fra start, hint efter 2 fejlklik.
- Miwas indledning: Now you reply to the complaint. I'll give you one thing at a time.
- Trin:
  1. instruktion: Open the complaint from Bølgegrøn Kaffe. | mål: The email "Complaint: 3 late deliveries" | kvittering: The complaint is open. Note the date of the next delivery. | fejlklik: "Operations status: delays": That's the freight partner's email. Find the customer's complaint. | hint: The email lights up.
  2. instruktion: Ask Copilot for a draft. Choose the message that states the tone, the length, and what the email must not promise. | mål: The suggestion "Write a reply. Friendly and specific tone, 150 words max. Don't promise compensation." | kvittering: You have a draft. Read it before you do anything else. | fejlklik: "Reply to the email": Then Copilot decides the tone and length, and it might promise something. | hint: The suggestion lights up.
  3. instruktion: The draft sounds stiff. Fix the tone. | mål: The suggestion "Make it more personal, and apologize once." | kvittering: The tone is fixed. Now it sounds like a person and not a letter from a government office. | fejlklik: "Make it shorter": The length is fine. It's the tone that needs fixing. | hint: The suggestion lights up.
  4. instruktion: A day in the draft doesn't match the customer's email. Find it and fix it. | mål: The word "Thursday" → the suggestion "Friday between 7 and 10 am" | kvittering: Fixed. The customer's email says Friday between 7 and 10 am. | fejlklik: The order numbers: They match the customer's email. Find the day of the next delivery. | hint: The word lights up.
  5. instruktion: The email is checked. Send it. | mål: Send | kvittering: Sent. Copilot wrote the draft, but you checked it and sent it. | fejlklik: The button that discards the draft: Then your reply disappears. Send it. | hint: Send lights up.
- Miwas afrunding: Now the email the customer gets says Friday between 7 and 10 am. That fix mattered more than all the changes to the tone.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Think of an email from {modtagere} that you need to answer. Write your message to Copilot. What should the reply contain, how long should it be, what tone should it have, and what must it not promise? Don't include names, customer data, or confidential figures.
- Opgave, egen opgave (fallback): Think of an email you need to answer. Write your message to Copilot. State the content, tone, and length. What must the reply not promise? Don't include names, customer data, or confidential figures.
- Opgave, eksempel-case (Bølgegrøn Kaffe): You open a new case. Fjordlys Møbler thinks they shouldn't pay a return fee for returns with shipping damage. The sales manager hasn't decided anything yet. Ask Copilot for a draft reply. State the content, tone, and length, and set a limit on what you can promise the customer.
- Opgave, rollevariant salg: A buyer asks for a discount you can't give. Ask Copilot for a draft. State the content, tone, and length, and write what the reply must not promise.
- Opgave, rollevariant marketing: A partner asks if you want to join a campaign you don't have time for. Ask Copilot for a draft. State the content, tone, and length, and write what the reply must not promise.
- Opgave, rollevariant økonomi: Kragsø Vin thinks the September invoice for pallet storage is too high. The figures haven't been checked yet. Ask Copilot for a draft. State the content, tone, and length, and write what the reply must not promise.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): The thread about returns at Fjordlys Møbler and the email about the invoice from Kragsø Vin are in the practice copy's inbox. The standard contract (return fee in section 7) and the 2026 price list (return handling DKK 18 per return) are there as files.
- Kriterier:
  1. id: tone_laengde | beskrivelse: States the tone and length the reply should have.
  2. id: ikke_love | beskrivelse: States what the email must not promise.
  3. id: indhold | beskrivelse: States what the reply should contain.
  4. id: ingen_navne | beskrivelse: Contains no names of real people or customers. (Applies only to the own-task variant.) | skal: ja
- Hint 1: What does the recipient need to know, and what must the email not promise before someone has decided it?
- Hint 2: Put four things in your message: the content, the tone, the length, and one thing it must not do.
- Hint 3 (eksempel på god løsning): "Write a short, friendly reply to the customer about the return fee, six lines max. Explain that the fee is our standard fee for handling returns and that it's in section 7 of the contract. Say that we're looking into the returns with shipping damage. Don't promise that the fee will be dropped. The sales manager decides that."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Reply to the email."

## Miwas afrunding
You've seen what a single day means to the customer. That kind of detail is easy to miss when it sits in the middle of a long email thread. Next time, you get an overview of a full inbox.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Where Copilot sits in Outlook, and whether drafts directly in the email require a license. Outlook got a new look several times in 2026.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 6.1, and the PDF's check on December 14, 2026. The complaint is email `m02` in `content/sandbox-world/mail.json` (next delivery Friday 7–10 am, no compensation promised). The Fjordlys case is `m08`; the return fee is in section 7 of the standard contract.

---

# Lektion 6.2: Get an overview of your inbox

- id: copilot-6-2
- Modul: 6 · Copilot in your apps
- Niveau: 3
- Måltype: Hands-on
- Hjælp: Støttet
- Kæde: Outlook
- Læringsmål (én sætning): You can get a long thread summarized, find out who is waiting for what, and find an email by asking.
- Rytme: kort
- Licens: Partly. TJEK
- Plankrav hos Microsoft: Partly. The PDF says that Copilot in Outlook with the inbox and calendar will be available to users without a license (TJEK).
- Status hos Microsoft: TJEK: what works without a license. The PDF says that Copilot in Outlook with the inbox and calendar will be available to users without a license, but this has not been tried. TJEK: whether you can find an email by asking Copilot without a license.
- Anslået tid: 6 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: The thread about returns at Fjordlys Møbler has gotten long, {fornavn}. Imagine there's a question in the middle of it that everyone expects you to answer. In "Reply to emails in Outlook", you asked for a draft. Now you get an overview before you reply.
- Fallback: The thread about returns at Fjordlys Møbler has gotten long. Imagine there's a question in the middle of it that everyone expects you to answer. In "Reply to emails in Outlook", you asked for a draft. Now you get an overview before you reply.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): In Outlook, you can ask Copilot to read a long thread and point to the places where someone is waiting for a reply. It can also find an email when you ask the way you would ask a coworker.

  It is for the days when your inbox is full and you need to know what's urgent. And for the times when you remember the customer and the case, but have forgotten what the subject line said.

  Here are three ways to start:

  - **Get an overview of a thread.** Ask what the thread is about and who is waiting for what. "Summarize the thread. Who is waiting for a reply, and from whom?"
  - **Ask instead of searching.** If you can't remember the sender or the word in the subject line, describe the case: "Find the email about the invoice from Kragsø Vin." If you know the invoice number, a regular search is often just as fast.
  - **Get a list for today.** "Which emails do I need to answer today?"

  The summary gives you a place to start. Open the email that needs a reply from you first.

  - **Read the important parts yourself.** If you need to reply, decide, or promise something, read the email itself. A clause like "unless we hear otherwise by Friday" can decide whether you need to act today.

  What works without a license isn't fully settled yet. If you don't have a license, do the exercise in the practice copy.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: Outlook with a full inbox; the thread "RE: Returns Fjordlys Møbler"; Copilot in the side pane with three ready-made suggestions for each message. The screen clearly shows that it is a practice copy.
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Licens: The exercise runs in the practice copy.
- Miwas indledning: Kim has a meeting with Fjordlys Møbler tomorrow. The thread is long. Get the overview.
- Trin:
  1. instruktion: Open the thread about returns at Fjordlys Møbler. | mål: The thread "RE: Returns Fjordlys Møbler" | kvittering: The thread is long. You don't need to read it from the start. | fejlklik: "Reminder: customer meeting Fjordlys tomorrow": That's the calendar. Find the thread about returns. | hint: The thread lights up.
  2. instruktion: Ask for a summary of the thread. | mål: The suggestion "Summarize the thread." | kvittering: The customer thinks they shouldn't pay a fee for returns with shipping damage. The warehouse has found that 8 of 12 were damaged in transit. | fejlklik: "Reply to the thread": You need to know what it's about before you reply. | hint: The suggestion lights up.
  3. instruktion: Find out who is waiting for what. | mål: The suggestion "Who is waiting for a reply, and from whom?" | kvittering: The customer is waiting to hear whether the fee for the 8 shipping-damaged returns will be waived. The sales manager has to decide that. | fejlklik: "Summarize the thread more briefly": You have the summary. Now you need to know who is waiting. | hint: The suggestion lights up.
  4. instruktion: Sara asked you to look at an invoice from Kragsø Vin. Find the email by asking Copilot. | mål: The suggestion "Find the email about the invoice from Kragsø Vin." | kvittering: There it is. You found it without remembering the sender or the subject line. | fejlklik: The search box: That works too, but then you need to know the words in the email. Ask Copilot instead. | hint: The suggestion lights up.
- Miwas afrunding: The customer is waiting for an answer about the fee, and the sales manager has to decide that. The email about the invoice from Kragsø Vin is a different case. Now you've found both. Read what you need to reply to yourself.

## Alternativ uden licens
- Øvelse: The same klik selv in the practice copy.
- Miwa siger: What works without a license in Outlook isn't fully settled yet (TJEK). Try it in your own Outlook. If it doesn't work, practice it here until you get a license.
- Suggested by the writer. The specification has no alternative for this lesson.

## Miwas afrunding
Now you know what the thread is about and who is waiting. Next time, you need to know exactly what Ali said about storage space at the operations meeting. You find that with Copilot in Teams.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): What works without a license in Outlook, and whether you can find emails by asking.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 6.2. The thread is email `m08` in `content/sandbox-world/mail.json` (8 of 12 damaged returns are due to shipping; the sales manager decides). The specification says "a thread with eight emails"; `m08` has seven messages. The practice copy can get an extra message, or the number can be dropped. The invoice email is `m22`.

---

# Lektion 6.3: Get a summary of your Teams meeting

- id: copilot-6-3
- Modul: 6 · Copilot in your apps
- Niveau: 3
- Måltype: Oversight
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): You can get the decisions and tasks from a Teams meeting and ask questions about the meeting afterward.
- Rytme: kort
- Licens: Yes
- Plankrav hos Microsoft: Copilot in Teams requires a license.
- Status hos Microsoft: Facts from the PDF's check on December 14, 2026: Copilot in Teams requires a license. TJEK: where Copilot opens in a meeting, and how you turn on recording and transcription today.
- Anslået tid: 8 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: At the week 40 operations meeting, there was talk about extra storage space, {fornavn}. Was Ali supposed to look into the options, or had you already decided to rent more space? Here you see how Copilot finds the decisions and tasks from the meeting, and what needs to be in place before it works.
- Fallback: At the week 40 operations meeting, there was talk about extra storage space. Was Ali supposed to look into the options, or had you already decided to rent more space? Here you see how Copilot finds the decisions and tasks from the meeting, and what needs to be in place before it works.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Copilot in Teams can write a summary of a meeting and answer questions about it afterward. It requires a license.

  It is for the meetings where decisions and tasks need to be written down. You learned what a good meeting summary looks like in "Write a meeting summary people can use".

  Here is how:

  - **Record or transcribe the meeting.** Copilot can only write a summary when the meeting is recorded or transcribed.
  - **Tell the attendees first.** Everyone needs to know that the meeting is being recorded before you start.
  - **Ask for three things.** Decisions. Tasks with an owner and a deadline. Open questions.
  - **Ask about what you're missing.** "What did Ali say about warehouse capacity?"
  - **Compare the summary with what you remember.** If a decision has turned into a discussion, a suggestion has turned into a decision, or a task is missing, fix it.

  If you don't have a license, you can attach the meeting notes in Copilot Chat and ask for the same thing.
- Video, titel: From meeting to summary
- Video, længde: 1:40
- Video, manuskript:
  1. Skærm: Teams. The week 40 operations meeting is starting. Ali, Kim, and Peter are attending.
     Speak: "The operations meeting is starting. Before they begin, Ali says the meeting is being recorded and transcribed."
  2. Skærm: The meeting is over. Kim opens the meeting in Teams and opens Copilot.
     Speak: "The meeting is over. Kim opens it again and asks Copilot."
  3. Skærm: Kim types: "What decisions were made?" The answer shows five decisions.
     Speak: "First, the decisions. Five in total."
  4. Skærm: Kim types: "What tasks were assigned? With owner and deadline." The answer shows a table.
     Speak: "Then the tasks, with who owns them and when they are due."
  5. Skærm: Kim types: "What did Ali say about warehouse capacity in weeks 47 to 51?" The answer: There is no plan if occupancy goes above 95 percent. Ali is looking into temporary storage space.
     Speak: "Kim can also ask about something specific. What did Ali say about warehouse capacity?"
  6. Skærm: Kim compares the summary with her own notes and corrects a deadline.
     Speak: "Finally, she compares the summary with what she remembers herself. One deadline was wrong. She corrects it."

## KLIK SELV
- Skærme: Teams with the week 40 operations meeting (recorded and transcribed); Copilot in the meeting with three ready-made suggestions for each message. The screen clearly shows that it is a practice copy.
- Hjælp: markering fra start, hint efter 2 fejlklik.
- Licens: The exercise runs in the practice copy. Without a license: attach the meeting notes in Copilot Chat and ask for the same thing.
- Miwas indledning: The operations meeting is over. Get the decisions and tasks out of it.
- Trin:
  1. instruktion: Open the operations meeting from week 40. | mål: The meeting "Operations meeting week 40" | kvittering: The meeting was recorded and transcribed, so Copilot has something to work with. | fejlklik: "Holiday party": That's a different event. Find the operations meeting. | hint: The meeting lights up.
  2. instruktion: Open Copilot in the meeting. | mål: Copilot | kvittering: Copilot is ready to answer questions about the meeting. | fejlklik: The meeting chat: That's for the attendees. You're looking for Copilot. | hint: Copilot lights up.
  3. instruktion: Ask for the decisions that were made. | mål: The suggestion "What decisions were made?" | kvittering: Five decisions, including extra shelf space and a 1 pm order cutoff in weeks 47–51. | fejlklik: "Summarize the meeting": Then you get everything. You need the decisions on their own. | hint: The suggestion lights up.
  4. instruktion: Ask for the tasks, with who owns them. | mål: The suggestion "What tasks were assigned? With owner and deadline." | kvittering: Now you can see who needs to do what. | fejlklik: "Who attended the meeting?": You already know that. You need the tasks. | hint: The suggestion lights up.
  5. instruktion: Ask what Ali said about warehouse capacity. | mål: The suggestion "What did Ali say about warehouse capacity in weeks 47 to 51?" | kvittering: There is no plan if occupancy goes above 95%. Ali is looking into temporary storage space off-site. | fejlklik: "What did Ali say?": That's too broad. Ask about the topic you want to know about. | hint: The suggestion lights up.
- Miwas afrunding: The 1 pm cutoff is decided. Ali needs to find out whether you can rent extra space. Whether you'll actually do it is still an open question. Compare it with what you remember yourself.

## Alternativ uden licens
- Øvelse: The same klik selv in the practice copy.
- Miwa siger: Copilot in Teams requires a license. Without a license, you attach the meeting notes in Copilot Chat and ask for the same thing: decisions, tasks with an owner and a deadline, and open questions.

## Miwas afrunding
Now you know what needs to be turned on and what to ask for. Mette needs to see the difference between a decision and a task when she reads your memo about the holiday season. You write it next time, in Word.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Where Copilot opens in a Teams meeting, how recording and transcription are turned on, and the license requirement.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 6.3, and the PDF's check on December 14, 2026. The content comes from `content/sandbox-world/files/moedereferat-driftsmoede-uge-40.md`. New file: a transcript of the week 40 operations meeting, so the practice copy has something to answer from.

---

# Lektion 6.4: Write and edit in Word

- id: copilot-6-4
- Modul: 6 · Copilot in your apps
- Niveau: 3
- Måltype: Hands-on + writing
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): You can get an overview of a document, get a draft from an outline and a file, and edit one paragraph at a time in Word.
- Rytme: dobbelt øvelse
- Licens: 2,000+
- Plankrav hos Microsoft: According to news articles, Copilot in Word only requires a license in companies with more than 2,000 users (TJEK).
- Status hos Microsoft: TJEK: Microsoft has not confirmed the 2,000-user limit. TJEK: Agent Mode in Word: what it is, and whether it belongs here. TJEK: how to open Copilot in Word after the new look.
- Anslået tid: 10 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: "We're renting extra storage space." That sentence goes a bit further than Ali did at the meeting, {fornavn}. Keep the meeting summary next to you while you write to Mette. Here you order a draft in Word and edit one paragraph at a time.
- Fallback: "We're renting extra storage space." That sentence goes a bit further than Ali did at the meeting. Keep the meeting summary next to you while you write to Mette. Here you order a draft in Word and edit one paragraph at a time.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Copilot in Word can summarize a document, write a draft, and edit a paragraph while you are in the document.

  It is for the documents where the blank page is the hardest part: memos, proposals, and letters. And for long documents you've received and need to understand quickly.

  Here is how:

  - **Summarize a document you've received.** "What are the five most important points?"
  - **Order a draft.** State the purpose and the reader, give an outline, and point to the file the draft should be based on. Then you can check what the source actually says.
  - **Edit one paragraph at a time.** "Rewrite the second paragraph so it's shorter and mentions the deadline." If you edit everything at once, you can't see what has changed.
  - **Use what you've set up.** Your instructions from "Tell Copilot how to respond" and your company's tone guide make the draft sound more like you.

  If your company has more than 2,000 users and you don't have a license, attach the document in Copilot Chat and ask for the same thing there.
- Video, titel: From outline to draft
- Video, længde: 1:50
- Video, manuskript:
  1. Skærm: Word. The standard contract is open. Kim opens Copilot and types: "What are the five most important points for a new customer?"
     Speak: "Kim needs to get familiar with the standard contract. She asks Copilot for the five most important points for a new customer."
  2. Skærm: The answer with five points and section numbers.
     Speak: "She gets five points, each with its section, so she can look them up."
  3. Skærm: A blank document. Kim types: "Write a memo to the CEO about the holiday season. Purpose: decide whether we should rent extra storage space. Outline: 1) Status, 2) Risk, 3) Proposal. Use the summary from the week 40 operations meeting."
     Speak: "Now she needs to write a memo. She states the purpose and the reader, gives an outline, and points to the meeting summary."
  4. Skærm: The draft with three paragraphs.
     Speak: "The draft follows the outline. The first paragraph is fine."
  5. Skærm: Kim selects the second paragraph and types: "Make the paragraph shorter, and mention the 95 percent limit."
     Speak: "The second paragraph is too long. She edits only that one."
  6. Skærm: The edited paragraph. The rest of the memo is unchanged.
     Speak: "One paragraph at a time. That way, she can see exactly what has changed."

## KLIK SELV
- Skærme: Word with the standard contract; a blank document; Copilot in Word with three ready-made suggestions for each message; a draft with three paragraphs. The screen clearly shows that it is a practice copy.
- Hjælp: markering fra start, hint efter 2 fejlklik.
- Licens: The exercise runs in the practice copy. Without a license in a company with more than 2,000 users: attach the document in Copilot Chat.
- Miwas indledning: First, you get an overview of the contract. Then you order a memo and edit one paragraph.
- Trin:
  1. instruktion: Open the standard contract. | mål: The file "Standard contract 3PL" | kvittering: The contract is open. It's long, so you start with an overview. | fejlklik: "Sales presentation 2026": That's a different file. Find the contract. | hint: The file lights up.
  2. instruktion: Ask for a summary. | mål: The suggestion "What are the five most important points for a new customer? Include the section for each point." | kvittering: Five points with sections. Now you can look them up. | fejlklik: "Rewrite the contract": You need to understand it, not change it. | hint: The suggestion lights up.
  3. instruktion: Open a blank document for the memo. | mål: New blank document | kvittering: Ready. Now you order the draft. | fejlklik: The contract: You shouldn't write in it. Open a new document. | hint: New document lights up.
  4. instruktion: Ask for a draft. Choose the request that has a purpose, a reader, an outline, and a source. | mål: The suggestion "Write a memo to the CEO about the holiday season. Purpose: decide whether we should rent extra storage space. Outline: 1) Status, 2) Risk, 3) Proposal. Use the summary from the week 40 operations meeting." | kvittering: The draft follows the outline and is based on the meeting summary. | fejlklik: "Write a memo about the holiday season": Copilot doesn't know who it's for or what to base it on. | hint: The suggestion lights up.
  5. instruktion: The second paragraph is too long. Edit only that one. | mål: Second paragraph → the suggestion "Make the paragraph shorter, and mention the 95% limit." | kvittering: Only the second paragraph was edited. That way, you can see what has changed. | fejlklik: "Make the whole memo shorter": Then Copilot also changes the paragraphs that were fine. | hint: The paragraph lights up.
- Miwas afrunding: You got an overview, ordered a draft, and edited one paragraph. Now Mette can read the second paragraph without searching for the 95% limit.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Think of a document from your work with {opgave_1}. Write your request to Copilot: the purpose, the reader, an outline, and a source. Don't include names, customer data, or confidential figures.
- Opgave, egen opgave (fallback): Think of a document you need to write soon. Write your request to Copilot: the purpose, the reader, an outline, and a source. Don't include names, customer data, or confidential figures.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Ask Copilot to write a memo to the CEO about the holiday season. What should she be able to decide, and how will you structure the memo? Use the summary from the week 40 operations meeting as the source.
- Opgave, rollevariant salg: Write the request for a quote letter to a new warehousing customer. Use the 2026 price list as the source.
- Opgave, rollevariant marketing: Write the request for a newsletter article about the holiday weeks. Use the summary from the week 40 operations meeting and the tone guide.
- Opgave, rollevariant økonomi: Write the request for a memo to the CEO about the warehouse's results. Use Budget 2026 as the source.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): The meeting summary from week 40, warehouse occupancy for weeks 40–52, the 2026 price list, the tone guide, and Budget 2026 are in the practice copy.
- Kriterier:
  1. id: formaal_modtager | beskrivelse: States what the document is for and who will read it.
  2. id: disposition | beskrivelse: Has an outline with at least three points.
  3. id: kilde | beskrivelse: States which file or which information the draft should be based on.
- Hint 1: What should the reader be able to do once they've read the document?
- Hint 2: Write one sentence about the purpose, one about the reader, three points in the outline, and the file Copilot should use.
- Hint 3 (eksempel på god løsning): "Write a memo to the CEO about the holiday season, one page max. The purpose is for her to decide whether we should rent extra storage space in weeks 47–51. Outline: 1) The situation, 2) Three options, 3) My recommendation. Base it on the summary from the week 40 operations meeting and the warehouse occupancy for weeks 40–52. Mark where information or an assessment from me is missing."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Write a memo about the holidays."

## Alternativ uden licens
- Gælder brugere i virksomheder, hvor Copilot i Word kræver licens (TJEK: the 2,000-user limit).
- Øvelse: The same klik selv in the practice copy. The open task is the same.
- Miwa siger: If you don't have Copilot in Word, attach the document in Copilot Chat and ask for the same thing there. Paste the draft into Word afterward.

## Miwas afrunding
You ordered a draft with a purpose, a reader, an outline, and a source. When Mette asks how the warehouse is doing against the budget, you need to be able to show her the calculation. Next time, you use Copilot for formulas in Excel.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The 2,000-user license limit, Agent Mode in Word, and how Copilot opens in Word.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 6.4. The content of the memo is based on `content/sandbox-world/files/moedereferat-driftsmoede-uge-40.md` (no plan above 95% occupancy) and `lagerbelaegning-uge-40-52.csv`. The CEO is Mette Krogh (`employees.json`).

---

# Lektion 6.5: Understand and write formulas in Excel

- id: copilot-6-5
- Modul: 6 · Copilot in your apps
- Niveau: 3
- Måltype: Hands-on
- Hjælp: Vist
- Kæde: Excel
- Læringsmål (én sætning): You can get a formula explained and get a new formula that you check yourself on three rows.
- Rytme: kort
- Licens: 2,000+
- Plankrav hos Microsoft: According to news articles, Copilot in Excel only requires a license in companies with more than 2,000 users (TJEK).
- Status hos Microsoft: TJEK: Microsoft has not confirmed the 2,000-user limit. TJEK: how to open Copilot in Excel, and whether you can select a cell and ask about the formula in it. TJEK: English UI name not verified for the button that inserts the formula ("Insert" is used here).
- Anslået tid: 7 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: You're taking over Budget 2026, {fornavn}. The cell shows a number, but when you click it, you get a whole line of letters, numbers, and parentheses. Where do you start? Here you get Copilot to explain the formula and write a new one that you can check yourself.
- Fallback: You're taking over Budget 2026. The cell shows a number, but when you click it, you get a whole line of letters, numbers, and parentheses. Where do you start? Here you get Copilot to explain the formula and write a new one that you can check yourself.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): In Excel, Copilot can explain a formula in plain words and suggest a new one when you tell it what you want to calculate.

  It is for the spreadsheets you've inherited, and for the calculations you can't remember how to write. In the budget, for example, you want to know how many percent an item is over or under what you expected.

  Work in two steps:

  - **Ask for an explanation.** Select the cell and ask: "What does this formula do?" Copilot explains which cells it calculates on, and how.
  - **Ask for a formula, not a number.** "Write a formula that shows the variance from budget as a percentage."

  Why ask for the formula itself?

  - **A number** only shows the result. You can't see which cells went into it, so you can't check it.
  - **A formula** shows you the calculation. You can check the cells and see what happens when you change a number.

  Check afterward:

  - **Test the formula on three rows.** Pick three rows you can calculate in your head. Marketing is at DKK 485,000 against a budget of DKK 500,000. The difference is DKK 15,000, which is 3% of the budget. If the three rows are right, the formula is very likely right for the rest too.
  - **Don't use a formula you don't understand.** If you can't explain it to the next person who takes over the sheet, ask for an explanation before you insert it.

  If your company has more than 2,000 users and you don't have a license, attach the spreadsheet in Copilot Chat and ask for the formula there.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: Excel with Budget 2026 (columns A–H: Item, Q1–Q4, Total, Budget, Variance); Copilot in Excel with three ready-made suggestions for each message; a new column "Variance %". The screen clearly shows that it is a practice copy.
- Hjælp: markering fra start, hint efter 2 fejlklik.
- Licens: The exercise runs in the practice copy. Without a license in a company with more than 2,000 users: attach the spreadsheet in Copilot Chat.
- Miwas indledning: Kim has inherited Budget 2026. One of the formulas looks odd. Find out what it does, and then get a new formula.
- Trin:
  1. instruktion: Open Budget 2026. | mål: The file "Budget 2026" | kvittering: The spreadsheet is open. | fejlklik: "Price list 2026": That's a different file. Find the budget. | hint: The file lights up.
  2. instruktion: Select the cell with the total for fuel. | mål: Cell F8 | kvittering: The formula is shown at the top: =SUM(B8:D8). | fejlklik: Budget for fuel: That's the budget figure. Find the total. | hint: The cell lights up.
  3. instruktion: Ask Copilot to explain the formula. | mål: The suggestion "What does this formula do?" | kvittering: The formula only adds up Q1, Q2, and Q3. Q4 is left out. That's why fuel looks cheaper than it is. | fejlklik: "Fix the formula": Understand it first. Then you know what to fix. | hint: The suggestion lights up.
  4. instruktion: Now you need the variance from budget as a percentage for all rows. Ask for something you can check. | mål: The suggestion "Write a formula for a new column that shows the variance from budget as a percentage." | kvittering: You have a formula. That's something you can check. | fejlklik: "What is the variance percentage for overtime?": Then you get one number you can't check. Ask for a formula. | hint: The suggestion lights up.
  5. instruktion: Insert the formula in the new column. | mål: Insert | kvittering: The formula has been inserted for all rows. Now you check it. | fejlklik: Column H, Variance: That's in Danish kroner. The formula goes in the new column. | hint: Insert lights up.
  6. instruktion: Check the formula on three rows you can calculate in your head. | mål: The rows Rent, Van leasing, and Marketing | kvittering: Rent and leasing show 0%, and marketing is 3% off budget. You can work that out in your head, and the formula is right. | fejlklik: Warehouse revenue: That's hard to calculate in your head. Pick rows with round numbers. | hint: The three rows light up.
- Miwas afrunding: You got a formula explained and found an error in it. Now you also have a new formula that you understand and have checked yourself.

## Alternativ uden licens
- Gælder brugere i virksomheder, hvor Copilot i Excel kræver licens (TJEK: the 2,000-user limit).
- Øvelse: The same klik selv in the practice copy.
- Miwa siger: If you don't have Copilot in Excel, attach the spreadsheet in Copilot Chat and ask for the formula there. Paste it into Excel, and check three rows, as you did here.

## Miwas afrunding
You asked for a formula instead of a number and checked it yourself. Marketing is 3% off budget. Is that a lot or a little compared to the rest of the sheet? Next time, you find patterns in the same numbers, and then the fuel formula will matter.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The 2,000-user license limit, and how to ask Copilot about a specific cell.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 6.5. The formula in `content/sandbox-world/budget.json`, row 8 (Fuel), is =SUM(B8:D8) and is missing Q4. Rent and Van leasing are 0% off; Marketing is DKK 485,000 against DKK 500,000 in the budget, 3%. The specification has four steps; here they are split into six, so each step is one click. The curriculum map mentions a teaser, but the lesson has no video, so the teaser is in the wrap-up.

---

# Lektion 6.6: Find patterns in your numbers

- id: copilot-6-6
- Modul: 6 · Copilot in your apps
- Niveau: 3
- Måltype: Hands-on + writing
- Hjælp: Støttet
- Kæde: Excel
- Læringsmål (én sætning): You can get the variances and a chart out of a spreadsheet, ask for the calculation behind them, and check one number yourself.
- Rytme: dobbelt øvelse
- Licens: 2,000+
- Plankrav hos Microsoft: According to news articles, Copilot in Excel only requires a license in companies with more than 2,000 users (TJEK).
- Status hos Microsoft: TJEK: Microsoft has not confirmed the 2,000-user limit. TJEK: Agent Mode in Excel. TJEK: how Analyst from the Agents module differs from Copilot in Excel. The lesson doesn't mention either of them yet.
- Anslået tid: 10 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Sara from finance has a budget review coming up and has all of Budget 2026 in front of her, {fornavn}. In "Understand and write formulas in Excel", you found a formula that was missing a quarter. Now Sara wants to know the three biggest variances, and you'll check what Copilot finds.
- Fallback: Sara from finance has a budget review coming up and has all of Budget 2026 in front of her. In "Understand and write formulas in Excel", you found a formula that was missing a quarter. Now Sara wants to know the three biggest variances, and you'll check what Copilot finds.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Copilot in Excel can find the biggest variances in a spreadsheet, make a chart, and explain how it calculated them.

  It is for when you need to find what matters in a lot of numbers quickly: before a budget meeting, a status update, or a report to management.

  First, decide whether you're looking for the biggest differences in kroner or in percent. The same rows won't necessarily come out on top.

  Here is how:

  - **Ask for the biggest variances and the calculation behind them.** "Which three items differ most from budget? Show how you calculated it."
  - **Ask for a chart.** A chart shows the pattern faster than a table.
  - **Tell "is linked to" apart from "is caused by".** Overtime went up in Q3, and in the same quarter the warehouse was short two packers. The two are linked, and the numbers can show that. The spreadsheet doesn't show that one caused the other. You have to be able to stand behind that explanation yourself.
  - **Check one number yourself.** Take the number you'll rely on most, or the one that would be most costly to get wrong, before you show anything to others. Find the row in the spreadsheet, and recalculate it or find the formula behind it. You learned that in "Understand and write formulas in Excel".

  If someone asks about the number at the meeting, you can show the calculation.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: Excel with Budget 2026; Copilot in Excel with three ready-made suggestions for each message; a list with three variances; a column chart; the calculation behind fuel. The screen clearly shows that it is a practice copy.
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Licens: The exercise runs in the practice copy.
- Miwas indledning: Find the three biggest variances in Budget 2026, and check the first one.
- Trin:
  1. instruktion: Open Budget 2026. | mål: The file "Budget 2026" | kvittering: The spreadsheet is open. | fejlklik: "Warehouse occupancy weeks 40–52": That's a different file. Find the budget. | hint: The file lights up.
  2. instruktion: Ask for the three biggest variances from budget. | mål: The suggestion "Which three items differ most from budget? Show how you calculated it." | kvittering: Fuel is DKK 435,000 under budget. Warehouse revenue and pick/pack revenue are over. | fejlklik: "Is the budget good?": Copilot can't answer that. Ask about the variances. | hint: The suggestion lights up.
  3. instruktion: Ask for a chart of the variances. | mål: The suggestion "Make a column chart of the variance from budget for each item." | kvittering: The chart shows the same as the list, just faster. | fejlklik: "Make a table": You have the numbers. A chart shows the pattern. | hint: The suggestion lights up.
  4. instruktion: Fuel is the biggest variance. Ask for the calculation behind it. | mål: The suggestion "Show the calculation behind the variance for fuel." | kvittering: The calculation is based on the formula from last time, which only counts three quarters. The variance is an error in the formula, not a saving. | fejlklik: "Why is fuel so cheap?": Then you get an explanation that sounds right. Ask for the calculation. | hint: The suggestion lights up.
- Miwas afrunding: The biggest variance was an error in the formula. You found it because you asked for the calculation and could go back to the cells the number comes from.

## PRØV
- Type: fri opgave
- Hjælp: Støttet. Hint efter 2 forsøg.
- Opgave, egen opgave (med pladsholdere): Choose a spreadsheet from your work with {opgave_1}. Ask a specific question, and ask to see the calculation. Which number will you recalculate yourself? Don't include names, customer data, or confidential figures.
- Opgave, egen opgave (fallback): Choose a spreadsheet from your work. Ask a specific question, and ask to see the calculation. Which number will you recalculate yourself? Don't include names, customer data, or confidential figures.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Nordlys has a budget review coming up, and Sara wants an explanation of the overtime. Ask a specific question about Budget 2026. Ask to see the calculation, and say which number you'll check yourself in the spreadsheet.
- Opgave, rollevariant salg: You have the CRM export and want to know which customers make up the biggest share of revenue. Ask a specific question, ask to see the calculation, and choose one number you'll check yourself.
- Opgave, rollevariant marketing: You have the Q3 customer satisfaction survey and want to know what customers are least satisfied with. Ask a specific question, ask to see the calculation, and choose one number you'll check yourself.
- Opgave, rollevariant økonomi: You have Budget 2026 and need to explain the biggest variances. Ask a specific question, ask to see the calculation, and choose one number you'll check yourself.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Budget 2026, the CRM export, and the Q3 customer satisfaction survey are in the practice copy.
- Kriterier:
  1. id: konkret_spoergsmaal | beskrivelse: Asks a specific question about the numbers, not "What does the spreadsheet show?".
  2. id: beregning | beskrivelse: Asks for the calculation behind the answer.
  3. id: eget_tjek | beskrivelse: States which number the learner will check themselves, and how.
  4. id: ingen_fortrolige | beskrivelse: Contains no confidential figures. (Applies only to the own-task variant.) | skal: ja
- Hint 1: What would your manager ask about if you looked at the spreadsheet together?
- Hint 2: Write three things: your question, that Copilot should show the calculation, and which number you will recalculate yourself.
- Hint 3 (eksempel på god løsning): "How far over budget is overtime, and in which quarters did it rise the most? Show how you calculated it. Say what is linked to the increase, but don't say that something caused it if the spreadsheet doesn't show that." Check: "I'll recalculate the total for overtime myself in the spreadsheet: Q1 to Q4 added up, and I'll make sure the formula includes all four quarters."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Tell me something about the numbers." Nothing about checking.

## Alternativ uden licens
- Gælder brugere i virksomheder, hvor Copilot i Excel kræver licens (TJEK: the 2,000-user limit).
- Øvelse: The same klik selv in the practice copy. The open task is the same.
- Miwa siger: If you don't have Copilot in Excel, attach the spreadsheet in Copilot Chat and ask for the variances and the calculation there. Check one number yourself in Excel.
- Suggested by the writer. The specification has no alternative for this lesson.

## Miwas afrunding
You checked one calculation in one spreadsheet. That was the last lesson in the Excel chain. The next module is about Cowork, where Copilot completes a whole task for you. For Friday's status on late orders, three spreadsheets need to match.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The 2,000-user license limit, Agent Mode in Excel, and the difference between Analyst and Copilot in Excel.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 6.6. The numbers come from `content/sandbox-world/budget.json`: Fuel −1,365,000 against a budget of −1,800,000 (the formula is missing Q4), Warehouse revenue 17,930,000 against 17,500,000, Pick/pack revenue 16,000,000 against 15,600,000. The note about overtime (two missing packers in August) is used as an example of correlation versus cause.
