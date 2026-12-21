# Claude · Modul 5: Skills and plugins

*Build your own workflows.*

Written according to `lektionsskabelon.md` (with the KLIK SELV section from December 13), `specifikationer/claude.md` (December 14, 2026), `pensumkort-data.json` and the UI check of the Danish Claude app on December 14, 2026. Draft, December 15, 2026.

| Lektion | Måltype | Format | Hjælp | Kæde | Tid |
| --- | --- | --- | --- | --- | --- |
| 5.1 Make your skill better with real tasks | Phrasing | Text → Text box → Quiz | Selv | Skills | 9 min. |
| 5.2 Build a plugin for the team | Operation + writing | Text → Click-through → Text box → Quiz | Støttet | Plugins | 10 min. |
| 5.3 Keep it up to date | Judgment | Text → Light exercise → Quiz | Selv | Plugins | 6 min. |

Note:

- **The chains cross modules.** Skills: Build your first skill → Use a skill → Share a skill with colleagues → Make your skill better with real tasks (5.1, last link). Plugins: Install a plugin → Build a plugin for the team (5.2) → Keep it up to date (5.3, last link).
- **Claude does not have an agent builder like Copilot.** Skills and plugins are Claude's way of building things yourself.
- **Seen in the Danish app on December 14, 2026:** The **Plugins** page has the tabs **All, Connectors** and **Skills** and the **Add** button. Under Add you find Upload plugin, Add custom connector, **Create a plugin**, **Create with Claude** and Add marketplace. A plugin has the tabs **Overview** and **Permissions**. In the message box, you can type **/skill-creator**. Sharing on Team and Enterprise has not been seen.

---

# Lektion 5.1: Make your skill better with real tasks

- id: claude-5-1
- Modul: 5 · Skills and plugins
- Niveau: 3
- Læringsmål (én sætning): You can test a skill on new examples, including one it should not be used for, and fix the one step that went wrong.
- Rytme: standard
- Plankrav (abonnement): TJEK
- Status: TJEK: which plans have skills. Skill-creator can be started by typing /skill-creator in the message box (seen December 14, 2026). TJEK: whether it is available to all users.
- Anslået tid: 9 min.
- Opdateret: December 15, 2026
- Måltype: Phrasing
- Hjælp: Selv
- Kæde: Skills

## Miwas indledning
- Med kontekst: Your skill for {opgave_1} has handled the first task, {fornavn}, and your colleagues have it. How does it do when it gets a task you never thought of?
- Fallback: Peter from customer service has tried Kim's skill for complaints on a new case. The reply went through the warehouse routines before the customer was told what will happen with the delivery. Where in the skill should you look, so you do not have to fix the same thing every time?

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A skill is rarely good the first time. It can fit the task you built it from perfectly and still miss the mark when another customer writes.

  Test it, so you find the mistakes before your colleagues do. It takes ten minutes and saves you a lot of fixes later.

  - **Test with three new tasks.** Not the one you built it from. Pick three that look like your everyday work: a short one, a long one and a difficult one, for example a complaint where the customer has misunderstood the agreement.
  - **Test with one it should not be used for.** A skill for complaints should not answer praise or a question about prices. If it starts anyway, it is missing a limit.
  - **Fix the one step, not everything.** Find the step that went wrong, write it more precisely, and try the same task again. If you fix everything at once, you will not know what helped.

  An example of one step before and after:

  - **Weak:** "Apologize for the delay."
  - **Fixed:** "Apologize for the delay in one sentence. Mention the order number and the new delivery date from the order. Do not promise compensation."

  The test showed that the skill promised a discount. The fixed step says what to include and what it must not do. In the same way, a question from a colleague like Peter turns into one specific fix.

  You can also type **/skill-creator** in the message box and ask it to help you test and fix your skill.

  Save the test tasks. The next time you change something, you can quickly see whether you have solved one problem and created another.

  A skill is ready to share when it has handled all three test tasks and declined the fourth.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: ingen hints (Hjælp: Selv). Efter to forsøg kan brugeren se hint 3 som løsning.
