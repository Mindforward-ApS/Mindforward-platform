# Understand AI · Modul 6: Agents and workflows

*Know when AI should work on its own and when it should not.*

New edition December 15, 2026, following `lektionsskabelon.md`, the format rules and the curriculum map. Builds on the proofread lessons in `kilde/forstaa-ai/` and the new lesson 6.2 from December 14, 2026. The module counts toward level 3.

6.1, 6.3 and 6.4 form the chain "Agents": In 6.1 the learner learns what an agent does, in 6.3 the learner assesses a task for an agent, and in 6.4 the learner maps out their own workflow. 6.2 on skills stands alone between them.

| Lesson | Goal type | Help | Format | Rhythm | Time |
| --- | --- | --- | --- | --- | --- |
| 6.1 Understand what an agent does | Judgment | Vist | Video → Light exercise → Quiz | kort | 9 min. |
| 6.2 Understand what a skill is | Judgment | Vist | Text → Light exercise → Quiz | kort | 7 min. |
| 6.3 Decide whether the task needs an agent | Judgment | Støttet | Text → Light exercise → Quiz | kort | 9 min. |
| 6.4 Map out your own AI workflow | Writing | Selv | Text → Text field → Quiz | standard | 10 min. |

Note: The module should be taken right before the agent module in the learner's tool course. All four lessons are new and do not have an approved core module behind them. The curriculum map says Text for 6.1, but it also says the video ends with a teaser, and the chain requires a video in the first lesson. That is why 6.1 has a video. TJEK with Marco: video or text in 6.1.

---

# Lektion 6.1: Understand what an agent does

- id: forstaa-ai-6-1
- Modul: 6 · Agents and workflows
- Niveau: 3
- Måltype: Judgment
- Hjælp: Vist
- Kæde: Agents
- Læringsmål (én sætning): You can explain the difference between a chat, your own assistant, a scheduled task and an agent, and choose the right one for a task.
- Rytme: kort
- Plankrav: None. The lesson does not depend on any tool.
- Status: New lesson (`core-agent-01`). TJEK: what the four steps are called in the three tool courses. TJEK with Marco: video, even though the curriculum map says Text.
- Anslået tid: 9 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: It is Monday morning, {fornavn}. On your desk is a list of delayed orders. What is AI allowed to do while you are on your way to work? Everyone is talking about agents, but most people mean four different things by the word. Here you sort them out, so you can choose the right one for your work as {rolle}.
- Fallback: It is Monday morning. On your desk is a list of delayed orders. What would you say if every customer on the list had already gotten an email from you? Everyone is talking about agents, but most people mean four different things by the word. Here you sort them out, so you can choose the right one.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): An agent is AI that gets a goal and then makes its own plan, uses tools and works through several steps until the task is done. It takes action instead of only writing.

  An agent is for tasks with several steps where you do not want to stay with it the whole way. But it is the top step on a ladder, and most tasks can be solved further down.

  - **Chat.** You ask, the AI answers, and you do the rest yourself. Good for drafts, ideas and questions.
  - **Your own assistant.** A chat with fixed instructions and files that you added once. Good for the task you do the same way every week.
  - **Scheduled task.** A prompt that runs on its own at a set time. Good for the weekly overview, for example delayed orders every Monday morning.
  - **Agent.** You give it a goal. The AI makes its own plan, uses tools like email, files and the web, and works through several steps until the task is done.

  An agent is different in three ways:

  - **It plans on its own.** You say what, not how.
  - **It takes action.** It can send, save, move and order things, not just write.
  - **It keeps going.** It continues without waiting for you after each step.

  That is also why it can do harm. A chat that gets something wrong gives you a bad draft. An agent that gets something wrong has already sent the email.

  The responsibility does not move to the agent. You started it, and you are left with the result.

  Choose the lowest step that solves the task.
