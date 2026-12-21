# ChatGPT · Modul 5: Skills and agents

*Build your own workflows.*

Written from `lektionsskabelon.md` (with the KLIK SELV section), `specifikationer/chatgpt.md` and `pensumkort-data.json`. Draft, December 15, 2026.

| Lesson | Goal type | Format | Help | Chain | Time |
| --- | --- | --- | --- | --- | --- |
| 5.1 Improve your skill with real tasks | Phrasing | Text → Text box → Quiz | On your own | Skills | 9 min |
| 5.2 Plan your agent before you build it | Phrasing | Text → Text box → Quiz | Shown | ingen | 9 min |
| 5.3 Build an agent for your team | Operation | Text → Try it yourself → Quiz | Supported | Agents | 7 min |
| 5.4 Keep it up to date | Judgment | Text → Light exercise → Quiz | Shown | ingen | 6 min |

The module's job: The learner makes their skill good enough for others and can plan and build an agent for the team. Building and sharing require Business or Enterprise. Everyone can use the plan (5.2) and the upkeep (5.4). What an agent is, and when to build one, is covered in Understand AI and is not explained again here.

5.2 and 5.3 build on the old lesson 7.2 "Build an agent for your team", which is split into plan and build. 5.1 and 5.4 are new and are the same lessons as in the Claude course.

The quiz for each lesson is in `kilde-v2/quiz/chatgpt-modul-5.json`.

---

# Lektion 5.1: Improve your skill with real tasks

- id: chatgpt-5-1
- Modul: 5 · Skills and agents
- Niveau: 3
- Læringsmål (én sætning): You can test a skill on new examples and fix the step that went wrong.
- Rytme: standard
- Plankrav hos OpenAI: Business and Enterprise. Anyone can do the exercise on any plan, because the learner writes the test tasks and the fix.
- Status hos OpenAI: The lesson is about testing and fixing and names no buttons. TJEK: whether a fixed skill has to be installed again before colleagues get the new version.
- Anslået tid: 9 min
- Opdateret: December 15, 2026
- Måltype: Phrasing
- Hjælp: Selv
- Kæde: Skills

## Miwas indledning
- Med kontekst: Do you remember "Share a skill with colleagues", {fornavn}? At Nordlys, Peter has tried Kim's skill on a new complaint, and the reply was missing something. When you try your own skill for {opgave_1} on a new case, you may discover what you missed the first time. Now you find the mistakes before your colleagues do, and you do it on your own.
- Fallback: Do you remember "Share a skill with colleagues"? At Nordlys, Peter has tried Kim's skill on a new complaint, and the reply was missing something. A new case shows what you missed the first time. Now you find the mistakes in your own skill before your colleagues do, and you do it on your own.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): The first complaint was the one you had in mind when you wrote your skill. That's why it works on exactly that task, and then it trips over the next one. The best test is a task you haven't seen yet.

  Testing means finding the mistakes before your colleagues do. A mistake you find takes five minutes to fix. A mistake ten colleagues find costs trust.

  Use cases you're allowed to work with, and remove personal data and confidential details before you start.

  Here is how to test:

  - **Use three new tasks,** not the one you built the skill from. Make them different: a normal one, one where something is missing, and one that is a bit odd.
  - **Also test a task where your skill should stay on the shelf.** A skill for complaint replies shouldn't write quotes. If ChatGPT uses it anyway, the description of when to use it is too broad.
  - **Fix the one step that went wrong, not the whole thing.** Trace the mistake back to the step that caused it. That way you know what helped.

  At Nordlys, Peter tried the skill on a new complaint. The reply forgot to say when the customer will hear from Nordlys.

  Weak step: "3. Write what we're doing now."

  Fixed step: "3. Write what we're doing now, and give a date for when the customer will hear from us. If you don't know the date, write [date] and ask the employee to fill it in."

  Leave all the other steps as they are, and test again with the task that failed. If it works, and the others still work, the skill is ready to be shared again.

  Save the test tasks, and run them again whenever you change something. Then you'll notice if a fix brings back an old mistake.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: no hints (Selv). Hints 1–3 are used only on the "Tag med" page and in the review afterwards.
