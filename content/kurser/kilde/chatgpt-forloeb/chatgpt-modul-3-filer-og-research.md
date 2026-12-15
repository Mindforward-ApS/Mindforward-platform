# ChatGPT · Modul 3: Filer og research

*Få svar fra dine dokumenter, tal og kilder.*

Skrevet efter `mindforward-lektionsskabelon.md`, version 1. Udkast, 1. december 2026. Sproget er rettet efter Mindforward sprogguide 5. december 2026.

| Lektion | Rytme | Øvelsestype | Tid |
| --- | --- | --- | --- |
| 3.1 Få overblik over et dokument | standard | fri opgave | 9 min. |
| 3.2 Analysér et regneark | dobbelt øvelse | ret prompten + fri opgave | 10 min. |
| 3.3 Lav research med kilder | standard | fri opgave | 10 min. |

Bemærk: Alle tre lektioner kræver, at øvemiljøet kan arbejde med de faste Nordlys-filer (kontrakt, leveringsdata) og vise kilder. Billeder er tilvalg uden for forløbet og er ikke skrevet her.

---

# Lektion 3.1: Få overblik over et dokument

- id: chatgpt-3-1
- Modul: 3 · Filer og research
- Niveau: 2
- Læringsmål (én sætning): Brugeren kan uploade et dokument, spørge til det, der er vigtigt for en bestemt beslutning, og få ChatGPT til at vise, hvor i dokumentet svaret står.
- Rytme: standard
- Plankrav hos OpenAI: Gratis (med lavere grænser for filer end med et betalt abonnement)
- Status hos OpenAI: Aktuel. Tjekket 20.–26. november 2026. Scanning af papir med kamera: TJEK.
- Anslået tid: 9 min.
- Opdateret: 5. december 2026

## Miwas indledning
- Med kontekst: Ingen læser 12 sider for at finde tre ting. {fornavn}, lad ChatGPT læse, og tjek så selv det, du vil bruge.
- Fallback: Ingen læser 12 sider for at finde tre ting. Lad ChatGPT læse, og tjek så selv det, du vil bruge.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Du vedhæfter en fil med plusknappen ved skrivefeltet. Bagefter kan du spørge til den, som du ville spørge en kollega, der havde læst den.

  "Opsummér dokumentet" giver et svar, men sjældent det, du skal bruge. Fortæl i stedet, hvad du skal beslutte:

  - "Jeg skal vurdere, om vi kan opsige aftalen. Hvad står der om opsigelse, varsel og bod?"
  - "Jeg skal forklare det her for en kunde. Hvad er de fem vigtigste punkter for dem?"

  Gør tre ting, når svaret kommer:

  - **Spørg videre.** Det er i opfølgningen, du finder det, der betyder noget: "Hvad sker der, hvis vi leverer for sent to gange?"
  - **Bed om at se, hvor det står.** "Citér afsnittet, og sig, hvilken side det er på."
  - **Slå selv op.** ChatGPT kan læse lange dokumenter upræcist. Et svar uden henvisning er et gæt, indtil du har set stedet.

  Brug kun dokumenter, du må dele. En kontrakt med en kunde er fortrolig og hører hjemme på arbejdskontoen. Det lærte du i lektionen "Vælg den rigtige konto".

  Du kan også tage et billede af et papir med telefonen og spørge til det på samme måde. TJEK: hvordan scanning fungerer i appen i dag.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Find et dokument fra {opgave_1}, som du må dele, og som du ikke har læst til bunds. Upload det, fortæl, hvad du skal bruge det til, og få de vigtigste punkter. Spørg ind mindst én gang, og bed ChatGPT vise, hvor svaret står. Brug ikke dokumenter med navne eller fortrolige tal.
- Opgave, egen opgave (fallback): Find et dokument fra dit arbejde, som du må dele, og som du ikke har læst til bunds. Upload det, fortæl, hvad du skal bruge det til, og få de vigtigste punkter. Spørg ind mindst én gang, og bed ChatGPT vise, hvor svaret står. Brug ikke dokumenter med navne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim skal finde ud af, hvad Nordlys Logistik har lovet Bølgegrøn Kaffe. Brug kontrakten, og find de fem punkter, der betyder noget for klagen. Spørg ind mindst én gang, og bed ChatGPT vise, hvor svaret står.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Kontrakten mellem Nordlys Logistik og Bølgegrøn Kaffe, 12 sider (fast fil i øvemiljøet). TJEK: om øvemiljøet kan tage imod brugerens egen fil, eller kun de faste filer.
- Kriterier:
  1. id: formaal | beskrivelse: Fortæller, hvad dokumentet skal bruges til, i stedet for kun at bede om en opsummering.
  2. id: opfoelgning | beskrivelse: Stiller mindst ét opfølgende spørgsmål til en bestemt del af indholdet.
  3. id: henvisning | beskrivelse: Beder ChatGPT vise eller citere, hvor i dokumentet et svar står.
  4. id: brugbart | beskrivelse: Brugeren ender med et overblik, der kan bruges til formålet uden større omskrivning.
