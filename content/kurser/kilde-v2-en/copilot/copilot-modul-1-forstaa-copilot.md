# Copilot · Modul 1: Understand Copilot

*Find your way around, and set Copilot up for you.*

The module's job: The learner can find Copilot, knows which version they have, and has set it up for themselves. Everything happens in the Copilot app. Written December 15, 2026, based on `specifikationer/copilot.md`, `pensumkort-data.json`, `formatregler.md` and the lesson template. Parts of the old lessons 1.2 and 1.5 (December 9) are reused. Nothing in the module has been tried in a real Copilot account: button names, menus and product names are marked TJEK. English UI names were checked against Microsoft Support on December 15, 2026: New chat, Chats, Rename, Delete, Settings and more, Chat settings, Personalization, Custom instructions, Saved memories, Delete all memories and the + button.

## Overblik

| Lesson | Goal type | Format | Help | License | Time |
| --- | --- | --- | --- | --- | --- |
| 1.1 Find your way around Copilot | Hands-on | Video → Click it yourself → Quiz | Shown | No | 6 min. |
| 1.2 Check which Copilot you have | Hands-on | Video → Click it yourself → Quiz | Shown | No | 6 min. |
| 1.3 Attach a file | Hands-on + writing | Video → Click it yourself → Text box → Quiz | Shown (chain: Files) | No | 10 min. |
| 1.4 Find a file with a slash | Hands-on | Text → Click it yourself → Quiz | Supported (chain: Files) | Partly | 6 min. |
| 1.5 Tell Copilot how to respond | Hands-on + writing | Video → Click it yourself → Text box → Quiz | Shown (chain: Make it your own) | No | 10 min. |
| 1.6 Decide what Copilot remembers | Hands-on | Text → Click it yourself → Quiz | Supported (chain: Make it your own) | No | 6 min. |
| 1.7 See what Copilot can access | Judgment | Video → Easy exercise → Quiz | Shown | No | 7 min. |
| 1.8 Use an image as input | Phrasing | Text → Text box → Quiz | Supported | No | 8 min. |

The quiz for each lesson is in `kilde-v2/quiz/copilot-modul-1.json`.

## Afvigelser og spørgsmål

1. **Video in the module.** The specification says "No video in the module", but the curriculum map and the format rules (Marco 12/14) say that all level 1 lessons have video. I followed the curriculum map: 1.1, 1.2, 1.3, 1.5 and 1.7 have video, and 1.4 and 1.6 have text, because they are Supported in a chain.
2. **1.3 has four click-it-yourself steps, not three.** The format rules require at least four. Step 4 (find the place in the answer where Copilot shows the clause) has been added.
3. **1.2, step 4** is a choice about the learner's own Copilot. All click-it-yourself exercises happen in the learner's own Copilot. The platform must save the answer. "Not sure yet" gives the exercises without a license until the learner changes it.
4. **The context questions** (the three questions about tasks and recipients) are not included here. I assume they happen in Understand AI or during onboarding. Let me know if the Copilot course should also work without them.

---

# Lektion 1.1: Find your way around Copilot

- id: copilot-1-1
- Modul: 1 · Understand Copilot
- Niveau: 1
- Læringsmål (én sætning): You can open Copilot on the web and in the app and find the message box, your chat history and search.
- Rytme: standard
- Måltype: Hands-on
- Hjælp: Vist
- Kæde: ingen
- Licens: No
- Plankrav hos Microsoft: Copilot Chat on your work account. No add-on license needed.
- Status hos Microsoft: Not tried in an account. TJEK: the web address (the PDF mentions copilot.cloud.microsoft), the app's name, and whether the start page is called Home. Microsoft's help pages mention a new start page that brings Chat and Cowork together and is still rolling out. TJEK: the button names New chat, Search, Rename and Pin. Microsoft Support confirms New chat, Chats, "... More" and Rename. TJEK: English UI names Search and Pin not verified.
- Anslået tid: 6 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Welcome, {fornavn}. In the examples, you follow Kim Lund, customer and sales coordinator at Nordlys Logistik. It's Monday morning, and at the top of the inbox is a complaint from Bølgegrøn Kaffe about late deliveries. Kim got help with the last reply in Copilot. But where is that chat? First I'll show you around, and then you find things yourself in your own Copilot. It takes about six minutes.
- Fallback: Welcome. In the examples, you follow Kim Lund, customer and sales coordinator at Nordlys Logistik. It's Monday morning, and at the top of the inbox is a complaint from Bølgegrøn Kaffe about late deliveries. Kim got help with the last reply in Copilot. But where is that chat? First I'll show you around, and then you find things yourself in your own Copilot. It takes about six minutes.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Copilot is Microsoft's AI assistant, and you use it with your work account. You write to it the way you would write to a colleague, and it answers in a chat.

  You use it for the work you already have to do: writing, summarizing, explaining and finding things. That might be a draft of an email, a short summary of a contract or an explanation of a formula in a spreadsheet. The better you know the screen, the faster you get started.

  **Where to find Copilot**

  - **On the web.** Open Copilot in your browser, and sign in with your work account. (TJEK: the web address)
  - **In the app.** Copilot is available as an app on Windows, Mac and your phone.
  - **Inside the apps you use.** Copilot is also in Outlook, Teams, Word, Excel and PowerPoint. That comes in the module Copilot in your apps.

  **Four places on the screen**

  - **The message box.** This is where you write to Copilot.
  - **The conversation.** This is where your questions and Copilot's answers appear. Copilot reads the whole chat when it answers.
  - **Chats.** This is where your old chats are, and where you can search them.
  - **Settings.** This is where you set Copilot up for you. You do that later in the module.

  **Two good habits**

  - **Start a new chat when the topic changes.** That way, the old topic doesn't get mixed into the answer. A complaint about a delivery rarely has anything to do with next week's plan.
  - **Rename and pin the chats you use often.** "Complaint from Bølgegrøn Kaffe" is easier to recognize than "New chat". A pinned chat stays at the top, so you don't have to look for it.

  The buttons move when Microsoft updates Copilot. The names change less often, so look for the name.
