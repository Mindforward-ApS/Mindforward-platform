# Forstå AI · Modul 1: Hvad er AI?

*En mail lander i din indbakke. Hvem har sorteret den, hvem kan hjælpe dig med at svare, og hvad skal du selv tage stilling til?*

Skrevet efter `mindforward-lektionsskabelon.md`, version 1, og MindForwards sprogguide. Udkast fra 8. december 2026. Lektion 1.1 og 1.2 blev tilføjet 21. december 2026, så deltageren får en introduktion til AI før lektionen om sprogmodeller. Modulet hed tidligere »Sprogmodeller«.

| Lektion | Rytme | Øvelsestype | Tid |
| --- | --- | --- | --- |
| 1.1 Forstå, hvad AI er | kort | sortér | 7 min. |
| 1.2 Kend de slags AI, du møder | kort | vælg den bedste | 7 min. |
| 1.3 Forstå, hvad en sprogmodel gør | standard | fri opgave | 10 min. |
| 1.4 Vælg opgaver, AI er god til | kort | vælg den bedste | 7 min. |
| 1.5 Vælg det værktøj, der passer dig | kort | vælg den bedste | 7 min. |

Bemærk: Hver øvelse har tre ekstra felter med navnet »Opgave, rollevariant«. De dækker salg, marketing og økonomi og indgår ikke i skabelonen. Har brugeren valgt en af de tre roller og foretrækker et eksempel frem for en egen opgave, vises den relevante rollevariant i stedet for sagen om Bølgegrøn Kaffe.

## Afvigelser og spørgsmål

1. **Indsat 30. december 2026.** Modulet afløser »Sprogmodeller« (tre lektioner). Teksten er som i den leverede fil. Tilføjet til platformen: Måltype, Hjælp, Kæde og platformens id'er, og læringsmålene begynder med »Du kan« i stedet for »Brugeren kan«.
2. **Id'erne følger ikke numrene.** De tre gamle lektioner er nu 1.3–1.5, men beholder id'erne `forstaa-ai-1-1` til `forstaa-ai-1-3`, så gemt fremdrift passer. De nye lektioner 1.1 og 1.2 har `forstaa-ai-1-4` og `forstaa-ai-1-5`. Se `src/lib/kurser-lektion-id.ts`. Quizzen bruger id'et, og eksamen bruger nummeret.
3. **Videomanuskripterne er udgået.** De gamle lektioner havde tre manuskripter, men ingen færdige videoer. De ligger i git-historikken.
4. **1.3:** Brugeren stiller spørgsmålet i sin egen AI, ikke i et øvemiljø. Platformen kan derfor ikke slå adgangen til filer eller nettet fra.

---

# Lektion 1.1: Forstå, hvad AI er

- id: forstaa-ai-1-4
- Modul: 1 · Hvad er AI?
- Niveau: 1
- Måltype: Viden
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan forklare, hvad AI er, og kende forskel på regler, machine learning og deep learning.
- Rytme: kort
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Ny lektion, tilføjet 21. december 2026 efter Nicholas' ønske om, at forløbet begynder med, hvad AI er. Ikke læst af en fagperson.
- Anslået tid: 7 min.
- Opdateret: 21. december 2026

