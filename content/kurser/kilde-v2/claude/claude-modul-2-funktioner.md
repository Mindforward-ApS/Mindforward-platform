# Claude · Modul 2: Funktioner

*De værktøjer, der gør Claude til mere end en chat.*

Skrevet efter `lektionsskabelon.md` (med afsnittet KLIK SELV), `specifikationer/claude.md` og `pensumkort-data.json`. Knapnavne og menustier er fra UI-tjekket af den danske Claude-app 14. december 2026 (`mindforward-ui-tjek/rapport.md`, privat Max-konto). Udkast, 15. december 2026. Quizzen ligger i `kilde-v2/quiz/claude-modul-2.json`.

## Overblik

| Lektion | Måltype | Format | Hjælp | Kæde | Abonnement | Tid |
| --- | --- | --- | --- | --- | --- | --- |
| 2.1 Vælg hurtigt eller grundigt svar | Betjening | Tekst → Klik selv → Quiz | Støttet | Modeller | TJEK | 6 min. |
| 2.2 Saml arbejdet i et projekt | Betjening + skrivning | Video → Klik selv → Tekstfelt → Quiz | Vist | Projekter | Alle, med færre projekter på Free. TJEK | 10 min. |
| 2.3 Forbind mail, kalender og filer | Betjening | Tekst → Klik selv → Quiz | Vist | ingen | Alle | 7 min. |
| 2.4 Byg din første skill | Betjening + skrivning | Video → Klik selv → Tekstfelt → Quiz | Vist | Skills | TJEK for Free | 10 min. |
| 2.5 Brug en skill | Betjening | Tekst → Klik selv → Quiz | Støttet | Skills | TJEK for Free | 6 min. |
| 2.6 Installer et plugin | Betjening | Tekst → Klik selv → Quiz | Vist | Plugins | Alle | 6 min. |
| 2.7 Lav en artefakt, du kan dele | Betjening | Video → Klik selv → Quiz | Vist | Artefakter | Alle for dokumenter, præsentationer og design. Betalt for mere | 7 min. |
| 2.8 Lav research med kilder | Betjening + skrivning | Video → Klik selv → Tekstfelt → Quiz | Vist | ingen | Betalt. TJEK | 10 min. |
| 2.9 Analysér et regneark | Betjening + skrivning | Video → Klik selv → Tekstfelt → Quiz | Vist | ingen | TJEK | 10 min. |
| 2.10 Planlæg opgaver, der kører selv | Betjening | Tekst → Klik selv → Quiz | Vist | ingen | Betalt | 7 min. |

## Afvigelser og spørgsmål

1. **"Hurtigt eller grundigt svar" hedder Indsats i appen.** Det ligger i modelmenuen: Lav, Mellem (Anbefalet), Høj, Ekstra høj og Maks. Ved Maks står "4× eller mere forbrug". Lektion 2.1 bruger appens ord.
2. **Pensumkortet siger, at 2.6 slutter med en video-teaser,** men lektionens første trin er Tekst. Jeg har ikke lavet en video. Miwas afrunding peger i stedet frem mod "Byg et plugin til teamet".
3. **Specifikationens engelske navne er skiftet til appens danske:** Add = Tilføj, Create with Claude = Opret med Claude, Scheduled = Dit bibliotek › Planlagte, Artifacts = Dit bibliotek › Artefakter, Manual/Auto = Manuel/Automatisk.
4. **Tilladelser har fire valg i appen, ikke tre:** Tillad altid, Kræver godkendelse, Spørg altid og Blokeret. Forskellen på "Kræver godkendelse" og "Spørg altid" er ikke afklaret: TJEK.
5. **"Opret med Claude" ligger i menuen Tilføj på siden Plugins.** Det er ikke afklaret, om den laver en skill eller et plugin. 2.4 viser derfor også den sikre vej: Løs opgaven i en samtale, og bed Claude lave en skill ud fra den, fx med /skill-creator.
6. **Ny fil i 2.2:** Specifikationen nævner "retningslinjerne for klager", som ikke findes i `sandbox-world`. Klik selv bruger i stedet FAQ for kundeservice og toneguiden. Laves filen, kan den sættes ind i trin 7.
7. **2.9 bruger en fejl, der allerede ligger i Budget 2026:** Brændstof lægger kun Q1–Q3 sammen. Det er den største "afvigelse", og den er forkert. Det gør pointen "tjek ét tal selv" konkret.
8. **Klik selv har flere trin end specifikationen** i 2.1 (6), 2.2 (8), 2.4 (6), 2.5 (5), 2.7 (6), 2.8 (5), 2.9 (5) og 2.10 (7), fordi appens klikvej er længere. Alle er inden for 4–12.

---

# Lektion 2.1: Vælg hurtigt eller grundigt svar

- id: claude-2-1
- Modul: 2 · Funktioner
- Niveau: 2
- Læringsmål (én sætning): Du kan vælge, om Claude skal svare med det samme eller tænke sig om.
- Måltype: Betjening
- Hjælp: Støttet
- Kæde: Modeller
- Rytme: Tekst → Klik selv → Quiz
- Abonnement: TJEK
- Status: Set 14. december 2026: Modelknappen under skrivefeltet › Indsats › Lav, Mellem (Anbefalet), Høj, Ekstra høj, Maks. Ved Maks står "4× eller mere forbrug". TJEK: om Free har Indsats, og hvilke trin Free kan vælge. TJEK: om Indsats gælder alle modeller.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Husker du modelmenuen fra "Lær modellerne at kende"? {fornavn}, nederst i den samme menu ligger et valg mere: hvor grundigt Claude skal tænke, før den svarer.
- Fallback: Husker du modelmenuen fra "Lær modellerne at kende"? Nederst i den samme menu ligger et valg mere: hvor grundigt Claude skal tænke, før den svarer.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Du kan vælge, hvor meget Claude skal tænke, før den svarer. I appen hedder det Indsats.

  Det er til at få et hurtigt svar på det enkle og et grundigt svar på det, du selv ville bruge tid på. Grundigt tager længere tid og bruger mere af dit forbrug.

  Forskellen fra at vælge model: Modellen er, hvem der svarer. Indsats er, hvor grundigt den svarer.

  Indsats ligger i modelmenuen under skrivefeltet. Du har fem trin:

  - **Lav:** hurtigt svar. Til at omskrive en sætning, rette en stavefejl eller give tre idéer.
  - **Mellem:** appens anbefaling. Godt til det meste.
  - **Høj og Ekstra høj:** grundigt svar. Til at sammenligne flere muligheder, finde fejl i en plan, regne noget igennem eller læse et langt dokument.
  - **Maks:** til det allersværeste. Den bruger 4 gange så meget af dit forbrug eller mere, så brug den kun, når Høj ikke er nok.

  Tommelfingerregel: Kunne en dygtig kollega svare med det samme? Vælg Lav. Ville kollegaen bede om ti minutter? Vælg Høj.

  Et eksempel. Kim skal vælge mellem to fragtpartnere til Fyn. Med Lav får Kim et kort svar, der peger på den billigste. Med Høj sammenligner Claude pris, leveringstid og vilkår hver for sig og siger, hvad Kim skal tjekke, før der skrives under.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: skrivefeltet med en opgave, der står klar ("Sammenlign de to fragtpartnere til zone 3 i den vedhæftede oversigt, og anbefal én."), Fragtpartnere-oversigt vedhæftet, modelmenuen med Indsats og de fem trin, et kort svar (Lav) og et grundigt svar (Høj) skrevet på forhånd.
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Miwas indledning: Samme opgave to gange. Først hurtigt, så grundigt. Se forskellen.
- Trin:
  1. instruktion: Åbn menuen, hvor du vælger model. | mål: Modelknappen under skrivefeltet | kvittering: Nederst i menuen ligger Indsats. | fejlklik: Plusknappen: Den åbner filer og værktøjer. | hint: Efter 2 fejlklik, ingen markering: Det er den samme knap, du valgte model med.
  2. instruktion: Vælg et hurtigt svar. | mål: Indsats → Lav | kvittering: Lav er valgt. | fejlklik: Haiku 5.5: Det er en model. Her skal du vælge, hvor grundigt den tænker. Maks: Det er det grundigste. Du skal vælge det hurtigste. | hint: Efter 2 fejlklik, ingen markering: Det hurtigste trin står øverst under Indsats.
  3. instruktion: Send opgaven, der står klar. | mål: Send | kvittering: Det gik hurtigt. Svaret er tre linjer og peger på den billigste. | fejlklik: – | hint: Efter 2 fejlklik, ingen markering: Send-knappen sidder i skrivefeltet.
  4. instruktion: Start en ny samtale. Opgaven står klar igen. | mål: Ny session | kvittering: Samme opgave, ny samtale. | fejlklik: Skrivefeltet i den gamle samtale: Så kan Claude se det første svar. Start forfra. | hint: Efter 2 fejlklik, ingen markering: Ny session ligger øverst i sidemenuen.
  5. instruktion: Vælg nu et grundigt svar. | mål: Modelknappen → Indsats → Høj | kvittering: Høj er valgt. | fejlklik: Maks: Den bruger 4 gange så meget eller mere. Høj er nok her. Mellem: Det er appens standard. Du skal et trin op. | hint: Efter 2 fejlklik, ingen markering: Gå til Indsats igen, og vælg trinnet over Mellem.
  6. instruktion: Send opgaven. | mål: Send | kvittering: Det tog længere tid. Svaret sammenligner pris, leveringstid og vilkår hver for sig og siger, hvad Kim skal tjekke. | fejlklik: – | hint: Efter 2 fejlklik, ingen markering: Send-knappen sidder i skrivefeltet.
- Miwas afrunding: Samme opgave, to svar. Lav til det enkle, Høj til det, du selv ville tænke over.

