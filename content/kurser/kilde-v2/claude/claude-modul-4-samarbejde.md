# Claude · Modul 4: Samarbejde

*Brug Claude sammen med dit team.*

Skrevet efter `lektionsskabelon.md` (med afsnittet KLIK SELV fra 13. december), `specifikationer/claude.md` (14. december 2026), `pensumkort-data.json` og UI-tjekket af den danske Claude-app 14. december 2026. Udkast, 15. december 2026.

| Lektion | Måltype | Format | Hjælp | Kæde | Tid |
| --- | --- | --- | --- | --- | --- |
| 4.1 Skriv et dokument, I kan rette i sammen | Betjening | Tekst → Klik selv → Quiz | Støttet | Artefakter | 6 min. |
| 4.2 Del et projekt med teamet | Betjening | Tekst → Klik selv → Quiz | Støttet | Projekter | 6 min. |
| 4.3 Del en skill med kolleger | Formulering | Tekst → Tekstfelt → Quiz | Selv | Skills | 7 min. |

Bemærk:

- **Modulet er mest for Team og Enterprise.** På et privat abonnement kan man dele med et link, men ikke alt i modulet. Klik selv foregår i øvelseskopien, så alle kan tage lektionerne.
- **Kæderne fortsætter fra modul 2:** 4.1 bygger på "Lav en artefakt, du kan dele", 4.2 på "Saml arbejdet i et projekt", og 4.3 på "Byg din første skill" og "Brug en skill". Skills-kæden fortsætter i modul 5 med "Gør din skill bedre med rigtige opgaver".
- **Datasikkerhed** ligger her i delingslektionerne: Hvad må kollegerne se, og hvad skal fjernes, før du deler.
- **Set i den danske app 14. december 2026:** Knappen **Del** øverst i en samtale åbner "Del session" med invitation pr. mail, adgangen "Kun inviterede personer" og **Kopiér link**. Chats i et projekt hedder nu **tråde**, og projektets filer og instruktioner ligger på fanen **Kontekst**. Deling af dokumenter og projekter er ikke set, fordi kontoen er privat (Max), ikke Team.

---

# Lektion 4.1: Skriv et dokument, I kan rette i sammen

- id: claude-4-1
- Modul: 4 · Samarbejde
- Niveau: 3
- Læringsmål (én sætning): Du kan lave et dokument, dele det med navngivne kolleger og bede Claude rette et bestemt sted med en kommentar.
- Rytme: kort
- Plankrav (abonnement): Alle for at lave det. TJEK for deling.
- Status: Dokumenter starter private og kan hentes som Word, PDF og Markdown (Anthropics hjælpesider, set 14. december 2026). Dokumenter findes under "Lav noget nyt" i Dit bibliotek (set 14. december 2026). TJEK: hvordan man deler et dokument på hvert abonnement, hvem man kan dele med, og hvordan kommentarer virker.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026
- Måltype: Betjening
- Hjælp: Støttet
- Kæde: Artefakter

## Miwas indledning
- Med kontekst: Husker du Lav en artefakt, du kan dele, {fornavn}? Dér lavede du et notat, som lå ved siden af samtalen. Nu skal dine kolleger skrive med i det.
- Fallback: Husker du Lav en artefakt, du kan dele? Dér lavede du et notat, som lå ved siden af samtalen. Nu skal dine kolleger skrive med i det.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Et fælles dokument er et dokument, du, dine kolleger og Claude skriver i. Det er en artefakt, som du kender fra Lav en artefakt, du kan dele, men flere kan rette i det.

  Brug det til alt, der skal leve videre og rettes af flere: en procedure, en plan til julesæsonen, et svar, flere skal godkende. En mail, kun du skal sende, behøver ikke et fælles dokument.

  - **Det starter privat.** Et nyt dokument kan kun du se, til du deler det.
  - **Del med navngivne personer.** Vælg de kolleger, der skal skrive med. Del ikke med "alle med linket", hvis dokumentet indeholder noget internt.
  - **Tjek, før du deler.** Står der kundedata, priser eller andet, som modtagerne ikke må se? Fjern det først. Reglerne for, hvad du må dele, står i Forstå AI-lektionen "Vurdér, hvad du må indsætte".
  - **Brug kommentarer.** Sæt en kommentar på et bestemt sted, og bed Claude rette netop dér. Så ændres resten ikke.
  - **Sig, når AI har skrevet et afsnit.** Kollegerne skal vide, hvad de skal læse ekstra grundigt.

  Du kan hente dokumentet som Word, PDF eller Markdown, når det er færdigt.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: Skrivefeltet med tre færdige beskeder, dokumentet ved siden af samtalen, Del med invitation og adgang, kommentarfeltet i dokumentet, samtalen.
