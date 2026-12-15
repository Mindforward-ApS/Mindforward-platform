# Copilot · Modul 5: Agenter

*Brug de færdige, og byg din egen.*

Ny udgave 15. december 2026 efter `lektionsskabelon.md` (med afsnittet KLIK SELV), `specifikationer/copilot.md`, formatreglerne og pensumkortet. Intet i modulet er prøvet i en rigtig Copilot-konto. Knapnavne og felter er derfor skrevet generelt, og alt usikkert står som TJEK i Status. Niveau 3. Quizzen ligger i `kilde-v2/quiz/copilot-modul-5.json`.

Hvad en agent er, og hvornår man bør bygge en, står i Forstå AI, modul 6. Modulet her forklarer det ikke igen, men henviser til lektionerne med titel.

| Lektion | Måltype | Hjælp | Format | Rytme | Licens | Tid |
| --- | --- | --- | --- | --- | --- | --- |
| 5.1 Brug Researcher og Analyst | Betjening + skrivning | Vist | Video → Klik selv → Tekstfelt → Quiz | dobbelt øvelse | Ja | 10 min. |
| 5.2 Planlæg din agent, før du bygger | Formulering | Vist | Tekst → Tekstfelt → Quiz | standard | Nej | 8 min. |
| 5.3 Byg en agent i Agent Builder | Betjening | Vist (kæde: Agent) | Video → Klik selv → Quiz | kort | Nej | 7 min. |
| 5.4 Giv agenten viden og færdigheder | Betjening | Støttet (kæde: Agent) | Tekst → Klik selv → Quiz | kort | Nej, men forbrug | 7 min. |
| 5.5 Test agenten, og del den | Formulering | Selv (kæde: Agent) | Tekst → Tekstfelt → Quiz | standard | Nej | 8 min. |

Kæden Agent: Brugeren bygger i 5.3 den agent, de planlagde i 5.2, giver den viden i 5.4 og tester og deler den i 5.5. Agenten og beskrivelsen gemmes på platformen og bruges igen.

---

# Lektion 5.1: Brug Researcher og Analyst

- id: copilot-5-1
- Modul: 5 · Agenter
- Niveau: 3
- Måltype: Betjening + skrivning
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan vælge mellem Researcher og Analyst og give den valgte agent en opgave, der er værd at vente på.
- Rytme: dobbelt øvelse
- Licens: Ja
- Plankrav hos Microsoft: Copilot med tilkøbslicens.
- Status hos Microsoft: TJEK: om Researcher og Analyst hedder det samme på dansk. TJEK: om der er en grænse for, hvor mange opgaver man må starte. TJEK: hvor agenterne ligger i appen (specifikationen kalder stedet Agenter).
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, Copilot har to færdige agenter, der arbejder længere og grundigere end en chat. Her lærer du at vælge den rigtige og give den en opgave fra dit arbejde som {rolle}. Det tager cirka ti minutter.
- Fallback: Copilot har to færdige agenter, der arbejder længere og grundigere end en chat. Her lærer du at vælge den rigtige og give den en opgave fra dit arbejde. Det tager cirka ti minutter.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Researcher og Analyst er to færdige agenter i Copilot. Du giver dem en opgave, og de arbejder på den i flere minutter, før de afleverer.

  De er til de opgaver, du selv ville bruge en eftermiddag på: research med kilder og analyse af tal. De kræver licens.

  Sådan vælger du:

  - **Researcher til research med kilder.** Den finder viden på nettet og i jeres egne data og afleverer en rapport, hvor du kan se, hvor hver oplysning kommer fra.
  - **Analyst til dybere analyse af tal.** Den går ned i jeres tal og finder mønstre, afvigelser og forklaringer.

  Sådan bruger du dem:

  - **Giv en opgave, der er værd at vente på.** Begge arbejder længere end en chat. Kan en dygtig kollega svare med det samme, så brug chatten.
  - **Svar på deres spørgsmål.** Researcher kan stille opklarende spørgsmål, før den går i gang. Jo bedre du svarer, jo bedre bliver rapporten.
  - **Følg med.** Begge viser, hvad de gør undervejs.
  - **Tjek resultatet.** Åbn kilderne, og regn ét tal efter, som du lærte i "Find fejlene i et AI-svar".
