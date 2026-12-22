# ChatGPT · Modul 4: Collaboration

*Use ChatGPT together with your team.*

Written from `lektionsskabelon.md` (with the KLIK SELV section), `specifikationer/chatgpt.md` and `pensumkort-data.json`. Draft, December 15, 2026.

| Lesson | Goal type | Format | Help | Chain | Time |
| --- | --- | --- | --- | --- | --- |
| 4.1 Share an answer or a chat | Operation | Text → Try it yourself → Quiz | Shown | ingen | 6 min |
| 4.2 Share a project with your team | Operation | Text → Try it yourself → Quiz | Supported | Projects | 6 min |
| 4.3 Share a skill with colleagues | Phrasing | Text → Text box → Quiz | On your own | Skills | 7 min |

This module is mainly for Business and Enterprise. The sharing lessons are one of the three fixed places in the course that cover data security. Other lessons refer to them by title.

All three lessons build on the old lesson 7.3 "Share your work with colleagues", which has been split into three.

The quiz for each lesson is in `kilde-v2/quiz/chatgpt-modul-4.json`.

---

# Lektion 4.1: Share an answer or a chat

- id: chatgpt-4-1
- Modul: 4 · Collaboration
- Niveau: 3
- Læringsmål (én sætning): You can share a chat with a link, and you know who can open it.
- Rytme: kort
- Plankrav hos OpenAI: All plans.
- Status hos OpenAI: TJEK: who can open a link from a work account. TJEK: where you delete shared links. TJEK: what the button that creates the link is called in English.
- Anslået tid: 6 min
- Opdateret: December 15, 2026
- Måltype: Operation
- Hjælp: Vist
- Kæde: ingen

## Miwas indledning
- Med kontekst: "Can you send me the reply you got for Bølgegrøn Kaffe?" Peter asks, {fornavn}. The chat holds both a reply and everything you wrote to get there. Now you'll learn to share it without sharing more than you want to. It takes about six minutes.
- Fallback: "Can you send me the reply you got for Bølgegrøn Kaffe?" Peter asks. The chat holds both a reply and everything you wrote to get there. Now you'll learn to share it without sharing more than you want to. It takes about six minutes.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): When you share a chat with a link, others can read it as it looked when you shared it. They can't write in your chat.

  Sometimes it's useful for Peter to follow your questions and corrections and see how you got to the answer. Other times, he only needs the answer itself. Then copy it into an email.

  Before you share, think about two things:

  - **What comes with it?** Everything in the chat comes with it, including what you wrote at the start and have forgotten. Go all the way back to the first message, and read the chat the way the recipient will see it. If it contains names, customer data or confidential numbers, skip the link. Copy the answer instead.
  - **Who can see it afterward?** A link can be forwarded. Read who can open it before you create it.

  Add a line about what the recipient should use the chat for. For example: "Peter, here you can see how I got to the reply for Bølgegrøn Kaffe."

  On a work account, an admin decides what can be shared, and with whom. Can't share something? Then it's probably a rule at your company, not an error. Ask IT if you're unsure.

  Delete the link when you're done. Then no one can open it, not even people it was forwarded to. Remember that someone may already have copied the text.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: sidebar with chats, the chat "Reply to Bølgegrøn Kaffe", the share window with text about who can open the link, and the button that creates the link.
- Hjælp: Vist. Highlighting and hints from the start.
- Miwas indledning: Kim wants to show Peter how he got a good reply for Bølgegrøn Kaffe. You share the chat. Check the content and the access before you create the link. I'll give you one thing at a time.
- Trin:
  1. instruktion: Open the chat with the reply to Bølgegrøn Kaffe. | mål: Reply to Bølgegrøn Kaffe | kvittering: Read it through. Everything in here comes with it. | fejlklik: Another chat: Look for the name Bølgegrøn Kaffe. | hint: The chat lights up
  2. instruktion: The chat contains no customer data, so it's fine to share it. Find the place where you share. | mål: Share | kvittering: This is where you create a link to the chat. | fejlklik: The chat's menu → Rename: That gives it a new name. You're looking for Share. | hint: Share lights up
  3. instruktion: Find the text that says who can open the link. | mål: The text about who can open the link | kvittering: Read it. If you're in doubt, don't share. | fejlklik: Create link: First read who can open it. | hint: The text lights up
  4. instruktion: Create the link. | mål: Create link (TJEK the English label) | kvittering: The link is ready for Peter. Delete it when he has seen it. | fejlklik: Close: Then no link is created. | hint: The button lights up
