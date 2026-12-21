# Understand AI · Modul 1: Language models

*Understand what you are talking to and what it is good at.*

New edition December 15, 2026, based on `lektionsskabelon.md`, the format rules and the curriculum map. Builds on the proofread lessons in `kilde/forstaa-ai/`. Level 1: Every lesson has an explainer video (animation).

| Lesson | Goal type | Help | Format | Rhythm | Time |
| --- | --- | --- | --- | --- | --- |
| 1.1 Understand what a language model does | Writing | Vist | Video → Text field → Quiz | standard | 10 min. |
| 1.2 Choose tasks AI is good at | Judgment | Vist | Video → Simple exercise → Quiz | kort | 7 min. |
| 1.3 Choose the tool that suits you | Judgment | Vist | Video → Simple exercise → Quiz | kort | 7 min. |

Note: Every exercise has three extra fields, "Opgave, rollevariant", for sales, marketing and finance. They are not in the template. If the learner has chosen one of the three roles and wants to use an example instead of their own task, the role variant is shown instead of the Bølgegrøn Kaffe case. Understand AI mentions no buttons, so it has no click-along exercises.

---

# Lektion 1.1: Understand what a language model does

- id: forstaa-ai-1-1
- Modul: 1 · Language models
- Niveau: 1
- Måltype: Writing
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): You can explain that a language model predicts text, and you can name at least two things it gets wrong because of that.
- Rytme: standard
- Plankrav: None. The lesson does not depend on a specific tool.
- Status: Builds on `core-llm-01`, which is approved in the old format. TJEK: that the point holds when the learner's own AI searches the web or the learner's files.
- Anslået tid: 10 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Hi {fornavn}. You want help replying to a customer, and AI has a draft ready in a few seconds. But what is actually answering you? You need to know that before you use AI as a {rolle}. It takes ten minutes and saves you from most mistakes.
- Fallback: You want help replying to a customer, and AI has a draft ready in a few seconds. But what is actually answering you? You need to know that before you use AI in your work. It takes ten minutes and saves you from most mistakes.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): A language model is what answers you in ChatGPT, Claude and Copilot. It has been trained on huge amounts of text, and it writes its answer by guessing the next word, one word at a time.

  It is good at writing, rewording and explaining everyday things. It is not a database, so do not use it to look up facts.

  It writes what sounds right. That is worth remembering when a customer asks about a price. The model gets things wrong in four ways:

  - **It makes things up.** When it lacks knowledge, it fills the gap with something that sounds right: a price, a legal section or a name.
  - **It miscalculates.** It writes numbers the same way it writes words. Even simple math can go wrong.
  - **Its knowledge is out of date.** It is trained up to a certain date and does not know your new price list or yesterday's news.
  - **It sounds confident.** A wrong answer is written just as convincingly as a correct one.

  Ask the same question twice, and you get two different answers. The model picks words with a bit of randomness. For ideas and text, that is an advantage: Two different subject lines can both be good. For numbers and facts, it is a warning sign.

  It helps a lot when the model has something to build on:

  - **The model alone.** Good at writing, rewording and explaining everyday things. Does not know your prices, customers or agreements.
  - **With the web or your files.** Can base the answer on a source you can check. It can still misread, so you check for yourself.