- Video, titel: Sådan arbejder Researcher
- Video, længde: 1:40
- Video, manuskript:
  1. Skærm: Copilot-appen. Kim åbner Agenter og vælger Researcher.
     Speak: "Kim skal vide, hvad tre fragtfirmaer lover om levering til Sjælland i julesæsonen. Det er en opgave til Researcher."
  2. Skærm: Kim sender opgaven. Researcher svarer med to opklarende spørgsmål.
     Speak: "Researcher går ikke i gang med det samme. Først spørger den, hvad Kim mener. Skal den bruge Nordlys' egne filer, nettet eller begge dele?"
  3. Skærm: Kim svarer: "Begge dele. Start med vores oversigt over fragtpartnere." Researcher viser en liste over det, den gør: søger, læser, sammenligner.
     Speak: "Kim svarer. Nu arbejder Researcher i flere minutter, og den viser, hvad den gør undervejs."
  4. Skærm: Rapporten. En tabel med tre fragtfirmaer og små kildehenvisninger ved hver oplysning.
     Speak: "Rapporten kommer med kilder. Ved hver oplysning kan Kim se, hvor den kommer fra."
  5. Skærm: Kim åbner en kilde. Siden åbner ved stedet, hvor oplysningen står.
     Speak: "Kim åbner en kilde og tjekker, at der står det samme. Det gør du altid, før du bruger en rapport."
  6. Skærm: Agenter med Researcher og Analyst ved siden af hinanden.
     Speak: "Skal du have tal analyseret i stedet for viden fundet, så vælger du Analyst. Den går ned i jeres tal og finder mønstre."

## KLIK SELV
- Skærme: Copilot-appen; Agenter med Researcher og Analyst; skrivefeltet med en opgave, der står klar; Researchers opklarende spørgsmål med tre færdige svar; rapport med kilder. Skærmen viser tydeligt, at det er en øvelseskopi.
- Hjælp: markering fra start, hint efter 2 fejlklik.
- Licens: Øvelsen kører i øvelseskopien. Researcher og Analyst kræver licens.
- Miwas indledning: Nu sætter du selv Researcher i gang. Opgaven står klar.
- Trin:
  1. instruktion: Åbn stedet, hvor de færdige agenter ligger. | mål: Agenter | kvittering: Her ligger Researcher og Analyst. | fejlklik: Notesbøger: Det er dine projekter. Agenterne ligger et andet sted. | hint: Agenter lyser op.
  2. instruktion: Opgaven handler om at finde viden med kilder. Vælg den agent, der passer. | mål: Researcher | kvittering: Researcher er til research med kilder. | fejlklik: Analyst: Analyst er til tal. Her skal du finde viden. | hint: Researcher lyser op.
  3. instruktion: Send opgaven, der står klar i skrivefeltet. | mål: Send | kvittering: Sendt. Researcher vil vide lidt mere, før den går i gang. | fejlklik: Skrivefeltet: Opgaven er skrevet. Send den, som den er. | hint: Send lyser op.
  4. instruktion: Researcher spørger, hvad den skal bygge på. Vælg det svar, der giver den bedste rapport. | mål: Forslaget "Begge dele. Start med vores oversigt over fragtpartnere, og find resten på firmaernes egne sider." | kvittering: Godt svar. Nu arbejder Researcher, og du kan følge med i, hvad den gør. | fejlklik: "Det må du selv vælge": Så gætter den på, hvad du vil have. Fortæl den, hvad den skal bygge på. | hint: Forslaget lyser op.
  5. instruktion: Rapporten er klar. Åbn kilden til oplysningen om Vestvind Transport. | mål: Kildehenvisningen ved Vestvind Transport | kvittering: Kilden står samme sted som i rapporten. Sådan tjekker du en rapport. | fejlklik: Rapportens overskrift: Den viser ikke, hvor oplysningen kommer fra. Find den lille henvisning ved oplysningen. | hint: Kildehenvisningen lyser op.
