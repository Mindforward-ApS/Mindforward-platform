# Copilot · Modul 3: Design

*Lav præsentationer og grafik, der ligner jer.*

Modulets job: Brugeren kan lave en præsentation og et billede, der følger virksomhedens CVI. CVI forklares første gang i Brug jeres CVI. Skrevet 15. december 2026 efter `specifikationer/copilot.md`, `pensumkort-data.json`, `formatregler.md` og lektionsskabelonen. Intet i modulet er prøvet i en rigtig Copilot-konto, og næsten alt om licens og funktionsnavne står som TJEK.

## Overblik

| Lektion | Måltype | Format | Hjælp | Licens | Tid |
| --- | --- | --- | --- | --- | --- |
| 3.1 Lav en præsentation i Copilot | Betjening + skrivning | Video → Klik selv → Tekstfelt → Quiz | Vist (kæde: Præsentation) | Ja (TJEK) | 10 min. |
| 3.2 Ret præsentationen i PowerPoint | Betjening | Tekst → Klik selv → Quiz | Støttet (kæde: Præsentation) | 2.000+ | 6 min. |
| 3.3 Brug jeres CVI | Betjening | Tekst → Klik selv → Quiz | Selv (kæde: Præsentation) | 2.000+ (TJEK) | 6 min. |
| 3.4 Lav billeder og grafik | Formulering | Tekst → Tekstfelt → Quiz | Vist | TJEK | 8 min. |

Quizzen til hver lektion ligger i `kilde-v2/quiz/copilot-modul-3.json`.

"2.000+" betyder: Ifølge avisartikler kræver Copilot i Word, Excel og PowerPoint kun licens i virksomheder med over 2.000 brugere. Det er ikke bekræftet af Microsoft (TJEK).

## Afvigelser og spørgsmål

1. **3.2 og 3.3 har ingen alternativ uden licens i specifikationen.** Reglen siger, at lektioner med licens skal have et. Jeg har foreslået ét: få indholdet i Copilot Chat, og byg selv i PowerPoint. Sig til, hvis der i stedet skal stå "intet alternativ".
2. **3.2 er tekst, ikke video.** Specifikationen siger video, men pensumkortet gør lektionen Støttet i kæden, og Støttet har ingen video.
3. **3.3 er Selv:** ingen hints og ingen markering i klik selv.
4. **Ny fil:** En PowerPoint-skabelon for Nordlys Logistik (3.3). Findes ikke i `content/sandbox-world/`.
5. **3.4 har et skal-kriterie om personer, logoer og navngivne kunstnere,** fordi specifikationen siger det. Det er ikke et sikkerhedskriterie om persondata, som bedømmelsesreglerne ellers kræver for skal.

---

# Lektion 3.1: Lav en præsentation i Copilot

- id: copilot-3-1
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): Du kan få et første udkast til en præsentation direkte i Copilot-appen.
- Rytme: dobbelt øvelse
- Måltype: Betjening + skrivning
- Hjælp: Vist
- Kæde: Præsentation
- Licens: Ja. TJEK
- Plankrav hos Microsoft: Kræver tilkøbslicens ifølge PDF'en, der siger, at PowerPoint-agenten kræver betalt licens (TJEK). Uden licens: se alternativet.
- Status hos Microsoft: Ikke prøvet i en konto. TJEK: hvad funktionen til præsentationer hedder i appen, og om den kræver licens.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, en præsentation til {modtagere} behøver ikke starte med en tom slide. Nu får du Copilot til at lave første udkast ud fra et dokument. Det tager cirka ti minutter.
- Fallback: En præsentation behøver ikke starte med en tom slide. Nu får du Copilot til at lave første udkast ud fra et dokument. Det tager cirka ti minutter.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Copilot kan lave et udkast til en præsentation direkte i Copilot-appen. Du behøver ikke åbne PowerPoint først.

  Det er til, når du skal fra et dokument eller en idé til slides. Copilot laver strukturen og første tekst, og du bruger din tid på at rette.

  **Giv Copilot et udgangspunkt**

  - **Et dokument,** fx en salgspræsentation, et notat eller et referat. Henvis til det med skråstreg, eller vedhæft det.
  - **Eller en beskrivelse** af, hvad præsentationen skal handle om.

  **Fortæl tre ting**

  - **Hvem der skal se den:** en ny kunde, ledelsen, kollegerne i drift.
  - **Hvor lang den må være:** fx fem slides.
  - **Hvad den skal ende med:** et møde, en beslutning, en underskrift.

  **Et eksempel**

  "Lav fem slides til en ny kunde, der overvejer at lægge sit lager hos os. Byg på /Salgspræsentation 2026. Fortæl om lageret, leveringstider og priser. Slut med et forslag til et besøg på lageret."

  **Udkastet er et udkast.** Tjek tal, navne og løfter mod dokumentet, før nogen ser det. Hvordan du tjekker et AI-svar, lærte du i Tjek arbejdet, før du sender.