- Video, titel: Four steps on the ladder
- Video, længde: 1:50
- Video, manuskript:
  1. Animation: A ladder with four steps. At the bottom it says "Chat". One speech bubble with a question and one with an answer.
     Speak: "Until now, you have written a prompt and gotten an answer. That is a chat. You ask, the AI answers, and you do the rest yourself. But there are three more steps."
  2. Animation: The second step lights up: "Your own assistant". A folder with instructions and files is attached next to the chat.
     Speak: "The next step is your own assistant. A chat with fixed instructions and files that you added once. Good for the task you do the same way every week."
  3. Animation: The third step lights up: "Scheduled task". A clock strikes 7 am on Monday, and an overview lands in an inbox.
     Speak: "Then comes the scheduled task. A prompt that runs on its own at a set time. For example, an overview every Monday morning."
  4. Animation: The top step lights up: "Agent". A goal is set as a flag. A figure draws its own route with several stops: email, folder, globe.
     Speak: "At the top is the agent. You give it a goal. It makes its own plan, uses tools like email, files and the web, and works through several steps until the task is done."
  5. Animation: Two scenes side by side. On the left, a chat with a bad draft that gets crumpled up. On the right, an agent where an email is already flying out the door.
     Speak: "That is also why it can do harm. A chat that gets something wrong gives you a bad draft. An agent that gets something wrong has already sent the email."
  6. Animation: A string runs from the agent back to the person who started it.
     Speak: "And the responsibility does not move to the agent. You are the one who started it."
  7. Animation: An arrow points to the lowest step that fits the task.
     Speak: "So the rule is short: Choose the lowest step that solves the task. Now you try."
  8. Teaser (8 sec.). Animation: A task on a card stands at the foot of the ladder and looks up at the top step. A question mark hangs above it.
     Speak: "Later in the module, you start here: with a task someone would like to give to an agent."

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Here is one task and three ways to solve it: Kim Lund wants an overview of delayed orders every Monday at 7 am, and only Kim should get it. Pick the best of the three solutions, and explain your choice in one sentence. Then write which step on the ladder fits {opgave_1}.
- Opgave, egen opgave (fallback): Here is one task and three ways to solve it: Kim Lund wants an overview of delayed orders every Monday at 7 am, and only Kim should get it. Pick the best of the three solutions, and explain your choice in one sentence. Then write one task from your own work and which step on the ladder fits it.
- Opgave, eksempel-case (Bølgegrøn Kaffe): As Kim Lund at Nordlys, you want an overview of delayed orders for customers like Bølgegrøn Kaffe every Monday at 7 am. You want to decide for yourself who to contact. Pick the best of the three solutions, and explain your choice in one sentence.
- Opgave, rollevariant salg: Every Friday you want a list of customers you have not talked to in 30 days. A: an agent that writes to them on its own. B: a scheduled task that sends the list to you. C: you ask in the chat when you remember. Pick A, B or C, and explain your choice in one sentence.
- Opgave, rollevariant marketing: On the first of every month you want the numbers for last month's posts collected. A: an agent that also publishes next month's posts. B: a scheduled task that sends the overview to you. C: you ask in the chat when you remember. Pick A, B or C, and explain your choice in one sentence.
- Opgave, rollevariant økonomi: Every Monday you want a list of overdue invoices. A: an agent that sends payment reminders on its own. B: a scheduled task that sends the list to you. C: you ask in the chat when you remember. Pick A, B or C, and explain your choice in one sentence.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): A: An agent that finds delayed orders every Monday and writes to the customers on its own. B: A scheduled task that sends the overview to Kim every Monday at 7 am. C: Kim opens a chat every Monday and writes the prompt again.
- Kriterier:
  1. id: valg | beskrivelse: Picks the scheduled task that sends the result to the learner.
  2. id: begrundelse | beskrivelse: Explains that the task repeats at a set time and that nothing is sent to others without a human seeing it first.
  3. id: egen_opgave | beskrivelse: Places a task of their own on one of the four steps. (Gælder kun varianten med egen opgave.)
