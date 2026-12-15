# Understand AI · Modul 2: Prompts

*Get a good answer the first time, and a better one the second time.*

New edition December 15, 2026, based on `lektionsskabelon.md`, the format rules and the curriculum map. Builds on the proofread lessons in `kilde/forstaa-ai/`. Level 1.

The module is one chain, "Prompts": The learner writes a prompt in 2.1, makes the answer good in 2.2 and saves the prompt as a template in 2.3. The help steps down from Vist to Støttet to Selv.

| Lesson | Goal type | Help | Format | Rhythm | Time |
| --- | --- | --- | --- | --- | --- |
| 2.1 Write your first good prompt | Writing | Vist | Video → Text field → Quiz | standard | 10 min. |
| 2.2 Turn a so-so answer into a good one | Writing | Støttet | Text → Text field → Quiz | standard | 9 min. |
| 2.3 Save your best prompts as templates | Judgment | Selv | Text → Simple exercise → Quiz | kort | 7 min. |

---

# Lektion 2.1: Write your first good prompt

- id: forstaa-ai-2-1
- Modul: 2 · Prompts
- Niveau: 1
- Måltype: Writing
- Hjælp: Vist
- Kæde: Prompts
- Læringsmål (én sætning): You can write a prompt that describes the task, context, recipient, format and limits.
- Rytme: standard
- Plankrav: None. The lesson does not depend on a specific tool.
- Status: Builds on `core-prompt-01`, which is approved in the old format. TJEK: Microsoft's four elements, in case Microsoft changes its prompt model.
- Anslået tid: 10 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Hi {fornavn}. Today you write a prompt for a task you have as a {rolle}, first the way you usually do and then with five more things. It takes ten minutes, and you will use the prompt again in the next two lessons.
- Fallback: Today you write a prompt for a task from your work, first the way you usually do and then with five more things. It takes ten minutes, and you will use the prompt again in the next two lessons.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): A prompt is the message you write to AI. It is everything AI knows about your task.

  A good prompt gets you an answer you can use the first time. That way, you do not have to fix an answer that could have been written to anyone.

  Tell it five things:

  - **The task.** What should it do? "Write a draft reply to a complaint."
  - **The context.** What happened? "Our shipping partner is running a day late. The next delivery arrives Friday between 7 and 10 am."
  - **The recipient.** Who will read it, and how should it sound? "A purchasing manager who is upset. Calm and friendly tone, informal."
  - **The format.** What should the answer look like? "An email of no more than 120 words."
  - **The limits.** What must it not do? "Do not promise compensation."

  You do not need all five every time. But when the answer is missing something, it is almost always because one of the five was missing from the prompt.

  If you use Copilot, you may know Microsoft's four elements: goal, context, source and expectations. It is the same idea in other words. "Source" is the file or email the answer should build on, and it belongs under context.

  Write the prompt as if for a skilled temp on their first day: The person knows their trade but knows neither your company nor the customer.
