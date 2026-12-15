# ChatGPT · Modul 4: Hukommelse og projekter

*Lær ChatGPT, hvordan du arbejder.*

Skrevet efter `mindforward-lektionsskabelon.md`, version 1. Udkast, 1. december 2026. Sproget er rettet efter Mindforward sprogguide 5. december 2026.

| Lektion | Rytme | Øvelsestype | Tid |
| --- | --- | --- | --- |
| 4.1 Skriv dine faste instruktioner | standard | fri opgave | 10 min. |
| 4.2 Styr hukommelsen | kort | vælg den bedste | 7 min. |
| 4.3 Saml arbejdet i et projekt | standard | fri opgave | 10 min. |

Bemærk: Alle tre lektioner handler om indstillinger, der ligger uden for selve samtalen. Øvelserne er skrevet, så de kan løses i chatten, men de bliver bedre, hvis øvemiljøet har felter til instruktioner, hukommelse og projekter.

---

# Lektion 4.1: Skriv dine faste instruktioner

- id: chatgpt-4-1
- Modul: 4 · Hukommelse og projekter
- Niveau: 3
- Læringsmål (én sætning): Brugeren kan skrive faste instruktioner, der beskriver brugerens rolle og ønsker til svarene, og afprøve, om de virker.
- Rytme: standard
- Plankrav hos OpenAI: Gratis
- Status hos OpenAI: Aktuel. Tjekket 20.–26. november 2026. Feltets navn og placering under Personalisering: TJEK.
- Anslået tid: 10 min.
- Opdateret: 5. december 2026

## Miwas indledning
- Med kontekst: Så er vi på niveau 3, {fornavn}. Indtil nu har du forklaret ChatGPT, hvem du er, hver eneste gang. Nu skriver du det én gang for alle.
- Fallback: Så er vi på niveau 3. Indtil nu har du forklaret ChatGPT, hvem du er, hver eneste gang. Nu skriver du det én gang for alle.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Faste instruktioner er en tekst, ChatGPT læser, før den svarer i hver eneste nye samtale. Du skriver dem én gang i indstillingerne under Personalisering.

  Fortæl to ting:

  - **Hvem du er.** Din rolle, din branche og hvem du typisk skriver til. "Jeg arbejder i kundeservice i en logistikvirksomhed og skriver mest til erhvervskunder."
  - **Hvordan den skal svare.** Sprog, tone, længde og format. "Svar på dansk, kort og uden indledning. Brug punktform, når der er mere end tre ting."

  Det hører hjemme i instruktionerne:

  - Det, der gælder næsten hver gang.
  - Det, du ellers retter i hvert svar.

  Det hører ikke hjemme:

  - **Det, der kun gælder én opgave.** Skriv det i prompten.
  - **Navne, kundeoplysninger og andet fortroligt.** Instruktionerne følger med i alle samtaler.
  - **Lange regelsæt.** Jo mere du skriver, jo mindre vægt får hver linje. Fem til ti linjer er nok for de fleste.

  Prøv dem af. Start en ny samtale, stil et almindeligt spørgsmål uden at forklare noget, og se, om svaret har den tone og længde, du bad om. Har det ikke det, så ret den linje, der ikke virkede.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Skriv dine faste instruktioner her i chatten. Du arbejder som {rolle} og skriver til {modtagere}, så start dér. Stil bagefter et helt almindeligt spørgsmål, se på svaret, og ret mindst én linje. Skriv ikke navne eller fortrolige tal.
- Opgave, egen opgave (fallback): Skriv dine faste instruktioner her i chatten. Start med, hvem du er i dit arbejde, og hvem du skriver til. Stil bagefter et helt almindeligt spørgsmål, se på svaret, og ret mindst én linje. Skriv ikke navne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Skriv faste instruktioner til Kim Lund hos Nordlys Logistik, som svarer erhvervskunder som Bølgegrøn Kaffe. Stil bagefter et spørgsmål, Kim kunne stille, se på svaret, og ret mindst én linje.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): TJEK: om øvemiljøet har et felt til faste instruktioner, som gælder i en ny samtale. Har det ikke det, skriver brugeren instruktionerne som første besked, og Miwa beder ChatGPT følge dem i resten af samtalen.
- Kriterier:
  1. id: om_mig | beskrivelse: Beskriver rollen, og hvem brugeren typisk skriver til.
  2. id: svarform | beskrivelse: Angiver mindst to ønsker til svarene, fx sprog, tone, længde eller format.
  3. id: intet_fortroligt | beskrivelse: Instruktionerne indeholder ikke navne, kundeoplysninger eller noget, der kun gælder én opgave. | skal: ja
  4. id: afproevet | beskrivelse: Afprøver instruktionerne med et spørgsmål og retter mindst én linje bagefter.