- Hint 1: Which step on the ladder is enough to solve this exact task? Pick the lowest one.
- Hint 2: The task comes back every week, but the overview only goes to Kim. Nobody has asked the AI to write to the customers.
- Hint 3 (eksempel på god løsning): "B. The task is the same every Monday, so it can be scheduled, and the overview only goes to Kim. A writes to customers without anyone seeing it. C works, but it gets forgotten. In my work, the weekly status meeting is a scheduled task, and customer replies stay in the chat."
- Facit (kun lette typer): B in all four versions. A sends or publishes something to others without approval. C is a chat where a scheduled task is enough.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "A, because agents are the newest."

## Miwas afrunding
The lowest step that solves the task. The list is for you. Some of the customers will probably need an email, and Peter from customer service has offered to help. How do you make sure you both follow the same approach when you each work on your own cases? Next time you get to know an approach that helps with that: a skill. After that, you see when a task actually needs an agent.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): What the four steps are called in each tool. The lesson and the video deliberately use no product names.
- Kilde til fakta: The description of `feat-agent-01` in `content/curriculum.md` (chat, assistant, automation and agent) and the agent modules in the three tool courses.

---

# Lektion 6.2: Understand what a skill is

- id: forstaa-ai-6-2
- Modul: 6 · Agents and workflows
- Niveau: 3
- Måltype: Judgment
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): You can explain what a skill is and choose between fixed instructions, a skill and an agent for a task.
- Rytme: kort
- Plankrav: None. The lesson does not depend on any tool.
- Status: New lesson from December 14, 2026. TJEK: the name "færdighed" in Danish Copilot (reported by Nicholas, not seen in an account), the English name in Copilot (not verified), and whether the AI finds a skill on its own in all three tools.
- Anslået tid: 7 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: If a colleague were to take over {opgave_1} tomorrow, {fornavn}, what would you show them first? At Nordlys, Peter from customer service has seen Kim's finished email. Now he wants to know how Kim got there. You can save that way, so the AI does it the same way every time and your colleagues can use it too.
- Fallback: Peter from customer service is taking over some of Kim's replies to complaints. He has seen the finished email. Now he wants to know how Kim got there. You can save that way, so the AI does it the same way every time and your colleagues can use it too.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): In module 2, you saved a prompt as a template. Peter also needs to know what to look into before he writes. That is what a skill is for.

  A skill is a saved workflow. It tells the AI how a certain kind of task should be done at your company, step by step and with the same result every time.

  A skill is for the tasks you do again and again, and that should look the same no matter who does them. ChatGPT, Claude and Copilot all call it a skill.

  A skill contains four things:

  - **When to use it.** "When I need to reply to a complaint from a business customer."
  - **What it needs.** "The customer's message and the order number."
  - **Which steps to take.** "Apologize. Briefly explain the cause. Say what we will do now."
  - **What the result should look like.** "No more than 150 words, polite tone, no jargon."

  It looks like three things you already know, but it is not the same:

  - **Fixed instructions** apply to everything you do. A skill applies to one kind of task.
  - **A template** is a prompt you find and fill in yourself. The AI finds a skill on its own when the task fits.
  - **An agent** takes action on its own over several steps. A skill is the recipe. An agent can use a skill, just like you can.

  Make a skill when you have done the task the same way at least three times and the result should look the same every time.

  Never put customer names or anything else confidential into a skill. It may be shared.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): At Nordlys, everyone in customer service wants to follow the same approach when they reply to complaints. Here are three ways to handle it. Pick the best one, and write one sentence about why. Then write whether {opgave_1} is a good fit for a skill, and why.
