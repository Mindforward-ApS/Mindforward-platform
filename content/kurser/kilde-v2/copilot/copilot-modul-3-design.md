# Copilot · Modul 3: Design

*Lav præsentationer og grafik, der ligner jer.*

Modulets job: Brugeren kan lave en præsentation og et billede, der følger virksomhedens CVI. CVI forklares første gang i Brug jeres CVI. Skrevet 15. december 2026 efter `specifikationer/copilot.md`, `pensumkort-data.json`, `formatregler.md` og lektionsskabelonen. Intet i modulet er prøvet i en rigtig Copilot-konto, og næsten alt om licens og funktionsnavne står som TJEK. Sprog, historie og øvelser er flettet ind fra den redigerede udgave af 20. december 2026 (21. december 2026); struktur, id'er, knapnavne, klik selv-trin og videomanuskripter er uændrede.

## Overblik

| Lektion | Måltype | Format | Hjælp | Licens | Tid |
| --- | --- | --- | --- | --- | --- |
| 3.1 Lav en præsentation i Copilot | Betjening + skrivning | Video → Klik selv → Tekstfelt → Quiz | Vist (kæde: Præsentation) | Ja (TJEK) | 10 min. |
| 3.2 Ret præsentationen i PowerPoint | Betjening | Tekst → Klik selv → Quiz | Støttet (kæde: Præsentation) | 2.000+ | 6 min. |
| 3.3 Brug jeres CVI | Betjening | Tekst → Klik selv → Quiz | Selv (kæde: Præsentation) | 2.000+ (TJEK) | 6 min. |
| 3.4 Lav billeder og grafik | Formulering | Tekst → Tekstfelt → Quiz | Vist | TJEK | 8 min. |
| 3.5 Skriv en bestilling, en designer kunne bruge | Formulering | Tekst → Tekstfelt → Quiz | Vist | Nej | 9 min. |
| 3.6 Vis Copilot, hvad du mener | Formulering | Video → Tekstfelt → Quiz | Vist | Ja for filer i organisationen (TJEK) | 9 min. |

Quizzen til hver lektion ligger i `kilde-v2/quiz/copilot-modul-3.json`.

"2.000+" betyder: Ifølge avisartikler kræver Copilot i Word, Excel og PowerPoint kun licens i virksomheder med over 2.000 brugere. Det er ikke bekræftet af Microsoft (TJEK).

## Afvigelser og spørgsmål