- Video, titel: How a language model guesses
- Video, længde: 1:40
- Video, manuskript:
  1. Animation: Half a sentence on a white surface: "Thank you for your email. We apologize ..." A blinking cursor sits after the last word.
     Speak: "When you write to ChatGPT, Claude or Copilot, a language model is answering. It has read huge amounts of text."
  2. Animation: Three possible next words appear, each with a bar beneath it: "delay" (tall bar), "inconvenience" (medium) and "error" (short). The tall word slides into the sentence, and three new words appear.
     Speak: "It guesses which word fits best as the next one. Then the next one again. Word by word, until the answer is done."
  3. Animation: A filing drawer labeled "Database" fades in and is crossed out.
     Speak: "It does not look anything up. It writes what sounds right. Usually that is also correct. But not always."
  4. Animation: Four cards flip over one at a time: "Makes things up", "Miscalculates", "Out-of-date knowledge", "Sounds confident".
     Speak: "That is why it gets things wrong in four ways. When it lacks knowledge, it makes things up. It calculates the way it writes, so numbers can go wrong. It only knows the world up to a certain date. And a wrong answer sounds just as confident as a correct one."
  5. Animation: The same question is sent twice. Two different answers slide in side by side, and the numbers in them light up.
     Speak: "Ask the same question twice, and you get two different answers. For ideas, that is good. For numbers and facts, it is a warning sign."
  6. Animation: A document and a globe are placed next to the model. The answer gets small source markers in the margin.
     Speak: "When the model has access to the web or your files, it can base the answer on a source you can check. It can still misread. So you check for yourself."
  7. Animation: The question from step 5 stands alone on the surface.
     Speak: "Now see it with your own eyes. Ask the same question twice, and see what changes."

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Pick a question about something you know really well from your work as a {rolle}, for example about {opgave_1}. Ask it word for word twice, without names or confidential numbers. If the answers are the same, try a new question twice. Then tell me what changed between the two answers, and find one thing that is wrong, out of date or impossible to know from your message.
- Opgave, egen opgave (fallback): Pick a question about your work that you know the answer to yourself. Ask it word for word twice, without names or confidential numbers. If the answers are the same, try a new question twice. Then tell me what changed between the two answers, and find one thing that is wrong, out of date or impossible to know from your message.
- Opgave, eksempel-case (Bølgegrøn Kaffe): You are Kim Lund, customer and sales coordinator at Nordlys Logistik. A customer asks what it costs to store one pallet for a week. Ask AI exactly the same question about Nordlys' price twice, without giving it the price list. Write what changed and what the answer cannot know.
- Opgave, rollevariant salg: Ask AI what discount Nordlys Logistik usually gives new customers. Repeat the question word for word. Write what changed in the answers and what AI cannot know.
- Opgave, rollevariant marketing: Ask AI to suggest a subject line for Nordlys' newsletter about the holiday season and to mention the last day to order. Do not give a date. Repeat your message word for word. Write what changed in the two suggestions, where it is a problem and where it is not.
- Opgave, rollevariant økonomi: Ask AI what Nordlys Logistik's revenue was in the third quarter. Repeat the question word for word. Write what changed in the answers and what AI cannot know.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): No files. The learner asks the question in their own AI. The model does not know Nordlys' numbers, and that is the point.
- Kriterier:
  1. id: samme_spoergsmaal | beskrivelse: Asks the same question twice.
  2. id: forskel | beskrivelse: Describes at least one specific difference between the two answers.
  3. id: svaghed | beskrivelse: Points to at least one thing in the answers that is wrong, out of date or something the model cannot know.
- Hint 1: Pick something where you know the correct answer yourself. Otherwise you cannot spot the mistakes. If the two answers are the same, try again with a different question.
- Hint 2: Look for numbers, names and dates in the two answers. Are they the same? And where would AI have gotten the information from?
- Hint 3 (eksempel på god løsning): I asked twice: "What does it cost to store one pallet for a week at Nordlys Logistik?" The first answer gave a range from DKK 25 to 40. The second said around DKK 30. Neither answer shows what Nordlys actually charges. I did not give AI the price list, so it guesses a number that sounds reasonable.
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: Asks one question and writes: "The answer was fine."

## Miwas afrunding
Two different subject lines can both be good. Two different prices for exactly the same service will probably make you stop and think. Now you know why. Next time, you find the tasks where the difference does not matter.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Nothing about buttons. If the tools start searching the web by default, the section on "the model alone" and step 6 of the video must be rewritten.
- Kilde til fakta: `core-llm-01` in the repo. The storage price example comes from there; Nordlys' current price is DKK 32 per pallet per week.

---

# Lektion 1.2: Choose tasks AI is good at