## Miwas afrunding
Nu kan du vælge både hvem der svarer, og hvor grundigt. Næste gang samler du arbejdet om én opgave i et projekt.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnet Indsats, de fem trin, "Anbefalet" ved Mellem, "4× eller mere forbrug" ved Maks, og om Free har valget.
- Kilde til fakta: UI-tjek 14. december 2026, linje 2.1.1 (modelmenuen og Indsats). Fragtpartnere-oversigt i `content/sandbox-world/files/`.

---

# Lektion 2.2: Saml arbejdet i et projekt

- id: claude-2-2
- Modul: 2 · Funktioner
- Niveau: 2
- Læringsmål (én sætning): Du kan oprette et projekt med filer og instruktioner.
- Måltype: Betjening + skrivning
- Hjælp: Vist
- Kæde: Projekter
- Rytme: Video → Klik selv → Tekstfelt → Quiz
- Abonnement: Alle, med færre projekter på Free. TJEK
- Status: Set 14. december 2026: Projekter › Nyt projekt med felterne Navn, "Hvad vil du arbejde på? (valgfrit)", Kontekst (valgfrit) og Projektkoordinator (Beta, slået til). Inde i projektet (desktop): fanerne Tråde og Kontekst (Instruktioner, Upload filer, Projektlagring). Samtaler i et projekt hedder tråde. Gamle projekter er mærket "Klassisk". TJEK: hvor mange projekter Free kan have. TJEK: knappen, der opretter projektet. TJEK: om fanerne er ens på web og desktop.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, kommer {opgave_1} igen hver uge med de samme filer og de samme regler? Så skal du ikke forklare det hele forfra. Her samler du det i et projekt.
- Fallback: Har du en opgave, der kommer igen hver uge med de samme filer og de samme regler? Så skal du ikke forklare det hele forfra. Her samler du det i et projekt.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Et projekt er en mappe til én opgave eller ét emne, med egne filer, egne instruktioner og egne samtaler. Samtalerne i et projekt hedder tråde.

  Det er til den opgave, du løser igen og igen. Kim svarer på klager fra den samme kunde hver uge. Det er et projekt. En enkelt mail kræver ikke et.

  Lav et projekt, når opgaven opfylder to af tre:

  - **Den kommer igen.** Du skal bruge den næste uge også.
  - **Den bruger de samme filer.** Fx en FAQ, en prisliste eller en kontrakt.
  - **Den kræver bestemte regler.** Fx en tone, en længde eller noget, du aldrig må love.

  Sådan gør du: Åbn Projekter, og vælg Nyt projekt. Giv det et navn, der siger, hvad det er til. På fanen Kontekst vedhæfter du filerne og skriver projektets instruktioner. Start så en tråd i projektet.

  Projektets instruktioner gælder kun i projektet. Dine egne instruktioner fra "Fortæl Claude, hvordan den skal svare" gælder stadig overalt.

  Projektet husker for sig selv. Det, Claude lærer i projektet, bliver i projektet.

  Nye projekter har Projektkoordinator slået til. Den deler større opgaver op og arbejder videre i baggrunden. Den er i beta.
- Video, titel: Ét sted til én opgave
- Video, længde: 1:45
- Video, manuskript:
  1. Skærm: tre løse samtaler om Bølgegrøn Kaffe i sidemenuen. Speak: "Kim svarer på klager fra den samme kunde hver uge. Hver gang forklarer Kim det hele forfra. Det kan et projekt klare."
  2. Skærm: Projekter i sidemenuen markeres, Nyt projekt markeres. Speak: "Åbn Projekter, og vælg Nyt projekt."
  3. Skærm: dialogen med Navn. Navnet "Klager, Bølgegrøn Kaffe" skrives. Speak: "Giv det et navn, der siger, hvad det er til."
  4. Skærm: projektet åbner. Fanen Kontekst markeres. Speak: "På fanen Kontekst samler du det, Claude skal bruge."
  5. Skærm: Upload filer. FAQ kundeservice og Tone of voice Nordlys tilføjes. Speak: "Kim vedhæfter to filer: FAQ'en og toneguiden."
  6. Skærm: Instruktioner. Tre linjer skrives: "Svar ud fra FAQ'en. Følg toneguiden. Lov aldrig rabat." Speak: "Og skriver projektets regler. De gælder kun her."
  7. Skærm: fanen Tråde. En ny tråd: "Kunden spørger, hvad en retur koster." Svaret: 18 kr., gratis hvis fejlen er vores, i Nordlys' tone. Speak: "Nu spørger Kim uden at forklare noget. Svaret bygger på filerne og følger reglerne."
  8. Skærm: projektet i sidemenuen. Speak: "Næste uge ligger det hele klar."
  9. Teaser (5–10 sek.). Skærm: det samme projekt åbent med Kim Lund alene i projektet. Speak: "Klagerne er ikke kun Kims. Næste gang skal kollegerne ind i projektet."

## KLIK SELV
- Skærme: sidemenuen med Projekter, dialogen Nyt projekt, projektet med fanerne Tråde og Kontekst, filvælgeren med Nordlys' filer, feltet Instruktioner.
- Sammenhæng: Trin 1–7 opretter projektet og åbner feltet Instruktioner. Så skriver brugeren instruktionerne i den frie opgave. Trin 8 kommer efter den frie opgave.
- Miwas indledning: Du laver et projekt til klagerne fra Bølgegrøn Kaffe.
- Trin:
  1. instruktion: Find Projekter i sidemenuen. | mål: Projekter | kvittering: Her ligger dine projekter. | fejlklik: Ny session: Det er en almindelig samtale. Du leder efter Projekter. | hint: Projekter lyser op.
  2. instruktion: Lav et nyt projekt. | mål: Nyt projekt | kvittering: Nu kan du give det et navn. | fejlklik: Et projekt mærket Klassisk: Det er et gammelt projekt. Du skal lave et nyt. | hint: Nyt projekt lyser op.
  3. instruktion: Giv projektet et navn, der siger, hvad det er til. Vælg det bedste forslag. | mål: "Klager, Bølgegrøn Kaffe" | kvittering: Et navn, du kan finde igen. | fejlklik: "Projekt 1": Det siger ikke noget om en måned. "Kunder": Det er for bredt. Projektet handler om én kunde. | hint: Det rigtige navn lyser op.
  4. instruktion: Opret projektet. | mål: Knappen, der opretter projektet (TJEK: navn) | kvittering: Projektet er oprettet. | fejlklik: Projektkoordinator: Den kan du lade stå. Opret projektet. | hint: Knappen lyser op.
  5. instruktion: Find det sted i projektet, hvor filer og instruktioner ligger. | mål: Fanen Kontekst | kvittering: Her samler du det, Claude skal bruge i projektet. | fejlklik: Fanen Tråde: Her ligger samtalerne. Filerne ligger på den anden fane. | hint: Kontekst lyser op.
  6. instruktion: Vedhæft de filer, alle svar til kunden skal bygge på. | mål: Upload filer → FAQ kundeservice og Tone of voice Nordlys | kvittering: Nu kan alle tråde i projektet bruge dem. | fejlklik: Budget 2026: Den hører ikke hjemme i et kundeprojekt. Prisliste 2027 udkast: Den er fortrolig og ikke gældende endnu. | hint: De to filer lyser op.
  7. instruktion: Åbn projektets instruktioner. | mål: Instruktioner | kvittering: Her skriver du det, der er særligt for projektet. Nu er det din tur. | fejlklik: Projektlagring: Det viser, hvor meget plads filerne fylder. | hint: Instruktioner lyser op.
  8. instruktion: (Efter den frie opgave) Start en tråd i projektet. | mål: Fanen Tråde → ny tråd | kvittering: Stil et spørgsmål uden at forklare noget, og se, om svaret bruger filerne og følger reglerne. | fejlklik: Ny session i sidemenuen: Den ligger uden for projektet og kender ikke filerne. | hint: Fanen Tråde lyser op.
- Miwas afrunding: Projektet er klar. Alt om kunden ligger nu ét sted.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Skriv instruktionerne til et projekt til {opgave_1}. Skriv det, der er særligt for den opgave: regler, tone og hvad Claude skal bygge på. Ingen navne eller kundeoplysninger.
- Opgave, egen opgave (fallback): Tænk på en opgave, der kommer igen hver uge. Skriv instruktionerne til et projekt til den: regler, tone og hvad Claude skal bygge på. Ingen navne eller kundeoplysninger.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Skriv instruktionerne til projektet "Klager, Bølgegrøn Kaffe". Projektet har FAQ'en for kundeservice og toneguiden. Kunden er sur over forsinkede leveringer, og Kim må ikke love rabat uden at spørge sin chef.
- Opgave, rollevariant salg: Skriv instruktionerne til et projekt til tilbud til én bestemt kundetype, fx webshops. Skriv, hvad tilbuddene skal bygge på, og hvad du aldrig lover.
- Opgave, rollevariant marketing: Skriv instruktionerne til et projekt til det månedlige nyhedsbrev. Skriv, hvad det skal bygge på, tonen og længden.
- Opgave, rollevariant økonomi: Skriv instruktionerne til et projekt til månedsafslutningen. Skriv, hvilke filer der er grundlaget, og hvordan tallene skal vises.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): FAQ kundeservice og Tone of voice Nordlys (`content/sandbox-world/files/`) til casen.
- Kriterier:
  1. id: saerligt | beskrivelse: Instruktionerne handler om netop denne opgave og ikke om alt, brugeren laver.
  2. id: regel | beskrivelse: Nævner mindst én regel eller én tone, Claude skal følge.
  3. id: ikke_generelt | beskrivelse: Indeholder ikke noget, der gælder alt, brugeren laver, fx sprog eller "skriv kort", som hører til i brugerens egne instruktioner.
