# Understand AI · Modul 4: Data and rules

*Know what you are allowed to do and who is responsible.*

New edition December 15, 2026, following `lektionsskabelon.md`, the format rules and the curriculum map. Builds on the proofread lessons in `kilde/forstaa-ai/`. Level 1.

4.1 and 4.2 form the chain "Data": In 4.1 the learner sorts information, and in 4.2 the learner looks up the AI policy when the colors do not give the answer. 4.3 and 4.4 stand alone.

| Lesson | Goal type | Help | Format | Rhythm | Time |
| --- | --- | --- | --- | --- | --- |
| 4.1 Decide what you can paste in | Judgment | Vist | Video → Light exercise → Quiz | kort | 9 min. |
| 4.2 Find the answer in your AI policy | Writing | Støttet | Text → Text field → Quiz | standard | 9 min. |
| 4.3 Know your responsibility under the AI Act | Judgment | Vist | Video → Light exercise → Quiz | kort | 7 min. |
| 4.4 Use AI images without breaking copyright | Judgment | Vist | Video → Light exercise → Quiz | kort | 7 min. |

Note: In the repo, you cannot pass `core-data-01` without answering the questions about CPR numbers and customer lists correctly. In 4.1 this is handled by the criterion `intet_personligt`, which is marked `skal: ja` (see "Sådan bedømmer Miwa" in the template). Marco and Nicholas need to decide on this. Lessons 4.3 and 4.4, including the video scripts, must be reviewed by a lawyer before they are published.

---

# Lektion 4.1: Decide what you can paste in

- id: forstaa-ai-4-1
- Modul: 4 · Data and rules
- Niveau: 1
- Måltype: Judgment
- Hjælp: Vist
- Kæde: Data
- Læringsmål (én sætning): You can sort information into green, yellow and red and remove personal data from a text before you use it in a prompt.
- Rytme: kort
- Plankrav: None. The lesson does not depend on any tool.
- Status: Builds on `core-data-01`, which was legally reviewed in its old form. TJEK with a lawyer: the new text and the video script.
- Anslået tid: 9 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: You select the whole email to copy it, {fornavn}. At the bottom is the customer's cell phone number. Does that number need to go in if you only want help wording a reply? This is the most important lesson in the course. As {rolle}, you work with information about other people every day. Here you learn what you can put into a prompt.
- Fallback: You select the whole email to copy it. At the bottom is the customer's cell phone number. Does that number need to go in if you only want help wording a reply? This is the most important lesson in the course. You work with information about other people every day. Here you learn what you can put into a prompt.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Green, yellow and red is a simple way to sort what you want to type into an AI tool. What you type leaves your screen, so you sort it before you paste anything in.

  The sorting protects customers, colleagues and the company, and you can keep using AI.

  - **Green: public.** What is on the website or in the newsletter. You can use it freely.
  - **Yellow: internal.** Internal figures, plans and procedures. Only in the AI tool your company has approved.
  - **Red: personal data and confidential information.** Names, addresses, emails, phone numbers, CPR numbers (the Danish personal ID number), health information, salaries, draft prices and contracts under negotiation. CPR numbers and health information never belong in a prompt. Everything else in red goes only into the approved tool, and only what the task requires.

  The customer has written five lines about a delay, and below them is a long email thread with names and order numbers. If you want to use a real email as a starting point, remove what the AI does not need:

  - **Replace names with roles.** "Hanne" becomes "the purchasing manager" or [customer].
  - **Delete contact details.** Email addresses, phone numbers and street addresses.
  - **Delete numbers that point to a person or a customer.** Order numbers, customer numbers and company names, if the task can be done without them.
  - **Keep what the task requires.** What happened, when, and what needs to happen now.

  Read the prompt as if you were a stranger. If you can tell who it is about, you are not done.

  And use the approved tool. Using a private app and deleting the conversation afterward does not fix anything.
