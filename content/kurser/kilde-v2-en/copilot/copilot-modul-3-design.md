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
| 3.5 Write a request a designer could use | Writing | Text → Text field → Quiz | Shown | No | 9 min. |
| 3.6 Show Copilot what you mean | Writing | Video → Text field → Quiz | Shown | Yes for files in the organization (TJEK) | 9 min. |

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
- Med kontekst: {fornavn}, Kim Lund needs to show a new customer what Nordlys' warehouse can do. The material is already in a document. Your next presentation for {modtagere} does not have to start with a blank slide either. Now you get Copilot to make the first draft from a document.
- Fallback: Kim Lund needs to show a new customer what Nordlys' warehouse can do. The material is already in a document. Your next presentation does not have to start with a blank slide either. Now you get Copilot to make the first draft from a document.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Copilot can make a draft of a presentation directly in the Copilot app. You do not have to open PowerPoint first.

  It is for when you need to go from a document or an idea to slides. Kim Lund needs to show a new customer what Nordlys can do, and the material is already in Sales presentation 2026. Copilot makes the structure and the first text, and you spend your time editing.

  **Give Copilot a starting point**

  - **A document,** for example a sales presentation, a memo or meeting minutes. Refer to it with a slash, or attach it.
  - **Or a description** of what the presentation should be about.

  **Tell it three things**

  - **Who will see it:** a new customer, management, your colleagues in operations.
  - **How long it can be:** for example, five slides.
  - **What it should end with:** a meeting, a decision, a signature.

  **An example**

  "Make five slides for a new customer who is thinking about moving their warehouse to us. Build on /Sales presentation 2026. Cover the warehouse, delivery times and prices. End with an offer to visit the warehouse."

  **The draft is a draft.** Check numbers, names and promises against the document before anyone sees it. Copilot can write a wrong number just as neatly as a right one. You learned how to check an AI answer in Check the work before you send it.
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
- Opgave, eksempel-case (Bølgegrøn Kaffe): Nordlys would like more customers like Bølgegrøn Kaffe. Kim Lund needs to show a new customer what Nordlys' warehouse can do. Write the request for five slides. Build on Sales presentation 2026 and Warehouse occupancy weeks 40–52, and say what the meeting should end with.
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
- Miwa siger: If you do not have the add-on license, Copilot does not make the slides themselves. Ask Copilot Chat for the outline and the text for each slide, and build the slides yourself in PowerPoint.

## Miwas afrunding
You have a first draft without starting on a blank slide. But slide 4 has so much text that the title almost disappears. You fix that next time, inside PowerPoint.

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
- Med kontekst: Look at slide 4 in Kim's draft for three seconds, {fornavn}. Then look away. What did you notice? You got the draft in Make a presentation in Copilot. Now you edit it inside PowerPoint, one slide at a time.
- Fallback: Look at slide 4 in Kim's draft for three seconds. Then look away. What did you notice? You got the draft in Make a presentation in Copilot. Now you edit it inside PowerPoint, one slide at a time.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Copilot is also available inside PowerPoint. Here, you can ask it to edit the presentation you have open.

  It is for when the draft is there but not finished. A customer who is busy reading eight bullet points has a hard time also hearing what you say. You edit directly in the presentation and do not have to copy back and forth.

  **Look at the slide first.** Can you see the message in three seconds? Is there too much on it? Do you see the most important thing first?

  **Edit one slide at a time,** and ask for one change at a time. Then you can see what changes and undo what you do not like.

  **Say exactly what should change**

  - "Cut the text down to three bullet points."
  - "Turn this into a table."
  - "Make the title shorter."

  "Make it better" is not an edit. Copilot does not know what better means to you. If you do not know what you want yourself, ask for a different layout, and see if it is better.

  **Ask for speaker notes.** Speaker notes are what you plan to say for each slide. They are below the slide, and only you can see them when you present. Then you have the explanations at hand if the customer asks.

  **Use it for what you receive, too.** Ask for a summary of a presentation a colleague sent you before you read it.

  (TJEK: how you open Copilot in PowerPoint, and whether Agent Mode is the same as the side pane)
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: PowerPoint in the practice copy with Kim's five slides from Make a presentation in Copilot, Copilot open in PowerPoint, slide 4 with too much text, a choice between three edits, a new layout and speaker notes.
- Hjælp: Støttet. Ingen markering. Hint først efter to fejlklik.
- Miwas indledning: Slide 4 has too much text. Fix Kim's crowded slide in three moves.
- Trin:
  1. instruktion: Open Copilot in PowerPoint. | mål: Copilot in PowerPoint (TJEK: how you open it) | kvittering: Copilot is open next to the presentation. | fejlklik: Insert: That is for inserting pictures and shapes. You are looking for Copilot. | hint: Copilot lights up after two wrong clicks
  2. instruktion: Select the slide that has too much text. | mål: Slide 4 | kvittering: Slide 4 is selected. Copilot only edits that one. | fejlklik: Slide 1: The title slide is fine. Find the one with a lot of text. | hint: Slide 4 lights up after two wrong clicks
  3. instruktion: Ask to have the text cut down. Choose the precise edit. | mål: "Cut the text down to three bullet points." (the two other suggestions: "Make it better." and "Fix the whole presentation.") | kvittering: Three bullet points. Now it can be read from across the room. | fejlklik: "Make it better.": Copilot does not know what better means. Choose the one that says exactly what. | hint: "Cut the text down to three bullet points." lights up after two wrong clicks
  4. instruktion: The price is written as a long sentence. Ask for a different layout. | mål: "Turn the price into a table." | kvittering: Now the price is in a table. | fejlklik: "Make a new presentation.": You only need to edit this slide. | hint: "Turn the price into a table." lights up after two wrong clicks
  5. instruktion: Ask for what you should say for the slide. | mål: "Write speaker notes for this slide." | kvittering: The speaker notes are below the slide. Only you can see them when you present. | fejlklik: "Summarize the presentation.": That gives you an overview, not what you should say. | hint: "Write speaker notes for this slide." lights up after two wrong clicks