- Hint 1: Hvad skal du beslutte eller gøre, når du har læst dokumentet? Skriv det først.
- Hint 2: Vælg det vigtigste punkt, og spørg: "Hvor står det? Citér afsnittet."
- Hint 3 (eksempel på god løsning): Første besked: "Jeg skal svare på en klage over forsinkede leveringer. Hvad siger denne kontrakt om leveringstid, kompensation og opsigelse? Giv mig højst fem punkter." Anden: "Hvad sker der, hvis vi er forsinkede to gange på en måned?" Tredje: "Citér det afsnit, du bygger på, og sig, hvilken side det står på."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Opsummér dette dokument." Ingen opfølgning.

## Miwas afrunding
Du bad om at se, hvor det stod. Nu gør du det samme med tal i et regneark.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Grænser for antal og størrelse af filer pr. abonnement, hvor plusknappen sidder, og scanning med kamera.
- Kilde til fakta: Nuværende lektion 1.5 i `forloeb.json`; OpenAIs hjælpecenter og prisside, tjekket 20.–26. november 2026. De gamle lektioner 3.3 og 3.4 er ikke skrevet.

---

# Lektion 3.2: Analysér et regneark

- id: chatgpt-3-2
- Modul: 3 · Filer og research
- Niveau: 2
- Læringsmål (én sætning): Brugeren kan bede om en bestemt analyse af et regneark, få den vist som graf og tjekke mindst ét tal.
- Rytme: dobbelt øvelse
- Plankrav hos OpenAI: Gratis (med lavere grænser for filer og analyse end med et betalt abonnement)
- Status hos OpenAI: Aktuel. Tjekket 20.–26. november 2026.
- Anslået tid: 10 min.
- Opdateret: 5. december 2026

## Miwas indledning
- Med kontekst: ChatGPT kan godt regne på dine tal. {fornavn}, den ved bare ikke, hvad du leder efter, før du siger det.
- Fallback: ChatGPT kan godt regne på dine tal. Den ved bare ikke, hvad du leder efter, før du siger det.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Uploader du et regneark, læser ChatGPT tallene og regner på dem. Den kan finde mønstre, sammenligne perioder og tegne grafer.

  Fortæl tre ting:

  - **Hvad kolonnerne betyder.** ChatGPT gætter ud fra overskrifterne. Hedder en kolonne "LT", så skriv, at det er leveringstid i dage.
  - **Hvad du leder efter.** "Analysér arket" giver en beskrivelse af arket. "Find de uger, hvor leveringstiden var mere end 20 % over gennemsnittet" giver et svar.
  - **Hvordan du vil se det.** Skal du vise det til andre, så bed om en graf, og sig, hvad der skal være på akserne.

  Tjek mindst ét tal selv. Spørg, hvordan den regnede: "Hvilke rækker indgår, og hvad er formlen?" Find så en af rækkerne i dit eget ark, og se, om det passer.

  Fejl opstår typisk, når arket har tomme rækker, flettede celler eller tal, der er gemt som tekst.

  Stemmer ét tal, er det ikke bevis for, at alt er rigtigt. Men stemmer det ikke, ved du, at du skal stoppe.

  Brug kun ark, du må dele. Fjern kolonner med navne, cpr-numre og andet personligt, før du uploader.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV 1
- Type: ret prompten
- Opgave, egen opgave (med pladsholdere): En kollega har uploadet et regneark og skrevet prompten herunder. Ret den, så den passer til et ark, du arbejder med i {opgave_2}. Du skal ikke uploade noget endnu.
- Opgave, egen opgave (fallback): En kollega har uploadet et regneark og skrevet prompten herunder. Ret den, så den passer til et ark, du selv arbejder med. Du skal ikke uploade noget endnu.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim har uploadet Nordlys' leveringsdata og skrevet prompten herunder. Ret den, så Kim får noget, der kan bruges i svaret til Bølgegrøn Kaffe.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): "Analysér det her regneark."
- Kriterier:
  1. id: hvad_soeges | beskrivelse: Angiver, hvad der skal findes, fx afvigelser, udvikling eller sammenligning.
  2. id: kolonner | beskrivelse: Forklarer, hvad mindst én kolonne eller ét tal betyder.
  3. id: resultat | beskrivelse: Angiver, hvordan svaret skal se ud, fx en liste, en tabel eller en graf.