- Video, titel: Fra dokument til præsentation
- Video, længde: 1:40
- Video, manuskript: Bygget af de samme skærme som klik selv-øvelsen.
  1. Skærm: Kim med Salgspræsentation 2026 og en tom slide. Speak: "Kim skal vise en ny kunde, hvad Nordlys kan. Materialet findes allerede i et dokument."
  2. Skærm: funktionen til præsentationer startes i Copilot-appen. Speak: "Kim starter præsentationen i Copilot. PowerPoint skal ikke åbnes først."
  3. Skærm: skråstreg og Salgspræsentation 2026 vælges. Speak: "Kim henviser til dokumentet, så Copilot bygger på det."
  4. Skærm: bestillingen bliver skrevet: ny kunde, fem slides, slut med et besøg. Speak: "Så fortæller Kim tre ting: hvem der skal se den, hvor lang den må være, og hvad den skal ende med."
  5. Skærm: slides bliver bygget én ad gangen. Speak: "Copilot bygger præsentationen slide for slide ud fra dokumentet."
  6. Skærm: et tal på slide 3 sammenlignes med dokumentet. Speak: "Udkastet er et udkast. Kim tjekker tallene mod dokumentet, før kunden ser det."
  7. Teaser (8 sek.). Skærm: præsentationen åben i PowerPoint. Speak: "Slide 4 har for meget tekst. Næste gang starter du her, i PowerPoint."

## KLIK SELV
- Skærme: Copilot-appen i øvelseskopien med funktionen til præsentationer, skrivefeltet med skråstreg-listen, et valg af modtager og længde, en præsentation, der bygges, og det færdige udkast.
- Miwas indledning: Nu laver du Kims præsentation til den nye kunde.
- Trin:
  1. instruktion: Start funktionen, der laver præsentationer. | mål: Funktionen til præsentationer (TJEK: navn og placering) | kvittering: Nu ved Copilot, at det skal ende som slides. | fejlklik: Notesbøger: Det er til at samle et projekt. Du skal lave en præsentation. | hint: Funktionen lyser op
  2. instruktion: Henvis til Nordlys' salgspræsentation, så Copilot bygger på den. | mål: / → Salgspræsentation 2026 | kvittering: Copilot bygger på salgspræsentationen. | fejlklik: Prisliste 2027 udkast: Det er et udkast til næste år. Kunden skal have det, der gælder nu. | hint: Salgspræsentation 2026 lyser op
  3. instruktion: Vælg, hvem der skal se den, og hvor lang den må være. | mål: "Ny kunde" og "5 slides" | kvittering: En ny kunde og fem slides. | fejlklik: "20 slides": Det er for langt til et første møde. | hint: "Ny kunde" og "5 slides" lyser op
  4. instruktion: Start udkastet. | mål: Start (TJEK: navnet) | kvittering: Copilot bygger slide for slide. | fejlklik: ingen | hint: Start lyser op
  5. instruktion: Åbn resultatet, så du kan tjekke det. | mål: Åbn præsentationen | kvittering: Her er udkastet. Tjek tallene mod salgspræsentationen. | fejlklik: Ny chat: Så forlader du udkastet. Åbn præsentationen. | hint: Åbn lyser op