1. **3.2 og 3.3 har ingen alternativ uden licens i specifikationen.** Reglen siger, at lektioner med licens skal have et. Jeg har foreslået ét: få indholdet i Copilot Chat, og byg selv i PowerPoint. Sig til, hvis der i stedet skal stå "intet alternativ".
2. **3.2 er tekst, ikke video.** Specifikationen siger video, men pensumkortet gør lektionen Støttet i kæden, og Støttet har ingen video.
3. **3.3 er Selv:** ingen hints og ingen markering i klik selv.
4. **Ny fil:** En PowerPoint-skabelon for Nordlys Logistik (3.3). Findes ikke i `content/sandbox-world/`.
5. **3.4 har et skal-kriterie om personer, logoer og navngivne kunstnere,** fordi specifikationen siger det. Det er ikke et sikkerhedskriterie om persondata, som bedømmelsesreglerne ellers kræver for skal.
6. **Flettet med den redigerede udgave (21. december 2026).** Indledninger, SE-tekster og afrundinger i 3.1–3.4 har fået sprog og historie fra den redigerede udgave. Øvelsen i 3.4 er skiftet til den redigerede udgaves (en stilbeskrivelse, der kan genbruges, plus en billedprompt). Ikke taget: øvelsen "hvad mangler" om dispositioner (redigeret 3.4), fordi 3.1 har en fri opgave, og klik selv-trinene ikke viser en disposition; den frie opgave om at rette en overfyldt slide (redigeret 3.5), fordi 3.2 ingen tekstfelt-øvelse har; videoerne i den redigerede 3.5 og 3.6, fordi 3.2 og 3.4 er tekstlektioner. Nye lektioner sidst i modulet: 3.5 Skriv en bestilling, en designer kunne bruge (`copilot-3-5`) og 3.6 Vis Copilot, hvad du mener (`copilot-3-6`). I den redigerede udgave lå de først i modulet. Her ligger de sidst, så id'erne for 3.1–3.4 ikke flytter sig.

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
- Med kontekst: {fornavn}, Kim Lund skal vise en ny kunde, hvad Nordlys' lager kan. Materialet ligger allerede i et dokument. Din næste præsentation til {modtagere} behøver heller ikke starte med en tom slide. Nu får du Copilot til at lave første udkast ud fra et dokument.
- Fallback: Kim Lund skal vise en ny kunde, hvad Nordlys' lager kan. Materialet ligger allerede i et dokument. Din næste præsentation behøver heller ikke starte med en tom slide. Nu får du Copilot til at lave første udkast ud fra et dokument.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Copilot kan lave et udkast til en præsentation direkte i Copilot-appen. Du behøver ikke åbne PowerPoint først.

  Det er til, når du skal fra et dokument eller en idé til slides. Kim Lund skal vise en ny kunde, hvad Nordlys kan, og materialet ligger allerede i Salgspræsentation 2026. Copilot laver strukturen og første tekst, og du bruger din tid på at rette.

  **Giv Copilot et udgangspunkt**

  - **Et dokument,** fx en salgspræsentation, et notat eller et referat. Henvis til det med skråstreg, eller vedhæft det.
  - **Eller en beskrivelse** af, hvad præsentationen skal handle om.

  **Fortæl tre ting**

  - **Hvem der skal se den:** en ny kunde, ledelsen, kollegerne i drift.
  - **Hvor lang den må være:** fx fem slides.
  - **Hvad den skal ende med:** et møde, en beslutning, en underskrift.

  **Et eksempel**

  "Lav fem slides til en ny kunde, der overvejer at lægge sit lager hos os. Byg på /Salgspræsentation 2026. Fortæl om lageret, leveringstider og priser. Slut med et forslag til et besøg på lageret."

  **Udkastet er et udkast.** Tjek tal, navne og løfter mod dokumentet, før nogen ser det. Copilot kan skrive et forkert tal lige så pænt som et rigtigt. Hvordan du tjekker et AI-svar, lærte du i Tjek arbejdet, før du sender.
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
- Opgave, eksempel-case (Bølgegrøn Kaffe): Nordlys vil gerne have flere kunder som Bølgegrøn Kaffe. Kim Lund skal vise en ny kunde, hvad Nordlys' lager kan. Skriv bestillingen på fem slides. Byg på Salgspræsentation 2026 og Lagerbelægning uge 40–52, og skriv, hvad mødet skal ende med.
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
- Miwa siger: Har du ikke tilkøbslicensen, laver Copilot ikke selve slides. Bed Copilot Chat om dispositionen og teksten til hver slide, og byg selv i PowerPoint.