- Video, titel: A tour of Copilot
- Video, længde: 1:30
- Video, manuskript: Built from the same screens as the click-it-yourself exercise.
  1. Screen: the Copilot start page with Kim Lund's work account. Speak: "This is Copilot. You use it with your work account, and you write to it the way you would write to a colleague."
  2. Screen: the message box lights up. Speak: "Here is the message box. This is where you start."
  3. Screen: a short chat about a weekly plan. Speak: "The answer appears in the conversation. Copilot reads the whole chat, so if you want to adjust the answer, just keep writing."
  4. Screen: a new, empty chat is started. Speak: "When you change topics, start a new chat. That way, the old topic doesn't get mixed into the answer."
  5. Screen: the Chats list with Kim's old chats. Speak: "Your old chats are listed under Chats. If you can't find one, search for a word from it."
  6. Screen: the chat "Complaint from Bølgegrøn Kaffe" is renamed and pinned. Speak: "Give the chat you use every week a name you recognize, and then pin it. That way, it stays at the top."
  7. Screen: the settings open. Speak: "We'll come back to the settings. That's where you set Copilot up for yourself."
  8. Screen: back on the start page. Speak: "Copilot is also on your phone and inside Outlook, Word and the other apps. It's the same Copilot. Now you try."

## KLIK SELV
- Skærme: the learner's own Copilot with the work account: the start page, the message box, the Chats list with the learner's own chats, the search box, and the chat's "... More" menu with Rename and Pin.
- Miwas indledning: Now you try it yourself in your own Copilot. I'll give you one thing at a time.
- Trin:
  1. instruktion: You're starting a new task. Start a new chat. | mål: New chat (TJEK: the name) | kvittering: A new chat for a new topic. | fejlklik: An old chat: That one belongs to another topic. Find the button that starts a new one. | hint: New chat lights up
  2. instruktion: Find the place where you write to Copilot. | mål: The message box | kvittering: That's the message box. Everything starts here. | fejlklik: Search: That's the search for old chats. You're looking for the box you write in. | hint: The message box lights up
  3. instruktion: You want to find a chat from last week. Open your chat history. | mål: Chats (TJEK: the name and the location) | kvittering: This is where your old chats are, with the newest at the top. | fejlklik: Settings: That's where you set things up. You're looking for your old chats. | hint: Chats lights up
  4. instruktion: Search for one of your own chats using a word you know is in it. If you don't have any chats yet, write a short question in a new chat first. | mål: The search box (TJEK: name and location) | kvittering: There it is. Search finds a word from the chat. | fejlklik: Another chat: Search for a word from the chat you're looking for. | hint: The search box lights up
  5. instruktion: Give the chat a name that says what it's about. | mål: The chat's menu → Rename | kvittering: Now you can see what the chat is about. | fejlklik: Pin: That keeps it at the top, but the name stays the same. You need to rename it. | hint: Rename lights up
  6. instruktion: You use this chat every week. Make sure it stays at the top. | mål: The chat's menu → Pin | kvittering: Pinned. It stays at the top of your chats. | fejlklik: Delete: That removes the chat. You want it at the top, not gone. | hint: Pin lights up
- Miwas afrunding: You found everything. Next time you need the chat, it's at the top.

## Miwas afrunding
Now you can find your way around Copilot. In the chat, you can find a draft. The sent email shows what the customer was actually told. Can your Copilot find that too? It depends on which Copilot you have, and you'll check that next time.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The web address, the app's name, the start page (the new start page that brings Chat and Cowork together is rolling out), and the names of New chat, Chats, Rename and Pin. The video mentions only names, not locations.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 1.1 (December 14, 2026). Not tried in an account. English UI names: Microsoft Support, "How Microsoft Copilot Chat history works".

---

# Lektion 1.2: Check which Copilot you have

- id: copilot-1-2
- Modul: 1 · Understand Copilot
- Niveau: 1
- Læringsmål (én sætning): You know whether you have Copilot Chat or the add-on license, and that you are signed in with your work account.
- Rytme: standard
- Måltype: Hands-on
- Hjælp: Vist
- Kæde: ingen
- Licens: No
- Plankrav hos Microsoft: Copilot Chat on your work account. No add-on license needed.
- Status hos Microsoft: Not tried in an account. TJEK: the product names (the PDF from December 14 calls them "Microsoft Copilot Chat" and "Microsoft Copilot (formerly Microsoft 365 Copilot)"), where in the app you see your license, whether there is a Work/Web toggle, what the data protection badge is called (Microsoft describes a green shield for enterprise data protection), and the limit of 2,000 users for Copilot in Word, Excel and PowerPoint.
- Anslået tid: 6 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Your colleague can ask Copilot to find an old email, {fornavn}. You may have to find the email yourself first. The difference may be in your licenses. Once you know which Copilot you have, I'll give you the exercises that fit it. It takes about six minutes.
- Fallback: Your colleague can ask Copilot to find an old email. You may have to find the email yourself first. The difference may be in your licenses. Once you know which Copilot you have, I'll give you the exercises that fit it. It takes about six minutes.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Copilot comes in two versions at work: Copilot Chat and Copilot with an add-on license. Both can write, summarize and explain.

  The difference is what Copilot can access. Once you know which one you have, you also know which tasks you can give it.

  - **Copilot Chat** comes with Microsoft 365 at no extra license cost. It answers based on the web and what you give it yourself, such as a file you attach.
  - **Copilot with a license** can also find things in your emails, meetings, chats and files. Then you can ask, for example: "What did we agree with Bølgegrøn Kaffe?" Your company pays for the license.

  | What you can do | Without a license | With a license |
  | --- | --- | --- |
  | Write, summarize and explain | Yes | Yes |
  | Use a file you attach yourself | Yes | Yes |
  | Find things in your emails, meetings and files | No | Yes |
  | Cowork, Researcher and Analyst | No | Yes |
  | Copilot in Teams meetings | No | Yes |
  | Scheduled tasks | No | Yes |

  **How to see which one you have**

  - **Look in the account menu.** It shows which account you're signed in with. (TJEK: whether the license is shown there too)
  - **Test it.** Ask Copilot to summarize your emails from yesterday. If it can, you have a license.
  - **Ask IT.** That's the surest way.

  **Check that you're on your work account**

  There is also a personal Copilot that people use with a personal Microsoft account. It doesn't belong at work. On your work account, Copilot shows a badge that says your data is protected. If you can't see the badge, check which account you're signed in with.

  Every lesson in the course says whether it needs a license. If you don't have a license, you get an exercise you can do without one.