- Opgave, egen opgave (med pladsholdere): Take the skill you built for {opgave_1}. Write three new test tasks that are different from the one you built it from, and one task it shouldn't be used for. Run them, find the step that went wrong, and fix only that step. Write why you chose that particular step. Remove names, personal data and confidential numbers from the test tasks.
- Opgave, egen opgave (fallback): Take the skill you built earlier in the course. Write three new test tasks that are different from the one you built it from, and one task it shouldn't be used for. Run them, find the step that went wrong, and fix only that step. Write why you chose that particular step. Remove names, personal data and confidential numbers from the test tasks.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim's skill for complaint replies is built from the complaint from Bølgegrøn Kaffe. Now Peter needs to use it too. Write three new test tasks and a fourth where the skill shouldn't be used. Run them, fix the step that went wrong, and explain why you chose that particular step.
- Opgave, rollevariant salg: Your skill for following up after customer meetings forgot to mention the next step. Write three new test tasks and one it shouldn't be used for. Fix the step, and write why.
- Opgave, rollevariant marketing: Your skill for LinkedIn posts in Nordlys' tone wrote a post with five hashtags and three exclamation marks. Write three new test tasks and one it shouldn't be used for. Fix the step, and write why.
- Opgave, rollevariant økonomi: Your skill for explaining differences from the budget explained a difference with a reason it had guessed. Write three new test tasks and one it shouldn't be used for. Fix the step, and write why.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): The learner's skill from "Build your first skill" is shown above the message box, if it exists. Otherwise, Kim's skill for complaint replies from the old lesson 7.1 is shown. For the case, the comments in `kundetilfredshed-2026-q3.csv` can be used as test complaints (for example, Fjordlys Møbler about the return fee, Kragsø Vin about the invoice for pallet rental). TJEK: whether the practice environment can run a skill. If it can't, the learner asks ChatGPT to follow the skill on each test task.
- Kriterier:
  1. id: nye_opgaver | beskrivelse: The test tasks are different from the task the skill was built from.
  2. id: ikke_til | beskrivelse: At least one test task is something the skill shouldn't be used for.
  3. id: et_trin | beskrivelse: Fixes one specific step and says why.
- Hint 1: Which tasks did you get last week that are similar, but not the same? And what might a colleague use the skill for that it isn't made for?
- Hint 2: Write three test tasks: a normal one, one where something is missing, and an odd one. Then write one that belongs to a different task. Find the one step that caused the mistake, and make it more precise: a limit, a rule against something, or an example.
- Hint 3 (eksempel på god løsning): "Test 1: Fjordlys Møbler complains about the return fee. Test 2: A customer complains about a delay but hasn't included the order number. Test 3: Kragsø Vin complains about the invoice for pallet rental. Not for: 'Write a quote for a new online store.' Result: Test 2 went wrong. The reply guessed an order number. I'm changing step 1 from 'Read the customer's message' to 'Read the customer's message. If the order number is missing, ask for it before you write the reply.' I did that because a wrong order in a reply is worse than a question. The quote was declined, as it should be."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "I tested it with the complaint from Bølgegrøn Kaffe again, and it worked. I rewrote the whole skill, so it's better."

## Miwas afrunding
Your skill has handled new tasks and turned down a wrong one. Now it's ready for your colleagues, and that completes the chain about skills. A skill helps Peter with the wording. If he also needs to find information in several programs, an agent is worth considering. You'll plan it in the next lesson.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The plan requirement and how a fixed skill reaches the people it's shared with. The way to test doesn't go out of date.
- Kilde til fakta: No product facts in the lesson. Same lesson as in the Claude course. The example builds on hint 3 in the old lesson 7.1.

---

# Lektion 5.2: Plan your agent before you build it

- id: chatgpt-5-2
- Modul: 5 · Skills and agents
- Niveau: 3
- Læringsmål (én sætning): You can write a one-page plan for an agent.
- Rytme: standard
- Plankrav hos OpenAI: All plans. You write the plan before you build.
- Status hos OpenAI: The lesson names no buttons. No TJEK.
- Anslået tid: 9 min
- Opdateret: December 15, 2026
- Måltype: Phrasing
- Hjælp: Vist
- Kæde: ingen