- Miwas afrunding: Første udkast er klar. Nu skriver du selv bestillingen.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Tænk på en præsentation, du skal holde for {modtagere}. Skriv bestillingen til Copilot: emnet, hvem der skal se den, hvor mange slides, hvilket dokument den skal bygge på, og hvad den skal ende med. Skriv dokumentets navn, ikke kundenavne eller fortrolige tal.
- Opgave, egen opgave (fallback): Tænk på en præsentation, du skal holde snart. Skriv bestillingen til Copilot: emnet, hvem der skal se den, hvor mange slides, hvilket dokument den skal bygge på, og hvad den skal ende med. Skriv dokumentets navn, ikke kundenavne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim Lund skal vise en ny kunde, hvad Nordlys' lager kan. Skriv bestillingen på fem slides. Byg på Salgspræsentation 2026 og Lagerbelægning uge 40–52.
- Opgave, rollevariant salg: Skriv bestillingen på en præsentation til et første møde med en ny kunde: modtager, antal slides, kilde, og hvad mødet skal ende med. Ingen kundenavne.
- Opgave, rollevariant marketing: Skriv bestillingen på en præsentation af næste kvartals kampagne til ledelsen: modtager, antal slides, kilde, og hvilken beslutning du vil have. Ingen tal, der er fortrolige.
- Opgave, rollevariant økonomi: Skriv bestillingen på en præsentation af kvartalets tal til ledermødet: modtager, antal slides, kilde, og hvad du vil have besluttet. Skriv kildens navn, ikke tallene.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Salgspræsentation 2026 og Lagerbelægning uge 40–52 i `content/sandbox-world/files/` til casen.
- Kriterier:
  1. id: modtager | beskrivelse: Siger, hvem der skal se præsentationen.
  2. id: laengde | beskrivelse: Siger, hvor lang den må være, fx antal slides.
  3. id: kilde | beskrivelse: Siger, hvilket dokument eller hvilken kilde den skal bygge på.
  4. id: slut | beskrivelse: Siger, hvad præsentationen skal ende med, fx et møde eller en beslutning.
- Hint 1: Hvem sidder i lokalet, og hvad vil du have, at de gør bagefter?
- Hint 2: Skriv fire ting: modtageren, antal slides, dokumentet, Copilot skal bygge på, og hvad den sidste slide skal bede om.
- Hint 3 (eksempel på god løsning): "Lav fem slides til en ny kunde, der overvejer at lægge sit lager hos os. Byg på Salgspræsentation 2026 og Lagerbelægning uge 40–52. Fortæl om lageret, leveringstider og hvor meget plads vi har i julesæsonen. Slut med et forslag til et besøg på lageret."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Lav en præsentation om vores lager."

## Alternativ uden licens
- Øvelse: Bed Copilot Chat om en disposition slide for slide ud fra dokumentet: overskrift og tre punkter pr. slide. Byg selv præsentationen i PowerPoint ud fra dispositionen.
- Kriterier: de samme fire som i den frie opgave.
- Miwa siger: Uden licens laver Copilot ikke selve slides. Men den kan lave dispositionen, og så går det hurtigt at bygge resten selv.

## Miwas afrunding
Nu har du et første udkast uden at starte på en tom slide. Næste gang retter du det inde i PowerPoint.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnet på funktionen til præsentationer, om den kræver licens, og om den kan bygge på et dokument, du henviser til.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 3.1, og PDF'ens oplysning om PowerPoint-agenten. Ikke prøvet i en konto.

---

# Lektion 3.2: Ret præsentationen i PowerPoint