- Miwas afrunding: The link is ready. You checked what Peter and everyone else with the link can read. Remember: Everything in the chat comes with it, and a link can be forwarded.

## Miwas afrunding
Peter got what he asked for, and you know what comes with a link. But on the days you're away, he also needs to be able to find the guidelines and reply to customers on his own. Next time, you'll share a whole project with your team.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Who can open a link from a work account, where shared links are deleted, and the button names. The two questions to ask before sharing don't go out of date.
- Kilde til fakta: First part of the old lesson 7.3 "Share your work with colleagues". No checked source for the details of the sharing feature.

---

# Lektion 4.2: Share a project with your team

- id: chatgpt-4-2
- Modul: 4 · Collaboration
- Niveau: 3
- Læringsmål (én sætning): You can share a project and choose what your colleagues are allowed to do.
- Rytme: kort
- Plankrav hos OpenAI: Business and Enterprise. TJEK. The click-through exercise takes place in the practice copy, so everyone can take the lesson.
- Status hos OpenAI: Sharing with the Share button, inviting by email, group or link, the access levels edit and chat, and the choice between "invited only" and "anyone with the link" were seen on OpenAI's help page about projects, December 14, 2026 (via the specification). TJEK: which plans can share projects today. TJEK: whether colleagues can see each other's chats in the project. TJEK: the exact English names of the button and the two access levels.
- Anslået tid: 6 min
- Opdateret: December 15, 2026
- Måltype: Operation
- Hjælp: Støttet
- Kæde: Projects

## Miwas indledning
- Med kontekst: Do you remember "Keep your work together in a project", {fornavn}? You made a project for complaints from Bølgegrøn Kaffe. Now Peter needs to be able to reply to the customer too. Go through the project before you invite him, so the whole team works from the same files. It takes about six minutes.
- Fallback: Do you remember "Keep your work together in a project"? You made a project for complaints from Bølgegrøn Kaffe. Now Peter needs to be able to reply to the customer too. Go through the project before you invite him, so the whole team works from the same files. It takes about six minutes.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Requires Business or Enterprise. If you're on a different plan, you click through it in the practice copy.

  When you share a project, your colleagues can use the same files and the same instructions as you.

  That's handy when you take turns answering the phone in customer service. When Kim and Peter both reply to Bølgegrøn Kaffe, they look things up in the same guidelines. If the project is only yours, leave it as it is.

  You share with the Share button and invite by email, a group or a link. There are two kinds of access:

  - **Edit the project:** Your colleague can change files and instructions.
  - **Only chat in it:** Your colleague can use the project, but can't change it.

  Let most people only chat. Then one person keeps track of the files.

  Go through the project before you share it:

  - **Can everyone see all the files?** Everyone with access can see them. A payroll overview doesn't belong in a customer project. Remove the files that belong to other tasks.
  - **Who are you inviting?** Choose "invited only" when you can. "Anyone with the link" means the link can be forwarded.
  - **Who can delete?** If someone deletes a file, it's gone for everyone. Agree on who looks after the shared collection.

  Also go through the instructions. Is there anything that only applies to you? Only write things in a shared project that the others are allowed to read.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: sidebar with Projects, the project "Complaints, Bølgegrøn Kaffe" with the Files tab (complaint guidelines, customer service FAQ, tone guide), share window with the invite field, the choice of access and the choice between "invited only" and "anyone with the link".
