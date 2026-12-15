# Claude · Modul 1: Kom godt i gang

*Find rundt, vælg den rigtige konto, og beskyt dine data.*

Skrevet efter `lektionsskabelon.md`, version 1, og efter `claude-forloeb/struktur.md` (godkendt af Nicholas 8. december 2026). Formen følger ChatGPT-forløbets modul 1. Indholdet er Claudes eget. Modul 2–8 skrives først, når dette er godkendt.

Udkast skrevet af Claude 9. december 2026 efter strukturen. Ikke læst af Nicholas endnu.

## Overblik

| Lektion | Rytme | Øvelsestype | Tid |
| --- | --- | --- | --- |
| 1.1 Find rundt i Claude | standard | fri opgave | 10 min. |
| 1.2 Vælg den rigtige konto | kort | vælg den bedste | 7 min. |
| 1.3 Vælg model og grundighed | dobbelt øvelse | vælg den bedste + fri opgave | 10 min. |
| 1.4 Hold dine data ude af træningen | standard | ret prompten | 9 min. |
| 1.5 Beskyt din konto | kort | hvad mangler? | 6 min. |

Regel 5 og 6 er overholdt: ingen rytme står tre gange i træk, og fire af fem lektioner har en let øvelsestype.

## Afvigelser og spørgsmål

1. **Kontekstindsamlingen i 1.1 står i et ekstra afsnit**, ligesom i ChatGPT-forløbet. Miwa stiller kun spørgsmålene, hvis brugeren ikke har svaret i et andet forløb.
2. **Abonnementerne følger strukturen:** Free, Pro, Max og Ultra som private konti, Team og Enterprise som arbejdskonti. Hvad Ultra giver ud over Max, er ikke beskrevet i strukturen og står som TJEK.
3. **Modelnavnene står kun som familier** (den hurtige, den mellemste og den store). Versionsnumre er udeladt med vilje, fordi de skifter ofte.
4. **To øvelser afhænger af, hvad øvemiljøet kan.** PRØV 2 i 1.3 kræver valg af model eller grundighed i chatten. 1.1 nævner artifacts. Begge er markeret TJEK.
5. **1.5 er tynd og næsten kun TJEK.** Den kan lægges ind i 1.4, som strukturen også foreslår.

---

# Lektion 1.1: Find rundt i Claude

- id: claude-1-1
- Modul: 1 · Kom godt i gang
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan starte en samtale i Claude, arbejde videre i den samme samtale og ved, hvor projekter, artifacts og Plugins-siden ligger.
- Rytme: standard
- Plankrav hos Anthropic: Free
- Status hos Anthropic: Ny startside i november 2026. Knappernes placering er ikke tjekket i produktet: TJEK.
- Anslået tid: 10 min. (heraf ca. 2 min. til de tre spørgsmål)
- Opdateret: 9. december 2026

## Miwas indledning
- Med kontekst: Hej {fornavn}. Jeg hedder Miwa, og jeg er med hele vejen. Først tre korte spørgsmål, så øvelserne kommer til at handle om dit arbejde som {rolle}. Bagefter viser jeg dig rundt i Claude.
- Fallback: Hej. Jeg hedder Miwa, og jeg er med hele vejen. Først tre korte spørgsmål, så øvelserne kommer til at handle om dit eget arbejde. Bagefter viser jeg dig rundt i Claude.

## Kontekstindsamling (kun denne lektion)
Miwa stiller spørgsmålene ét ad gangen i chatten, og kun hvis brugeren ikke allerede har svaret i et andet forløb. Rolle, niveau, mål og tid kommer fra onboardingen og spørges ikke igen.

1. "Hvilke tre opgaver bruger du mest tid på i dit arbejde?" → `{opgave_1}`, `{opgave_2}`, `{opgave_3}`
2. "Hvem skriver du typisk til? Det kan være kunder, kolleger, leverandører eller andre." → `{modtagere}`
3. "Har du et eksempel på noget, du har skrevet for nylig? Fjern navne og tal først. Du kan også springe over." → gemmes som skriveeksempel