## Miwas afrunding
Du har et første udkast uden at starte på en tom slide. Men på slide 4 er der så meget tekst, at overskriften næsten forsvinder. Den retter du næste gang, inde i PowerPoint.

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
- Med kontekst: Kig på slide 4 i Kims udkast i tre sekunder, {fornavn}. Kig væk igen. Hvad bed du mærke i? Udkastet fik du i Lav en præsentation i Copilot. Nu retter du det inde i PowerPoint, én slide ad gangen.
- Fallback: Kig på slide 4 i Kims udkast i tre sekunder. Kig væk igen. Hvad bed du mærke i? Udkastet fik du i Lav en præsentation i Copilot. Nu retter du det inde i PowerPoint, én slide ad gangen.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Copilot findes også inde i PowerPoint. Her kan du bede den rette den præsentation, du har åben.

  Det er til, når udkastet er der, men ikke er færdigt. En kunde, der sidder og læser otte punkter, har svært ved også at høre, hvad du siger. Du retter direkte i præsentationen og skal ikke kopiere frem og tilbage.

  **Se på sliden først.** Kan du se budskabet på tre sekunder? Er der for meget på den? Ser du det vigtigste først?

  **Ret én slide ad gangen,** og bed om én ændring ad gangen. Så kan du se, hvad der ændrer sig, og fortryde det, du ikke kan lide.

  **Sig præcist, hvad der skal ændres**

  - "Skær teksten ned til tre punkter."
  - "Lav dette til en tabel."
  - "Gør overskriften kortere."

  "Gør den bedre" er ikke en rettelse. Copilot ved ikke, hvad bedre betyder for dig. Ved du ikke selv, hvad du vil have, så bed om et andet layout, og se, om det er bedre.

  **Bed om talenoter.** Talenoter er det, du vil sige til hver slide. De står under sliden, og kun du kan se dem, når du præsenterer. Så har du forklaringerne ved hånden, hvis kunden spørger.

  **Brug den også til det, du får tilsendt.** Bed om en opsummering af en præsentation, en kollega har sendt dig, før du læser den.

  (TJEK: hvordan Copilot åbnes i PowerPoint, og om agent mode er det samme som sidepanelet)
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: PowerPoint i øvelseskopien med Kims fem slides fra Lav en præsentation i Copilot, Copilot åben i PowerPoint, slide 4 med for meget tekst, et valg mellem tre rettelser, et nyt layout og talenoter.
- Hjælp: Støttet. Ingen markering. Hint først efter to fejlklik.
- Miwas indledning: Slide 4 har for meget tekst. Ret Kims overfyldte slide i tre træk.
- Trin:
  1. instruktion: Åbn Copilot i PowerPoint. | mål: Copilot i PowerPoint (TJEK: hvordan den åbnes) | kvittering: Copilot er åben ved siden af præsentationen. | fejlklik: Indsæt: Det er til at indsætte billeder og figurer. Du leder efter Copilot. | hint: Copilot lyser op efter to fejlklik
  2. instruktion: Vælg den slide, der har for meget tekst. | mål: Slide 4 | kvittering: Slide 4 er valgt. Copilot retter kun den. | fejlklik: Slide 1: Forsiden er fin. Find den med meget tekst. | hint: Slide 4 lyser op efter to fejlklik
  3. instruktion: Bed om at få teksten skåret ned. Vælg den præcise rettelse. | mål: "Skær teksten ned til tre punkter." (de to andre forslag: "Gør den bedre." og "Ret hele præsentationen.") | kvittering: Tre punkter. Nu kan den læses på afstand. | fejlklik: "Gør den bedre.": Copilot ved ikke, hvad bedre betyder. Vælg den, der siger præcist hvad. | hint: "Skær teksten ned til tre punkter." lyser op efter to fejlklik
  4. instruktion: Prisen står som en lang sætning. Bed om et andet layout. | mål: "Lav prisen om til en tabel." | kvittering: Nu står prisen i en tabel. | fejlklik: "Lav en ny præsentation.": Du skal kun rette denne slide. | hint: "Lav prisen om til en tabel." lyser op efter to fejlklik
  5. instruktion: Bed om det, du skal sige til sliden. | mål: "Skriv talenoter til denne slide." | kvittering: Talenoterne står under sliden. Kun du kan se dem, når du præsenterer. | fejlklik: "Opsummér præsentationen.": Det giver et overblik, ikke det, du skal sige. | hint: "Skriv talenoter til denne slide." lyser op efter to fejlklik
- Miwas afrunding: Slide 4 er kortere, prisen står i en tabel, og du har talenoter. Nu kan kunden se det vigtigste på sliden.

## Alternativ uden licens
- Gælder brugere i virksomheder, hvor Copilot i PowerPoint kræver licens (TJEK: grænsen på 2.000 brugere).
- Øvelse: Samme klik selv i øvelseskopien.
- Miwa siger: Har du ikke Copilot i PowerPoint, så kopiér slidens tekst ind i Copilot Chat, og bed om de samme rettelser og talenoter. Sæt svaret ind i PowerPoint bagefter.
- Forslag fra skribenten. Specifikationen har intet alternativ til lektionen.