- Video, titel: Five things a good prompt tells
- Video, længde: 1:50
- Video, manuskript:
  1. Animation: A short prompt sits in a text box: "Write a reply to a complaint." A polite but empty answer rolls out.
     Speak: "Here is a prompt most people could write. The answer is polite. And it could have been written to anyone."
  2. Animation: A figure with the name tag "Temp, first day" sits down at a desk. Above the figure's head, a thought bubble with question marks.
     Speak: "Think of AI as a skilled temp on their first day. The temp knows their trade but knows neither your company nor the customer. All the temp knows is what you write."
  3. Animation: Five cards slide in one at a time and settle under the prompt: "Task", "Context", "Recipient", "Format", "Limits". Each card fills with the example from the text.
     Speak: "So tell it five things. The task: what it should do. The context: what happened. The recipient: who will read it and how it should sound. The format: what the answer should look like. And the limits: what it must not do."
  4. Animation: The five cards merge into one longer prompt. A new answer rolls out with Friday between 7 and 10 am and a calm tone. The word "compensation" is not in it.
     Speak: "Now you get an answer written for your recipient. With the reason, with the time, and without promises you are not allowed to make."
  5. Animation: One of the cards, "Limits", is pulled out again, and a promise of a discount appears in the answer.
     Speak: "You do not need all five every time. But when the answer is missing something, it is almost always because one of the five was missing."
  6. Animation: The prompt stands alone in the text box with a blinking cursor.
     Speak: "Now it is your turn. First write the way you usually do. Then rewrite it with the five things."
  7. Teaser (8 sec.). Animation: An answer is on the screen. Most of it is good, but one sentence is stiff, and the ending is too long. A cursor blinks under the answer.
     Speak: "Next time, you start here: with an answer that is almost good enough."

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): You spend time on {opgave_1}. Ask AI for help with one of them, exactly the way you would today. One short message is enough. Then rewrite the prompt so it includes the five things. You are writing to {modtagere}, so say so. Compare the two answers, and write me one sentence about the difference. Do not include names or confidential numbers.
- Opgave, egen opgave (fallback): Pick a task you need to do this week, and ask AI for help, exactly the way you would today. One short message is enough. Then rewrite the prompt so it includes the five things. Compare the two answers, and write me one sentence about the difference. Do not include names or confidential numbers.
- Opgave, eksempel-case (Bølgegrøn Kaffe): You are Kim Lund at Nordlys Logistik. Bølgegrøn Kaffe has complained about three late deliveries. Ask AI for help with the reply, the way you would today. Then rewrite the prompt with the five things. You know this: The shipping partner is running a day late, the next delivery arrives Friday between 7 and 10 am, and you are not allowed to promise compensation. Compare the two answers.
- Opgave, rollevariant salg: You need to write to Fjordlys Møbler, who are unhappy with the return fees. Ask AI for help the way you would today. Then rewrite the prompt with the five things. You know this: 34 returns in September, 8 of them due to shipping damage, there is a meeting tomorrow at 2 pm, and you are not allowed to promise that the fee will be waived. Compare the two answers.
- Opgave, rollevariant marketing: You need to write a LinkedIn post saying that Nordlys is busy in the run-up to the holidays. Ask AI for help the way you would today. Then rewrite the prompt with the five things. You know this: The order cutoff moves to 1 pm in weeks 47–51, the post must follow the tone of voice guide, and it must not promise delivery before Christmas. Compare the two answers.
- Opgave, rollevariant økonomi: You need to explain to the CEO why revenue is above budget. Ask AI for help the way you would today. Then rewrite the prompt with the five things. You know this: The line item 'Warehouse revenue' ends at DKK 17.93 million against a budget of DKK 17.5 million, the fourth quarter is a forecast, and the CEO wants no more than 100 words. Compare the two answers.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): No files for the learner's own task. For the role variants: the tone of voice guide and Budget 2026 from Nordlys' files. The platform saves the learner's last prompt so it can be shown again in 2.2.
- Kriterier:
  1. id: opgave_kontekst | beskrivelse: The new prompt says what AI should do and describes the situation.
  2. id: modtager_format_graense | beskrivelse: The new prompt states who will read the answer, how it should look or sound, and at least one thing the answer must not contain or promise.
  3. id: brugbart | beskrivelse: The new answer can be used without major rewriting, and the learner describes the difference from the first attempt.
  4. id: intet_fortroligt | beskrivelse: Neither of the two prompts contains names of real people, personal data or confidential numbers. | skal: ja
- Hint 1: Go through the five one at a time. Which one was missing from your first prompt?
- Hint 2: Most people forget the recipient and the limits. Who will read it, and what must it not say?
- Hint 3 (eksempel på god løsning): First: "Write a reply to a customer who is complaining about late deliveries." Then: "Write a draft reply to a complaint from a business customer. The situation: Three deliveries arrived a day late because our shipping partner is behind schedule. The next delivery arrives Friday between 7 and 10 am. The recipient is a purchasing manager who is thinking about switching suppliers. The tone should be calm and friendly, and informal. No more than 120 words. Apologize, explain the reason, and say when the next delivery arrives. Do not promise compensation." Finally: "The first answer was a template that could be sent to anyone. The new one mentions the reason and Friday between 7 and 10 am, and it does not promise anything."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Write a better reply to the customer, and make it professional." Or a prompt with the customer's name, email and order numbers.

## Miwas afrunding
That was the difference between an answer to anyone and an answer to your recipient. Save the prompt. Next time, you take the answer it gave and finish it without starting over.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Microsoft's four elements, in case Microsoft changes its prompt model. The rest does not depend on the tool.
- Kilde til fakta: `core-prompt-01` in the repo (the five building blocks and the Bølgegrøn Kaffe case). Microsoft's four elements come from the review of the Copilot courses on December 8, 2026. The numbers for the role variants come from `core-mail-01`, the meeting summary from week 40 and Budget 2026.
- Ændret 15. december 2026: The old "try first" rhythm (PRØV 1 → SE → PRØV 2) has been merged into one open task after the video, because the curriculum map says Video → Text field. The learner still writes first the way they usually do, and then with the five things.

---

# Lektion 2.2: Turn a so-so answer into a good one