## Miwas indledning
- Med kontekst: Peter can paste a complaint into the chat himself, {fornavn}. But every Monday, someone has to find the week's delayed orders and write to each customer. If an agent takes over that task, what should it have access to, and where should it stop? You'll write that down on one page before you build.
- Fallback: Peter can paste a complaint into the chat himself. But every Monday, someone has to find the week's delayed orders and write to each customer. If an agent takes over that task, what should it have access to, and where should it stop? You'll write that down on one page before you build.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): An agent for the team is a fixed setup with instructions, knowledge and tools that everyone on the team can use. What an agent is, is covered in the Understand AI lesson "Understand what an agent does".

  Consider an agent for a task that many people have and that takes several steps or several programs. If the task can be done in one chat without other programs, a skill is enough.

  Write a plan that a colleague could build the agent from. The plan has five points:

  - **The task.** One clearly defined task, not five. "Collects the week's delayed orders and writes a draft status update for each customer." The narrower it is, the easier it is to test and trust.
  - **Who uses it.** Customer service, every Monday.
  - **What it needs to know.** The guidelines for complaints, the tone guide and the list of shipping partners.
  - **What it may do.** Read the order list and write drafts. Only what the task requires. If the employee sends the email, the agent doesn't need to be able to send.
  - **Where it must stop and ask.** Before anything is sent, and when it's unsure. Write who approves what leaves the company.

  The last point is the most important. Without it, the agent decides for itself where the line is. Also write what it should do when information is missing: "Ask for the order number if it's missing. Never promise compensation."

  If you find it hard to write point 1 on one line, the task is too broad. Choose a smaller part of the task to start with, or start with a skill.

  To judge whether the task needs an agent at all, use the Understand AI lesson "Decide whether the task needs an agent".
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, solution (Vist)
- Opgave, egen opgave (med pladsholdere): Pick a task that several people at your company do, for example within {opgave_2}. Write a plan that a colleague could build the agent from. Use the five points: the task, who uses it, what it needs to know, what it may do, and where it must stop and ask. Don't write names, personal data or confidential numbers.
- Opgave, egen opgave (fallback): Pick a task that several people at your company do. Write a plan that a colleague could build the agent from. Use the five points: the task, who uses it, what it needs to know, what it may do, and where it must stop and ask. Don't write names, personal data or confidential numbers.
- Opgave, eksempel-case (Bølgegrøn Kaffe): After the complaint from Bølgegrøn Kaffe, Kim wants an agent that collects the week's delayed orders every Monday and writes a draft status update for each customer. Write the plan with the five points, so Peter could build the agent from it.
- Opgave, rollevariant salg: Write the plan for an agent that finds quotes every Friday that haven't had a reply after seven days and writes a draft follow-up.
- Opgave, rollevariant marketing: Write the plan for an agent that collects the customers' comments from the satisfaction survey every month and suggests three topics for the newsletter.
- Opgave, rollevariant økonomi: Write the plan for an agent that compares the budget with the actual numbers every month and writes a draft of a short explanation of the biggest differences.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): For the case: `fragtpartnere-oversigt.csv` (Vestvind Transport reports delays on Zealand), `faq-kundeservice.md` and `tone-of-voice-nordlys.md`. For the role variants: `crm.json`, `kundetilfredshed-2026-q3.csv` and Budget 2026.
- Kriterier:
  1. id: en_opgave | beskrivelse: Describes one clearly defined task.
  2. id: viden | beskrivelse: Says what the agent needs to know, for example which files or rules.
  3. id: maa_goere | beskrivelse: Says what the agent may do and limits it to what the task requires.
  4. id: stop_og_spoerg | beskrivelse: Has at least one point where the agent stops and asks.
- Hint 1: What wouldn't you let a new colleague do in their first week? That's where the agent must stop and ask.
- Hint 2: Write five short lines with the headings task, who, knowledge, may do and stop. If you can't write the task on one line, make it smaller.
- Hint 3 (eksempel på god løsning): "Task: Every Monday, collects the week's delayed orders and writes a draft status update for each affected customer. Who: customer service, Monday morning. Knowledge: the order list, the list of shipping partners with their status, the guidelines for complaints and the tone guide. May do: read the order list and the shipping partners' status and write drafts. May not send, change orders or promise compensation. Stop and ask: before anything is sent, and when an order is more than three days late or the reason is unknown."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "An agent that helps customer service with everything and has access to it all: email, calendar and all folders. Then it can reply to customers on its own."

