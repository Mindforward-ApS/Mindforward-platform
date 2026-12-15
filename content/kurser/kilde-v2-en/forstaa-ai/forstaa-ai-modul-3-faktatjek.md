# Understand AI · Modul 3: Fact-checking

*Find the mistakes before others do.*

New edition December 15, 2026, based on `lektionsskabelon.md`, the format rules and the curriculum map. Builds on the proofread lessons in `kilde/forstaa-ai/`. Level 1.

The module is one chain, "Fact-checking": The learner finds the mistakes in an answer in 3.1 and checks a finished draft before it is sent in 3.2.

| Lesson | Goal type | Help | Format | Rhythm | Time |
| --- | --- | --- | --- | --- | --- |
| 3.1 Find the mistakes in an AI answer | Writing | Vist | Video → Text field → Quiz | standard | 10 min. |
| 3.2 Check the work before you send it | Judgment | Støttet | Text → Simple exercise → Quiz | kort | 7 min. |

---

# Lektion 3.1: Find the mistakes in an AI answer

- id: forstaa-ai-3-1
- Modul: 3 · Fact-checking
- Niveau: 1
- Måltype: Writing
- Hjælp: Vist
- Kæde: Fact-checking
- Læringsmål (én sætning): You can ask for an answer with sources, calculations and marked uncertainty, and you can check at least one piece of information yourself.
- Rytme: standard
- Plankrav: None. The lesson does not depend on a specific tool.
- Status: Builds on `core-fact-01`, which is approved in the old format. TJEK: the numbers in the exercise (zone 4 at DKK 89, sections 7.6 and 8 of the contract, Kragsø Vin) against `content/sandbox-world/` before the lesson is published.
- Anslået tid: 10 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: AI makes things up, {fornavn}, and it does so with great confidence. As a {rolle}, you are the one left with the mistake afterward. Here are three habits that catch most of them.
- Fallback: AI makes things up, and it does so with great confidence. You are the one left with the mistake afterward. Here are three habits that catch most of them.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): A fact-check means you check the numbers, sources and promises AI has written yourself. AI's mistakes sit in the middle of a text that is otherwise correct, and they are written just as confidently as the rest.

  The fact-check is for anything that goes on to other people. When a language model lacks knowledge, it fills the gap with something that sounds right. This is called a hallucination.

  It happens especially in three places:

  - **Numbers.** Totals, percentages and prices. "14 parcels at DKK 89 each is DKK 1,146." It is DKK 1,246.
  - **Sources.** Legal sections, laws and reports that do not exist. "According to section 14 of the Transport Act ..."
  - **Promises.** Discounts, deadlines and agreements nobody has made. "We are offering a 10% discount as compensation."

  Check three things every time an answer goes on to others:

  - **Where does it say that?** Find the source for facts, prices and legal sections. If you cannot find it, do not use it.
  - **Does the number add up?** Do the math yourself, or ask AI to show the calculation step by step.
  - **What does it not know?** Ask AI to write what it is unsure about and what it is missing to answer.

  You can build the habits into the prompt: "Use only the attached price list. Write where each number comes from. Show the calculation. Mark anything you are unsure about, and write 'missing' if the information is not there."

  Then AI guesses less often, and you can see where to look.