- Hint 1: Hvad retter du oftest i ChatGPTs svar? Det er din første linje.
- Hint 2: Skriv to korte afsnit: ét om dig og dem, du skriver til, og ét om, hvordan svarene skal være. Test bagefter.
- Hint 3 (eksempel på god løsning): "Om mig: Jeg arbejder i kundeservice i en logistikvirksomhed. Jeg skriver mest til erhvervskunder om leveringer, fakturaer og klager. Sådan skal du svare: På dansk. Kort og konkret, uden indledning. Høflig, men ikke stiv. Punktform, når der er mere end tre ting. Spørg, hvis du mangler noget for at svare ordentligt." Derefter: "Hvordan forklarer jeg en kunde, at en levering er forsinket?" Derefter: "Svaret var for langt. Jeg retter linjen til: Højst 100 ord, medmindre jeg beder om mere."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Vær hjælpsom og svar godt." Ingen afprøvning.

## Miwas afrunding
Nu kender ChatGPT dig, før du har skrevet et ord. Næste gang ser du, hvad den ellers husker om dig.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvad feltet hedder, hvor det ligger, og hvor lang teksten må være.
- Kilde til fakta: OpenAIs hjælpecenter om personalisering, tjekket 20.–26. november 2026. Den gamle lektion 10.2 er ikke skrevet.

---

# Lektion 4.2: Styr hukommelsen

- id: chatgpt-4-2
- Modul: 4 · Hukommelse og projekter
- Niveau: 3
- Læringsmål (én sætning): Brugeren kan se, hvad ChatGPT husker om dem, rette en forkert oplysning og vælge, hvornår hukommelsen ikke skal bruges.
- Rytme: kort
- Plankrav hos OpenAI: Gratis (med mindre hukommelse end med et betalt abonnement)
- Status hos OpenAI: Nyt hukommelsessystem med en oversigt og kilder under svaret. Indstillinger → Personalisering → Hukommelse. Tjekket 20.–26. november 2026. Om man kan rette en oplysning ved at skrive det i chatten, og forskellen mellem abonnementerne: TJEK.
- Anslået tid: 7 min.
- Opdateret: 5. december 2026

## Miwas indledning
- Med kontekst: ChatGPT husker ting fra dine samtaler, også når du ikke har bedt om det. {fornavn}, det er praktisk, lige indtil den husker noget forkert.
- Fallback: ChatGPT husker ting fra dine samtaler, også når du ikke har bedt om det. Det er praktisk, lige indtil den husker noget forkert.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Faste instruktioner skriver du selv. Hukommelsen bygger ChatGPT op, mens I taler sammen. Den noterer det, den tror er nyttigt næste gang: hvad du arbejder med, hvad du foretrækker, hvad I sidst nåede til.

  Det er praktisk, og det kan gå galt. Nævner du én gang, at du hjælper en kollega i salg, kan ChatGPT tro, at du selv arbejder i salg.

  Du kan gøre tre ting:

  - **Se, hvad den husker.** Under Indstillinger → Personalisering → Hukommelse er der en oversigt. Læs den igennem en gang imellem.
  - **Se, hvornår den bruger det.** Bygger et svar på noget, den husker, står det under svaret. Så kan du se, hvor en mærkelig antagelse kom fra.
  - **Ret eller slet.** Find oplysningen i oversigten, og ret eller slet den. Det er sikrere end at håbe, at den glemmer det af sig selv.

  Vil du have et svar, der ikke er farvet af det, den husker, så brug en midlertidig chat. Den bruger ikke hukommelsen og lægger ikke noget til. Det lærte du i lektionen "Hold dine data ude af træningen".

  Hukommelsen gælder din konto. Sidder du på arbejdskontoen, kan en administrator have slået den fra.

  TJEK: om man også kan rette en oplysning ved at skrive det direkte i samtalen.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): ChatGPT tror, at du arbejder med noget andet end {rolle}, og svarene passer dårligere og dårligere. Hvilken af de tre løsninger er bedst, og hvorfor? Skriv også én ting, du selv vil tjekke i din hukommelsesoversigt.