- Miwas indledning: Kim og Peter fra kundeservice skal skrive Nordlys' plan for kundeinfo i julesæsonen sammen.
- Hjælp: hint efter 2 fejlklik, ingen markering
- Trin:
  1. instruktion: Bed Claude om et notat som dokument. Vælg beskeden. | mål: "Lav et dokument med vores plan for kundeinfo i julesæsonen ud fra referatet fra driftsmødet i uge 40." | kvittering: Dokumentet åbner ved siden af samtalen. Det er privat, til du deler det. | fejlklik: "Skriv planen her i chatten": Så bliver det et svar i samtalen, ikke et dokument, andre kan skrive i. | hint: Vælg den besked, der beder om et dokument.
  2. instruktion: Del dokumentet med Peter. | mål: Del | kvittering: Delingen er åben. | fejlklik: Hent: Det giver dig en fil. Peter skal skrive med i dokumentet. | hint: Knappen hedder det samme som det, du vil gøre.
  3. instruktion: Vælg, hvem der får adgang. | mål: Peter Skov, inviteret med navn | kvittering: Kun Peter og du kan se dokumentet. | fejlklik: Alle med linket: Så kan alle, der får linket, se det. Planen er intern. | hint: Vælg den mulighed, hvor du bestemmer, hvem der kan se det.
  4. instruktion: Afsnittet om cut-off er uklart. Sæt en kommentar på det. | mål: Afsnittet om cut-off → Kommentér | kvittering: Kommentaren sidder på afsnittet. | fejlklik: Overskriften: Kommentaren skal sidde på det afsnit, der skal rettes. | hint: Find afsnittet, der handler om, hvornår kunderne skal bestille.
  5. instruktion: Bed Claude rette netop det sted. Vælg teksten til kommentaren. | mål: "Skriv tydeligt, at cut-off er kl. 13:00 i uge 47–51, og at kunderne varsles senest 2. november." | kvittering: Claude retter kun afsnittet. Resten af dokumentet er uændret. | fejlklik: "Skriv det hele om": Så ændres også det, Peter allerede har godkendt. | hint: Vælg den tekst, der kun handler om afsnittet.
- Miwas afrunding: Dokumentet er delt med én kollega, og Claude rettede ét sted. Sådan skriver I sammen.

## Miwas afrunding
Privat først, delt med navn, rettet med kommentarer. Det var sidste lektion om artefakter. Næste gang deler du et helt projekt.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvordan dokumenter deles, hvem man kan dele med på hvert abonnement, og hvordan kommentarer sættes. Knapnavnet Del er set på samtaler, ikke på dokumenter: TJEK.
- Kilde til fakta: `specifikationer/claude.md` 4.1; UI-tjek 14. december 2026 (`claude-3.1.4-del-session-desktop.jpg`: Del, Kun inviterede personer, Kopiér link); Nordlys-filen `moedereferat-driftsmoede-uge-40.md` (cut-off kl. 13:00 i uge 47–51, varsling senest 2. november).

---

# Lektion 4.2: Del et projekt med teamet

- id: claude-4-2
- Modul: 4 · Samarbejde
- Niveau: 3
- Læringsmål (én sætning): Du kan dele et projekt, ved, hvad kollegerne får adgang til, og fjerner det, du ikke må se, før du deler.
- Rytme: kort
- Plankrav (abonnement): Team og Enterprise. TJEK
- Status: Projektets filer og instruktioner ligger på fanen Kontekst, og chats i et projekt hedder tråde (set i desktop-appen 14. december 2026). TJEK, det meste: hvordan deling af projekter virker i dag, hvad kollegerne kan se, om dine egne tråde i projektet kan ses af andre, og hvor knappen til at dele ligger.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026
- Måltype: Betjening
- Hjælp: Støttet
- Kæde: Projekter