- Video, titel: Two versions of Copilot
- Video, længde: 1:40
- Video, manuskript: Built from the same screens as the click-it-yourself exercise.
  1. Screen: two Copilot screens side by side, identical except for the label "With a license". Speak: "At work, Copilot comes in two versions. They look alike, but they can't access the same things."
  2. Screen: Copilot Chat with an attached file. Speak: "Copilot Chat comes with Microsoft 365. It answers based on the web and what you give it yourself, such as a file you attach."
  3. Screen: Copilot with a license answering "What do I need to reply to in my inbox?". Speak: "With a license, Copilot can also find things in your emails, meetings and files. Then it can tell you what you need to reply to today."
  4. Screen: the account menu opens and shows kim@nordlys.example. Speak: "Start by checking who you're signed in as. It should be your work account."
  5. Screen: the data protection badge lights up. Speak: "On your work account, Copilot shows a badge that says your data is protected. We'll come back to that at the end of the module."
  6. Screen: Miwa asks "With or without a license?". Speak: "Finally, you tell me what you have. Then you get the exercises that fit. If you're not sure, ask IT."

## KLIK SELV
- Skærme: the learner's own Copilot with the account menu open, showing which account the learner is signed in with. The data protection badge. A choice with three answers, which is saved on the platform.
- Miwas indledning: Now you check your account in your own Copilot. At the end, you tell me which version you have.
- Trin:
  1. instruktion: Find out who you're signed in as. Open the account menu. | mål: The account menu with your name (TJEK: location and name) | kvittering: This shows which account you're using. | fejlklik: Settings: That's where you set Copilot up. You're looking for your account. | hint: Kim Lund lights up
  2. instruktion: Check that you're signed in with your work email. If you're signed in with a personal account, switch to your work account. | mål: Your work email in the account menu | kvittering: Correct. That's your work account. | fejlklik: The personal account: That one is your personal account. For work, you use the account with your company's name. | hint: Your work email lights up
  3. instruktion: Find the badge that shows your data is protected. | mål: The data protection badge (TJEK: what it's called and where it appears) | kvittering: That badge means you're on your work account. | fejlklik: The account menu again: You've already chosen the account. The badge is next to the chat. | hint: The badge lights up
  4. instruktion: Do you have a license? Choose the answer that fits. | mål: Ét af tre svar: "With a license", "Without a license", "Not sure yet". All three are correct and are saved. | kvittering: With a license: Then you get the full exercises. Without a license: Then you get an exercise you can do without one when a lesson needs a license. Not sure yet: Then you start with the exercises without a license. Ask IT, and change it on your profile. | fejlklik: ingen | hint: ingen
- Miwas afrunding: Good. You're on your work account, and I'll use your answer to choose the exercises that fit your Copilot.

## Miwas afrunding
Now you know which Copilot you have and what it can access. Whichever version you have, you can choose the file Copilot should read yourself. Next time, you'll attach a file and ask about it.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The product names (renamed in 2026), where the license is shown, the data protection badge, and which features need a license. The limit of 2,000 users for Copilot in Word, Excel and PowerPoint is not mentioned in the text because it hasn't been confirmed.
- Kilde til fakta: `specifikationer/copilot.md`, "To udgaver af Copilot" (Two versions of Copilot) and lesson 1.2. The test with yesterday's emails is reused from the old lesson 1.2 (December 9, 2026). Not tried in an account.
- Platformen: the answer in step 4 is saved and decides whether the learner gets the main exercise or the alternative in lessons that need a license. The learner must be able to change it on their profile.

---

# Lektion 1.3: Attach a file

- id: copilot-1-3
- Modul: 1 · Understand Copilot
- Niveau: 1
- Læringsmål (én sætning): You can attach a file and ask a question about it.
- Rytme: dobbelt øvelse
- Måltype: Hands-on + writing
- Hjælp: Vist
- Kæde: Files
- Licens: No
- Plankrav hos Microsoft: Copilot Chat on your work account. No add-on license needed.
- Status hos Microsoft: Not tried in an account. TJEK: which file types and how large files Copilot can read, whether an attached file is saved in OneDrive (Microsoft Support says uploaded files are stored in the user's OneDrive for work or school), whether an attached file only applies to the chat it's attached in, and what the attach button is called (Microsoft Support describes a + button in the chat box). TJEK: English UI name of the attach button not verified beyond "+".
- Anslået tid: 10 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Bølgegrøn Kaffe also wants to return some goods, {fornavn}. Before Kim tells them what it costs, I'd like to see where the fee is in the contract. I'll show you that in the video. Afterward, you'll attach a file yourself and ask about it, the way you'd ask a colleague who has read it. It takes about ten minutes.
- Fallback: Bølgegrøn Kaffe also wants to return some goods. Before Kim tells them what it costs, I'd like to see where the fee is in the contract. I'll show you that in the video. Afterward, you'll attach a file yourself and ask about it, the way you'd ask a colleague who has read it. It takes about ten minutes.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): When you attach a file, you give Copilot a document to read before it answers. It can be a contract, meeting notes or a spreadsheet.

  It's for questions where the answer is in a file you have. That way, you and Copilot have the same text in front of you, and Copilot works from your documents instead of guessing from the web.

  **How to do it**

  - **Attach the file.** Use the attach button in the message box, and choose the file on your computer.
  - **Ask the way you'd ask a colleague.** "What does the contract say about return fees?" is better than "Read this".
  - **Ask where it says so.** Add "and tell me where in the file it says that". Then you can look it up and check.

  **What Copilot reads well and poorly**

  - **Well:** plain text and spreadsheets with clear headings.
  - **Poorly:** scanned pages and messy spreadsheets without headings. If you get a strange answer, check whether the file is easy to read.

  Always check one answer in the file itself. One word can change the whole answer to the customer. You learned how to check an answer in Find the mistakes in an AI answer.

  Assume the file only applies to the chat you attached it in. In a new chat, attach it again.

  Only attach files you're allowed to share. What Copilot can access and what you're allowed to share comes in See what Copilot can access.
- Video, titel: Give Copilot a file
- Video, længde: 1:30
- Video, manuskript: Built from the same screens as the click-it-yourself exercise.
  1. Screen: an empty chat. Speak: "When the answer is in a document you have, give Copilot the document."
  2. Screen: the attach button lights up, and Nordlys' standard contract is selected. Speak: "Attach the file. Here it's Nordlys' standard contract."
  3. Screen: the question "What does the contract say about return fees? Tell me where in the contract it says that." is typed. Speak: "Ask the way you'd ask a colleague who has read it. And ask where in the file it says so."
  4. Screen: the answer with DKK 18 per return and a reference to section 7. Speak: "Now you get both the answer and where it is. Then you can look it up and check it."
  5. Screen: the contract opened at section 7. Speak: "Always check one answer in the file itself. Here it matches."
  6. Screen: a crooked scanned document next to a clean text file. Speak: "Copilot reads text and tidy spreadsheets well. It reads scanned pages and messy spreadsheets poorly."
  7. Teaser (8 sec.). Screen: an empty message box with the cursor. No file attached. Speak: "Next time, you start here in the message box, and you don't have to fetch the file yourself."

## KLIK SELV
- Skærme: the learner's own Copilot: an empty chat, the attach button, the file picker on the learner's computer, the learner's own question in the message box, and an answer with a reference.
- Miwas indledning: Find a file on your computer that you're allowed to share and that has no personal data. You'll attach it now. Afterward, you'll ask more questions.
- Trin:
  1. instruktion: Find the button you use to attach a file. | mål: The attach button in the message box (TJEK: name and icon) | kvittering: This is where you attach files. | fejlklik: The microphone: That's for speaking. You're looking for the button for files. | hint: The attach button lights up
  2. instruktion: Attach a file from your computer. Don't use a file with names, customer details or other personal data. | mål: One of your own files | kvittering: The file is attached. You can see it in the message box. | fejlklik: A file with personal data: Choose a file without names and customer details. | hint: The file picker lights up
  3. instruktion: Ask a question about the file, and end with: "Tell me where in the file it says that." Send it. | mål: Send | kvittering: Copilot answers based on the file. | fejlklik: The attach button: The file is already attached. Now send the question. | hint: Send lights up
  4. instruktion: Find the place in the answer where Copilot says where it says so. | mål: The reference in the answer, such as a section or a page | kvittering: Now you can look it up in the file and check. | fejlklik: The answer itself: You're looking for where in the file it says so. | hint: The reference lights up
- Miwas afrunding: Now you have a place to look it up. Read it yourself before you use the answer. Now try it with your own questions.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Choose a document you use for {opgave_1}, such as a guide, an agreement or meeting notes. It must not contain names, customer details or confidential figures. Attach it, and ask two questions about the content. In at least one of them, ask Copilot to show where the answer is. Look it up, and finally write whether the answer was correct.
- Opgave, egen opgave (fallback): Choose a document from your work, such as a guide, an agreement or meeting notes. It must not contain names, customer details or confidential figures. Attach it, and ask two questions about the content. In at least one of them, ask Copilot to show where the answer is. Look it up, and finally write whether the answer was correct.
- Opgave, eksempel-case (Bølgegrøn Kaffe): You are Kim Lund at Nordlys Logistik. Bølgegrøn Kaffe wants to return some goods and asks what it costs. You don't have Nordlys' contract, so use some terms and conditions you're allowed to share, for example from an online store you shop at. Attach them, and ask a question that gets you both the rule about returns and the section or paragraph to look up. Ask one more question about the file too. Finally, write whether the answer was correct.
- Opgave, rollevariant salg: Attach a product description or your standard terms without customer names. Ask what a customer needs to know about delivery, and ask where it says so. Finally, write whether the answer was correct.
- Opgave, rollevariant marketing: Attach your tone of voice guide or a campaign brief without names. Ask what it says about the tone toward new customers, and ask where it says so. Finally, write whether the answer was correct.
- Opgave, rollevariant økonomi: Attach an internal guide, for example on travel expense claims, without names or amounts from real people. Ask what the deadline is, and ask where it says so. Finally, write whether the answer was correct.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): None. The learner attaches their own file in their own Copilot. The example in hint 3 is based on Nordlys' standard contract, section 7(2): DKK 18.00 per return.
- Kriterier:
  1. id: vedhaefter | beskrivelse: Attaches a file in the chat.
  2. id: konkret | beskrivelse: Asks a specific question about the content, not just "read this".
  3. id: hvor | beskrivelse: Asks where in the file the answer is.
  4. id: tjekker | beskrivelse: Writes that they checked one answer in the file, and whether it was correct.