- Opgave, egen opgave (med pladsholdere): Take your skill, for example the one for {opgave_1}. Write three new test tasks that are different from the one you built it from. Make one of them difficult. Add a fourth task that your skill should leave alone. Run them in the practice environment. Then fix the one step that went wrong, and write what it should say now, and why. Do not use real customer names or confidential figures in the test tasks.
- Opgave, egen opgave (fallback): Take your skill from Build your first skill. Write three new test tasks that are different from the one you built it from. Make one of them difficult. Add a fourth task that your skill should leave alone. Run them in the practice environment. Then fix the one step that went wrong, and write what it should say now, and why. Do not use real customer names or confidential figures in the test tasks.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim's skill for complaints was built from the complaint from Bølgegrøn Kaffe. Peter tried it on a new complaint, and the reply went through the warehouse routines before the customer was told what will happen with the delivery. Test the skill on complaints from Fjordlys Møbler and Kragsø Vin and a third, difficult complaint you make up yourself, and on an email it should leave alone. Fix the step that caused the problem, and explain the fix.
- Opgave, rollevariant salg: Your skill for follow-up emails forgot to mention the next step. Test it on three new meetings: a good one, a bad one and one where the customer has not decided yet. Also test an email it should not answer, for example an invoice. Fix the step that caused the mistake.
- Opgave, rollevariant marketing: Your skill for LinkedIn posts wrote a post with five hashtags and three exclamation marks. Test it on three new topics and on a topic it should not write about, for example an internal matter. Fix the step that caused the mistake.
- Opgave, rollevariant økonomi: Your skill for budget variances explained a variance with a cause it had guessed. Test it on three new spreadsheets and on one it should not be used for, for example a payroll overview. Fix the step that caused the mistake.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): The user's skill from Build your first skill. If the user does not have one, Kim's skill for complaints is used.
- Kriterier:
  1. id: nye_test | beskrivelse: Writes three test tasks that are different from the task the skill was built from.
  2. id: forkert_brug | beskrivelse: Has at least one task the skill should not be used for.
  3. id: et_trin | beskrivelse: Fixes one specific step and says what went wrong and why the fix helps.
- Hint 1: Which tasks did you get last week that are similar to the first one, but not the same?
- Hint 2: Find the one step that caused the mistake. Make it more precise: a limit, a rule against something or an example.
- Hint 3 (eksempel på god løsning): "Test 1: a complaint about one late pallet from a wine customer. Test 2: a complaint about a wrong invoice. Test 3, the difficult one: an angry complaint where the customer has misunderstood the agreement. Test 4, not for the skill: a customer who praises us. Result: In test 3, the reply went through the warehouse routines before the customer was told what we will do now. I only fix step 3. It said 'Write a reply that starts with an apology and says what we will do now.' Now it also says: 'Explain the cause in no more than two sentences. Do not write about our internal routines.' The step had no limit on the explanation, so it took up most of the reply."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "I will test it with the complaint from Bølgegrøn Kaffe again and rewrite the whole skill."

## Miwas afrunding
Your skill has handled new tasks and declined the wrong one. That was the last lesson in the skills chain. In his daily work, Peter also uses an FAQ skill and an email connector. Next time, you see how he can get it all at once.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The plan requirement for skills and whether /skill-creator is available to everyone.
- Kilde til fakta: `specifikationer/claude.md` 5.1; UI check December 14, 2026 (`claude-3.2.4-skill-creator.png`: skill-creator can create, change and improve skills and measure how well they work).

---

# Lektion 5.2: Build a plugin for the team