## Miwas indledning
- Med kontekst: Husker du Saml arbejdet i et projekt, {fornavn}? Du lavede et projekt til klager fra Bølgegrøn Kaffe. Nu skal Peter fra kundeservice arbejde i det samme projekt.
- Fallback: Husker du Saml arbejdet i et projekt? Du lavede et projekt til klager fra Bølgegrøn Kaffe. Nu skal en kollega arbejde i det samme projekt.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Et delt projekt er et projekt, flere arbejder i, med de samme filer og de samme instruktioner.

  Brug det til en kunde eller en opgave, teamet deler. Så svarer Claude ens, uanset hvem der spørger, og ingen skal lægge filerne ind igen. En opgave, kun du arbejder på, skal ikke deles.

  - **Det følger med:** Projektets filer og instruktioner. Dem finder du på fanen **Kontekst** i projektet.
  - **Dine tråde:** Chats i et projekt hedder nu tråde. Om kollegerne kan se dine tråde, afhænger af jeres opsætning. Gå ud fra, at de kan, indtil du har tjekket det.
  - **Tjek filerne først.** Må alle, du deler med, se alle filerne? Et udkast til nye priser eller en lønoversigt hører ikke hjemme i et projekt, hele teamet har adgang til. Fjern den, før du deler.
  - **Del med dem, der skal bruge det.** Ikke med hele virksomheden, fordi det er nemmest.

  Deling af projekter kræver Team eller Enterprise. Du øver i øvelseskopien, så du kan tage lektionen på alle abonnementer.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: Sidemenuen med Projekter, projektet "Klager, Bølgegrøn Kaffe" med fanerne Tråde og Kontekst, filerne i projektet, delingsvinduet med teamets navne.
- Miwas indledning: Peter skal arbejde i Kims projekt om Bølgegrøn Kaffe. Tjek det, før du deler.
- Hjælp: hint efter 2 fejlklik, ingen markering
- Trin:
  1. instruktion: Åbn projektet om klager fra Bølgegrøn Kaffe. | mål: Projekter → Klager, Bølgegrøn Kaffe | kvittering: Projektet er åbent. | fejlklik: Dit bibliotek: Der ligger dine artefakter. Projektet ligger under Projekter. | hint: Du lavede det i Saml arbejdet i et projekt.
  2. instruktion: Se, hvilke filer der ligger i projektet. | mål: Fanen Kontekst | kvittering: Her ligger instruktionerne og filerne. Det er det, Peter får adgang til. | fejlklik: Tråde: Det er samtalerne i projektet. Filerne ligger et andet sted. | hint: Filerne og instruktionerne ligger på den anden fane.
  3. instruktion: Én fil må teamet ikke se endnu. Find den. | mål: Prisliste 2027 udkast | kvittering: Rigtigt. Den er et fortroligt udkast og hører ikke hjemme i et delt projekt. | fejlklik: FAQ kundeservice: Den er lavet til kundeservice. Peter må gerne se den. | hint: Se efter den fil, der er et udkast, og som ikke er besluttet endnu.
  4. instruktion: Fjern filen fra projektet. | mål: Filens menu → Fjern | kvittering: Filen er fjernet fra projektet. | fejlklik: Download: Så har du filen, men den ligger stadig i projektet. | hint: Åbn menuen ved filen.
  5. instruktion: Del projektet med Peter. | mål: Del → Peter Skov | kvittering: Peter kan nu bruge projektets filer og instruktioner. | fejlklik: Hele organisationen: Kun Peter skal bruge projektet. | hint: Vælg kun den kollega, der skal bruge det.
- Miwas afrunding: Du tjekkede filerne, fjernede den fortrolige og delte med én kollega.

## Miwas afrunding
Tjek filerne, fjern det fortrolige, og del med dem, der skal bruge det. Næste gang deler du en arbejdsgang: din skill.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Næsten alt om deling af projekter er TJEK. Fanerne Tråde og Kontekst er set i desktop-appen. Trin 4 og 5 er skrevet uden kendte knapnavne.
- Kilde til fakta: `specifikationer/claude.md` 4.2; UI-tjek 14. december 2026 (`claude-3.1.3-traade-kontekst-desktop.jpg`); Nordlys-filen `prisliste-2027-udkast.csv` er mærket fortrolig i `files.json`.

---

# Lektion 4.3: Del en skill med kolleger

- id: claude-4-3
- Modul: 4 · Samarbejde
- Niveau: 3
- Læringsmål (én sætning): Du kan dele en skill og skrive tre linjer, der fortæller kollegerne, hvad den kan, hvad den skal have, og hvad den ikke kan.
- Rytme: standard
- Plankrav (abonnement): Team og Enterprise. TJEK
- Status: På Team og Enterprise kan man dele et plugin, man selv har lavet, med bestemte personer eller hele organisationen (Anthropics hjælpesider, set 14. december 2026). TJEK: hvordan man deler en enkelt skill, og om det kræver, at den ligger i et plugin.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026
- Måltype: Formulering
- Hjælp: Selv
- Kæde: Skills

