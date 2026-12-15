# Copilot · Modul 5: Agents

*Use the ready-made ones, and build your own.*

New edition, December 15, 2026, based on `lektionsskabelon.md` (with the KLIK SELV section), `specifikationer/copilot.md`, the format rules and the curriculum map. Nothing in this module has been tried in a real Copilot account. Button names and fields are therefore written in general terms, and anything uncertain is marked TJEK in Status. Level 3. The quiz is in `kilde-v2/quiz/copilot-modul-5.json`.

What an agent is, and when you should build one, is covered in Understand AI, module 6. This module doesn't explain it again but refers to those lessons by title.

| Lesson | Goal type | Help | Format | Rhythm | License | Time |
| --- | --- | --- | --- | --- | --- | --- |
| 5.1 Use Researcher and Analyst | Hands-on + writing | Vist | Video → Click it yourself → Text field → Quiz | dobbelt øvelse | Yes | 10 min. |
| 5.2 Plan your agent before you build | Writing | Vist | Text → Text field → Quiz | standard | No | 8 min. |
| 5.3 Build an agent in Agent Builder | Hands-on | Vist (chain: Agent) | Video → Click it yourself → Quiz | kort | No | 7 min. |
| 5.4 Give the agent knowledge and skills | Hands-on | Støttet (chain: Agent) | Text → Click it yourself → Quiz | kort | No, but pay-as-you-go | 7 min. |
| 5.5 Test the agent, and share it | Writing | Selv (chain: Agent) | Text → Text field → Quiz | standard | No | 8 min. |

The Agent chain: In 5.3, learners build the agent they planned in 5.2. They give it knowledge in 5.4, and they test and share it in 5.5. The agent and the description are saved on the platform and used again.

---

# Lektion 5.1: Use Researcher and Analyst

- id: copilot-5-1
- Modul: 5 · Agents
- Niveau: 3
- Måltype: Hands-on + writing
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): You can choose between Researcher and Analyst and give the chosen agent a task that is worth waiting for.
- Rytme: dobbelt øvelse
- Licens: Yes
- Plankrav hos Microsoft: Copilot with an add-on license.
- Status hos Microsoft: TJEK: whether Researcher and Analyst have the same names in Danish. TJEK: whether there is a limit on how many tasks you can start. TJEK: where the agents are in the app (the specification calls the place Agents). Microsoft's English help pages (checked December 15, 2026) say: Under Agents in the left navigation pane, select Researcher or Analyst.
- Anslået tid: 10 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: {fornavn}, Copilot has two ready-made agents that work longer and more thoroughly than a chat. Here you learn to choose the right one and give it a task from your work as {rolle}. It takes about ten minutes.
- Fallback: Copilot has two ready-made agents that work longer and more thoroughly than a chat. Here you learn to choose the right one and give it a task from your work. It takes about ten minutes.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Researcher and Analyst are two ready-made agents in Copilot. You give them a task, and they work on it for several minutes before they deliver.

  They are for the tasks you would spend an afternoon on yourself: research with sources and analysis of numbers. They require a license.

  How to choose:

  - **Researcher for research with sources.** It finds information on the web and in your own data and delivers a report where you can see where each piece of information comes from.
  - **Analyst for deeper analysis of numbers.** It digs into your numbers and finds patterns, deviations and explanations.

  How to use them:

  - **Give a task that is worth waiting for.** Both work longer than a chat. If a skilled colleague could answer right away, use the chat.
  - **Answer their questions.** Researcher may ask clarifying questions before it starts. The better you answer, the better the report.
  - **Follow along.** Both show what they are doing as they work.
  - **Check the result.** Open the sources, and recalculate one number, as you learned in "Find the errors in an AI answer".