## Miwas afrunding
Én slide ad gangen og præcise rettelser. Forestil dig nu, at du skulle rette den samme skrifttype på alle fem slides. Det er den slags arbejde, en skabelon kan spare dig for. Næste gang sørger du for, at præsentationen ligner jer.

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
- Med kontekst: Hvilken blå er egentlig jeres blå, {fornavn}? Har I en PowerPoint-skabelon, kan du begynde dér. Nu skal præsentationen også ligne jer, og denne gang klarer du det uden hints.
- Fallback: Hvilken blå er egentlig jeres blå? Har I en PowerPoint-skabelon, kan du begynde dér. Nu skal præsentationen også ligne jer, og denne gang klarer du det uden hints.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): CVI er jeres visuelle identitet: logo, farver og skrifttyper. Den ligger typisk i en PowerPoint-skabelon, som virksomheden har lavet, så alle har de valg ved hånden.

  Når Copilot bygger i jeres skabelon, ligner præsentationen jer fra første slide. Du skal ikke selv flytte logoer og skifte farver bagefter.

  **Start fra skabelonen.** Åbn jeres skabelon først, og bed så Copilot lave de nye slides i den. Starter du fra en tom præsentation, bruger Copilot sit eget udseende.

  **IT skal have gjort skabelonen klar.** Den skal ligge et sted, hvor du og Copilot har adgang til den. Kan du ikke finde den, så spørg IT eller marketing, hvor den nyeste udgave ligger. (TJEK: hvad IT skal sætte op)

  **Tjek tre ting, før du deler**

  - **Logoet:** Er det det nyeste, og står det, hvor det plejer?
  - **Farverne:** Er der en slide, hvor en farve ikke er jeres?
  - **Skrifttypen:** Er overskrifter og tekst i jeres skrift, også i de små tekster?

  **Sæt ord på det, der skal rettes.** "Det ligner ikke os" kan Copilot ikke arbejde efter. Skriver du "Overskriften på forsiden står i sort. Den skal være i vores mørkeblå", kan du straks se, om den har rettet det rigtige.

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
- Miwas afrunding: Tre slides, der ligner Nordlys. Du opdagede, hvor udkastet afveg fra skabelonen, inden kunden fik det at se. Og du klarede det selv.

## Alternativ uden licens
- Gælder brugere i virksomheder, hvor Copilot i PowerPoint kræver licens (TJEK: grænsen på 2.000 brugere).
- Øvelse: Samme klik selv i øvelseskopien.
- Miwa siger: Har du ikke Copilot i PowerPoint, så bed Copilot Chat om teksten til slides. Åbn selv jeres skabelon, og sæt teksten ind. Tjek logo og farver på samme måde.
- Forslag fra skribenten. Specifikationen har intet alternativ til lektionen.

## Miwas afrunding
Start fra skabelonen, og tjek logo, farver og skrift bagefter. Så ligner præsentationen jer. Nu er der også plads til en illustration. Hvad ville være lettere for kunden at forstå, hvis du viste det med en tegning? Næste gang laver du billeder til dine slides.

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
- Med kontekst: En palle på den ene slide og en lastbil på den næste. Læg billederne ved siden af hinanden, {fornavn}. De skulle gerne se ud, som om de har haft den samme tegner. Nu skriver du en billedprompt, så du får det billede, du har i hovedet.
- Fallback: En palle på den ene slide og en lastbil på den næste. Læg billederne ved siden af hinanden. De skulle gerne se ud, som om de har haft den samme tegner. Nu skriver du en billedprompt, så du får det billede, du har i hovedet.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Copilot kan lave billeder ud fra en beskrivelse, du skriver. Beskrivelsen kaldes en billedprompt.

  Billederne er til slides, mails og opslag, hvor et billede gør budskabet tydeligere. En illustration kan fx forklare, hvad en palleplads er. Du slipper for at lede efter et stockfoto, der næsten passer.

  **Fortæl tre ting**

  - **Motivet:** hvad billedet skal vise. "En stor lagerhal med høje reoler og en truck" er bedre end "et lager".
  - **Stilen:** fx en enkel illustration, et ikon, et foto eller en tegning.
  - **Formatet:** fx bredt til en slide eller kvadratisk til et opslag.

  **Bed om jeres farver.** Skriv farverne fra jeres CVI, så billedet passer til resten af præsentationen.

  **Genbrug den samme stilbeskrivelse.** Skal flere billeder hænge sammen, så skift kun motivet, og lad beskrivelsen af streg og farver stå ord for ord. Ret én ting ad gangen, fx "Gør baggrunden lysere."

  **Et eksempel**

  "En enkel, flad illustration af en moderne lagerterminal med lastbiler ved porten. Mørkeblå og lysegrøn. Ingen mennesker og ingen tekst. Bredformat til en slide."

  **Godt og dårligt**

  - **Gode til** ikoner, illustrationer og stemningsbilleder.
  - **Dårlige til** alt, der skal vise noget, der faktisk er sket. Et AI-billede af jeres nye terminal er ikke jeres terminal. Brug et rigtigt foto, som I må vise.

  **Lad personer, logoer og navngivne kunstnere være.** Hent logoet fra skabelonen. Selv en lille fejl i bogstaverne er tydelig for dem, der kender det. Reglerne om ophavsret, genkendelige personer og mærkning lærte du i Brug AI-billeder uden at bryde ophavsretten.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Tænk på de slides, du skal bruge til {opgave_1}. Skriv en stilbeskrivelse på tre linjer, der passer til jeres virksomhed, og en billedprompt til ét billede, der bruger den: motiv, stil og format. Ingen personer, logoer eller navngivne kunstnere.