## Miwas indledning
- Med kontekst: Husker du Brug en skill, {fornavn}? Din skill svarer på klager, som du vil have det. Nu skal kollegerne bruge den, og de skal vide, hvad den kan.
- Fallback: Husker du Brug en skill? Din skill svarer på klager, som du vil have det. Nu skal kollegerne bruge den, og de skal vide, hvad den kan.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Når du deler en skill, giver du kollegerne din arbejdsgang. Så løser alle opgaven på samme måde, med samme trin og samme resultat.

  Del en skill, når hele teamet har opgaven. Har kun du den, er der ingen grund til at dele.

  Før du deler:

  - **Tjek, at der ikke står kundenavne eller fortrolige tal i den.** En skill, der virker for én kunde, er ikke færdig. Den skal virke for alle.
  - **Tjek, hvem du deler med.** De kolleger, der har opgaven, ikke hele virksomheden.

  Skriv så tre linjer til kollegerne. Uden dem ved de ikke, hvornår de skal bruge den, eller hvorfor den gør, som den gør.

  - **Hvad den er til:** "Svarer på klager over forsinkede leverancer fra erhvervskunder."
  - **Hvad den skal have:** "Kundens mail og ordrenummeret."
  - **Hvad den ikke kan:** "Den giver ikke kompensation. Det beslutter du eller din leder."

  På Team og Enterprise kan du dele det, du selv har lavet, med bestemte personer eller hele organisationen. Det kræver en arbejdskonto. Du skriver de tre linjer her, så du kan tage lektionen på alle abonnementer.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: ingen hints (Hjælp: Selv). Efter to forsøg kan brugeren se hint 3 som løsning.
- Opgave, egen opgave (med pladsholdere): Tag den skill, du byggede i Byg din første skill, eller en skill til {opgave_1}. Skriv de tre linjer til kollegerne: hvad den er til, hvad den skal have, og hvad den ikke kan. Skriv ikke kundenavne eller fortrolige tal.
- Opgave, egen opgave (fallback): Tag den skill, du byggede i Byg din første skill, eller en opgave, hele dit team løser. Skriv de tre linjer til kollegerne: hvad den er til, hvad den skal have, og hvad den ikke kan. Skriv ikke kundenavne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim deler sin skill til svar på klager fra erhvervskunder, den han byggede efter klagen fra Bølgegrøn Kaffe, med Peter og resten af kundeservice. Skriv de tre linjer.
- Opgave, rollevariant salg: Du deler en skill, der skriver opfølgningsmails efter kundemøder. Skriv de tre linjer til salgsteamet.
- Opgave, rollevariant marketing: Du deler en skill, der laver tre udgaver af et LinkedIn-opslag i jeres tone. Skriv de tre linjer til marketingteamet.
- Opgave, rollevariant økonomi: Du deler en skill, der forklarer afvigelser i et budget. Skriv de tre linjer til økonomiteamet.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen filer.
- Kriterier:
  1. id: formaal | beskrivelse: Siger, hvad skillen er til.
  2. id: input | beskrivelse: Siger, hvad skillen skal have for at virke.
  3. id: graense | beskrivelse: Siger, hvad skillen ikke kan eller ikke må bruges til.
- Hint 1: Forestil dig en ny kollega, der aldrig har set skillen. Hvad skal hun vide for at bruge den rigtigt?
- Hint 2: Tjek, at du har alle tre: til, skal have, kan ikke.
- Hint 3 (eksempel på god løsning): "Til: Svarer på klager over forsinkede leverancer fra erhvervskunder i vores tone. Skal have: kundens mail og ordrenummeret. Kan ikke: give kompensation eller love nye leveringsdatoer. Det beslutter du eller din leder."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Den er god til klager. Prøv den."

## Miwas afrunding
Tre linjer, og kollegerne ved, hvornår de skal bruge din skill. Næste gang tester du den på rigtige opgaver, så den holder, når andre bruger den.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvordan man deler en skill, og om den skal ligge i et plugin for at kunne deles.
- Kilde til fakta: `specifikationer/claude.md` 4.3 (Anthropics hjælpesider om deling af plugins, set 14. december 2026).