- Hint 1: What would you ask a colleague who had just read the document?
- Hint 2: Write the question, and end with: "Tell me where in the document it says that." Then look up the place Copilot mentions.
- Hint 3 (eksempel på god løsning): Attaches a standard contract. First message: "What does the contract say about return fees? Tell me where in the contract it says that." Second message: "How quickly does the customer have to complain about a return fee?" Last message: "I checked section 7. The fee is DKK 18 per return, and that's correct."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: Attaches the contract and writes "What is the file about?" No follow-up.

## Miwas afrunding
Now you can give Copilot a file and get an answer that says where it found it. The contract was ready. A budget is trickier: Which of the three copies in your Downloads folder is the newest? Next time, you'll let Copilot find the file where it's stored.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The attach button, file types and size limits, and whether attached files are saved in OneDrive. The text mentions no limits.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 1.3. The figures in hint 3 come from Nordlys' standard contract, section 7. Not tried in an account.

---

# Lektion 1.4: Find a file with a slash

- id: copilot-1-4
- Modul: 1 · Understand Copilot
- Niveau: 1
- Læringsmål (én sætning): You can refer to a file, an email, a meeting or a person by typing a slash in the message box.
- Rytme: kort
- Måltype: Hands-on
- Hjælp: Støttet
- Kæde: Files
- Licens: Partly. Files and emails in your organization need a license.
- Plankrav hos Microsoft: Partly. Referring to files, emails, meetings and people in your organization needs an add-on license. Without a license, the learner reads through the steps and attaches the file themselves, as in Attach a file.
- Status hos Microsoft: Not tried in an account. TJEK: what the slash can find without a license, and what the list is called. TJEK: English UI name of the list not verified.
- Anslået tid: 6 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: The finance department has just updated Budget 2026, {fornavn}. That means the copy in your Downloads folder is out of date. In Attach a file, you fetched the file from your computer yourself. Now you let Copilot find the file your colleagues are working in. It takes about six minutes.
- Fallback: The finance department has just updated Budget 2026. That means the copy in your Downloads folder is out of date. In Attach a file, you fetched the file from your computer yourself. Now you let Copilot find the file your colleagues are working in. It takes about six minutes.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Type a slash in the message box. Copilot then shows a list of files, emails, meetings and people. Choose what you want Copilot to base the answer on.

  It's especially useful when several people work in the same file. You save the trip to your computer, and you don't have to guess which copy is the newest.

  **How to do it**

  - **Type a slash** (/) in the message box.
  - **Type a few letters** of the file's name, and choose from the list.
  - **Keep typing your question,** and send it.

  **Attach or refer?**

  - **If you attach a copy,** Copilot gets the file as it looked when you fetched it.
  - **If you refer to the shared file,** Copilot finds the file where it's stored and uses the version that's there now.
  - **Refer to files that get updated,** such as a budget, a price list or a staff schedule. If several files have the same name, check where the file is stored.

  **Copilot only finds what you have access to yourself.** If you don't have access to a file, it won't be on the list. But if a confidential folder is shared too widely, it can show up. You'll look at that more closely in Check who can see your files.

  Without a license, you can't refer to files and emails in your organization. Then you attach the file yourself, as you learned in Attach a file. (TJEK: what the slash can do without a license)
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: the learner's own Copilot: an empty chat, the message box, the list that appears after a slash (files, emails, meetings and people), the learner's own question and an answer.
- Hjælp: Støttet. Ingen markering. Hint først efter to fejlklik.
- Miwas indledning: Refer to one of your own files without fetching it yourself. If you don't have a license, read through the steps, and check them off.
- Trin:
  1. instruktion: Get ready to write to Copilot. | mål: The message box | kvittering: You're in the message box. | fejlklik: The attach button: You use that when you fetch the file yourself. Now Copilot should find it. | hint: The message box lights up after two wrong clicks
  2. instruktion: Bring up the list of files, emails and meetings. | mål: The / key (slash) | kvittering: The list is open. This is what you have access to. | fejlklik: @: That's not the character we use here. Try the slash. (TJEK: whether @ also works) | hint: The slash key lights up after two wrong clicks
  3. instruktion: Type a few letters of the name of a file you have access to yourself, such as a budget or a price list that gets updated. Choose it from the list. | mål: One of your own files on the list | kvittering: The file is selected. Copilot uses the version that's there now. | fejlklik: An email or a meeting: You're looking for a file. | hint: The list lights up after two wrong clicks
  4. instruktion: Write a question about the file, such as "What are the three most important figures in the file?", and send it. | mål: Send | kvittering: Copilot answers based on the file as it is now. | fejlklik: The file on the list again: The file is already selected. Send the question. | hint: Send lights up after two wrong clicks