- Hint 1: Hvad skal Claude vide om netop den her opgave, som ikke gælder dit andet arbejde?
- Hint 2: Tænk på tre ting: hvad svarene skal bygge på, hvilken tone de skal have, og hvad Claude aldrig må love.
- Hint 3 (eksempel på god løsning): "Projektet handler om klager fra én erhvervskunde over forsinkede leveringer. Svar ud fra FAQ'en, og følg toneguiden. Start med at sige undskyld for det, der gik galt, og skriv, hvad vi gør nu. Lov aldrig rabat eller kompensation. Skriv i stedet, at jeg vender tilbage."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Svar altid på dansk og kort. Vær hjælpsom."

## Miwas afrunding
Nu har du ét sted til én opgave. Næste gang i den her kæde åbner du projektet for dine kolleger. Først skal Claude have adgang til din mail og din kalender.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Felterne i Nyt projekt, Projektkoordinator (beta, slået til), fanerne Tråde og Kontekst, ordet "tråde", mærket Klassisk og antallet af projekter på Free.
- Kilde til fakta: UI-tjek 14. december 2026, linje 2.1.2 og 3.1.3. Specifikationen, lektion 2.2.
- Ny fil (valgfri): Retningslinjer for klager, som specifikationen nævner.

---

# Lektion 2.3: Forbind mail, kalender og filer

- id: claude-2-3
- Modul: 2 · Funktioner
- Niveau: 2
- Læringsmål (én sætning): Du kan forbinde et program og bestemme, hvad Claude må læse og ændre.
- Måltype: Betjening
- Hjælp: Vist
- Kæde: ingen
- Rytme: Tekst → Klik selv → Quiz
- Abonnement: Alle
- Status: Set 14. december 2026: Plugins med fanerne Alle, Forbindelser og Skills. Et plugin har fanerne Oversigt, Filer og Tilladelser og knappen "Prøv i chat". Under Tilladelser har hvert værktøj fire valg: Tillad altid, Kræver godkendelse, Spørg altid og Blokeret. At forbinde: Tilføj › log ind i browseren › "Lige en sidste kontrol" › godkend. TJEK: forskellen på "Kræver godkendelse" og "Spørg altid". TJEK: hvad værktøjet til at oprette en aftale hedder i Microsoft 365-forbindelsen. TJEK: hvordan det ser ud på en arbejdskonto, hvor administratoren styrer forbindelserne.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, hvor tit kopierer du en mail eller en aftale ind til Claude? Med en forbindelse kan Claude selv finde den. Du bestemmer, hvad den må.
- Fallback: Hvor tit kopierer du en mail eller en aftale ind til Claude? Med en forbindelse kan Claude selv finde den. Du bestemmer, hvad den må.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En forbindelse giver Claude adgang til et andet program, fx din mail, din kalender eller jeres fildrev.

  Den er til, at Claude kan finde og bruge det, du ellers skulle kopiere ind. "Hvad har jeg i kalenderen i næste uge?" kan den svare på, når kalenderen er forbundet.

  Forbindelser ligger på siden Plugins under fanen Forbindelser, sammen med skills og plugins. Du forbinder ved at vælge programmet, trykke Tilføj og logge ind.

  En forbindelse består af flere værktøjer: læs mails, søg i filer, opret en aftale, send en mail. Hvert værktøj har sin egen tilladelse under fanen Tilladelser:

  - **Tillad altid:** Claude bruger værktøjet uden at spørge.
  - **Kræver godkendelse og Spørg altid:** Claude spørger dig, før den bruger det.
  - **Blokeret:** Claude kan ikke bruge det.

  Tre regler:

  - **Start med at lade den læse.** Læse er det, du har mest brug for, og det ændrer ikke noget.
  - **Sæt alt, der sender eller ændrer, til Spørg altid.** En mail, der er sendt, kan ikke kaldes tilbage.
  - **Bloker det, du ikke skal bruge.**

  På en arbejdskonto bestemmer en administrator, hvilke forbindelser der er tilladt. Kan du ikke finde en, så spørg IT.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: siden Plugins med fanerne Alle, Forbindelser og Skills, listen over forbindelser (Gmail, Google Calendar, Microsoft 365 m.fl.), siden for Microsoft 365 med fanerne Oversigt, Filer og Tilladelser, login-skærmen "Lige en sidste kontrol", listen over værktøjer med de fire valg, en samtale efter "Prøv i chat".
- Sammenhæng: I øvelseskopien forbinder Microsoft 365 kun til Nordlys' øvedata. Intet rigtigt login.
- Miwas indledning: Nordlys bruger Microsoft 365. Forbind Kims kalender, så Claude kan læse den, men ikke oprette aftaler uden at spørge.
- Trin:
  1. instruktion: Åbn siden, hvor forbindelser ligger. | mål: Plugins | kvittering: Her ligger plugins, skills og forbindelser. | fejlklik: Projekter: Et projekt samler arbejdet om én opgave. Forbindelser ligger under Plugins. | hint: Plugins lyser op.
  2. instruktion: Vis kun forbindelserne. | mål: Fanen Forbindelser | kvittering: Nu ser du kun forbindelser. | fejlklik: Fanen Skills: Det er arbejdsgange. Du leder efter forbindelser. | hint: Forbindelser lyser op.
  3. instruktion: Vælg den forbindelse, der giver adgang til Kims kalender. | mål: Microsoft 365 | kvittering: Den giver adgang til mail, kalender og filer. | fejlklik: Google Calendar: Nordlys bruger Microsoft 365. Slack: Det er til beskeder. | hint: Microsoft 365 lyser op.
  4. instruktion: Forbind den. | mål: Tilføj → Godkend (i "Lige en sidste kontrol") | kvittering: Forbundet. Nu skal du bestemme, hvad Claude må. | fejlklik: Prøv i chat: Den er ikke forbundet endnu. | hint: Tilføj lyser op, derefter Godkend.
  5. instruktion: Sørg for, at Claude spørger dig, før den opretter en aftale i kalenderen. | mål: Fanen Tilladelser → værktøjet til at oprette en aftale (TJEK: navn) → Spørg altid | kvittering: Nu spørger Claude, før den opretter en aftale. Læse må den stadig. | fejlklik: Tillad altid: Så opretter den aftaler uden at spørge. Blokeret på læseværktøjet: Så kan Claude ikke læse kalenderen. | hint: Tilladelser lyser op, derefter Spørg altid ved værktøjet.
  6. instruktion: Prøv forbindelsen. Spørg, hvad Kim har i kalenderen i næste uge. | mål: Prøv i chat → send det spørgsmål, der står klar | kvittering: Claude har læst kalenderen og viser Kims aftaler i næste uge. Den har ikke ændret noget. | fejlklik: – | hint: Prøv i chat lyser op.
- Miwas afrunding: Claude kan nu læse Kims kalender, men spørger, før den opretter noget.

## Miwas afrunding
Læse må den, ændre skal den spørge om. Næste gang bygger du din første skill, så Claude løser en opgave på samme måde hver gang.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Fanerne på Plugins, de fire valg under Tilladelser, login-flowet, hvilke forbindelser der findes, og hvad værktøjerne hedder.
- Kilde til fakta: UI-tjek 14. december 2026, linje 3.2.1–3.2.2 og afsnittet "Nyt fra desktop-optagelsen" (Tilladelser, Tilføj connector). Specifikationen, lektion 2.3. Forbindelsernes navne fra `content/sandbox-connectors/catalog.json`.

---

# Lektion 2.4: Byg din første skill

- id: claude-2-4
- Modul: 2 · Funktioner
- Niveau: 2
- Læringsmål (én sætning): Du har bygget en skill ud fra en opgave, du løser ofte.
- Måltype: Betjening + skrivning
- Hjælp: Vist
- Kæde: Skills
- Rytme: Video → Klik selv → Tekstfelt → Quiz
- Abonnement: TJEK for Free
- Status: Set 14. december 2026: Plugins › Tilføj ⌄ med Upload plugin, Tilføj brugerdefineret forbindelse, Opret et plugin, Opret med Claude og Tilføj markedsplads. I en samtale: /skill-creator. "Optag en Skill" er ikke fundet. TJEK: om "Opret med Claude" laver en skill eller et plugin. TJEK: hvordan skillen gemmes til sidst. TJEK: om Free kan lave skills.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, har du løst {opgave_1} på samme måde mindst tre gange? Så kan du gemme måden som en skill, og Claude gør det samme næste gang.
- Fallback: Har du en opgave, du har løst på samme måde mindst tre gange? Så kan du gemme måden som en skill, og Claude gør det samme næste gang.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): En skill er en gemt arbejdsgang, som Claude kan bruge igen. Den lange forklaring står i Forstå AI-lektionen "Forstå, hvad en skill er". Her bygger du en.

  Den er til en opgave, du har løst mindst tre gange på samme måde. Svar på klager, ugens status eller et fast tilbud. En opgave, du kun har løst én gang, er ikke klar endnu.

  Den hurtigste vej:

  - **Løs opgaven godt i en samtale.** Ret svaret, til det er, som du vil have det.
  - **Bed Claude lave en skill ud fra samtalen.** Skriv fx "Lav en skill ud fra den måde, vi løste det på". Du kan også skrive /skill-creator i skrivefeltet.
  - **Læs den igennem, og gem.**

  Du kan også starte fra siden Plugins: Vælg Tilføj og Opret med Claude, og beskriv opgaven.

  Uanset vej skal skillen sige fire ting: hvornår den bruges, hvad den skal have, trinnene, og hvordan resultatet ser ud.

  Et eksempel på trinnene i en skill til klager:

  > 1. Læs klagen, og find, hvad der gik galt.
  > 2. Slå op i FAQ'en, hvad reglen er.
  > 3. Skriv et svar på højst 150 ord i Nordlys' tone. Start med en undskyldning, sig, hvad vi gør nu.
  > 4. Lov ikke rabat. Skriv, at Kim vender tilbage.

  Skriv aldrig kundenavne eller fortrolige tal ind i en skill. Den bruges igen, til mange kunder og måske af mange kolleger.