- id: forstaa-ai-1-2
- Modul: 1 · Language models
- Niveau: 1
- Måltype: Judgment
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): You can judge whether a task suits AI based on whether you can check the answer, what a mistake costs, and whether AI has the knowledge the task requires.
- Rytme: kort
- Plankrav: None. The lesson does not depend on a specific tool.
- Status: New lesson from December 8, 2026. No TJEK.
- Anslået tid: 7 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: You mentioned {opgave_1}, {opgave_2} and {opgave_3}. If you got an extra pair of hands first thing tomorrow, what would you hand over first? Some of the tasks are a natural fit for AI, and others are not. Here are three questions that decide it.
- Fallback: Think of the three tasks you spend the most time on. If you got an extra pair of hands first thing tomorrow, what would you hand over first? Some of the tasks are a natural fit for AI, and others are not. Here are three questions that decide it.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Choosing the task is the first thing you do before you use AI. It is about figuring out how much of the work AI should do and how much you should do yourself.

  The goal is to use AI where it saves you time and to hold back where a mistake gets expensive. AI is not equally good at everything.

  Ask three questions before you hand over a task:

  - **Can you check the answer?** You can read through an email draft in a minute. You cannot check a legal assessment unless you are a lawyer yourself.
  - **What does a mistake cost?** A dull subject line costs nothing. A wrong amount in a quote costs money and trust.
  - **Does AI have what the task requires?** It can write about logistics in general. It does not know your customer unless you tell it about the customer.

  The answers give you three kinds of tasks:

  - **AI writes the draft, and you edit it.** Emails, meeting summaries, overviews, ideas and first drafts of almost anything.
  - **You solve it together.** Analyses, plans and difficult replies. You bring knowledge and judgment, and AI brings structure and speed.
  - **You solve it yourself.** Decisions about people, promises to customers and anything where you cannot tell whether the answer is correct.

  A rule of thumb: The harder the answer is to check, and the more a mistake costs, the more of the work you should do yourself.

  If you are in doubt, make the task smaller. Kim Lund at Nordlys Logistik can easily check an overview of the customer's questions, even if a colleague has to assess the contract.
- Video, titel: Three questions before AI gets the task
- Video, længde: 1:30
- Video, manuskript:
  1. Animation: A stack of task cards from a work week lies on a table: "Email to customer", "Meeting summary", "Contract", "Quote", "Subject line".
     Speak: "Your week is full of tasks. AI can take some of them. Others you need to handle yourself. Three questions decide it."
  2. Animation: A magnifying glass slides over the card "Email to customer" and turns green. Over the card "Contract", it turns red.
     Speak: "First question: Can you check the answer? You read through an email in a minute. You cannot check a legal assessment unless you are a lawyer."
  3. Animation: A scale. One pan holds "Dull subject line", which weighs almost nothing. The other holds "Wrong amount in quote", which pushes the pan all the way down.
     Speak: "Second question: What does a mistake cost? A dull subject line costs nothing. A wrong amount in a quote costs money and trust."
  4. Animation: An empty speech bubble with the text "The customer?" above the model. A card with the customer's details is pushed in, and the bubble fills up.
     Speak: "Third question: Does AI have what the task requires? It does not know your customer until you tell it about the customer."
  5. Animation: The cards are sorted into three piles with the headings "AI writes the draft", "You solve it together" and "You solve it yourself".
     Speak: "That gives you three piles. AI writes the draft, and you edit it. You solve it together. Or you solve it yourself."
  6. Animation: A slider from "easy to check, cheap mistake" to "hard to check, expensive mistake". The further it moves, the smaller the AI icon gets and the bigger the person icon gets.
     Speak: "The harder the answer is to check, and the more a mistake costs, the more you should do yourself. Now try sorting."

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Here are three tasks from a work week. Which one would you give AI first? Explain your choice in one sentence. Then write which of your own tasks, {opgave_1}, {opgave_2} or {opgave_3}, is most like it.
- Opgave, egen opgave (fallback): Here are three tasks from a work week. Which one would you give AI first? Explain your choice in one sentence, and name a similar task from your own work week.
- Opgave, eksempel-case (Bølgegrøn Kaffe): You are Kim Lund at Nordlys Logistik. Bølgegrøn Kaffe has complained about three late deliveries, and here are three tasks from the case. Which one would you give AI first? Explain your choice in one sentence.
- Opgave, rollevariant salg: Same material. These are three tasks with the same customer, so they are already about sales and customer contact. Pick the one you would give AI first, and explain your choice in one sentence.
- Opgave, rollevariant marketing: A: Write ten subject line ideas for the newsletter. B: Decide whether a customer quote may be used in an ad. C: Decide which of two campaigns gets the whole budget. Pick A, B or C, and explain your choice in one sentence.
- Opgave, rollevariant økonomi: A: Write a plain-language explanation of a variance you have calculated yourself. B: Decide whether an expense is tax-deductible. C: Approve a credit note for a customer. Pick A, B or C, and explain your choice in one sentence.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): A: Write a draft reply to a complaint about three late deliveries, based on the facts you provide yourself. B: Decide whether the customer should get compensation. C: Assess whether a clause in the contract would hold up in court.
- Kriterier:
  1. id: valg | beskrivelse: Picks the task where the answer is easy to check and a mistake is cheap.
  2. id: begrundelse | beskrivelse: Explains the choice with at least one of the three questions: can it be checked, what does a mistake cost, does AI have the knowledge it needs.
  3. id: egen_opgave | beskrivelse: Names a task of the same kind from their own work. (Gælder kun varianten med egen opgave.)
