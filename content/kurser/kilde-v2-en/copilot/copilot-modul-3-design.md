# Copilot · Modul 3: Design

*Make presentations and graphics that look like your company.*

What the module does: The learner can make a presentation and an image that follow the company's visual identity (CVI). CVI is explained the first time in Use your brand template. Written December 15, 2026, based on `specifikationer/copilot.md`, `pensumkort-data.json`, `formatregler.md` and the lesson template. Nothing in the module has been tried in a real Copilot account, and almost everything about licenses and feature names is marked TJEK.

## Overblik

| Lesson | Goal type | Format | Help | License | Time |
| --- | --- | --- | --- | --- | --- |
| 3.1 Make a presentation in Copilot | Hands-on + writing | Video → Click it yourself → Text field → Quiz | Shown (chain: Presentation) | Yes (TJEK) | 10 min. |
| 3.2 Edit the presentation in PowerPoint | Hands-on | Text → Click it yourself → Quiz | Supported (chain: Presentation) | 2,000+ | 6 min. |
| 3.3 Use your brand template | Hands-on | Text → Click it yourself → Quiz | On your own (chain: Presentation) | 2,000+ (TJEK) | 6 min. |
| 3.4 Make images and graphics | Writing | Text → Text field → Quiz | Shown | TJEK | 8 min. |

The quiz for each lesson is in `kilde-v2/quiz/copilot-modul-3.json`.

"2,000+" means: According to newspaper articles, Copilot in Word, Excel and PowerPoint only needs a license in companies with more than 2,000 users. Microsoft has not confirmed this (TJEK).

## Afvigelser og spørgsmål

1. **The specification has no alternative without a license for 3.2 and 3.3.** The rule says that lessons that need a license must have one. I have suggested one: get the content in Copilot Chat, and build the slides yourself in PowerPoint. Let me know if it should say "no alternative" instead.
2. **3.2 is text, not video.** The specification says video, but the curriculum map makes the lesson Supported in the chain, and Supported lessons have no video.
3. **3.3 is On your own:** no hints and no highlighting in the click-it-yourself exercise.
4. **New file:** A PowerPoint template for Nordlys Logistik (3.3). It does not exist in `content/sandbox-world/`.
5. **3.4 has a must-pass criterion about people, logos and named artists,** because the specification says so. It is not a safety criterion about personal data, which the grading rules otherwise require for must-pass criteria.

---

# Lektion 3.1: Make a presentation in Copilot

- id: copilot-3-1
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): You can get a first draft of a presentation directly in the Copilot app.
- Rytme: dobbelt øvelse
- Måltype: Hands-on + writing
- Hjælp: Vist
- Kæde: Presentation
- Licens: Yes. TJEK
- Plankrav hos Microsoft: Needs the add-on license according to the PDF, which says the PowerPoint agent needs a paid license (TJEK). Without a license: see the alternative.
- Status hos Microsoft: Not tried in an account. TJEK: what the presentation feature is called in the app, and whether it needs a license. English UI name not verified.
- Anslået tid: 10 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: {fornavn}, a presentation for {modtagere} does not have to start with a blank slide. Now you get Copilot to make the first draft from a document. It takes about ten minutes.
- Fallback: A presentation does not have to start with a blank slide. Now you get Copilot to make the first draft from a document. It takes about ten minutes.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Copilot can make a draft of a presentation directly in the Copilot app. You do not have to open PowerPoint first.

  It is for when you need to go from a document or an idea to slides. Copilot makes the structure and the first text, and you spend your time editing.

  **Give Copilot a starting point**

  - **A document,** for example a sales presentation, a memo or meeting minutes. Refer to it with a slash, or attach it.
  - **Or a description** of what the presentation should be about.

  **Tell it three things**

  - **Who will see it:** a new customer, management, your colleagues in operations.
  - **How long it can be:** for example, five slides.
  - **What it should end with:** a meeting, a decision, a signature.

  **An example**

  "Make five slides for a new customer who is thinking about moving their warehouse to us. Build on /Sales presentation 2026. Cover the warehouse, delivery times and prices. End with an offer to visit the warehouse."

  **The draft is a draft.** Check numbers, names and promises against the document before anyone sees it. You learned how to check an AI answer in Check the work before you send it.