- Miwas kvittering, med kontekst: Tak. Så tager vi udgangspunkt i {opgave_1}, når du skal øve.
- Miwas kvittering, fallback: Tak. Du kan altid fortælle mig mere senere.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Claude har fem steder, du skal kende.

  - **Skrivefeltet.** Her skriver du. Med plusknappen lægger du filer og billeder ved. Du kan også tale i stedet for at skrive. TJEK: hvor mikrofonen sidder på web, computer og telefon.
  - **Samtalen.** Claude kan se alt, hvad I har skrevet i den samme samtale. Skal svaret justeres, skriver du videre. Skifter du emne, starter du en ny.
  - **Sidemenuen.** Her starter du en ny samtale og finder dine gamle samtaler og dine projekter. Et projekt samler samtaler og filer om det samme emne. Det kommer vi til i modul 4.
  - **Artifacts.** Når Claude laver noget, du skal bruge bagefter, åbner det ofte ved siden af samtalen. Det kan fx være et dokument, en tabel eller en lille side. Så kan du rette i det uden at lede i chatten. TJEK: om artifacts har deres eget punkt i sidemenuen.
  - **Plugins-siden.** Her finder du skills og forbindelser til fx mail og kalender. Den vender vi tilbage til i modul 5.

  Claude findes i browseren på claude.ai, som app til computeren og som app til telefonen. Logger du ind med den samme konto, følger samtalerne med.

  Fra det samme skrivefelt kan du også give Claude en større opgave i flere trin. Det lærer du på niveau 4.

  Knapperne flytter sig, når Anthropic opdaterer appen. Navnene skifter sjældnere, så led efter navnet.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Du nævnte {opgave_1}. Bed Claude om tre forslag til, hvordan den kan hjælpe dig med den. Vælg det forslag, der lyder bedst, og bed Claude uddybe det i samme samtale. Fjern navne og tal, før du skriver.
- Opgave, egen opgave (fallback): Tænk på en opgave, du bruger meget tid på. Bed Claude om tre forslag til, hvordan den kan hjælpe dig med den. Vælg det forslag, der lyder bedst, og bed Claude uddybe det i samme samtale. Fjern navne og tal, før du skriver.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Du er Kim Lund hos Nordlys Logistik, og kunden Bølgegrøn Kaffe har klaget over en forsinket levering. Bed Claude om tre forslag til, hvordan den kan hjælpe dig med klagen. Vælg ét, og bed Claude uddybe det i samme samtale.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): intet. TJEK: Viser øvemiljøet artifacts? Hvis ja, kan opgaven slutte med "bed Claude lave forslaget som et dokument".
- Kriterier:
  1. id: konkret_opgave | beskrivelse: Beskriver en konkret arbejdsopgave og ikke kun et emne.
  2. id: samme_samtale | beskrivelse: Følger op mindst én gang i samme samtale i stedet for at stille et nyt, løsrevet spørgsmål.
  3. id: brugbart | beskrivelse: Samtalen ender med mindst ét forslag, brugeren kan prøve af uden større omskrivning.
- Hint 1: Hvad laver du helt konkret, når du sidder med opgaven? Skriv det, som du ville forklare det til en ny kollega.
- Hint 2: Start ikke en ny samtale, når du har fået de tre forslag. Skriv bare "Uddyb nummer to".
- Hint 3 (eksempel på god løsning): Første besked: "Jeg arbejder med kundeservice i et logistikfirma og bruger meget tid på at svare på klager over forsinkede leveringer. Giv mig tre konkrete forslag til, hvordan du kan hjælpe mig med det." Anden besked i samme samtale: "Uddyb nummer to, og vis et eksempel."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: Én besked: "Hvad kan du?" Ingen opfølgning.

## Miwas afrunding
Nu ved du, hvor tingene ligger, og at du kan blive i samme samtale. Næste skridt er at vælge den rigtige konto.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Startsiden (ny i november 2026), plusknappens indhold, hvor artifacts og projekter ligger i sidemenuen, Plugins-sidens navn, og hvor mikrofonen sidder. Cowork er ikke nævnt ved navn her; strukturen nævner navnet én gang i forløbet.
- Kilde til fakta: `claude-forloeb/struktur.md` (Anthropics hjælpecenter og udgivelsesnoter, tjekket 6.–8. december 2026). Ikke prøvet i produktet.