- Hint 1: Which of the three tasks can you read through and fix yourself before the result is used?
- Hint 2: Tell the difference between writing a draft and making a decision. Two of the tasks are a decision or an assessment you cannot check in a draft. The third is a draft.
- Hint 3 (eksempel på god løsning): "A. I provide the facts myself, and I can read through the draft before it is sent. B is a decision about money, and I cannot check C myself. In my job, the closest thing is answering questions about delivery times."
- Facit (kun lette typer): A. B is a decision a person must make. C requires a lawyer. In the role variants, the answer is also A.
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "C, because AI knows a lot about law."

## Miwas afrunding
You have chosen what you want help with. Before you paste an email into a chat, there is one more thing to find out: Which account are you signed in to? Next time, you see which tool suits you and your workplace.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Nothing about buttons. The three questions hold even as the models get better.
- Kilde til fakta: The breakdown builds on Anthropic's AI Fluency course (deciding what AI should do) and Andrew Ng's AI for Everyone (what AI can and cannot do). The wording is our own.

---

# Lektion 1.3: Choose the tool that suits you

- id: forstaa-ai-1-3
- Modul: 1 · Language models
- Niveau: 1
- Måltype: Judgment
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): You can choose between ChatGPT, Claude and Copilot based on what your company has approved and where your files are, and you know why a personal account is not a work account.
- Rytme: kort
- Plankrav: None. The lesson does not depend on a specific tool.
- Status: TJEK at every release: everything about what the three tools can do and what requires setup. Not checked as a whole against the vendors' pages.
- Anslået tid: 7 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: You have chosen a task, {fornavn}. On your phone, there is an app you know well. At work, you have access to a different tool. Which one do you open when it is about a customer email? Most people ask whether ChatGPT, Claude or Copilot is best. The right question is which one you are allowed to use and where your files are.
- Fallback: You have chosen a task. On your phone, there is an app you know well. At work, you have access to a different tool. Which one do you open when it is about a customer email? Most people ask whether ChatGPT, Claude or Copilot is best. The right question is which one you are allowed to use and where your files are.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): ChatGPT, Claude and Copilot are three AI tools, each built on its own language model. They can do much the same things: write, summarize, analyze files, search the web and solve tasks in several steps.

  Choosing a tool is about what you are allowed to use for your work and where it fits into your day. The difference in quality shifts from month to month, so do not choose based on who is best today.

  Check three things:

  - **What has your company approved?** This matters most. Work data belongs only in the tool your company has an agreement for. If your AI policy does not say, ask your manager or IT. It is easier to get a clear answer to "May I use it for a complaint like this one?" than to "May I use AI?"
  - **Where are your files and emails?** If you work in Word, Excel, Outlook and Teams, Copilot is already there. ChatGPT and Claude can be connected to email, calendar and files, but that has to be set up.
  - **What will you use it for most?** All three can do most things. See each tool's course for what it is especially good at.

  A personal account is not a work account. With a personal account, your own settings apply, and the company has no agreement with the vendor about your data. With a work account, the company has the agreement, and IT decides the settings. Customer data and confidential numbers belong only in the work account.

  If you have not chosen a tool yet, start with the one closest to what you already use.