- id: copilot-3-2
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): Du kan rette en præsentation med Copilot inde i PowerPoint.
- Rytme: kort
- Måltype: Betjening
- Hjælp: Støttet
- Kæde: Præsentation
- Licens: 2.000+
- Plankrav hos Microsoft: Ifølge avisartikler kræver Copilot i PowerPoint kun licens i virksomheder med over 2.000 brugere (TJEK). Uden adgang: se alternativet.
- Status hos Microsoft: Ikke prøvet i en konto. TJEK: grænsen på 2.000 brugere, hvordan Copilot åbnes i PowerPoint efter det nye udseende, og om agent mode i PowerPoint er det samme som sidepanelet, og hvad det hedder på dansk.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Husker du Lav en præsentation i Copilot, {fornavn}? Dér fik du første udkast. Nu retter du det inde i PowerPoint, én slide ad gangen. Det tager cirka seks minutter.
- Fallback: Husker du Lav en præsentation i Copilot? Dér fik du første udkast. Nu retter du det inde i PowerPoint, én slide ad gangen. Det tager cirka seks minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Copilot findes også inde i PowerPoint. Her kan du bede den rette den præsentation, du har åben.

  Det er til, når udkastet er der, men ikke er færdigt. Du retter direkte i præsentationen og skal ikke kopiere frem og tilbage.

  **Ret én slide ad gangen.** Så kan du se, hvad der ændrer sig, og fortryde det, du ikke kan lide.

  **Sig præcist, hvad der skal ændres**

  - "Skær teksten ned til tre punkter."
  - "Lav dette til en tabel."
  - "Gør overskriften kortere."

  "Gør den bedre" er ikke en rettelse. Copilot ved ikke, hvad bedre betyder for dig.

  **Bed om talenoter.** Talenoter er det, du vil sige til hver slide. De står under sliden, og kun du kan se dem, når du præsenterer.

  **Brug den også til det, du får tilsendt.** Bed om en opsummering af en præsentation, en kollega har sendt dig, før du læser den.

  (TJEK: hvordan Copilot åbnes i PowerPoint, og om agent mode er det samme som sidepanelet)
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: PowerPoint i øvelseskopien med Kims fem slides fra Lav en præsentation i Copilot, Copilot åben i PowerPoint, slide 4 med for meget tekst, et valg mellem tre rettelser, et nyt layout og talenoter.
- Hjælp: Støttet. Ingen markering. Hint først efter to fejlklik.
- Miwas indledning: Slide 4 har for meget tekst. Ret den med Copilot.
- Trin:
  1. instruktion: Åbn Copilot i PowerPoint. | mål: Copilot i PowerPoint (TJEK: hvordan den åbnes) | kvittering: Copilot er åben ved siden af præsentationen. | fejlklik: Indsæt: Det er til at indsætte billeder og figurer. Du leder efter Copilot. | hint: Copilot lyser op efter to fejlklik
  2. instruktion: Vælg den slide, der har for meget tekst. | mål: Slide 4 | kvittering: Slide 4 er valgt. Copilot retter kun den. | fejlklik: Slide 1: Forsiden er fin. Find den med meget tekst. | hint: Slide 4 lyser op efter to fejlklik
  3. instruktion: Bed om at få teksten skåret ned. Vælg den præcise rettelse. | mål: "Skær teksten ned til tre punkter." (de to andre forslag: "Gør den bedre." og "Ret hele præsentationen.") | kvittering: Tre punkter. Nu kan den læses på afstand. | fejlklik: "Gør den bedre.": Copilot ved ikke, hvad bedre betyder. Vælg den, der siger præcist hvad. | hint: "Skær teksten ned til tre punkter." lyser op efter to fejlklik
  4. instruktion: Prisen står som en lang sætning. Bed om et andet layout. | mål: "Lav prisen om til en tabel." | kvittering: Nu står prisen i en tabel. | fejlklik: "Lav en ny præsentation.": Du skal kun rette denne slide. | hint: "Lav prisen om til en tabel." lyser op efter to fejlklik
  5. instruktion: Bed om det, du skal sige til sliden. | mål: "Skriv talenoter til denne slide." | kvittering: Talenoterne står under sliden. Kun du kan se dem, når du præsenterer. | fejlklik: "Opsummér præsentationen.": Det giver et overblik, ikke det, du skal sige. | hint: "Skriv talenoter til denne slide." lyser op efter to fejlklik