- Miwas afrunding: Slide 4 is shorter, the price is in a table, and you have speaker notes. Now the customer can see the most important thing on the slide.

## Alternativ uden licens
- Gælder brugere i virksomheder, hvor Copilot i PowerPoint kræver licens (TJEK: the limit of 2,000 users).
- Øvelse: The same click-it-yourself exercise in the practice copy.
- Miwa siger: If you do not have Copilot in PowerPoint, copy the slide's text into Copilot Chat, and ask for the same edits and speaker notes. Paste the answer into PowerPoint afterward.
- Suggested by the writer. The specification has no alternative for the lesson.

## Miwas afrunding
One slide at a time and precise edits. Now imagine you had to fix the same font on all five slides. That is the kind of work a template can save you. Next time, you make sure the presentation looks like your company.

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
- Med kontekst: Which blue is actually your company's blue, {fornavn}? If you have a PowerPoint template, you can start there. Now the presentation should also look like your company, and this time, you do it without hints.
- Fallback: Which blue is actually your company's blue? If you have a PowerPoint template, you can start there. Now the presentation should also look like your company, and this time, you do it without hints.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): CVI (corporate visual identity) is your company's visual identity: logo, colors and fonts. It is usually in a PowerPoint template that the company has made, so everyone has those choices at hand.

  When Copilot builds in your template, the presentation looks like your company from the first slide. You do not have to move logos and change colors yourself afterward.

  **Start from the template.** Open your template first, and then ask Copilot to make the new slides in it. If you start from a blank presentation, Copilot uses its own look.

  **IT needs to have the template ready.** It must be somewhere you and Copilot can access it. If you cannot find it, ask IT or marketing where the latest version is. (TJEK: what IT has to set up)

  **Check three things before you share**

  - **The logo:** Is it the latest version, and is it where it usually is?
  - **The colors:** Is there a slide with a color that is not yours?
  - **The font:** Are the titles and text in your font, also in the small text?

  **Put into words what needs fixing.** Copilot cannot work from "It doesn't look like us." If you write "The title on the first slide is black. It should be our dark blue," you can see right away whether it fixed the right thing.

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
- Miwas afrunding: Three slides that look like Nordlys. You spotted where the draft strayed from the template before the customer saw it. And you did it on your own.

## Alternativ uden licens
- Gælder brugere i virksomheder, hvor Copilot i PowerPoint kræver licens (TJEK: the limit of 2,000 users).
- Øvelse: The same click-it-yourself exercise in the practice copy.
- Miwa siger: If you do not have Copilot in PowerPoint, ask Copilot Chat for the text for the slides. Open your template yourself, and paste the text in. Check the logo and colors the same way.
- Suggested by the writer. The specification has no alternative for the lesson.

