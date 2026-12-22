# ChatGPT · Modul 3: Design

*Make designs that look professional and look like your company.*

Written from `lektionsskabelon.md` (with the KLIK SELV section), `specifikationer/chatgpt.md` and `pensumkort-data.json`. Draft, December 15, 2026.

| Lesson | Goal type | Format | Help | Chain | Time |
| --- | --- | --- | --- | --- | --- |
| 3.1 Write a brief a designer could use | Phrasing | Text → Text box → Quiz | Shown | Design | 8 min |
| 3.2 Show ChatGPT what you mean | Phrasing | Text → Text box → Quiz | Supported | Design | 8 min |
| 3.3 Make it look like your company | Operation | Text → Try it yourself → Quiz | Shown | Your style | 6 min |
| 3.4 Make images that match your style | Phrasing | Text → Text box → Quiz | Supported | Your style | 8 min |
| 3.5 Make a presentation people can follow | Operation + writing | Text → Try it yourself → Text box → Quiz | On your own | Your style | 10 min |
| 3.6 Revise until it's good | Phrasing | Text → Text box → Quiz | On your own | Design | 8 min |
| 3.7 Make a page people can click through | Oversight | Video → Try it yourself → Quiz | Shown | ingen | 7 min |

The module's job: The learner picks up the habits that make the difference between a design that obviously comes from AI and one you can send to a customer. The learner isn't a designer. They need to be able to do three things: brief precisely, show what they mean, and see what's wrong.

The same task runs through the whole module: a one-pager and five slides for new customers about Nordlys' warehouse, in Nordlys' visual identity (CVI). The learner can choose their own task.

**New file for the whole module:** Nordlys Logistik's slide deck with logo, colors and fonts, and one older one-pager that Nordlys likes. The same material as in the Claude and Copilot courses. The content for the slides can be taken from `salgspraesentation-2026.md` and `prisliste-2026.csv`.

The quiz for each lesson is in `kilde-v2/quiz/chatgpt-modul-3.json`.

---

# Lektion 3.1: Write a brief a designer could use

- id: chatgpt-3-1
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): You can write a design brief with five parts: purpose, audience, message, format and look.
- Rytme: standard
- Plankrav hos OpenAI: All plans.
- Status hos OpenAI: The lesson is about briefing and mentions no buttons. No TJEK.
- Anslået tid: 8 min
- Opdateret: December 15, 2026
- Måltype: Phrasing
- Hjælp: Vist
- Kæde: Design

## Miwas indledning
- Med kontekst: Imagine you're a buyer at an online store, {fornavn}. The Christmas goods are on their way, and the warehouse is full. You get an email from Nordlys. What would it have to say to make you call? That's decided by the brief, and now you'll learn to write it.
- Fallback: Imagine you're a buyer at an online store. The Christmas goods are on their way, and the warehouse is full. You get an email from Nordlys. What would it have to say to make you call? That's decided by the brief, and now you'll learn to write it.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): ChatGPT can make images, presentations, documents and small web pages. What you get is a first draft, and the work starts with your brief.

  Use it when you would otherwise start from a blank page. You save the first hour, but you still need to revise.

  Most bad AI design comes from a one-line brief. Then ChatGPT guesses, and the guess looks like everything else. What would you tell a designer who was making the page? Give ChatGPT the same five pieces of information:

  - **Purpose:** What should the recipient do afterward? Book a meeting, say yes, call.
  - **Audience:** Who sees it, and where? A buyer on a phone is not a CEO in a meeting.
  - **Message:** The one thing they should remember. If you have three, you have none.
  - **Format:** A4, slide or post, and where it will be used.
  - **Look:** three words, such as calm, precise, Nordic. "Nice" doesn't say anything, because everyone wants it nice.

  The part that's most often missing is the message.

  Imagine what you would draw yourself from each of these two briefs:

  Weak: "Make a flyer about our warehouse."

  Good: "Make an A4 one-pager for new online store customers who are thinking about moving their warehouse. They should book a meeting with us afterward. Message: Orders placed before 2 p.m. ship the same day. It should work as a PDF sent after a first call. Look: calm, precise, Nordic."

  In the first one, the recipient might as well be a new employee. In the second, you know who will read the page and what they should do afterward.

  The good brief is longer. In return, you revise less afterward.