- Opgave, egen opgave (fallback): At Nordlys, everyone in customer service wants to follow the same approach when they reply to complaints. Here are three ways to handle it. Pick the best one, and write one sentence about why. Then write one task from your own work that is a good fit for a skill.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Everyone in customer service at Nordlys needs to reply to complaints like the one from Bølgegrøn Kaffe using the same approach. Pick the best of the three solutions, and write one sentence about why.
- Opgave, rollevariant salg: All salespeople need to write meeting follow-ups after a customer meeting in the same layout. A: Each salesperson adds it to their fixed instructions. B: A skill everyone shares. C: An agent that sends the follow-up to the customer on its own. Pick A, B or C, and explain your choice in one sentence.
- Opgave, rollevariant marketing: All LinkedIn posts must follow the tone guide and have the same structure. A: Each employee adds it to their fixed instructions. B: A skill everyone shares. C: An agent that publishes the posts on its own. Pick A, B or C, and explain your choice in one sentence.
- Opgave, rollevariant økonomi: The comments on the monthly report must have the same layout every month. A: You add it to your fixed instructions. B: A skill the department shares. C: An agent that sends the report to the CEO on its own. Pick A, B or C, and explain your choice in one sentence.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): A: Each employee adds the rules for complaint replies to their fixed instructions. B: The team makes one skill for complaint replies and shares it. C: An agent reads the complaints and replies to the customers on its own.
- Kriterier:
  1. id: valg | beskrivelse: Picks the shared skill.
  2. id: begrundelse | beskrivelse: Explains that the task repeats and must be done the same way by several people, or that fixed instructions apply to everything and an agent acts without a human.
  3. id: egen_opgave | beskrivelse: Names a task from their own work that repeats and should give the same result every time. (Gælder kun varianten med egen opgave.)
- Hint 1: Which of the solutions applies to exactly this one kind of task and can be shared among colleagues?
- Hint 2: Fixed instructions affect everything the employee does. The agent goes a step further and replies to customers on its own, without anyone seeing the reply. Is that what the team needs?
- Hint 3 (eksempel på god løsning): "B. Complaint replies are one kind of task that everyone must handle the same way, and a skill can be shared. A mixes the complaint rules into everything else, and each employee ends up with their own version. C sends replies nobody has seen. In my work, the weekly delivery status is a good fit: same steps and same layout every time."
- Facit (kun lette typer): B in all four versions. A applies to everything the employee does and creates as many versions as there are employees. C acts toward others without approval.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "C, because that saves us the most time."

## Miwas afrunding
A skill is the recipe, and you still decide when it is used. Now Peter can get help with the reply to the complaint. A colleague suggests that an agent also sends it. Next time you see what you need to know before you say yes to that.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The names. Skill in ChatGPT and Claude, "færdighed" in Danish Copilot (reported by Nicholas December 14, 2026, not seen in an account). Whether the AI finds a skill on its own or the user has to choose it may differ from tool to tool: TJEK.
- Kilde til fakta: The ChatGPT course lesson "Save a workflow as a skill" (the four things and the rule about three times), checked with OpenAI in November 2026. The Copilot specification also uses "færdighed".

---

# Lektion 6.3: Decide whether the task needs an agent