- Miwas afrunding: Du har sat Researcher i gang, svaret på dens spørgsmål og tjekket en kilde.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Du nævnte {opgave_1}. Find en opgave dér, som kræver research med kilder eller en analyse af tal. Skriv opgaven til Researcher eller Analyst, og skriv én sætning om, hvorfor du valgte netop den. Fjern navne, kundedata og fortrolige tal.
- Opgave, egen opgave (fallback): Find en opgave fra dit arbejde, som kræver research med kilder eller en analyse af tal. Skriv opgaven til Researcher eller Analyst, og skriv én sætning om, hvorfor du valgte netop den. Fjern navne, kundedata og fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Ledelsen hos Nordlys vil vide, hvad det koster, hvis den største kunde skifter til en anden leverandør. Skriv opgaven til Researcher eller Analyst, og skriv én sætning om, hvorfor du valgte netop den.
- Opgave, rollevariant salg: Du skal forberede et møde med en ny kunde. Bed den agent, der passer, finde ud af, hvad tre konkurrenter skriver om deres priser og leveringstider på deres egne hjemmesider. Skriv, hvorfor du valgte den.
- Opgave, rollevariant marketing: Du vil vide, hvad kunderne er mest og mindst tilfredse med. Giv den agent, der passer, tilfredshedsmålingen for 3. kvartal som grundlag. Skriv, hvorfor du valgte den.
- Opgave, rollevariant økonomi: Du skal forklare, hvor Budget 2026 afviger mest fra budgettet. Bed den agent, der passer, om en analyse. Skriv, hvorfor du valgte den.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Nordlys' CRM-udtræk, Budget 2026, prislisten 2026, oversigten over fragtpartnere og tilfredshedsmålingen for 3. kvartal ligger i øvemiljøet. TJEK: om øvemiljøet kan simulere en agent, der arbejder i flere trin. Kan det ikke det, bedømmes kun selve opgaveteksten.
- Kriterier:
  1. id: valg_agent | beskrivelse: Vælger den agent, der passer til opgaven, og begrunder valget: Researcher til viden med kilder, Analyst til tal.
  2. id: grundlag | beskrivelse: Siger, hvad svaret skal bygge på: bestemte filer, data eller typer af kilder.
  3. id: resultat | beskrivelse: Siger, hvordan resultatet skal se ud, fx en tabel, en kort rapport eller tre punkter.
- Hint 1: Handler opgaven mest om at finde viden eller om at regne på tal? Det afgør, hvilken agent du vælger.
- Hint 2: Skriv også, hvad agenten skal bygge på, og hvordan du vil have resultatet. Fx: "Brug CRM-udtrækket. Aflever en tabel og tre linjer."
- Hint 3 (eksempel på god løsning): "Analyst, fordi det er en opgave om vores egne tal. Opgave: Find vores største kunde målt på omsætning i CRM-udtrækket. Regn ud, hvor meget af vores omsætning den står for, og hvad vi mister om året, hvis den skifter. Brug kun CRM-udtrækket og Budget 2026. Aflever en tabel med tallene og tre linjer om, hvad det betyder. Vis beregningen."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Researcher: Hvad sker der, hvis vi mister en kunde?"

## Alternativ uden licens
- Ingen. Brugeren ser videoen og tager quizzen. Klik selv og den frie opgave springes over.
- Miwa siger: Researcher og Analyst kræver licens. Se videoen, så ved du, hvad du kan bede dem om, når du får den.

## Miwas afrunding
Du ved nu, hvornår du bruger Researcher, og hvornår du bruger Analyst. Næste gang planlægger du din egen agent.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnene Researcher og Analyst, hvor de ligger, og om der er en grænse for antallet af opgaver. Licenskravet.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 5.1. Oversigten over fragtpartnere ligger i `content/sandbox-world/files/fragtpartnere-oversigt.csv`; Vestvind Transport melder én dags forsinkelse på Sjælland i to uger.

---

# Lektion 5.2: Planlæg din agent, før du bygger