## Miwas indledning
- Med kontekst: Hej, {fornavn}. Jeg hedder Miwa. Prøv at tænke tilbage på din morgen. Foreslog telefonen en hurtigere vej til arbejde? Var de værste reklamer allerede sorteret fra i din indbakke? Måske har du brugt AI, længe før du tog fat på dagens første opgave som {rolle}.
- Fallback: Hej. Jeg hedder Miwa. Prøv at tænke tilbage på din morgen. Foreslog telefonen en hurtigere vej til arbejde? Var de værste reklamer allerede sorteret fra i din indbakke? Måske har du brugt AI, længe før du tog fat på dagens første opgave.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): AI er en forkortelse for *artificial intelligence*. På dansk kalder vi det **kunstig intelligens**. Det er en fælles betegnelse for computersystemer, der fx kan genkende tale, forudsige, hvor travlt der bliver på et lager, eller skrive en tekst.

  Du møder måske allerede AI flere steder i løbet af en dag.

  - **Spamfilteret** vurderer, hvilke mails der ligner uønsket post.
  - **Ruteplanlæggeren** anslår, hvor lang tid turen tager i morgentrafikken.
  - **Streamingtjenesten** foreslår en film, du måske har lyst til at se.

  Men hvordan finder computeren ud af, hvad den skal gøre? Se på to måder at sortere mails på.

  - **Faste regler.** Du beder mailprogrammet flytte alle beskeder fra én bestemt adresse til mappen »Nyhedsbreve«. En ny afsender falder uden for reglen.
  - **Maskinlæring.** Et spamfilter kan trænes på mails, som mennesker har markeret som spam eller almindelig post. Det lærer at genkende mønstre og kan derfor også vurdere en mail fra en afsender, det aldrig har set før. På engelsk hedder det *machine learning*.

  Det samme mailprogram kan bruge begge metoder. En fast regel er i sig selv et eksempel på automatisering.

  **Deep learning** er en form for maskinlæring. Her lærer et såkaldt neuralt netværk at genkende mønstre i mange lag. Det kan fx hjælpe telefonen med at genkende de ord, du siger, selv når du taler hurtigt.

  Tænk på tre æsker, der kan stå inden i hinanden.

  - **AI** er den største æske.
  - **Machine learning** ligger inde i AI.
  - **Deep learning** ligger inde i machine learning.

  Et spamfilter kan stadig tage fejl. Har du nogensinde ledt efter en vigtig mail og fundet den i mappen med reklamer?
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: sortér
- Opgave, egen opgave (med pladsholdere): Sortér de seks eksempler i »regler« og »machine learning«. Vælg bagefter et system, du bruger som {rolle}. Hvilken af de to metoder tror du, det bruger til en bestemt opgave?
- Opgave, egen opgave (fallback): Sortér de seks eksempler i »regler« og »machine learning«. Vælg bagefter et system, du bruger på arbejdet. Hvilken af de to metoder tror du, det bruger til en bestemt opgave?
- Opgave, eksempel-case (Bølgegrøn Kaffe): Du er Kim Lund, kunde- og salgskoordinator hos Nordlys Logistik. Sortér de seks eksempler fra din arbejdsdag i »regler« og »machine learning«.
- Opgave, rollevariant salg: Sortér de seks eksempler i »regler« og »machine learning«. Vælg bagefter en funktion i dit salgssystem. Hvilken metode tror du, den bruger?
- Opgave, rollevariant marketing: Sortér de seks eksempler i »regler« og »machine learning«. Vælg bagefter et værktøj, du bruger til en kampagne. Hvilken metode tror du, det bruger til en bestemt opgave?
- Opgave, rollevariant økonomi: Sortér de seks eksempler i »regler« og »machine learning«. Vælg bagefter en funktion i dit økonomisystem. Hvilken metode tror du, den bruger?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Seks eksempler:
  1. Lagersystemet sender en besked, når der er under ti paller tilbage.
  2. Mailprogrammet genkender reklamer fra nye afsendere ud fra de mails, du tidligere har markeret som reklamer.
  3. Økonomisystemet kræver to godkendelser på fakturaer over 50.000 kr.
  4. Telefonen omsætter din tale til tekst ved hjælp af mønstre, den har lært fra lydoptagelser.
  5. Regnearket farver en celle rød, når tallet er negativt.
  6. Et system har lært at genkende mønstre i de seneste tre års ordrer. Det bruger dem til at anslå, hvor mange ordrer der kommer i næste uge.
- Kriterier: ingen (let type)
- Hint 1: Kig på én funktion ad gangen. Hvad får den til at reagere?
- Hint 2: Se efter en fast grænse eller et mønster, systemet har lært af tidligere eksempler.
- Hint 3 (eksempel på god løsning): Eksempel 1, 3 og 5 følger faste regler. I 2, 4 og 6 har systemet lært af eksempler. Det er machine learning.
- Facit (kun lette typer): Regler: 1, 3, 5. Machine learning: 2, 4, 6.
- Testeksempel, god besvarelse: ingen (let type)
- Testeksempel, svag besvarelse: ingen (let type)