- Opgave, egen opgave (fallback): Tænk på nogle slides, du skal bruge snart. Skriv en stilbeskrivelse på tre linjer og en billedprompt til ét billede, der bruger den: motiv, stil og format. Ingen personer, logoer eller navngivne kunstnere.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim skal have illustrationer til sine slides om Nordlys' lager. Beskriv Nordlys' stil på tre linjer. Brug de samme tre linjer i en billedprompt til en illustration til sliden om lageret, med motiv og format.
- Opgave, rollevariant salg: Skriv stilbeskrivelsen og en billedprompt til et ikon til en slide om levering: motiv og format. Ingen personer, logoer eller navngivne kunstnere.
- Opgave, rollevariant marketing: Skriv stilbeskrivelsen og en billedprompt til et billede til et LinkedIn-opslag om julesæsonen: motiv og et format, der passer til kanalen. Ingen personer, logoer eller navngivne kunstnere.
- Opgave, rollevariant økonomi: Skriv stilbeskrivelsen og en billedprompt til et ikon til en slide om besparelser: motiv og format. Ingen personer, logoer eller navngivne kunstnere.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): intet. TJEK: om øvemiljøet kan vise et billede, eller om Miwa kun bedømmer prompten.
- Kriterier:
  1. id: stil | beskrivelse: Stilbeskrivelsen kan genbruges til flere billeder: streg eller udtryk, farver, og hvad der ikke må være med.
  2. id: motiv_format | beskrivelse: Billedprompten siger motiv og format, fx bredformat til en slide.
  3. id: ingen_personer | beskrivelse: Indeholder ingen genkendelige personer, logoer eller navngivne kunstnere. | skal: ja
- Hint 1: Hvordan skulle tre billeder se ud, for at man kunne se, at de kom fra jer?
- Hint 2: Skriv tre linjer om stilen: stregen, farverne, og hvad der ikke må være med. Skriv så motiv og format.
- Hint 3 (eksempel på god løsning): "Stil: Enkel stregtegning med tynde linjer. Mørkeblå og lysegrøn på hvid baggrund. Ingen tekst og ingen mennesker. Billedprompt: Motiv: reoler med paller set forfra. Format: bredt, til en slide. Brug stilen ovenfor."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Lav et flot billede af vores direktør foran lageret med vores logo." (Genkendelig person og logo. Ingen stil og intet format.)

## Alternativ uden licens
- Øvelsen er den samme, for den handler om at skrive billedprompten. (TJEK: om billeder kan laves uden licens. Kan de ikke, så siger Miwa, at brugeren kan gemme prompten til et værktøj, virksomheden har godkendt.)