- Video, titel: From document to presentation
- Video, længde: 1:40
- Video, manuskript: Built from the same screens as the click-it-yourself exercise.
  1. Screen: Kim with Sales presentation 2026 and a blank slide. Speak: "Kim needs to show a new customer what Nordlys can do. The material already exists in a document."
  2. Screen: the presentation feature is started in the Copilot app. Speak: "Kim starts the presentation in Copilot. There is no need to open PowerPoint first."
  3. Screen: a slash is typed, and Sales presentation 2026 is selected. Speak: "Kim refers to the document so Copilot builds on it."
  4. Screen: the request is typed: new customer, five slides, end with a visit. Speak: "Then Kim tells it three things: who will see it, how long it can be, and what it should end with."
  5. Screen: slides are built one at a time. Speak: "Copilot builds the presentation slide by slide from the document."
  6. Screen: a number on slide 3 is compared with the document. Speak: "The draft is a draft. Kim checks the numbers against the document before the customer sees it."
  7. Teaser (8 sec.). Screen: the presentation open in PowerPoint. Speak: "Slide 4 has too much text. Next time, you start here, in PowerPoint."

## KLIK SELV
- Skærme: the Copilot app in the practice copy with the presentation feature, the text box with the slash list, a choice of audience and length, a presentation being built, and the finished draft.
- Miwas indledning: Now you make Kim's presentation for the new customer.
- Trin:
  1. instruktion: Start the feature that makes presentations. | mål: The presentation feature (TJEK: name and placement) | kvittering: Now Copilot knows the result should be slides. | fejlklik: Notebooks: That is for gathering a project. You need to make a presentation. | hint: The feature lights up
  2. instruktion: Refer to Nordlys' sales presentation so Copilot builds on it. | mål: / → Sales presentation 2026 | kvittering: Copilot builds on the sales presentation. | fejlklik: Price list 2027 draft: That is a draft for next year. The customer needs what applies now. | hint: Sales presentation 2026 lights up
  3. instruktion: Choose who will see it and how long it can be. | mål: "New customer" and "5 slides" | kvittering: A new customer and five slides. | fejlklik: "20 slides": That is too long for a first meeting. | hint: "New customer" and "5 slides" light up
  4. instruktion: Start the draft. | mål: Start (TJEK: the name) | kvittering: Copilot builds slide by slide. | fejlklik: ingen | hint: Start lights up
  5. instruktion: Open the result so you can check it. | mål: Open the presentation | kvittering: Here is the draft. Check the numbers against the sales presentation. | fejlklik: New chat: Then you leave the draft. Open the presentation. | hint: Open lights up
- Miwas afrunding: The first draft is ready. Now you write the request yourself.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Think about a presentation you need to give to {modtagere}. Write the request to Copilot: the topic, who will see it, how many slides, which document it should build on, and what it should end with. Write the name of the document, not customer names or confidential numbers.
- Opgave, egen opgave (fallback): Think about a presentation you need to give soon. Write the request to Copilot: the topic, who will see it, how many slides, which document it should build on, and what it should end with. Write the name of the document, not customer names or confidential numbers.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim Lund needs to show a new customer what Nordlys' warehouse can do. Write the request for five slides. Build on Sales presentation 2026 and Warehouse occupancy weeks 40–52.
- Opgave, rollevariant salg: Write the request for a presentation for a first meeting with a new customer: audience, number of slides, source, and what the meeting should end with. No customer names.
- Opgave, rollevariant marketing: Write the request for a presentation of next quarter's campaign for management: audience, number of slides, source, and which decision you want. No confidential numbers.
- Opgave, rollevariant økonomi: Write the request for a presentation of the quarter's numbers for the management meeting: audience, number of slides, source, and what you want decided. Write the name of the source, not the numbers.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Sales presentation 2026 and Warehouse occupancy weeks 40–52 in `content/sandbox-world/files/` for the case.
- Kriterier:
  1. id: modtager | beskrivelse: Says who will see the presentation.
  2. id: laengde | beskrivelse: Says how long it can be, for example the number of slides.
  3. id: kilde | beskrivelse: Says which document or source it should build on.
  4. id: slut | beskrivelse: Says what the presentation should end with, for example a meeting or a decision.
- Hint 1: Who is in the room, and what do you want them to do afterward?
- Hint 2: Write four things: the audience, the number of slides, the document Copilot should build on, and what the last slide should ask for.
- Hint 3 (eksempel på god løsning): "Make five slides for a new customer who is thinking about moving their warehouse to us. Build on Sales presentation 2026 and Warehouse occupancy weeks 40–52. Cover the warehouse, delivery times and how much space we have during the Christmas season. End with an offer to visit the warehouse."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Make a presentation about our warehouse."