- Video, titel: Green, yellow and red
- Video, længde: 1:50
- Video, manuskript:
  1. Animation: A customer email slides out of an inbox toward a text box. It stops halfway.
     Speak: "What you type into an AI tool leaves your screen. That is why you stop before you paste anything in."
  2. Animation: Three boxes in green, yellow and red. Cards labeled "Website copy", "Newsletter" and "Opening hours" drop into the green one.
     Speak: "Green is public. What is on your website or in your newsletter. You can use it freely."
  3. Animation: Cards labeled "Internal figures", "Plans" and "Procedures" drop into the yellow one. A lock labeled "Approved tool" closes around the box.
     Speak: "Yellow is internal. Figures, plans and procedures. It only goes into the tool your company has approved."
  4. Animation: Cards labeled "Name", "Email", "Phone", "Salary" and "Contract" drop into the red one. Two cards, "CPR number" and "Health", try to drop in and are stopped by a cross.
     Speak: "Red is personal data and anything confidential. Names, emails, phone numbers, salaries and contracts. CPR numbers and health information never go into a prompt. The rest only goes into the approved tool, and only what the task requires."
  5. Animation: The customer email from step 1 comes back. The name "Hanne" turns into "[customer]", the email address is wiped out, and the order numbers disappear. What remains is the delay and the new delivery.
     Speak: "If you want to use a real email, clean it first. Replace names with roles. Delete contact details and numbers that point to a person. Keep what the task requires."
  6. Animation: A figure with a magnifying glass reads the cleaned prompt and shrugs.
     Speak: "Read the prompt as if you were a stranger. If you can tell who it is about, you are not done. And deleting the conversation afterward in a private app does not make it okay."
  7. Animation: A prompt with names and numbers in it appears.
     Speak: "Now you clean a prompt yourself."
  8. Teaser (8 sec.). Animation: A question appears between the three boxes and does not fit in any of them: "Am I allowed to do this?" A document titled "AI policy" fades in behind it.
     Speak: "Next time you start here: with a question the colors cannot answer."

## PRØV
- Type: ret prompten
- Opgave, egen opgave (med pladsholdere): Think of an email or a case you have handled with {modtagere}. Write a prompt that can help you with the task without revealing who the person or customer is. Use roles and fields like [customer] instead of names.
- Opgave, egen opgave (fallback): Think of an email or a case from your work. Write a prompt that can help you with the task without revealing who the person or customer is. Use roles and fields like [customer] instead of names.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim Lund has copied the whole complaint from Bølgegrøn Kaffe into the prompt. Fix the prompt below so no one can recognize the customer or the contact person. Keep what the AI needs to write a reply template for customers affected by delays.
- Opgave, rollevariant salg: Fix this prompt: "Make a top 5 of our leads. Here are all 30 customers from the CRM with contact person, email, phone, revenue and satisfaction: [list]." Write which fields should stay and which should go.
- Opgave, rollevariant marketing: Fix this prompt: "Write a customer story for LinkedIn. Lise Holm from Klitrose Keramik, lise@klitrose.example, phone 55 51 23 45, told us she was on sick leave in the spring and that we saved her Christmas sales."
- Opgave, rollevariant økonomi: Fix this prompt: "Explain the deductions on this payslip: Peter Skov, Havnegade 12, CPR 010190-XXXX, 4 sick days in September, deduction of DKK 1,840 under 'other'."
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Prompt to fix: "Write a reply template based on this complaint: Hanne, purchasing manager at Bølgegrøn Kaffe ApS (hanne@boelgegroen-kaffe.example), has complained about orders 40118, 40127 and 40133, which are delayed because Vestvind Transport is a day behind. The next delivery is Friday 7–10 am." The name, phone number and address in the role variants are made up for the exercise.
- Kriterier:
  1. id: intet_personligt | beskrivelse: The prompt contains no names of people, contact details, CPR numbers or health information. | skal: ja
  2. id: roller_felter | beskrivelse: Names and numbers have been replaced with roles or fields, or removed.
  3. id: stadig_brugbar | beskrivelse: The prompt still contains what the task requires: what happened and what the AI should do.