- Teaser til næste lektion (vises sidst, 5–10 sek.): A still image of Nordlys' old one-pager next to the message box with the text "Next time: Show ChatGPT what you mean". It shows where to start, not how. TJEK: The format is Text; the teaser can also be shown as a short clip if the lesson gets a video.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, solution (Vist)
- Opgave, egen opgave (med pladsholdere): Write a brief for a design you'll soon need in your work with {opgave_1}, and that {modtagere} will see. Use the five parts: purpose, audience, message, format and look. You don't need to send it yet. Remove names and confidential numbers.
- Opgave, egen opgave (fallback): Write a brief for a design you'll soon need in your work: a post, a one-pager or a few slides. Use the five parts: purpose, audience, message, format and look. You don't need to send it yet. Remove names and confidential numbers.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Nordlys would like more customers like Bølgegrøn Kaffe. Kim needs to make a one-pager about the warehouse for new customers. Write the brief, and use all five parts.
- Opgave, rollevariant salg: Write the brief for a one-pager you can send after a first meeting with a new online store customer. It should get the customer to ask for a quote. Use the five parts.
- Opgave, rollevariant marketing: Write the brief for a LinkedIn post about Nordlys having cold storage. It should get online stores that sell coffee and wine to contact you. Use the five parts.
- Opgave, rollevariant økonomi: Write the brief for one slide for the management meeting about how warehouse occupancy develops in the run-up to Christmas. Management needs to decide whether to rent extra space. Use the five parts.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): `salgspraesentation-2026.md` and `lagerbelaegning-uge-40-52.csv` from Nordlys' files can be used for the case and the role variants.
- Kriterier:
  1. id: formaal | beskrivelse: Says what the recipient should do afterward.
  2. id: modtager | beskrivelse: Says who sees it, and where.
  3. id: budskab | beskrivelse: Has one message, not a list of topics.
  4. id: format_udtryk | beskrivelse: States the format and the look in concrete words, not just "nice" or "professional".
- Hint 1: Imagine the recipient has looked at your material for five seconds. What should they remember, and what should they do afterward?
- Hint 2: Write one short line for each of the five parts: purpose, audience, message, format and look. The message is the one thing they should remember. The look is three words.
- Hint 3 (eksempel på god løsning): "Make an A4 one-pager for new online store customers who are thinking about moving their warehouse. Purpose: They should book a meeting with us. Audience: the owner of a small online store, who reads it on a computer after a first call. Message: Orders placed before 2 p.m. ship the same day. Format: A4, sent as a PDF. Look: calm, precise, Nordic."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Make a nice and professional one-pager about our warehouse, capacity, prices, delivery and service."

## Miwas afrunding
Your brief now has everything ChatGPT needs, and you've chosen three words for the style. Maybe your company already has old material that shows exactly what you mean. Next time, you'll give it to ChatGPT as an example.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Only the list of what ChatGPT can make. The five parts don't go out of date.
- Kilde til fakta: The specification for the ChatGPT course, December 14, 2026. Facts about Nordlys from `salgspraesentation-2026.md`.

---

# Lektion 3.2: Show ChatGPT what you mean

- id: chatgpt-3-2
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): You can use a reference file and say what to copy and what to replace.
- Rytme: standard
- Plankrav hos OpenAI: Plus. Anyone can do the exercise on any plan, because the learner writes the message that goes with the reference.
- Status hos OpenAI: Reference files are described on OpenAI's help page about documents, spreadsheets and presentations in Work, seen December 14, 2026. TJEK: whether a reference also works in an ordinary chat on Free and Go.
- Anslået tid: 8 min
- Opdateret: December 15, 2026
- Måltype: Phrasing
- Hjælp: Støttet
- Kæde: Design

## Miwas indledning
- Med kontekst: "It just doesn't look like us." Have you ever thought that about a draft, {fornavn}? Your brief is ready. Now you'll find something your company made and give it as an example, so ChatGPT doesn't have to guess the style.
- Fallback: "It just doesn't look like us." Have you ever thought that about a draft? Your brief is ready. Now you'll find something your company made and give it as an example, so ChatGPT doesn't have to guess the style.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Requires Plus. If you're on Free, you can still do the exercise.

  A reference is a file you show ChatGPT as an example, so it can see what you want to carry over. It can be a one-pager, a slide or a document.

  Use one when you have a specific style in mind. A style is hard to describe in words and easy to show. Maybe there's good space around the prices on your old one-pager. You want to keep that layout, even though the prices have changed.

  Without a reference, the result looks nice, but it could be from anyone. With a reference, it looks like something your company made.

  Here's how to use a reference:

  - **Use something your company made and likes.** An old one-pager, a slide deck, a newsletter.
  - **Say what it should keep.** Layout, colors, tone, order.
  - **Say what it should replace.** Usually the content. Write where the new text and numbers should come from.

  A good example:

  "Keep the headings, table layout and tone from this one-pager, and fill it with the content from my notes."

  If you only say "make something in this style", ChatGPT guesses what the style is. It may copy the old text along with it. So read the numbers on the new page afterward: Did an old price or a customer name come along?

  Don't use other people's designs as a reference, not even a competitor's. The rules are in the Understand AI lesson "Use AI images without breaking copyright".

  A reference is for one task. If everyone needs to use the same layout week after week, you can save a template.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint after 2 attempts (Støttet)