- id: forstaa-ai-2-2
- Modul: 2 · Prompts
- Niveau: 1
- Måltype: Writing
- Hjælp: Støttet
- Kæde: Prompts
- Læringsmål (én sætning): You can improve an answer with follow-ups that say exactly what to change, and you know when a new chat is better.
- Rytme: standard
- Plankrav: None. The lesson does not depend on a specific tool.
- Status: Builds on `core-prompt-02`, which is approved in the old format. No TJEK.
- Anslået tid: 9 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Do you remember the five things from Write your first good prompt, {fornavn}? Task, context, recipient, format and limits. Today you take the answer from your prompt and finish it. The first answer is rarely the one you send, and it is faster to say what to change than to start over.
- Fallback: Do you remember the five things from Write your first good prompt? Task, context, recipient, format and limits. Today you take the answer from your prompt and finish it. The first answer is rarely the one you send, and it is faster to say what to change than to start over.
- Stillbillede: The five cards combined into one prompt, from step 4 of the video in 2.1.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A follow-up is a new message in the same chat that says what to change in the answer. AI can see the whole chat, so you do not need to write the task again.

  Follow-ups are for finishing a half-good answer. Stay in the chat, and edit the answer the way you would edit a colleague's text.

  Say exactly what to change:

  - **Length.** "Cut it down to five lines." "Expand the second paragraph with an example."
  - **Tone.** "More direct." "Less apologetic. We apologize once, not three times."
  - **Content.** "Remove the paragraph about the discount. We have not promised that." "Add that the next delivery arrives Friday."
  - **Alternatives.** "Give me three versions of the first sentence."

  "Make it better" does not work. AI does not know what you think is wrong, so it changes the wrong thing.

  Point to the spot. "In the second paragraph" or "the sentence that starts with We understand" is better than "somewhere in the middle".

  Start a new chat when:

  - **The topic changes.** The old topic affects the new answers.
  - **The chat has gotten long.** AI starts to forget what you agreed on at the beginning.
  - **You have made three corrections without getting closer.** Then the prompt was wrong. Write a new one with what you have learned.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hints vises: Støttet. Hint 1 først efter 2 forsøg, derefter hint 2 og løsningen.
- Opgave, egen opgave (med pladsholdere): Take the prompt you wrote in Write your first good prompt, and bring up the answer again. If you do not have it, ask for a draft of something you need to write to {modtagere}. Improve the answer with at least two follow-ups that each say exactly what to change. Do not include names or confidential numbers.
- Opgave, egen opgave (fallback): Take the prompt you wrote in Write your first good prompt, and bring up the answer again. If you do not have it, ask for a draft of a text you need to write this week. Improve the answer with at least two follow-ups that each say exactly what to change. Do not include names or confidential numbers.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Take the prompt for the reply to Bølgegrøn Kaffe's complaint from last time, and bring up the draft again. Improve it with at least two follow-ups that each say exactly what to change.
- Opgave, rollevariant salg: Take the prompt for Fjordlys Møbler from last time, or ask for a draft of an email to a customer who thinks Nordlys' price for storage space is too high. Improve it with at least two follow-ups.
- Opgave, rollevariant marketing: Take the prompt for the LinkedIn post from last time, or ask for a draft of the introduction to Nordlys' newsletter about the holiday season. Improve it with at least two follow-ups.
- Opgave, rollevariant økonomi: Take the prompt for the explanation to the CEO from last time, and bring up the draft again. Improve it with at least two follow-ups.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): The learner's last prompt from 2.1 is shown above the text box, if it exists. The role variants require no files.
- Kriterier:
  1. id: to_opfoelgninger | beskrivelse: Sends at least two follow-ups in the same chat.
  2. id: konkret_aendring | beskrivelse: At least one follow-up says exactly what to change, for example length, tone or a specific paragraph.
  3. id: brugbart | beskrivelse: The last draft can be used without major rewriting.
- Hint 1: Read the draft, and find the one thing that bothers you most. Write it as a message.
- Hint 2: Use the form "Change [what] to [how]", and point to the spot: the first sentence, the second paragraph, the ending.
- Hint 3 (eksempel på god løsning): "Write a draft reply to a business customer whose last three deliveries arrived a day late. The next delivery is Friday between 7 and 10 am. Do not promise compensation." Then: "Cut it down to no more than 80 words, and apologize only once." Then: "The first sentence is too stiff. Give me three versions that sound like people talking."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: One draft and then: "Make it better."

## Miwas afrunding
That is how you finish a draft. Next time, you save the prompt as a template so you do not have to do the work again.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): How long a chat the tools can keep track of. The advice to start over after three attempts holds either way.
- Kilde til fakta: `core-prompt-02` in the repo.

---

# Lektion 2.3: Save your best prompts as templates