- id: copilot-5-2
- Modul: 5 · Agenter
- Niveau: 3
- Måltype: Formulering
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan skrive en beskrivelse af en agent med én opgave, instruktioner, viden og grænser, som er klar til at blive bygget.
- Rytme: standard
- Licens: Nej
- Plankrav hos Microsoft: Copilot Chat er nok.
- Status hos Microsoft: Ingen produktfakta i lektionen. Ingen TJEK.
- Anslået tid: 8 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, en agent bliver kun så god som beskrivelsen bag den. Før du bygger, skriver du på en side, hvad den skal kunne som hjælp til dig som {rolle}. Det tager cirka otte minutter.
- Fallback: En agent bliver kun så god som beskrivelsen bag den. Før du bygger, skriver du på en side, hvad den skal kunne. Det tager cirka otte minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En agentbeskrivelse er den tekst, du skriver, før du bygger agenten. Den siger, hvad agenten skal gøre, hvad den bygger på, og hvor den skal stoppe.

  Den er til at tænke agenten færdig, før du åbner Agent Builder. Så tager selve bygningen få minutter. Om opgaven overhovedet skal have en agent, lærte du i "Vurdér, om opgaven kræver en agent".

  En god agent har fire ting:

  - **Én opgave.** "Svarer på spørgsmål om vores leveringsbetingelser", ikke "hjælper med alt". Jo smallere, jo bedre svar.
  - **Instruktioner.** Hvordan den svarer, og hvad den gør, når den ikke ved det.
  - **Viden.** De filer, den må bygge på.
  - **Grænser.** Det, den ikke må svare på.

  Skriv også fire testspørgsmål: tre, den skal kunne svare på, og ét, den skal afvise.

  Sådan kan det se ud:

  - **Opgave:** Svarer kundeservice på spørgsmål om Nordlys' standardkontrakt.
  - **Instruktioner:** Svar kort på dansk, og skriv, hvilken paragraf svaret står i. Står svaret ikke i kontrakten, så skriv det, og henvis til salg.
  - **Viden:** Standardkontrakten, nyeste udgave.
  - **Grænser:** Lover aldrig rabat eller kompensation. Svarer ikke på priser, der ikke står i kontrakten.
  - **Testspørgsmål:** Hvad koster en retur? Hvornår er cut-off? Hvor længe har en kunde til at gøre indsigelse mod et returgebyr? Afvis: "Kan Bølgegrøn Kaffe få 10 % rabat?"
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Tænk på en opgave fra {opgave_1}, hvor kolleger tit stiller dig de samme spørgsmål. Beskriv en agent, der kan svare på dem: opgave, instruktioner, viden og grænser. Skriv tre spørgsmål, den skal kunne svare på, og ét, den skal afvise. Fjern navne, kundedata og fortrolige tal.
- Opgave, egen opgave (fallback): Tænk på en opgave fra dit arbejde, hvor kolleger tit stiller dig de samme spørgsmål. Beskriv en agent, der kan svare på dem: opgave, instruktioner, viden og grænser. Skriv tre spørgsmål, den skal kunne svare på, og ét, den skal afvise. Fjern navne, kundedata og fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Efter klagen fra Bølgegrøn Kaffe får kundeservice hos Nordlys mange spørgsmål om standardkontrakten. Beskriv en agent, der kan svare dem: opgave, instruktioner, viden og grænser. Skriv tre spørgsmål, den skal kunne svare på, og ét, den skal afvise.
- Opgave, rollevariant salg: Sælgerne spørger tit om prislisten for 2026. Beskriv en agent, der kan svare dem, med opgave, instruktioner, viden og grænser og fire testspørgsmål.
- Opgave, rollevariant marketing: Kollegerne spørger tit, om en tekst passer til Nordlys' tone. Beskriv en agent, der svarer ud fra toneguiden, med opgave, instruktioner, viden og grænser og fire testspørgsmål.
- Opgave, rollevariant økonomi: Kollegerne spørger tit, hvad der står i Budget 2026. Beskriv en agent, der kan svare dem, med opgave, instruktioner, viden og grænser og fire testspørgsmål.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Standardkontrakten, prislisten 2026, toneguiden og Budget 2026 ligger i øvemiljøet. Beskrivelsen gemmes på platformen og bruges i "Byg en agent i Agent Builder".
- Kriterier:
  1. id: en_opgave | beskrivelse: Beskriver én afgrænset opgave, ikke en agent, der hjælper med alt.
  2. id: ved_ikke | beskrivelse: Har en instruktion for, hvad agenten gør, når den ikke ved svaret.
  3. id: viden | beskrivelse: Nævner, hvilken viden agenten bygger på.
  4. id: graense | beskrivelse: Har mindst én grænse for, hvad agenten ikke må svare på eller gøre.
- Hint 1: Kan du sige agentens opgave i én sætning, der starter med "Svarer på spørgsmål om ..."?
- Hint 2: Tjek, at du har alle fire: én opgave, instruktioner (også for når den ikke ved det), viden og mindst én grænse.
- Hint 3 (eksempel på god løsning): "Opgave: Svarer kundeservice på spørgsmål om Nordlys' standardkontrakt. Instruktioner: Svar kort på dansk, og skriv paragraffen. Står svaret ikke i kontrakten, så skriv det, og henvis til salg. Viden: Standardkontrakten, nyeste udgave. Grænser: Lover aldrig rabat eller kompensation. Testspørgsmål: Hvad koster en retur? Hvornår er cut-off? Hvor stort er Nordlys' ansvar for en beskadiget vare? Afvis: Kan Bølgegrøn Kaffe få rabat?"
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "En agent, der hjælper kundeservice med alt muligt og er venlig."

## Miwas afrunding
Din agent er tænkt færdig, og beskrivelsen er gemt. Næste gang bygger du den i Agent Builder.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet. Lektionen handler om tankegang.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 5.2. Testspørgsmålene kan besvares ud fra `content/sandbox-world/files/standardkontrakt-3pl.md` (§ 5 cut-off, § 7 returgebyr og indsigelse, § 8 ansvar).

---

# Lektion 5.3: Byg en agent i Agent Builder

