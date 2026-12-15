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
- Med kontekst: Do you remember Share a skill with colleagues, {fornavn}? Your colleagues have your skill and your three lines. Now you make sure it holds up before they find the mistakes for you.
- Fallback: Do you remember Share a skill with colleagues? Your colleagues have your skill and your three lines. Now you make sure it holds up before they find the mistakes for you.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A skill is rarely good the first time. It worked on the task you built it from, but it may not work on the next one.

  Test it, so you find the mistakes before your colleagues do. It takes ten minutes and saves you a lot of fixes later.

  - **Test with three new tasks.** Not the one you built it from. Pick three that look like your everyday work: a short one, a long one and one that is a bit unusual.
  - **Test with one it should not be used for.** A skill for complaints should not answer praise or a question about prices. If it starts anyway, it is missing a limit.
  - **Fix the one step, not everything.** Find the step that went wrong, and write it more precisely. If you fix everything at once, you will not know what helped.

  An example of one step before and after:

  - **Weak:** "Apologize for the delay."
  - **Fixed:** "Apologize for the delay in one sentence. Mention the order number and the new delivery date from the order. Do not promise compensation."

  The test showed that the skill promised a discount. The fixed step says what to include and what it must not do.

  You can also type **/skill-creator** in the message box and ask it to help you test and fix your skill.

  A skill is ready to share when it has handled all three test tasks and declined the fourth.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: ingen hints (Hjælp: Selv). Efter to forsøg kan brugeren se hint 3 som løsning.
- Opgave, egen opgave (med pladsholdere): Take your skill, for example the one for {opgave_1}. Write three test tasks that are different from the one you built it from, and one it should not be used for. Run them in the practice environment. Then fix one step based on what went wrong, and write why. Do not use real customer names or confidential figures in the test tasks.
- Opgave, egen opgave (fallback): Take your skill from Build your first skill. Write three test tasks that are different from the one you built it from, and one it should not be used for. Run them in the practice environment. Then fix one step based on what went wrong, and write why. Do not use real customer names or confidential figures in the test tasks.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim's skill for complaints was built from the complaint from Bølgegrøn Kaffe. Test it on complaints from Fjordlys Møbler and Kragsø Vin and a third one you make up yourself, and on an email it should not answer. Fix one step.
- Opgave, rollevariant salg: Test your skill for follow-up emails on three new meetings: a good one, a bad one and one where the customer has not decided yet. Also test an email it should not answer, for example an invoice. Fix one step.
- Opgave, rollevariant marketing: Test your skill for LinkedIn posts on three new topics and on a topic it should not write about, for example an internal matter. Fix one step.
- Opgave, rollevariant økonomi: Test your skill for budget variances on three new spreadsheets and on one it should not be used for, for example a payroll overview. Fix one step.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): The user's skill from Build your first skill. If the user does not have one, Kim's skill for complaints is used.
- Kriterier:
  1. id: nye_test | beskrivelse: Writes three test tasks that are different from the task the skill was built from.
  2. id: forkert_brug | beskrivelse: Writes at least one task the skill should not be used for.
  3. id: et_trin | beskrivelse: Fixes one specific step and says what went wrong and why the fix helps.
- Hint 1: Which tasks do you get in a normal week that do not look like the first one?
- Hint 2: What happened when the skill got a task it should not handle? And which step should have stopped it?
- Hint 3 (eksempel på god løsning): "Test 1: a complaint about one late pallet from a wine customer. Test 2: a long complaint with three problems at once. Test 3: a complaint in English. Test 4, not for the skill: a customer who praises us. Result: Test 2 promised a discount, and test 4 was answered as a complaint. I change step 1 from 'Read the complaint' to 'Read the email. If it is not a complaint, stop and say so.' And step 3 gets 'Do not promise compensation.'"
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "I tested it on the complaint from Bølgegrøn Kaffe again, and it worked."