- Video, titel: Fra god samtale til skill
- Video, længde: 1:45
- Video, manuskript:
  1. Skærm: en samtale, hvor Kim har fået et godt svar på en klage og rettet det to gange. Speak: "Kim har svaret på klager på samme måde mange gange. Det her svar er godt. Nu skal måden gemmes."
  2. Skærm: Kim skriver "Lav en skill ud fra den måde, vi løste det på." Speak: "Kim beder Claude lave en skill ud fra samtalen."
  3. Skærm: Claude viser et udkast med fire dele: hvornår, hvad den skal have, trin og resultat. Speak: "Claude skriver, hvornår skillen bruges, hvad den skal have, trinnene og hvordan svaret skal se ud."
  4. Skærm: udkastet. Linjen "Bølgegrøn Kaffe" markeres og rettes til "kunden". Speak: "Kim læser den igennem. Der står et kundenavn. Det skal ud, for skillen skal bruges til alle kunder."
  5. Skærm: skillen gemmes. Speak: "Så gemmer Kim den."
  6. Skærm: siden Plugins › fanen Skills med den nye skill. Speak: "Nu ligger den under Plugins sammen med dine andre skills."
  7. Skærm: Plugins › Tilføj ⌄ åben, "Opret med Claude" markeres. Speak: "Du kan også starte herfra og beskrive opgaven for Claude."
  8. Teaser (5–10 sek.). Skærm: en ny, tom samtale med markøren i skrivefeltet. Speak: "Skillen er klar. Næste gang bruger du den her."

## KLIK SELV
- Skærme: siden Plugins, menuen Tilføj ⌄, samtalen "Opret med Claude", tre færdige beskrivelser at vælge imellem, Claudes udkast til skillen, skillen under fanen Skills.
- Sammenhæng: Klik selv viser vejen fra siden Plugins. I den frie opgave skriver brugeren selv de fire ting til sin egen skill.
- Miwas indledning: Kim vil have en skill til svar på klager. Start fra siden Plugins.
- Trin:
  1. instruktion: Åbn siden, hvor dine skills ligger. | mål: Plugins | kvittering: Her ligger plugins, skills og forbindelser. | fejlklik: Dit bibliotek: Her ligger det, Claude har lavet. Skills ligger under Plugins. | hint: Plugins lyser op.
  2. instruktion: Find menuen, hvor du laver noget nyt. | mål: Tilføj ⌄ | kvittering: Her kan du uploade, oprette eller lave noget sammen med Claude. | fejlklik: Fanen Skills: Den viser de skills, du har. Du skal lave en ny. | hint: Tilføj lyser op.
  3. instruktion: Vælg at lave den sammen med Claude. | mål: Opret med Claude | kvittering: Nu beskriver du opgaven, og Claude bygger. | fejlklik: Upload plugin: Det er til en fil, du allerede har. Tilføj brugerdefineret forbindelse: Det er til at forbinde et program. | hint: Opret med Claude lyser op.
  4. instruktion: Beskriv opgaven. Vælg den beskrivelse, der er præcis nok. | mål: "Når en erhvervskunde klager over en levering: find, hvad der gik galt, slå reglen op i FAQ'en, og skriv et svar på højst 150 ord i vores tone. Lov aldrig rabat." | kvittering: Den siger, hvornår den bruges, trinnene og hvordan svaret skal se ud. | fejlklik: "Svar på klager": For løs. Hvornår, ud fra hvad, og hvordan skal svaret se ud? "Svar Bølgegrøn Kaffe, at de får 10 % rabat": Der står et kundenavn og et løfte. Det må ikke stå i en skill. | hint: Den rigtige beskrivelse lyser op.
  5. instruktion: Læs Claudes udkast, og gem skillen. | mål: Gem (TJEK: knappens navn) | kvittering: Gemt. | fejlklik: Luk: Så bliver den ikke gemt. | hint: Gem lyser op.
  6. instruktion: Find din nye skill. | mål: Fanen Skills → "Svar på klager" | kvittering: Der er den. Den kan du bruge næste gang. | fejlklik: Fanen Forbindelser: Skills ligger på fanen ved siden af. | hint: Fanen Skills lyser op.
- Miwas afrunding: Din første skill er gemt.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Tag {opgave_1}, eller en anden opgave, du har løst på samme måde mindst tre gange. Skriv de fire ting til en skill: hvornår den bruges, hvad den skal have, trinnene og hvordan resultatet ser ud. Ingen navne eller fortrolige tal.
- Opgave, egen opgave (fallback): Tag en opgave, du har løst på samme måde mindst tre gange. Skriv de fire ting til en skill: hvornår den bruges, hvad den skal have, trinnene og hvordan resultatet ser ud. Ingen navne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim svarer på klager fra erhvervskunder som Bølgegrøn Kaffe flere gange om ugen. Skriv de fire ting til en skill, der svarer på en klage fra en erhvervskunde.
- Opgave, rollevariant salg: Skriv de fire ting til en skill, der skriver en opfølgning efter et salgsmøde.
- Opgave, rollevariant marketing: Skriv de fire ting til en skill, der laver tre opslag til sociale medier ud fra et nyhedsbrev.
- Opgave, rollevariant økonomi: Skriv de fire ting til en skill, der skriver en venlig rykker for en forfalden faktura.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): intet
- Kriterier:
  1. id: hvornaar | beskrivelse: Siger, hvornår skillen skal bruges.
  2. id: trin | beskrivelse: Har trin, Claude skal følge, i en rækkefølge.
  3. id: resultat | beskrivelse: Siger, hvordan resultatet skal se ud: længde, form eller tone.
  4. id: ingen_navne | beskrivelse: Indeholder ikke navne på kunder eller personer eller fortrolige tal. | skal: ja
- Hint 1: Hvad gør du selv, trin for trin, når du løser opgaven?
- Hint 2: Skriv fire overskrifter: Hvornår. Hvad den skal have. Trin. Resultat. Udfyld én ad gangen. Skriv "kunden" i stedet for et navn.
- Hint 3 (eksempel på god løsning): "Hvornår: når en erhvervskunde klager over en forsinket eller forkert levering. Hvad den skal have: klagen og ordrenummeret. Trin: 1. Find, hvad der gik galt. 2. Slå reglen op i FAQ'en. 3. Skriv et svar, der starter med en undskyldning og siger, hvad vi gør nu. 4. Lov ikke rabat. Resultat: et svar på højst 150 ord i vores tone, klar til at sende."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Svar Bølgegrøn Kaffe pænt, og giv dem 10 % rabat på næste faktura."

## Miwas afrunding
Din skill er bygget. Næste gang bruger du den på en rigtig klage og ser, at Claude følger trinnene.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Menuen Tilføj og dens punkter, "Opret med Claude", /skill-creator, hvordan en skill gemmes, og om Free kan lave skills.
- Kilde til fakta: UI-tjek 14. december 2026, linje 3.2.4 (Tilføj-menuen og /skill-creator) og "Kunne ikke tjekkes" ("Optag en Skill"). Specifikationen, lektion 2.4.

---

# Lektion 2.5: Brug en skill

- id: claude-2-5
- Modul: 2 · Funktioner
- Niveau: 2
- Læringsmål (én sætning): Du kan bruge din egen og en færdig skill i en samtale og i et projekt.
- Måltype: Betjening
- Hjælp: Støttet
- Kæde: Skills
- Rytme: Tekst → Klik selv → Quiz
- Abonnement: TJEK for Free
- Status: Specifikationen (Anthropics hjælpesider 14. december 2026): Skills findes ved at skrive en skråstreg eller trykke på plusknappen. Offentlige plugins er mærket Verified eller Community. Skråstregsmenuen er set 14. december 2026. TJEK: hvordan man ser, at Claude bruger en skill. TJEK: om mærkerne står på dansk. TJEK: om Free kan bruge skills.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Husker du skillen, du byggede i "Byg din første skill"? {fornavn}, nu skal den i brug på en rigtig klage.
- Fallback: Husker du skillen, du byggede i "Byg din første skill"? Nu skal den i brug på en rigtig klage.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Når du har en skill, kan du starte den på to måder: Du vælger den selv, eller Claude finder den frem, når opgaven passer.

  Det er til at få samme resultat hver gang, uden at skrive prompten igen. Det virker både i en almindelig samtale og i et projekt.

  Sådan gør du:

  - **Se, hvilke skills du har.** De ligger på siden Plugins under fanen Skills.
  - **Vælg en selv.** Skriv en skråstreg (/) i skrivefeltet, eller tryk på plusknappen, og vælg skillen. Så er du sikker på, at den bliver brugt.
  - **Lad Claude finde den.** Beskriver du en opgave, der passer til skillen, kan Claude selv tage den i brug.
  - **Se, at den er i brug.** Claude viser, når den bruger en skill. Tjek, at svaret følger trinnene.

  Du kan også bruge skills, andre har lavet. De kommer med, når du installerer et plugin. Tjek, hvem der har lavet dem, før du bruger dem:

  - **Verified:** et offentligt plugin, der er mærket som tjekket.
  - **Community:** et offentligt plugin, som andre brugere har lavet. Læs, hvad det gør, før du bruger det.

  Plugins kommer i "Installer et plugin".
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: en ny samtale, skråstregsmenuen med Kims skill "Svar på klager" og to andre skills, skrivefeltet med klagen fra Bølgegrøn Kaffe klar, Claudes svar med en linje, der viser, at skillen er brugt (TJEK: hvordan det ser ud).
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Miwas indledning: Bølgegrøn Kaffe har klaget igen. Brug din skill.
- Trin:
  1. instruktion: Start en ny samtale. | mål: Ny session | kvittering: En ny samtale. | fejlklik: En gammel samtale: Start forfra, så kun skillen styrer svaret. | hint: Efter 2 fejlklik, ingen markering: Ny session ligger øverst i sidemenuen.
  2. instruktion: Åbn listen over dine skills fra skrivefeltet. | mål: Skriv / i skrivefeltet | kvittering: Her er dine skills. | fejlklik: Plugins i sidemenuen: Der ser du dem, men du starter dem fra skrivefeltet. | hint: Efter 2 fejlklik, ingen markering: Skriv en skråstreg i skrivefeltet. Plusknappen virker også.
  3. instruktion: Vælg din skill til klager. | mål: "Svar på klager" | kvittering: Skillen er valgt. | fejlklik: En anden skill: Den er til noget andet. Find den, du byggede. | hint: Efter 2 fejlklik, ingen markering: Du byggede den i sidste lektion.
  4. instruktion: Klagen står klar i skrivefeltet. Send den. | mål: Send | kvittering: Svaret starter med en undskyldning, bygger på FAQ'en og lover ikke rabat. Det er trinnene fra din skill. | fejlklik: – | hint: Efter 2 fejlklik, ingen markering: Send-knappen sidder i skrivefeltet.
  5. instruktion: Find stedet, der viser, at Claude brugte skillen. | mål: Linjen ved svaret, der viser skillen (TJEK) | kvittering: Der står det. Så ved du, at svaret fulgte din arbejdsgang. | fejlklik: Svarteksten: Se over svaret. | hint: Efter 2 fejlklik, ingen markering: Det står ved svaret, ikke i det.