---

# Lektion 1.2: Vælg den rigtige konto

- id: claude-1-2
- Modul: 1 · Kom godt i gang
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan vælge mellem privat konto og arbejdskonto ud fra, hvad opgaven indeholder.
- Rytme: kort
- Plankrav hos Anthropic: Free
- Status hos Anthropic: Abonnementerne er tjekket mod prissiden 6. december 2026. Priser og grænser skifter: TJEK før udgivelse.
- Anslået tid: 7 min.
- Opdateret: 9. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, før du bruger Claude til arbejde, skal du vide, hvilken konto du sidder på. Det er det vigtigste valg i hele forløbet.
- Fallback: Før du bruger Claude til arbejde, skal du vide, hvilken konto du sidder på. Det er det vigtigste valg i hele forløbet.

## SE
- Type: video + opsummering
- Tekst eller opsummering (maks. 300 ord): Claude findes som privat konto og som arbejdskonto. De ser næsten ens ud, men aftalen bagved er forskellig.

  - **Privat konto.** Abonnementerne hedder Free, Pro, Max og Ultra. Du bestemmer selv, om dine samtaler må bruges til at forbedre Claude. Det lærer du at styre i lektionen "Hold dine data ude af træningen".
  - **Arbejdskonto.** Abonnementerne hedder Team og Enterprise. Her bruger Anthropic som standard ikke jeres samtaler til træning, og en administrator hos jer bestemmer, hvad der er slået til.

  Free er nok til at komme i gang. Pro giver dig mere brug, flere modeller og flere funktioner, fx Research og Claude i Word og Excel. Max og Ultra er til dem, der bruger Claude rigtig meget. TJEK: hvad Ultra giver ud over Max.

  Sådan vælger du:

  - **Har I en fælles løsning?** Så brug den til alt arbejde, og log ind med din arbejdsmail. Dokumenter, kundedata og interne tal hører kun hjemme dér, og kun hvis jeres egne regler tillader det.
  - **Har I ingen?** Så kan du bruge en privat konto til arbejdsopgaver uden noget fortroligt i. Hvad der er fortroligt, lærer du i Forstå AI.
  - **Er du i tvivl?** Spørg din leder eller IT.

  Priser og indhold skifter ofte, så tjek Anthropics prisside, før du vælger.
- Video, titel: Privat konto eller arbejdskonto
- Video, længde: 1:30
- Video, manuskript: Tænk på din private mail og din arbejdsmail. Du kan skrive det samme i dem begge. Alligevel ville du ikke sende en kundes kontrakt fra din private mail.

  Sådan er det også med Claude. Der findes private konti og arbejdskonti. De ser næsten ens ud, men aftalen bagved er forskellig.

  På en privat konto bestemmer du selv. Du vælger, om det, du skriver, må bruges til at gøre Claude bedre.

  På en arbejdskonto har virksomheden lavet aftalen. Samtalerne bliver som udgangspunkt ikke brugt til træning, og nogen hos jer holder øje med, hvad der er slået til.

  Derfor er reglen kort. Har din arbejdsplads en fælles løsning, så brug den til alt, der har med arbejdet at gøre.

  Har I ingen fælles løsning, kan du stadig bruge din egen konto til opgaver, hvor der ikke står noget fortroligt.

  Er du i tvivl om, hvad I har, så spørg din leder eller IT. Det spørgsmål får de gerne.

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Her er tre måder at få opsummeret et internt notat på. Hvilken ville du vælge, og hvorfor? Skriv bagefter, hvilken konto du selv vil bruge til {opgave_1}. Du skal ikke skrive navne eller noget fortroligt.
- Opgave, egen opgave (fallback): Her er tre måder at få opsummeret et internt notat på. Hvilken ville du vælge, og hvorfor? Skriv bagefter, hvilken konto du selv vil bruge til din næste arbejdsopgave. Du skal ikke skrive navne eller noget fortroligt.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Nordlys Logistik har Claude Team. Kim skal have opsummeret et internt notat om klagen fra Bølgegrøn Kaffe. Hvilken af de tre måder er bedst, og hvorfor?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Situationen: Din arbejdsplads har en fælles Claude-løsning. Du skal have opsummeret et internt notat.
  - A. Sendt fra din private Pro-konto: "Opsummér dette interne notat i fem punkter: [hele notatet sat ind]"
  - B. Sendt fra din private Free-konto: "Opsummér dette notat i fem punkter: [notatet sat ind, navne slettet, tal bevaret]"
  - C. Sendt fra arbejdskontoen: "Opsummér dette interne notat i fem punkter: [hele notatet sat ind]"