## Miwas afrunding
Your skill has handled real tasks and declined the wrong one. That was the last lesson in the skills chain. It is ready for your colleagues.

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
- Med kontekst: Do you remember Install a plugin, {fornavn}? There you got a finished package from someone else. Now you build your own, so a new colleague gets the whole setup with one install.
- Fallback: Do you remember Install a plugin? There you got a finished package from someone else. Now you build your own, so a new colleague gets the whole setup with one install.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A plugin for the team is a package you make yourselves, with the skills and connectors the team uses.

  The point is that a new colleague gets the whole setup with one install instead of building it from scratch. If you are the only one using a skill, you do not need a plugin.

  You do not have to write any files. Here is how:

  - **Open Plugins,** and select **Add**.
  - **Select Create with Claude.** There is also Create a plugin, if you want to put it together yourself.
  - **Describe what it should do:** who it is for, which skills to include and which connectors they should use.
  - **Give it a name that says who it is for.** "Customer Service Nordlys" is better than "My plugin".
  - **Save.** The plugin lives on your own account.

  Give the connectors as little access as possible. If customer service needs to read emails, the plugin should not be able to send them. On the **Permissions** tab, you set each tool to **Always allow, Needs approval, Always ask** or **Blocked**. You learn more about this in "Decide what Claude can do without asking".

  On Team and Enterprise, you can share the plugin with specific people or the whole organization. You practice in the practice copy, so you can take the lesson on any plan.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: The sidebar with Plugins, the Plugins page with the tabs All, Connectors and Skills, the Add menu, the "Create with Claude" chat with three ready-made descriptions and three name suggestions.
- Miwas indledning: Customer service at Nordlys needs one plugin with Kim's skill for complaints, the FAQ skill and the email connector.
- Hjælp: hint efter 2 fejlklik, ingen markering
- Trin:
  1. instruktion: Open the page where skills and connectors are. | mål: Plugins | kvittering: Plugins, skills and connectors are all here. | fejlklik: Projects: Projects gather files for one task. Plugins gather tools. | hint: You were here when you installed a plugin.
  2. instruktion: Make a new plugin. | mål: Add | kvittering: The menu is open. | fejlklik: The Skills tab: It shows your skills. You need to make something new. | hint: The button has the same name as what you want to do with something new.
  3. instruktion: Choose to make it together with Claude. | mål: Create with Claude | kvittering: Claude asks what the plugin should do. | fejlklik: Upload plugin: That is for a plugin that already exists as a file. | hint: Choose the option where Claude helps you.
  4. instruktion: Choose the description that gives the best plugin. | mål: "A plugin for customer service at Nordlys. It should have our skill for answering complaints and our FAQ skill. It should be able to read emails, not send them." | kvittering: It says who it is for, what to include and where the limit is. | fejlklik: "A plugin that can do everything with email, calendar and files": That gives more access than customer service needs. | hint: Choose the one that says who it is for and what it must not do.
  5. instruktion: Choose the plugin's name. | mål: "Customer Service Nordlys" | kvittering: The name says who it is for. | fejlklik: "My plugin": In a month, nobody will know what it is. | hint: Choose the name a new colleague can understand.
  6. instruktion: Save the plugin. | mål: Save | kvittering: The plugin now lives on your account. | fejlklik: Cancel: Then what you made disappears. | hint: You are done and want to keep it.
- Miwas afrunding: The plugin is built with two skills and a connector that can only read.

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint efter 2 forsøg (Hjælp: Støttet)
- Opgave, egen opgave (med pladsholdere): Describe a plugin for your team. You are {rolle}. Write who it is for, which skills and connectors to include, and what the connectors can and cannot do. Do not write names of customers or colleagues.
- Opgave, egen opgave (fallback): Describe a plugin for your team. Write who it is for, which skills and connectors to include, and what the connectors can and cannot do. Do not write names of customers or colleagues.
- Opgave, eksempel-case (Bølgegrøn Kaffe): The complaints from Bølgegrøn Kaffe showed that everyone in customer service answers differently. Describe the plugin Nordlys' customer service should have.
- Opgave, rollevariant salg: Describe a plugin for the sales team with the skills and connectors you use before and after a customer meeting.
- Opgave, rollevariant marketing: Describe a plugin for marketing with the skills and connectors you use for posts and newsletters.
- Opgave, rollevariant økonomi: Describe a plugin for finance with the skills and connectors you use for the month-end close.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): No files.
- Kriterier:
  1. id: hvem | beskrivelse: Says who the plugin is for.
  2. id: indhold | beskrivelse: Mentions at least two things the plugin should contain, for example skills or connectors.
  3. id: mindst_adgang | beskrivelse: Gives the connectors as little access as possible, for example read only, or that anything that sends or changes something must ask first.