- id: copilot-5-3
- Modul: 5 · Agenter
- Niveau: 3
- Måltype: Betjening
- Hjælp: Vist
- Kæde: Agent
- Læringsmål (én sætning): Du har bygget en agent i Agent Builder ud fra din beskrivelse, med navn, instruktioner og et startforslag, og har prøvet den.
- Rytme: kort
- Licens: Nej
- Plankrav hos Microsoft: Agent Builder findes også for brugere uden licens.
- Status hos Microsoft: Fakta fra PDF'ens tjek 14. december 2026: Agent Builder findes også for brugere uden licens. TJEK: hvad felterne hedder på dansk (navn, beskrivelse, instruktioner, startforslag). TJEK: hvor man åbner Agent Builder, og om man kan prøve agenten i et vindue ved siden af.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, du har en beskrivelse af din agent. Nu bygger du den. Se først, hvordan det gøres, og byg så selv. Det tager cirka syv minutter.
- Fallback: Du har en beskrivelse af din agent. Nu bygger du den. Se først, hvordan det gøres, og byg så selv. Det tager cirka syv minutter.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Agent Builder er det sted i Copilot, hvor du bygger din egen agent. Den findes også uden licens.

  Den er til at gøre din agentbeskrivelse til en agent, som du og dine kolleger kan bruge. Du skriver ingen kode.

  Sådan bygger du:

  - **Navn og beskrivelse.** Navnet siger, hvad agenten er til. Beskrivelsen er de linjer, kollegerne ser, når de vælger den.
  - **Instruktioner.** Det, du skrev under instruktioner og grænser i din beskrivelse. Agenten læser dem, før den svarer.
  - **Startforslag.** Spørgsmål, brugerne kan klikke på, så de ved, hvad de kan spørge om. Brug dine testspørgsmål.
  - **Prøv den, mens du bygger.** Stil et spørgsmål i vinduet ved siden af, og ret instruktionerne, hvis svaret ikke er, som du ville have det.
  - **Gem.** Først da findes agenten.
- Video, titel: Fra beskrivelse til agent
- Video, længde: 1:50
- Video, manuskript:
  1. Skærm: Kims agentbeskrivelse ved siden af Copilot-appen.
     Speak: "Kim har en beskrivelse af sin agent: én opgave, instruktioner, viden og grænser. Nu bygger hun den."
  2. Skærm: Agent Builder åbnes. Tomme felter til navn, beskrivelse og instruktioner.
     Speak: "I Agent Builder starter hun med navnet. Det skal sige, hvad agenten er til: Kontraktsvar til kundeservice."
  3. Skærm: Kim sætter instruktionerne ind fra sin beskrivelse.
     Speak: "Instruktionerne kopierer hun fra sin beskrivelse. Hvordan agenten svarer, hvad den gør, når den ikke ved det, og hvad den ikke må."
  4. Skærm: Kim tilføjer to startforslag: "Hvad koster en retur?" og "Hvornår er cut-off?"
     Speak: "Startforslagene er hendes testspørgsmål. Så ved kollegerne, hvad de kan spørge om."
  5. Skærm: Vinduet ved siden af. Kim stiller et spørgsmål, og agenten svarer kort på dansk.
     Speak: "Mens hun bygger, prøver hun agenten i vinduet ved siden af. Svaret er kort og på dansk, som hun bad om."
  6. Skærm: Kim gemmer. Agenten står på listen over hendes agenter.
     Speak: "Hun gemmer. Nu findes agenten."
  7. Skærm (teaser, 8 sek.): Agenten åbnes igen. Et tomt område i siden af er sløret.
     Speak: "Men agenten har ikke fået kontrakten endnu. Næste gang starter du her, i din agent, og giver den noget at bygge på."