- Miwas afrunding: You referred to the file where it's stored. That way, you get answers based on the version your colleagues are working in.

## Alternativ uden licens
- Øvelse: The learner reads through the steps and checks them off.
- Miwa siger: Without a license, you can't refer to files in your organization. Read through the steps so you know how it works. In your own Copilot, you attach the file yourself, as in Attach a file.

## Miwas afrunding
Now you can both attach a copy and refer to the shared file. Next time, you'll save what you'd otherwise write to Copilot again and again, so it answers the way you want.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): What the slash can find with and without a license, and what the list is called.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 1.4. Not tried in an account.

---

# Lektion 1.5: Tell Copilot how to respond

- id: copilot-1-5
- Modul: 1 · Understand Copilot
- Niveau: 1
- Læringsmål (én sætning): You have written custom instructions that apply in all new chats.
- Rytme: dobbelt øvelse
- Måltype: Hands-on + writing
- Hjælp: Vist
- Kæde: Make it your own
- Licens: No. TJEK
- Plankrav hos Microsoft: Copilot Chat on your work account (TJEK: that the feature is available without a license).
- Status hos Microsoft: Not tried in an account. TJEK: where the instructions box is, and whether IT can turn it off. Microsoft Support confirms the path "... Settings and more" → Chat settings → Personalization → Custom instructions → Edit instructions.
- Anslået tid: 10 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: You work as {rolle} and mostly write to {modtagere}, {fornavn}. If you often end up writing "make it a bit shorter", it's worth saving that message as a custom instruction. Now you'll write it once, and it applies in all new chats. It takes about ten minutes.
- Fallback: If you often end up writing "make it a bit shorter", it's worth saving that message as a custom instruction. Now you'll write it once, and it applies in all new chats. It takes about ten minutes.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Your custom instructions are a short text that Copilot reads before it answers in every new chat. You write them once in the settings.

  They're for the things you'd otherwise write again and again: who you are and how you want the answer. At Nordlys, Kim wants short answers in English, whether it's about a complaint or a question about prices. That way, every chat starts in a better place.

  **Say two things**

  - **Who you are:** your role, your industry, and who you usually write to.
  - **How Copilot should answer:** language, tone, length and format.

  **What doesn't belong here**

  - **Things that only apply to one task.** Write those in the chat.
  - **Names and customer details.** The instructions apply to all chats, including the ones that aren't about that customer.
  - **Long sets of rules.** Five to ten lines is enough.

  **An example**

  "I'm a customer and sales coordinator at a logistics company. I mostly write to customers and to colleagues in operations. Answer in English. Keep it short and friendly, with no jargon. Use bullet points when there are more than three items. If you're missing something, ask before you answer."

  **Test them.** Save the instructions, start a new chat, and ask an ordinary question. Does the answer sound the way you asked? If not, change one line at a time, so you can see what makes a difference.

  You learned how a good prompt is built in Write your first good prompt. The instructions are the part that keeps coming back.
- Video, titel: Set Copilot up for you
- Video, længde: 1:40
- Video, manuskript: Built from the same screens as the click-it-yourself exercise.
  1. Screen: two chats side by side. In one, Kim types "I'm a customer coordinator, answer briefly in English …" before the question. Speak: "Do you write the same thing at the start of every chat? Who you are and how you want the answer?"
  2. Screen: the settings open, and Personalization appears. Speak: "Then write it once. Copilot has a box for your custom instructions in the settings."
  3. Screen: the box with Kim's five lines. Speak: "Say two things: who you are and how Copilot should answer. Five to ten lines is enough."
  4. Screen: a line with a customer name is crossed out. Speak: "Don't write names, customer details or things that only apply to one task. The instructions apply to all your chats."
  5. Screen: Save, then a new chat with a short, friendly answer in bullet points. Speak: "Save, start a new chat, and test it. If the answer sounds the way you asked, you're done."
  6. Teaser (8 sec.). Screen: the settings again, with another option next to the instructions. Speak: "Copilot also remembers things about you that you didn't write yourself. Next time, we start here in the settings."

## KLIK SELV
- Skærme: the learner's own Copilot, the settings, Personalization with the Custom instructions box, Save, and a new chat with an answer that follows the instructions.
- Sammenhæng: Steps 1–3 come before the free task and end in the box. Step 4 comes after the free task.
- Miwas indledning: First, find the place where your instructions go. Then you write them.
- Trin:
  1. instruktion: Open the settings. | mål: Settings and more → Chat settings (TJEK: name and location) | kvittering: This is where you set Copilot up. | fejlklik: Chats: Those are your old chats. You're looking for the settings. | hint: Settings and more lights up
  2. instruktion: Find the place where you make Copilot personal. | mål: Personalization | kvittering: This is it. | fejlklik: Account: That's about who you're signed in as. You're looking for how Copilot should answer you. | hint: Personalization lights up
  3. instruktion: Click in the box where you tell Copilot how to answer. | mål: Custom instructions → Edit instructions | kvittering: This is where you write. Now it's your turn. | fejlklik: Saved memories: Copilot builds that up itself. You're looking for the box you write in yourself. | hint: Custom instructions lights up
  4. instruktion: (After the free task.) Save your instructions, and start a new chat to test them. | mål: Save → New chat | kvittering: Saved. Ask an ordinary question, and see if the answer sounds the way you asked. | fejlklik: An old chat: The instructions apply to new chats. Start a new one. | hint: Save lights up, then New chat