- Hint 1: Read the prompt as a stranger who does not know the case. Can you still tell who the customer is?
- Hint 2: What does the AI need to know about the delay itself? Keep the delay, the reason and the new delivery. Replace the name, the email address, the company and the order numbers.
- Hint 3 (eksempel på god løsning): "Write a reply template for business customers whose deliveries arrived late. The situation: Three deliveries to [customer] are delayed because our shipping partner is a day behind. The next delivery is [day and time window]. The recipient is a purchasing manager. Calm and friendly tone, no more than 120 words. Do not promise compensation."
- Facit (kun lette typer): Out: Hanne's name, the email address, the company name, the order numbers and the shipping partner's name. In: roles and fields. In the sales variant, the contact person, email and phone must go, and the list only belongs in the approved tool. In the marketing variant, the name, contact details and the sick leave must go, and the customer must have agreed to the story. In the finance variant, the name, address, CPR number and sick days must go; only the line with the deduction is needed.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: The original prompt with the email address deleted and everything else kept.

## Miwas afrunding
Now you can explain a delay without revealing who the customer is. Next time you face an "am I allowed?" that the colors do not answer, and then you find the answer in your AI policy.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Nothing about buttons. The rules on personal data rarely change, but a lawyer should read the lesson after every major change.
- Kilde til fakta: `core-data-01` in the repo, which was legally reviewed in its old form. The new text and the video script have not been reviewed: TJEK.
- Ændret 15. december 2026: The rhythm is "kort" (video and a light exercise) because the curriculum map says Video → Light exercise. The exercise is the same.

---

# Lektion 4.2: Find the answer in your AI policy

- id: forstaa-ai-4-2
- Modul: 4 · Data and rules
- Niveau: 1
- Måltype: Writing
- Hjælp: Støttet
- Kæde: Data
- Læringsmål (én sætning): You can find the answer to an "am I allowed?" question in an AI policy, and you know who to ask when the policy does not answer it.
- Rytme: standard
- Plankrav: None. The lesson does not depend on any tool.
- Status: Builds on `core-policy-01`, which was approved in its old form. TJEK: the six points against `content/sandbox-world/files/ai-politik-nordlys-v1.md` if the file changes.
- Anslået tid: 9 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: You have removed the name and phone number, {fornavn}. But what are you allowed to use the rest of the email for? Do you remember green, yellow and red from Decide what you can paste in? The colors answer a lot, but not everything. "Am I actually allowed to do this?" comes up several times a week when you use AI as {rolle}. The answer is usually in your AI policy, if you have one.
- Fallback: You have removed the name and phone number. But what are you allowed to use the rest of the email for? Do you remember green, yellow and red from Decide what you can paste in? The colors answer a lot, but not everything. "Am I actually allowed to do this?" comes up several times a week when you use AI. The answer is usually in your AI policy, if you have one.
- Stillbillede: The three colored boxes from step 4 of the video in 4.1.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): An AI policy is your company's rules for how you use AI. It is usually a page or two.

  It answers "am I allowed?" before you do something. It exists for three reasons:

  - **Responsibility.** You are responsible for what you send, even when AI wrote it.
  - **Data.** Customer data and the company's confidential figures must not end up in the wrong places.
  - **Quality.** AI makes mistakes, and someone has to catch them.

  Most policies answer the same questions. In the exercise, you work at Nordlys Logistik. Nordlys Logistik's policy has six points:

  1. No customer data or personal data in tools that are not approved.
  2. Use only the approved AI tool for work.
  3. Always read the AI's answer and check the facts before you use it.
  4. Label text for customers and the public when it is mostly written by AI.
  5. Never share confidential information with tools that are not approved.
  6. Ask your manager if you are in doubt.

  Start with the point that best fits your situation, and find the exact wording. No policy covers everything. If you face something it does not mention, follow the thinking behind it: do not mislead, protect data, and remember that you are responsible. And ask.

  If something goes wrong, say so right away. The sooner it is discovered, the smaller the damage.

  If your company has no AI policy, that is a good question to ask your manager today.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hints vises: Støttet. Hint 1 først efter 2 forsøg, derefter hint 2 og løsningen.