- Opgave, egen opgave (fallback): ChatGPT har fået en forkert opfattelse af, hvad du arbejder med, og svarene passer dårligere og dårligere. Hvilken af de tre løsninger er bedst, og hvorfor? Skriv også én ting, du selv vil tjekke i din hukommelsesoversigt.
- Opgave, eksempel-case (Bølgegrøn Kaffe): ChatGPT tror, at Kim arbejder i salg, fordi Kim engang hjalp en sælger med et tilbud. Nu ligner svarene om Bølgegrøn Kaffe salgsmails. Hvilken af de tre løsninger er bedst, og hvorfor?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.):
  - A. Skriv i hver ny samtale: "Husk, at jeg ikke arbejder i salg."
  - B. Åbn hukommelsesoversigten, find oplysningen om salg, ret den, og stil spørgsmålet igen.
  - C. Slet hele hukommelsen, og start forfra.
- Kriterier:
  1. id: valg | beskrivelse: Vælger en mulighed og siger tydeligt hvilken.
  2. id: begrundelse | beskrivelse: Begrunder valget med, at fejlen bliver rettet, hvor den står, og at resten af hukommelsen bliver bevaret.
  3. id: eget_tjek | beskrivelse: Nævner én konkret ting, brugeren vil tjekke i sin egen oversigt. (Gælder kun varianten med egen opgave.)
- Hint 1: Hvilken af de tre løser problemet én gang for alle?
- Hint 2: Én lapper på det hver gang. Én smider det hele væk, også det nyttige. Den sidste retter kun fejlen.
- Hint 3 (eksempel på god løsning): "B, fordi fejlen bliver rettet dér, hvor den står, og jeg beholder resten af det, den har lært. Jeg vil selv tjekke, om den stadig tror, jeg arbejder på mit gamle projekt."
- Facit (kun lette typer): B. A virker kun i den ene samtale og skal gentages. C fjerner også det, der er rigtigt og nyttigt.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "C, så er man sikker."

## Miwas afrunding
Nu er det dig, der bestemmer, hvad den husker. Til sidst på niveauet samler du alt om én opgave ét sted.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hele hukommelsessystemet er nyt og ændrer sig: oversigtens navn og placering, hvordan kilder vises under svaret, og hvad gratisudgaven har.
- Kilde til fakta: OpenAIs hjælpecenter og udgivelsesnoter om hukommelse, tjekket 20.–26. november 2026. De gamle lektioner 10.1 og 10.3 er ikke skrevet.

---

# Lektion 4.3: Saml arbejdet i et projekt

- id: chatgpt-4-3
- Modul: 4 · Hukommelse og projekter
- Niveau: 3
- Læringsmål (én sætning): Brugeren kan sætte et projekt op med egne instruktioner og filer til en tilbagevendende opgave og afprøve, om det svarer rigtigt uden forklaring.
- Rytme: standard
- Plankrav hos OpenAI: Gratis (TJEK: grænser for filer og projekter på gratisudgaven)
- Status hos OpenAI: Aktuel. Filområdet hedder Bibliotek på gratis, Go og Plus og Space på Pro, Business og Enterprise (fra 29. september 2026). Tjekket 20.–26. november 2026.
- Anslået tid: 10 min.
- Opdateret: 5. december 2026