- Kriterier:
  1. id: valg | beskrivelse: Vælger en mulighed og siger tydeligt hvilken.
  2. id: begrundelse | beskrivelse: Begrunder valget med, hvor internt materiale hører hjemme, eller hvordan data behandles på de to slags konti.
  3. id: egen_konto | beskrivelse: Angiver, hvilken konto de selv vil bruge til en arbejdsopgave. (Gælder kun varianten med egen opgave.)
- Hint 1: Teksten er næsten ens i alle tre. Se på, hvor de er sendt fra.
- Hint 2: At kontoen er betalt, ændrer ikke, at den er privat. Hvor hører internt materiale hjemme, når I har en fælles løsning?
- Hint 3 (eksempel på god løsning): "C. Notatet er internt, og vi har en fælles løsning, så det hører hjemme på arbejdskontoen. Mine tilbudsmails skriver jeg også dér."
- Facit (kun lette typer): C. A er en privat konto, selv om den er betalt. B er bedre end A, fordi navnene er væk, men de interne tal står der stadig, og arbejdspladsen har en løsning, der er lavet til det.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "A, fordi Pro er bedre end Free."

## Miwas afrunding
Arbejdskontoen til arbejdet, så enkelt er det. Nu skal du se, hvilken model og hvor meget grundighed en opgave skal have.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Abonnementernes navne, hvad Pro giver (Research, Claude i Word og Excel), hvad Ultra er, og standarden for træning på Team og Enterprise. Videoen nævner ingen abonnementer eller knapper og bør holde.
- Kilde til fakta: `claude-forloeb/struktur.md`, tabellen for modul 1, 2 og 5 (Anthropics prisside og hjælpecenter, tjekket 6.–8. december 2026).

---

# Lektion 1.3: Vælg model og grundighed