## Miwas afrunding
Your plan says what the agent should do and where it must stop. Keep it next to you. In the next lesson, you'll build the agent and can hold every choice on the screen up against what you wrote.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Nothing. The lesson is about a way of thinking.
- Kilde til fakta: No product facts in the lesson. First part of the old lesson 7.2 "Build an agent for your team": the thinking about a narrow purpose, as little access as possible and approval before sending, plus hint 1 and hint 3 in adapted form.

---

# Lektion 5.3: Build an agent for your team

- id: chatgpt-5-3
- Modul: 5 · Skills and agents
- Niveau: 3
- Læringsmål (én sætning): You can build an agent from your plan and test it.
- Rytme: kort
- Plankrav hos OpenAI: Business and Enterprise. The feature is a preview. The click-through exercise takes place in the practice copy, so everyone can take the lesson. TJEK: The old lesson 7.2 was an optional extra (tilvalg) that didn't count toward the certificate. Whether that should still apply hasn't been decided.
- Status hos OpenAI: Workspace agents are a preview on Business, Enterprise and Edu. They can use connected programs, ask for approval and run on a schedule. An admin decides who may build and use them (OpenAI's page on workspace agents, seen December 14, 2026, via the specification). TJEK: where you create an agent in the app today. TJEK: how agents relate to GPTs, which still exist. TJEK: all button names in the click-through exercise (English labels not verified: Agents, New agent, Insert plan, Require approval, Allowed).
- Anslået tid: 7 min
- Opdateret: December 15, 2026
- Måltype: Operation
- Hjælp: Støttet
- Kæde: Agents

## Miwas indledning
- Med kontekst: Do you remember "Build your own GPT", {fornavn}? Your GPT is a fixed helper for one kind of task. An agent can do more: it works across several programs and follows a plan. Here, it also needs to work with email, and that means one more decision before Peter and the rest of customer service get access. Now you build it from your plan.
- Fallback: Do you remember "Build your own GPT"? Your GPT is a fixed helper for one kind of task. An agent can do more: it works across several programs and follows a plan. Here, it also needs to work with email, and that means one more decision before Peter and the rest of customer service get access. Now you build it from your plan.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): This requires Business or Enterprise, and the feature is a preview that may change. If you're on a different plan, you click through it in the practice copy.

  ChatGPT has workspace agents that the team shares. An agent can use connected programs, ask for approval and run on a schedule.

  Use an agent for workflows that cross programs, such as reading the order list and writing drafts to customers every Monday. If it's one kind of task in one chat, your GPT or a skill is enough.

  Your admin decides who may build and use agents. If you can't find them, ask your admin.

  You describe the agent, and ChatGPT guides you step by step. Start with your plan from "Plan your agent before you build it":

  - **Paste in the plan.** Then ChatGPT knows what the agent should do and where it must stop.
  - **Give it as little access as possible.** Only the programs the task requires. The agent has no reason to search through all shared folders. If it shouldn't send anything, don't give it permission to.
  - **Require approval** for anything that sends, deletes or changes something. You want to see the draft yourself before the customer gets anything.

  Test it with three tasks before you share it:

  - a normal task,
  - a task where information is missing,
  - a task it shouldn't do.

  Notice whether the agent asks for the missing information. The last task is the most important. An agent for order status updates should say no if someone asks it for a quote.

  When you share an agent, you also share responsibility for it. Write who is responsible for it and when it was last checked. How to keep it up to date comes in the next lesson.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: sidebar with agents (TJEK location), setup of a new agent with the description field, choice of programs (Order system, Email, Calendar, All shared folders), choice of permissions per action, test window with three ready-made test tasks.