- Miwas afrunding: Samme opskrift, uden at skrive prompten igen.

## Miwas afrunding
Din skill virker. I modulet om skills og plugins gør du den så god, at kollegerne også kan bruge den. Næste gang ser du på plugins: pakker med skills og forbindelser.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Skråstregsmenuen, at skills også ligger i plusmenuen, hvordan Claude viser, at en skill er i brug, og mærkerne Verified og Community.
- Kilde til fakta: Specifikationen, lektion 2.5 (hjælpesiderne). UI-tjek 14. december 2026, linje 1.2.3 og billedet claude-3.2.4-skraastreg-menu.png (skråstregsmenuen).

---

# Lektion 2.6: Installer et plugin

- id: claude-2-6
- Modul: 2 · Funktioner
- Niveau: 2
- Læringsmål (én sætning): Du kan finde, vurdere og installere et plugin.
- Måltype: Betjening
- Hjælp: Vist
- Kæde: Plugins
- Rytme: Tekst → Klik selv → Quiz
- Abonnement: Alle
- Status: Set 14. december 2026: Plugins samler plugins, skills og forbindelser. Et plugin har fanerne Oversigt, Filer og Tilladelser og knappen "Prøv i chat". Specifikationen: Dine egne står først. Offentlige plugins er mærket Verified eller Community. På Team og Enterprise bestemmer en ejer, hvilke plugins medlemmerne må tilføje. TJEK: hvad knappen, der installerer, hedder (Tilføj er set ved forbindelser). TJEK: om der findes et plugin til kundeservice i kataloget.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, du har bygget en skill og forbundet en kalender. Et plugin er de to ting i én pakke. Her finder du et færdigt plugin, vurderer det og installerer det.
- Fallback: Du har bygget en skill og forbundet en kalender. Et plugin er de to ting i én pakke. Her finder du et færdigt plugin, vurderer det og installerer det.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Et plugin er en pakke, der samler skills og forbindelser til ét formål, fx salg, økonomi eller kundeservice.

  Det er til at få en hel opsætning med én installation i stedet for at bygge den selv.

  Forskellen på de tre:

  - **En forbindelse** giver adgang til et program, fx din kalender.
  - **En skill** er en arbejdsgang, fx svar på en klage.
  - **Et plugin** er en pakke med begge dele.

  Alle tre ligger på siden Plugins. Dine egne står først.

  Tjek tre ting, før du installerer:

  - **Hvem står bag?** Se mærket. Verified er tjekket. Community er lavet af andre brugere.
  - **Hvad indeholder det?** Fanerne Oversigt og Filer viser, hvilke skills og forbindelser der følger med.
  - **Hvad får det adgang til?** Fanen Tilladelser viser, hvad hvert værktøj må. Sæt alt, der sender eller ændrer, til Spørg altid, som du lærte i "Forbind mail, kalender og filer".

  Er du i tvivl, så lad være. Et plugin kan få adgang til din mail og jeres filer.

  På Team og Enterprise bestemmer en ejer, hvilke plugins medlemmerne må tilføje. Kan du ikke installere et, så spørg IT.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: siden Plugins med fanen Alle og en søgning, tre plugins til kundeservice (ét Verified, ét Community og ét uden beskrivelse), pluginets side med fanerne Oversigt, Filer og Tilladelser, knappen, der installerer.
- Miwas indledning: Kim vil prøve et færdigt plugin til kundeservice. Find et, du tør installere.
- Trin:
  1. instruktion: Åbn siden med plugins. | mål: Plugins | kvittering: Dine egne står først. Under dem ligger de offentlige. | fejlklik: Projekter: Plugins ligger længere nede i sidemenuen. | hint: Plugins lyser op.
  2. instruktion: Find et plugin til kundeservice. | mål: Fanen Alle → "Kundeservice" (Verified) | kvittering: Det er mærket Verified. | fejlklik: "Kundeservice Pro" (Community, ingen beskrivelse): Det kan godt være fint, men du ved ikke, hvem der står bag, og hvad det gør. Vælg et, du kan vurdere. | hint: "Kundeservice" lyser op.
  3. instruktion: Se, hvilke skills og forbindelser der følger med. | mål: Fanen Oversigt | kvittering: To skills og en forbindelse til mail. | fejlklik: Prøv i chat: Se først, hvad det indeholder. | hint: Oversigt lyser op.
  4. instruktion: Se, hvad pluginet får adgang til. | mål: Fanen Tilladelser | kvittering: Det kan læse og sende mail. "Send mail" står til Tillad altid. | fejlklik: Fanen Filer: Den viser indholdet. Adgangen står på en anden fane. | hint: Tilladelser lyser op.
  5. instruktion: Sørg for, at det spørger dig, før det sender en mail. | mål: "Send mail" → Spørg altid | kvittering: Nu spørger det, før der sendes noget. | fejlklik: Blokeret på "Læs mail": Så kan det ikke læse kundens mail, og så kan det ikke hjælpe dig. | hint: Spørg altid ved "Send mail" lyser op.
  6. instruktion: Installer pluginet. | mål: Knappen, der installerer (TJEK: Tilføj) | kvittering: Installeret. De to skills ligger nu i skråstregsmenuen. | fejlklik: – | hint: Knappen lyser op.
- Miwas afrunding: Du tjekkede mærket, indholdet og adgangen, før du installerede.

## Miwas afrunding
Mærke, indhold og adgang. Det er de tre ting, du tjekker hver gang. Næste gang i den her kæde bygger du jeres eget plugin til teamet. Først skal du se, hvordan Claude laver noget, du kan dele.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Fanerne på Plugins og på et plugin, mærkerne Verified og Community, knappen, der installerer, og hvem der bestemmer på Team og Enterprise.
- Kilde til fakta: UI-tjek 14. december 2026, linje 3.2.1–3.2.2 og "Nyt fra desktop-optagelsen" (fanerne Oversigt, Filer, Tilladelser og knappen "Prøv i chat"). Specifikationen, lektion 2.6.
- Ny skærm: tre fiktive plugins til kundeservice i øvelseskopien. De må ikke ligne rigtige plugins.

---

# Lektion 2.7: Lav en artefakt, du kan dele

- id: claude-2-7
- Modul: 2 · Funktioner
- Niveau: 2
- Læringsmål (én sætning): Du kan få Claude til at lave noget, der lever videre uden for samtalen, og dele det.
- Måltype: Betjening
- Hjælp: Vist
- Kæde: Artefakter
- Rytme: Video → Klik selv → Quiz
- Abonnement: Alle for dokumenter, præsentationer og design. Betalt for mere
- Status: Set 14. december 2026: Dit bibliotek › Artefakter › "Lav noget nyt" med Dokumenter, Dias, Regneark (Beta), Design, Data og Tavle (Beta). I skrivefeltet giver / punkterne Doc, Slides, Design og Dashboard (engelske navne). En artefakt åbner i højre panel med "Spørg Claude". Specifikationen: Data kræver et betalt abonnement. En ny artefakt er kun synlig for dig, til du deler den. TJEK: hvordan man deler, og hvem man kan dele med på hvert abonnement. TJEK: om man kan rette direkte i et dokument.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, et svar i chatten forsvinder op ad skærmen. Skal du bruge det igen eller sende det videre, skal det være en artefakt.
- Fallback: Et svar i chatten forsvinder op ad skærmen. Skal du bruge det igen eller sende det videre, skal det være en artefakt.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): En artefakt er noget, Claude laver, som du kan åbne, rette, vende tilbage til og dele: et dokument, en præsentation, et design, et regneark eller en lille side.

  Den er til alt, du skal bruge igen eller sende videre. Et notat til driftsmødet er en artefakt. Et svar, du læser én gang, skal bare stå i chatten.

  Sådan gør du:

  - **Bed om det.** Skriv, at du vil have det som dokument, eller skriv / i skrivefeltet, og vælg Doc, Slides, Design eller Dashboard.
  - **Åbn det.** Artefakten åbner i et panel ved siden af samtalen.
  - **Ret det.** Bed om ændringer i samtalen, eller brug "Spørg Claude" i panelet.
  - **Find det igen.** Alt, du har lavet, ligger under Dit bibliotek › Artefakter.
  - **Del det.** En ny artefakt er privat. Kun du kan se den, til du deler den.

  Under Dit bibliotek › Artefakter kan du også starte forfra med "Lav noget nyt": Dokumenter, Dias, Regneark, Design, Data og Tavle. Dokumenter, dias og design kan alle lave. Data kræver et betalt abonnement. Regneark og Tavle er i beta.

  Del kun det, modtageren må se. Hvad du må dele, og med hvem, kommer i modulet om samarbejde.