- Hjælp: Støttet. Hint after 2 wrong clicks, no highlighting.
- Miwas indledning: Peter also needs to reply to complaints from Bølgegrøn Kaffe. Check the project first. Then share it with him, so he can use it, but not change it.
- Trin:
  1. instruktion: Open the project with complaints from Bølgegrøn Kaffe. | mål: Complaints, Bølgegrøn Kaffe | kvittering: That's the project you made. | fejlklik: New chat: That's an ordinary chat. You're looking for the project under Projects. | hint: efter 2 fejlklik: "Projects are in the sidebar."
  2. instruktion: Check that the team is allowed to see all the files. | mål: Files | kvittering: Guidelines, FAQ and tone guide. All of customer service is welcome to see them. | fejlklik: Instructions: That's the text you wrote. You need to check the files. | hint: efter 2 fejlklik: "The files have their own tab in the project."
  3. instruktion: Find the place where you share the project. | mål: Share | kvittering: This is where you invite colleagues. | fejlklik: Add files: That adds more files. You need to share. | hint: efter 2 fejlklik: "Look for Share at the top of the project."
  4. instruktion: Give Peter access to only chat in the project. | mål: Peter Skov → Can chat (TJEK the English label) | kvittering: Peter can use the project, but can't change files or instructions. | fejlklik: Can edit: Then Peter can also change and delete files. He only needs to use the project. | hint: efter 2 fejlklik: "There are two kinds of access. Choose the one that can't change anything."
  5. instruktion: Choose who can open the project. | mål: Invited only | kvittering: Only the people you invited can open it. The project is shared. | fejlklik: Anyone with the link: Then the link can be forwarded to others. | hint: efter 2 fejlklik: "Choose the one that only applies to the people you picked yourself."
- Miwas afrunding: Peter can now use the project without being able to change it. You're still responsible for the files and the instructions.

## Miwas afrunding
The project is shared, and Peter has the same files as you. That completes the chain about projects. Now he just needs to know how you handle a new complaint while the customer is still on the line. Next time, you'll share a skill.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Which plans can share projects, the names of the two access levels, whether colleagues can see each other's chats, and where Share is.
- Kilde til fakta: OpenAI's help page about projects, seen December 14, 2026 (via the specification). Middle part of the old lesson 7.3.

---

# Lektion 4.3: Share a skill with colleagues

- id: chatgpt-4-3
- Modul: 4 · Collaboration
- Niveau: 3
- Læringsmål (én sætning): You can share a skill and tell your colleagues what it does.
- Rytme: standard
- Plankrav hos OpenAI: Business and Enterprise. Anyone can do the exercise on any plan, because the learner writes the message to colleagues.
- Status hos OpenAI: Sharing from the Skills tab via the menu next to the skill, and the choice between sharing with colleagues and adding it to the workspace library, were seen December 14, 2026 (via the specification). TJEK: the English names of the menu items.
- Anslået tid: 7 min
- Opdateret: December 15, 2026
- Måltype: Phrasing
- Hjælp: Selv
- Kæde: Skills