- id: forstaa-ai-2-3
- Modul: 2 · Prompts
- Niveau: 1
- Måltype: Judgment
- Hjælp: Selv
- Kæde: Prompts
- Læringsmål (én sætning): You can turn a prompt into a template with placeholders that can be shared without customer names or confidential numbers.
- Rytme: kort
- Plankrav: None. The lesson does not depend on a specific tool.
- Status: Builds on `core-prompt-03`, which is planned in the repo but not written. No TJEK.
- Anslået tid: 7 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Do you remember how you fixed the answer in Turn a so-so answer into a good one, {fornavn}? That prompt works now. {opgave_1} comes back next week, so today you save the prompt so you only have to swap out what is new. You handle this one on your own today.
- Fallback: Do you remember how you fixed the answer in Turn a so-so answer into a good one? That prompt works now. Most tasks come back, so today you save the prompt so you only have to swap out what is new. You handle this one on your own today.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A template is a prompt where the parts that change from time to time are written as fields in square brackets. The rest stays the same.

  A template is for tasks that come back. You write the prompt once and only fill in the fields next time.

  Do three things:

  - **Find what changes.** Customer, date, amount, reason. Write them as fields: [customer], [date], [what happened].
  - **Keep what always applies.** Tone, length, format and limits. That is what makes the template good.
  - **Remove what must not be shared.** Customer names, prices, discounts and personal data do not belong in a template others can open.

  Here is what it looks like:

  "Write a draft reply to [type of customer] who has experienced [problem]. The reason is [reason]. The next step is [what happens when]. The tone is calm and friendly, and informal. No more than 120 words. Do not promise compensation."

  Save your templates in one place where you can find them: a document, a note or a project in your AI tool. Give each template a name that says what it is for.

  Three to five templates cover most of a work week. If you make the same correction to the answer twice, fix the template.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: ret prompten
- Hints vises: Selv. Ingen hints. Hint 1–3 nedenfor bruges kun til bedømmelse og testsæt.
- Opgave, egen opgave (med pladsholdere): Take the prompt you have worked with in the last two lessons, and add what you corrected in the follow-ups. Turn it into a template with fields that a colleague can use for {opgave_1}. It must not contain names, prices or personal data.
- Opgave, egen opgave (fallback): Take the prompt you have worked with in the last two lessons, or a prompt you have used recently. Add what you corrected in the follow-ups, and turn it into a template with fields that a colleague can use. It must not contain names, prices or personal data.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Turn the prompt below into a template that everyone at Nordlys can use when a customer complains about a delay.
- Opgave, rollevariant salg: Turn this prompt into a template: "Write a follow-up to Rasmus at Fjordlys Møbler after yesterday's meeting. We agreed on an 8% discount on the return fee and a new meeting on November 14. Short and friendly."
- Opgave, rollevariant marketing: Turn this prompt into a template: "Write a LinkedIn post saying that Bølgegrøn Kaffe has chosen Nordlys for warehousing. Mention that they save 12% on shipping. No more than 80 words, in our tone."
- Opgave, rollevariant økonomi: Turn this prompt into a template: "Explain to Mette why the line item 'Warehouse revenue' ended at DKK 17.93 million against a budget of DKK 17.5 million in 2026. No more than 100 words, no jargon."
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Prompt to fix: "Write a reply to Hanne at Bølgegrøn Kaffe saying that orders 40118, 40127 and 40133 are delayed because Vestvind Transport is a day behind. The next delivery is Friday between 7 and 10 am. Calm and friendly tone, no more than 120 words. Do not promise compensation." For the learner's own task, the learner's prompt from 2.1 and the follow-ups from 2.2 are shown, if they exist.
- Kriterier:
  1. id: felter | beskrivelse: The parts that change from time to time are written as fields.
  2. id: fast_del | beskrivelse: Tone, length or limits are kept in the template.
  3. id: intet_fortroligt | beskrivelse: The template does not contain names, order numbers, prices or personal data. | skal: ja
- Hint 1: What in the prompt will be different the next time a customer complains?
- Hint 2: The name, the company, the order numbers, the reason and the time should be fields. The tone, the length and "do not promise compensation" should stay.
- Hint 3 (eksempel på god løsning): "Write a reply to [contact person, role] at a customer saying that [number] deliveries are delayed because [reason]. The next delivery is [day and time window]. Calm and friendly tone, no more than 120 words. Do not promise compensation."
- Facit (kun lette typer): Fields: contact person, customer, orders, reason, next delivery. Keep: tone, length and the limit on compensation. In the sales variant, the discount must also be a field; in the marketing variant, the customer name and the savings; in the finance variant, the line item, amounts and year.
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: The same prompt with "Hanne" changed to "the customer" and the order numbers kept.

## Miwas afrunding
You have written a prompt, finished the answer and saved the prompt as a template, and you handled the last part on your own. In the next module, you learn to catch what AI makes up.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Where you save templates. Projects, skills and saved prompts have different names in the three tools and are covered in the tool courses.
- Kilde til fakta: The description of `core-prompt-03` in `content/curriculum.md`. The numbers in the role variants are examples; the 8% discount and the 12% savings are made up for the exercise and are not in Nordlys' files.
