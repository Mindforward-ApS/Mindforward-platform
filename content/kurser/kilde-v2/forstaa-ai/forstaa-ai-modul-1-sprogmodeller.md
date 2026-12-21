# Forstå AI · Modul 1: Sprogmodeller

*Forstå, hvad du taler med, og hvad den er god til.*

Ny udgave 15. december 2026 efter `lektionsskabelon.md`, formatreglerne og pensumkortet. Bygger på de korrekturlæste lektioner i `kilde/forstaa-ai/`. Niveau 1: Alle lektioner har en forklaringsvideo (animation). Sprog, historie og øvelser er flettet ind fra den redigerede udgave af 21. december 2026; struktur, id'er, knapnavne, klik selv-trin og videomanuskripter er uændrede.

| Lektion | Måltype | Hjælp | Format | Rytme | Tid |
| --- | --- | --- | --- | --- | --- |
| 1.1 Forstå, hvad en sprogmodel gør | Formulering | Vist | Video → Tekstfelt → Quiz | standard | 10 min. |
| 1.2 Vælg opgaver, AI er god til | Dømmekraft | Vist | Video → Let øvelse → Quiz | kort | 7 min. |
| 1.3 Vælg det værktøj, der passer dig | Dømmekraft | Vist | Video → Let øvelse → Quiz | kort | 7 min. |

Bemærk: Hver øvelse har tre ekstra felter, "Opgave, rollevariant", for salg, marketing og økonomi. De står ikke i skabelonen. Har brugeren valgt en af de tre roller og vil bruge et eksempel i stedet for en egen opgave, vises rollevarianten i stedet for sagen om Bølgegrøn Kaffe. Forstå AI nævner ingen knapper og har derfor ingen klik selv.

## Afvigelser og spørgsmål

1. Flettet 21. december 2026: Miwas indledninger og afrundinger, opgavetekster, rollevarianter og hints kommer fra den redigerede udgave. Alle tre SE-tekster følger stadig videomanuskripterne; de har kun fået en sætning eller to af historien. Ikke taget med: den redigerede udgaves SE-tekster (spamfilter, maskinlæring, generativ AI og "Jeg drikker en kop …"), fordi de er skrevet til lektioner uden video og ikke følger manuskripterne. Heller ikke rådet i 1.3 om at tage en opdigtet sag med til den ansvarlige som det første, fordi quizzen bygger på "start med det, der ligger tættest på det, I bruger i forvejen". Materiale, kriterier og facit er uændrede.

---

# Lektion 1.1: Forstå, hvad en sprogmodel gør