- Opgave, egen opgave (med pladsholdere): Find a file your company made and likes, and that a new design for {opgave_1} should look like. Write the message you send with the file: Say which file it is, what ChatGPT should keep, and what it should replace. Remove names and confidential numbers.
- Opgave, egen opgave (fallback): Find a file your company made and likes, and that a new design from your work should look like. Write the message you send with the file: Say which file it is, what ChatGPT should keep, and what it should replace. Remove names and confidential numbers.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim needs to make the new one-pager for customers like Bølgegrøn Kaffe. Kim has Nordlys' old one-pager, which is attached as a reference, and new notes about the warehouse. Write the message that tells ChatGPT what should come from each of the two.
- Opgave, rollevariant salg: You need to make a quote for Fjordlys Møbler. Use Nordlys' standard contract as a reference for the layout. Write the message that goes with it.
- Opgave, rollevariant marketing: You need to make the December issue of the newsletter. Use the October draft as a reference. Write the message that goes with it.
- Opgave, rollevariant økonomi: You need to make a new page for the budget follow-up. Use last quarter's page in Budget 2026 as a reference. Write the message that goes with it.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): New file: Nordlys' old one-pager. For the role variants: `standardkontrakt-3pl.md`, `nyhedsbrev-oktober-kladde.md` and Budget 2026 (`budget.json`).
- Kriterier:
  1. id: bestemt_fil | beskrivelse: Points to a specific file as the reference.
  2. id: behold | beskrivelse: Says what to keep, such as layout, colors or tone.
  3. id: skift | beskrivelse: Says what to replace, such as the content.
  4. id: eget_materiale | beskrivelse: Uses the company's own material as the reference, not other people's designs. | skal: ja
- Hint 1: What is it about the reference that you like and want again? And what must not come along?
- Hint 2: Write two sentences: one that starts with "Keep", and one that starts with "Replace".
- Hint 3 (eksempel på god løsning): "The attached one-pager is ours from 2025, and we like it. Keep the layout with the heading at the top, the three columns and the table at the bottom, and keep the colors and the tone. Replace the content with the text from my notes about the warehouse. Don't use the old text."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Make something in the same style as that brochure from a competitor I found online."

## Miwas afrunding
Now ChatGPT knows what to keep and what to replace. Soon you'll make five slides, and it would be nice if the logo sat in the same place on all of them. You'll take care of that next time, in "Make it look like your company".

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The plan requirement and whether references only work in Work. The habit of saying "keep" and "replace" doesn't go out of date.
- Kilde til fakta: OpenAI's help page about documents, spreadsheets and presentations in Work, seen December 14, 2026 (via the specification).

---

# Lektion 3.3: Make it look like your company

- id: chatgpt-3-3
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): You can save your company's file as a template and build new things in it, so your visual identity comes along every time.
- Rytme: kort
- Plankrav hos OpenAI: Plus. TJEK. The click-through exercise takes place in the practice copy, so Free users can take the lesson.
- Status hos OpenAI: Template Creator, Library and @Documents, @Spreadsheets and @Presentations seen December 14, 2026 (via the specification). TJEK: whether templates can be shared with the whole workspace. TJEK: the name of Template Creator in an English-language account.
- Anslået tid: 6 min
- Opdateret: December 15, 2026
- Måltype: Operation
- Hjælp: Vist
- Kæde: Your style

## Miwas indledning
- Med kontekst: Which file would you give a new colleague, {fornavn}, if their first task of the day was to make a presentation in Nordlys' colors? Now you'll save that file once, so the logo and colors come along every time.
- Fallback: Which file would you give a new colleague if their first task of the day was to make a presentation in Nordlys' colors? Now you'll save that file once, so the logo and colors come along every time.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Requires Plus. If you're on Free, you click through it in the practice copy.

  A template is a file ChatGPT uses as a fixed layout when it makes new files. CVI is your visual identity: logo, colors and fonts.

  Use a template so everything you make looks like your company, without having to explain it every time. Then you can spend the time on what the customer needs to know. If you only need to make one thing in a specific style, a reference is enough.

  Think of the difference between the old one-pager and the slide deck you use for customer meetings:

  - **A reference** is for one task. You show it, and then it's used.
  - **A template** is something you save and use again and again.

  Here's how:

  - **Find the templates under Library.** Here you open Template Creator and save your file.
  - **Start something new in the template.** In the message box, type @Presentations, @Documents or @Spreadsheets and choose your template.
  - **Let someone who knows your visual identity choose the file.** Otherwise, you might save an old version, and the wrong logo shows up on every new slide.

  Templates you make on the web and templates you save on your computer are separate. Make them in one place.

  Check three things every time before you share:

  - **The logo** is the right version and hasn't been redrawn.
  - **The colors** match yours.
  - **The font** is yours, in the small text too.
- Teaser til næste lektion (vises sidst, 5–10 sek.): The new presentation in Nordlys' template with an empty image box and the text "Next time: Make images that match your style". It shows where to start, not how.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: sidebar with Library, Library with Template Creator, file picker with Nordlys' files, saved template, message box with the @ menu (@Documents, @Spreadsheets, @Presentations).
- Hjælp: Vist. Highlighting and hints from the start.
- Miwas indledning: You'll save Nordlys' slide deck as a template and start a new presentation in it. I'll give you one thing at a time.
- Trin:
  1. instruktion: The templates are in the same place as your files. Open Library. | mål: Library | kvittering: This is where your files, images and templates are. | fejlklik: Plugins: Those are connections to other apps. You're looking for Library. | hint: Library lights up
  2. instruktion: Open the place where you make a new template. | mål: Template Creator | kvittering: This is where you save a file as a fixed layout. | fejlklik: A file in the list: That only opens the file. You need to make a template. | hint: Template Creator lights up
  3. instruktion: Choose the file that has Nordlys' logo, colors and fonts. | mål: Nordlys slide deck | kvittering: That's the file the visual identity should come from. | fejlklik: Sales presentation 2026: It has the content, but not the visual identity. Choose the slide deck. | hint: Nordlys slide deck lights up
  4. instruktion: Save the template. | mål: Save | kvittering: Saved. Now you can use it again and again. | fejlklik: Close: Then the template isn't saved. | hint: Save lights up
  5. instruktion: Start a new presentation in the template. Use @ in the message box. | mål: @Presentations → Nordlys slide deck | kvittering: The new presentation now uses your logo, colors and fonts. | fejlklik: @Documents: That's for documents. You need to make a presentation. | hint: @Presentations lights up