- id: claude-5-2
- Modul: 5 · Skills and plugins
- Niveau: 3
- Læringsmål (én sætning): You can gather the team's skills and connectors in one plugin with Create with Claude and give the connectors as little access as possible.
- Rytme: double exercise
- Plankrav (abonnement): TJEK. Sharing requires Team or Enterprise.
- Status: Plugins › Add › Create with Claude was seen in the Danish app on December 14, 2026. A plugin lives on your own account and, on Team and Enterprise, can be shared with specific people or the whole organization (Anthropic's documentation, seen December 14, 2026). TJEK: the plan requirement for making a plugin, and what the save button is called. TJEK: English UI labels not verified: Add, Create with Claude, Create a plugin, Upload plugin, All, Connectors, Skills, Permissions, Always allow, Needs approval, Always ask, Blocked, Save, Cancel.
- Anslået tid: 10 min.
- Opdateret: December 15, 2026
- Måltype: Operation + writing
- Hjælp: Støttet
- Kæde: Plugins

## Miwas indledning
- Med kontekst: Think of the last colleague you helped get started, {fornavn}. How many guides did it take before everything was in place? In Install a plugin, you got a finished package from someone else. Now you build your own.
- Fallback: Think of the last colleague you helped get started. How many guides did it take before everything was in place? In Install a plugin, you got a finished package from someone else. Now you build your own.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A plugin for the team is a package you make yourselves, with the skills and connectors the team uses every day.

  The point is that a colleague like Peter gets the whole setup with one install instead of three guides. Include what you share as a team. If you are the only one using a skill, you do not need a plugin.

  You do not have to write any files. Here is how:

  - **Open Plugins,** and select **Add**.
  - **Select Create with Claude.** There is also Create a plugin, if you want to put it together yourself.
  - **Describe what it should do:** who it is for, which skills to include and which connectors they should use.
  - **Give it a name that says who it is for.** "Customer Service Nordlys" tells a new colleague that it is the right package. "My plugin" does not.
  - **Save.** The plugin lives on your own account.

  Give the connectors as little access as possible. If customer service only needs to read emails, the plugin should not be able to send them. On the **Permissions** tab, you set each tool to **Always allow, Needs approval, Always ask** or **Blocked**. You learn more about this in "Decide what Claude can do without asking".

  On Team and Enterprise, you can share the plugin with specific people or the whole organization. You practice in the practice copy, so you can take the lesson on any plan.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: The sidebar with Plugins, the Plugins page with the tabs All, Connectors and Skills, the Add menu, the "Create with Claude" chat with three ready-made descriptions and three name suggestions.
- Miwas indledning: Peter in customer service at Nordlys needs the same setup as Kim. Build one plugin for him and his colleagues with Kim's skill for complaints, the FAQ skill and the email connector.
- Hjælp: hint efter 2 fejlklik, ingen markering
- Trin:
  1. instruktion: Open the page where skills and connectors are. | mål: Plugins | kvittering: Plugins, skills and connectors are all here. | fejlklik: Projects: Projects gather files for one task. Plugins gather tools. | hint: You were here when you installed a plugin.
  2. instruktion: Make a new plugin. | mål: Add | kvittering: The menu is open. | fejlklik: The Skills tab: It shows your skills. You need to make something new. | hint: The button has the same name as what you want to do with something new.
  3. instruktion: Choose to make it together with Claude. | mål: Create with Claude | kvittering: Claude asks what the plugin should do. | fejlklik: Upload plugin: That is for a plugin that already exists as a file. | hint: Choose the option where Claude helps you.
  4. instruktion: Choose the description that gives the best plugin. | mål: "A plugin for customer service at Nordlys. It should have our skill for answering complaints and our FAQ skill. It should be able to read emails, not send them." | kvittering: It says who it is for, what to include and where the limit is. | fejlklik: "A plugin that can do everything with email, calendar and files": That gives more access than customer service needs. | hint: Choose the one that says who it is for and what it must not do.
  5. instruktion: Choose the plugin's name. | mål: "Customer Service Nordlys" | kvittering: The name says who it is for. | fejlklik: "My plugin": In a month, nobody will know what it is. | hint: Choose the name a new colleague can understand.
  6. instruktion: Save the plugin. | mål: Save | kvittering: The plugin now lives on your account. | fejlklik: Cancel: Then what you made disappears. | hint: You are done and want to keep it.
- Miwas afrunding: The plugin is built with two skills and a connector that can only read. It is still Peter himself who sends his replies.

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint efter 2 forsøg (Hjælp: Støttet)
- Opgave, egen opgave (med pladsholdere): Describe a plugin for your team. You are {rolle}. Write who it is for, which skills and connectors to include, and what access each connector should have: what it can do and what it cannot do. Do not write names of customers or colleagues.
- Opgave, egen opgave (fallback): Describe a plugin for your team. Write who it is for, which skills and connectors to include, and what access each connector should have: what it can do and what it cannot do. Do not write names of customers or colleagues.
- Opgave, eksempel-case (Bølgegrøn Kaffe): The complaints from Bølgegrøn Kaffe showed that everyone in customer service answers differently. Describe the plugin customer service at Nordlys should have. Who will use it? Which skills and connectors should it contain? Write the access each connector should have.
- Opgave, rollevariant salg: Describe a plugin for the sales team with the skills and connectors you use for quotes and for following up after a customer meeting. What access should it have to the calendar?
- Opgave, rollevariant marketing: Describe a plugin for marketing with the skills and connectors you use for posts and newsletters. Which permissions are needed, and which are not?
- Opgave, rollevariant økonomi: Describe a plugin for finance with the skills and connectors you use for the month-end close, for example comments on variances. What access to the budget does it need?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): No files.
- Kriterier:
  1. id: hvem | beskrivelse: Says who the plugin is for.
  2. id: indhold | beskrivelse: Mentions at least two things the plugin should contain, for example skills or connectors.
  3. id: mindst_adgang | beskrivelse: Gives the connectors as little access as possible, for example read only, or that anything that sends or changes something must ask first.