- id: claude-1-3
- Modul: 1 · Kom godt i gang
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan afgøre, om en opgave skal have den hurtige model eller en større model med mere grundighed, og ved, hvad man gør, når grænsen er nået.
- Rytme: dobbelt øvelse
- Plankrav hos Anthropic: Free (flere modeller fra Pro)
- Status hos Anthropic: Modelnavne skifter ofte; lær princippet. Hvad grundighed hedder i appen, og hvad der sker ved grænsen: TJEK.
- Anslået tid: 10 min.
- Opdateret: 9. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, du kan vælge, hvor meget Claude skal tænke, før den svarer. Vælger du forkert, venter du enten for længe eller får et tyndt svar.
- Fallback: Du kan vælge, hvor meget Claude skal tænke, før den svarer. Vælger du forkert, venter du enten for længe eller får et tyndt svar.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): To valg bestemmer, hvor gennemarbejdet svaret bliver.

  - **Modellen.** Claude findes i en hurtig udgave, en mellemste og en stor. Den hurtige er nok til det enkle: omskriv en sætning, ret en stavefejl, giv mig tre idéer. Den store betaler sig, når opgaven er svær: sammenlign flere muligheder, find fejl i en plan, læs et langt dokument. Du vælger model ved skrivefeltet. TJEK: hvor modelvælgeren sidder, og hvilke modeller Free har adgang til.
  - **Grundigheden.** Du kan også bede Claude tænke længere, før den svarer. Så venter du mere, og svaret bliver mere gennemarbejdet. TJEK: hvad valget hedder på dansk i appen, og hvor det sidder.

  En tommelfingerregel: Kunne en dygtig kollega svare med det samme? Brug den hurtige. Ville kollegaen bede om ti minutter? Brug en større model, og lad den tænke længere.

  Tre ting, der er gode at vide:

  - **Du har en grænse.** Hvert abonnement har et loft over, hvor meget du kan bruge inden for fem timer, og et loft pr. uge. Når du rammer det, må du vente, til grænsen nulstilles. TJEK: hvad Claude viser, når grænsen er nået.
  - **Den store model bruger mere af grænsen.** Brug den, hvor den gør en forskel, og ikke til alt.
  - **Modelnavnene skifter.** Nye versioner kommer flere gange om året. Princippet bliver det samme: hurtig til det enkle, stor og grundig til det svære.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV 1
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Her er tre prompts. Én af dem bør have en stor model og ekstra grundighed. Hvilken, og hvorfor? Skriv også, om {opgave_1} oftest kræver hurtige eller grundige svar.
- Opgave, egen opgave (fallback): Her er tre prompts. Én af dem bør have en stor model og ekstra grundighed. Hvilken, og hvorfor? Skriv også, om dine egne opgaver oftest kræver hurtige eller grundige svar.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim har tre ting, der skal klares i sagen om Bølgegrøn Kaffe. Én af dem bør have en stor model og ekstra grundighed. Hvilken, og hvorfor?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.):
  - A. "Giv mig fem forslag til en emnelinje til en mail om en forsinket levering."
  - B. "Her er vores aftale med kunden og hendes klage. Gennemgå, om vi har brudt aftalen, peg på de punkter, hvor vi står svagt, og foreslå, hvad vi bør tilbyde."
  - C. "Gør denne sætning mere venlig: Vi kan ikke gøre mere ved sagen."
- Kriterier:
  1. id: valg | beskrivelse: Vælger en prompt og siger tydeligt hvilken.
  2. id: begrundelse | beskrivelse: Begrunder valget med, hvad opgaven kræver, fx at læse et langt dokument, veje flere ting op mod hinanden eller tage flere trin.
- Hint 1: Hvilken af de tre ville du selv bruge længst tid på?
- Hint 2: To af dem kan en kollega svare på med det samme. Den tredje kræver, at man læser noget langt og vejer flere ting op mod hinanden.
- Hint 3 (eksempel på god løsning): "B, fordi den skal læse en aftale og en klage og vurdere, hvor vi står svagt. Mine månedsrapporter kræver også et grundigt svar."
- Facit (kun lette typer): B. A og C er enkle idéer og omskrivninger, som den hurtige model klarer fint.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "C, fordi tonen over for kunden er vigtig."

## PRØV 2
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Prøv det selv. Find en opgave fra {opgave_2}, som kræver lidt omtanke. Stil det samme spørgsmål to gange, først med den hurtige model og så med en større model og mere grundighed. Skriv, hvad forskellen var, og hvilket svar du ville bruge. Fjern navne og tal, før du skriver.
- Opgave, egen opgave (fallback): Prøv det selv. Find en opgave fra dit arbejde, som kræver lidt omtanke. Stil det samme spørgsmål to gange, først med den hurtige model og så med en større model og mere grundighed. Skriv, hvad forskellen var, og hvilket svar du ville bruge. Fjern navne og tal, før du skriver.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Bølgegrøn Kaffe overvejer at skifte leverandør. Spørg Claude, hvad Nordlys Logistik bør tilbyde for at beholde kunden. Stil spørgsmålet to gange, først med den hurtige model og så med en større model og mere grundighed. Skriv, hvad forskellen var, og hvilket svar du ville bruge.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): TJEK: Øvelsen kræver, at øvemiljøet kan skifte model eller grundighed, og at de to svar er tydeligt forskellige. Kan det ikke det, skal øvelsen laves i brugerens egen Claude eller skiftes ud.
- Kriterier:
  1. id: begge_niveauer | beskrivelse: Stiller det samme spørgsmål både hurtigt og med en større model eller mere grundighed.
  2. id: forskel | beskrivelse: Beskriver mindst én konkret forskel på de to svar.
  3. id: beslutning | beskrivelse: Siger, hvilket af de to svar der kan bruges uden større omskrivning, og hvad de derfor vil vælge til den slags opgaver.