- Miwas afrunding: Slide 4 er kortere, prisen står i en tabel, og du har talenoter.

## Alternativ uden licens
- Gælder brugere i virksomheder, hvor Copilot i PowerPoint kræver licens (TJEK: grænsen på 2.000 brugere).
- Øvelse: Samme klik selv i øvelseskopien.
- Miwa siger: Har du ikke Copilot i PowerPoint, så kopiér slidens tekst ind i Copilot Chat, og bed om de samme rettelser og talenoter. Sæt svaret ind i PowerPoint bagefter.
- Forslag fra skribenten. Specifikationen har intet alternativ til lektionen.

## Miwas afrunding
Én slide ad gangen og præcise rettelser. Næste gang sørger du for, at præsentationen ligner jer.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvordan Copilot åbnes i PowerPoint, agent mode, og grænsen på 2.000 brugere.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 3.2. Ikke prøvet i en konto.

---

# Lektion 3.3: Brug jeres CVI

- id: copilot-3-3
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): Du kan få Copilot til at bygge i virksomhedens egen skabelon.
- Rytme: kort
- Måltype: Betjening
- Hjælp: Selv
- Kæde: Præsentation
- Licens: 2.000+. TJEK
- Plankrav hos Microsoft: Ifølge avisartikler kræver Copilot i PowerPoint kun licens i virksomheder med over 2.000 brugere (TJEK). Uden adgang: se alternativet.
- Status hos Microsoft: Ikke prøvet i en konto. TJEK, det meste: hvordan Copilot bruger en virksomhedsskabelon, om der findes en central indstilling for brand, og hvad IT skal sætte op, før det virker.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Husker du Ret præsentationen i PowerPoint, {fornavn}? Nu skal præsentationen også ligne jer. Denne gang klarer du det uden hints. Det tager cirka seks minutter.
- Fallback: Husker du Ret præsentationen i PowerPoint? Nu skal præsentationen også ligne jer. Denne gang klarer du det uden hints. Det tager cirka seks minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): CVI er jeres visuelle identitet: logo, farver og skrifttyper. Den ligger typisk i en PowerPoint-skabelon, som virksomheden har lavet.

  Når Copilot bygger i jeres skabelon, ligner præsentationen jer fra første slide. Du skal ikke selv flytte logoer og skifte farver bagefter.

  **Start fra skabelonen.** Åbn jeres skabelon først, og bed så Copilot lave slides i den. Starter du fra en tom præsentation, bruger Copilot sit eget udseende.

  **IT skal have gjort skabelonen klar.** Den skal ligge et sted, hvor du og Copilot har adgang til den. Kan du ikke finde den, så spørg IT eller marketing. (TJEK: hvad IT skal sætte op)

  **Tjek altid bagefter**

  - **Logoet:** Står det rigtigt, og er det det nyeste?
  - **Farverne:** Er der en slide, hvor en farve ikke er jeres?
  - **Skrifttypen:** Er overskrifter og tekst i jeres skrift?

  Ret de slides, der er gået galt, én ad gangen, som du lærte i Ret præsentationen i PowerPoint.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: PowerPoint i øvelseskopien med Nordlys' skabelon (ny fil), Copilot åben, tre nye slides, hvor slide 3 har en forkert farve, og logoet på forsiden.