## Alternativ uden licens
- Øvelse: Ask Copilot Chat for a slide-by-slide outline based on the document: a heading and three bullet points per slide. Build the presentation yourself in PowerPoint from the outline.
- Kriterier: the same four as in the open task.
- Miwa siger: Without a license, Copilot does not make the slides themselves. But it can make the outline, and then building the rest yourself goes quickly.

## Miwas afrunding
Now you have a first draft without starting on a blank slide. Next time, you edit it in PowerPoint.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The name of the presentation feature, whether it needs a license, and whether it can build on a document you refer to.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 3.1, and the PDF's information about the PowerPoint agent. Not tried in an account.

---

# Lektion 3.2: Edit the presentation in PowerPoint

- id: copilot-3-2
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): You can edit a presentation with Copilot inside PowerPoint.
- Rytme: kort
- Måltype: Hands-on
- Hjælp: Støttet
- Kæde: Presentation
- Licens: 2,000+
- Plankrav hos Microsoft: According to newspaper articles, Copilot in PowerPoint only needs a license in companies with more than 2,000 users (TJEK). Without access: see the alternative.
- Status hos Microsoft: Not tried in an account. TJEK: the limit of 2,000 users, how you open Copilot in PowerPoint after the new look, whether Agent Mode in PowerPoint is the same as the side pane, and what it is called in English. English UI name not verified.
- Anslået tid: 6 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Do you remember Make a presentation in Copilot, {fornavn}? There, you got the first draft. Now you edit it inside PowerPoint, one slide at a time. It takes about six minutes.
- Fallback: Do you remember Make a presentation in Copilot? There, you got the first draft. Now you edit it inside PowerPoint, one slide at a time. It takes about six minutes.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Copilot is also available inside PowerPoint. Here, you can ask it to edit the presentation you have open.

  It is for when the draft is there but not finished. You edit directly in the presentation and do not have to copy back and forth.

  **Edit one slide at a time.** Then you can see what changes and undo what you do not like.

  **Say exactly what should change**

  - "Cut the text down to three bullet points."
  - "Turn this into a table."
  - "Make the title shorter."

  "Make it better" is not an edit. Copilot does not know what better means to you.

  **Ask for speaker notes.** Speaker notes are what you plan to say for each slide. They are below the slide, and only you can see them when you present.

  **Use it for what you receive, too.** Ask for a summary of a presentation a colleague sent you before you read it.

  (TJEK: how you open Copilot in PowerPoint, and whether Agent Mode is the same as the side pane)
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: PowerPoint in the practice copy with Kim's five slides from Make a presentation in Copilot, Copilot open in PowerPoint, slide 4 with too much text, a choice between three edits, a new layout and speaker notes.
- Hjælp: Støttet. Ingen markering. Hint først efter to fejlklik.
- Miwas indledning: Slide 4 has too much text. Fix it with Copilot.
- Trin:
  1. instruktion: Open Copilot in PowerPoint. | mål: Copilot in PowerPoint (TJEK: how you open it) | kvittering: Copilot is open next to the presentation. | fejlklik: Insert: That is for inserting pictures and shapes. You are looking for Copilot. | hint: Copilot lights up after two wrong clicks
  2. instruktion: Select the slide that has too much text. | mål: Slide 4 | kvittering: Slide 4 is selected. Copilot only edits that one. | fejlklik: Slide 1: The title slide is fine. Find the one with a lot of text. | hint: Slide 4 lights up after two wrong clicks
  3. instruktion: Ask to have the text cut down. Choose the precise edit. | mål: "Cut the text down to three bullet points." (the two other suggestions: "Make it better." and "Fix the whole presentation.") | kvittering: Three bullet points. Now it can be read from across the room. | fejlklik: "Make it better.": Copilot does not know what better means. Choose the one that says exactly what. | hint: "Cut the text down to three bullet points." lights up after two wrong clicks
  4. instruktion: The price is written as a long sentence. Ask for a different layout. | mål: "Turn the price into a table." | kvittering: Now the price is in a table. | fejlklik: "Make a new presentation.": You only need to edit this slide. | hint: "Turn the price into a table." lights up after two wrong clicks
  5. instruktion: Ask for what you should say for the slide. | mål: "Write speaker notes for this slide." | kvittering: The speaker notes are below the slide. Only you can see them when you present. | fejlklik: "Summarize the presentation.": That gives you an overview, not what you should say. | hint: "Write speaker notes for this slide." lights up after two wrong clicks
- Miwas afrunding: Slide 4 is shorter, the price is in a table, and you have speaker notes.