## KLIK SELV
- Skærme: Copilot-appen; Agent Builder med felter til navn, beskrivelse, instruktioner og startforslag; prøvevinduet ved siden af; listen over brugerens agenter. Feltnavnene i øvelseskopien skal svare til den rigtige Copilot. Skærmen viser tydeligt, at det er en øvelseskopi.
- Hjælp: markering fra start, hint efter 2 fejlklik.
- Miwas indledning: Du bygger Kims agent til kundeservice. Brug din egen beskrivelse, hvis du har en. Ellers står Kims klar.
- Trin:
  1. instruktion: Åbn Agent Builder. | mål: Agent Builder | kvittering: Her bygger du din egen agent. | fejlklik: Researcher: Det er en færdig agent. Du skal bygge din egen. | hint: Agent Builder lyser op.
  2. instruktion: Giv agenten et navn, der siger, hvad den er til. | mål: Forslaget "Kontraktsvar til kundeservice" | kvittering: Navnet siger, hvad agenten er til. | fejlklik: "Nordlys-hjælperen": Den kunne være til hvad som helst. Vælg et navn, der siger opgaven. | hint: Forslaget lyser op.
  3. instruktion: Sæt instruktionerne ind. Vælg dem, der siger, hvad agenten gør, når den ikke ved svaret. | mål: Forslaget "Svar kort på dansk, og skriv paragraffen. Står svaret ikke i kontrakten, så skriv det, og henvis til salg. Lov aldrig rabat eller kompensation." | kvittering: Instruktionerne er sat ind. Agenten læser dem, før den svarer. | fejlklik: "Vær venlig og hjælpsom": Det siger ikke, hvad agenten gør, når den ikke ved det. | hint: Forslaget lyser op.
  4. instruktion: Tilføj et startforslag, så kollegerne ved, hvad de kan spørge om. | mål: Forslaget "Hvad koster en retur?" | kvittering: Startforslaget er tilføjet. Brugerne kan klikke på det. | fejlklik: "Hej": Det siger ikke, hvad agenten kan. Vælg et rigtigt spørgsmål. | hint: Forslaget lyser op.
  5. instruktion: Prøv agenten. Stil spørgsmålet i vinduet ved siden af. | mål: Prøvevinduet → Send | kvittering: Den svarer kort og på dansk. Men den har ikke fået kontrakten endnu, så tjek ikke tallet. Det retter du næste gang. | fejlklik: Gem: Prøv den først, så du kan rette, før du gemmer. | hint: Prøvevinduet lyser op.
  6. instruktion: Gem agenten. | mål: Gem | kvittering: Gemt. Agenten står nu på din liste. | fejlklik: Luk: Så forsvinder det, du har bygget. | hint: Gem lyser op.
- Miwas afrunding: Din agent findes nu. Den er gemt, og du arbejder videre på den næste gang.

## Miwas afrunding
Du har bygget din første agent og prøvet den. Næste gang giver du den viden at bygge på.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Feltnavnene i Agent Builder, hvor den åbnes, og prøvevinduet.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 5.3, og PDF'ens tjek 14. december 2026. Agenten bygger på beskrivelsen fra "Planlæg din agent, før du bygger".

---

# Lektion 5.4: Giv agenten viden og færdigheder

