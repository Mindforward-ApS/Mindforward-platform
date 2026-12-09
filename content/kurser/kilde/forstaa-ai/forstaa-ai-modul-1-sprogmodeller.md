# Forstå AI · Modul 1: Sprogmodeller

*Forstå, hvad du taler med, og hvad den er god til.*

Skrevet efter `mindforward-lektionsskabelon.md`, version 1, og Mindforward sprogguide. Udkast, 8. december 2026.

| Lektion | Rytme | Øvelsestype | Tid |
| --- | --- | --- | --- |
| 1.1 Forstå, hvad en sprogmodel gør | standard | fri opgave | 10 min. |
| 1.2 Vælg opgaver, AI er god til | kort | vælg den bedste | 7 min. |
| 1.3 Vælg det værktøj, der passer dig | kort | vælg den bedste | 7 min. |

Bemærk: Hver øvelse har tre ekstra felter, "Opgave, rollevariant", for salg, marketing og økonomi. De står ikke i skabelonen. Har brugeren valgt en af de tre roller og vil bruge et eksempel i stedet for en egen opgave, vises rollevarianten i stedet for sagen om Bølgegrøn Kaffe.

---

# Lektion 1.1: Forstå, hvad en sprogmodel gør

- id: forstaa-1-1
- Modul: 1 · Sprogmodeller
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan forklare, at en sprogmodel forudsiger tekst, og kan nævne mindst to ting, den derfor tager fejl af.
- Rytme: standard
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-llm-01`, som er godkendt i den gamle form. Tjekket 8. december 2026.
- Anslået tid: 10 min.
- Opdateret: 8. december 2026

## Miwas indledning
- Med kontekst: Hej {fornavn}. Før du bruger AI som {rolle}, skal du vide, hvad det er, der svarer dig. Det tager ti minutter og sparer dig for de fleste fejl.
- Fallback: Før du bruger AI i dit arbejde, skal du vide, hvad det er, der svarer dig. Det sparer dig for de fleste fejl.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Bag ChatGPT, Claude og Copilot ligger en sprogmodel. Den er trænet på enorme mængder tekst, og når du skriver til den, gætter den, hvilket ord der passer bedst som det næste. Ord for ord.

  Den slår altså ikke op i en database. Den skriver det, der lyder rigtigt.

  Derfor tager den fejl på fire måder:

  - **Den finder på.** Mangler den viden, fylder den hullet med noget, der lyder rigtigt: en pris, en paragraf eller et navn.
  - **Den regner forkert.** Den skriver tal, som den skriver ord. Selv simple regnestykker kan gå galt.
  - **Den har forældet viden.** Den er trænet frem til en bestemt dato og kender ikke jeres nye prisliste eller gårsdagens nyheder.
  - **Den lyder sikker.** Et forkert svar er skrevet lige så overbevisende som et rigtigt.

  Stil det samme spørgsmål to gange, og du får to forskellige svar. Modellen vælger ord med lidt tilfældighed. Til idéer og tekst er det en fordel. Til tal og fakta er det et advarselstegn.

  Det hjælper meget, hvis modellen har noget at bygge på:

  - **Kun modellen.** God til at skrive, omformulere og forklare almindelige ting. Kender ikke jeres priser, kunder eller aftaler.
  - **Med nettet eller dine filer.** Kan bygge svaret på en kilde, du kan tjekke. Den kan stadig læse forkert, så du tjekker selv.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Stil et spørgsmål om noget, du kender rigtig godt fra dit arbejde som {rolle}, fx noget om {opgave_1}. Stil præcis det samme spørgsmål én gang til. Skriv så til mig, hvad der ændrede sig mellem de to svar, og find én ting, der ikke passer. Skriv ikke navne eller fortrolige tal.
- Opgave, egen opgave (fallback): Stil et spørgsmål om noget, du kender rigtig godt fra dit arbejde. Stil præcis det samme spørgsmål én gang til. Skriv så til mig, hvad der ændrede sig mellem de to svar, og find én ting, der ikke passer. Skriv ikke navne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Du er Kim Lund hos Nordlys Logistik. Spørg, hvad det koster at have en palle stående på lager i en uge hos Nordlys. Stil spørgsmålet én gang til. Skriv, hvad der ændrede sig, og hvad svaret ikke kan vide.
- Opgave, rollevariant salg: Spørg, hvad Nordlys Logistik plejer at give i rabat til nye kunder. Stil spørgsmålet én gang til. Skriv, hvad der ændrede sig, og hvad svaret ikke kan vide.
- Opgave, rollevariant marketing: Bed om en emnelinje til Nordlys' nyhedsbrev om julesæsonen. Bed om den én gang til. Skriv, hvad der ændrede sig, og om det er et problem her.
- Opgave, rollevariant økonomi: Spørg, hvad Nordlys Logistik omsatte for i tredje kvartal. Stil spørgsmålet én gang til. Skriv, hvad der ændrede sig, og hvad svaret ikke kan vide.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen filer. Øvemiljøet må ikke have adgang til Nordlys' filer i denne øvelse, ellers forsvinder pointen. TJEK: at det kan slås fra.
- Kriterier:
  1. id: samme_spoergsmaal | beskrivelse: Stiller det samme spørgsmål to gange.
  2. id: forskel | beskrivelse: Beskriver mindst én konkret forskel mellem de to svar.
  3. id: svaghed | beskrivelse: Peger på mindst én ting i svarene, der er forkert, forældet eller noget, modellen ikke kan vide.
- Hint 1: Vælg noget, hvor du selv kender det rigtige svar. Ellers kan du ikke se fejlene.
- Hint 2: Se efter tal, navne og datoer i de to svar. Er de ens? Og hvor skulle modellen vide dem fra?
- Hint 3 (eksempel på god løsning): "Hvad koster det at have en palle stående på lager i en uge hos Nordlys Logistik?" To gange. Derefter: "Første svar sagde 25–40 kr., andet svar sagde omkring 30 kr. Ingen af dem er vores pris. Modellen kender ikke vores prisliste, så den gætter på et tal, der lyder rimeligt."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: Stiller ét spørgsmål og skriver: "Svaret var fint."

## Miwas afrunding
Nu ved du, hvorfor et svar kan lyde rigtigt og være forkert, og næste gang finder du de opgaver, hvor det ikke gør noget.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet om knapper. Hvis værktøjerne begynder at søge på nettet som standard, skal afsnittet om "kun modellen" skrives om.
- Kilde til fakta: `core-llm-01` i repoet. Eksemplet med lagerprisen kommer derfra; Nordlys' gældende pris er 32 kr. pr. palle pr. uge.

---

# Lektion 1.2: Vælg opgaver, AI er god til

- id: forstaa-1-2
- Modul: 1 · Sprogmodeller
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan vurdere, om en opgave egner sig til AI, ud fra om svaret kan tjekkes, hvad en fejl koster, og om AI har den viden, opgaven kræver.
- Rytme: kort
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Ny lektion. Tilføjet efter gennemgangen af de bedste kurser 8. december 2026.
- Anslået tid: 7 min.
- Opdateret: 8. december 2026

## Miwas indledning
- Med kontekst: Du skrev, at du bruger meget tid på {opgave_1}, {opgave_2} og {opgave_3}. Nogle af dem er oplagte til AI, andre er ikke. Her får du tre spørgsmål, der afgør det.
- Fallback: Nogle af dine opgaver er oplagte til AI, andre er ikke. Her får du tre spørgsmål, der afgør det.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): AI er ikke lige god til alt. Stil tre spørgsmål, før du giver en opgave videre:

  - **Kan du tjekke svaret?** Et udkast til en mail kan du læse igennem på et minut. En juridisk vurdering kan du ikke tjekke, hvis du ikke selv er jurist.
  - **Hvad koster en fejl?** En kedelig emnelinje koster ingenting. Et forkert beløb i et tilbud koster penge og tillid.
  - **Har AI det, opgaven kræver?** Den kan skrive om logistik i almindelighed. Den kender ikke jeres kunde, medmindre du fortæller den om kunden.

  Svarene giver tre slags opgaver:

  - **AI laver udkastet, du retter.** Mails, referater, opsummeringer, idéer, første udkast til næsten alt.
  - **I løser den sammen.** Analyser, planer og svære svar. Du kommer med viden og dømmekraft, AI med struktur og fart.
  - **Du løser den selv.** Beslutninger om mennesker, løfter til kunder og alt, hvor du ikke kan se, om svaret er rigtigt.

  En tommelfingerregel: Jo sværere svaret er at tjekke, og jo dyrere en fejl er, jo mere af arbejdet skal du selv lave.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Her er tre opgaver fra en arbejdsuge. Vælg den, AI skal have først, og skriv én sætning om hvorfor. Skriv så, hvilken af dine egne opgaver, {opgave_1}, {opgave_2} eller {opgave_3}, der ligner den mest.
- Opgave, egen opgave (fallback): Her er tre opgaver fra en arbejdsuge. Vælg den, AI skal have først, og skriv én sætning om hvorfor. Skriv så én opgave fra din egen uge, der ligner den.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Her er tre opgaver fra Kim Lunds uge hos Nordlys Logistik. Vælg den, AI skal have først, og skriv én sætning om hvorfor.
- Opgave, rollevariant salg: Samme materiale. Opgaverne er i forvejen fra salg og kundekontakt.
- Opgave, rollevariant marketing: A: Skriv ti forslag til emnelinjer til nyhedsbrevet. B: Afgør, om et kundecitat må bruges i en annonce. C: Beslut, hvilken af to kampagner der skal have hele budgettet.
- Opgave, rollevariant økonomi: A: Skriv en forklaring i almindeligt sprog på en afvigelse, du selv har regnet ud. B: Afgør, om en udgift er fradragsberettiget. C: Godkend en kreditnota til en kunde.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): A: Skriv et udkast til svar på en klage over tre forsinkede leverancer, ud fra de fakta, du selv giver. B: Afgør, om kunden skal have kompensation. C: Vurdér, om en klausul i kontrakten kan holde i retten.
- Kriterier:
  1. id: valg | beskrivelse: Vælger den opgave, hvor svaret er let at tjekke, og en fejl er billig.
  2. id: begrundelse | beskrivelse: Begrunder valget med mindst ét af de tre spørgsmål: kan det tjekkes, hvad koster en fejl, har AI den nødvendige viden.
  3. id: egen_opgave | beskrivelse: Nævner en opgave fra eget arbejde af samme slags. (Gælder kun varianten med egen opgave.)
- Hint 1: Hvilken af de tre kan du selv læse igennem og rette på et par minutter?
- Hint 2: To af opgaverne er en beslutning eller en vurdering, du ikke kan tjekke i et udkast. Den tredje er et udkast.
- Hint 3 (eksempel på god løsning): "A. Jeg giver selv fakta, og jeg kan læse udkastet igennem, før det sendes. B er en beslutning om penge, og C kan jeg ikke tjekke selv. Hos mig ligner det mest at svare på spørgsmål om leveringstider."
- Facit (kun lette typer): A. B er en beslutning, et menneske skal træffe. C kræver en jurist. I rollevarianterne er det også A.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "C, for AI ved meget om jura."

## Miwas afrunding
Godt valgt. Næste gang ser du, hvilket værktøj der passer til dig og din arbejdsplads.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet om knapper. De tre spørgsmål holder, også når modellerne bliver bedre.
- Kilde til fakta: Opdelingen bygger på Anthropics AI Fluency-kursus (at vælge, hvad AI skal lave) og Andrew Ngs AI for Everyone (hvad AI kan og ikke kan). Formuleringen er vores egen.

---

# Lektion 1.3: Vælg det værktøj, der passer dig

- id: forstaa-1-3
- Modul: 1 · Sprogmodeller
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan vælge mellem ChatGPT, Claude og Copilot ud fra, hvad virksomheden har godkendt, og hvor filerne ligger, og ved, hvorfor en privat konto ikke er en arbejdskonto.
- Rytme: kort
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Ny lektion. Alt om, hvad de tre værktøjer kan, og hvad der følger med hvilket abonnement: TJEK ved hver udgivelse.
- Anslået tid: 7 min.
- Opdateret: 8. december 2026

## Miwas indledning
- Med kontekst: ChatGPT, Claude eller Copilot, {fornavn}? De fleste spørger, hvilken der er bedst. Det rigtige spørgsmål er, hvilken du må bruge, og hvor dine filer ligger.
- Fallback: ChatGPT, Claude eller Copilot? De fleste spørger, hvilken der er bedst. Det rigtige spørgsmål er, hvilken du må bruge, og hvor dine filer ligger.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): De tre værktøjer kan det samme i grundtræk: skrive, opsummere, analysere filer, søge på nettet og løse opgaver i flere trin. Forskellen i kvalitet skifter fra måned til måned. Vælg derfor ikke efter, hvem der er bedst i dag.

  Tjek tre ting:

  - **Hvad har jeres virksomhed godkendt?** Det er det vigtigste. Arbejdsdata hører kun hjemme i det værktøj, virksomheden har en aftale om. Står det ikke i jeres AI-politik, så spørg din leder eller IT.
  - **Hvor ligger dine filer og mails?** Arbejder I i Word, Excel, Outlook og Teams, sidder Copilot allerede dér. ChatGPT og Claude kan forbindes til mail, kalender og filer, men det skal sættes op.
  - **Hvad skal du mest bruge det til?** Det meste kan alle tre. Se i forløbet for hvert værktøj, hvad det er særlig godt til.

  En privat konto er ikke en arbejdskonto. Med en privat konto gælder dine egne indstillinger, og virksomheden har ingen aftale med leverandøren om jeres data. Med en arbejdskonto har virksomheden aftalen, og IT bestemmer indstillingerne. Kundedata og fortrolige tal hører kun hjemme på arbejdskontoen.

  Har I ikke valgt et værktøj endnu, så start med det, der ligger tættest på det, I bruger i forvejen.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Tre kolleger skal vælge værktøj. Vælg den, der griber det rigtigt an, og skriv én sætning om hvorfor. Skriv så, hvilket værktøj din egen arbejdsplads har godkendt, eller hvem du vil spørge.
- Opgave, egen opgave (fallback): Tre kolleger skal vælge værktøj. Vælg den, der griber det rigtigt an, og skriv én sætning om hvorfor. Skriv så, hvilket værktøj din egen arbejdsplads har godkendt, eller hvem du vil spørge.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Tre kolleger hos Nordlys Logistik skal vælge værktøj til at svare kunder som Bølgegrøn Kaffe. Vælg den, der griber det rigtigt an, og skriv én sætning om hvorfor.
- Opgave, rollevariant salg: Samme materiale. Tænk på, at opgaven er at forberede kundemøder ud fra CRM-noter.
- Opgave, rollevariant marketing: Samme materiale. Tænk på, at opgaven er at skrive opslag ud fra virksomhedens toneguide.
- Opgave, rollevariant økonomi: Samme materiale. Tænk på, at opgaven er at analysere budgettet.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): A: "Jeg bruger den gratis app på min telefon. Den er bedst, og jeg sletter samtalen bagefter." B: "Jeg tjekker AI-politikken. Vi har Copilot på arbejdskontoen, og filerne ligger i forvejen i Microsoft 365, så jeg starter dér." C: "Jeg har læst, at en anden model er bedst lige nu, så jeg opretter en privat betalt konto og bruger den til kundemails."
- Kriterier:
  1. id: valg | beskrivelse: Vælger kollegaen, der går ud fra, hvad virksomheden har godkendt.
  2. id: begrundelse | beskrivelse: Begrunder med godkendelse, arbejdskonto eller hvor filerne ligger, ikke med hvilken model der er bedst.
  3. id: egen_arbejdsplads | beskrivelse: Nævner arbejdspladsens godkendte værktøj eller hvem der skal spørges. (Gælder kun varianten med egen opgave.)
- Hint 1: To af de tre bruger en privat konto til arbejdsdata.
- Hint 2: Hvem begynder med at finde ud af, hvad de må?
- Hint 3 (eksempel på god løsning): "B. Hun bruger det værktøj, virksomheden har godkendt, på arbejdskontoen, og dér hvor filerne ligger. Hos os er det ChatGPT, vi har fået. Jeg spørger min leder, om det gælder kundedata."
- Facit (kun lette typer): B. A og C bruger private konti til arbejdsdata. At slette samtalen eller betale selv ændrer ikke på det.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "C, for hun bruger den bedste model."

## Miwas afrunding
Så ved du, hvor du skal starte. I næste modul skriver du din første prompt.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Alt om, hvad værktøjerne kan, og hvad der kræver opsætning. Lektionen nævner med vilje ingen priser eller abonnementsnavne.
- Kilde til fakta: Leverandørernes egne sider, læst 6.–8. december 2026 til Claude- og Copilot-strukturerne. Ikke tjekket samlet til denne lektion: TJEK.