## Miwas afrunding
Nu ligger der en mail fra Bølgegrøn Kaffe i indbakken hos Nordlys. Tre leverancer er kommet for sent. Mailprogrammet har sorteret posten. Kan AI også hjælpe med at skrive et ordentligt svar?

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet. Begreberne er stabile.
- Kilde til fakta: Almindelig lærebogsviden om AI, machine learning og deep learning. Ingen kilde er slået op til lektionen. Beløbsgrænserne i eksemplerne er opdigtede.

---

# Lektion 1.2: Kend de slags AI, du møder

- id: forstaa-ai-1-5
- Modul: 1 · Hvad er AI?
- Niveau: 1
- Måltype: Viden
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan forklare, hvad generativ AI, en sprogmodel og en agent er, og hvordan de hænger sammen.
- Rytme: kort
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Ny lektion, tilføjet 21. december 2026. Ikke læst af en fagperson.
- Anslået tid: 7 min.
- Opdateret: 21. december 2026

## Miwas indledning
- Med kontekst: Forestil dig, at du er Kim hos Nordlys, {fornavn}. Du har læst klagen og åbner en chat. Der er stor forskel på at bede om hjælp til den første sætning og at bede nogen tage sig af hele sagen.
- Fallback: Forestil dig, at du er Kim hos Nordlys. Du har læst klagen og åbner en chat. Der er stor forskel på at bede om hjælp til den første sætning og at bede nogen tage sig af hele sagen.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): »Det er tredje gang, vi venter forgæves.« Sådan kunne en kunde begynde en klage. Hvad gør du med den besked?

  Du kan bede AI om tre forslag til, hvordan du kan begynde dit svar. Så bruger du **generativ AI**. Den skaber indhold ud fra mønstre, den har lært. Det kan være tekst, billeder, lyd, video eller kode.

  Den samme mail kan give anledning til to forskellige opgaver.

  - **At genkende.** Et system kan bruge maskinlæring til at vurdere, om mailen er en klage, en ordre eller et spørgsmål.
  - **At skabe.** Generativ AI kan bruge maskinlæring til at formulere et udkast til svar.

  Når du får et svar i en chat, er det typisk en **sprogmodel**, der skriver teksten. Den er trænet på store mængder tekst og beregner løbende, hvad der sandsynligvis kommer som det næste ord eller den næste del af et ord.

  Måske har du hørt både navnet på modellen, værktøjet og virksomheden. Her er forskellen.

  - **Modellen** behandler din besked og skriver et svar.
  - **Værktøjet** er det program, du åbner, fx ChatGPT, Claude eller Copilot.
  - **Virksomheden** bag ChatGPT er OpenAI. Anthropic står bag Claude, og Microsoft står bag Copilot.

  En **AI-agent** kan arbejde hen imod et mål i flere trin. Med den rette adgang kan den fx finde ordren, sammenligne leveringsdatoerne og lægge et udkast klar til Kim. Den kan bruge en sprogmodel undervejs.

  Det kaldes også *agentisk AI*. I modul 6 skal du vælge, hvor langt en agent må gå på egen hånd.

  Forestil dig nu, at du beder om et udkast i en chat uden søgning eller adgang til Nordlys’ filer. Hvor kommer ordene så fra?
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Tre kolleger forklarer, hvordan ChatGPT skriver et svar. Vælg den bedste forklaring, og begrund dit valg i én sætning. Giv derefter to eksempler fra dit arbejde som {rolle}. Hvor møder du generativ AI, og hvor bruger du maskinlæring til at genkende eller forudsige noget?
- Opgave, egen opgave (fallback): Tre kolleger forklarer, hvordan ChatGPT skriver et svar. Vælg den bedste forklaring, og begrund dit valg i én sætning. Giv derefter to eksempler fra din hverdag. Hvor møder du generativ AI, og hvor bruger du maskinlæring til at genkende eller forudsige noget?
- Opgave, eksempel-case (Bølgegrøn Kaffe): Du beder ChatGPT om hjælp til at svare Bølgegrøn Kaffe. Tre kolleger hos Nordlys forklarer, hvordan svaret bliver til. Vælg den bedste forklaring, og begrund dit valg i én sætning.
- Opgave, rollevariant salg: Vælg den bedste af de tre forklaringer, og begrund dit valg i én sætning. Et system vurderer, hvilke kunder der er på vej væk. Bruger det generativ AI, eller bruger det maskinlæring til at forudsige noget?
- Opgave, rollevariant marketing: Vælg den bedste af de tre forklaringer, og begrund dit valg i én sætning. Et værktøj laver billeder til dine opslag. Bruger det generativ AI, eller bruger det maskinlæring til at genkende noget?
- Opgave, rollevariant økonomi: Vælg den bedste af de tre forklaringer, og begrund dit valg i én sætning. Et system markerer usædvanlige posteringer. Bruger det generativ AI, eller bruger det maskinlæring til at genkende noget?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.):
  - A: "Den slår svaret op i en stor database med alt, hvad der står på nettet."
  - B: "Det er en sprogmodel. Den er trænet på tekst og skriver det, der mest sandsynligt passer som det næste."
  - C: "Den forstår spørgsmålet og tænker over det, ligesom et menneske ville."