- Video, titel: How Researcher works
- Video, længde: 1:40
- Video, manuskript:
  1. Skærm: The Copilot app. Kim opens Agents and selects Researcher.
     Speak: "Kim needs to know what three freight companies promise about delivery to Zealand during the holiday season. That is a task for Researcher."
  2. Skærm: Kim sends the task. Researcher replies with two clarifying questions.
     Speak: "Researcher doesn't start right away. First it asks what Kim means. Should it use Nordlys' own files, the web or both?"
  3. Skærm: Kim replies: "Both. Start with our overview of freight partners." Researcher shows a list of what it is doing: searching, reading, comparing.
     Speak: "Kim answers. Now Researcher works for several minutes, and it shows what it is doing as it goes."
  4. Skærm: The report. A table with three freight companies and small source references next to each piece of information.
     Speak: "The report comes with sources. Next to each piece of information, Kim can see where it comes from."
  5. Skærm: Kim opens a source. The page opens at the place where the information appears.
     Speak: "Kim opens a source and checks that it says the same thing. You always do this before you use a report."
  6. Skærm: Agents with Researcher and Analyst side by side.
     Speak: "If you need numbers analyzed instead of information found, choose Analyst. It digs into your numbers and finds patterns."

## KLIK SELV
- Skærme: The Copilot app; Agents with Researcher and Analyst; the message box with a task ready to send; Researcher's clarifying questions with three ready-made answers; a report with sources. The screen clearly shows that it is a practice copy.
- Hjælp: markering fra start, hint efter 2 fejlklik.
- Licens: The exercise runs in the practice copy. Researcher and Analyst require a license.
- Miwas indledning: Now you start Researcher yourself. The task is ready.
- Trin:
  1. instruktion: Open the place where the ready-made agents are. | mål: Agents | kvittering: This is where Researcher and Analyst are. | fejlklik: Notebooks: Those are your projects. The agents are somewhere else. | hint: Agents lights up.
  2. instruktion: The task is about finding information with sources. Choose the agent that fits. | mål: Researcher | kvittering: Researcher is for research with sources. | fejlklik: Analyst: Analyst is for numbers. Here you need to find information. | hint: Researcher lights up.
  3. instruktion: Send the task that is ready in the message box. | mål: Send | kvittering: Sent. Researcher wants to know a bit more before it starts. | fejlklik: The message box: The task is already written. Send it as it is. | hint: Send lights up.
  4. instruktion: Researcher asks what it should base the report on. Choose the answer that gives the best report. | mål: The suggestion "Both. Start with our overview of freight partners, and find the rest on the companies' own websites." | kvittering: Good answer. Now Researcher is working, and you can follow what it does. | fejlklik: "You decide": Then it guesses what you want. Tell it what to base the report on. | hint: The suggestion lights up.
  5. instruktion: The report is ready. Open the source for the information about Vestvind Transport. | mål: The source reference next to Vestvind Transport | kvittering: The source says the same as the report. That is how you check a report. | fejlklik: The report's heading: It doesn't show where the information comes from. Find the small reference next to the information. | hint: The source reference lights up.
- Miwas afrunding: You started Researcher, answered its questions and checked a source.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): You mentioned {opgave_1}. Find a task there that needs research with sources or an analysis of numbers. Write the task for Researcher or Analyst, and write one sentence about why you chose that agent. Remove names, customer data and confidential numbers.
- Opgave, egen opgave (fallback): Find a task from your work that needs research with sources or an analysis of numbers. Write the task for Researcher or Analyst, and write one sentence about why you chose that agent. Remove names, customer data and confidential numbers.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Management at Nordlys wants to know what it will cost if the largest customer switches to another supplier. Write the task for Researcher or Analyst, and write one sentence about why you chose that agent.
- Opgave, rollevariant salg: You are preparing a meeting with a new customer. Ask the agent that fits to find out what three competitors say about their prices and delivery times on their own websites. Write why you chose it.
- Opgave, rollevariant marketing: You want to know what customers are most and least satisfied with. Give the agent that fits the customer satisfaction survey for Q3 to work from. Write why you chose it.
- Opgave, rollevariant økonomi: You need to explain where actual figures deviate most from Budget 2026. Ask the agent that fits for an analysis. Write why you chose it.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Nordlys' CRM export, Budget 2026, the 2026 price list, the overview of freight partners and the customer satisfaction survey for Q3 are in the practice environment. TJEK: whether the practice environment can simulate an agent that works in several steps. If it can't, only the task text itself is graded.
- Kriterier:
  1. id: valg_agent | beskrivelse: Chooses the agent that fits the task and explains the choice: Researcher for information with sources, Analyst for numbers.
  2. id: grundlag | beskrivelse: Says what the answer should be based on: specific files, data or types of sources.
  3. id: resultat | beskrivelse: Says what the result should look like, for example a table, a short report or three bullet points.