## Miwas afrunding
Motiv, stil og format, og ingen personer eller logoer. Nu kan du lave både slides og billeder, der ligner jer. I de to sidste lektioner skærper du selve bestillingen. Først får du de fem oplysninger, en designer ville bede om.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Om billeder kræver licens, hvor man laver dem, og hvilke formater der kan vælges.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 3.4. Lektionen nævner ingen knapper. Ikke prøvet i en konto.
- Fra den redigerede udgave 20. december 2026: TJEK: om der er en grænse for, hvor mange billeder man må lave. Rådene om at genbruge stilbeskrivelsen og hente logoet fra skabelonen er Mindforwards eget bud på god praksis.

---

# Lektion 3.5: Skriv en bestilling, en designer kunne bruge

- id: copilot-3-5
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): Du kan skrive en bestilling på en præsentation eller et billede med fem dele.
- Rytme: Tekst → Tekstfelt → Quiz
- Måltype: Formulering
- Hjælp: Vist
- Kæde: ingen
- Licens: Nej
- Plankrav hos Microsoft: Ingen. Lektionen handler om at skrive bestillingen og nævner ingen knapper.
- Status: Udkast fra den redigerede udgave 20. december 2026. TJEK: knapnavne og menustier er ikke set i appen. TJEK: De fem dele er Mindforwards eget bud og er ikke set af en designer.
- Anslået tid: 9 min.
- Opdateret: 21. december 2026

## Miwas indledning
- Med kontekst: Du har fem slides til at få en indkøber til at besøge lageret, {fornavn}. Hvad skal indkøberen vide, før det er værd at tage turen? Du har prøvet at bestille både slides og billeder. Nu samler du bestillingen i fem dele.
- Fallback: Du har fem slides til at få en indkøber til at besøge lageret. Hvad skal indkøberen vide, før det er værd at tage turen? Du har prøvet at bestille både slides og billeder. Nu samler du bestillingen i fem dele.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Copilot kan lave et første udkast til en præsentation eller et billede ud fra din beskrivelse.

  Forestil dig, at en designer hos Nordlys skal løse opgaven. En tegning af en palle kan være fin. Men hvem skal se den, og hvad skal den forklare?

  I Lav en præsentation i Copilot fortalte du, hvem der skal se den, hvor lang den må være, og hvad den skal ende med. Her får du to dele mere: budskabet og udtrykket.

  **Giv Copilot de fem oplysninger, du ville give designeren**

  - **Formål.** Hvad skal modtageren gøre bagefter? "Booke en rundvisning."
  - **Modtager.** Hvem ser det, og hvor? "Indkøbere i mellemstore webshops, på et møde."
  - **Budskab.** Den ene ting, de skal huske. "Vi har plads til jeres varer hele året." Det er den del, der oftest mangler.
  - **Format.** Antal slides eller billedets format, og hvor det skal bruges.
  - **Udtryk.** Tre ord, der beskriver stilen. Fx rolig, præcis og nordisk.

  **Sammenlign to bestillinger**

  - "Lav en præsentation om vores lager."
  - "Lav fem slides til et møde med indkøbere i mellemstore webshops. De skal booke en rundvisning. Budskabet er, at vi har plads til deres varer hele året. Udtrykket skal være roligt, præcist og nordisk."

  Den første præsentation kunne lige så godt være til nye lagermedarbejdere. I den anden ved du, hvem der sidder ved bordet, og hvad mødet skal føre til.

  **Skriv tre ord i stedet for "flot".** Læs ordet "flot" højt for to kolleger. Den ene ser måske store farvefotos for sig, den anden en enkel stregtegning. Tre velvalgte ord giver et bedre udgangspunkt.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Skriv en bestilling på en præsentation eller et billede, du kunne bruge i dit arbejde med {opgave_1}. Modtagerne er {modtagere}. Brug de fem dele: formål, modtager, budskab, format og udtryk. Ingen kundenavne eller fortrolige tal.