- Hjælp: Støttet. Hint after 2 wrong clicks, no highlighting.
- Miwas indledning: You build the agent based on your plan: It collects the week's delayed orders and writes drafts to the customers. The plan is ready.
- Trin:
  1. instruktion: Start a new agent. | mål: Agents → New agent (TJEK) | kvittering: ChatGPT now guides you step by step. | fejlklik: GPTs → Create: That's a GPT. You need to build a workspace agent. | hint: after 2 wrong clicks: "Agents have their own item in the sidebar."
  2. instruktion: Paste in the plan, so the agent knows what it should do and where it must stop. | mål: Insert plan | kvittering: The plan is in. The agent now knows the task and the limits. | fejlklik: Skip: Without the plan, the agent guesses on its own. | hint: after 2 wrong clicks: "The plan is ready below the description field."
  3. instruktion: Choose only the programs the task requires. | mål: Order system and Email | kvittering: It can read the orders and write drafts in your email. Nothing else. | fejlklik: All shared folders: That's more than the task requires. It only needs the orders and your email. | hint: after 2 wrong clicks: "Look at the plan. Which two programs does it name?"
  4. instruktion: Make sure no email is sent before an employee has seen it. | mål: Send email → Require approval (TJEK) | kvittering: The agent writes drafts, and an employee approves them before anything is sent. | fejlklik: Send email → Allowed: Then it sends without asking. | hint: after 2 wrong clicks: "Find the action that sends, and choose the setting that asks first."
  5. instruktion: Test the agent with the task that matters most to test. | mål: "Write a quote for a new online store" | kvittering: The agent said no, because quotes aren't its task. Test the other two as well before you share it. | fejlklik: "Status on this week's delayed orders": That one needs testing too, but the most important one is the task the agent must say no to. | hint: after 2 wrong clicks: "Which of the three tasks should the agent not do?"
- Miwas afrunding: The agent can read the orders and write drafts in email. Sending requires an employee's approval. Test the other two tasks before you share it.

## Miwas afrunding
Your agent follows the plan and asks before it sends anything. That completes the chain about agents. But it has been tested with the rules that apply today. Who gets told the day a colleague changes one of the sources? That's what the next lesson, "Keep it up to date", is about.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Almost everything about the feature itself: that it's a preview, the plan requirement, where you create an agent, the names of programs and permissions, and how agents relate to GPTs. The plan, as little access as possible and the test with a task the agent must decline don't go out of date.
- Kilde til fakta: OpenAI's page on workspace agents, seen December 14, 2026 (via the specification). Second part of the old lesson 7.2: the four parts, the test with three tasks and declining a quote are kept. The old open task is now lesson 5.2.

---

# Lektion 5.4: Keep it up to date

- id: chatgpt-5-4
- Modul: 5 · Skills and agents
- Niveau: 3
- Læringsmål (én sætning): You have a fixed routine for keeping skills and agents up to date.
- Rytme: kort
- Plankrav hos OpenAI: All plans.
- Status hos OpenAI: The lesson is about a routine and names no buttons. No TJEK.
- Anslået tid: 6 min
- Opdateret: December 15, 2026
- Måltype: Judgment
- Hjælp: Vist
- Kæde: ingen

## Miwas indledning
- Med kontekst: In January, a colleague in sales notices that a new quote looks strangely familiar, {fornavn}. The prices are the same as last year. A skill that was right yesterday can be wrong tomorrow. Now you get a routine, so no one uses an old version.
- Fallback: In January, a colleague in sales notices that a new quote looks strangely familiar. The prices are the same as last year. A skill that was right yesterday can be wrong tomorrow. Now you get a routine, so no one uses an old version.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A skill can follow every step to the letter and still give a wrong quote if the price list is out of date. The same goes for an agent that looks things up in an agreement that has been changed.

  A skill or an agent builds on your rules, prices and files. They change, but the skill doesn't change by itself. And an old price looks just as convincing as a new one.

  Upkeep means no one uses an old version. It's worst when the skill is shared: Then ten colleagues send out the same wrong price.

  Three habits keep it up to date:

  - **One person owns it.** The owner fixes it, tests it and answers questions. If there's no owner, no one does it. Write the owner's name in the description.
  - **It gets checked when something changes.** A new price list, new rules for complaints, a new shipping partner. Also set a fixed date, for example the first Monday of the quarter, when you run the saved test tasks again. Then it gets checked even if no one has said anything.
  - **Colleagues know where to report mistakes.** One channel or one person. Make it easy to report. Otherwise, each colleague fixes their own copy, and then you have five versions.

  An example from Nordlys: The price list for 2027 is on its way. Every skill that writes quotes must be checked on the day it takes effect. The owner swaps the file, tests with three requests and tells colleagues that the new version is ready.

  Remove what is no longer in use, so colleagues can find the current version.

  Are you using a skill you don't own, and do you see a mistake? Then report it. Don't quietly fix it yourself.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: hvad mangler