- Hint 1: Vælg et spørgsmål, hvor der er flere ting at veje, og hvor der ikke findes ét rigtigt svar.
- Hint 2: Brug præcis den samme prompt begge gange. Ellers ved du ikke, om forskellen kommer fra dig eller fra modellen.
- Hint 3 (eksempel på god løsning): Samme prompt sendt to gange: "En fast kunde har klaget over to forsinkede leveringer på en måned og overvejer at skifte. Hvad bør vi tilbyde, og hvad bør vi lade være med?" Bagefter: "Det hurtige svar gav fem generelle råd. Det grundige delte det op efter, hvad det koster os, og advarede mod at give rabat uden at løse årsagen. Det grundige kan jeg bruge direkte, så det vælger jeg til den slags."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: Ét spørgsmål sendt én gang, efterfulgt af: "Den store er nok bedst."

## Miwas afrunding
Hurtig til det enkle, stor og grundig til det svære. Nu sørger vi for, at det, du skriver, ikke bliver brugt til at træne Claude.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Modellerne og deres navne (ved skrivning familierne Haiku, Sonnet og Opus, holdt ude af teksten med vilje), hvilke modeller Free har, valget af grundighed (effort eller udvidet tænkning), hvor modelvælgeren sidder, og grænserne pr. fem timer og pr. uge.
- Kilde til fakta: `claude-forloeb/struktur.md`, lektion 1.3 (tjekket 6.–8. december 2026). Ikke prøvet i produktet.

---

# Lektion 1.4: Hold dine data ude af træningen

- id: claude-1-4
- Modul: 1 · Kom godt i gang
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan slå træning fra på en privat konto, vælge en inkognito-chat, når en samtale ikke skal gemmes, og gøre en prompt klar, før den bliver sendt.
- Rytme: standard
- Plankrav hos Anthropic: Free
- Status hos Anthropic: TJEK: hvad indstillingen hedder på dansk. Hvor længe en inkognito-chat opbevares: TJEK.
- Anslået tid: 9 min.
- Opdateret: 9. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, noget af det, du skriver til {modtagere}, skal ikke ende som træningsmateriale. To ting styrer det.
- Fallback: Noget af det, du skriver i dit arbejde, skal ikke ende som træningsmateriale. To ting styrer det.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): To ting bestemmer, hvad der sker med det, du skriver.

  - **Træning.** På en privat konto vælger du selv, om dine samtaler må bruges til at forbedre Claude. Indstillingen ligger under Indstillinger → Privatliv. TJEK: hvad kontakten hedder på dansk (på engelsk "Help improve Claude"). På Team og Enterprise bliver samtalerne som standard ikke brugt til træning.
  - **Inkognito-chat.** En inkognito-chat bliver ikke gemt i din liste over samtaler, bliver ikke brugt til træning og kommer ikke med i Claudes hukommelse. TJEK: hvor knappen sidder, og hvor længe Anthropic opbevarer chatten, før den slettes.

  Sådan vælger du:

  - **Arbejde, du vil kunne finde igen:** almindelig chat med træning slået fra, eller arbejdskontoen.
  - **Noget, der ikke skal ligge i din historik:** inkognito-chat.
  - **Fortroligt materiale:** kun på arbejdskontoen, og kun hvis jeres regler tillader det.

  Ingen af de to giver dig lov til at dele noget, du ikke må dele. De styrer, hvad Anthropic gør med teksten. Hvad du må sende, bestemmer jeres regler. Fjern derfor navne og tal, når opgaven kan løses uden dem. Hvad du må dele, lærer du i Forstå AI.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: ret prompten