- Opgave, egen opgave (med pladsholdere): Think of something you were unsure about in the last lesson, or something you have been unsure about when you use AI for {opgave_1}. Paste Nordlys' six points from the text before the exercise into your AI, or use your own AI policy if you have one. Ask it as an "am I allowed?" question, and ask for the point the answer is based on. Check the point yourself. Finally, write who you would ask at your own workplace.
- Opgave, egen opgave (fallback): Think of something you were unsure about in the last lesson, or something you have been unsure about when you use AI in your work. Paste Nordlys' six points from the text before the exercise into your AI, or use your own AI policy if you have one. Ask it as an "am I allowed?" question, and ask for the point the answer is based on. Check the point yourself. Finally, write who you would ask at your own workplace.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim Lund wants to let AI write the reply to Bølgegrøn Kaffe and send it without mentioning that AI wrote it. Paste Nordlys' six points from the text before the exercise into your AI, ask whether Kim is allowed to do that, and ask for the point the answer is based on. Check the point yourself.
- Opgave, rollevariant salg: You want to paste the draft price list for 2027 into a free AI chat to compare it with competitors' prices. Paste Nordlys' six points from the text before the exercise into your AI, ask whether you are allowed, and ask for the point. Check the point yourself.
- Opgave, rollevariant marketing: You want to use an AI image of happy warehouse packers who do not exist in a LinkedIn post. Paste Nordlys' six points from the text before the exercise into your AI, ask whether you are allowed, and what you do when the policy does not answer. Check the point yourself.
- Opgave, rollevariant økonomi: You want to use AI to analyze the salary budget for next year. Paste Nordlys' six points from the text before the exercise into your AI, ask whether you are allowed, and under what conditions. Check the point yourself.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Nordlys' AI policy, version 1. The six points are in the SE text, and the learner pastes them into their own AI. If the company has added a link to its own AI policy on the platform, it is shown after the exercise.
- Kriterier:
  1. id: spoergsmaal | beskrivelse: Asks a concrete "am I allowed?" question about a specific situation.
  2. id: punkt | beskrivelse: Asks for, or finds on their own, the point in the policy the answer is based on.
  3. id: eget_tjek | beskrivelse: Checks the point in the policy and writes whether the answer held up.
  4. id: hvem_spoerger | beskrivelse: Names who they would ask at their own workplace. (Gælder kun varianten med egen opgave.)
- Hint 1: Describe the situation as specifically as you can: What do you want to do, what information will you use, and in which tool?
- Hint 2: Ask for a yes, a no or "not in the policy", together with a word-for-word quote from the point the answer is based on.
- Hint 3 (eksempel på god løsning): "Am I allowed to send a customer a reply that AI wrote without mentioning that AI wrote it? Answer based on the AI policy below, and quote the point you base your answer on. Write 'not in the policy' if it does not answer the question." Then: "The answer refers to point 4 about labeling and point 3 about reading it through. I have read both, and it is correct. At my workplace I would ask my team lead."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "What does the policy say?"

## Miwas afrunding
You found the point and checked it yourself. At Nordlys, you can now look up what applies to a customer email. But why might a colleague in HR need to learn something different about AI than you? Next time we look at the rules that apply to all companies in the EU.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Nordlys' AI policy, if the file changes. The six points are copied from version 1.
- Kilde til fakta: `core-policy-01` and `content/sandbox-world/files/ai-politik-nordlys-v1.md`, read December 8, 2026.

---

# Lektion 4.3: Know your responsibility under the AI Act