- Kriterier:
  1. id: valg | beskrivelse: Vælger B.
  2. id: begrundelse | beskrivelse: Begrunder med, at en sprogmodel forudsiger tekst og hverken slår op i en database eller forstår som et menneske.
  3. id: egne_eksempler | beskrivelse: Nævner ét eksempel på generativ AI og ét på almindelig machine learning. (Gælder kun varianten med egen opgave.)
- Hint 1: Hvilke eksempler har sprogmodellen lært af, og hvad bruger den dem til?
- Hint 2: Hvilken forklaring passer på en sprogmodel, der skriver et svar uden at søge på nettet?
- Hint 3 (eksempel på god løsning): »Jeg vælger B. Modellen bruger mønstre fra sin træning til at forudsige, hvordan teksten kan fortsætte. Den behøver hverken at slå et færdigt svar op eller at tænke som et menneske. Jeg møder generativ AI, når jeg får et mailudkast, og maskinlæring, når spamfilteret sorterer min post.«
- Facit (kun lette typer): B. A er forkert, fordi modellen ikke slår op, medmindre den får lov til at søge. C er forkert, fordi den regner sig frem til det mest sandsynlige.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "A, for den ved jo alt."

## Miwas afrunding
Kim har nu et forslag til en venlig indledning. Men hvad sker der, hvis kunden spørger om prisen på en palleplads? Prøv selv at se, hvor langt sprogmodellen kommer uden en prisliste.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnene på værktøjer og virksomheder. Begreberne er stabile.
- Kilde til fakta: Almindelig lærebogsviden om generativ AI og sprogmodeller. Ingen kilde er slået op til lektionen.

---

# Lektion 1.3: Forstå, hvad en sprogmodel gør