- Opgave, egen opgave (med pladsholdere): Find en tekst, du har skrevet til {modtagere}, og som du gerne ville have hjælp til. Gør den klar til Claude: fjern navne og tal, og skriv, hvilken konto og hvilken slags chat du vil sende den fra.
- Opgave, egen opgave (fallback): Find en tekst fra dit arbejde, som du gerne ville have hjælp til. Gør den klar til Claude: fjern navne og tal, og skriv, hvilken konto og hvilken slags chat du vil sende den fra.
- Opgave, eksempel-case (Bølgegrøn Kaffe): En kollega hos Nordlys Logistik er ved at sende prompten herunder fra sin private Free-konto i en almindelig chat. Ret den, så den kan sendes, og skriv, hvor den skal sendes fra.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Svag prompt (opdigtede oplysninger): "Skriv et svar til Mette Krogh fra Bølgegrøn Kaffe, mette.krogh@boelgegroen.example, tlf. 20 00 00 00. Hun klager over leveringen 12. november og truer med at opsige aftalen, som er på 480.000 kr. om året. Vi vil gerne tilbyde 15 % rabat i tre måneder."
- Kriterier:
  1. id: fjernet | beskrivelse: Har fjernet eller erstattet navne, kontaktoplysninger og fortrolige tal. | skal: ja
  2. id: sted | beskrivelse: Angiver, hvilken konto eller hvilken slags chat prompten skal sendes fra.
  3. id: brugbart | beskrivelse: Prompten indeholder stadig nok til, at svaret kan bruges uden større omskrivning.
- Hint 1: Hvad i teksten peger på en bestemt person eller afslører noget, en konkurrent ikke skal vide?
- Hint 2: Du behøver ikke slette det hele. Skriv "kunden" i stedet for navnet og "en større aftale" i stedet for beløbet. Og husk, hvor den skal sendes fra.
- Hint 3 (eksempel på god løsning): "Skriv et svar til en fast kunde, der klager over en forsinket levering og overvejer at opsige en større årsaftale. Vi vil gerne tilbyde en tidsbegrænset rabat. Høflig og konkret tone, højst 150 ord. Jeg sender den fra arbejdskontoen. Havde vi ikke sådan en, ville jeg slå træning fra eller bruge en inkognito-chat."
- Facit (kun lette typer): Navn, mail, telefonnummer, aftalens beløb og rabatsatsen skal ud eller erstattes med neutrale ord. Kundens firmanavn bør også ud. Prompten skal sendes fra arbejdskontoen, hvis der er en, og ellers fra en konto med træning slået fra eller en inkognito-chat. Situationen (klage, forsinket levering, ønske om at beholde kunden) skal blive stående.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Skriv et svar til Mette fra Bølgegrøn Kaffe, der klager. Vi tilbyder 15 % rabat." Intet om, hvor den sendes fra.

## Miwas afrunding
Det er den vigtigste vane i hele modulet. Til sidst skal selve kontoen beskyttes, så andre ikke kan komme ind.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navn og placering af indstillingen for træning, hvad en inkognito-chat gemmer og hvor længe, og standarden for træning på Team og Enterprise.
- Kilde til fakta: `claude-forloeb/struktur.md`, lektion 1.4 (tjekket 6.–8. december 2026). Det engelske navn "Help improve Claude" er ikke tjekket i produktet.

---

# Lektion 1.5: Beskyt din konto

- id: claude-1-5
- Modul: 1 · Kom godt i gang
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan pege på, hvad der mangler, for at en Claude-konto er sikret, og ved, hvad de selv skal gøre først.
- Rytme: kort
- Plankrav hos Anthropic: Free
- Status hos Anthropic: TJEK: næsten alt. Kan lægges ind i 1.4.
- Anslået tid: 6 min.
- Opdateret: 9. december 2026