## Miwas indledning
- Med kontekst: Nogle opgaver kommer igen uge efter uge, {fornavn}, og hver gang skal ChatGPT have de samme filer og den samme forklaring. Det er dét, et projekt er til.
- Fallback: Nogle opgaver kommer igen uge efter uge, og hver gang skal ChatGPT have de samme filer og den samme forklaring. Det er dét, et projekt er til.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Et projekt er en mappe til én opgave eller ét emne. Tre ting gælder kun inde i projektet:

  - **Egne instruktioner.** De gælder sammen med dine faste instruktioner. Skriv det, der er særligt for opgaven: "Vi svarer altid inden for 24 timer og tilbyder aldrig rabat uden godkendelse."
  - **Egne filer.** Læg kontrakten og jeres retningslinjer ind én gang, så kan alle samtaler i projektet bruge dem.
  - **Egne samtaler.** Alt om opgaven ligger samlet, og ChatGPT kan bygge videre på det, I tidligere har talt om i projektet.

  Lav et projekt, når to af de tre ting passer på opgaven:

  - Den kommer igen.
  - Den bruger de samme filer.
  - Den kræver en bestemt tone eller bestemte regler.

  En enkelt mail kræver ikke et projekt. En kunde, du skriver med hver uge, gør.

  Prøv projektet af, som du prøvede dine faste instruktioner af: Start en ny samtale i projektet, og stil et spørgsmål uden at forklare noget. Svarer den i den rigtige tone og med viden fra filerne, virker det.

  Læg kun filer ind, du må dele på den konto, du bruger. Et kundeprojekt hører hjemme på arbejdskontoen.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Vælg en opgave inden for {opgave_1}, som kommer igen. Beskriv projektet her i chatten: navn, instruktioner og hvilke filer der skal ligge i det. Stil så et spørgsmål, som om du sad inde i projektet, og ret instruktionerne, hvis svaret ikke passer. Skriv ikke navne eller fortrolige tal.
- Opgave, egen opgave (fallback): Vælg en opgave fra dit arbejde, som kommer igen. Beskriv projektet her i chatten: navn, instruktioner og hvilke filer der skal ligge i det. Stil så et spørgsmål, som om du sad inde i projektet, og ret instruktionerne, hvis svaret ikke passer. Skriv ikke navne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Byg projektet "Bølgegrøn Kaffe" for Kim: skriv instruktionerne, og vælg, hvilke af Nordlys' filer der skal med. Stil så et nyt spørgsmål om kunden uden at forklare sagen, og ret instruktionerne, hvis tonen ikke passer.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): De faste Nordlys-filer: klagemail, kontrakt, leveringsdata og referat. TJEK: om øvemiljøet kan oprette et projekt med egne instruktioner og filer. Kan det ikke det, beskriver brugeren projektet i chatten som i opgaveteksten.
- Kriterier:
  1. id: instruktioner | beskrivelse: Skriver instruktioner, der er særlige for opgaven, fx tone, regler eller fast format.
  2. id: materiale | beskrivelse: Angiver, hvilke filer eller hvilket materiale der hører til projektet.
  3. id: afproevet | beskrivelse: Stiller et nyt spørgsmål uden at gentage baggrunden og vurderer, om svaret passer.
  4. id: brugbart | beskrivelse: Svaret på testspørgsmålet kan bruges uden større omskrivning, eventuelt efter én rettelse af instruktionerne.
- Hint 1: Hvad forklarer du ChatGPT hver eneste gang, du sidder med den her opgave? Det er projektets instruktioner.
- Hint 2: Skriv, hvad projektet er til, hvilke regler og hvilken tone der gælder, og hvilke filer det skal have. Test med et kort spørgsmål.
- Hint 3 (eksempel på god løsning): "Projekt: Klager fra faste kunder. Instruktioner: Svar altid høfligt og konkret. Start med at beklage, forklar kort, hvad der skete, og slut med, hvad vi gør nu. Lov aldrig kompensation, før jeg har godkendt det. Højst 150 ord. Filer: kontrakten, vores retningslinjer for klager og oversigten over leveringer." Derefter: "Kunden spørger, hvornår de hører fra os igen. Skriv et svar." Derefter: "Svaret lovede en dato. Jeg tilføjer: Lov aldrig en dato, jeg ikke selv har nævnt."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Lav et projekt om klager." Ingen instruktioner, ingen test.

## Miwas afrunding
Din faste opgave har fået sit eget sted. I næste modul får ChatGPT adgang til din mail, din kalender og dine filer.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnet på filområdet (Bibliotek eller Space), grænser for filer pr. projekt, og hvordan projektets hukommelse spiller sammen med den almindelige. Teksten nævner med vilje hverken Bibliotek eller Space.
- Kilde til fakta: OpenAIs udgivelsesnoter om Space (29. september 2026) og hjælpecenter om projekter, tjekket 20.–26. november 2026. De gamle lektioner 11.1 og 11.2 er ikke skrevet.