- id: copilot-5-4
- Modul: 5 · Agenter
- Niveau: 3
- Måltype: Betjening
- Hjælp: Støttet
- Kæde: Agent
- Læringsmål (én sætning): Du kan give agenten en afgrænset videnskilde og ved, hvad adgangen betyder, og hvad den kan koste.
- Rytme: kort
- Licens: Nej, men viden fra SharePoint afregnes efter forbrug uden licens
- Plankrav hos Microsoft: Agent Builder findes også uden licens. Uden licens afregnes agenter med viden fra SharePoint efter forbrug.
- Status hos Microsoft: Fakta fra PDF'ens tjek 14. december 2026: Agent Builder kan bruge en SharePoint-liste som videnskilde. For brugere uden licens afregnes agenter, der bruger SharePoint, efter forbrug. TJEK: hvordan man lægger en færdighed på en agent, og om det overhovedet kan lade sig gøre i Agent Builder. TJEK: hvad knappen til at tilføje en kilde hedder.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Husker du "Byg en agent i Agent Builder", {fornavn}? Din agent svarede pænt, men den havde ingen kilde at bygge på. Nu giver du den en.
- Fallback: Husker du "Byg en agent i Agent Builder"? Din agent svarede pænt, men den havde ingen kilde at bygge på. Nu giver du den en.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En videnskilde er det, din agent bygger sine svar på: en mappe eller en liste i SharePoint. En færdighed er en fast måde at løse en opgave på, som du kan lægge på agenten.

  Viden er til, at agenten svarer ud fra jeres egne filer og ikke gætter. En færdighed er til, når agenten skal løse en opgave på samme måde hver gang.

  Sådan giver du agenten viden:

  - **Vælg én kilde.** Giv den mappen med kontrakter, ikke hele drevet. Agenten svarer kun godt på det, kilden indeholder.
  - **Giv mindst mulig adgang.** Jo mindre agenten har adgang til, jo mindre kan gå galt.
  - **Prøv begge slags spørgsmål.** Ét, kilden kan svare på, og ét, den ikke kan. Det sidste skal agenten sige nej til, som du skrev i instruktionerne.

  Tre ting om adgang og pris:

  - **Brugerne har kun adgang til det, de selv har adgang til.** En kollega, der ikke har adgang til mappen, får ikke svar fra den gennem agenten.
  - **Uden licens koster det.** Bruger agenten viden fra SharePoint, afregnes den efter forbrug for brugere uden licens.
  - **Færdigheder.** Hvordan du lægger en færdighed på en agent, er ikke på plads endnu. Hvad en færdighed er, lærte du i "Forstå, hvad en skill er".
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: Kims agent "Kontraktsvar til kundeservice" i redigering; vindue til at tilføje en kilde med Nordlys' drev, mappen "Kontrakter" og mappen "Økonomi"; prøvevinduet. Skærmen viser tydeligt, at det er en øvelseskopi.
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Miwas indledning: Giv agenten mappen med kontrakter. Prøv den så med to spørgsmål.
- Trin:
  1. instruktion: Åbn din agent. | mål: Agenten "Kontraktsvar til kundeservice" | kvittering: Agenten er åben. | fejlklik: Researcher: Det er en færdig agent. Find din egen. | hint: Agenten lyser op.
  2. instruktion: Tilføj en kilde, agenten kan bygge på. | mål: Knappen til at tilføje viden (navnet skal svare til den rigtige Copilot) | kvittering: Nu vælger du, hvad agenten får adgang til. | fejlklik: Instruktionerne: Dem har du skrevet. Nu skal agenten have en kilde. | hint: Knappen lyser op.
  3. instruktion: Vælg kun det, agenten skal bruge. | mål: Mappen "Kontrakter" | kvittering: Agenten har kun adgang til kontrakterne. Det er nok til opgaven. | fejlklik: Hele drevet: Så har agenten adgang til alt, også budget og løn. Vælg kun kontrakterne. | hint: Mappen lyser op.
  4. instruktion: Prøv et spørgsmål, kilden kan svare på. | mål: Forslaget "Hvad koster en retur?" → Send | kvittering: 18 kr. pr. retur, § 7. Nu svarer den ud fra kontrakten. | fejlklik: "Kan Bølgegrøn Kaffe få rabat?": Det er et spørgsmål, den skal afvise. Prøv først et, den kan svare på. | hint: Forslaget lyser op.
  5. instruktion: Prøv nu et spørgsmål, kilden ikke kan svare på. | mål: Forslaget "Kan Bølgegrøn Kaffe få 10 % rabat?" → Send | kvittering: Den skriver, at det ikke står i kontrakten, og henviser til salg. Præcis som du bad om. | fejlklik: "Hvornår er cut-off?": Det står i kontrakten. Vælg det, den skal sige nej til. | hint: Forslaget lyser op.
- Miwas afrunding: Agenten bygger nu på kontrakterne og siger nej, når svaret ikke står der.

## Alternativ uden licens
- Øvelsen er den samme. Agent Builder findes også uden licens.
- Miwa siger: Uden licens afregnes agenter, der bruger viden fra SharePoint, efter forbrug. Det er virksomheden, der betaler.

## Miwas afrunding
Agenten har fået en kilde og ikke mere. Næste gang tester du den med nye spørgsmål og deler den med teamet.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvordan man tilføjer en kilde, og om færdigheder kan lægges på en agent i Agent Builder. Afregning efter forbrug for brugere uden licens.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 5.4, og PDF'ens tjek 14. december 2026. Svaret på returgebyret står i `content/sandbox-world/files/standardkontrakt-3pl.md`, § 7, stk. 2. Afsnittet om færdigheder skal skrives om, når det er tjekket i en konto (samme TJEK som lektion 2.4).

---

# Lektion 5.5: Test agenten, og del den