- Video, titel: Fra svar til dokument
- Video, længde: 1:30
- Video, manuskript:
  1. Skærm: en samtale med et langt svar om driftsmødet. Speak: "Svaret er godt, men det forsvinder op ad skærmen. Kim skal sende det til kollegerne."
  2. Skærm: Kim skriver "Lav det som et notat, jeg kan sende til driftsmødet." Speak: "Bed om det som et dokument."
  3. Skærm: et kort med notatet i samtalen. Det åbner i panelet til højre. Speak: "Nu er det en artefakt. Den åbner ved siden af samtalen."
  4. Skærm: Kim bruger "Spørg Claude" i panelet: "Gør punkt tre kortere." Linjen ændres. Speak: "Du retter i den uden at lede i chatten."
  5. Skærm: Dit bibliotek › Artefakter med notatet øverst. Speak: "Alt, du har lavet, ligger under Dit bibliotek. Her finder du det igen i næste uge."
  6. Skærm: knappen til at dele markeres. Speak: "En ny artefakt er privat. Kun du kan se den, til du deler den."
  7. Teaser (5–10 sek.). Skærm: notatet i panelet med to tomme pladser til kolleger øverst. Speak: "Næste gang skriver I i det samme dokument, flere på én gang."

## KLIK SELV
- Skærme: en samtale med et svar om driftsmødet i uge 40, skrivefeltet med tre færdige beskeder at vælge imellem, artefaktkortet, panelet til højre med "Spørg Claude", Dit bibliotek › Artefakter, delingsdialogen (TJEK).
- Miwas indledning: Kim skal sende et notat fra driftsmødet til kollegerne. Lav det som et dokument.
- Trin:
  1. instruktion: Bed Claude lave svaret om til et notat, du kan sende. Vælg den besked, der gør det. | mål: "Lav det som et notat på én side, jeg kan sende til driftsmødet." | kvittering: Claude har lavet et dokument. | fejlklik: "Gør svaret kortere": Så bliver det kortere, men det bliver i chatten. | hint: Den rigtige besked lyser op.
  2. instruktion: Åbn dokumentet. | mål: Artefaktkortet i samtalen | kvittering: Det åbner ved siden af samtalen. | fejlklik: Plusknappen: Dokumentet er lavet. Klik på det. | hint: Kortet lyser op.
  3. instruktion: Punkt tre er for langt. Bed om, at det bliver kortere, uden at forlade dokumentet. | mål: Spørg Claude i panelet → "Gør punkt tre kortere." | kvittering: Punkt tre er rettet. Resten er det samme. | fejlklik: Skrivefeltet i samtalen: Det virker også, men her retter du direkte i dokumentet. | hint: Spørg Claude lyser op.
  4. instruktion: Det er næste uge. Find notatet igen. | mål: Dit bibliotek | kvittering: Her ligger det, Claude har lavet. | fejlklik: Søg: Det virker også, men alt, du har lavet, er samlet i Dit bibliotek. | hint: Dit bibliotek lyser op.
  5. instruktion: Åbn listen over artefakter, og find notatet. | mål: Artefakter → "Notat, driftsmøde uge 40" | kvittering: Der er det. | fejlklik: Planlagte: Det er opgaver, der kører selv. | hint: Artefakter lyser op, derefter notatet.
  6. instruktion: Del notatet. | mål: Knappen til at dele (TJEK: navn og placering) | kvittering: Nu kan de, du deler med, se det. Indtil nu var det kun dig. | fejlklik: Luk: Så er det stadig kun dig, der kan se det. | hint: Knappen lyser op.
- Miwas afrunding: Et notat, du kan rette, finde igen og dele.

## Miwas afrunding
Nu lever dit arbejde videre efter samtalen. Næste gang i den her kæde skriver du og kollegerne i samme dokument. Først skal du se, hvordan Claude søger mange steder og viser sine kilder.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Ordet "artefakt" og navnet Dit bibliotek › Artefakter, punkterne i "Lav noget nyt" og i skråstregsmenuen, "Spørg Claude" i panelet, hvilke typer der kræver et betalt abonnement, og hvordan man deler.
- Kilde til fakta: UI-tjek 14. december 2026, linje 1.2.3 og 1.2.4. Specifikationen, lektion 2.7. Mødereferatet fra driftsmødet i uge 40 i `content/sandbox-world/files/`.

---

# Lektion 2.8: Lav research med kilder

- id: claude-2-8
- Modul: 2 · Funktioner
- Niveau: 2
- Læringsmål (én sætning): Du kan bestille en research, der viser sine kilder.
- Måltype: Betjening + skrivning
- Hjælp: Vist
- Kæde: ingen
- Rytme: Video → Klik selv → Tekstfelt → Quiz
- Abonnement: Betalt. TJEK
- Status: Set 14. december 2026: plusknappen › Research (en tilvalgsknap). Websøgning er altid med. Prissiden nævner Research under Pro. TJEK: om Free har Research. TJEK: hvordan rapporten og kilderne vises.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, nogle spørgsmål kan ikke besvares med én søgning. Her beder du Claude søge mange steder og vise, hvor svaret kommer fra.
- Fallback: Nogle spørgsmål kan ikke besvares med én søgning. Her beder du Claude søge mange steder og vise, hvor svaret kommer fra.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Research er en funktion, hvor Claude søger mange steder, læser og samler et svar med kilder.

  Den er til spørgsmål, der kræver flere kilder end en almindelig søgning, fx "Hvad gør andre logistikfirmaer ved forsinkelser op til jul?". Et enkelt faktum, fx en åbningstid, kan Claude finde uden Research. Websøgning er altid med.

  Research tager længere tid. Claude søger i flere omgange og afleverer en rapport.

  Sådan gør du: Tryk på plusknappen, og vælg Research. Skriv opgaven, og send.

  Fortæl fire ting i opgaven:

  - **Hvad svaret skal bruges til.** Fx et oplæg til driftsmødet.
  - **Hvad det handler om, og hvad ikke.** Fx kun danske firmaer, kun de sidste to år.
  - **Hvilke kilder du stoler på.** Fx brancheforeninger, aviser og firmaernes egne sider.
  - **Hvordan svaret skal se ud.** Fx fem punkter med en kilde ved hvert.

  Åbn mindst én kilde selv, og se, om den siger det, Claude skriver. Hvordan du tjekker kilder, står i Forstå AI-lektionerne om faktatjek.

  Research kræver et betalt abonnement. Har du Free, øver du her i øvelseskopien.
- Video, titel: Et svar med kilder
- Video, længde: 1:40
- Video, manuskript:
  1. Skærm: skrivefeltet. Speak: "Kim skal holde et oplæg om forsinkelser op til jul. Det kræver mere end én søgning."
  2. Skærm: plusknappen åbner, Research markeres og slås til. Speak: "Tryk på plus, og slå Research til."
  3. Skærm: opgaven skrives med formål, afgrænsning, kilder og form. Speak: "Sig, hvad svaret skal bruges til, hvad det handler om, hvilke kilder du stoler på, og hvordan det skal se ud."
  4. Skærm: Claude viser, at den søger i flere omgange. Speak: "Claude søger i flere omgange. Det tager nogle minutter."
  5. Skærm: rapporten med fem punkter og en kilde ved hvert. Speak: "Du får en rapport med kilderne ved hvert punkt."
  6. Skærm: en kilde åbnes. Speak: "Åbn mindst én kilde selv, og se, om den siger det, Claude skriver."
  7. Skærm: rapporten igen. Speak: "Står det ikke i kilden, så spørg Claude, hvor det kommer fra."

## KLIK SELV
- Skærme: skrivefeltet, plusmenuen med Research, en researchopgave, der står klar, Claudes fremskridt, rapporten med kilder, en kilde åbnet.
- Variant: Har brugeren Free (gemt i "Tjek, hvilket abonnement du har"), siger Miwa først: "Research kræver et betalt abonnement. Her øver du i øvelseskopien."
- Miwas indledning: Kim skal bruge et overblik over, hvad andre gør ved forsinkelser op til jul. Bestil en research.
- Trin:
  1. instruktion: Åbn menuen, hvor du slår værktøjer til. | mål: Plusknappen (+) | kvittering: Her ligger filer og værktøjer. | fejlklik: Modelknappen: Her vælger du model og indsats. Research ligger i plusmenuen. | hint: Plusknappen lyser op.
  2. instruktion: Slå research til. | mål: Research | kvittering: Research er slået til. | fejlklik: Upload eller tilføj filer: Det er til dine egne filer. Du skal søge på nettet. | hint: Research lyser op.
  3. instruktion: Opgaven står klar. Send den. | mål: Send | kvittering: Claude søger i flere omgange. Det tager lidt tid. | fejlklik: – | hint: Send lyser op.
  4. instruktion: Rapporten er klar. Åbn den. | mål: Rapporten | kvittering: Fem punkter med en kilde ved hvert. | fejlklik: – | hint: Rapporten lyser op.
  5. instruktion: Åbn kilden ved det første punkt, og se, om den siger det samme. | mål: Kilden ved punkt 1 | kvittering: Kilden siger det samme. Det er den vane, der gør rapporten til at stole på. | fejlklik: Kilden ved et andet punkt: Start med det første. | hint: Kilden ved punkt 1 lyser op.