## Miwas afrunding
Start from the template, and check the logo, colors and font afterward. Then the presentation looks like your company. Now there is also room for an illustration. What would be easier for the customer to understand if you showed it with a drawing? Next time, you make images for your slides.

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
- Med kontekst: A pallet on one slide and a truck on the next. Put the images side by side, {fornavn}. They should look as if the same illustrator drew them. Now you write an image prompt so you get the image you have in mind.
- Fallback: A pallet on one slide and a truck on the next. Put the images side by side. They should look as if the same illustrator drew them. Now you write an image prompt so you get the image you have in mind.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Copilot can make images from a description you write. The description is called an image prompt.

  The images are for slides, emails and posts where an image makes the message clearer. For example, an illustration can explain what a pallet space is. You do not have to hunt for a stock photo that almost fits.

  **Tell it three things**

  - **The subject:** what the image should show. "A large warehouse with tall shelves and a forklift" is better than "a warehouse".
  - **The style:** for example, a simple illustration, an icon, a photo or a drawing.
  - **The format:** for example, wide for a slide or square for a post.

  **Ask for your colors.** Write the colors from your visual identity so the image matches the rest of the presentation.

  **Reuse the same style description.** If several images should go together, change only the subject, and keep the description of lines and colors word for word. Fix one thing at a time, for example "Make the background lighter."

  **An example**

  "A simple, flat illustration of a modern warehouse terminal with trucks at the gate. Dark blue and light green. No people and no text. Widescreen format for a slide."

  **Good and bad**

  - **Good for** icons, illustrations and mood images.
  - **Bad for** anything that has to show something that actually happened. An AI image of your new terminal is not your terminal. Use a real photo that you are allowed to show.

  **Leave out people, logos and named artists.** Get the logo from the template. Even a small mistake in the letters is obvious to people who know it. You learned the rules about copyright, recognizable people and labeling in Use AI images without breaking copyright.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Think about the slides you need for {opgave_1}. Write a three-line style description that fits your company, and an image prompt for one image that uses it: subject, style and format. No people, logos or named artists.
- Opgave, egen opgave (fallback): Think about some slides you will need soon. Write a three-line style description and an image prompt for one image that uses it: subject, style and format. No people, logos or named artists.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim needs illustrations for the slides about Nordlys' warehouse. Describe Nordlys' style in three lines. Use the same three lines in an image prompt for an illustration for the slide about the warehouse, with a subject and a format.
- Opgave, rollevariant salg: Write the style description and an image prompt for an icon for a slide about delivery: subject and format. No people, logos or named artists.
- Opgave, rollevariant marketing: Write the style description and an image prompt for an image for a LinkedIn post about the Christmas season: a subject and a format that suits the channel. No people, logos or named artists.
- Opgave, rollevariant økonomi: Write the style description and an image prompt for an icon for a slide about savings: subject and format. No people, logos or named artists.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): none. TJEK: whether the practice environment can show an image, or whether Miwa only grades the prompt.
- Kriterier:
  1. id: stil | beskrivelse: The style description can be reused for several images: lines or look, colors, and what must not be included.
  2. id: motiv_format | beskrivelse: The image prompt gives a subject and a format, for example widescreen for a slide.
  3. id: ingen_personer | beskrivelse: Contains no recognizable people, logos or named artists. | skal: ja
- Hint 1: What would three images need to look like for people to see that they came from your company?
- Hint 2: Write three lines about the style: the lines, the colors, and what must not be included. Then write the subject and the format.
- Hint 3 (eksempel på god løsning): "Style: Simple line drawing with thin lines. Dark blue and light green on a white background. No text and no people. Image prompt: Subject: shelves with pallets seen from the front. Format: wide, for a slide. Use the style above."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Make a nice picture of our CEO in front of the warehouse with our logo." (A recognizable person and a logo. No style and no format.)

## Alternativ uden licens
- Øvelsen er den samme, for den handler om at skrive billedprompten. (TJEK: whether images can be made without a license. If they cannot, Miwa says the learner can save the prompt for a tool the company has approved.) The exercise is the same because it is about writing the image prompt.

## Miwas afrunding
Subject, style and format, and no people or logos. Now you can make both slides and images that look like your company. In the last two lessons, you sharpen the request itself. First, you get the five pieces of information a designer would ask for.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Whether images need a license, where you make them, and which formats you can choose.
- Kilde til fakta: `specifikationer/copilot.md`, lesson 3.4. The lesson mentions no buttons. Not tried in an account.

---

# Lektion 3.5: Write a request a designer could use