## Miwas indledning
- Med kontekst: Sidste lektion i modulet, {fornavn}. Dine samtaler siger efterhånden en del om dit arbejde. Nu sørger vi for, at kun du kan læse dem.
- Fallback: Sidste lektion i modulet. Dine samtaler siger efterhånden en del om dit arbejde. Nu sørger vi for, at kun du kan læse dem.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Alt, hvad du har skrevet til Claude, ligger på din konto. Kommer en anden ind, kan de læse det hele. Tre ting lukker døren.

  - **Beskyt den mail, du logger ind med.** Du logger ind på Claude med din mail eller med en konto hos fx Google. Den, der kan komme ind i den mail, kan også komme ind i Claude. Brug en adgangskode, du ikke bruger andre steder, og slå totrinsbekræftelse til på mailen. TJEK: hvilke måder at logge ind på Claude tilbyder i dag.
  - **Log ud på computere, du deler med andre.** Har du brugt Claude på en fælles computer, så log ud bagefter. Har du glemt det, kan du logge ud af andre enheder fra indstillingerne. TJEK: om det findes, og hvor.
  - **Hold styr på dine delte links.** Deler du en samtale eller et artifact med et link, kan alle, der får linket, se det. Del kun det, der må ses, og fjern linket, når det ikke skal bruges mere. TJEK: hvor man ser og fjerner sine delte links.

  Sidder du på arbejdskontoen, kan noget af det være styret af jeres administrator, fx at I logger ind gennem virksomhedens eget login. Kan du ikke finde en indstilling, så spørg IT.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: hvad mangler
- Opgave, egen opgave (med pladsholdere): Læs, hvordan Kim har sat sin konto op, og skriv, hvad der mangler. Kig så på din egen konto, og skriv den ene ting, du vil gøre først. Skriv aldrig adgangskoder eller koder i chatten.
- Opgave, egen opgave (fallback): Læs, hvordan Kim har sat sin konto op, og skriv, hvad der mangler. Kig så på din egen konto, og skriv den ene ting, du vil gøre først. Skriv aldrig adgangskoder eller koder i chatten.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Læs, hvordan Kim har sat sin konto op, og skriv, hvad der mangler.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): "Kim logger ind på Claude med sin private mail. Adgangskoden til mailen er den samme som til Kims webshop-konti, og mailen har ikke totrinsbekræftelse. I går brugte Kim Claude på computeren i mødelokalet og lukkede bare browseren bagefter. For to uger siden delte Kim et link til samtalen om klagen fra Bølgegrøn Kaffe med en vikar. Linket virker stadig."

  Bemærk: Her vises en opsætning og ikke en prompt, fordi lektionen ikke handler om at prompte.
- Kriterier:
  1. id: login_mail | beskrivelse: Nævner, at mailen, der bruges til login, er dårligt beskyttet: genbrugt adgangskode eller manglende totrinsbekræftelse.
  2. id: flere_huller | beskrivelse: Nævner mindst ét hul mere: ikke logget ud på en fælles computer eller et delt link, der stadig virker.
  3. id: egen_handling | beskrivelse: Angiver én konkret ting, de vil gøre eller ændre på deres egen konto. (Gælder kun varianten med egen opgave.)
- Hint 1: Tag de tre ting fra teksten én ad gangen. Hvilke har Kim styr på?
- Hint 2: Se på, hvordan Kim logger ind, hvad der skete i mødelokalet, og hvem der stadig kan åbne samtalen om klagen.
- Hint 3 (eksempel på god løsning): "Kims login-mail har en genbrugt adgangskode og ingen totrinsbekræftelse. Kim loggede ikke ud på den fælles computer, og linket til samtalen om klagen virker stadig. Jeg vil selv slå totrinsbekræftelse til på den mail, jeg logger ind med."
- Facit (kun lette typer): Fire huller: genbrugt adgangskode på login-mailen, ingen totrinsbekræftelse på login-mailen, ikke logget ud på en fælles computer, delt link til en følsom samtale, der stadig virker.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Kim skal have en bedre adgangskode."

## Miwas afrunding
Så er grundlaget på plads: du kan finde rundt, du sidder på den rigtige konto, og dine data er beskyttet. I næste modul laver du dokumenter og research, du kan sende videre.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvordan man logger ind på Claude (mail, Google og andre), om man kan logge ud af andre enheder, og hvor delte links styres. Lektionen kan ikke udgives, før de tre TJEK er afklaret i produktet.
- Kilde til fakta: `claude-forloeb/struktur.md`, lektion 1.5 ("TJEK: næsten alt"). Intet i lektionen er tjekket hos Anthropic.