- Opgave, egen opgave (fallback): Skriv en bestilling på en præsentation eller et billede, du kunne bruge i dit arbejde. Brug de fem dele: formål, modtager, budskab, format og udtryk. Ingen kundenavne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Nordlys vil gerne tiltrække flere kunder som Bølgegrøn Kaffe. Bestil fem slides om lageret til et møde med en ny kunde. Brug alle fem dele af bestillingen.
- Opgave, rollevariant salg: Skriv bestillingen på tre slides, du kan vise en indkøber, der sammenligner jer med en konkurrent. Brug de fem dele.
- Opgave, rollevariant marketing: Skriv bestillingen på et billede til et LinkedIn-opslag om, at virksomheden udvider lageret. Brug de fem dele.
- Opgave, rollevariant økonomi: Skriv bestillingen på én slide til ledelsen med årets tre vigtigste tal. Brug de fem dele. Skriv kildens navn, ikke tallene.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Salgspræsentation 2026 og Prisliste 2026 i `content/sandbox-world/files/` som baggrund til casen.
- Kriterier:
  1. id: formaal | beskrivelse: Siger, hvad modtageren skal gøre bagefter.
  2. id: modtager | beskrivelse: Siger, hvem der ser det.
  3. id: budskab | beskrivelse: Har ét budskab, ikke en liste.
  4. id: format_udtryk | beskrivelse: Siger format og mindst to ord om udtrykket.
- Hint 1: Hvad skal modtageren gøre, når de har set det?
- Hint 2: Skriv én sætning for hver af de fem dele: formål, modtager, budskab, format og udtryk.
- Hint 3 (eksempel på god løsning): "Lav fem slides til et møde med indkøbere i mellemstore webshops. De skal booke en rundvisning. Budskabet er, at vi har plads til deres varer hele året. Udtrykket skal være roligt, præcist og nordisk."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Lav en flot præsentation om vores lager."

## Miwas afrunding
Du har beskrevet stilen med tre ord. Måske har I allerede en præsentation, der viser præcis, hvad du mener. Den viser du Copilot i modulets sidste lektion.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet særligt. Lektionen nævner ingen knapper.
- Kilde til fakta: Mindforwards eget bud på god praksis. Den redigerede udgave af 20. december 2026, hvor lektionen var 3.1.

---

# Lektion 3.6: Vis Copilot, hvad du mener

- id: copilot-3-6
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): Du kan bruge en fil som reference og sige, hvad der skal efterlignes, og hvad der skal skiftes ud.
- Rytme: Video → Tekstfelt → Quiz
- Måltype: Formulering
- Hjælp: Vist
- Kæde: ingen
- Licens: Ja for at henvise til filer i organisationen. TJEK
- Plankrav hos Microsoft: At henvise til filer i organisationen med skråstreg kræver tilkøbslicens (TJEK). Uden licens vedhæfter du filen.
- Status: Udkast fra den redigerede udgave 20. december 2026. TJEK: knapnavne og menustier er ikke set i appen. TJEK: om henvisning med skråstreg kræver licens. Videoen er ikke lavet endnu.
- Anslået tid: 9 min.
- Opdateret: 21. december 2026

## Miwas indledning
- Med kontekst: Prøv at dække logoet på den første slide med hånden, {fornavn}. Kan du stadig se, hvem der har lavet den? Nu viser du Copilot et eksempel på, hvad du mener.
- Fallback: Prøv at dække logoet på den første slide med hånden. Kan du stadig se, hvem der har lavet den? Nu viser du Copilot et eksempel på, hvad du mener.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): En reference er et eksempel, du viser Copilot. En stil er lettere at vise end at forklare, og et eksempel siger mere end tre tillægsord. Det kan være en præsentation, hvor du særligt godt kan lide måden, I fortæller om lageret på.

  Måske begynder den med et spørgsmål fra en kunde. Den åbning vil du gerne bruge igen. Priserne skal du derimod have fra det nye notat.

  **Henvis til filen.** Brug skråstreg, som du lærte i Find en fil med skråstreg. Har du ikke den mulighed, så vedhæft filen.

  **Vælg noget, I selv har lavet,** fx en salgspræsentation eller et notat, som kollegerne tit vender tilbage til.

  **Skriv, hvilken rolle eksemplet skal spille**

  - **Hvad skal gå igen?** Måske opbygningen, rækkefølgen eller tonen.
  - **Hvad skal skiftes ud?** Skriv, hvor de nye tekster og tal skal komme fra.

  **Et eksempel**

  "Behold opbygning og tone fra den her præsentation, og fyld den med indholdet fra mit notat."

  **Tjek bagefter,** om gamle tal eller kundenavne er fulgt med over i den nye præsentation.

  **Hold dig til jeres eget materiale.** Reglerne om ophavsret lærte du i Brug AI-billeder uden at bryde ophavsretten.

  En reference viser, hvad du vil låne til en enkelt opgave. Skabelonen fra Brug jeres CVI samler det, der skal gå igen hver gang.