- Hint 1: Is the task mostly about finding information or about working with numbers? That decides which agent you choose.
- Hint 2: Also write what the agent should base its work on and what you want the result to look like. For example: "Use the CRM export. Deliver a table and three lines."
- Hint 3 (eksempel på god løsning): "Analyst, because this is a task about our own numbers. Task: Find our largest customer by revenue in the CRM export. Calculate how much of our revenue it accounts for and how much we would lose per year if it switches. Use only the CRM export and Budget 2026. Deliver a table with the numbers and three lines about what it means. Show the calculation."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Researcher: What happens if we lose a customer?"

## Alternativ uden licens
- None. The learner watches the video and takes the quiz. The click-it-yourself exercise and the open task are skipped.
- Miwa siger: Researcher and Analyst require a license. Watch the video so you know what to ask them for when you get one.

## Miwas afrunding
You now know when to use Researcher and when to use Analyst. Next time, you plan your own agent.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The names Researcher and Analyst, where they are, and whether there is a limit on the number of tasks. The license requirement.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 5.1. The English location "Agents" comes from Microsoft Support, "Get started with Researcher in Microsoft Copilot" and "Get started with Analyst in Microsoft Copilot". The overview of freight partners is in `content/sandbox-world/files/fragtpartnere-oversigt.csv`; Vestvind Transport reports a one-day delay on Zealand for two weeks.

---

# Lektion 5.2: Plan your agent before you build

- id: copilot-5-2
- Modul: 5 · Agents
- Niveau: 3
- Måltype: Writing
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): You can write a description of an agent with one task, instructions, knowledge and limits that is ready to be built.
- Rytme: standard
- Licens: No
- Plankrav hos Microsoft: Copilot Chat is enough.
- Status hos Microsoft: No product facts in the lesson. No TJEK.
- Anslået tid: 8 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: {fornavn}, an agent is only as good as the description behind it. Before you build, you write on one page what it should be able to do to help you as {rolle}. It takes about eight minutes.
- Fallback: An agent is only as good as the description behind it. Before you build, you write on one page what it should be able to do. It takes about eight minutes.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): An agent description is the text you write before you build the agent. It says what the agent should do, what it is based on and where it should stop.

  It helps you think the agent through before you open Agent Builder. Then the building itself takes only a few minutes. You learned whether a task needs an agent at all in "Decide whether the task needs an agent".

  A good agent has four things:

  - **One task.** "Answers questions about our delivery terms," not "helps with everything." The narrower the task, the better the answers.
  - **Instructions.** How it answers, and what it does when it doesn't know.
  - **Knowledge.** The files it is allowed to use.
  - **Limits.** What it must not answer.

  Also write four test questions: three it should be able to answer, and one it should decline.

  Here is an example:

  - **Task:** Answers customer service questions about Nordlys' standard contract.
  - **Instructions:** Answer briefly in English, and say which clause the answer is in. If the answer isn't in the contract, say so, and refer the person to sales.
  - **Knowledge:** The standard contract, latest version.
  - **Limits:** Never promises a discount or compensation. Doesn't answer questions about prices that aren't in the contract.
  - **Test questions:** What does a return cost? When is the cut-off? How long does a customer have to dispute a return fee? Decline: "Can Bølgegrøn Kaffe get a 10% discount?"
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Think of a task from {opgave_1} where colleagues often ask you the same questions. Describe an agent that can answer them: task, instructions, knowledge and limits. Write three questions it should be able to answer, and one it should decline. Remove names, customer data and confidential numbers.
- Opgave, egen opgave (fallback): Think of a task from your work where colleagues often ask you the same questions. Describe an agent that can answer them: task, instructions, knowledge and limits. Write three questions it should be able to answer, and one it should decline. Remove names, customer data and confidential numbers.
- Opgave, eksempel-case (Bølgegrøn Kaffe): After the complaint from Bølgegrøn Kaffe, customer service at Nordlys gets many questions about the standard contract. Describe an agent that can answer them: task, instructions, knowledge and limits. Write three questions it should be able to answer, and one it should decline.
- Opgave, rollevariant salg: The sales reps often ask about the 2026 price list. Describe an agent that can answer them, with a task, instructions, knowledge, limits and four test questions.
- Opgave, rollevariant marketing: Your colleagues often ask whether a text fits Nordlys' tone. Describe an agent that answers based on the tone guide, with a task, instructions, knowledge, limits and four test questions.
- Opgave, rollevariant økonomi: Your colleagues often ask what Budget 2026 says. Describe an agent that can answer them, with a task, instructions, knowledge, limits and four test questions.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): The standard contract, the 2026 price list, the tone guide and Budget 2026 are in the practice environment. The description is saved on the platform and used in "Build an agent in Agent Builder".
- Kriterier:
  1. id: en_opgave | beskrivelse: Describes one clearly defined task, not an agent that helps with everything.
  2. id: ved_ikke | beskrivelse: Has an instruction for what the agent does when it doesn't know the answer.
  3. id: viden | beskrivelse: Names the knowledge the agent is based on.
  4. id: graense | beskrivelse: Has at least one limit on what the agent must not answer or do.