## Alternativ uden licens
- Gælder brugere i virksomheder, hvor Copilot i PowerPoint kræver licens (TJEK: the limit of 2,000 users).
- Øvelse: The same click-it-yourself exercise in the practice copy.
- Miwa siger: If you do not have Copilot in PowerPoint, copy the slide's text into Copilot Chat, and ask for the same edits and speaker notes. Paste the answer into PowerPoint afterward.
- Suggested by the writer. The specification has no alternative for the lesson.

## Miwas afrunding
One slide at a time and precise edits. Next time, you make sure the presentation looks like your company.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): How you open Copilot in PowerPoint, Agent Mode, and the limit of 2,000 users.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 3.2. Not tried in an account.

---

# Lektion 3.3: Use your brand template

- id: copilot-3-3
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): You can get Copilot to build in your company's own template.
- Rytme: kort
- Måltype: Hands-on
- Hjælp: Selv
- Kæde: Presentation
- Licens: 2,000+. TJEK
- Plankrav hos Microsoft: According to newspaper articles, Copilot in PowerPoint only needs a license in companies with more than 2,000 users (TJEK). Without access: see the alternative.
- Status hos Microsoft: Not tried in an account. TJEK, most of it: how Copilot uses a company template, whether there is a central brand setting, and what IT has to set up before it works.
- Anslået tid: 6 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: Do you remember Edit the presentation in PowerPoint, {fornavn}? Now the presentation should also look like your company. This time, you do it without hints. It takes about six minutes.
- Fallback: Do you remember Edit the presentation in PowerPoint? Now the presentation should also look like your company. This time, you do it without hints. It takes about six minutes.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): CVI (corporate visual identity) is your company's visual identity: logo, colors and fonts. It is usually in a PowerPoint template that the company has made.

  When Copilot builds in your template, the presentation looks like your company from the first slide. You do not have to move logos and change colors yourself afterward.

  **Start from the template.** Open your template first, and then ask Copilot to make slides in it. If you start from a blank presentation, Copilot uses its own look.

  **IT needs to have the template ready.** It must be somewhere you and Copilot can access it. If you cannot find it, ask IT or marketing. (TJEK: what IT has to set up)

  **Always check afterward**

  - **The logo:** Is it in the right place, and is it the latest version?
  - **The colors:** Is there a slide with a color that is not yours?
  - **The font:** Are the titles and text in your font?

  Fix the slides that went wrong one at a time, as you learned in Edit the presentation in PowerPoint.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: PowerPoint in the practice copy with Nordlys' template (new file), Copilot open, three new slides where slide 3 has the wrong color, and the logo on the title slide.
- Hjælp: Selv. Ingen markering og ingen hints.
- Miwas indledning: Make three slides in Nordlys' template, and check them afterward. You get no hints this time.
- Trin:
  1. instruktion: Start from Nordlys' own template. | mål: The template "Nordlys Logistik" (the other choices: "Blank presentation" and "Sales presentation 2026") | kvittering: The template is open with Nordlys' logo, colors and font. | fejlklik: Blank presentation: Then Copilot uses its own look. | hint: ingen
  2. instruktion: Ask Copilot to make three slides about Nordlys' warehouse in the template. | mål: "Make three slides about our warehouse in this template. Build on Sales presentation 2026." (the two other suggestions: "Make three slides." and "Make a new presentation about the warehouse.") | kvittering: Three slides in the template. | fejlklik: "Make a new presentation about the warehouse.": Then Copilot starts over without the template. | hint: ingen
  3. instruktion: Check that the logo is right. | mål: The logo on the title slide | kvittering: The logo is right. | fejlklik: The title: That is the text. Check the logo. | hint: ingen
  4. instruktion: One slide has a color that is not one of Nordlys' colors. Find it, and fix it. | mål: Slide 3 → "Use the template's colors on this slide." | kvittering: Now slide 3 has Nordlys' colors. | fejlklik: Slide 2: It has the right colors. Look for the one that stands out. | hint: ingen
- Miwas afrunding: Three slides that look like Nordlys. And you did it on your own.

## Alternativ uden licens
- Gælder brugere i virksomheder, hvor Copilot i PowerPoint kræver licens (TJEK: the limit of 2,000 users).
- Øvelse: The same click-it-yourself exercise in the practice copy.
- Miwa siger: If you do not have Copilot in PowerPoint, ask Copilot Chat for the text for the slides. Open your template yourself, and paste the text in. Check the logo and colors the same way.
- Suggested by the writer. The specification has no alternative for the lesson.