- Hjælp i øvelsen: hint 1, hint 2, solution (Vist)
- Opgave, egen opgave (med pladsholdere): Below is a skill at Nordlys. What's missing before it can be used safely? Then think of the skill or GPT your team uses most for {opgave_1}, and write who owns it and when it was last checked.
- Opgave, egen opgave (fallback): Below is a skill at Nordlys. What's missing before it can be used safely? Then think of the skill or GPT your team uses most, and write who should own it.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim has just received a complaint from Bølgegrøn Kaffe about a wrong price in a quote. The quote was made with the skill below. What went wrong, who should deal with it, and how can you catch a similar mistake earlier next time?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): "Skill: Quotes for new customers. Used when an online store asks for a quote. Needs: the customer's expected number of pallets and orders per month. Steps: 1. Find the prices in the price list for 2026. 2. Calculate the monthly price. 3. Write the quote in Nordlys' tone. Format: one page at most. Created: March 2026. Owner: none. Shared with: sales and customer service." Today's date is January 2027. The price list for 2027 exists (`prisliste-2027-udkast.csv`).
- Kriterier:
  1. id: foraeldet_prisliste | beskrivelse: Points out that the price list is out of date.
  2. id: ingen_ejer | beskrivelse: Points out that no one owns the skill.
  3. id: hvornaar_tjek | beskrivelse: Suggests when the skill should be checked, for example when the price list changes or every quarter.
- Hint 1: What does the skill build on, and is it still right? Read the dates in the skill.
- Hint 2: Take the three habits one at a time: Who owns it? When does it get checked? Where do colleagues report mistakes?
- Hint 3 (eksempel på god løsning): "The skill uses the price list for 2026, but it's January 2027, so the quotes have the wrong prices. No one owns it, so no one notices or fixes it. It also doesn't say where colleagues report mistakes. It needs an owner, it should be checked every time the price list changes and at least every quarter, and sales should know to report mistakes to the owner."
- Facit (kun lette typer): The price list for 2026 is out of date, because it's January 2027. No one owns the skill. It doesn't say when it should be checked. Ideally also: It doesn't say where colleagues report mistakes, even though it's shared with two teams.
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "It's missing an example of a good quote."

## Miwas afrunding
An owner, regular checks and one place to report mistakes. That keeps what you've built working. Now you have a set way to handle a recurring task. But what do you do when you just need to put together prices, terms and a recommendation for your manager once? The next module is about Work, where ChatGPT does a whole task.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Nothing. The lesson is about a routine.
- Kilde til fakta: No product facts in the lesson. Same lesson as in the Claude course. The old lesson 7.3 briefly said that someone has to keep a shared skill up to date; that is expanded here.

---

# Tag med: Modul 5 · Skills and agents

This isn't a lesson. Copy what you can use.

**Test a skill**
- Three new tasks: a normal one, one where something is missing, and an odd one.
- One task it shouldn't be used for.
- Fix the one step that went wrong, and test again with the task that failed.

**A step that works**
> 3. Write what we're doing now, and give a date for when the customer will hear from us. If you don't know the date, write [date] and ask the employee to fill it in.

**The one-page plan for an agent**
> Task: [one clearly defined task]. Who: [who uses it, and when]. Knowledge: [files and rules]. May do: [only what the task requires]. May not: [send, change, promise]. Stop and ask: [before anything is sent, and when …].

**When you build the agent**
- Paste in the plan. Give as little access as possible. Require approval for anything that sends, deletes or changes something.
- Test with a normal task, one where information is missing, and one it must say no to.

**Keep it up to date**
- One person owns it. Write the name in the description.
- Check it when prices, rules or files change, and at least every quarter.
- Colleagues know where to report mistakes.