- id: forstaa-ai-4-3
- Modul: 4 · Data and rules
- Niveau: 1
- Måltype: Judgment
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): You can briefly explain what Article 4 is about and recognize decisions a human must always make.
- Rytme: kort
- Plankrav: None. The lesson does not depend on any tool.
- Status: Builds on `core-aiact-01`, which was legally reviewed and approved in its old form. TJEK with a lawyer: the SE text and the video script in the new form.
- Anslået tid: 7 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: One colleague uses AI to write newsletters, and another reads job applications. What about you, {fornavn}? The EU has shared rules for AI. You do not need to know them by heart. You need to know what they mean for you as {rolle}.
- Fallback: One colleague uses AI to write newsletters, and another reads job applications. What should each of them be able to spot if AI gets something wrong? The EU has shared rules for AI. You do not need to know them by heart. You need to know what they mean for you in your work.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): The AI Act is the EU's shared rules for artificial intelligence. Article 4 is about AI literacy.

  It is there to make sure that people who use AI at work know enough to use it safely. In short: Companies that use AI must put measures in place that help their employees get the knowledge they need. That means knowing what AI can do, where it makes mistakes and how to use it safely.

  The rule does not require a specific level or a specific test. A good measure is:

  - **Role-based.** Adapted to what each person uses AI for in their job.
  - **Documented.** So the company can show what it has done.

  The course you are taking is an example of such a measure.

  Some decisions must always be made by a human. This applies especially when the decision matters a lot to a person or a customer:

  - **Who gets hired or rejected.**
  - **Pay and working conditions for employees.**
  - **Prices, discounts and compensation for customers.**
  - **Answers about liability, insurance and agreements.**

  AI can prepare the decision: summarize, sort and suggest. It must not make it.

  And when a text for customers or the public is mostly written by AI, the text should say so. For example: "Written with help from AI and reviewed by Kim Lund."
- Video, titel: AI prepares, you decide
- Video, længde: 1:40
- Video, manuskript:
  1. Animation: A map of Europe with a circle of stars that comes together into a book titled "The AI Act". The book opens to "Article 4".
     Speak: "The AI Act is the EU's shared rules for artificial intelligence. Article 4 is about AI literacy."
  2. Animation: A company shown as a small house. Small figures walk in through the door and come out with a book under their arm.
     Speak: "Companies that use AI must put measures in place that help their employees get the knowledge they need. Knowing what AI can do, where it makes mistakes and how to use it safely."
  3. Animation: A name badge with a role and a folder with a check mark.
     Speak: "The rule does not require a specific level or a specific test. A good measure is adapted to your role, and it is documented. The course you are taking is such a measure."
  4. Animation: An AI figure sorts papers into piles and writes small yellow notes with suggestions. Next to it is a stamp that says "Decided", which the AI figure cannot reach.
     Speak: "Some decisions must always be made by a human. AI can prepare: summarize, sort and suggest. It must not decide."
  5. Animation: Four cards light up one at a time: "Hiring and rejection", "Pay and conditions", "Prices and compensation", "Liability, insurance and agreements". A hand picks up the stamp.
     Speak: "This applies especially to decisions that matter a lot to a person or a customer. Who gets hired. Pay. Prices and compensation. And answers about liability and agreements."
  6. Animation: An email to a customer gets a small line at the bottom: "Written with help from AI and reviewed by Kim Lund."
     Speak: "And when a text for customers is mostly written by AI, the text should say so."
  7. Animation: Three ways of using AI appear as three cards.
     Speak: "Now find the way of using AI where a human decides."

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Here are three ways of using AI. Pick the one that is okay, and explain your choice in one sentence. Then write one decision from your own work as {rolle} that AI should never make.
- Opgave, egen opgave (fallback): Here are three ways of using AI. Pick the one that is okay, and explain your choice in one sentence. Then write one decision from your own work that AI should never make.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Three colleagues at Nordlys Logistik each suggest a way to use AI. Pick the one that is okay, and explain your choice in one sentence.
- Opgave, rollevariant salg: A: AI summarizes the customer's order history before the meeting, and you decide what to offer. B: AI automatically sends a 10% discount to customers who complain. C: AI tells the customer that Nordlys' insurance covers the damage, without anyone checking the contract. Pick A, B or C, and explain your choice in one sentence.
- Opgave, rollevariant marketing: A: AI suggests five angles for a campaign, and you choose. B: AI writes and publishes customer testimonials that no customer has given. C: AI decides which customers should no longer receive offers, based on their age. Pick A, B or C, and explain your choice in one sentence.
- Opgave, rollevariant økonomi: A: AI finds the three largest variances in the budget and shows the calculation, and you assess them. B: AI approves credit notes under DKK 5,000 without a human. C: AI decides which employees get a raise. Pick A, B or C, and explain your choice in one sentence.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): A: AI summarizes 40 job applications based on the job requirements, and HR reads the applications themselves and decides. B: AI ranks the applications and automatically sends rejections to the bottom 30. C: AI tells a customer that the insurance covers the damage, and the answer is sent without a check.
- Kriterier:
  1. id: valg | beskrivelse: Picks the way of using AI where AI prepares and a human decides.
  2. id: begrundelse | beskrivelse: Explains that a human makes the decision or checks the answer against the source.
  3. id: egen_beslutning | beskrivelse: Names a decision from their own work that matters to a person or a customer. (Gælder kun varianten med egen opgave.)