- Hjælp: Selv. Ingen markering og ingen hints.
- Miwas indledning: Lav tre slides i Nordlys' skabelon, og tjek dem bagefter. Du får ingen hints denne gang.
- Trin:
  1. instruktion: Start fra Nordlys' egen skabelon. | mål: Skabelonen "Nordlys Logistik" (de andre valg: "Tom præsentation" og "Salgspræsentation 2026") | kvittering: Skabelonen er åben med Nordlys' logo, farver og skrift. | fejlklik: Tom præsentation: Så bruger Copilot sit eget udseende. | hint: ingen
  2. instruktion: Bed Copilot lave tre slides om Nordlys' lager i skabelonen. | mål: "Lav tre slides om vores lager i denne skabelon. Byg på Salgspræsentation 2026." (de to andre forslag: "Lav tre slides." og "Lav en ny præsentation om lageret.") | kvittering: Tre slides i skabelonen. | fejlklik: "Lav en ny præsentation om lageret.": Så starter Copilot forfra uden skabelonen. | hint: ingen
  3. instruktion: Tjek, at logoet står rigtigt. | mål: Logoet på forsiden | kvittering: Logoet står rigtigt. | fejlklik: Overskriften: Det er teksten. Tjek logoet. | hint: ingen
  4. instruktion: Én slide har fået en farve, der ikke er Nordlys'. Find den, og ret den. | mål: Slide 3 → "Brug skabelonens farver på denne slide." | kvittering: Nu har slide 3 Nordlys' farver. | fejlklik: Slide 2: Den har de rigtige farver. Se efter den, der skiller sig ud. | hint: ingen
- Miwas afrunding: Tre slides, der ligner Nordlys. Og du klarede det selv.

## Alternativ uden licens
- Gælder brugere i virksomheder, hvor Copilot i PowerPoint kræver licens (TJEK: grænsen på 2.000 brugere).
- Øvelse: Samme klik selv i øvelseskopien.
- Miwa siger: Har du ikke Copilot i PowerPoint, så bed Copilot Chat om teksten til slides. Åbn selv jeres skabelon, og sæt teksten ind. Tjek logo og farver på samme måde.
- Forslag fra skribenten. Specifikationen har intet alternativ til lektionen.

## Miwas afrunding
Start fra skabelonen, og tjek logo, farver og skrift bagefter. Så ligner præsentationen jer. Til sidst i modulet laver du billeder til dine slides.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Næsten alt om, hvordan Copilot bruger en virksomhedsskabelon, og om der kommer en central indstilling for brand.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 3.3, og Nicholas, 14. december 2026 (CVI). Ikke prøvet i en konto.
- Ny fil: En PowerPoint-skabelon for Nordlys Logistik med logo, farver og skrifttyper, så øvelseskopien har noget at bygge i.

---

# Lektion 3.4: Lav billeder og grafik

- id: copilot-3-4
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): Du kan bestille et billede med motiv, stil og format og bruge det i en slide.
- Rytme: standard
- Måltype: Formulering
- Hjælp: Vist
- Kæde: ingen
- Licens: TJEK
- Plankrav hos Microsoft: TJEK. Ukendt, om billeder kræver licens.
- Status hos Microsoft: Ikke prøvet i en konto. TJEK: om Copilot kan lave billeder uden licens, hvor man gør det, og hvilke formater man kan vælge.
- Anslået tid: 8 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, en slide med et godt billede bliver husket. Nu skriver du en billedprompt, så du får det billede, du har i hovedet. Det tager cirka otte minutter.
- Fallback: En slide med et godt billede bliver husket. Nu skriver du en billedprompt, så du får det billede, du har i hovedet. Det tager cirka otte minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Copilot kan lave billeder ud fra en beskrivelse, du skriver. Beskrivelsen kaldes en billedprompt.

  Billederne er til slides, mails og opslag, hvor et billede gør budskabet tydeligere. Du slipper for at lede efter et stockfoto, der næsten passer.

  **Fortæl tre ting**

  - **Motivet:** hvad billedet skal vise. "En stor lagerhal med høje reoler og en truck" er bedre end "et lager".
  - **Stilen:** fx en enkel illustration, et ikon, et foto eller en tegning.
  - **Formatet:** fx bredt til en slide eller kvadratisk til et opslag.

  **Bed om jeres farver.** Skriv farverne fra jeres CVI, så billedet passer til resten af præsentationen.

  **Et eksempel**

  "En enkel, flad illustration af en moderne lagerterminal med lastbiler ved porten. Mørkeblå og lysegrøn. Ingen mennesker og ingen tekst. Bredformat til en slide."

  **Godt og dårligt**

  - **Gode til** ikoner, illustrationer og stemningsbilleder.
  - **Dårlige til** alt, der skal vise noget, der faktisk er sket. Et AI-billede af jeres lager er ikke jeres lager.

  **Lad personer, logoer og navngivne kunstnere være.** Reglerne om ophavsret, genkendelige personer og mærkning lærte du i Brug AI-billeder uden at bryde ophavsretten.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Tænk på en slide, du skal bruge til {opgave_1}. Skriv en billedprompt til den med motiv, stil og format. Bed om jeres farver, hvis du kender dem. Ingen personer, logoer eller navngivne kunstnere.