- id: copilot-3-5
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): You can write a request for a presentation or an image with five parts.
- Rytme: Text → Text field → Quiz
- Måltype: Writing
- Hjælp: Vist
- Kæde: ingen
- Licens: No
- Plankrav hos Microsoft: None. The lesson is about writing the request and mentions no buttons.
- Status: Draft from the edited version of December 20, 2026. TJEK: button names and menu paths have not been seen in the app. TJEK: The five parts are Mindforward's own suggestion and have not been seen by a designer.
- Anslået tid: 9 min.
- Opdateret: December 21, 2026

## Miwas indledning
- Med kontekst: You have five slides to get a buyer to visit the warehouse, {fornavn}. What does the buyer need to know before the trip is worth it? You have tried ordering both slides and images. Now you put the request together in five parts.
- Fallback: You have five slides to get a buyer to visit the warehouse. What does the buyer need to know before the trip is worth it? You have tried ordering both slides and images. Now you put the request together in five parts.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Copilot can make a first draft of a presentation or an image from your description.

  Imagine that a designer at Nordlys is doing the job. A drawing of a pallet might be fine. But who will see it, and what should it explain?

  In Make a presentation in Copilot, you said who will see it, how long it can be, and what it should end with. Here you get two more parts: the message and the look.

  **Give Copilot the five pieces of information you would give the designer**

  - **Purpose.** What should the audience do afterward? "Book a tour."
  - **Audience.** Who sees it, and where? "Buyers at mid-sized online stores, at a meeting."
  - **Message.** The one thing they should remember. "We have room for your goods all year." This is the part that is most often missing.
  - **Format.** The number of slides or the image format, and where it will be used.
  - **Look.** Three words that describe the style. For example, calm, precise and Nordic.

  **Compare two requests**

  - "Make a presentation about our warehouse."
  - "Make five slides for a meeting with buyers at mid-sized online stores. They should book a tour. The message is that we have room for their goods all year. The look should be calm, precise and Nordic."

  The first presentation could just as well be for new warehouse staff. In the second, you know who is at the table and what the meeting should lead to.

  **Write three words instead of "nice".** Say the word "nice" out loud to two colleagues. One may picture big color photos, the other a simple line drawing. Three well-chosen words give a better starting point.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Write a request for a presentation or an image you could use in your work with {opgave_1}. The audience is {modtagere}. Use the five parts: purpose, audience, message, format and look. No customer names or confidential numbers.
- Opgave, egen opgave (fallback): Write a request for a presentation or an image you could use in your work. Use the five parts: purpose, audience, message, format and look. No customer names or confidential numbers.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Nordlys would like to attract more customers like Bølgegrøn Kaffe. Order five slides about the warehouse for a meeting with a new customer. Use all five parts of the request.
- Opgave, rollevariant salg: Write the request for three slides you can show a buyer who is comparing you with a competitor. Use the five parts.
- Opgave, rollevariant marketing: Write the request for an image for a LinkedIn post about the company expanding its warehouse. Use the five parts.
- Opgave, rollevariant økonomi: Write the request for one slide for management with the year's three most important numbers. Use the five parts. Write the name of the source, not the numbers.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Sales presentation 2026 and Price list 2026 in `content/sandbox-world/files/` as background for the case.
- Kriterier:
  1. id: formaal | beskrivelse: Says what the audience should do afterward.
  2. id: modtager | beskrivelse: Says who sees it.
  3. id: budskab | beskrivelse: Has one message, not a list.
  4. id: format_udtryk | beskrivelse: Gives the format and at least two words about the look.
- Hint 1: What should the audience do once they have seen it?
- Hint 2: Write one sentence for each of the five parts: purpose, audience, message, format and look.
- Hint 3 (eksempel på god løsning): "Make five slides for a meeting with buyers at mid-sized online stores. They should book a tour. The message is that we have room for their goods all year. The look should be calm, precise and Nordic."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Make a nice presentation about our warehouse."

## Miwas afrunding
You described the style with three words. Maybe you already have a presentation that shows exactly what you mean. You show it to Copilot in the last lesson of the module.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Nothing in particular. The lesson mentions no buttons.
- Kilde til fakta: Mindforward's own suggestion for good practice. The edited version of December 20, 2026, where the lesson was 3.1.

---

# Lektion 3.6: Show Copilot what you mean