- Miwas afrunding: The template is saved, and the new presentation has been started in it. Hold it up against the original, and check the logo, colors and font before you share anything.

## Miwas afrunding
Now what you make looks like Nordlys from the start. The template gives you the logo, colors and fonts. But what about the images of the warehouse, the van and the packing table? Next time, you'll make them belong together.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The name Template Creator, that it's under Library, the @ names in the message box, the plan requirement and whether web and computer are still separate. The difference between a reference and a template and the three things to check don't go out of date.
- Kilde til fakta: The specification for the ChatGPT course (seen in ChatGPT December 14, 2026). New file: Nordlys' slide deck with the visual identity.

---

# Lektion 3.4: Make images that match your style

- id: chatgpt-3-4
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): You can order images that look consistent with each other, and change one thing at a time.
- Rytme: standard
- Plankrav hos OpenAI: All plans, with only a few images on Free. TJEK: the exact number on Free and Go.
- Status hos OpenAI: ChatGPT Images 2.5 was released September 8, 2026 with more precise editing (OpenAI's release notes, seen December 14, 2026).
- Anslået tid: 8 min
- Opdateret: December 15, 2026
- Måltype: Phrasing
- Hjælp: Støttet
- Kæde: Your style

## Miwas indledning
- Med kontekst: Imagine three images on a table, {fornavn}: the warehouse, the van and the packing table. Which details would make you think they were taken on the same day? The template controls the logo, colors and fonts. Now the images need to fit in too.
- Fallback: Imagine three images on a table: the warehouse, the van and the packing table. Which details would make you think they were taken on the same day? The template controls the logo, colors and fonts. Now the images need to fit in too.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): ChatGPT can make images from a description and change a detail in them afterward. It works on all plans, but Free only gives you a few images.

  Use it for illustrations in slides, posts and internal materials. If you need images of your own people or your own products, take real photos.

  If you ask for three images separately, you get three styles. Four habits make them look consistent:

  - **Describe four things separately:** subject, style, light and format.
  - **Write one style description,** and use it word for word for all images in the same material. Only change the subject. Save the description, so you can copy it.
  - **Change one thing at a time,** and say what should stay as it is. "Make the sky gray. Keep the truck and the angle."
  - **Leave your logo out.** ChatGPT redraws it, and then it's no longer your logo. Add the original logo afterward.

  An example of a style description:

  "Style: calm photos with natural daylight, slightly cool colors, no text in the image, lots of space around the subject. Format: 16:9 for slides."

  Use the same description for the warehouse, the van and the packing table. Put the images side by side, and see whether the light and colors match. Then they look like they were taken on the same day.

  Copyright and labeling of AI images are covered in the Understand AI lesson "Use AI images without breaking copyright".
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint after 2 attempts (Støttet)
- Opgave, egen opgave (med pladsholdere): Think of material for {opgave_1} that needs several images. Write a style description of three lines that fits your company, and then write an order for one image that uses it. Send the order, and change one thing in the image afterward. No real people, logos or trademarks.
- Opgave, egen opgave (fallback): Think of material from your work that needs several images. Write a style description of three lines that fits your company, and then write an order for one image that uses it. Send the order, and change one thing in the image afterward. No real people, logos or trademarks.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim needs three images for the new one-pager for customers like Bølgegrøn Kaffe: the warehouse, a van and the packing table. Describe a style that fits Nordlys in three lines, and use it when you order the first image.
- Opgave, rollevariant salg: You need images for five slides for a sales meeting with a wine shop. Write the style description, and order the image for the title slide: the cold storage.
- Opgave, rollevariant marketing: You need a series of three posts in the run-up to Christmas. Write the style description, and order the first image: packages ready to ship.
- Opgave, rollevariant økonomi: You need one image for the cover of the quarterly report. Write a style description you can reuse next quarter, and order the image.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): None. The practice environment shows a finished image as the answer. TJEK: whether the practice environment can make and edit images, or only show a fixed example.
- Kriterier:
  1. id: genbrugelig_stil | beskrivelse: The style description is written so it can be used word for word for several images.
  2. id: motiv_format | beskrivelse: The order states the subject and the format.
  3. id: ingen_personer_logoer | beskrivelse: Contains no real people, logos or other companies' trademarks. | skal: ja