- Opgave, egen opgave (fallback): Tænk på en slide, du skal bruge snart. Skriv en billedprompt til den med motiv, stil og format. Bed om jeres farver, hvis du kender dem. Ingen personer, logoer eller navngivne kunstnere.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Nordlys Logistik har åbnet en ny terminal. Kim skal have en illustration til en slide om den. Skriv billedprompten med motiv, stil og format.
- Opgave, rollevariant salg: Skriv en billedprompt til forsiden af et tilbud: et motiv, der viser, hvad I leverer, en stil og et format. Ingen personer, logoer eller navngivne kunstnere.
- Opgave, rollevariant marketing: Skriv en billedprompt til et opslag om en ny ydelse: motiv, stil og format, der passer til kanalen. Ingen personer, logoer eller navngivne kunstnere.
- Opgave, rollevariant økonomi: Skriv en billedprompt til en slide om årets resultat: fx et ikon eller en enkel illustration, en stil og et format. Ingen personer, logoer eller navngivne kunstnere.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): intet. TJEK: om øvemiljøet kan vise et billede, eller om Miwa kun bedømmer prompten.
- Kriterier:
  1. id: motiv | beskrivelse: Har et motiv, der siger, hvad billedet skal vise.
  2. id: stil | beskrivelse: Har en stil, fx illustration, ikon eller foto.
  3. id: format | beskrivelse: Har et format, fx bredformat til en slide.
  4. id: ingen_personer | beskrivelse: Indeholder ingen genkendelige personer, logoer eller navngivne kunstnere. | skal: ja
- Hint 1: Luk øjnene, og se billedet for dig. Hvad er der på det?
- Hint 2: Skriv tre ting: hvad billedet viser, hvordan det skal se ud (illustration, ikon eller foto), og hvilket format det skal have.
- Hint 3 (eksempel på god løsning): "En enkel, flad illustration af en moderne lagerterminal med lastbiler ved porten. Mørkeblå og lysegrøn. Ingen mennesker og ingen tekst. Bredformat til en slide."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Et billede af vores direktør foran terminalen i Van Goghs stil." (Genkendelig person og navngiven kunstner. Intet format.)

## Alternativ uden licens
- Øvelsen er den samme, for den handler om at skrive billedprompten. (TJEK: om billeder kan laves uden licens. Kan de ikke, så siger Miwa, at brugeren kan gemme prompten til et værktøj, virksomheden har godkendt.)

## Miwas afrunding
Motiv, stil og format, og ingen personer eller logoer. Det var modulet om design. Næste modul handler om at bruge Copilot sammen med dit team.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Om billeder kræver licens, hvor man laver dem, og hvilke formater der kan vælges.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 3.4. Lektionen nævner ingen knapper. Ikke prøvet i en konto.