- Hint 1: Hvad vil du gerne vide, når analysen er færdig?
- Hint 2: Skriv, hvad kolonnerne er, hvad du leder efter, og om du vil have en liste eller en graf.
- Hint 3 (eksempel på god løsning): "Arket viser vores leveringer de sidste tre måneder. Kolonne C er lovet leveringsdato, og D er faktisk leveringsdato. Find de leveringer, der var mere end to dage forsinkede, og vis antal pr. uge i en graf."
- Facit (kun lette typer): En god rettelse forklarer kolonnerne, siger præcist, hvad der skal findes, og beder om et bestemt resultat. Den kan også bede om at få beregningen vist.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Analysér det her regneark grundigt."

## PRØV 2
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Nu med et rigtigt ark. Upload et, du må dele, og brug din rettede prompt. Bed ChatGPT vise, hvordan den regnede, og tjek ét tal i dit eget ark. Fjern kolonner med navne og fortrolige tal først.
- Opgave, egen opgave (fallback): Nu med et rigtigt ark. Upload et, du må dele, og brug din rettede prompt. Bed ChatGPT vise, hvordan den regnede, og tjek ét tal i dit eget ark. Fjern kolonner med navne og fortrolige tal først.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Brug Nordlys' leveringsdata. Find de tre største afvigelser i leveringerne til Bølgegrøn Kaffe, få dem vist i en graf, og bed ChatGPT vise, hvordan den regnede. Skriv, hvilket tal du har tjekket.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Leveringsdata fra Nordlys Logistik (fast fil i øvemiljøet). TJEK: om øvemiljøet kan regne på filen og tegne en graf, eller om svarene er forberedt på forhånd.
- Kriterier:
  1. id: bestemt_analyse | beskrivelse: Beder om en bestemt analyse og ikke en generel gennemgang.
  2. id: vis_beregning | beskrivelse: Beder ChatGPT vise, hvilke rækker eller hvilken beregning svaret bygger på.
  3. id: kontrol | beskrivelse: Skriver, hvilket tal brugeren selv har tjekket, og om det stemte.
  4. id: brugbart | beskrivelse: Resultatet kan bruges eller vises til andre uden større omskrivning.
- Hint 1: Brug prompten fra før. Den har allerede det meste.
- Hint 2: Spørg, når du har fået svaret: "Hvilke rækker indgår i det største tal, og hvordan regnede du?"
- Hint 3 (eksempel på god løsning): Første besked: som hint 3 i forrige øvelse. Anden: "Vis de tre uger med flest forsinkelser, og skriv, hvilke rækker der indgår i hver." Tredje: "Jeg har talt uge 46 efter i arket. Der er syv forsinkelser, som du skriver. Lav grafen med uger på den vandrette akse."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Find afvigelser." Derefter: "Tak."

## Miwas afrunding
Du talte efter. Nu skal du ud og hente viden på nettet og lære at tjekke kilderne.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Grænser for filstørrelse og analyse pr. abonnement. Rådene om at forklare kolonner og tjekke et tal bliver ikke forældede.
- Kilde til fakta: OpenAIs hjælpecenter om filer og dataanalyse, tjekket 20.–26. november 2026. De gamle lektioner 8.3 og 16.4 er ikke skrevet.

---

# Lektion 3.3: Lav research med kilder

- id: chatgpt-3-3
- Modul: 3 · Filer og research
- Niveau: 2
- Læringsmål (én sætning): Brugeren kan bestille en research med et klart formål, åbne kilderne og skelne mellem det, der er tjekket, og det, der ikke er.
- Rytme: standard
- Plankrav hos OpenAI: Gratis (med færre grundige researchopgaver end med et betalt abonnement)
- Status hos OpenAI: Den gamle deep research-tilstand blev fjernet 26. marts 2026. Funktionen findes stadig i alle abonnementer med forskellige grænser. Tjekket 20.–26. november 2026. Hvordan man starter en grundig research i dag: TJEK.
- Anslået tid: 10 min.
- Opdateret: 5. december 2026