- Hint 1: What does the team do every week that a new colleague should be able to do from day one?
- Hint 2: Look at each connector: Does it need to send or change anything, or is it enough that it can read?
- Hint 3 (eksempel på god løsning): "Plugin for customer service. Contents: a skill for answering complaints, a skill for answering from the FAQ and an email connector. The email connector can read and create drafts. Send is set to Always ask. The calendar is not included, because customer service does not use it."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "A plugin with everything we have, so people can choose for themselves."

## Miwas afrunding
The team's workflows in one package, with as little access as possible. Next time, you make sure the plugin does not go out of date.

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
- Med kontekst: Do you remember Build a plugin for the team, {fornavn}? The plugin works today. The question is whether it still works when your rules change.
- Fallback: Do you remember Build a plugin for the team? The plugin works today. The question is whether it still works when your rules change.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): A skill is built on your rules: prices, tone, deadlines and procedures. Rules change, but the skill does not until someone fixes it.

  That is why you need to keep them up to date. Otherwise, your colleagues use an old version without knowing it, and customers get the wrong prices.

  Three habits keep skills and plugins up to date:

  - **One person owns it.** The owner fixes the skill and answers questions. If it says "everyone", it means no one.
  - **It is checked when the rules change.** When there is a new price list, a new tone guide or new deadlines, the owner checks the skills that use them. Also set a fixed date, for example every quarter.
  - **Colleagues know where to report mistakes.** One channel or one person. That way, mistakes are fixed in one place instead of going around in circles.

  Write the owner and the date of the last check in the skill's description. Then everyone can see if it is new or old.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: hvad mangler
- Hjælp i øvelsen: ingen hints (Hjælp: Selv). Efter to forsøg kan brugeren se hint 3 som løsning.
- Opgave, egen opgave (med pladsholdere): Read the skill description below. Write what is missing to keep it up to date. Then write who should own a skill for {opgave_1} at your company, and when it should be checked. Write roles, not names.
- Opgave, egen opgave (fallback): Read the skill description below. Write what is missing to keep it up to date. Then write who should own a skill you use, and when it should be checked. Write roles, not names.
- Opgave, eksempel-case (Bølgegrøn Kaffe): In January 2027, Bølgegrøn Kaffe received a quote for extra storage space with 2026 prices. The quote was made with the skill below. Write what is missing.
- Opgave, rollevariant salg: Read the description below. The whole sales team uses the skill for quotes. Write what is missing.
- Opgave, rollevariant marketing: The skill below writes newsletters based on the price list and the tone guide. The tone guide changed in December. Write what is missing.
- Opgave, rollevariant økonomi: The skill below prepares invoice data based on the price list. Write what is missing.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): "Skill: Quotes for customers. Used by: everyone in sales and customer service. Based on: Price list 2026 and the tone guide. Created: February 2026. Owner: none. Last checked: no date. Today is January 2027."
- Kriterier:
  1. id: foraeldet | beskrivelse: Points out that the price list is out of date, because it is 2027.
  2. id: ejer | beskrivelse: Points out that no one owns the skill.
  3. id: tjek | beskrivelse: Suggests when the skill should be checked, for example when the price list changes or on a fixed date.
- Hint 1: Look at the dates. What is the skill based on, and what is the date today?
- Hint 2: Who should have noticed that the price list was old?
- Hint 3 (eksempel på god løsning): "It is based on Price list 2026, but it is 2027, so the prices are wrong. No one owns it, so no one has noticed. A date for the last check is missing. The sales manager should own it and check it every time there is a new price list, and at least every quarter. Colleagues should know to report mistakes to him."
- Facit (kun lette typer): Missing: an updated price list (2027), an owner, a date for the last check and a fixed time for the next check. A good answer also mentions where colleagues report mistakes. In the marketing variant, it is the tone guide that has changed.
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "It needs a better name."

## Miwas afrunding
An owner, a check when the rules change, and one place to report mistakes. That was the last lesson in Skills and plugins. The next module is about letting Claude handle a whole task.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Nothing about buttons. The lesson is about habits.
- Kilde til fakta: `specifikationer/claude.md` 5.3. The Nordlys files `prisliste-2026.csv` and `prisliste-2027-udkast.csv`.