- Hint 1: What would three images need to look like for people to see that they belong together? What's the same in all of them is the style description.
- Hint 2: Write the style description as three lines: style, light and format. Then write the subject separately in the order.
- Hint 3 (eksempel på god løsning): "Style description: Calm photos with natural daylight and slightly cool colors. No text and no logos in the image, lots of space around the subject. Format 16:9 for slides. Order: Use the style description. Subject: a bright warehouse with racks of pallets, seen from the aisle. No people." Change: "Make the racks a little lower. Keep the light and the angle."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "Make a nice image of our warehouse with our logo on the wall and Kim in front."

## Miwas afrunding
You can reuse your style description for all the images in the material. But can the customer also see what you want to say from the back row? Next time, you'll pull it all together in a presentation, and you'll do that on your own.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The number of images on Free and Go, the version name ChatGPT Images 2.5, and how well editing keeps the rest of the image. The four habits don't go out of date.
- Kilde til fakta: OpenAI's release notes, seen December 14, 2026 (via the specification).

---

# Lektion 3.5: Make a presentation people can follow

- id: chatgpt-3-5
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): You can get a presentation where each slide has one message, and you approve the outline before any slides are made.
- Rytme: dobbelt øvelse
- Plankrav hos OpenAI: Plus. The click-through exercise takes place in the practice copy, so Free users can take the lesson.
- Status hos OpenAI: Work and @Presentations seen December 14, 2026 (via the specification). TJEK: which file types the presentation can be downloaded as. TJEK: what the switch between Chat and Work is called in an English-language account.
- Anslået tid: 10 min
- Opdateret: December 15, 2026
- Måltype: Operation + writing
- Hjælp: Selv
- Kæde: Your style

## Miwas indledning
- Med kontekst: "Prices". That's the whole heading on the third slide, {fornavn}. If you were the buyer, what would you ask? You have the template and the images. Now they become a presentation, and you'll do it on your own.
- Fallback: "Prices". That's the whole heading on the third slide. If you were the buyer, what would you ask? You have the template and the images. Now they become a presentation, and you'll do it on your own.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Requires Plus. If you're on Free, you click through it in the practice copy.

  In Work, ChatGPT can build a presentation as a file you can open and edit. Work is the way of working where ChatGPT completes a whole task. You switch to it with the switch next to the message box.

  Use it for a first draft when you have the content, but not the slides. If you only need three points for a meeting, an ordinary chat is enough.

  Three habits turn it into a presentation people can follow:

  - **Get the outline first.** Ask for one line per slide, and move the lines around before anything is made. It's much easier to move a line than a finished slide.
  - **Write one message per slide as the heading.** "Orders placed before 2 p.m. ship the same day", not "Delivery". Someone who reads only the headings should understand the whole presentation.
  - **Say what the audience should do after the last slide.** Book a meeting, say yes, ask for a quote.

  Read the headings out loud to a colleague. If you feel like adding an explanation, write it into the heading. "Prices" becomes "Storage costs DKK 32 per pallet per week".

  Choose @Presentations and your template, so the slides look like your company.

  Check numbers and names against the source before you show anything. A nice slide can still show a wrong number. Check at least one number against the file, as in the lesson "Analyze a spreadsheet". Also check whether the price is per pallet, per package or per week.

  Change one thing at a time in the result: "Slide three has too much text. Cut it down to three points, and keep the rest."
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: message box with the Chat/Work switch, attach menu with Nordlys' files, the @ menu with @Presentations and Nordlys' template, three finished requests to choose from.
- Hjælp: Selv. No hints and no highlighting.
- Miwas indledning: You'll order an outline for five slides about Nordlys' warehouse. Do it in the order that makes sense to you. I'll only speak up if something is wrong.
- Trin:
  1. instruktion: Switch to the way of working where ChatGPT makes a file. | mål: Work | kvittering: You're in Work. | fejlklik: Think: That makes the answer more thorough, but doesn't give you a file. | hint: no hints
  2. instruktion: Attach the note with the content for the presentation. | mål: The + button → Sales presentation 2026 | kvittering: The note is attached. | fejlklik: Payroll overview: That doesn't belong in a customer presentation. | hint: no hints
  3. instruktion: Choose that it should be a presentation in Nordlys' template. | mål: @Presentations → Nordlys slide deck | kvittering: The presentation will be made in your template. | fejlklik: @Documents: That gives you a document, not slides. | hint: no hints
  4. instruktion: Choose the request that gives you the right first step, and send it. | mål: "First, make an outline for five slides with one line per slide. Each line is a message. Don't make any slides until I've approved it." | kvittering: You get the outline first and can revise it before any slides are made. | fejlklik: "Make five nice slides about our warehouse": Then you get finished slides without having seen the outline. | hint: no hints