## Miwas afrunding
Start from the template, and check the logo, colors and font afterward. Then the presentation looks like your company. At the end of the module, you make images for your slides.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Almost everything about how Copilot uses a company template, and whether a central brand setting is coming.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 3.3, and Nicholas, December 14, 2026 (CVI). Not tried in an account.
- Ny fil: A PowerPoint template for Nordlys Logistik with logo, colors and fonts, so the practice copy has something to build in.

---

# Lektion 3.4: Make images and graphics

- id: copilot-3-4
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): You can order an image with a subject, a style and a format and use it on a slide.
- Rytme: standard
- Måltype: Writing
- Hjælp: Vist
- Kæde: ingen
- Licens: TJEK
- Plankrav hos Microsoft: TJEK. Unknown whether images need a license.
- Status hos Microsoft: Not tried in an account. TJEK: whether Copilot can make images without a license, where you do it, and which formats you can choose.
- Anslået tid: 8 min.
- Opdateret: December 15, 2026

## Miwas indledning
- Med kontekst: {fornavn}, people remember a slide with a good image. Now you write an image prompt so you get the image you have in mind. It takes about eight minutes.
- Fallback: People remember a slide with a good image. Now you write an image prompt so you get the image you have in mind. It takes about eight minutes.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Copilot can make images from a description you write. The description is called an image prompt.

  The images are for slides, emails and posts where an image makes the message clearer. You do not have to hunt for a stock photo that almost fits.

  **Tell it three things**

  - **The subject:** what the image should show. "A large warehouse with tall shelves and a forklift" is better than "a warehouse".
  - **The style:** for example, a simple illustration, an icon, a photo or a drawing.
  - **The format:** for example, wide for a slide or square for a post.

  **Ask for your colors.** Write the colors from your visual identity so the image matches the rest of the presentation.

  **An example**

  "A simple, flat illustration of a modern warehouse terminal with trucks at the gate. Dark blue and light green. No people and no text. Widescreen format for a slide."

  **Good and bad**

  - **Good for** icons, illustrations and mood images.
  - **Bad for** anything that has to show something that actually happened. An AI image of your warehouse is not your warehouse.

  **Leave out people, logos and named artists.** You learned the rules about copyright, recognizable people and labeling in Use AI images without breaking copyright.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Think about a slide you need for {opgave_1}. Write an image prompt for it with a subject, a style and a format. Ask for your colors if you know them. No people, logos or named artists.
- Opgave, egen opgave (fallback): Think about a slide you will need soon. Write an image prompt for it with a subject, a style and a format. Ask for your colors if you know them. No people, logos or named artists.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Nordlys Logistik has opened a new terminal. Kim needs an illustration for a slide about it. Write the image prompt with a subject, a style and a format.
- Opgave, rollevariant salg: Write an image prompt for the cover of a quote: a subject that shows what you deliver, a style and a format. No people, logos or named artists.
- Opgave, rollevariant marketing: Write an image prompt for a post about a new service: a subject, a style and a format that suit the channel. No people, logos or named artists.
- Opgave, rollevariant økonomi: Write an image prompt for a slide about the year's results: for example an icon or a simple illustration, a style and a format. No people, logos or named artists.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): none. TJEK: whether the practice environment can show an image, or whether Miwa only grades the prompt.
- Kriterier:
  1. id: motiv | beskrivelse: Has a subject that says what the image should show.
  2. id: stil | beskrivelse: Has a style, for example illustration, icon or photo.
  3. id: format | beskrivelse: Has a format, for example widescreen for a slide.
  4. id: ingen_personer | beskrivelse: Contains no recognizable people, logos or named artists. | skal: ja
- Hint 1: Close your eyes, and picture the image. What is in it?
- Hint 2: Write three things: what the image shows, how it should look (illustration, icon or photo), and which format it should have.
- Hint 3 (eksempel på god løsning): "A simple, flat illustration of a modern warehouse terminal with trucks at the gate. Dark blue and light green. No people and no text. Widescreen format for a slide."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "A picture of our CEO in front of the terminal in the style of Van Gogh." (A recognizable person and a named artist. No format.)

## Alternativ uden licens
- Øvelsen er den samme, for den handler om at skrive billedprompten. (TJEK: whether images can be made without a license. If they cannot, Miwa says the learner can save the prompt for a tool the company has approved.) The exercise is the same because it is about writing the image prompt.

## Miwas afrunding
Subject, style and format, and no people or logos. That was the module about design. The next module is about using Copilot together with your team.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Whether images need a license, where you make them, and which formats you can choose.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 3.4. The lesson mentions no buttons. Not tried in an account.