## Miwas indledning
- Med kontekst: A colleague has asked for your skill for {opgave_1}, {fornavn}. What do you write with the link, so your colleague can try it right away? You tried a skill yourself in "Use a skill". Now you'll share your own, and you'll handle that on your own. It takes about seven minutes.
- Fallback: Peter has received your skill for complaint replies. "Do I just paste in the email?" he asks. What do you wish you had written with the link? You tried a skill yourself in "Use a skill". Now you'll share your own, and you'll handle that on your own. It takes about seven minutes.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Requires Business or Enterprise. If you're on a different plan, you can still do the exercise.

  With a shared skill, your colleagues can use the same steps as you, so everyone does the task the same way.

  It's useful when several people take turns replying to complaints or writing quotes. You don't need to share a skill only you use.

  There are two ways to share. Both start on the Skills tab under Plugins, in the menu next to the skill:

  - **Share with colleagues:** You choose who gets it.
  - **Add it to the workspace library:** Everyone in the workspace can find it.

  Consider starting with your own team. Then you get your colleagues' experience before you add it to the library.

  Read the skill through before you share it. Does it contain customer names or confidential numbers, for example from your first example? Remove them. Many people may use the skill, and they can see what it says.

  Imagine Peter opens the link while you're in a meeting. Whether he uses the skill depends on the message you send with it. Write three lines:

  - **What it's for.** One sentence.
  - **What it needs.** What should your colleague give it?
  - **What it can't do.** Where should your colleague take over?

  An example:

  "The skill writes a first draft of replies to complaints from business customers. Give it the customer's message and what happened. It can't promise compensation or give a delivery date. You have to do that yourself."

  Without the three lines, a good skill becomes a link nobody opens. Read the message again: Could Peter get started without calling you?
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: no hints (Selv). Hints 1–3 are used only in "Tag med" and in the review afterward.
- Opgave, egen opgave (med pladsholdere): Take the skill you built for {opgave_1}, or another one you've made. Write the three lines your colleagues get when you share it: what it's for, what it needs, and what it can't do. Don't include names, personal data or confidential numbers.
- Opgave, egen opgave (fallback): Take the skill you built earlier in the course, or another one you've made. Write the three lines your colleagues get when you share it: what it's for, what it needs, and what it can't do. Don't include names, personal data or confidential numbers.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim shares his skill for replies to complaints, which he built after the complaint from Bølgegrøn Kaffe, with Peter and the rest of customer service. Write the three lines his colleagues get, so Peter can get started without asking Kim.
- Opgave, rollevariant salg: You're sharing a skill that writes a first draft of quotes from the price list. Write the three lines for the sales team.
- Opgave, rollevariant marketing: You're sharing a skill that writes LinkedIn posts in Nordlys' tone. Write the three lines for marketing.
- Opgave, rollevariant økonomi: You're sharing a skill that writes a short explanation of deviations from the budget. Write the three lines for the finance team.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): The learner's skill from "Build your first skill" is shown above the message box, if it exists. Otherwise, Kim's skill for complaint replies is shown. For the role variants: `prisliste-2026.csv`, `tone-of-voice-nordlys.md` and Budget 2026.
- Kriterier:
  1. id: til | beskrivelse: Says what the skill is for.
  2. id: input | beskrivelse: Says what the colleague should give it.
  3. id: graenser | beskrivelse: Says what it can't do, or where the colleague needs to take over.
- Hint 1: Picture a colleague who has never heard of the skill. What does she need to know to use it without asking you anything?
- Hint 2: Write three lines that start with "It's for", "Give it" and "It can't".
- Hint 3 (eksempel på god løsning): "It's for a first draft of replies to complaints from business customers. Give it the customer's message and what actually happened. It can't promise compensation or a delivery date. You have to do that yourself, and you need to read the draft before you send it."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Here's the skill I mentioned. Try it."

## Miwas afrunding
Your colleagues now know what the skill can do and what it can't. Peter has tried it. "The reply is good," he says. "But it doesn't say when the customer will hear from us." In the next module, you'll make your skill better with real tasks.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Where you share a skill, the names in the menu, and whether the library is still called the same. The three lines don't go out of date.
- Kilde til fakta: The specification for the ChatGPT course (December 14, 2026). Last part of the old lesson 7.3, whose good message (B) and hints are used as the example and hint 3.

---

# Tag med: Modul 4 · Collaboration

This isn't a lesson. Copy what you can use.

**Before you share anything**
- What comes with it? Read it through the way the recipient will see it.
- Who can see it afterward? A link can be forwarded.
- Can't share? Then it's probably a rule at your company, not an error.

**A chat**
- Everything in the chat comes with it. If it contains names, customer data or confidential numbers, copy the answer instead.
- Delete the link when it's no longer needed.

**A project**
- Let most people only chat. One person keeps track of the files.
- Choose "invited only" when you can.
- Check that everyone is allowed to see all the files. If someone deletes a file, it's gone for everyone.

**A skill: the three lines for your colleagues**
> It's for [task]. Give it [what it needs]. It can't [limit]. You have to do that yourself.