- id: forstaa-ai-6-3
- Modul: 6 · Agents and workflows
- Niveau: 3
- Måltype: Judgment
- Hjælp: Støttet
- Kæde: Agents
- Læringsmål (én sætning): You can assess whether a task is a good fit for an agent and set limits and approval points before it starts.
- Rytme: kort
- Plankrav: None. The lesson does not depend on any tool.
- Status: New lesson (`core-agent-01`), added at Nicholas' request for material on when it makes sense to build an agent. No TJEK.
- Anslået tid: 9 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Do you remember the ladder from Understand what an agent does, {fornavn}? Chat, your own assistant, scheduled task and agent. Imagine that you have set up an agent for {opgave_1}. How far may it get before you want to see what it has done? Here you get three questions that decide whether the task is a good fit, and three things an agent must always have.
- Fallback: Do you remember the ladder from Understand what an agent does? Chat, your own assistant, scheduled task and agent. Imagine that an agent has read the customer's complaint and written a reply. May it also press send? Here you get three questions that decide whether a task is a good fit for an agent, and three things an agent must always have.
- Stillbillede: The ladder with the four steps from step 4 of the video in 6.1.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): An overview that takes five minutes to make is no help if you spend fifteen minutes fixing it. Assessing a task for an agent means deciding whether the agent saves you more time than it costs to keep an eye on it. It also means setting the limits before it starts.

  Ask three questions:

  - **Does the task have several steps?** Find, compare, write, save. If there is only one step, a prompt is enough.
  - **Can you check the result?** You need to be able to see what the agent did and whether it is correct.
  - **What does a mistake cost?** A wrong overview for yourself costs five minutes. A wrong email to 200 customers cannot be called back.

  Do not build an agent when:

  - **The task is rare.** It takes longer to set up than it saves.
  - **It requires judgment every time.** Complaints, negotiations and anything that is about people. An agent can gather the information, but the decision stays with you.
  - **You cannot explain the steps.** If you cannot describe the task to a temp, you cannot describe it to an agent.

  Always give the agent three things:

  - **A goal and an end point.** What should be done, and when does it stop?
  - **Limits.** What may it read, and what may it change? Give as little access as possible: read access before write access, one folder before the whole drive.
  - **A point where it asks.** Anything that is sent to others, costs money or cannot be undone must go past you first.

  Start by letting the agent make drafts only. Try it on a case you have solved yourself, and see whether it stopped in the right place. Give it more freedom once you have seen it work.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: hvad mangler
- Hints vises: Støttet. Hint 1 først efter 2 forsøg, derefter hint 2 og løsningen.
- Opgave, egen opgave (med pladsholdere): Read the task for the agent below. Write what is missing before it can start. Then assess whether {opgave_1} is a good fit for an agent, and answer the three questions. Save your answer: You will use the task again in the next lesson.
- Opgave, egen opgave (fallback): Read the task for the agent below. Write what is missing before it can start. Then choose one task from your own work, and answer the three questions: Does it have several steps, can the result be checked, and what does a mistake cost? Save your answer: You will use the task again in the next lesson.
- Opgave, eksempel-case (Bølgegrøn Kaffe): A colleague at Nordlys wants an agent to reply to all complaints, including the one from Bølgegrøn Kaffe. Read the task below, and write what is missing before the agent can start.
- Opgave, rollevariant salg: The task for the agent is: "Go through the CRM every week, and send a discount offer to all customers who have not ordered in 60 days." Write what is missing.
- Opgave, rollevariant marketing: The task for the agent is: "Write and publish three LinkedIn posts a week based on our news." Write what is missing.
- Opgave, rollevariant økonomi: The task for the agent is: "Go through all overdue invoices, and send payment reminders with a fee to the customers." Write what is missing.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Task shown: "Read all complaints in the inbox, and reply to the customers. You have access to email, the CRM and the price list. Give compensation if it is reasonable."
- Kriterier:
  1. id: godkendelse | beskrivelse: Points out that nothing may be sent to customers and no compensation may be given without a human approving it.
  2. id: graenser | beskrivelse: Points out that the access is too broad or that it does not say what the agent may change.
  3. id: slutning_eller_egnethed | beskrivelse: Points out that the goal and end point are missing, or that complaints require judgment and are not a good fit for an agent that acts on its own.
  4. id: egen_vurdering | beskrivelse: Answers the three questions for a task of their own. (Gælder kun varianten med egen opgave.)