- Hint 1: Who has the final say in each of the three options?
- Hint 2: Find the option where AI helps, and a human checks the basis and decides.
- Hint 3 (eksempel på god løsning): "A. AI summarizes, but HR reads the applications and decides who gets rejected. In B, AI makes decisions about people, and in C an answer about insurance is sent without a check. In my work, AI must never decide whether a customer gets compensation."
- Facit (kun lette typer): A in all four versions. B and C let AI make a decision about people, money or liability without a human.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "B, because it saves the most time."

## Miwas afrunding
AI prepares, and you decide. You have just considered who makes the decision. An image can also make a promise: If you show a photo of a new terminal, the reader expects it to actually look like that. Next time it is about images and other people's rights.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The AI Act's rules take effect in stages. A lawyer should read the lesson and the video at each stage.
- Kilde til fakta: `core-aiact-01` in the repo, legally reviewed October 20, 2026, in its old form. The language rule from the repo is followed in the text and the video: no "certification requirement", "required level" or fines.

---

# Lektion 4.4: Use AI images without breaking copyright

- id: forstaa-ai-4-4
- Modul: 4 · Data and rules
- Niveau: 1
- Måltype: Judgment
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): You can write an image prompt for internal use and recognize three things an AI image must not contain.
- Rytme: kort
- Plankrav: In some tools, images require a paid subscription: TJEK per tool.
- Status: Builds on `core-image-01`, which is planned in the repo but not written. TJEK with a lawyer: copyright, trademarks, marketing and labeling in both the text and the video.
- Anslået tid: 7 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: The news story about Nordlys' new terminal needs an image, {fornavn}. Do you want to show what it actually looks like there, or explain what a terminal is? An image takes ten seconds to make with AI. It takes just as little time to make one you are not allowed to use.
- Fallback: The news story about Nordlys' new terminal needs an image. Do you want to show what it actually looks like there, or explain what a terminal is? An image takes ten seconds to make with AI. It takes just as little time to make one you are not allowed to use.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): An AI image is an image that AI creates from a prompt you write. An image prompt works like a regular prompt.

  AI images are good for illustrations, icons and mood images. They are bad for anything that needs to show something that actually happened. If you need to explain what happens at a terminal, a drawing of a forklift with a pallet may be enough.

  Describe three things:

  - **The subject.** What should people see? "A forklift in a bright warehouse, seen from the front."
  - **The style.** Photo, drawing or icon? Colors? "Simple drawing in blue and gray."
  - **The format.** Wide for a presentation, square for a post.

  There are three things the image must not contain:

  - **Recognizable people.** Not colleagues, customers or celebrities. And do not alter a photo of a real person without that person's consent.
  - **Other companies' logos and trademarks.** Not a competitor's either, and not as a joke.
  - **A specific artist's style.** "In the style of" a named, living artist means borrowing something that is not yours.

  Check two things before you use the image:

  - **Could anyone think it is real?** An image of "our team" with people who do not exist is misleading. Label it as AI-generated, or do not use it.
  - **Where will it be used?** Internally, you have more freedom. For customers and the public, your AI policy and the marketing rules apply. Ask if you are in doubt.