- Video, titel: Med og uden reference
- Video, længde: 1:40
- Video, manuskript: Fra den redigerede udgave. Videoen er ikke lavet endnu.
  1. Skærm: en bestilling med de fem dele bliver sendt. Speak: "Her er de fem oplysninger om mødet med den nye kunde."
  2. Skærm: et pænt, men neutralt udkast. Speak: "Hvis vi skjuler logoet, er det svært at genkende Nordlys."
  3. Skærm: Kim skriver en skråstreg og vælger Salgspræsentation 2026. Speak: "Med en skråstreg finder vi Salgspræsentation 2026."
  4. Skærm: beskeden "Behold opbygning og tone. Skift indholdet ud med mit notat." Speak: "Vi beholder opbygningen og tonen. Indholdet skal komme fra det nye notat."
  5. Skærm: et nyt udkast med samme opbygning som den gamle. Speak: "Se på rækkefølgen. Den følger nu det eksempel, vi valgte."

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Find noget, I selv har lavet, som en ny præsentation til {modtagere} skal ligne. Skriv den besked, du sender sammen med referencen. Skriv filens navn, ikke kundenavne eller fortrolige tal.
- Opgave, egen opgave (fallback): Find noget, I selv har lavet, som en ny præsentation skal ligne. Skriv den besked, du sender sammen med referencen. Skriv filens navn, ikke kundenavne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim har Salgspræsentation 2026 og sine egne noter om lageret. Skriv en besked, der gør det tydeligt, hvad Copilot skal hente fra hver af de to kilder.
- Opgave, rollevariant salg: Du har jeres salgspræsentation og vil have tre slides til en bestemt kunde i samme stil. Skriv beskeden. Ingen kundenavne.
- Opgave, rollevariant marketing: Du har sidste måneds nyhedsbrev og vil have et nyt i samme opbygning. Skriv beskeden.
- Opgave, rollevariant økonomi: Du har sidste kvartals præsentation til ledelsen og vil have dette kvartals i samme opstilling. Skriv beskeden. Skriv kildens navn, ikke tallene.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Salgspræsentation 2026 i `content/sandbox-world/files/` til casen. TJEK: Kims notat om lageret findes ikke som fil; øvelsen bedømmer kun beskeden.
- Kriterier:
  1. id: fil | beskrivelse: Peger på en bestemt fil.
  2. id: behold | beskrivelse: Siger, hvad der skal beholdes.
  3. id: skift | beskrivelse: Siger, hvad der skal skiftes ud.
  4. id: eget | beskrivelse: Bruger eget materiale, ikke andres. | skal: ja
- Hint 1: Hvad er det ved referencen, du godt kan lide?
- Hint 2: Skriv én sætning med "behold" og én med "skift ud".
- Hint 3 (eksempel på god løsning): "Behold opbygning, rækkefølge og tone fra Salgspræsentation 2026. Skift tekst og tal ud med indholdet fra mit notat om lageret. Lav fem slides."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Lav det ligesom konkurrentens præsentation."

## Miwas afrunding
Nu kan du bestille, vise, rette og illustrere en præsentation, der ligner jer. Det var modulet om design. Inden du viser præsentationen til kunden, vil du måske have en kollega til at læse med. Næste modul handler om at bruge Copilot sammen med dit team.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Om henvisning med skråstreg kræver licens.
- Kilde til fakta: Mindforwards eget bud på god praksis. Den redigerede udgave af 20. december 2026, hvor lektionen var 3.2.
- Ny fil (forslag): et kort notat om lageret til Kim, hvis casen skal kunne løses med rigtige filer i øvelseskopien.