- id: forstaa-ai-1-1
- Modul: 1 · Hvad er AI?
- Niveau: 1
- Måltype: Formulering
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan forklare, at en sprogmodel forudsiger tekst, og kan nævne mindst to ting, den derfor tager fejl af.
- Rytme: standard
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-llm-01`, som er godkendt i den gamle form. Tjekket 8. december 2026.
- Anslået tid: 10 min.
- Opdateret: 8. december 2026

## Miwas indledning
- Med kontekst: Prøv lige at gøre denne sætning færdig, {fornavn}. »Jeg drikker en kop …« Hvilket ord faldt dig først ind? Om lidt prøver vi det samme med et spørgsmål fra dit arbejde som {rolle}.
- Fallback: Prøv lige at gøre denne sætning færdig. »Jeg drikker en kop …« Hvilket ord faldt dig først ind? Om lidt prøver vi det samme med et spørgsmål fra dit arbejde.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Måske tænkte du på kaffe. Men hvad ville du have svaret, hvis jeg først havde fortalt dig, at jeg lige havde sat en kande te på bordet?

  Ordene omkring det tomme felt gør en forskel. Under træningen lærer en sprogmodel at forudsige, hvordan tekster fortsætter. Den kan fx være trænet på bøger, fagartikler, hjemmesider og offentlige diskussioner på nettet. Træningsdata varierer fra model til model. Tænk på forskellen mellem en opskrift og en tråd på Reddit. Begge kan handle om kaffe, men sproget er vidt forskelligt.

  Når du skriver til modellen, bruger den både de mønstre, den har lært, og det, der står i samtalen. Sådan kan den finde på en ny formulering. Men når du spørger om en pris, er der fire ting at holde øje med.

  - **Den kan finde på et beløb.** Et tal kan se rimeligt ud, selv om det aldrig har stået i prislisten.
  - **Den kan regne forkert.** Selv med den rigtige pris pr. palle kan den ramme ved siden af, når den beregner beløbet for en hel måned.
  - **Den kan bruge gamle oplysninger.** Måske har I lige ændret priserne.
  - **Den kan lyde sikker.** Du kan sjældent høre på tonen, om beløbet passer.

  Det samme spørgsmål kan give forskellige svar. Du kan også få det samme forkerte svar to gange.

  Spørg derfor dig selv, hvad modellen har at gå ud fra.

  - **Uden en kilde** kan den foreslå, hvordan du beder en kollega om prisen.
  - **Med adgang til en fil eller nettet** kan den henvise til en kilde. Tjek selv, om det er den rigtige prisliste, og om prisen gælder kunden.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Vælg et spørgsmål, du selv kender svaret på fra dit arbejde som {rolle}, fx om {opgave_1}. Stil præcis det samme spørgsmål to gange. Beskriv en konkret forskel, og peg på en oplysning, der er forkert, forældet eller umulig at kende ud fra din besked. Undlad navne og fortrolige tal.
- Opgave, egen opgave (fallback): Vælg et spørgsmål fra dit arbejde, som du selv kender svaret på. Stil præcis det samme spørgsmål to gange. Beskriv en konkret forskel, og peg på en oplysning, der er forkert, forældet eller umulig at kende ud fra din besked. Undlad navne og fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Du er Kim hos Nordlys. Spørg AI, hvad det koster at have en palle stående på lager hos Nordlys i en uge. Gentag spørgsmålet ordret. Hvad ændrer sig i svarene? Hvilken oplysning mangler du en kilde til?
- Opgave, rollevariant salg: Spørg AI, hvilken rabat Nordlys plejer at give nye kunder. Gentag spørgsmålet ordret. Hvad ændrer sig, og hvad kan AI ikke vide om jeres aftaler?
- Opgave, rollevariant marketing: Bed AI foreslå en emnelinje til Nordlys’ nyhedsbrev om julesæsonen og nævne den sidste frist for at bestille. Gentag beskeden ordret. Hvad ændrer sig? Hvad kan du frit vælge mellem, og hvad skal du have bekræftet først?
- Opgave, rollevariant økonomi: Spørg AI, hvad Nordlys omsatte for i tredje kvartal. Gentag spørgsmålet ordret. Hvad ændrer sig, og hvilke oplysninger mangler AI for at kunne svare?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen filer. Øvemiljøet må ikke have adgang til Nordlys' filer i denne øvelse, ellers forsvinder pointen. TJEK: at det kan slås fra.
- Kriterier:
  1. id: samme_spoergsmaal | beskrivelse: Stiller det samme spørgsmål to gange.
  2. id: forskel | beskrivelse: Beskriver mindst én konkret forskel mellem de to svar.
  3. id: svaghed | beskrivelse: Peger på mindst én ting i svarene, der er forkert, forældet eller noget, modellen ikke kan vide.
- Hint 1: Er svarene helt ens? Prøv med et andet spørgsmål, som du også stiller to gange.
- Hint 2: Sammenlign tal, navne og datoer. Hvis AI beder dig om flere oplysninger, har du fundet noget, den mangler for at kunne svare.
- Hint 3 (eksempel på god løsning): Jeg spurgte to gange »Hvad koster en palleplads hos Nordlys Logistik i en uge?« Det første svar lød på 25–40 kr. Det andet lød på omkring 30 kr. Det første gav mig et interval, det andet et skøn. Jeg har stadig brug for Nordlys’ prisliste, før jeg kan svare kunden.
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: Stiller ét spørgsmål og skriver: "Svaret var fint."

## Miwas afrunding
To forskellige forslag til en emnelinje kan begge være gode. To forskellige priser for den samme palleplads får dig nok til at standse op. Hvordan vælger du så, hvilke opgaver du vil give AI?

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet om knapper. Hvis værktøjerne begynder at søge på nettet som standard, skal afsnittet om "kun modellen" skrives om.
- Kilde til fakta: `core-llm-01` i repoet. Eksemplet med lagerprisen kommer derfra; Nordlys' gældende pris er 32 kr. pr. palle pr. uge.

---

# Lektion 1.4: Vælg opgaver, AI er god til

- id: forstaa-ai-1-2
- Modul: 1 · Hvad er AI?
- Niveau: 1
- Måltype: Dømmekraft
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan vurdere, om en opgave egner sig til AI, ud fra om svaret kan tjekkes, hvad en fejl koster, og om AI har den viden, opgaven kræver.
- Rytme: kort
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Ny lektion. Tilføjet efter gennemgangen af de bedste kurser 8. december 2026.
- Anslået tid: 7 min.
- Opdateret: 8. december 2026

## Miwas indledning
- Med kontekst: Du nævnte {opgave_1}, {opgave_2} og {opgave_3}. Hvis du kunne få hjælp til én af dem i morgen tidlig, hvilken ville du så vælge? Prøv at holde dit valg op mod tre spørgsmål.
- Fallback: Tænk på tre opgaver, du bruger tid på i løbet af en uge. Hvis du kunne få hjælp til én af dem i morgen tidlig, hvilken ville du så vælge? Prøv at holde dit valg op mod tre spørgsmål.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Tilbage hos Nordlys venter Bølgegrøn Kaffe på svar. Kunden har fået tre leverancer for sent. Det tog kun et øjeblik at læse klagen. Det kræver lidt mere at finde ud af, hvad du kan love. Begynd her.

  - **Kan jeg tjekke svaret?** Du kan sammenligne datoerne i en mail med ordren. Det er sværere at vurdere, om en formulering i en kontrakt vil holde i retten.
  - **Hvad koster en fejl?** En kedelig emnelinje kan du skrive om. En forkert pris i et tilbud kan koste både penge og kundens tillid.
  - **Har AI de oplysninger, der skal til?** Hvad ved du om forsinkelsen, som kunden ikke har skrevet i sin mail? Må du dele de oplysninger i det værktøj, du bruger?

  Svarene hjælper dig med at fordele arbejdet.

  - **Lad AI skrive et udkast.** Du kan fx få tre forslag til en venlig indledning og rette den, du bedst kan lide.
  - **Løs opgaven sammen.** Bed AI samle kundens spørgsmål i en liste. Find selv de aftaler, du skal bruge for at svare på hvert punkt.
  - **Tag selv stilling.** Når en kunde beder om noget, du er i tvivl om, så få fat i den kollega, der kan træffe beslutningen.

  En hel kundesag kan virke uoverskuelig. Prøv at tage en enkelt del af den først. Kan du se, om resultatet er godt nok til at bruge?
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Hvilken af de tre opgaver ville du først give AI? Begrund dit valg i én sætning. Hvilken af dine egne opgaver minder mest om den? Vælg mellem {opgave_1}, {opgave_2} og {opgave_3}.
- Opgave, egen opgave (fallback): Hvilken af de tre opgaver ville du først give AI? Begrund dit valg i én sætning, og nævn en lignende opgave fra din egen arbejdsuge.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Du er Kim hos Nordlys. Klagen fra Bølgegrøn Kaffe har givet dig tre opgaver. Hvilken ville du først give AI? Begrund dit valg i én sætning.
- Opgave, rollevariant salg: Du sidder med de tre opgaver om kundens klage. Vælg den, du først vil give AI, og begrund dit valg i én sætning.
- Opgave, rollevariant marketing: Vælg den opgave, du først vil give AI, og begrund dit valg i én sætning. A: Skriv ti forslag til emnelinjer til nyhedsbrevet. B: Afgør, om et kundecitat må bruges i en annonce. C: Beslut, hvilken af to kampagner der skal have hele budgettet.
- Opgave, rollevariant økonomi: Vælg den opgave, du først vil give AI, og begrund dit valg i én sætning. A: Forklar en afvigelse, du selv har regnet ud, i almindeligt sprog. B: Afgør, om en udgift er fradragsberettiget. C: Godkend en kreditnota til en kunde.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): A: Skriv et udkast til svar på en klage over tre forsinkede leverancer, ud fra de fakta, du selv giver. B: Afgør, om kunden skal have kompensation. C: Vurdér, om en klausul i kontrakten kan holde i retten.
- Kriterier:
  1. id: valg | beskrivelse: Vælger den opgave, hvor svaret er let at tjekke, og en fejl er billig.
  2. id: begrundelse | beskrivelse: Begrunder valget med mindst ét af de tre spørgsmål: kan det tjekkes, hvad koster en fejl, har AI den nødvendige viden.
  3. id: egen_opgave | beskrivelse: Nævner en opgave fra eget arbejde af samme slags. (Gælder kun varianten med egen opgave.)
- Hint 1: Hvilket resultat kan du selv tjekke på et par minutter?
- Hint 2: Forestil dig, at AI tager fejl i alle tre opgaver. Hvilken fejl vil du lettest kunne opdage og rette, før den får konsekvenser?
- Hint 3 (eksempel på god løsning): »Jeg vælger A. Jeg giver selv oplysningerne og kan rette mailen, før den bliver sendt. I B skal nogen tage stilling til kompensation. I C har jeg brug for juridisk hjælp. På mit arbejde kunne jeg begynde med udkast til svar om leveringstider.«
- Facit (kun lette typer): A. B er en beslutning, et menneske skal træffe. C kræver en jurist. I rollevarianterne er det også A.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "C, for AI ved meget om jura."

## Miwas afrunding
Du har valgt en opgave. Inden du kopierer noget fra kundens mail, så kig lige på navnet i hjørnet af skærmen. Hvilken konto er du logget ind på?

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet om knapper. De tre spørgsmål holder, også når modellerne bliver bedre.
- Kilde til fakta: Opdelingen bygger på Anthropics AI Fluency-kursus (at vælge, hvad AI skal lave) og Andrew Ngs AI for Everyone (hvad AI kan og ikke kan). Formuleringen er vores egen.

---

# Lektion 1.5: Vælg det værktøj, der passer dig

- id: forstaa-ai-1-3
- Modul: 1 · Hvad er AI?
- Niveau: 1
- Måltype: Dømmekraft
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan vælge mellem ChatGPT, Claude og Copilot ud fra, hvad virksomheden har godkendt, og hvor filerne ligger, og ved, hvorfor en privat konto ikke er en arbejdskonto.
- Rytme: kort
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Ny lektion. Alt om, hvad de tre værktøjer kan, og hvad der følger med hvilket abonnement: TJEK ved hver udgivelse.
- Anslået tid: 7 min.
- Opdateret: 8. december 2026

## Miwas indledning
- Med kontekst: Du har måske allerede en AI-app på telefonen, {fornavn}. På arbejdet har du fået adgang til et andet værktøj. Hvilket åbner du, når du skal svare en kunde?
- Fallback: Du har måske allerede en AI-app på telefonen. På arbejdet har du fået adgang til et andet værktøj. Hvilket åbner du, når du skal svare en kunde?

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): ChatGPT, Claude og Copilot kan alle hjælpe dig med at skrive en mail. Men hvis du også skal slå noget op i en aftale, er der mere at overveje end selve formuleringen.

  Begynd med tre spørgsmål.

  - **Hvad har din arbejdsplads godkendt?** Tjek jeres AI-politik. Se efter, om du må bruge værktøjet til netop din opgave og den type oplysninger, du sidder med. Spørg din leder eller it-afdeling, hvis du er i tvivl.
  - **Hvor ligger det, du skal bruge?** Hvis mailen ligger i Outlook og aftalen i Word, kan det være praktisk at arbejde i Microsoft 365 Copilot. Adgang til mails, filer og søgning afhænger af jeres abonnement, opsætning og tilladelser.
  - **Hvad vil du have hjælp til?** I ChatGPT-forløbet prøver du at forbedre svaret gennem samtalen. I Claude tjekker du, hvad aftalen giver dig belæg for at skrive. I Copilot følger du sagen fra indbakken til kollegerne. Flere af opgaverne kan løses i alle tre værktøjer.

  Du kan have både en privat konto og en arbejdskonto i samme app. Tjek, hvilken du har åben. Brug kun kundedata og fortrolige tal på en konto, din arbejdsplads har godkendt til formålet.

  Har I endnu ikke valgt et værktøj, så tag en opdigtet sag med, når du spørger din leder. Det er lettere at svare på »Må jeg bruge det til en klage som denne?« end på »Må jeg bruge AI?«
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Tre kolleger skal vælge et AI-værktøj. Hvem griber det bedst an? Begrund dit valg i én sætning. Skriv derefter, hvilket værktøj din arbejdsplads har godkendt, eller hvem du vil spørge.
- Opgave, egen opgave (fallback): Tre kolleger skal vælge et AI-værktøj. Hvem griber det bedst an? Begrund dit valg i én sætning. Skriv derefter, hvilket værktøj din arbejdsplads har godkendt, eller hvem du vil spørge.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Du skal svare Bølgegrøn Kaffe. Tre kolleger hos Nordlys foreslår hver sin måde at vælge værktøj på. Hvem vil du følge? Begrund dit valg i én sætning.
- Opgave, rollevariant salg: Du skal forberede et kundemøde ud fra noterne i jeres kundesystem. Hvilken af de tre kollegers fremgangsmåder vil du vælge? Begrund dit valg i én sætning.
- Opgave, rollevariant marketing: Du skal skrive opslag ud fra virksomhedens toneguide. Hvilken af de tre kollegers fremgangsmåder vil du vælge? Begrund dit valg i én sætning.
- Opgave, rollevariant økonomi: Du skal analysere virksomhedens budget. Hvilken af de tre kollegers fremgangsmåder vil du vælge? Begrund dit valg i én sætning.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): A: "Jeg bruger den gratis app på min telefon. Den er bedst, og jeg sletter samtalen bagefter." B: "Jeg tjekker AI-politikken. Vi har Copilot på arbejdskontoen, og filerne ligger i forvejen i Microsoft 365, så jeg starter dér." C: "Jeg har læst, at en anden model er bedst lige nu, så jeg opretter en privat betalt konto og bruger den til kundemails."
- Kriterier:
  1. id: valg | beskrivelse: Vælger kollegaen, der går ud fra, hvad virksomheden har godkendt.
  2. id: begrundelse | beskrivelse: Begrunder med godkendelse, arbejdskonto eller hvor filerne ligger, ikke med hvilken model der er bedst.
  3. id: egen_arbejdsplads | beskrivelse: Nævner arbejdspladsens godkendte værktøj eller hvem der skal spørges. (Gælder kun varianten med egen opgave.)
- Hint 1: Hvilken konto vil hver af de tre kolleger bruge?
- Hint 2: Hvem begynder med at tjekke arbejdspladsens regler?
- Hint 3 (eksempel på god løsning): »Jeg vælger B. Min kollega tjekker, hvad vi må, og bruger arbejdskontoen, hvor filerne allerede ligger. Hos os har vi fået adgang til ChatGPT. Jeg vil spørge min leder, om godkendelsen også gælder kundedata.«
- Facit (kun lette typer): B. A og C bruger private konti til arbejdsdata. At slette samtalen eller betale selv ændrer ikke på det.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "C, for hun bruger den bedste model."

## Miwas afrunding
Vi begyndte med en mail, der landede i indbakken. Nu har du valgt, hvad du vil have hjælp til, og hvor du vil bede om den. I næste modul skriver du en besked til AI, læser svaret og prøver igen. Hvad skal du fortælle, for at kunden får et brugbart svar?

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Alt om, hvad værktøjerne kan, og hvad der kræver opsætning. Lektionen nævner med vilje ingen priser eller abonnementsnavne.
- Kilde til fakta: Leverandørernes egne sider, læst 6.–8. december 2026 til Claude- og Copilot-strukturerne. Ikke tjekket samlet til denne lektion: TJEK.