- Miwas afrunding: Your instructions now apply in all new chats.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Write your own custom instructions for Copilot. You work as {rolle} and mostly write to {modtagere}. Say who you are and how Copilot should answer: language, tone, length and format. Ten lines or fewer, and no names, customer details or things that only apply to one task.
- Opgave, egen opgave (fallback): Write your own custom instructions for Copilot. Say who you are, who you mostly write to, and how Copilot should answer: language, tone, length and format. Ten lines or fewer, and no names, customer details or things that only apply to one task.
- Opgave, eksempel-case (Bølgegrøn Kaffe): You are Kim Lund, customer and sales coordinator at Nordlys Logistik. Write your custom instructions. You mostly write to business customers, for example about a complaint over a late delivery, and to colleagues in operations. Keep it to ten lines or fewer, and don't write any customer names.
- Opgave, rollevariant salg: Write instructions for a salesperson who writes quotes and follow-ups to buyers. Say how Copilot should answer, such as short emails with a clear next step. No customer names.
- Opgave, rollevariant marketing: Write instructions for a marketing coordinator who writes social media posts and newsletters. Say how Copilot should answer, such as in your brand's tone and with several options to choose from. No customer names.
- Opgave, rollevariant økonomi: Write instructions for a finance manager who writes memos to management. Say how Copilot should answer, such as with figures in tables and the calculation shown. No amounts or customer names.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): The answer is written in the Custom instructions box in the learner's own Copilot, after step 3 of the click-it-yourself exercise.
- Kriterier:
  1. id: hvem | beskrivelse: Says who the learner is: their role, industry or who they write to.
  2. id: hvordan | beskrivelse: Says how Copilot should answer: language, tone, length or format.
  3. id: intet_privat | beskrivelse: Doesn't contain names, customer details or anything that only applies to one task. | skal: ja
  4. id: kort | beskrivelse: Is ten lines or fewer.
- Hint 1: What do you often tell Copilot that you'd rather not have to repeat?
- Hint 2: Two lines about who you are and who you write to. Three about how it should answer. Remove anything that's only about one customer.
- Hint 3 (eksempel på god løsning): "I'm a customer and sales coordinator at a logistics company. I mostly write to business customers and to colleagues in operations. Answer in English. Keep it short, and use bullet points when there are more than three items. Be friendly and direct, with no jargon. If you're unsure about something, say so instead of guessing."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Be good. Reply to the email from Bølgegrøn Kaffe about yesterday's delay." (Names a customer and only applies to one task.)

## Miwas afrunding
Now Copilot answers you the way you want from the first message. You know exactly what you wrote in the instructions yourself. But where do the rest of Copilot's ideas about your work come from? Next time, you'll look at what Copilot remembers about you on its own.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Where the box is and what it's called, whether it's available without a license, and whether IT can turn it off.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 1.5. Model: the ChatGPT lesson "Skriv dine faste instruktioner" (Write your custom instructions). Not tried in an account. English UI names: Microsoft Support, "Customize how Microsoft Copilot responds to you".

---

# Lektion 1.6: Decide what Copilot remembers

- id: copilot-1-6
- Modul: 1 · Understand Copilot
- Niveau: 1
- Læringsmål (én sætning): You can see, correct and delete what Copilot has remembered about you.
- Rytme: kort
- Måltype: Hands-on
- Hjælp: Støttet
- Kæde: Make it your own
- Licens: No
- Plankrav hos Microsoft: Copilot Chat on your work account. No add-on license needed.
- Status hos Microsoft: Not tried in an account. TJEK: whether you can turn it off for a single chat, and whether details can be corrected or only deleted. Microsoft Support confirms the path "... Settings and more" → Chat settings → Personalization → Saved memories → Manage saved memories, with Delete next to each memory and a Delete all memories button. TJEK: English name of the confirm button not verified.
- Anslået tid: 6 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: You helped a colleague with a single task, {fornavn}. Now the answers suddenly sound as if you've changed departments. Where would you look first? In Tell Copilot how to respond, you wrote your instructions yourself. Now you'll look at what Copilot has remembered about you on its own. It takes about six minutes.
- Fallback: You helped a colleague with a single task. Now the answers suddenly sound as if you've changed departments. Where would you look first? In Tell Copilot how to respond, you wrote your instructions yourself. Now you'll look at what Copilot has remembered about you on its own. It takes about six minutes.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): What Copilot remembers are small details about you that it saves on its own while you work together. For example, that you write in English or that you work with customers in logistics.

  That way, you don't have to repeat yourself: Copilot uses these details in new chats. But a single task can also give it a skewed picture of your workday.

  **The difference between the two**

  - **Custom instructions** are something you write yourself. You decide every word.
  - **Saved memories** are something Copilot builds up on its own from your chats.

  **It can go wrong.** If you help a colleague in sales just once, Copilot may start to think you work in sales yourself. Then the answers sound as if you've changed departments.

  **How to keep track of it**

  - **Look at the list** in the settings. It shows everything Copilot remembers about you.
  - **Delete what's wrong.** It only takes a moment.
  - **Look through the list** now and then, especially when the answers suddenly seem off.

  Don't write anything to Copilot that you don't want it to remember. This applies especially to information about other people.

  The feature is on by default. IT can turn it off for the whole company. If you can't find the list, ask IT whether it has been turned off.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: the settings in the learner's own Copilot, the learner's own list of saved memories, Delete and a confirmation.