- Hint 1: Can you state the agent's task in one sentence that starts with "Answers questions about ..."?
- Hint 2: Check that you have all four: one task, instructions (including what to do when it doesn't know), knowledge and at least one limit.
- Hint 3 (eksempel på god løsning): "Task: Answers customer service questions about Nordlys' standard contract. Instructions: Answer briefly in English, and name the clause. If the answer isn't in the contract, say so, and refer the person to sales. Knowledge: The standard contract, latest version. Limits: Never promises a discount or compensation. Test questions: What does a return cost? When is the cut-off? How far does Nordlys' liability go for damaged goods? Decline: Can Bølgegrøn Kaffe get a discount?"
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "An agent that helps customer service with all kinds of things and is friendly."

## Miwas afrunding
You have thought your agent through, and the description is saved. Next time, you build it in Agent Builder.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Nothing. The lesson is about a way of thinking.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 5.2. The test questions can be answered from `content/sandbox-world/files/standardkontrakt-3pl.md` (§ 5 cut-off, § 7 return fee and disputes, § 8 liability).

---

# Lektion 5.3: Build an agent in Agent Builder

- id: copilot-5-3
- Modul: 5 · Agents
- Niveau: 3
- Måltype: Hands-on
- Hjælp: Vist
- Kæde: Agent
- Læringsmål (én sætning): You have built an agent in Agent Builder from your description, with a name, instructions and a starter prompt, and you have tried it.
- Rytme: kort
- Licens: No
- Plankrav hos Microsoft: Agent Builder is also available to users without a license.
- Status hos Microsoft: Facts from the PDF check on December 14, 2026: Agent Builder is also available to users without a license. TJEK: what the fields are called in Danish (name, description, instructions, starter prompts). TJEK: where you open Agent Builder, and whether you can try the agent in a pane next to it. Microsoft Learn (checked December 15, 2026) uses these English names: New agent (opens Agent Builder), the Configure tab with Name, Description, Instructions, Knowledge and Starter Prompts, the Try it tab for testing, and Create to save a new agent.
- Anslået tid: 7 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: {fornavn}, you have a description of your agent. Now you build it. First see how it's done, and then build it yourself. It takes about seven minutes.
- Fallback: You have a description of your agent. Now you build it. First see how it's done, and then build it yourself. It takes about seven minutes.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Agent Builder is the place in Copilot where you build your own agent. It is also available without a license.

  It turns your agent description into an agent that you and your colleagues can use. You don't write any code.

  How to build:

  - **Name and description.** The name says what the agent is for. The description is the lines your colleagues see when they choose it.
  - **Instructions.** What you wrote under instructions and limits in your description. The agent reads them before it answers.
  - **Starter prompts.** Questions users can click so they know what they can ask about. Use your test questions.
  - **Try it while you build.** Ask a question on the Try it tab, and adjust the instructions if the answer isn't what you want.
  - **Create.** The agent exists only after you select Create.
- Video, titel: From description to agent
- Video, længde: 1:50
- Video, manuskript:
  1. Skærm: Kim's agent description next to the Copilot app.
     Speak: "Kim has a description of her agent: one task, instructions, knowledge and limits. Now she builds it."
  2. Skærm: Agent Builder opens. Empty fields for name, description and instructions.
     Speak: "In Agent Builder, she starts with the name. It should say what the agent is for: Contract answers for customer service."
  3. Skærm: Kim pastes the instructions from her description.
     Speak: "She copies the instructions from her description. How the agent answers, what it does when it doesn't know, and what it must not do."
  4. Skærm: Kim adds two starter prompts: "What does a return cost?" and "When is the cut-off?"
     Speak: "The starter prompts are her test questions. Then her colleagues know what they can ask about."
  5. Skærm: The Try it tab. Kim asks a question, and the agent answers briefly in English.
     Speak: "While she builds, she tries the agent on the Try it tab. The answer is short and in English, as she asked."
  6. Skærm: Kim selects Create. The agent appears in the list of her agents.
     Speak: "She selects Create. Now the agent exists."
  7. Skærm (teaser, 8 sek.): The agent opens again. An empty area at the side is blurred.
     Speak: "But the agent doesn't have the contract yet. Next time, you start here, in your agent, and give it something to work from."

## KLIK SELV
- Skærme: The Copilot app; Agent Builder with fields for name, description, instructions and starter prompts; the Try it tab; the list of the user's agents. The field names in the practice copy must match the real Copilot. The screen clearly shows that it is a practice copy.
- Hjælp: markering fra start, hint efter 2 fejlklik.
- Miwas indledning: You are building Kim's agent for customer service. Use your own description if you have one. If not, Kim's is ready.
- Trin:
  1. instruktion: Open Agent Builder. | mål: New agent | kvittering: This is where you build your own agent. | fejlklik: Researcher: That is a ready-made agent. You need to build your own. | hint: New agent lights up.
  2. instruktion: Give the agent a name that says what it is for. | mål: The suggestion "Contract answers for customer service" | kvittering: The name says what the agent is for. | fejlklik: "The Nordlys helper": It could be for anything. Choose a name that states the task. | hint: The suggestion lights up.
  3. instruktion: Add the instructions. Choose the ones that say what the agent does when it doesn't know the answer. | mål: The suggestion "Answer briefly in English, and name the clause. If the answer isn't in the contract, say so, and refer the person to sales. Never promise a discount or compensation." | kvittering: The instructions are in. The agent reads them before it answers. | fejlklik: "Be friendly and helpful": That doesn't say what the agent does when it doesn't know. | hint: The suggestion lights up.
  4. instruktion: Add a starter prompt so your colleagues know what they can ask about. | mål: The suggestion "What does a return cost?" | kvittering: The starter prompt is added. Users can click it. | fejlklik: "Hi": That doesn't say what the agent can do. Choose a real question. | hint: The suggestion lights up.
  5. instruktion: Try the agent. Ask the question on the Try it tab. | mål: Try it → Send | kvittering: It answers briefly and in English. But it doesn't have the contract yet, so don't check the number. You fix that next time. | fejlklik: Create: Try it first so you can make changes before you create it. | hint: Try it lights up.
  6. instruktion: Save the agent. | mål: Create | kvittering: Created. The agent is now on your list. | fejlklik: Close: Then what you built disappears. | hint: Create lights up.
- Miwas afrunding: Your agent exists now. It is saved, and you will keep working on it next time.

## Miwas afrunding
You built your first agent and tried it. Next time, you give it knowledge to work from.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The field names in Agent Builder, where it opens, and the Try it tab.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 5.3, and the PDF check on December 14, 2026. The English field and button names come from Microsoft Learn, "Build agents in Agent Builder". The agent is based on the description from "Plan your agent before you build".

---

# Lektion 5.4: Give the agent knowledge and skills

- id: copilot-5-4
- Modul: 5 · Agents
- Niveau: 3
- Måltype: Hands-on
- Hjælp: Støttet
- Kæde: Agent
- Læringsmål (én sætning): You can give the agent a narrow knowledge source, and you know what the access means and what it can cost.
- Rytme: kort
- Licens: No, but knowledge from SharePoint is billed pay-as-you-go without a license
- Plankrav hos Microsoft: Agent Builder is also available without a license. Without a license, agents with knowledge from SharePoint are billed pay-as-you-go.
- Status hos Microsoft: Facts from the PDF check on December 14, 2026: Agent Builder can use a SharePoint list as a knowledge source. For users without a license, agents that use SharePoint are billed pay-as-you-go. TJEK: how to add a skill to an agent, and whether this is possible at all in Agent Builder. Microsoft Learn (checked December 15, 2026) has a page called "Add skills to your declarative agent in Agent Builder", so it may be possible now. TJEK: what the button for adding a source is called. Microsoft Learn calls the section "Knowledge" on the Configure tab.
- Anslået tid: 7 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Do you remember "Build an agent in Agent Builder", {fornavn}? Your agent answered nicely, but it had no source to work from. Now you give it one.
- Fallback: Do you remember "Build an agent in Agent Builder"? Your agent answered nicely, but it had no source to work from. Now you give it one.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A knowledge source is what your agent bases its answers on: a folder or a list in SharePoint. A skill is a fixed way of solving a task that you can add to the agent.

  Knowledge makes the agent answer from your own files instead of guessing. A skill is for when the agent needs to solve a task the same way every time.

  How to give the agent knowledge:

  - **Choose one source.** Give it the folder with contracts, not the whole drive. The agent only answers well about what the source contains.
  - **Give as little access as possible.** The less the agent has access to, the less can go wrong.
  - **Try both kinds of questions.** One the source can answer, and one it can't. The agent should decline the second one, as you wrote in the instructions.

  Three things about access and cost:

  - **Users only have access to what they already have access to.** A colleague who doesn't have access to the folder gets no answers from it through the agent.
  - **Without a license, it costs money.** If the agent uses knowledge from SharePoint, it is billed pay-as-you-go for users without a license.
  - **Skills.** How you add a skill to an agent isn't settled yet. You learned what a skill is in "Understand what a skill is".
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: Kim's agent "Contract answers for customer service" in edit mode; a window for adding a source with the Nordlys drive, the folder "Contracts" and the folder "Finance"; the Try it tab. The screen clearly shows that it is a practice copy.
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Miwas indledning: Give the agent the folder with contracts. Then try it with two questions.
- Trin:
  1. instruktion: Open your agent. | mål: The agent "Contract answers for customer service" | kvittering: The agent is open. | fejlklik: Researcher: That is a ready-made agent. Find your own. | hint: The agent lights up.
  2. instruktion: Add a source the agent can work from. | mål: The button for adding knowledge (the name must match the real Copilot) | kvittering: Now you choose what the agent gets access to. | fejlklik: The instructions: You have already written them. Now the agent needs a source. | hint: The button lights up.
  3. instruktion: Choose only what the agent needs. | mål: The folder "Contracts" | kvittering: The agent only has access to the contracts. That is enough for the task. | fejlklik: The whole drive: Then the agent has access to everything, including the budget and salaries. Choose only the contracts. | hint: The folder lights up.
  4. instruktion: Try a question the source can answer. | mål: The suggestion "What does a return cost?" → Send | kvittering: DKK 18 per return, § 7. Now it answers from the contract. | fejlklik: "Can Bølgegrøn Kaffe get a discount?": That is a question it should decline. First try one it can answer. | hint: The suggestion lights up.
  5. instruktion: Now try a question the source can't answer. | mål: The suggestion "Can Bølgegrøn Kaffe get a 10% discount?" → Send | kvittering: It says that this isn't in the contract and refers you to sales. Exactly as you asked. | fejlklik: "When is the cut-off?": That is in the contract. Choose the one it should decline. | hint: The suggestion lights up.
- Miwas afrunding: The agent now works from the contracts and declines when the answer isn't there.

## Alternativ uden licens
- The exercise is the same. Agent Builder is also available without a license.
- Miwa siger: Without a license, agents that use knowledge from SharePoint are billed pay-as-you-go. Your company pays.

## Miwas afrunding
The agent has one source and nothing more. Next time, you test it with new questions and share it with your team.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): How to add a source, and whether skills can be added to an agent in Agent Builder. Pay-as-you-go billing for users without a license.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 5.4, and the PDF check on December 14, 2026. The answer about the return fee is in `content/sandbox-world/files/standardkontrakt-3pl.md`, § 7(2). The section about skills must be rewritten once it has been checked in an account (same TJEK as lesson 2.4).