## Miwas indledning
- Med kontekst: ChatGPT kan søge på nettet og samle det, den finder, i en rapport med kilder. {fornavn}, kilder gør bare ikke svaret rigtigt af sig selv.
- Fallback: ChatGPT kan søge på nettet og samle det, den finder, i en rapport med kilder. Kilder gør bare ikke svaret rigtigt af sig selv.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): ChatGPT kan svare ud fra det, den har lært, eller ved at søge på nettet. Har den søgt, står der kilder ved svaret. Står der ingen kilder, har den ikke slået noget op.

  Til et hurtigt faktaspørgsmål er en almindelig søgning nok. Skal flere kilder sammenlignes, beder du om en grundig research. Den tager længere tid og giver en samlet rapport.

  Fortæl tre ting, når du beder om en research:

  - **Hvad du skal beslutte.** "Vi skal vælge ny fragtleverandør til Jylland."
  - **Hvad du vil sammenligne.** "Pris, leveringstid og vilkår ved forsinkelse."
  - **Hvilke kilder du stoler på.** "Brug leverandørernes egne sider og officielle prislister. Ikke fora."

  Kilder gør ikke et svar rigtigt. Tjek tre ting, før du bruger det:

  - **Åbn kilden.** I hvert fald dem, dine vigtigste tal kommer fra.
  - **Se, om der står det, ChatGPT skriver.** Det gør der ikke altid.
  - **Se på datoen.** En prisliste fra sidste år er ikke en pris.

  Skriv til sidst, hvad du selv har tjekket, og hvad du ikke har. Så ved den, der læser din rapport, hvad der er til at stole på.

  Du lærer mere om at vurdere, om en kilde er troværdig, i Forstå AI.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Find noget inden for {opgave_3}, hvor du mangler viden udefra for at kunne beslutte dig. Bed om en research, åbn mindst én kilde, og skriv til sidst, hvad du har tjekket, og hvad du ikke har. Skriv ikke navne eller fortrolige tal.
- Opgave, egen opgave (fallback): Find noget i dit arbejde, hvor du mangler viden udefra for at kunne beslutte dig. Bed om en research, åbn mindst én kilde, og skriv til sidst, hvad du har tjekket, og hvad du ikke har. Skriv ikke navne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Efter klagen fra Bølgegrøn Kaffe vil Nordlys Logistik se, om en anden fragtleverandør kan levere mere stabilt. Bed om en research af tre leverandører, åbn mindst én kilde, og skriv til sidst, hvad du har tjekket, og hvad du ikke har.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): TJEK: om øvemiljøet kan søge på nettet og vise kilder, der kan åbnes, eller om researchen er forberedt på forhånd.
- Kriterier:
  1. id: formaal | beskrivelse: Angiver, hvilken beslutning researchen skal bruges til.
  2. id: afgraensning | beskrivelse: Angiver, hvad der skal sammenlignes, eller hvilke slags kilder der skal bruges.
  3. id: kildetjek | beskrivelse: Spørger ind til eller kommenterer mindst én kilde, fx dato, afsender, eller om der står det, svaret påstår.
  4. id: tjekket_ikke_tjekket | beskrivelse: Slutter med at skrive, hvad der er tjekket, og hvad der ikke er.
- Hint 1: Hvad skal du kunne beslutte, når researchen er færdig?
- Hint 2: Skriv beslutningen, de to eller tre ting, du vil sammenligne, og hvilke kilder du vil have. Åbn så den kilde, det vigtigste tal kommer fra.
- Hint 3 (eksempel på god løsning): Første besked: "Vi skal vælge en fragtleverandør til pakker i Jylland. Sammenlign tre leverandører på pris, leveringstid og vilkår ved forsinkelse. Brug deres egne sider og officielle prislister, og skriv dato på hver kilde." Anden: "Prisen for den første er fra en side uden dato. Find den aktuelle prisliste." Tredje: "Jeg har åbnet kilderne for pris og leveringstid hos to af dem, og de stemmer. Vilkår ved forsinkelse har jeg ikke tjekket."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Hvilken fragtleverandør er bedst?" Derefter: "Tak, det bruger jeg."

## Miwas afrunding
Det var niveau 2. Du kan skrive, tale, læse filer og lave research med ChatGPT, og på næste niveau slipper du for at forklare dig hver gang.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvordan man starter en grundig research, hvor mange man har pr. abonnement, og hvordan kilder vises. Teksten bruger med vilje ikke produktnavnet.
- Kilde til fakta: OpenAIs udgivelsesnoter (26. marts 2026) og hjælpecenter om søgning og research, tjekket 20.–26. november 2026. De gamle lektioner 6.1 og 6.2 er ikke skrevet.