- Hint 1: What would a new colleague on your team need on their first day?
- Hint 2: Write who it is for, and name two skills and one connector. Then look at the connector: Does it need to send or change anything, or is it enough that it can read?
- Hint 3 (eksempel på god løsning): "A plugin for customer service at Nordlys. Contents: a skill for answering complaints, a skill for answering from the FAQ and an email connector. The email connector can read and create drafts. Send is set to Always ask. The calendar is not included, because customer service does not use it."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "A plugin with everything we have and full access to all of it. Then people can choose for themselves."

## Miwas afrunding
The team's workflows in one package, with as little access as possible. Now skip ahead to the first working day of the year. Who makes sure the prices in new quotes carry over into the new year? Next time, you make sure the plugin does not go out of date.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The Add menu, the names Create with Claude and Create a plugin, the save button, and how sharing works on Team and Enterprise.
- Kilde til fakta: `specifikationer/claude.md` 5.2 (Anthropic's documentation on plugins, seen December 14, 2026); UI check December 14, 2026 (row 3.2.4 in the report and `claude-3.2.3-plugin-tilladelser-desktop.jpg`).

---

# Lektion 5.3: Keep it up to date

- id: claude-5-3
- Modul: 5 · Skills and plugins
- Niveau: 3
- Læringsmål (én sætning): You can see what is missing to keep a skill or a plugin up to date, and you have three fixed habits for it.
- Rytme: short
- Plankrav (abonnement): All
- Status: The lesson mentions no buttons. Nothing to check in the app.
- Anslået tid: 6 min.
- Opdateret: December 15, 2026
- Måltype: Judgment
- Hjælp: Selv
- Kæde: Plugins

## Miwas indledning
- Med kontekst: The plugin from Build a plugin for the team works today, {fornavn}. Now imagine it is January. A quote is on its way to a customer. How can you see which price list the amount comes from?
- Fallback: The plugin from Build a plugin for the team works today. Now imagine it is January. A quote is on its way to a customer. How can you see which price list the amount comes from?

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A skill can follow all its instructions and still give a wrong answer. That happens, for example, when it looks up a price in a price list that has expired.

  A skill is built on your rules: prices, tone, deadlines and procedures. Rules change, but the skill does not until someone fixes it. And an old price looks just as right as a new one. Often you only notice the difference when you open the source.

  So agree on who keeps your skills and plugins up to date, and when. Otherwise, your colleagues use an old version without knowing it, and customers get the wrong prices.

  Three habits keep them up to date:

  - **One person owns it.** The owner fixes the skill and answers questions. If it says "everyone", it means no one.
  - **It is checked when the rules change.** Write down which price lists, agreements and guides the skill is based on. When there is a new price list, a new tone guide or new deadlines, the owner checks the skills that use them. Also set a fixed date, for example the first Monday of every quarter, and run the test tasks again.
  - **Colleagues know where to report mistakes.** One channel or one person. That way, mistakes are fixed in one place instead of going around in circles.

  Write the owner and the date of the last check in the skill's description. Then everyone can see if it is new or old.

  Also clear out what no one uses anymore. Ask the team before you remove something others may depend on.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: hvad mangler
- Hjælp i øvelsen: ingen hints (Hjælp: Selv). Efter to forsøg kan brugeren se hint 3 som løsning.
- Opgave, egen opgave (med pladsholdere): Read the skill description below. Write what is missing to keep it up to date. Then write who should own the skill or template you use for {opgave_1} at your company, and when it should be checked. Write roles, not names.
- Opgave, egen opgave (fallback): Read the skill description below. Write what is missing to keep it up to date. Then write who should own the skill or template you use most at your company, and when it should be checked. Write roles, not names.
- Opgave, eksempel-case (Bølgegrøn Kaffe): In January 2027, Bølgegrøn Kaffe received a quote for extra storage space with 2026 prices. The quote was made with the skill below. What went wrong? Write what is missing, who should step in and when you should check from now on.
- Opgave, rollevariant salg: Read the description below. The whole sales team uses the skill for quotes. Write what is missing and what it could cost if a salesperson sends a quote with the old prices.
- Opgave, rollevariant marketing: The skill below writes newsletters based on the price list and the tone guide. The tone guide was rewritten in December. Write what is missing.
- Opgave, rollevariant økonomi: The skill below prepares invoice data based on the price list. Write what is missing.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): "Skill: Quotes for customers. Used by: everyone in sales and customer service. Based on: Price list 2026 and the tone guide. Created: February 2026. Owner: none. Last checked: no date. Today is January 2027."
- Kriterier:
  1. id: foraeldet | beskrivelse: Points out that the price list is out of date, because it is 2027.
  2. id: ejer | beskrivelse: Points out that no one owns the skill.
  3. id: tjek | beskrivelse: Suggests when or how the skill should be checked from now on, for example when the price list changes or on a fixed date.
- Hint 1: Look at the dates. What is the skill based on, and is it still right today?
- Hint 2: Two things are missing: someone who is responsible, and a time when the skill gets checked.
- Hint 3 (eksempel på god løsning): "It is based on Price list 2026, but it is 2027, so the prices are wrong. The quotes made since the new year need to be checked. No one owns the skill, so no one has noticed. A date for the last check is missing. The sales manager should own it and check it every time there is a new price list, and at least every quarter. Colleagues should know to report mistakes to him."
- Facit (kun lette typer): Missing: an updated price list (2027), an owner, a date for the last check and a fixed time for the next check. A good answer also mentions where colleagues report mistakes. In the marketing variant, it is the tone guide that has changed.
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "It just needs to be updated."

## Miwas afrunding
An owner, a check when the rules change, and one place to report mistakes. Then an old price does not sneak into a quote in January. That was the last lesson in Skills and plugins. The next module is about letting Claude handle a whole task, and we go back to the weeks before Christmas.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Nothing about buttons. The lesson is about habits.
- Kilde til fakta: `specifikationer/claude.md` 5.3. The Nordlys files `prisliste-2026.csv` and `prisliste-2027-udkast.csv`.