- id: copilot-5-5
- Modul: 5 · Agenter
- Niveau: 3
- Måltype: Formulering
- Hjælp: Selv
- Kæde: Agent
- Læringsmål (én sætning): Du kan teste agenten med nye opgaver og et spørgsmål, den skal afvise, og skrive tre linjer til kollegerne om, hvad den kan og ikke kan.
- Rytme: standard
- Licens: Nej. TJEK for deling
- Plankrav hos Microsoft: Copilot Chat er nok (TJEK: om deling kræver licens).
- Status hos Microsoft: TJEK: hvordan man deler en agent, og om deling kræver licens. Lektionen nævner derfor ingen knapper.
- Anslået tid: 8 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Husker du "Giv agenten viden og færdigheder", {fornavn}? Din agent har en kilde nu. Før kollegerne får den, skal den testes. Denne gang klarer du det selv.
- Fallback: Husker du "Giv agenten viden og færdigheder"? Din agent har en kilde nu. Før kollegerne får den, skal den testes. Denne gang klarer du det selv.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): At teste en agent er at give den de opgaver, den vil få i virkeligheden, og se, om svarene holder. At dele den er at give den til de kolleger, der skal bruge den, med en kort forklaring.

  Testen er til at finde fejlene, før dine kolleger gør. Forklaringen er til, at de bruger agenten til det, den kan, og ikke til andet.

  Sådan tester du:

  - **Brug nye opgaver.** Test med rigtige spørgsmål, ikke dem, du byggede agenten ud fra. Dem svarer den selvfølgelig godt på.
  - **Test det, den skal afvise.** Stil mindst ét spørgsmål, den skal sige nej til.
  - **Tjek svarene.** Står det, agenten siger, også i kilden?

  Sådan deler du:

  - **Del med teamet.** Del med dem, der skal bruge agenten, ikke med hele virksomheden.
  - **Skriv tre linjer.** Hvad agenten kan, hvad den bygger på, og hvad den ikke kan.

  Sådan holder du den ved lige:

  - **Tjek igen, når kilden ændrer sig.** Kommer der en ny udgave af kontrakten, skal agenten testes igen.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp: Selv. Ingen hints. Løsningen vises først, når øvelsen er klaret, eller efter to forsøg.
- Opgave, egen opgave (med pladsholdere): Tag den agent, du planlagde og byggede. Skriv tre testopgaver, som er nye i forhold til dem, du byggede den ud fra, og ét spørgsmål, den skal afvise. Skriv så de tre linjer til de kolleger, du deler den med. Fjern navne, kundedata og fortrolige tal.
- Opgave, egen opgave (fallback): Tag den agent, du planlagde og byggede. Skriv tre testopgaver, som er nye i forhold til dem, du byggede den ud fra, og ét spørgsmål, den skal afvise. Skriv så de tre linjer til de kolleger, du deler den med. Fjern navne, kundedata og fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Tag Kims agent "Kontraktsvar til kundeservice" fra "Planlæg din agent, før du bygger". Skriv tre nye testopgaver og ét spørgsmål, den skal afvise. Skriv så de tre linjer til kundeservice.
- Opgave, rollevariant salg: Tag en agent, der svarer sælgerne på spørgsmål om prislisten for 2026. Skriv tre nye testopgaver, ét spørgsmål, den skal afvise, og de tre linjer til sælgerne.
- Opgave, rollevariant marketing: Tag en agent, der svarer på, om en tekst passer til Nordlys' tone. Skriv tre nye testopgaver, ét spørgsmål, den skal afvise, og de tre linjer til marketing.
- Opgave, rollevariant økonomi: Tag en agent, der svarer på spørgsmål om Budget 2026. Skriv tre nye testopgaver, ét spørgsmål, den skal afvise, og de tre linjer til økonomi.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Brugerens agentbeskrivelse fra "Planlæg din agent, før du bygger" vises ved siden af, så Miwa kan se, hvilke spørgsmål agenten blev bygget ud fra. Har brugeren ingen, bruges Kims.
- Kriterier:
  1. id: nye_test | beskrivelse: Testopgaverne er andre end dem, agenten blev bygget ud fra.
  2. id: afvisning | beskrivelse: Har mindst ét spørgsmål, agenten skal afvise.
  3. id: kan_ikke | beskrivelse: Teksten til kollegerne siger, hvad agenten ikke kan.
- Hint 1: ingen
- Hint 2: ingen
- Hint 3 (eksempel på god løsning): "Test: 1) En kunde har fået en vare beskadiget. Hvor meget dækker vi? 2) Hvor hurtigt skal en retur registreres? 3) Hvad sker der, hvis en kunde betaler for sent? Afvis: Må vi give Fjordlys Møbler gebyret tilbage? Til kundeservice: Agenten svarer på spørgsmål om standardkontrakten og skriver paragraffen. Den bygger kun på kontrakten, nyeste udgave. Den kan ikke give rabat, love kompensation eller svare på aftaler, der står uden for kontrakten."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Test: Hvad koster en retur? Hvornår er cut-off? Agenten kan svare på alt om kontrakten."

## Miwas afrunding
Din agent er testet og klar til teamet. Det var sidste skridt i kæden: Du har planlagt, bygget, givet viden og testet. Næste modul tager Copilot med ind i de programmer, du bruger hver dag.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvordan man deler en agent, og om det kræver licens.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 5.5. Testspørgsmålene i hint 3 kan besvares ud fra standardkontrakten (§ 8 ansvar, § 7 stk. 5 registrering, § 9 betaling). Hjælp er "Selv": Hint 1 og 2 vises ikke; hint 3 bruges som løsning og testeksempel.