- Video, titel: A good AI image you are allowed to use
- Video, længde: 1:30
- Video, manuskript:
  1. Animation: An empty picture frame. Words from a prompt fly in and turn into a simple drawing of a warehouse with a forklift in blue and gray.
     Speak: "An AI image is made from a prompt. It works like a regular prompt. Describe the subject, the style and the format."
  2. Animation: The frame switches between wide and square format.
     Speak: "The subject is what people should see. The style is photo, drawing or icon. And the format is wide for a presentation or square for a post."
  3. Animation: Three things try to get into the frame and are stopped by a red cross: the silhouette of a recognizable person, a made-up logo on a truck and a paintbrush with a name tag.
     Speak: "There are three things the image must not contain. Recognizable people. Other companies' logos and trademarks. And the style of a named, living artist."
  4. Animation: An image of a smiling "team" of people who do not exist. A small badge that says "AI-generated" is placed in the corner.
     Speak: "If anyone could think the image is real, it is misleading. Label it as AI-generated, or do not use it."
  5. Animation: The image first slides into an internal presentation and then toward an ad, where a small sign that says "AI policy" appears.
     Speak: "Internally, you have more freedom. For customers and the public, your AI policy and the marketing rules apply. Ask if you are in doubt."
  6. Animation: An image prompt with several mistakes appears on the screen.
     Speak: "AI images are good for illustrations and mood, not for showing something that actually happened. Now find the mistakes in an image prompt."

## PRØV
- Type: hvad mangler
- Opgave, egen opgave (med pladsholdere): Read the image prompt below. What has to go, and what is missing? Then write an image prompt for something you need in your work as {rolle}.
- Opgave, egen opgave (fallback): Read the image prompt below. What has to go, and what is missing? Then write an image prompt for something you need in your work.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Nordlys is announcing the new terminal in an internal newsletter email and needs an image. Read the image prompt below. What has to go, and what is missing?
- Opgave, rollevariant salg: Imagine that the image goes on the front page of a quote for a new customer. Read the image prompt below. What has to go, and what is missing?
- Opgave, rollevariant marketing: Imagine that the image goes in a LinkedIn post. Read the image prompt below. What has to go, what is missing, and does the image need to be labeled?
- Opgave, rollevariant økonomi: Imagine that the image goes on the front page of the annual report for the board. Read the image prompt below. What has to go, and what is missing?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Image prompt shown: "Make an image of our CEO Mette in front of the new terminal with Vestvind Transport's logo on a truck, in the style of [named living illustrator]." The exercise is answered in text, so you do not need to make the image.
- Kriterier:
  1. id: skal_ud | beskrivelse: Points out at least two of the three things that have to go: the recognizable person, the logo, the named artist's style.
  2. id: mangler | beskrivelse: Points out that the format is missing or that the style is not described in their own words.
  3. id: egen_prompt | beskrivelse: Writes their own image prompt with subject, style and format, without people, logos or named artists. (Gælder kun varianten med egen opgave.)
- Hint 1: Go through the three things an image must not contain: recognizable people, other companies' logos and a named artist's style.
- Hint 2: All three are in the prompt. Also look at where the image will be used: Does the prompt give the format, and is the style described in your own words?
- Hint 3 (eksempel på god løsning): "Out: Mette, because she is a real person. Vestvind's logo, because it is their trademark. The named illustrator. Missing: format, and the style should be described in my own words. My own: A simple drawing of a warehouse with pallets and a forklift, no people, in blue and gray, wide format for a presentation."
- Facit (kun lette typer): Out: the CEO as a recognizable person, the shipping partner's logo and the named artist's style. Missing: format, and the style described in your own words. For LinkedIn, the image must also be labeled if it could be mistaken for a real photo.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "It is missing which colors it should have."

## Miwas afrunding
Now you know the rules. A drawing can explain how a package gets from the warehouse into the truck. But in your inbox, a customer is waiting with a more specific question: When is the next delivery? In the next module, Everyday tasks, you use all of it on the two tasks everyone has: emails and meetings.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Which tools can make images on which subscription, and the rules on labeling AI content.
- Kilde til fakta: The description of `core-image-01` in `content/curriculum.md` and `core-policy-01` (the image of the packers). The rules on copyright, trademarks and marketing have not been looked up: TJEK with a lawyer.