- Miwas afrunding: Du har bestilt en research og tjekket en kilde.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Find et spørgsmål fra {opgave_1}, som kræver flere kilder. Skriv en researchopgave til Claude med formål, afgrænsning, de kilder, du stoler på, og hvordan svaret skal se ud. Send den, og skriv bagefter, hvilken kilde du selv har tjekket.
- Opgave, egen opgave (fallback): Find et spørgsmål fra dit arbejde, som kræver flere kilder. Skriv en researchopgave til Claude med formål, afgrænsning, de kilder, du stoler på, og hvordan svaret skal se ud. Send den, og skriv bagefter, hvilken kilde du selv har tjekket.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Bølgegrøn Kaffe har klaget over forsinkelser i december. Kim vil vide, hvad andre danske logistikfirmaer gør ved forsinkelser op til jul. Skriv researchopgaven, send den, og skriv, hvilken kilde du har tjekket.
- Opgave, rollevariant salg: Skriv en researchopgave om, hvad jeres tre største konkurrenter tilbyder nye kunder i år.
- Opgave, rollevariant marketing: Skriv en researchopgave om, hvordan virksomheder i jeres branche bruger nyhedsbreve til faste kunder.
- Opgave, rollevariant økonomi: Skriv en researchopgave om, hvordan brændstofpriserne har udviklet sig de sidste to år, og hvad det betyder for transportfirmaer.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): intet
- Kriterier:
  1. id: formaal | beskrivelse: Siger, hvad svaret skal bruges til.
  2. id: afgraensning | beskrivelse: Afgrænser emnet, fx med land, periode eller branche.
  3. id: kilder | beskrivelse: Beder om kilder eller siger, hvilke kilder Claude skal bruge.
  4. id: tjekket | beskrivelse: Skriver i samtalen, hvilken kilde de selv har åbnet, og om den passede.
- Hint 1: Hvad skal du bruge svaret til? Start med det.
- Hint 2: Skriv fire ting: hvad svaret skal bruges til, hvad det handler om og ikke handler om, hvilke kilder du stoler på, og hvordan svaret skal se ud. Åbn så én kilde.
- Hint 3 (eksempel på god løsning): "Jeg skal holde et oplæg på driftsmødet om forsinkelser op til jul. Find ud af, hvad danske logistikfirmaer har gjort de sidste to år for at undgå eller håndtere forsinkelser i december. Brug brancheforeninger, fagmedier og firmaernes egne sider. Giv mig fem punkter med en kilde ved hvert." Bagefter: "Jeg har åbnet kilden ved punkt 2. Den siger det samme."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Hvad gør man ved forsinkelser?" Ingen kilder tjekket.

## Miwas afrunding
Et svar med kilder, og én af dem har du selv tjekket. Næste gang lader du Claude regne på et regneark i stedet for at gætte på tallene.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): At Research ligger i plusmenuen, at websøgning altid er med, hvilket abonnement Research kræver, og hvordan rapporten viser kilderne.
- Kilde til fakta: UI-tjek 14. december 2026, linje 2.1.4. Specifikationen, lektion 2.8 (prissiden nævner Research under Pro).

---

# Lektion 2.9: Analysér et regneark

- id: claude-2-9
- Modul: 2 · Funktioner
- Niveau: 2
- Læringsmål (én sætning): Du kan få beregninger og en graf ud fra en fil og tjekke dem.
- Måltype: Betjening + skrivning
- Hjælp: Vist
- Kæde: ingen
- Rytme: Video → Klik selv → Tekstfelt → Quiz
- Abonnement: TJEK
- Status: Vedhæftning er set 14. december 2026 (plusknappen › "Upload eller tilføj filer"). TJEK: om Claude regner i kode som standard. TJEK: hvilket abonnement det kræver. Data-skabelonen under Artefakter kræver et betalt abonnement (specifikationen).
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, tal er det sted, hvor et forkert svar koster mest. Her lader du Claude regne på et regneark og tjekker, at tallene holder.
- Fallback: Tal er det sted, hvor et forkert svar koster mest. Her lader du Claude regne på et regneark og tjekker, at tallene holder.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Claude kan regne på en fil i stedet for at gætte på tallene. Du vedhæfter regnearket, og Claude beregner summer, afvigelser og mønstre.

  Det er til regneark, du har vedhæftet: Hvor afviger vi mest fra budgettet? Hvilke kunder er mest utilfredse? Hvilken uge var lageret fyldt?

  Sådan gør du:

  - **Vedhæft regnearket**, som du lærte i "Vedhæft en fil".
  - **Stil et konkret spørgsmål.** "Hvilke tre poster afviger mest fra budgettet?" er bedre end "Hvad siger tallene?"
  - **Bed om beregningen bag.** Så kan du se, hvilke celler og formler svaret bygger på.
  - **Bed om en graf**, hvis du skal vise tallene til andre.
  - **Tjek mindst ét tal selv** i regnearket.

  Hvorfor tjekke? Regnearket kan selv have en fejl. I Nordlys' Budget 2026 lægger formlen for Brændstof kun tre kvartaler sammen. Spørger du bare om den største afvigelse, får du Brændstof. Beder du om beregningen bag, ser du fejlen.

  Skeln mellem "hænger sammen med" og "skyldes". Steg overtiden samtidig med, at pakkerne blev flere? Så hænger det sammen. Om det ene skyldes det andet, ved du først, når du har spurgt dem, der var der.
- Video, titel: Tre tal og en graf
- Video, længde: 1:45
- Video, manuskript:
  1. Skærm: plusknappen › "Upload eller tilføj filer" › Budget 2026. Speak: "Kim vedhæfter Budget 2026."
  2. Skærm: spørgsmålet "Hvilke tre poster afviger mest fra budgettet? Vis afvigelsen i kroner." Speak: "Stil et konkret spørgsmål."
  3. Skærm: svaret: Brændstof 435.000 kr. bedre end budget, Omsætning lager 430.000 kr. over, Omsætning pluk/pak 400.000 kr. over. Speak: "Claude regner og finder tre poster."
  4. Skærm: "Lav en graf over afvigelserne." En søjlegraf vises. Speak: "Skal du vise det til andre, så bed om en graf."
  5. Skærm: "Vis beregningen bag Brændstof." Claude viser, at formlen kun tager Q1 til Q3 med. Med Q4 er afvigelsen 125.000 kr. over budget. Speak: "Bed om beregningen bag. Her viser det sig, at formlen i regnearket mangler et kvartal. Brændstof er ikke den bedste post. Den er over budget."
  6. Skærm: regnearket åbent med cellen markeret. Speak: "Tjek mindst ét tal selv. Det er sådan, du fanger fejlen, før den står i en rapport."

## KLIK SELV
- Skærme: skrivefeltet, plusmenuen, filvælgeren, tre færdige beskeder at vælge imellem ved hvert trin, svarene skrevet på forhånd, en søjlegraf.
- Sammenhæng: Skal brugeren vælge en besked, vises tre færdige forslag. Den frie opgave kommer bagefter.
- Miwas indledning: Kims chef vil vide, hvor Nordlys afviger mest fra budgettet i 2026. Find ud af det, og tjek tallet.
- Trin:
  1. instruktion: Vedhæft Budget 2026. | mål: Plusknappen → Upload eller tilføj filer → Budget 2026 | kvittering: Regnearket ligger i skrivefeltet. | fejlklik: Prisliste 2026: Det er priser, ikke budgettet. Research: Svaret står i jeres egen fil. | hint: Plusknappen lyser op, derefter Budget 2026.
  2. instruktion: Spørg om de største afvigelser. Vælg det spørgsmål, der er mest konkret. | mål: "Hvilke tre poster afviger mest fra budgettet? Vis afvigelsen i kroner." | kvittering: Claude peger på Brændstof, Omsætning lager og Omsætning pluk/pak. | fejlklik: "Hvad siger tallene?": For løst. Hvad vil du vide? | hint: Det konkrete spørgsmål lyser op.
  3. instruktion: Kims chef vil have det vist. Bed om en graf. | mål: "Lav en søjlegraf over de tre afvigelser." | kvittering: En søjlegraf med de tre poster. | fejlklik: "Gør det pænt": Claude ved ikke, hvad du mener. Bed om en graf. | hint: Beskeden med graf lyser op.
  4. instruktion: Brændstof ser for godt ud. Bed om beregningen bag. | mål: "Vis beregningen bag Brændstof. Hvilke celler bygger den på?" | kvittering: Formlen i regnearket lægger kun Q1–Q3 sammen. Med Q4 er Brændstof 125.000 kr. over budget, ikke 435.000 kr. under. | fejlklik: "Er du sikker?": Claude svarer ja eller nej. Du skal se beregningen. | hint: Beskeden om beregningen lyser op.
  5. instruktion: Åbn regnearket, og find cellen med Brændstof i alt. | mål: Cellen F8 (formlen =SUM(B8:D8)) | kvittering: Der er fejlen. Formlen skulle have været =SUM(B8:E8). Det fandt du, fordi du tjekkede. | fejlklik: En anden celle: Find rækken Brændstof og kolonnen I alt. | hint: Cellen lyser op.