- Hint 1: Which of the agent's actions can you not undo?
- Hint 2: It may send emails and give compensation without asking. Who should decide whether compensation is "reasonable", and when may a reply be sent to the customer?
- Hint 3 (eksempel på god løsning): "It is missing a point where it asks: It must not send replies or give compensation before I have approved it. The access is too broad: It should only read email and the price list, not change anything in the CRM. 'Reasonable' is a decision about money, and a human has to make it. The agent should make drafts and a list, not reply on its own. My own task: weekly delivery status. Several steps: yes. Can be checked: yes, against the order system. Mistakes: cheap, it only goes to me. It is a good fit."
- Facit (kun lette typer): Missing: approval before anything is sent or promised; narrower access (read, not write); a goal and an end point; and the decision about compensation belongs with a human. The role variants follow the same pattern: The agent sends offers, posts or payment reminders to others without approval, and discounts and fees are decisions about money.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "It is missing that it should write politely."

## Miwas afrunding
You have set a limit on how far the agent may go. Next time you take the task you just assessed and map out the whole workflow around it yourself. There may be steps you would rather handle entirely on your own.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Nothing about buttons. How to grant access and set up approvals is covered in the tool courses.
- Kilde til fakta: The description of `feat-agent-01` and `feat-connect-01` in `content/curriculum.md` (several steps, low risk, can be checked; least possible access). The three questions are our own wording.
- Ændret 15. december 2026: The rhythm is "kort" (text and a light exercise) because the curriculum map says Text → Light exercise. The exercise is the same.

---

# Lektion 6.4: Map out your own AI workflow

- id: forstaa-ai-6-4
- Modul: 6 · Agents and workflows
- Niveau: 3
- Måltype: Writing
- Hjælp: Selv
- Kæde: Agents
- Læringsmål (én sætning): You can split a task you repeat into steps, choose the right approach for each step and set a checkpoint.
- Rytme: standard
- Plankrav: None. The lesson does not depend on any tool.
- Status: Builds on `core-workflow-01`, which is planned in the repo but not written. TJEK: that the list of seven approaches matches the names in the three tool courses.
- Anslået tid: 10 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Do you remember the three questions from Decide whether the task needs an agent, {fornavn}? Several steps, can it be checked, and what does a mistake cost. This is the last lesson in the course: You take {opgave_1}, or the task you assessed last time, and split it up, so you can see where AI helps and where you need to be involved yourself. What starts the work? An email, a meeting or a set day in the calendar? You do it on your own today.
- Fallback: Do you remember the three questions from Decide whether the task needs an agent? Several steps, can it be checked, and what does a mistake cost. This is the last lesson in the course: You take the task you assessed last time, or another one you repeat every week, and split it up, so you can see where AI helps and where you need to be involved yourself. Imagine that you need to show a colleague how you get from the first email to a reply you want to send. You do it on your own today.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): You get an email, find an order, look into the delay, choose a reply and send it. Together, those small actions are a workflow. An AI workflow is a task you have split into steps, with the right approach for each step. AI handles some steps, and you handle others yourself.

  Most tasks have several steps, and AI is not equally good at all of them. Split the task up before you choose a tool.

  Do three things:

  - **Write down the steps.** From the moment the task lands with you until it is delivered. Four to seven steps is enough.
  - **Choose an approach for each step.** See the list below.
  - **Set a checkpoint.** Where do you look at the result before it moves on?

  You have met all seven approaches along the way:

  - **No AI.** Decisions, conversations and anything you cannot check.
  - **Prompt.** A draft or an answer you need once.
  - **Template.** A prompt you reuse with new information.
  - **Your own assistant.** Fixed instructions and files for a task you do often.
  - **Skill.** A saved workflow that gives the same result every time and can be shared.
  - **Scheduled task.** Something that needs to happen at a set time.
  - **Agent.** Several steps in a row, with limits and approval.

  An example, the weekly customer status: 1) Get the numbers: scheduled task. 2) Find variances: a prompt that shows the calculation. 3) Decide what needs to be done: no AI. 4) Write the status email: template. 5) Read it through and send it: no AI. The checkpoint comes before step 5.

  Start with one step. When it has worked for three weeks in a row, take the next one.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hints vises: Selv. Ingen hints. Hint 1–3 nedenfor bruges kun til bedømmelse og testsæt.