- id: copilot-3-6
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): You can use a file as a reference and say what should be copied and what should be replaced.
- Rytme: Video → Text field → Quiz
- Måltype: Writing
- Hjælp: Vist
- Kæde: ingen
- Licens: Yes for referring to files in the organization. TJEK
- Plankrav hos Microsoft: Referring to files in the organization with a slash needs the add-on license (TJEK). Without a license, you attach the file.
- Status: Draft from the edited version of December 20, 2026. TJEK: button names and menu paths have not been seen in the app. TJEK: whether referring with a slash needs a license. The video has not been made yet.
- Anslået tid: 9 min.
- Opdateret: December 21, 2026

## Miwas indledning
- Med kontekst: Try covering the logo on the first slide with your hand, {fornavn}. Can you still see who made it? Now you show Copilot an example of what you mean.
- Fallback: Try covering the logo on the first slide with your hand. Can you still see who made it? Now you show Copilot an example of what you mean.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): A reference is an example you show Copilot. A style is easier to show than to explain, and an example says more than three adjectives. It could be a presentation where you especially like the way you talk about the warehouse.

  Maybe it starts with a question from a customer. You would like to use that opening again. The prices, on the other hand, need to come from the new memo.

  **Refer to the file.** Use a slash, as you learned in Find a file with a slash. If you do not have that option, attach the file.

  **Choose something your company made itself,** for example a sales presentation or a memo that colleagues often come back to.

  **Write what role the example should play**

  - **What should stay the same?** Maybe the structure, the order or the tone.
  - **What should be replaced?** Write where the new text and numbers should come from.

  **An example**

  "Keep the structure and tone from this presentation, and fill it with the content from my memo."

  **Check afterward** whether old numbers or customer names have come along into the new presentation.

  **Stick to your own material.** You learned the rules about copyright in Use AI images without breaking copyright.

  A reference shows what you want to borrow for a single task. The template from Use your brand template collects what should be the same every time.
- Video, titel: With and without a reference
- Video, længde: 1:40
- Video, manuskript: From the edited version. The video has not been made yet.
  1. Screen: a request with the five parts is sent. Speak: "Here are the five pieces of information about the meeting with the new customer."
  2. Screen: a neat but neutral draft. Speak: "If we hide the logo, it is hard to recognize Nordlys."
  3. Screen: Kim types a slash and selects Sales presentation 2026. Speak: "With a slash, we find Sales presentation 2026."
  4. Screen: the message "Keep the structure and tone. Replace the content with my memo." Speak: "We keep the structure and the tone. The content should come from the new memo."
  5. Screen: a new draft with the same structure as the old one. Speak: "Look at the order. It now follows the example we chose."

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Find something your company made itself that a new presentation for {modtagere} should look like. Write the message you send with the reference. Write the name of the file, not customer names or confidential numbers.
- Opgave, egen opgave (fallback): Find something your company made itself that a new presentation should look like. Write the message you send with the reference. Write the name of the file, not customer names or confidential numbers.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim has Sales presentation 2026 and her own notes about the warehouse. Write a message that makes it clear what Copilot should take from each of the two sources.
- Opgave, rollevariant salg: You have your sales presentation and want three slides for a specific customer in the same style. Write the message. No customer names.
- Opgave, rollevariant marketing: You have last month's newsletter and want a new one with the same structure. Write the message.
- Opgave, rollevariant økonomi: You have last quarter's presentation for management and want this quarter's in the same layout. Write the message. Write the name of the source, not the numbers.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Sales presentation 2026 in `content/sandbox-world/files/` for the case. TJEK: Kim's memo about the warehouse does not exist as a file; the exercise only grades the message.
- Kriterier:
  1. id: fil | beskrivelse: Points to a specific file.
  2. id: behold | beskrivelse: Says what should be kept.
  3. id: skift | beskrivelse: Says what should be replaced.
  4. id: eget | beskrivelse: Uses your own material, not someone else's. | skal: ja
- Hint 1: What is it about the reference that you like?
- Hint 2: Write one sentence with "keep" and one with "replace".
- Hint 3 (eksempel på god løsning): "Keep the structure, order and tone from Sales presentation 2026. Replace the text and numbers with the content from my memo about the warehouse. Make five slides."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Make it like the competitor's presentation."

## Miwas afrunding
Now you can order, show, edit and illustrate a presentation that looks like your company. That was the module about design. Before you show the presentation to the customer, you may want a colleague to read it. The next module is about using Copilot together with your team.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Whether referring with a slash needs a license.
- Kilde til fakta: Mindforward's own suggestion for good practice. The edited version of December 20, 2026, where the lesson was 3.2.
- Ny fil (forslag): a short memo about the warehouse for Kim, if the case should be solvable with real files in the practice copy.