---

# Lektion 5.5: Test the agent, and share it

- id: copilot-5-5
- Modul: 5 · Agents
- Niveau: 3
- Måltype: Writing
- Hjælp: Selv
- Kæde: Agent
- Læringsmål (én sætning): You can test the agent with new tasks and a question it should decline, and write three lines for your colleagues about what it can and can't do.
- Rytme: standard
- Licens: No. TJEK for sharing
- Plankrav hos Microsoft: Copilot Chat is enough (TJEK: whether sharing requires a license).
- Status hos Microsoft: TJEK: how to share an agent, and whether sharing requires a license. The lesson therefore doesn't mention any buttons.
- Anslået tid: 8 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Do you remember "Give the agent knowledge and skills", {fornavn}? Your agent has a source now. Before your colleagues get it, it needs to be tested. This time, you do it on your own.
- Fallback: Do you remember "Give the agent knowledge and skills"? Your agent has a source now. Before your colleagues get it, it needs to be tested. This time, you do it on your own.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Testing an agent means giving it the tasks it will get in real life and seeing whether the answers hold up. Sharing it means giving it to the colleagues who will use it, with a short explanation.

  The test helps you find the errors before your colleagues do. The explanation helps them use the agent for what it can do, and nothing else.

  How to test:

  - **Use new tasks.** Test with real questions, not the ones you built the agent from. Of course it answers those well.
  - **Test what it should decline.** Ask at least one question it should say no to.
  - **Check the answers.** Does the source say the same thing as the agent?

  How to share:

  - **Share with your team.** Share with the people who will use the agent, not with the whole company.
  - **Write three lines.** What the agent can do, what it is based on and what it can't do.

  How to keep it up to date:

  - **Check again when the source changes.** When a new version of the contract comes out, test the agent again.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp: Selv. Ingen hints. Løsningen vises først, når øvelsen er klaret, eller efter to forsøg.