- id: forstaa-ai-1-1
- Modul: 1 · Sprogmodeller
- Niveau: 1
- Måltype: Formulering
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan forklare, at en sprogmodel forudsiger tekst, og kan nævne mindst to ting, den derfor tager fejl af.
- Rytme: standard
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-llm-01`, som er godkendt i den gamle form. TJEK: at pointen holder, når brugerens egen AI søger på nettet eller i brugerens filer.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Hej {fornavn}. Du vil gerne have hjælp til at svare en kunde, og AI har et udkast klar på få sekunder. Men hvad er det egentlig, der svarer dig? Det skal du vide, før du bruger AI som {rolle}. Det tager ti minutter og sparer dig for de fleste fejl.
- Fallback: Du vil gerne have hjælp til at svare en kunde, og AI har et udkast klar på få sekunder. Men hvad er det egentlig, der svarer dig? Det skal du vide, før du bruger AI i dit arbejde. Det tager ti minutter og sparer dig for de fleste fejl.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): En sprogmodel er det, der svarer dig i ChatGPT, Claude og Copilot. Den er trænet på enorme mængder tekst og skriver svaret ved at gætte det næste ord, ord for ord.

  Den er god til at skrive, omformulere og forklare almindelige ting. Den er ikke en database, så den er ikke til at slå fakta op i.

  Den skriver det, der lyder rigtigt. Det er værd at huske, når en kunde spørger om en pris. Modellen tager nemlig fejl på fire måder:

  - **Den finder på.** Mangler den viden, fylder den hullet med noget, der lyder rigtigt: en pris, en paragraf eller et navn.
  - **Den regner forkert.** Den skriver tal, som den skriver ord. Selv simple regnestykker kan gå galt.
  - **Den har forældet viden.** Den er trænet frem til en bestemt dato og kender ikke jeres nye prisliste eller gårsdagens nyheder.
  - **Den lyder sikker.** Et forkert svar er skrevet lige så overbevisende som et rigtigt.

  Stil det samme spørgsmål to gange, og du får to forskellige svar. Modellen vælger ord med lidt tilfældighed. Til idéer og tekst er det en fordel: To forskellige emnelinjer kan begge være gode. Til tal og fakta er det et advarselstegn.

  Det hjælper meget, hvis modellen har noget at bygge på:

  - **Kun modellen.** God til at skrive, omformulere og forklare almindelige ting. Kender ikke jeres priser, kunder eller aftaler.
  - **Med nettet eller dine filer.** Kan bygge svaret på en kilde, du kan tjekke. Den kan stadig læse forkert, så du tjekker selv.
- Video, titel: Sådan gætter en sprogmodel
- Video, længde: 1:40
- Video, manuskript:
  1. Animation: En halv sætning står på en hvid flade: "Tak for din mail. Vi beklager ..." En blinkende markør står efter sidste ord.
     Speak: "Når du skriver til ChatGPT, Claude eller Copilot, er det en sprogmodel, der svarer. Den har læst enorme mængder tekst."
  2. Animation: Tre mulige næste ord dukker op med en søjle under hvert: "forsinkelsen" (høj søjle), "ulejligheden" (mellem) og "fejlen" (lav). Det høje ord glider ind i sætningen, og tre nye ord dukker op.
     Speak: "Den gætter, hvilket ord der passer bedst som det næste. Så det næste igen. Ord for ord, til svaret er færdigt."
  3. Animation: En arkivskuffe med mærket "Database" toner frem og streges over.
     Speak: "Den slår ikke noget op. Den skriver det, der lyder rigtigt. Som regel er det også rigtigt. Men ikke altid."
  4. Animation: Fire kort vendes ét ad gangen: "Finder på", "Regner forkert", "Forældet viden", "Lyder sikker".
     Speak: "Derfor tager den fejl på fire måder. Mangler den viden, finder den på. Den regner, som den skriver, så tal kan gå galt. Den kender kun verden frem til en bestemt dato. Og et forkert svar lyder lige så sikkert som et rigtigt."
  5. Animation: Det samme spørgsmål sendes to gange. To forskellige svar glider frem side om side, og tallene i dem lyser op.
     Speak: "Stil det samme spørgsmål to gange, og du får to forskellige svar. Til idéer er det godt. Til tal og fakta er det et advarselstegn."
  6. Animation: Et dokument og en globus lægges ved siden af modellen. Svaret får små kildemærker i margenen.
     Speak: "Har modellen adgang til nettet eller dine filer, kan den bygge svaret på en kilde, du kan tjekke. Den kan stadig læse forkert. Så du tjekker selv."
  7. Animation: Spørgsmålet fra trin 5 står alene på fladen.
     Speak: "Nu skal du se det med egne øjne. Stil det samme spørgsmål to gange, og se, hvad der ændrer sig."

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Vælg et spørgsmål om noget, du kender rigtig godt fra dit arbejde som {rolle}, fx om {opgave_1}. Stil det ordret to gange uden navne og fortrolige tal. Er svarene ens, så prøv med et nyt spørgsmål to gange. Skriv så til mig, hvad der ændrede sig mellem de to svar, og find én ting, der er forkert, forældet eller umulig at vide ud fra din besked.
- Opgave, egen opgave (fallback): Vælg et spørgsmål om dit arbejde, som du selv kender svaret på. Stil det ordret to gange uden navne og fortrolige tal. Er svarene ens, så prøv med et nyt spørgsmål to gange. Skriv så til mig, hvad der ændrede sig mellem de to svar, og find én ting, der er forkert, forældet eller umulig at vide ud fra din besked.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Du er Kim Lund, kunde- og salgskoordinator hos Nordlys Logistik. En kunde spørger, hvad det koster at have en palle stående på lager i en uge. Stil AI præcis det samme spørgsmål om Nordlys' pris to gange uden at give den prislisten. Skriv, hvad der ændrede sig, og hvad svaret ikke kan vide.
- Opgave, rollevariant salg: Spørg AI, hvilken rabat Nordlys Logistik plejer at give nye kunder. Gentag spørgsmålet ordret. Skriv, hvad der ændrede sig i svarene, og hvad AI ikke kan vide.
- Opgave, rollevariant marketing: Bed AI foreslå en emnelinje til Nordlys' nyhedsbrev om julesæsonen og nævne den sidste frist for at bestille. Giv ingen dato. Gentag din besked ordret. Skriv, hvad der ændrede sig i de to forslag, hvor det er et problem, og hvor det ikke er.
- Opgave, rollevariant økonomi: Spørg AI, hvad Nordlys Logistik omsatte for i tredje kvartal. Gentag spørgsmålet ordret. Skriv, hvad der ændrede sig i svarene, og hvad AI ikke kan vide.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen filer. Brugeren stiller spørgsmålet i sin egen AI. Modellen kender ikke Nordlys' tal, og det er pointen.
- Kriterier:
  1. id: samme_spoergsmaal | beskrivelse: Stiller det samme spørgsmål to gange.
  2. id: forskel | beskrivelse: Beskriver mindst én konkret forskel mellem de to svar.
  3. id: svaghed | beskrivelse: Peger på mindst én ting i svarene, der er forkert, forældet eller noget, modellen ikke kan vide.
- Hint 1: Vælg noget, hvor du selv kender det rigtige svar. Ellers kan du ikke se fejlene. Er de to svar ens, så prøv igen med et andet spørgsmål.
- Hint 2: Kig efter tal, navne og datoer i de to svar. Er de ens? Og hvor skulle AI have oplysningerne fra?
- Hint 3 (eksempel på god løsning): Jeg spurgte to gange: "Hvad koster det at have en palle stående på lager i en uge hos Nordlys Logistik?" Første svar gav et spænd fra 25 til 40 kr. Det andet lød på omkring 30 kr. Ingen af svarene viser, hvad Nordlys faktisk tager. Jeg har jo ikke givet AI prislisten, så den gætter på et tal, der lyder rimeligt.
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: Stiller ét spørgsmål og skriver: "Svaret var fint."

## Miwas afrunding
To forskellige emnelinjer kan begge være gode. To forskellige priser for præcis den samme ydelse får dig nok til at standse op. Nu ved du hvorfor. Næste gang finder du de opgaver, hvor forskellen ikke gør noget.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet om knapper. Hvis værktøjerne begynder at søge på nettet som standard, skal afsnittet om "kun modellen" og trin 6 i videoen skrives om.
- Kilde til fakta: `core-llm-01` i repoet. Eksemplet med lagerprisen kommer derfra; Nordlys' gældende pris er 32 kr. pr. palle pr. uge.

---

# Lektion 1.2: Vælg opgaver, AI er god til

- id: forstaa-ai-1-2
- Modul: 1 · Sprogmodeller
- Niveau: 1
- Måltype: Dømmekraft
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan vurdere, om en opgave egner sig til AI, ud fra om svaret kan tjekkes, hvad en fejl koster, og om AI har den viden, opgaven kræver.
- Rytme: kort
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Ny lektion fra 8. december 2026. Ingen TJEK.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Du nævnte {opgave_1}, {opgave_2} og {opgave_3}. Hvis du fik en ekstra hånd i morgen tidlig, hvad ville du så give videre først? Nogle af opgaverne er oplagte til AI, andre er ikke. Her får du tre spørgsmål, der afgør det.
- Fallback: Tænk på de tre opgaver, du bruger mest tid på. Hvis du fik en ekstra hånd i morgen tidlig, hvad ville du så give videre først? Nogle af opgaverne er oplagte til AI, andre er ikke. Her får du tre spørgsmål, der afgør det.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): At vælge opgaven er det første, du gør, før du bruger AI. Det handler om at finde ud af, hvor meget af arbejdet AI skal lave, og hvor meget du selv skal lave.

  Det er til at bruge AI dér, hvor den sparer dig tid, og lade være dér, hvor en fejl bliver dyr. AI er nemlig ikke lige god til alt.

  Stil tre spørgsmål, før du giver en opgave videre:

  - **Kan du tjekke svaret?** Et udkast til en mail kan du læse igennem på et minut. En juridisk vurdering kan du ikke tjekke, hvis du ikke selv er jurist.
  - **Hvad koster en fejl?** En kedelig emnelinje koster ingenting. Et forkert beløb i et tilbud koster penge og tillid.
  - **Har AI det, opgaven kræver?** Den kan skrive om logistik generelt. Den kender ikke jeres kunde, medmindre du fortæller den om kunden.

  Svarene giver tre slags opgaver:

  - **AI laver udkastet, du retter.** Mails, referater, opsummeringer, idéer, første udkast til næsten alt.
  - **I løser den sammen.** Analyser, planer og svære svar. Du kommer med viden og dømmekraft, AI med struktur og fart.
  - **Du løser den selv.** Beslutninger om mennesker, løfter til kunder og alt, hvor du ikke kan se, om svaret er rigtigt.

  En tommelfingerregel: Jo sværere svaret er at tjekke, og jo dyrere en fejl er, jo mere af arbejdet skal du selv lave.

  Er du i tvivl, så gør opgaven mindre. Kim Lund hos Nordlys Logistik kan sagtens tjekke en oversigt over kundens spørgsmål, selv om en kollega skal vurdere kontrakten.
- Video, titel: Tre spørgsmål, før AI får opgaven
- Video, længde: 1:30
- Video, manuskript:
  1. Animation: En stak opgavekort fra en arbejdsuge ligger på et bord: "Mail til kunde", "Referat", "Kontrakt", "Tilbud", "Emnelinje".
     Speak: "Din uge er fuld af opgaver. Nogle af dem kan AI tage. Andre skal du selv løse. Tre spørgsmål afgør det."
  2. Animation: Et forstørrelsesglas glider hen over kortet "Mail til kunde" og bliver grønt. Over kortet "Kontrakt" bliver det rødt.
     Speak: "Første spørgsmål: Kan du tjekke svaret? En mail læser du igennem på et minut. En juridisk vurdering kan du ikke tjekke, hvis du ikke er jurist."
  3. Animation: En vægt. På den ene skål ligger "Kedelig emnelinje", som næsten intet vejer. På den anden ligger "Forkert beløb i tilbud", som trykker skålen helt ned.
     Speak: "Andet spørgsmål: Hvad koster en fejl? En kedelig emnelinje koster ingenting. Et forkert beløb i et tilbud koster penge og tillid."
  4. Animation: En tom taleboble med teksten "Kunden?" over modellen. Et kort med kundens oplysninger skubbes ind, og boblen fyldes.
     Speak: "Tredje spørgsmål: Har AI det, opgaven kræver? Den kender ikke jeres kunde, før du fortæller den om kunden."
  5. Animation: Kortene sorteres i tre bunker med overskrifterne "AI laver udkastet", "I løser den sammen" og "Du løser den selv".
     Speak: "Så får du tre bunker. AI laver udkastet, og du retter. I løser den sammen. Eller du løser den selv."
  6. Animation: En skyder fra "let at tjekke, billig fejl" til "svær at tjekke, dyr fejl". Jo længere den går, jo mindre bliver AI-ikonet, og jo større bliver person-ikonet.
     Speak: "Jo sværere svaret er at tjekke, og jo dyrere en fejl er, jo mere skal du selv lave. Nu skal du prøve at sortere."

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Her er tre opgaver fra en arbejdsuge. Hvilken ville du give AI først? Begrund dit valg i én sætning. Skriv så, hvilken af dine egne opgaver, {opgave_1}, {opgave_2} eller {opgave_3}, der minder mest om den.
- Opgave, egen opgave (fallback): Her er tre opgaver fra en arbejdsuge. Hvilken ville du give AI først? Begrund dit valg i én sætning, og nævn en lignende opgave fra din egen arbejdsuge.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Du er Kim Lund hos Nordlys Logistik. Bølgegrøn Kaffe har klaget over tre forsinkede leverancer, og her er tre opgaver fra sagen. Hvilken ville du give AI først? Begrund dit valg i én sætning.
- Opgave, rollevariant salg: Samme materiale. Det er tre opgaver med den samme kunde, så de handler allerede om salg og kundekontakt. Vælg den, du først vil give AI, og begrund dit valg i én sætning.
- Opgave, rollevariant marketing: A: Skriv ti forslag til emnelinjer til nyhedsbrevet. B: Afgør, om et kundecitat må bruges i en annonce. C: Beslut, hvilken af to kampagner der skal have hele budgettet. Vælg A, B eller C, og begrund dit valg i én sætning.
- Opgave, rollevariant økonomi: A: Skriv en forklaring i almindeligt sprog på en afvigelse, du selv har regnet ud. B: Afgør, om en udgift er fradragsberettiget. C: Godkend en kreditnota til en kunde. Vælg A, B eller C, og begrund dit valg i én sætning.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): A: Skriv et udkast til svar på en klage over tre forsinkede leverancer, ud fra de fakta, du selv giver. B: Afgør, om kunden skal have kompensation. C: Vurdér, om en klausul i kontrakten kan holde i retten.
- Kriterier:
  1. id: valg | beskrivelse: Vælger den opgave, hvor svaret er let at tjekke, og en fejl er billig.
  2. id: begrundelse | beskrivelse: Begrunder valget med mindst ét af de tre spørgsmål: kan det tjekkes, hvad koster en fejl, har AI den nødvendige viden.
  3. id: egen_opgave | beskrivelse: Nævner en opgave fra eget arbejde af samme slags. (Gælder kun varianten med egen opgave.)
- Hint 1: Hvilken af de tre opgaver kan du selv læse igennem og rette, før resultatet bliver brugt?
- Hint 2: Skeln mellem at skrive et udkast og at træffe en beslutning. To af opgaverne er en beslutning eller en vurdering, du ikke kan tjekke i et udkast. Den tredje er et udkast.
- Hint 3 (eksempel på god løsning): "A. Jeg giver selv fakta, og jeg kan læse udkastet igennem, før det sendes. B er en beslutning om penge, og C kan jeg ikke tjekke selv. Hos mig ligner det mest at svare på spørgsmål om leveringstider."
- Facit (kun lette typer): A. B er en beslutning, et menneske skal træffe. C kræver en jurist. I rollevarianterne er det også A.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "C, for AI ved meget om jura."

## Miwas afrunding
Du har valgt, hvad du vil bede om hjælp til. Inden du kopierer en mail ind i en chat, er der én ting mere at finde ud af: Hvilken konto er du logget ind på? Næste gang ser du, hvilket værktøj der passer til dig og din arbejdsplads.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet om knapper. De tre spørgsmål holder, også når modellerne bliver bedre.
- Kilde til fakta: Opdelingen bygger på Anthropics AI Fluency-kursus (at vælge, hvad AI skal lave) og Andrew Ngs AI for Everyone (hvad AI kan og ikke kan). Formuleringen er vores egen.

---

# Lektion 1.3: Vælg det værktøj, der passer dig

- id: forstaa-ai-1-3
- Modul: 1 · Sprogmodeller
- Niveau: 1
- Måltype: Dømmekraft
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan vælge mellem ChatGPT, Claude og Copilot ud fra, hvad virksomheden har godkendt, og hvor filerne ligger, og ved, hvorfor en privat konto ikke er en arbejdskonto.
- Rytme: kort
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: TJEK ved hver udgivelse: alt om, hvad de tre værktøjer kan, og hvad der kræver opsætning. Ikke tjekket samlet mod leverandørernes sider.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Du har valgt en opgave, {fornavn}. På telefonen ligger en app, du kender godt. På arbejdet har du adgang til et andet værktøj. Hvilket åbner du, når det gælder en kundemail? De fleste spørger, om ChatGPT, Claude eller Copilot er bedst. Det rigtige spørgsmål er, hvilken du må bruge, og hvor dine filer ligger.
- Fallback: Du har valgt en opgave. På telefonen ligger en app, du kender godt. På arbejdet har du adgang til et andet værktøj. Hvilket åbner du, når det gælder en kundemail? De fleste spørger, om ChatGPT, Claude eller Copilot er bedst. Det rigtige spørgsmål er, hvilken du må bruge, og hvor dine filer ligger.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): ChatGPT, Claude og Copilot er tre AI-værktøjer, der bygger på hver sin sprogmodel. De kan stort set det samme: skrive, opsummere, analysere filer, søge på nettet og løse opgaver i flere trin.

  At vælge værktøj handler om, hvad du må bruge til dit arbejde, og hvor det passer ind i din dag. Forskellen i kvalitet skifter fra måned til måned, så vælg ikke efter, hvem der er bedst i dag.

  Tjek tre ting:

  - **Hvad har jeres virksomhed godkendt?** Det er det vigtigste. Arbejdsdata hører kun hjemme i det værktøj, virksomheden har en aftale om. Står det ikke i jeres AI-politik, så spørg din leder eller IT. Det er lettere at få et klart svar på "Må jeg bruge det til en klage som denne?" end på "Må jeg bruge AI?"
  - **Hvor ligger dine filer og mails?** Arbejder I i Word, Excel, Outlook og Teams, sidder Copilot allerede dér. ChatGPT og Claude kan forbindes til mail, kalender og filer, men det skal sættes op.
  - **Hvad skal du mest bruge det til?** Det meste kan alle tre. Se i hvert værktøjs forløb, hvad det er særlig godt til.

  En privat konto er ikke en arbejdskonto. Med en privat konto gælder dine egne indstillinger, og virksomheden har ingen aftale med leverandøren om jeres data. Med en arbejdskonto har virksomheden aftalen, og IT bestemmer indstillingerne. Kundedata og fortrolige tal hører kun hjemme på arbejdskontoen.

  Har I ikke valgt et værktøj endnu, så start med det, der ligger tættest på det, I bruger i forvejen.
- Video, titel: Det rigtige spørgsmål er ikke, hvilken der er bedst
- Video, længde: 1:30
- Video, manuskript:
  1. Animation: Tre ens kasser står side om side med navnene ChatGPT, Claude og Copilot som almindelig tekst (ingen logoer). Ud af hver kommer de samme fire små ikoner: tekst, opsummering, fil og globus.
     Speak: "ChatGPT, Claude og Copilot kan stort set det samme. De skriver, opsummerer, læser filer og søger på nettet."
  2. Animation: En rangliste over de tre bytter plads tre gange, mens en kalender bladrer måned for måned.
     Speak: "Hvem der er bedst, skifter fra måned til måned. Derfor skal du ikke vælge efter det."
  3. Animation: En hængelås med teksten "Godkendt" lægger sig over den ene kasse.
     Speak: "Spørg i stedet: Hvad har din virksomhed godkendt? Arbejdsdata hører kun hjemme i det værktøj, I har en aftale om. Står det ikke i jeres AI-politik, så spørg din leder eller IT."
  4. Animation: Mapper og mails flyver ind i en af kasserne.
     Speak: "Spørg så: Hvor ligger dine filer og mails? Arbejder I i Microsofts programmer, sidder Copilot allerede dér. De andre kan forbindes, men det skal sættes op."
  5. Animation: To skriveborde. Det ene har et hus-ikon, det andet et kontor-ikon. En kundemappe flyttes fra huset og over på kontoret.
     Speak: "Og husk: En privat konto er ikke en arbejdskonto. På den private har virksomheden ingen aftale om jeres data. Kundedata og fortrolige tal hører kun hjemme på arbejdskontoen."
  6. Animation: Tre små figurer, der hver peger på et værktøj.
     Speak: "Nu møder du tre kolleger, der skal vælge. Find den, der griber det rigtigt an."

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Tre kolleger skal vælge et AI-værktøj. Hvem griber det rigtigt an? Begrund dit valg i én sætning, og fortæl, hvilket værktøj din egen arbejdsplads har godkendt, eller hvem du vil spørge.
- Opgave, egen opgave (fallback): Tre kolleger skal vælge et AI-værktøj. Hvem griber det rigtigt an? Begrund dit valg i én sætning, og fortæl, hvilket værktøj din egen arbejdsplads har godkendt, eller hvem du vil spørge.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Tre kolleger hos Nordlys Logistik skal vælge et AI-værktøj til at svare kunder som Bølgegrøn Kaffe. Hvem griber det rigtigt an? Begrund dit valg i én sætning.
- Opgave, rollevariant salg: Samme materiale. Forestil dig, at kollegerne skal forberede kundemøder ud fra CRM-noter.
- Opgave, rollevariant marketing: Samme materiale. Forestil dig, at kollegerne skal skrive opslag ud fra virksomhedens toneguide.
- Opgave, rollevariant økonomi: Samme materiale. Forestil dig, at kollegerne skal analysere budgettet.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): A: "Jeg bruger den gratis app på min telefon. Den er bedst, og jeg sletter samtalen bagefter." B: "Jeg tjekker AI-politikken. Vi har Copilot på arbejdskontoen, og filerne ligger i forvejen i Microsoft 365, så jeg starter dér." C: "Jeg har læst, at en anden model er bedst lige nu, så jeg opretter en privat betalt konto og bruger den til kundemails."
- Kriterier:
  1. id: valg | beskrivelse: Vælger kollegaen, der går ud fra, hvad virksomheden har godkendt.
  2. id: begrundelse | beskrivelse: Begrunder med godkendelse, arbejdskonto eller hvor filerne ligger, ikke med hvilken model der er bedst.
  3. id: egen_arbejdsplads | beskrivelse: Nævner arbejdspladsens godkendte værktøj eller hvem der skal spørges. (Gælder kun varianten med egen opgave.)
- Hint 1: Læg mærke til, hvem der vil bruge arbejdsdata på en privat konto. Det gør to af de tre.
- Hint 2: Hvem undersøger først, hvad arbejdspladsen faktisk har godkendt?
- Hint 3 (eksempel på god løsning): "B. Hun bruger det værktøj, virksomheden har godkendt, på arbejdskontoen og der, hvor filerne ligger. Hos os er det ChatGPT, vi har fået. Jeg spørger min leder, om det gælder kundedata."
- Facit (kun lette typer): B. A og C bruger private konti til arbejdsdata. At slette samtalen eller betale selv ændrer ikke på det.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "C, for hun bruger den bedste model."

## Miwas afrunding
Nu ved du, hvor du kan begynde, og hvem du kan spørge, hvis du er i tvivl. Til den første besked behøver du kun en opgave, du kender godt. I næste modul skriver du din første gode prompt.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Alt om, hvad værktøjerne kan, og hvad der kræver opsætning. Lektionen nævner med vilje ingen priser eller abonnementsnavne. Videoen viser kun værktøjernes navne som tekst, aldrig logoer.
- Kilde til fakta: Leverandørernes egne sider, læst 6.–8. december 2026 til Claude- og Copilot-strukturerne. Ikke tjekket samlet til denne lektion: TJEK.