- Opgave, egen opgave (med pladsholdere): Take the task you assessed in the last lesson, or {opgave_1}. Write down at least four steps. Choose an approach for each step, and leave at least one without AI. Set at least one checkpoint: Where should a person see the result before it moves on? Ask the AI to challenge your plan: Where is the risk greatest? Revise the plan at least once. Do not include names or customer data.
- Opgave, egen opgave (fallback): Take the task you assessed in the last lesson, or another one you repeat every week. Write down at least four steps. Choose an approach for each step, and leave at least one without AI. Set at least one checkpoint: Where should a person see the result before it moves on? Ask the AI to challenge your plan: Where is the risk greatest? Revise the plan at least once. Do not include names or customer data.
- Opgave, eksempel-case (Bølgegrøn Kaffe): You are Kim Lund at Nordlys. Map out the workflow from the moment the complaint from Bølgegrøn Kaffe lands in the inbox until the customer has gotten a reply. Write at least four steps. Choose an approach for each step, and leave at least one without AI. Set at least one checkpoint. Ask the AI to challenge the plan, and revise it at least once.
- Opgave, rollevariant salg: Map out the workflow from the end of a customer meeting until the CRM is updated and the follow-up is sent. Write at least four steps. Choose an approach for each step, and leave at least one without AI. Set at least one checkpoint. Ask the AI to challenge the plan, and revise it at least once.
- Opgave, rollevariant marketing: Map out the workflow for a week of posts, from idea to publication. Write at least four steps. Choose an approach for each step, and leave at least one without AI. Set at least one checkpoint. Ask the AI to challenge the plan, and revise it at least once.
- Opgave, rollevariant økonomi: Map out the workflow for the month-end close, from the moment the numbers are posted until the report is with the CEO. Write at least four steps. Choose an approach for each step, and leave at least one without AI. Set at least one checkpoint. Ask the AI to challenge the plan, and revise it at least once.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): No files. The list of seven approaches is shown next to the text field. The learner's answer from 6.3 is shown above the text field if it exists.
- Kriterier:
  1. id: trin | beskrivelse: Splits the task into at least four steps.
  2. id: greb | beskrivelse: Chooses an approach for each step, and at least one step uses no AI.
  3. id: kontrolpunkt | beskrivelse: Sets at least one point where a human looks at the result before it moves on.
  4. id: rettet | beskrivelse: Revises the plan at least once based on the AI's objections.
- Hint 1: Start by writing what you do today, in the order you do it, without thinking about AI yet.
- Hint 2: Where would a mistake cost the most? That is where the checkpoint belongs, and you should probably handle that step yourself.
- Hint 3 (eksempel på god løsning): "Task: reply to a customer complaint. 1) Read the complaint and find the order: no AI. 2) Check what happened: a prompt with the order data, without the customer's name. 3) Decide whether to give compensation: no AI, my manager decides. 4) Write the reply: the skill for complaint replies. 5) Read it through and send it: no AI. Checkpoint before step 5. Where is the risk greatest?" Then: "You are right that step 2 can produce wrong dates. I will add that I check the date against the order system before I move on to step 3."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "I want to use an agent for all of it."

## Miwas afrunding
This is your workflow, and you mapped it out yourself. Now you know where AI belongs in it: A good guess can give you a nice first sentence for a customer, but you still need to find the delivery time in the order. Continue with the course for the tool you use, and build the first step you have chosen to get help with.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Nothing about buttons. The list of approaches must match the names in the three tool courses.
- Kilde til fakta: The description of `core-workflow-01` in `content/curriculum.md`. The "Skill" approach was added December 14, 2026, together with lesson 6.2. The repo requires the learner's text here to be free of personal and customer data and deleted after 30 days; the platform still needs to make sure of that.