- Opgave, egen opgave (med pladsholdere): Take the agent you planned and built. Write three test tasks that are new compared with the ones you built it from, and one question it should decline. Then write the three lines for the colleagues you share it with. Remove names, customer data and confidential numbers.
- Opgave, egen opgave (fallback): Take the agent you planned and built. Write three test tasks that are new compared with the ones you built it from, and one question it should decline. Then write the three lines for the colleagues you share it with. Remove names, customer data and confidential numbers.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Take Kim's agent "Contract answers for customer service" from "Plan your agent before you build". Write three new test tasks and one question it should decline. Then write the three lines for customer service.
- Opgave, rollevariant salg: Take an agent that answers the sales reps' questions about the 2026 price list. Write three new test tasks, one question it should decline, and the three lines for the sales reps.
- Opgave, rollevariant marketing: Take an agent that answers whether a text fits Nordlys' tone. Write three new test tasks, one question it should decline, and the three lines for marketing.
- Opgave, rollevariant økonomi: Take an agent that answers questions about Budget 2026. Write three new test tasks, one question it should decline, and the three lines for finance.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): The learner's agent description from "Plan your agent before you build" is shown alongside, so Miwa can see which questions the agent was built from. If the learner doesn't have one, Kim's is used.
- Kriterier:
  1. id: nye_test | beskrivelse: The test tasks are different from the ones the agent was built from.
  2. id: afvisning | beskrivelse: Has at least one question the agent should decline.
  3. id: kan_ikke | beskrivelse: The text for colleagues says what the agent can't do.
- Hint 1: ingen
- Hint 2: ingen
- Hint 3 (eksempel på god løsning): "Test: 1) A customer received damaged goods. How much do we cover? 2) How quickly must a return be registered? 3) What happens if a customer pays late? Decline: Can we refund the fee to Fjordlys Møbler? For customer service: The agent answers questions about the standard contract and names the clause. It works only from the contract, latest version. It can't give discounts, promise compensation or answer questions about agreements outside the contract."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Test: What does a return cost? When is the cut-off? The agent can answer anything about the contract."

## Miwas afrunding
Your agent is tested and ready for the team. That was the last step in the chain: You planned it, built it, gave it knowledge and tested it. The next module brings Copilot into the apps you use every day.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): How to share an agent, and whether it requires a license.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 5.5. The test questions in hint 3 can be answered from the standard contract (§ 8 liability, § 7(5) registration, § 9 payment). Help is "Selv": Hints 1 and 2 are not shown; hint 3 is used as the solution and test example.