- Video, titel: Three places AI makes things up
- Video, længde: 1:45
- Video, manuskript:
  1. Animation: An AI answer about a shipping price is on the screen. It looks neat and finished.
     Speak: "Here is an answer from AI. It looks correct. Almost everything in it is correct, too. But a mistake can hide in three places."
  2. Animation: A yellow highlighter marks "14 parcels at DKK 89 each is DKK 1,146." A calculator appears and shows 1,246.
     Speak: "The first place is numbers. AI calculates the way it writes. Here, 14 times 89 has become 1,146. The correct answer is 1,246."
  3. Animation: The highlighter marks "According to section 14 of the Transport Act". A law book opens, and the page is blank.
     Speak: "The second place is sources. AI can refer to a legal section or a report that does not exist."
  4. Animation: The highlighter marks "We are offering a 10% discount as compensation." A manager with a question mark appears.
     Speak: "The third place is promises. A discount or a deadline that nobody has decided on."
  5. Animation: Three signs stand up: "Where does it say that?", "Does the number add up?", "What does it not know?"
     Speak: "That is why you check three things. Where does it say that? Does the number add up? And what does it not know?"
  6. Animation: The signs turn into lines in a prompt. A new answer rolls out with source references, a calculation and the word "missing" in one place.
     Speak: "You can build the habits into the prompt. Ask for the source, the calculation and a 'missing' where it does not know. Then it guesses less often, and you can see where to look."
  7. Animation: A cursor points to one number in the answer.
     Speak: "Now it is your turn. Ask for an answer with sources, and check one piece of information yourself."
  8. Teaser (8 sec.). Animation: A finished email is ready, with the cursor over Send. The cursor stops.
     Speak: "Next time, you start right here: before you click Send."

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Ask a question from your work as a {rolle} where the answer contains numbers or facts. Ask for sources, calculations and marked uncertainty. Check one piece of information yourself, and tell me whether it held up. Do not include names or confidential numbers.
- Opgave, egen opgave (fallback): Ask a question from your work where the answer contains numbers or facts. Ask for sources, calculations and marked uncertainty. Check one piece of information yourself, and tell me whether it held up. Do not include names or confidential numbers.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Bølgegrøn Kaffe is shipping 14 parcels to Zealand. Nordlys' 2026 price list says: "Shipping zone 4 (Zealand and islands): DKK 89.00 per parcel, max. 20 kg per parcel." Paste the line into the prompt, and ask AI to calculate the shipping price based on it, with source, calculation and marked uncertainty. Check the total yourself, and write whether it held up.
- Opgave, rollevariant salg: Before the meeting with Fjordlys Møbler, you need to know Nordlys' rules. The standard contract says: "Section 7(2): The return fee is DKK 18.00 per return. Section 7(3): Returns caused by an error on Nordlys' part are free for the customer. Section 7(6): Objections to a return fee must be made in writing no later than 30 days after the invoice date. Section 8: Nordlys' liability for lost or damaged goods is no more than DKK 50,000 per incident." Paste the text into the prompt, and ask AI to summarize the rules with the section number for each rule. Check one rule against the text, and write whether it held up.
- Opgave, rollevariant marketing: You need to write a post about how satisfied Nordlys' customers are. From the customer satisfaction survey for the third quarter, you have: "Egebark Hundefoder: NPS 50, 13 responses. Nordkap Outdoor: NPS 45, 14 responses. Vindrose Elektronik: NPS 30, 18 responses. Bølgegrøn Kaffe: NPS -20, 12 responses." Paste the numbers into the prompt, and ask AI to find three numbers for the post and write where each number comes from. Check one number, and write whether it held up.
- Opgave, rollevariant økonomi: Kragsø Vin thinks the September invoice is too high: They were invoiced for 14 pallets for 4 weeks, but for the last two weeks there were only 10. The price list says: "Storage space: DKK 32.00 per pallet per week." Ask AI to calculate the difference based on it, show the calculation and mark what has not been confirmed. Check the math yourself.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): No files. The numbers the case and the role variants need are in the task text (from Nordlys' 2026 price list, the standard contract and the customer satisfaction survey for the third quarter). Own task: It helps, but is not required, for the learner to attach their own file.
- Kriterier:
  1. id: kilde | beskrivelse: Asks for the answer to show where the information comes from.
  2. id: usikkerhed | beskrivelse: Asks AI to mark what it is unsure about or missing.
  3. id: eget_tjek | beskrivelse: Checks at least one piece of information themselves and writes the result.
- Hint 1: What in the answer would cost the most if it were wrong? That is the information you check.
- Hint 2: Write the three habits into the prompt: where does it say that, show the calculation, mark what is uncertain.
- Hint 3 (eksempel på god løsning): "Calculate the shipping price for 14 parcels to Zealand. Use only this line from the price list: Shipping zone 4 (Zealand and islands): DKK 89.00 per parcel, max. 20 kg per parcel. Write which zone and price you use and where it says so. Show the calculation. Mark anything you are unsure about, and write 'missing' if something is not in the list." Then: "I checked the math: 14 × DKK 89 = DKK 1,246. That is correct. The price list shows the zone as zone 4."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "What does shipping cost for 14 parcels?" followed by "Thanks."

## Miwas afrunding
You asked for the source and checked the math yourself, and that makes all the difference. Next time, you have a finished draft that is about to leave the company, and you check it before you send it.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Nothing about buttons. The models make up less than before, but the habits still apply.
- Kilde til fakta: `core-fact-01` in the repo. Zone 4 costs DKK 89 per parcel; section 7.6 (30 days) and section 8 (DKK 50,000) of the standard contract; the Kragsø Vin case. The numbers must be checked against `content/sandbox-world/` before the lesson is published: TJEK.

---

# Lektion 3.2: Check the work before you send it

- id: forstaa-ai-3-2
- Modul: 3 · Fact-checking
- Niveau: 1
- Måltype: Judgment
- Hjælp: Støttet
- Kæde: Fact-checking
- Læringsmål (én sætning): You can review an AI draft with a fixed checklist and get AI to review its own draft against specific requirements.
- Rytme: kort
- Plankrav: None. The lesson does not depend on a specific tool.
- Status: Builds on `core-quality-01`, which is planned in the repo but not written. TJEK with a lawyer: the section on when you should say that AI was involved.
- Anslået tid: 7 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Do you remember the three habits from Find the mistakes in an AI answer, {fornavn}? Where does it say that, does the number add up, and what does it not know. Today you use them on a finished draft. What you send to {modtagere} has your name on it, even when AI wrote it.
- Fallback: Do you remember the three habits from Find the mistakes in an AI answer? Where does it say that, does the number add up, and what does it not know. Today you use them on a finished draft. What you send has your name on it, even when AI wrote it.
- Stillbillede: The three signs "Where does it say that?", "Does the number add up?" and "What does it not know?" from step 5 of the video in 3.1.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A checklist is the same four things you look for every time something leaves the company. It takes a minute.

  It is for the last check before you send, because you are responsible for what you send, even when AI wrote it.

  Check four things:

  - **Facts.** Names, titles, dates, numbers and prices. Hold them up against the source.
  - **Promises.** Does the text promise something nobody has decided on? A discount, a deadline, compensation.
  - **Confidential information.** Does it say anything the recipient must not see?
  - **Tone.** Does it sound like your company, and does it suit the recipient?

  AI can help with the check if you give it the requirements. "Review the draft against these four requirements: 1) all prices are in the price list, 2) no compensation is promised, 3) no more than 120 words, 4) calm tone. For each requirement, write whether it is met, and quote the spot where a requirement is not met."

  "Is this good?" does not work. Without requirements, AI almost always says yes.

  AI's review is a help, not an approval. You check facts and promises against the source yourself.

  Say that AI was involved when the recipient has a reason to know, or when your AI policy requires it. If a customer asks directly, answer honestly.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: hvad mangler
- Hints vises: Støttet. Hint 1 først efter 2 forsøg, derefter hint 2 og løsningen.
- Opgave, egen opgave (med pladsholdere): Look at the prompt below. Write what is missing for the review to be useful. Then write the requirements you would check a text to {modtagere} against yourself, for example the answer you checked last time.
- Opgave, egen opgave (fallback): Look at the prompt below. Write what is missing for the review to be useful. Then write the requirements you would check one of your own texts against, for example the answer you checked last time.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim Lund wants AI to review his reply to Bølgegrøn Kaffe before it is sent. Look at the prompt below, and write what is missing.
- Opgave, rollevariant salg: Same prompt, but the draft is a quote for storage space for a new customer. Write what is missing.
- Opgave, rollevariant marketing: Same prompt, but the draft is a newsletter to all customers. Write what is missing.
- Opgave, rollevariant økonomi: Same prompt, but the draft is the comments for the monthly report. Write what is missing.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Prompt shown: "Here is my draft. Can you proofread it and tell me if it is good?"
- Kriterier:
  1. id: krav_mangler | beskrivelse: Points out that the prompt does not say what the draft should be checked against.
  2. id: fakta_loefter | beskrivelse: Mentions that facts or promises must be checked, not just the language.
  3. id: egne_krav | beskrivelse: Writes at least two specific requirements for a text of their own. (Gælder kun varianten med egen opgave.)
- Hint 1: What does the prompt ask AI to look for? And what can go most wrong in a text to a customer?
- Hint 2: Proofreading catches spelling mistakes. It does not catch a wrong date or a promise nobody has made.
- Hint 3 (eksempel på god løsning): "The prompt only asks for proofreading and a yes or no. It is missing requirements to check against: that dates and prices match the source, that no compensation is promised, and how long the text may be. When I write to our customers, I would check: 1) all prices are in the price list, 2) no delivery promises we cannot keep, 3) no more than ten lines."
- Facit (kun lette typer): Requirements to check against are missing. The prompt only asks for a language review, so facts, promises, confidential information and length are not checked. The source to check against is not attached either.
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "It is missing a 'thank you' at the end."

## Miwas afrunding
Now you check against requirements, not against a gut feeling. The next module is about what you are allowed to give AI in the first place.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): When AI content must be labeled, if the rules change. See also "Know your responsibilities under the EU AI Act".
- Kilde til fakta: The description of `core-quality-01` in `content/curriculum.md` and point 3 of Nordlys' AI policy (always read through AI's answers). The section on saying that AI was involved has not been legally checked: TJEK.