- Miwas afrunding: The outline is on its way. Now the headings need to become messages.

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: no hints (Selv). Hints 1–3 are used only in "Tag med" and in the review afterward.
- Opgave, egen opgave (med pladsholdere): Choose something for {opgave_2} that you'll soon present to {modtagere}. Write an outline of five slides. Make each heading a full sentence with one message, and let the last slide say what the audience should do. Remove names and confidential numbers.
- Opgave, egen opgave (fallback): Choose something from your work that you'll soon present to others. Write an outline of five slides. Make each heading a full sentence with one message, and let the last slide say what the audience should do. Remove names and confidential numbers.
- Opgave, eksempel-case (Bølgegrøn Kaffe): ChatGPT has made an outline for five slides about Nordlys' warehouse for new customers like Bølgegrøn Kaffe. The headings are Background, Warehouse, Prices, Delivery and Wrap-up. Rewrite them as five sentences with one message each, and end with what the customer should do. Use the numbers from Nordlys' files.
- Opgave, rollevariant salg: Rewrite the headings for a sales meeting with Kragsø Vin, a wine company that is considering cold storage. The last slide should get them to ask for a quote.
- Opgave, rollevariant marketing: Rewrite the headings for a short presentation to the sales team about the Christmas campaign. The last slide should say what the salespeople should do in week 47.
- Opgave, rollevariant økonomi: Rewrite the headings for the management meeting about warehouse occupancy in the run-up to Christmas. The last slide should ask management for a decision about extra space.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): The outline with the five headings: Background, Warehouse, Prices, Delivery, Wrap-up. Nordlys' files: `salgspraesentation-2026.md`, `prisliste-2026.csv`, `lagerbelaegning-uge-40-52.csv`, `moedereferat-driftsmoede-uge-40.md`.
- Kriterier:
  1. id: budskab_pr_slide | beskrivelse: Each heading is a full sentence with a message.
  2. id: sidste_slide | beskrivelse: The last slide says what the audience should do.
  3. id: tal_fra_kilden | beskrivelse: The numbers come from the files or from the learner's own sources and aren't made up.
- Hint 1: Read only the headings out loud. What should the audience remember from each slide, and can they understand it without seeing the rest?
- Hint 2: Write each heading as a sentence with a verb and preferably a number. The last heading starts with what the audience should do.
- Hint 3 (eksempel på god løsning): "1. Online stores grow faster than their warehouses. 2. We have 6,500 m² of warehouse space, including cold storage. 3. Storage costs DKK 32 per pallet per week. 4. Orders placed before 2 p.m. ship the same day. 5. Book a meeting, and we'll send a quote within two business days."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "1. About us. 2. Our warehouse. 3. Prices. 4. Delivery. 5. Questions?"

## Miwas afrunding
Five headings you can understand without the rest. That's a presentation people can follow. On a slide, the message gets a whole heading. On the one-pager, it has to share the space with everything else. Next time, you'll look at it with fresh eyes, in "Revise until it's good".

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The name Work, the switch next to the message box, @Presentations, the plan requirement and the file types. The three habits don't go out of date.
- Kilde til fakta: The specification for the ChatGPT course (December 14, 2026). Builds on the old lesson 6.3 "Get a finished presentation or report". The numbers in hint 3 come from `salgspraesentation-2026.md`.
- Genbrug: From the old 6.3, the thinking behind "Who will see it", changing one thing at a time and checking the numbers are kept in the text. The old free task (order a whole presentation) has been replaced with the specification's exercise (rewrite the headings), because the click-through exercise now covers the ordering.

---

# Lektion 3.6: Revise until it's good

- id: chatgpt-3-6
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): You can see what's wrong with a design and say it so ChatGPT can fix it.
- Rytme: standard
- Plankrav hos OpenAI: All plans.
- Status hos OpenAI: The lesson is about judging and revising and mentions no buttons. No TJEK.
- Anslået tid: 8 min
- Opdateret: December 15, 2026
- Måltype: Phrasing
- Hjælp: Selv
- Kæde: Design

## Miwas indledning
- Med kontekst: Give yourself three seconds, {fornavn}. Look at the draft, put it away, and say out loud what you remember. With a brief and a reference, you have a good draft. Now you'll finish it, and you'll do it on your own.
- Fallback: Give yourself three seconds. Look at the draft, put it away, and say out loud what you remember. With a brief and a reference, you have a good draft. Now you'll finish it, and you'll do it on your own.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): The first draft is rarely good. The difference is in the revisions.

  Revisions take you from "nice enough" to something you'd send to a customer. You don't need to be a designer. You need to see what's wrong and say it.

  Notice what you saw first. Was that what the customer should remember? Then look for five things, in this order:

  - **Can I see the message in three seconds?**
  - **Is there too much on the page?**
  - **Does the eye go to the right place first?**
  - **Is there space around things?**
  - **Does it look like us?**

  Say what's wrong, and why, so specifically that a colleague could make the change. "Make it nicer" just gets you a new guess.

  Weak: "It looks messy."

  Good: "Three things are competing for attention. Make the heading the biggest, and move the price list down."

  The good revision says where the problem is and what should change.

  Change one thing at a time, and try the three seconds again. Then you can see whether the change worked, and ChatGPT doesn't redo what was already good.

  Two tricks when you're stuck:

  - **Ask for three variants** when you don't know what you want. Then you can point to the one that's closest. It's easier to point than to explain.
  - **Ask ChatGPT to compare the draft with your brief** and say where it differs. Then the revisions are served to you.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: no hints (Selv). Hints 1–3 are used only in "Tag med" and in the review afterward.