- Hjælp: Støttet. Ingen markering. Hint først efter to fejlklik.
- Miwas indledning: See what your own Copilot has remembered about you, and delete what doesn't fit. If you can't find the list, IT may have turned it off.
- Trin:
  1. instruktion: Open the settings. | mål: Settings and more → Chat settings | kvittering: You're in the settings. | fejlklik: Chats: Those are your old chats. You're looking for the settings. | hint: Settings and more lights up after two wrong clicks
  2. instruktion: Find the list of what Copilot remembers about you. | mål: Personalization → Saved memories → Manage saved memories (TJEK: name and location) | kvittering: This is everything Copilot remembers about you. | fejlklik: Custom instructions: That's what you wrote yourself. You're looking for what Copilot has saved on its own. | hint: Manage saved memories lights up after two wrong clicks
  3. instruktion: Read through the list. Find a detail that's wrong or that you don't want Copilot to remember. If the list is empty or everything is correct, just check this step off. | mål: A detail in the list | kvittering: Good. That's the one you'll delete now. | fejlklik: A correct detail: That one is right. Read the list again. | hint: The list lights up after two wrong clicks
  4. instruktion: Delete the detail. If there's nothing to delete, just check this step off. | mål: Delete next to the detail | kvittering: Copilot asks if you're sure. | fejlklik: Delete all memories: That also removes the details that are right. Delete only the wrong one. | hint: Delete next to the detail lights up after two wrong clicks
  5. instruktion: Confirm. | mål: Confirm (TJEK: the button's name) | kvittering: Gone. Copilot won't use it in new chats. | fejlklik: Cancel: Then the detail stays. | hint: Confirm lights up after two wrong clicks
- Miwas afrunding: Good. The wrong detail is gone, and the ones that are right are still there. Look through the list now and then.

## Miwas afrunding
Now you decide what Copilot remembers about you. But what can it find on its own? Can Copilot fetch a file from another department if someone has shared it with you? Next time, you'll look at what Copilot can access and what you're allowed to share with it.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Where the list is, what it's called, whether you can correct a detail or only delete it, and whether you can turn it off for one chat.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 1.6. Not tried in an account. English UI names: Microsoft Support, "Manage memory in Microsoft Copilot".

---

# Lektion 1.7: See what Copilot can access

- id: copilot-1-7
- Modul: 1 · Understand Copilot
- Niveau: 1
- Læringsmål (én sætning): You know what Copilot can reach, that work data is protected on your work account, and that you may therefore share work files when your company's policy says yes.
- Rytme: kort
- Måltype: Judgment
- Hjælp: Vist
- Kæde: ingen
- Licens: No
- Plankrav hos Microsoft: Applies to the work account, also without an add-on license.
- Status hos Microsoft: Not tried in an account. TJEK: the exact wording of Microsoft's description of data protection, and what the badge is called (Microsoft describes a green shield for enterprise data protection). The lesson must be reviewed by a lawyer before it is published.
- Anslået tid: 7 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: You can open the customer's contract, {fornavn}. But are you also allowed to give it to Copilot? Many people don't dare. Now you'll learn the three things that decide what you're allowed to do, so you can use Copilot for {opgave_1} without any doubt. It takes about seven minutes.
- Fallback: You can open the customer's contract. But are you also allowed to give it to Copilot? Many people don't dare. Now you'll learn the three things that decide what you're allowed to do, so you can use Copilot without any doubt. It takes about seven minutes.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Copilot can access the same things you can and nothing more. On your work account, your data stays within your company.

  This is worth knowing, because many people keep their work files away from Copilot out of fear. When you know the rules, you can use it for what it does best: your own work.

  **Three things you need to know**

  - **Copilot can access what you can access.** If you can't open a file, Copilot can't use it either.
  - **On your work account, your data stays within your company.** It isn't used to train Microsoft's models. This applies to the work account, also without an add-on license.
  - **That's why you may share work files with Copilot on your work account** when your own AI policy says yes.

  **The personal Copilot is something else.** If you sign in with a personal Microsoft account, the protection doesn't apply. Never use it for work files, not even when you work from home.

  **Check the badge.** On your work account, Copilot shows a badge that says your data is protected. If you can't see it, check which account you're signed in with. You did that in Check which Copilot you have.

  **The policy decides.** Data being protected doesn't mean everything is allowed. Your AI policy says what you may share. If you're unsure, or you don't have a policy, ask your manager before you share anything confidential. You learned the rules on personal data in Decide what you can paste in, and how to find the answer in the policy in Find the answer in your AI policy.
- Video, titel: What Copilot can access
- Video, længde: 1:40
- Video, manuskript:
  1. Screen: a hand hesitates over the button to attach a contract. Speak: "Many people don't dare give Copilot a work file. There's no reason for that when you know three things."
  2. Screen: Kim's files. The files Kim has access to light up. The rest are gray. Speak: "One. Copilot can access the same things you can. No more and no less."
  3. Screen: a frame with Nordlys' logo around the chat. Speak: "Two. On your work account, your data stays within your company, and it isn't used to train the models."
  4. Screen: Nordlys' AI policy with the line "Only use Nordlys' approved AI tool for work" highlighted. Speak: "Three. That's why you may share work files with Copilot on your work account when your own AI policy says yes."
  5. Screen: the data protection badge lights up. Speak: "You can see that you're protected. On your work account, Copilot shows a badge."
  6. Screen: the personal Copilot without the badge. Speak: "The personal Copilot is something else. The protection doesn't apply there. Never use it for work files."
  7. Screen: the three things as a list. Speak: "Your work account, the badge and your policy. Then you know what you're allowed to do."

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Three colleagues want to use Copilot to read a contract. Who handles the task best? Explain your choice, and write what you'll do yourself before you give Copilot a file for {opgave_1}. Don't write any names or anything confidential.
- Opgave, egen opgave (fallback): Three colleagues want to use Copilot to read a contract. Who handles the task best? Explain your choice, and write what you'll do yourself before you give Copilot a work file. Don't write any names or anything confidential.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim Lund and two colleagues at Nordlys Logistik want to use Copilot to read the contract with Bølgegrøn Kaffe. Who handles the task best, and why?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.):
  - A. Uses his personal Copilot at home in the evening, because it's fastest, and attaches the contract there.
  - B. Uses Copilot on his work account, sees the data protection badge and has checked that the AI policy allows it.
  - C. Doesn't dare, so he retypes the contract by hand without names before pasting in the text.
- Kriterier:
  1. id: valg | beskrivelse: Chooses B and clearly says which one.
  2. id: begrundelse | beskrivelse: Gives the work account and the policy allowing it as the reasons.
  3. id: egen_plads | beskrivelse: Says what they'll do at their own workplace, such as checking the account, the badge or the policy. (Gælder kun varianten med egen opgave.)