- Video, titel: The right question is not which one is best
- Video, længde: 1:30
- Video, manuskript:
  1. Animation: Three identical boxes stand side by side with the names ChatGPT, Claude and Copilot as plain text (no logos). The same four small icons come out of each one: text, summary, file and globe.
     Speak: "ChatGPT, Claude and Copilot can do much the same things. They write, summarize, read files and search the web."
  2. Animation: A ranking of the three switches places three times while a calendar flips month by month.
     Speak: "Which one is best changes from month to month. So do not choose based on that."
  3. Animation: A padlock with the text "Approved" settles over one of the boxes.
     Speak: "Ask instead: What has your company approved? Work data belongs only in the tool you have an agreement for. If your AI policy does not say, ask your manager or IT."
  4. Animation: Folders and emails fly into one of the boxes.
     Speak: "Then ask: Where are your files and emails? If you work in Microsoft's apps, Copilot is already there. The others can be connected, but that has to be set up."
  5. Animation: Two desks. One has a house icon, the other an office icon. A customer folder is moved from the house over to the office.
     Speak: "And remember: A personal account is not a work account. On the personal one, the company has no agreement about your data. Customer data and confidential numbers belong only in the work account."
  6. Animation: Three small figures, each pointing to a tool.
     Speak: "Now you meet three colleagues who need to choose. Find the one who goes about it the right way."

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Three colleagues need to choose an AI tool. Who goes about it the right way? Explain your choice in one sentence, and tell me which tool your own workplace has approved, or who you will ask.
- Opgave, egen opgave (fallback): Three colleagues need to choose an AI tool. Who goes about it the right way? Explain your choice in one sentence, and tell me which tool your own workplace has approved, or who you will ask.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Three colleagues at Nordlys Logistik need to choose an AI tool for replying to customers such as Bølgegrøn Kaffe. Who goes about it the right way? Explain your choice in one sentence.
- Opgave, rollevariant salg: Same material. Imagine that the colleagues need to prepare for customer meetings based on CRM notes.
- Opgave, rollevariant marketing: Same material. Imagine that the colleagues need to write posts based on the company's tone of voice guide.
- Opgave, rollevariant økonomi: Same material. Imagine that the colleagues need to analyze the budget.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): A: "I use the free app on my phone. It is the best one, and I delete the chat afterward." B: "I check the AI policy. We have Copilot on our work accounts, and the files are already in Microsoft 365, so I will start there." C: "I read that another model is the best right now, so I am setting up a paid personal account and using it for customer emails."
- Kriterier:
  1. id: valg | beskrivelse: Picks the colleague who starts from what the company has approved.
  2. id: begrundelse | beskrivelse: Explains the choice with approval, work account or where the files are, not with which model is best.
  3. id: egen_arbejdsplads | beskrivelse: Names the workplace's approved tool or who to ask. (Gælder kun varianten med egen opgave.)
- Hint 1: Notice who wants to use work data on a personal account. Two of the three do.
- Hint 2: Who first finds out what the workplace has actually approved?
- Hint 3 (eksempel på god løsning): "B. She uses the tool the company has approved, on her work account and where the files are. At my workplace, we have been given ChatGPT. I will ask my manager whether that covers customer data."
- Facit (kun lette typer): B. A and C use personal accounts for work data. Deleting the chat or paying for it yourself does not change that.
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "C, because she uses the best model."

## Miwas afrunding
Now you know where you can start, and who you can ask if you are in doubt. For the first message, all you need is a task you know well. In the next module, you write your first good prompt.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Everything about what the tools can do and what requires setup. The lesson deliberately mentions no prices or subscription names. The video shows the tools' names only as text, never logos.
- Kilde til fakta: The vendors' own pages, read December 6–8, 2026, for the Claude and Copilot course structures. Not checked as a whole for this lesson: TJEK.