- Opgave, egen opgave (med pladsholdere): Take a draft ChatGPT has made for you for {opgave_1} that you're not happy with, or the one-pager shown below. Go through the five things. Then write the revision you would send to ChatGPT: point to a specific place, say what's wrong and why, and ask for one change. Remove names and confidential numbers.
- Opgave, egen opgave (fallback): Take a draft ChatGPT has made for you that you're not happy with, or the one-pager shown below. Go through the five things. Then write the revision you would send to ChatGPT: point to a specific place, say what's wrong and why, and ask for one change. Remove names and confidential numbers.
- Opgave, eksempel-case (Bølgegrøn Kaffe): ChatGPT has made a draft of Nordlys' one-pager for new customers like Bølgegrøn Kaffe. It has four fonts, no heading and the logo in three sizes. Find the two most important things to fix. Then write your first revision for ChatGPT: where on the page the problem is, why it matters, and what you want to change. Stick to one thing at a time.
- Opgave, rollevariant salg: You get a quote sheet where the price is in small print at the bottom, and three images take up most of the space. Write the revision you would send first.
- Opgave, rollevariant marketing: You get a LinkedIn post with five messages and two colors that aren't yours. Write the revision you would send first.
- Opgave, rollevariant økonomi: You get a page for management with twelve numbers in the same size and no heading. Write the revision you would send first.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): New file: a one-pager with four fonts, no heading and the logo in three sizes. Answer key for judging the choice of things to fix: A heading with the message is missing (point 1), and there's too much on the page, because fonts and logos compete for attention (points 2 and 5).
- Kriterier:
  1. id: bestemt_sted | beskrivelse: Points to a specific place in the draft.
  2. id: hvad_og_hvorfor | beskrivelse: Says what's wrong, and why.
  3. id: en_ad_gangen | beskrivelse: Asks for one change at a time.
- Hint 1: Start with the first of the five things. Can you see the message in three seconds? What do you see first, and is it the most important thing?
- Hint 2: Write the revision in two parts: what's wrong, and what ChatGPT should do. Save the rest for the next revision.
- Hint 3 (eksempel på god løsning): "The page has no heading, so you can't see the message right away. Add a heading at the top: 'Orders placed before 2 p.m. ship the same day'. Make it the biggest thing on the page. Keep the rest as it is." Next revision: "Use only one font, the one from the template, and show the logo once, in the top left corner."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: same as hint 3
- Testeksempel, svag besvarelse: "It looks messy. Make it nicer and more professional."

## Miwas afrunding
You said what was wrong, and why. That's the kind of revision that works. Next time, Kim gets an idea: What if new customers could click their way to the answer themselves? You'll see it in "Make a page people can click through".

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Nothing. The lesson is about a way of thinking.
- Kilde til fakta: No product facts in the lesson. The specification's "Easy exercise (what's missing)" has been folded into the free task, because the curriculum map has only one text box.

---

# Lektion 3.7: Make a page people can click through

- id: chatgpt-3-7
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): You can turn an idea into a small page people can click around in and that you can show to others.
- Rytme: kort
- Plankrav hos OpenAI: Plus, Pro, Business and Enterprise. On Enterprise, an admin has to turn it on. The click-through exercise takes place in the practice copy, so Free users can take the lesson.
- Status hos OpenAI: Sites seen on OpenAI's help page "Creating and using ChatGPT Sites", December 14, 2026 (via the specification). On Enterprise, public publishing is turned off by default. TJEK: what the options for who can see the page are called. TJEK: the name of the private preview in an English-language account.
- Anslået tid: 7 min
- Opdateret: December 15, 2026
- Måltype: Oversight
- Hjælp: Vist
- Kæde: ingen

## Miwas indledning
- Med kontekst: Kim is trying to explain an idea in an email, {fornavn}. Halfway through the third paragraph, Kim realizes it would be better to show it. Some ideas only make sense once you can click through them. Now you'll watch ChatGPT build a small page.
- Fallback: Kim is trying to explain an idea in an email. Halfway through the third paragraph, Kim realizes it would be better to show it. Some ideas only make sense once you can click through them. Now you'll watch ChatGPT build a small page.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Requires Plus. On Enterprise, an admin has to turn it on. If you're on Free, you click through it in the practice copy.

  Sites is a feature where ChatGPT builds a small website or a simple tool. You describe it, ChatGPT builds it, and you can click around in it.

  Use it to show an idea to colleagues before anyone builds it for real, or for a small internal reference guide. It doesn't replace your real website. In the video, Kim builds a page that shows Nordlys' three services with price and deadline, and shows it to colleagues.

  Here's how:

  - **Start in Work.** Type "website" or @Sites in the message box.
  - **Describe it screen by screen,** including what the user should be able to do. "The home page shows three services. Click a service to see the price."
  - **Give it your one-pager as a reference,** so the page looks like your company.
  - **Look at it privately first.** Click around, and ask for one change at a time.
  - **Publish only when you know who can see it.** On Enterprise, public publishing is turned off by default.

  Never put personal data or confidential numbers on a page. The rules for sharing are in "Share an answer or a chat".