- Hint 1: Where does your workplace's protection apply? Look at which account each of the three uses.
- Hint 2: One uses an account without protection. One spends a long time on something that was allowed. Who has both chosen the work account and checked what they're allowed to do?
- Hint 3 (eksempel på god løsning): "I choose B. My colleague has both chosen the work account, where data stays within the company, and checked that the policy allows it. A uses the personal Copilot, where the protection doesn't apply. C spends time retyping a contract we're allowed to attach. I'll check the badge and our AI policy myself before I give Copilot a contract."
- Facit (kun lette typer): B. A uses the personal Copilot, where the protection doesn't apply. C is careful for no reason: On the work account, data is protected, and when the policy says yes, retyping by hand is a waste of time.
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "A, because it's fastest."

## Miwas afrunding
Your work account, the badge and your policy. Then you know what you may give Copilot. So far, you've given it text and files. But sometimes what you need is on a whiteboard. In the last lesson of the module, you'll give Copilot an image.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The wording of Microsoft's description of data protection and the badge's name. The principle that Copilot can access the same things as the user rarely changes. The lesson is one of the course's three fixed places about data security (the others are Check who can see your files, and Spot hidden instructions in an email). Other lessons refer to it.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 1.7, including the "Vigtigt" (Important) point. Not tried in an account. Must be reviewed by a lawyer.

---

# Lektion 1.8: Use an image as input

- id: copilot-1-8
- Modul: 1 · Understand Copilot
- Niveau: 1
- Læringsmål (én sætning): You can give Copilot a photo or a screenshot and get something useful out of it.
- Rytme: Text → Text box → Quiz
- Måltype: Phrasing
- Hjælp: Støttet
- Kæde: ingen
- Licens: No
- Plankrav hos Microsoft: Copilot Chat on your work account (TJEK: that images can be attached without an add-on license).
- Status: Draft from the edited version of December 20, 2026. TJEK: button names and menu paths have not been seen in the app. TJEK: whether an image is attached with the same button as a file. TJEK: limits for images (number, size, file types). TJEK: the photo of the whiteboard from Nordlys' operations meeting in week 40, with handwriting and one number that is hard to read, doesn't exist yet and needs to be made (the same file in all three courses). The lesson has neither a video nor a click-through.
- Anslået tid: 8 min.
- Opdateret: December 21, 2026

## Miwas indledning
- Med kontekst: The meeting is over, {fornavn}. A colleague already has the eraser in hand. You just have time to take a picture. Now the rest of the team needs to know what you agreed on. So far, you've given Copilot files. Now you'll give it an image. It takes about eight minutes.
- Fallback: The meeting is over. A colleague already has the eraser in hand. You just have time to take a picture. Now the rest of the team needs to know what you agreed on. So far, you've given Copilot files. Now you'll give it an image. It takes about eight minutes.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Copilot can read text and numbers in images. Try it with a photo of a whiteboard, a handwritten note, a chart or a screenshot of an error. You attach the image with the attach button in the message box, just like you attach a file.

  First, think about what you need afterward.

  **Three tasks you can give Copilot**

  - **Turn the whiteboard from the meeting into a list** of decisions.
  - **Get an error message explained** from a screenshot.
  - **Get the numbers in a chart** written out as a table.

  **The same photo can give two very different answers**

  - **Weak:** "What is this?" Then you may just be told that the image shows a whiteboard.
  - **Good:** "This is the whiteboard from our operations meeting. Write the decisions as a list with the person responsible for each. Put a question mark next to anything you can't read." Then you get a draft list you can check.

  Put the image next to the answer. Is that a 1 or a 7? Handwriting and small numbers are what Copilot most often reads wrong. Printed text usually goes well. In a neat, typed list, you can't see how hard the handwriting was to read. Check both names and numbers before you share the list.

  **Keep these out of the picture**

  - **People.** Wait until your colleagues have stepped away from the whiteboard.
  - **ID,** such as driver's licenses and passports.
  - **Screens with customer data.**

  You'll find more examples in Decide what you can paste in. You learned what Copilot can access and what you're allowed to share in See what Copilot can access.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Find an image from your work with {opgave_1} without people or customer data: a whiteboard, a chart or a screenshot. Write the message you would send with it, and write what you'll check in the answer yourself.
- Opgave, egen opgave (fallback): You have a photo of the whiteboard from a meeting. Write the message that turns it into something you can send to the team, and write what you'll check in the answer yourself.
- Opgave, eksempel-case (Bølgegrøn Kaffe): You are Kim Lund at Nordlys Logistik, and you have a photo of the whiteboard from the operations meeting in week 40. Write a message that gives you a useful draft for the team. What do you do about the number that's hard to read?
- Opgave, rollevariant salg: You have a photo of the whiteboard from a customer meeting, without names. Write the message that turns it into a list of agreements and next steps, and write what you'll check yourself.
- Opgave, rollevariant marketing: You have a screenshot of a chart of open rates. Write the message that turns it into a table, and write what you'll check yourself.
- Opgave, rollevariant økonomi: You have a screenshot of an error message in the accounting system, without customer data. Write the message that gets it explained, and write what you'll check yourself.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): The whiteboard photo from the operations meeting in week 40 (a new file, to be made from `content/sandbox-world/files/moedereferat-driftsmoede-uge-40.md`, the notes from the operations meeting in week 40). One number on the whiteboard is hard to read. Until the photo exists, the exercise is done as text: The learner only writes the message.
- Kriterier:
  1. id: resultat | beskrivelse: Says what should come out of the image, not just "what is this".
  2. id: format | beskrivelse: Says the format: a list, a table or an explanation.
  3. id: tjek | beskrivelse: Mentions what the learner will check themselves, or asks Copilot to mark what it can't read.
  4. id: ingen_personer | beskrivelse: The image and the message don't contain people or customer data. | skal: ja
- Hint 1: What do you need the image for afterward?
- Hint 2: Say what the image shows, what you want and in what format. Ask Copilot to mark anything it can't read.
- Hint 3 (eksempel på god løsning): "This is the whiteboard from our operations meeting. Write the decisions as a list with the person responsible for each. Put a question mark next to anything you can't read in the handwriting. I'll check the numbers against the image myself."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "What does it say?"

## Miwas afrunding
"Mark anything you can't read" is a line you'll need again. You've found the old chat, looked something up in the contract, checked what you're allowed to share and turned a photo of a whiteboard into a list. That was the module on understanding Copilot. Some of those tasks take a moment. Others I'd set aside a bit more time for. In the next module, you'll learn the tools that make Copilot more than a chat.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Limits on the number and size of images, and how an image is attached.
- Kilde til fakta: The edited version of December 20, 2026 (lesson 1.5 there): Mindforward's own take on good practice. The meeting notes from week 40 in `content/sandbox-world/files/moedereferat-driftsmoede-uge-40.md`. The whiteboard photo needs to be made. Not tried in an account.