- Miwas afrunding: Tre tal, en graf og en fejl, du fangede, fordi du bad om beregningen.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Find et regneark fra {opgave_1} uden navne eller fortrolige tal. Vedhæft det, og skriv, hvad du vil vide. Bed om beregningen bag, og skriv, hvilket tal du selv tjekker i regnearket, og om det passede.
- Opgave, egen opgave (fallback): Find et regneark fra dit arbejde uden navne eller fortrolige tal. Vedhæft det, og skriv, hvad du vil vide. Bed om beregningen bag, og skriv, hvilket tal du selv tjekker i regnearket, og om det passede.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Vedhæft Kundetilfredshed 2026 Q3. Find ud af, hvilke kunder der er mindst tilfredse, og om Bølgegrøn Kaffe er blandt dem. Bed om beregningen bag, og skriv, hvilket tal du har tjekket.
- Opgave, rollevariant salg: Vedhæft et udtræk med jeres salg pr. måned, og spørg, hvilke måneder der skiller sig ud. Bed om beregningen, og tjek ét tal.
- Opgave, rollevariant marketing: Vedhæft tal for jeres nyhedsbreve, og spørg, hvilke emner der giver flest klik. Bed om beregningen, og tjek ét tal.
- Opgave, rollevariant økonomi: Vedhæft et budget, og spørg, hvor afvigelserne er størst. Bed om beregningen, og tjek ét tal.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Kundetilfredshed 2026 Q3 (`content/sandbox-world/files/kundetilfredshed-2026-q3.csv`) til casen.
- Kriterier:
  1. id: konkret | beskrivelse: Stiller et konkret spørgsmål til regnearket, ikke kun "hvad siger tallene".
  2. id: beregning | beskrivelse: Beder om beregningen bag svaret.
  3. id: tjekket | beskrivelse: Skriver, hvilket tal de selv har tjekket i regnearket, og om det passede.
- Hint 1: Hvad vil du gerne kunne sige til din chef bagefter? Spørg om det.
- Hint 2: Skriv dit spørgsmål, og tilføj: "Vis beregningen bag." Åbn så regnearket, og find ét af tallene.
- Hint 3 (eksempel på god løsning): "Hvilke tre kunder har den laveste score i 3. kvartal? Vis scoren og beregningen bag." Bagefter: "Jeg har tjekket Bølgegrøn Kaffes score i regnearket. Den passer."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Analysér det her." Ingen beregning og intet tjekket.

## Miwas afrunding
Svaret, beregningen og ét tal, du selv har tjekket. Næste gang sætter du en opgave op, som Claude løser hver uge uden dig.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Om Claude regner i kode som standard, hvordan grafer vises, og hvilket abonnement det kræver.
- Kilde til fakta: UI-tjek 14. december 2026, linje 1.2.2 (vedhæftning). Budget 2026 i `content/sandbox-world/budget.json`: række 8 (Brændstof) har formlen =SUM(B8:D8), som mangler Q4. Med Q4 er Brændstof i alt -1.925.000 kr. mod et budget på -1.800.000 kr.

---

# Lektion 2.10: Planlæg opgaver, der kører selv

- id: claude-2-10
- Modul: 2 · Funktioner
- Niveau: 2
- Læringsmål (én sætning): Du kan sætte en fast opgave op, der kører på et bestemt tidspunkt.
- Måltype: Betjening
- Hjælp: Vist
- Kæde: ingen
- Rytme: Tekst → Klik selv → Quiz
- Abonnement: Betalt
- Status: Set 14. december 2026: Dit bibliotek › Planlagte › Ny ⌄ med "Opret med Claude", "Konfigurer manuelt" og "Start med en skabelon". Dialogen "Ny planlagt opgave" har Navn, Instruktioner, en vælger med Automatisk, Standardmodel og Udløser: Tidsplan (Dagligt og klokkeslæt), GitHub-hændelse eller API, plus Avancerede indstillinger. Planlagte opgaver kører i skyen og kan blive sat på pause af værktøjer, der kræver godkendelse. TJEK: om Tidsplan har valget "Ugentligt" og en ugedag (specifikationen nævner hver time, dagligt, ugentligt, hverdage og manuelt). TJEK: at vælgeren med Automatisk også har Manuel. TJEK: knappen, der gemmer.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, er der noget i {opgave_1}, du laver hver uge på samme tidspunkt? Så kan Claude gøre det, før du møder ind.
- Fallback: Er der noget, du laver hver uge på samme tidspunkt? Så kan Claude gøre det, før du møder ind.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En planlagt opgave er en opgave, du beskriver én gang, og som Claude løser på et fast tidspunkt.

  Den er til den ugentlige status og morgenoverblikket. Kim vil have en oversigt over forsinkede ordrer hver mandag kl. 7. Det er en planlagt opgave. Noget, du kun skal bruge én gang, er det ikke.

  Opgaven kører i skyen, så din computer behøver ikke være tændt.

  Fortæl fire ting i instruktionerne:

  - **Hvornår.** Fx hver mandag kl. 7.
  - **Hvad og i hvilket format.** Fx en tabel med ordre, kunde og antal dage forsinket.
  - **Hvad den bygger på.** Fx ordrelisten og kalenderen.
  - **Hvem der får resultatet.** Fx kun dig.

  Vælg med vilje, om Claude skal spørge først (Manuel) eller selv gå videre (Automatisk). Opgaven kører, uden at du sidder der. Vælg spørg først, når den kan sende eller ændre noget. Spørger den, holder den pause, til du har svaret. Det lærer du mere om i "Bestem, hvad Claude må gøre uden at spørge".

  Sådan gør du: Gå til Dit bibliotek › Planlagte, vælg Ny og Konfigurer manuelt. Udfyld navn og instruktioner, vælg Tidsplan, og gem.

  Kig dine planlagte opgaver igennem en gang om måneden. Slet dem, du ikke bruger.

  Planlagte opgaver kræver et betalt abonnement. Har du Free, øver du her i øvelseskopien.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: sidemenuen med Dit bibliotek, Planlagte med en tom liste, menuen Ny ⌄, dialogen "Ny planlagt opgave" med tre færdige navne og tre færdige instruktioner at vælge imellem, Udløser med Tidsplan, vælgeren med Automatisk og Manuel.
- Variant: Har brugeren Free (gemt i "Tjek, hvilket abonnement du har"), siger Miwa først: "Planlagte opgaver kræver et betalt abonnement. Her øver du i øvelseskopien."
- Miwas indledning: Kim vil have en oversigt over forsinkede ordrer hver mandag kl. 7. Sæt den op.
- Trin:
  1. instruktion: Find dine planlagte opgaver. | mål: Dit bibliotek → Planlagte | kvittering: Her ligger opgaver, der kører selv. Listen er tom. | fejlklik: Projekter: Et projekt samler en opgave, men kører ikke af sig selv. Artefakter: Det er det, Claude har lavet. | hint: Dit bibliotek lyser op, derefter Planlagte.
  2. instruktion: Lav en ny opgave, og udfyld den selv. | mål: Ny ⌄ → Konfigurer manuelt | kvittering: Dialogen "Ny planlagt opgave" er åben. | fejlklik: Start med en skabelon: Det kan du også, men her udfylder du den selv. | hint: Ny lyser op, derefter Konfigurer manuelt.
  3. instruktion: Giv opgaven et navn, du kan kende igen. | mål: "Forsinkede ordrer, mandag" | kvittering: Et navn, der siger, hvad den gør. | fejlklik: "Opgave 1": Om en måned ved du ikke, hvad den gør. | hint: Det rigtige navn lyser op.
  4. instruktion: Vælg de instruktioner, der er præcise nok til at køre uden dig. | mål: "Lav en tabel over ordrer, der er mere end én dag forsinket: ordre, kunde, antal dage. Byg den på ordrelisten fra fredag. Vis den kun til mig." | kvittering: Den siger, hvad der skal laves, ud fra hvad, i hvilket format og til hvem. | fejlklik: "Lav en status": For løs. Hvilken status, ud fra hvad? "Skriv til de forsinkede kunder, at vi beklager": Så sender den til kunderne, uden at du har set det. | hint: De rigtige instruktioner lyser op.
  5. instruktion: Vælg, hvornår den skal køre. | mål: Udløser → Tidsplan → Ugentligt, mandag kl. 7 (TJEK: valgets navn) | kvittering: Mandag morgen, før ugen går i gang. | fejlklik: Dagligt: Kim skal kun bruge den om mandagen. GitHub-hændelse: Det er til udviklere. | hint: Tidsplan lyser op, derefter mandag kl. 7.
  6. instruktion: Sørg for, at Claude spørger først, før den gør noget, du ikke har bedt om. | mål: Vælgeren med Automatisk → Manuel | kvittering: Nu spørger den først. Opgaven holder pause, til du har svaret. | fejlklik: Automatisk: Så går den selv videre, uden at du sidder der. Standardmodel: Her vælger du model. Du leder efter det felt, hvor der står Automatisk. | hint: Vælgeren lyser op, derefter Manuel.
  7. instruktion: Gem opgaven. | mål: Gem (TJEK: knappens navn) | kvittering: Gemt. Den kører første gang på mandag kl. 7, også selv om din computer er slukket. | fejlklik: Annuller: Så bliver den ikke gemt. | hint: Gem lyser op.
- Miwas afrunding: Den kører på mandag. Kig dine planlagte opgaver igennem en gang om måneden.

## Miwas afrunding
Nu kører en opgave, uden at du sidder der. Du har nu de værktøjer, resten af forløbet bygger på. I næste modul laver du design og præsentationer, der ligner jer.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvor Planlagte ligger (Dit bibliotek), menuen Ny, felterne i "Ny planlagt opgave", valgene under Tidsplan, navnene Manuel og Automatisk, og at opgaverne kører i skyen.
- Kilde til fakta: UI-tjek 14. december 2026, linje 4.2.4 og 4.1.3 (tilladelsestilstand Manuel/Automatisk). Specifikationen, lektion 2.10 (Anthropics dokumentation om planlagte opgaver).