- Video, titel: From idea to a page you can click through
- Video, længde: 1:45
- Video, manuskript:
  1. skærm: the message box with the Chat/Work switch | speak: Kim has an idea. New customers ask the same thing every time: What does it cost, and when will my order ship? What if they could click their way to the answer?
  2. skærm: Work is selected, @Sites is in the message box | speak: ChatGPT builds a small page like that with Sites. Kim starts in Work and types @Sites.
  3. skærm: the description is in the message box, Nordlys' one-pager is attached | speak: Then he describes the page screen by screen. The home page shows three services. Click one, and you see the price and the deadline. He attaches your one-pager, so the page looks like Nordlys.
  4. skærm: ChatGPT is building, progress is shown | speak: Now ChatGPT is building. It takes a little while. Kim follows along, but he doesn't need to do anything.
  5. skærm: the private preview with the home page | speak: The page is ready, and only Kim can see it. He clicks around, just like a customer would.
  6. skærm: Kim clicks Warehouse and sees the price | speak: The price for storage is right. But the button to book a meeting is missing.
  7. skærm: the revision is in the message box | speak: He asks for one change: Add a button to book a meeting at the bottom of every page. Keep the rest.
  8. skærm: the revised page | speak: The button is there. The rest is unchanged.
  9. skærm: the choice of who can see the page | speak: Finally, he chooses who can see it. The page is for his colleagues, so it stays inside the company. If a page has confidential numbers on it, it shouldn't be published at all.
  10. skærm: the Nordlys page in full size | speak: An idea you can click through, in fifteen minutes. Now it's your turn.

## KLIK SELV
- Skærme: message box with the Chat/Work switch, finished description in the message box, ChatGPT building, private preview, three finished change requests, the choice of who can see the page.
- Hjælp: Vist. Highlighting and hints from the start.
- Miwas indledning: You'll build the page you just watched Kim build. The description is ready. I'll give you one thing at a time.
- Trin:
  1. instruktion: Sites is in the way of working where ChatGPT completes a whole task. Switch to it. | mål: Work | kvittering: You're in Work. | fejlklik: Think: That makes the answer more thorough, but doesn't build a page. | hint: Work lights up
  2. instruktion: The description of the page is ready in the message box. Send it. | mål: Send | kvittering: ChatGPT is building the page. Follow along. You don't need to do anything. | fejlklik: The + button: The one-pager is already attached. Send the description. | hint: Send lights up
  3. instruktion: The page is ready. Open it so only you can see it. | mål: Private preview | kvittering: Here you can click around without others seeing the page. | fejlklik: Share: Then you show it to others before you've seen it. | hint: The private preview lights up
  4. instruktion: The button to book a meeting is missing. Choose the revision that adds it without redoing the rest. | mål: "Add a button to book a meeting at the bottom of every page. Keep the rest as it is." | kvittering: One change, and the rest stays as it is. | fejlklik: "Make the page better": Then ChatGPT guesses and may redo what was good. | hint: The right revision lights up
  5. instruktion: The page is for your colleagues. Choose who can see it. | mål: Only people in your company | kvittering: Only your own people can see the page. | fejlklik: Anyone with the link: Then anyone who gets the link can see it. The page is only for your colleagues. | hint: The option lights up
- Miwas afrunding: The page is built, revised and shared with the right people. Remember: no personal data and no confidential numbers on a page.

## Miwas afrunding
Now you can show an idea instead of explaining it. Kim only showed the page to colleagues. But how much does a colleague need when you share a single answer from a chat? The next module is about sharing your work with your colleagues.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): The name Sites, @Sites, that you start in Work, the plan requirement, the admin's role on Enterprise and the names of the options for who can see the page. TJEK: "Only people in your company" is a placeholder name.
- Kilde til fakta: OpenAI's help page "Creating and using ChatGPT Sites", seen December 14, 2026 (via the specification).

---

# Tag med: Modul 3 · Design

This isn't a lesson. Copy what you can use.

**The brief in five parts**
- Purpose: What should the recipient do afterward?
- Audience: Who sees it, and where?
- Message: The one thing they should remember.
- Format: A4, slide or post, and where it will be used.
- Look: three words, such as calm, precise, Nordic.

**Template for a brief**
> Make [format] for [audience], who [situation]. Purpose: They should [action] afterward. Message: [one sentence]. Look: [three words].

**When you show a reference**
> Keep [layout, colors, tone] from the attached file. Replace the content with [my notes]. Don't use the old text.

**Reference or template**
- Reference: for one task.
- Template: saved and used again. Check the logo, colors and font before you share.

**Images that look consistent**
> Style: [style], [light], [colors]. No text and no logos in the image. Format: [format].
- Use the style description word for word for all images. Change one thing at a time. Add the logo afterward.

**The presentation**
> First, make an outline for [number] slides with one line per slide. Each line is a message. Don't make any slides until I've approved it.
- The heading is a full sentence. The last slide says what the audience should do. Check the numbers against the source.

**The five things to look for**
1. Can I see the message in three seconds?
2. Is there too much on the page?
3. Does the eye go to the right place first?
4. Is there space around things?
5. Does it look like us?

**A good revision**
> [What's wrong], because [why]. [One change]. Keep the rest as it is.

**A page people can click through**
- Describe it screen by screen. Look at it privately first. Publish only when you know who can see it. No personal data and no confidential numbers.
