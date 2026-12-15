# ChatGPT · Modul 6: Agenter

*Lad ChatGPT løse opgaven fra start til slut.*

Skrevet efter `mindforward-lektionsskabelon.md`, version 1. Udkast, 1. december 2026. Sproget er rettet efter Mindforward sprogguide 5. december 2026.

| Lektion | Rytme | Øvelsestype | Tid |
| --- | --- | --- | --- |
| 6.1 Chat eller agent: hvornår bruger du hvad? | video i bidder | vælg den bedste + hvad mangler | 10 min. |
| 6.2 Giv en agent en opgave | standard | fri opgave | 10 min. |
| 6.3 Få en færdig præsentation eller rapport | standard | fri opgave | 10 min. |
| 6.4 Planlæg opgaver, der kører selv | kort | ret prompten | 8 min. |

Bemærk: OpenAI har meldt ud, at fanerne Chat og Work samles, uden dato. Lektionerne underviser derfor i at give en opgave, der ender i et færdigt resultat, og nævner ingen fane eller knap ved navn. 6.1 skrives om, når sammenlægningen er sket. Hele modulet kræver Plus for at kunne bruges uden for øvemiljøet.

---

# Lektion 6.1: Chat eller agent: hvornår bruger du hvad?

- id: chatgpt-6-1
- Modul: 6 · Agenter
- Niveau: 4
- Læringsmål (én sætning): Brugeren kan afgøre, om en opgave skal løses i en samtale eller gives til en agent, og pege på, hvor et menneske skal godkende.
- Rytme: video i bidder
- Plankrav hos OpenAI: Plus (gratis og Go kan kun bruge funktionen begrænset i desktopappen)
- Status hos OpenAI: Chat og Work samles ifølge OpenAI, uden dato for bred udrulning. Tjekket 20.–26. november 2026. Hvad funktionen hedder i produktet på udgivelsesdagen: TJEK.
- Anslået tid: 10 min.
- Opdateret: 5. december 2026

## Miwas indledning
- Med kontekst: Så er vi på niveau 4, {fornavn}. Indtil nu har ChatGPT svaret dig. Nu skal den lave noget for dig, og først skal du vide, hvornår det giver mening.
- Fallback: Så er vi på niveau 4. Indtil nu har ChatGPT svaret dig. Nu skal den lave noget for dig, og først skal du vide, hvornår det giver mening.

## SE 1
- Type: video + opsummering
- Tekst eller opsummering (maks. 300 ord): I en samtale stiller du et spørgsmål og får et svar. Det er dig, der tager svaret og gør noget med det.

  En agent får en opgave og løser den selv i flere trin. Den kan søge, åbne sider, læse filer, lave dokumenter og bruge de programmer, du har forbundet. Til sidst giver den dig et færdigt resultat.

  Brug en samtale, når:

  - du vil tænke sammen med ChatGPT,
  - opgaven er ét trin: omskriv, forklar, giv idéer,
  - du er i tvivl om, hvad du vil have.

  Brug en agent, når:

  - opgaven har flere trin, som du selv ville klikke dig igennem,
  - du kan beskrive, hvordan det færdige resultat ser ud,
  - det er i orden, at det tager nogle minutter.

  Tommelfingerregel: Kan du sige "når du er færdig, har jeg ...", er det en opgave til en agent.
- Video, titel: Fra svar til færdigt arbejde
- Video, længde: 1:20
- Video, manuskript: Tænk på forskellen mellem at spørge en kollega om vej og at bede en kollega køre turen for dig.

  Når du spørger om vej, får du et svar. Du skal stadig selv køre.

  Sådan har du brugt ChatGPT indtil nu. Du spørger, den svarer, og du gør arbejdet bagefter.

  En agent kører turen. Du fortæller, hvor du vil hen, og den finder selv ud af, hvilke veje den skal tage. Den slår ting op, åbner filer, skriver udkast og samler det hele.

  Det lyder som det bedste valg hver gang. Det er det ikke.

  Skal du bare have en sætning skrevet om, er det hurtigere at spørge. Og ved du ikke helt, hvor du vil hen, kan ingen køre dig derhen.

  En agent er til de opgaver, hvor du kender målet, og hvor vejen derhen består af mange små trin, du selv ville bruge en halv time på.

  Så spørg dig selv: Kan jeg beskrive, hvad jeg står med, når opgaven er løst? Kan du det, er det en opgave til en agent.

## PRØV 1
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Her er tre prompts. Hvilken ville du give til en agent, og hvorfor lige den? Skriv også én opgave fra {opgave_1}, du selv ville give til en agent.
- Opgave, egen opgave (fallback): Her er tre prompts. Hvilken ville du give til en agent, og hvorfor lige den? Skriv også én opgave, du selv ville give til en agent.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim har tre ting, der skal gøres efter klagen fra Bølgegrøn Kaffe. Hvilken ville du give til en agent, og hvorfor lige den?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.):
  - A. "Gør denne mail til kunden lidt venligere."
  - B. "Find priser og leveringstider hos tre fragtleverandører på deres egne hjemmesider, saml dem i et regneark, og skriv en kort anbefaling. Vis mig resultatet, før du gør andet."
  - C. "Hvad er forskellen på en klage og en reklamation?"
- Kriterier:
  1. id: valg | beskrivelse: Vælger en prompt og siger tydeligt hvilken.
  2. id: begrundelse | beskrivelse: Begrunder valget med, at opgaven har flere trin eller ender i et færdigt resultat.
  3. id: egen_opgave | beskrivelse: Nævner en opgave fra eget arbejde, der har flere trin og et tydeligt slutresultat. (Gælder kun varianten med egen opgave.)
- Hint 1: Hvilken af de tre ville du selv bruge mere end et par minutter på?
- Hint 2: To af dem er ét spørgsmål og ét svar. Den tredje kræver, at nogen slår op flere steder og samler det.
- Hint 3 (eksempel på god løsning): "B, fordi den har flere trin og ender med et regneark og en anbefaling. Jeg ville selv give en agent opgaven med at samle ugens leveringstal fra tre ark til én oversigt."
- Facit (kun lette typer): B. A og C er ét trin og løses hurtigere i en samtale.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "A, fordi mails tager lang tid."

## SE 2
- Type: video + opsummering
- Tekst eller opsummering (maks. 300 ord): En agent handler på dine vegne. Derfor bestemmer du, hvornår den skal stoppe og spørge.

  Agenten skal stoppe og spørge dig, før den:

  - sender noget til andre,
  - køber, bestiller eller booker,
  - sletter eller overskriver,
  - deler noget uden for virksomheden.

  Alt, der kan gøres om, kan agenten klare selv: søge, læse, sammenligne, skrive udkast.

  Fortæl derfor agenten fire ting: hvad den skal nå, hvad du vil have tilbage, hvad den ikke må, og hvornår den skal spørge dig.
- Video, titel: Hvor skal agenten stoppe?
- Video, længde: 1:10
- Video, manuskript: Når du beder en kollega køre turen for dig, giver du også nøglerne fra dig.

  Det er fint, så længe I er enige om reglerne. Kør til kunden, aflevér pakken, kom tilbage. Men køb ikke en ny bil på vejen.

  Sådan er det også med en agent. Den gør det, du beder om, og den gør det hurtigt. Har du ikke sagt, hvor grænsen går, vælger den selv.

  Derfor deler du opgaven i to slags trin.

  Den ene slags kan gøres om. At søge, læse, sammenligne og skrive et udkast. Der kan agenten arbejde frit.

  Den anden slags kan ikke gøres om. At sende, købe, slette og dele. Dér skal agenten stoppe og vise dig, hvad den vil gøre, før den gør det.

  Du behøver ikke følge med i hvert trin. Du skal bare have bestemt på forhånd, hvor den skal vente på dig.

## PRØV 2
- Type: hvad mangler
- Opgave, egen opgave (med pladsholdere): En kollega vil give en agent opgaven herunder. Hvad mangler der, før den kan sendes? Tænk på, hvad der kunne gå galt, hvis den handlede om {modtagere}.
- Opgave, egen opgave (fallback): En kollega vil give en agent opgaven herunder. Hvad mangler der, før den kan sendes?
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kims kollega vil give en agent opgaven herunder for at løse forsinkelserne til Bølgegrøn Kaffe. Hvad mangler der, før den kan sendes?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): "Find en ny fragtleverandør, og bestil hos dem."
- Kriterier:
  1. id: godkendelse | beskrivelse: Nævner, at agenten skal stoppe og spørge, før den bestiller eller forpligter virksomheden.
  2. id: maal_eller_graenser | beskrivelse: Nævner mindst én ting mere: hvad en god leverandør er, hvad der skal afleveres, eller hvad agenten ikke må.
- Hint 1: Hvad er det værste, der kan ske, hvis agenten gør præcis, hvad der står?
- Hint 2: Mangler der noget om, hvornår den skal stoppe og spørge?
- Hint 3 (eksempel på god løsning): "Der mangler, at den skal stoppe og vise mig sit forslag, før den bestiller noget. Der mangler også, hvad vi lægger vægt på, fx pris og leveringstid, og at jeg vil have en sammenligning af tre leverandører."
- Facit (kun lette typer): Der mangler, at agenten skal stoppe og spørge, før den bestiller. Der mangler også kriterier for valget, hvad du vil have tilbage (fx en sammenligning), og grænser (fx budget, eller at den ikke må kontakte leverandører).
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Den skal skrive, hvilket land leverandøren er fra."

## Miwas afrunding
Du ved nu, hvornår en opgave er til en agent, og hvornår den skal stoppe og spørge. Næste gang får den sin første opgave af dig.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnet på funktionen og hvor den ligger, når Chat og Work er samlet, samt plankrav. Begge videoer er skrevet uden produktnavne, knapper og planer og bør holde.
- Kilde til fakta: OpenAIs udmelding om Chat og Work og hjælpecenterets artikler om Work, tjekket 20.–26. november 2026; nuværende lektion 1.3 i `forloeb.json` om gratis og Go. De gamle lektioner 15.1 og 15.2 er ikke skrevet.

---

# Lektion 6.2: Giv en agent en opgave

- id: chatgpt-6-2
- Modul: 6 · Agenter
- Niveau: 4
- Læringsmål (én sætning): Brugeren kan fortælle en agent, hvad den skal nå, hvad der skal komme tilbage, hvad den ikke må, og hvornår den skal spørge, og kan følge med undervejs og rette kursen.
- Rytme: standard
- Plankrav hos OpenAI: Plus
- Status hos OpenAI: Arbejde i filer på computeren foregår kun i desktopappen. Tjekket 20.–26. november 2026. Hvordan man følger med og stopper en opgave i dag: TJEK.
- Anslået tid: 10 min.
- Opdateret: 5. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, nu får agenten sin første opgave af dig. Skriv den, så du kan gå fra den og komme tilbage til noget, du kan bruge.
- Fallback: Nu får agenten sin første opgave af dig. Skriv den, så du kan gå fra den og komme tilbage til noget, du kan bruge.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En opgave til en agent skriver du, som du ville give den til en ny kollega: dygtig, men uden at kende jer.

  Fortæl fire ting:

  - **Hvad den skal nå.** "Vi vil sammenligne tre fragtleverandører, fordi vi har haft for mange forsinkelser."
  - **Hvad du vil have tilbage.** "Et regneark med pris, leveringstid og vilkår, og en anbefaling på fem linjer."
  - **Hvad den ikke må.** "Brug kun leverandørernes egne sider. Kontakt ingen. Opret ingen konti."
  - **Hvornår den skal spørge dig.** "Vis mig sammenligningen, før du skriver anbefalingen."

  Mens agenten arbejder, kan du se, hvad den laver. Er den på vej i den forkerte retning, kan du afbryde eller skrive en rettelse uden at starte forfra: "Du mangler leveringstid til Fyn. Tag den med."

  Agenten kan arbejde to steder. I skyen kan den søge på nettet og bruge de programmer, du har forbundet. På din egen computer kan den arbejde i dine filer, og det kræver desktopappen.

  Læs resultatet, som du ville læse en ny kollegas arbejde: Er kilderne rigtige? Er noget sprunget over? Det, du lærte om at tjekke kilder i lektionen "Lav research med kilder", gælder også her.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Du nævnte {opgave_1}. Find en opgave dér, som tager flere trin, og som ikke kræver noget fortroligt. Fortæl agenten, hvad den skal nå, hvad du vil have tilbage, hvad den ikke må, og hvornår den skal spørge dig. Følg med, og ret den mindst én gang. Fjern navne og tal, før du skriver.
- Opgave, egen opgave (fallback): Find en opgave fra dit arbejde, som tager flere trin, og som ikke kræver noget fortroligt. Fortæl agenten, hvad den skal nå, hvad du vil have tilbage, hvad den ikke må, og hvornår den skal spørge dig. Følg med, og ret den mindst én gang. Fjern navne og tal, før du skriver.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Nordlys Logistik vil indhente tilbud fra tre fragtleverandører efter klagen fra Bølgegrøn Kaffe. Fortæl agenten, hvad den skal nå, hvad du vil have tilbage, hvad den ikke må, og hvornår den skal spørge dig. Følg med, og ret den mindst én gang.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): TJEK: om øvemiljøet kan simulere en agent, der arbejder i flere synlige trin og stopper og spørger. Kan det ikke det, bedømmes kun selve opgaveteksten, og kriterie 3 udgår.
- Kriterier:
  1. id: maal_aflevering | beskrivelse: Angiver målet og beskriver, hvordan det færdige resultat skal se ud.
  2. id: graenser_godkendelse | beskrivelse: Angiver mindst én ting, agenten ikke må, og mindst ét sted, den skal stoppe og spørge.
  3. id: kursrettelse | beskrivelse: Retter eller præciserer opgaven mindst én gang undervejs eller efter første resultat.
  4. id: brugbart | beskrivelse: Det afleverede kan bruges uden større omskrivning.
- Hint 1: Start med sætningen "Når du er færdig, har jeg ...".
- Hint 2: Skriv fire korte afsnit: hvad den skal nå, hvad du vil have tilbage, hvad den ikke må, og hvornår den skal spørge.
- Hint 3 (eksempel på god løsning): "Det skal du nå: Vi vil sammenligne tre fragtleverandører til pakker i Jylland, fordi vi har haft for mange forsinkelser. Det vil jeg have tilbage: Et regneark med pris pr. pakke, leveringstid og vilkår ved forsinkelse, og en anbefaling på højst fem linjer. Regler: Brug kun leverandørernes egne hjemmesider. Kontakt ingen, og opret ingen konti. Spørg mig: Vis mig regnearket, før du skriver anbefalingen." Senere: "Du mangler vilkår ved forsinkelse for den tredje. Find dem, eller skriv, at de ikke står på siden."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Find den bedste fragtleverandør til os."

## Miwas afrunding
Den opgave kan en agent arbejde med. Næste gang beder du om et færdigt dokument, du kan vise til andre.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvordan man følger med, afbryder og retter; forskellen på sky og egen computer; plankrav. De fire ting, agenten skal have at vide, forælder ikke.
- Kilde til fakta: OpenAIs hjælpecenter om Work og desktopappen, tjekket 20.–26. november 2026. De gamle lektioner 15.3 og 15.4 er ikke skrevet.

---

# Lektion 6.3: Få en færdig præsentation eller rapport

- id: chatgpt-6-3
- Modul: 6 · Agenter
- Niveau: 4
- Læringsmål (én sætning): Brugeren kan bestille et færdigt dokument, et regneark eller en præsentation til et bestemt publikum og rette en bestemt del af det.
- Rytme: standard
- Plankrav hos OpenAI: Plus. Slides kræver Pro og er tilvalg. TJEK: plankrav for Sites.
- Status hos OpenAI: Slides kom 16. oktober 2026. Tjekket 20.–26. november 2026. Hvilke filtyper resultatet kan hentes som: TJEK.
- Anslået tid: 10 min.
- Opdateret: 5. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, denne gang får du ikke en tekst, du selv skal sætte op. Du får et færdigt dokument, du kan sende videre, så længe du beder om det rigtige.
- Fallback: Denne gang får du ikke en tekst, du selv skal sætte op. Du får et færdigt dokument, du kan sende videre, så længe du beder om det rigtige.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En agent kan give dig en fil i stedet for et svar: et dokument, et regneark eller en præsentation. Den samler indholdet, sætter det op og giver dig noget, du kan åbne og sende.

  Fortæl tre ting:

  - **Hvem der skal se det, og hvad de skal bruge det til.** "Ledelsen skal beslutte, om vi skifter leverandør." En rapport til ledelsen og en rapport til teamet er to forskellige rapporter.
  - **Hvad det skal bygge på.** Giv filerne, eller peg på projektet. Ellers finder agenten selv på et grundlag.
  - **Hvordan det skal se ud.** Antal sider eller slides, rækkefølge, og hvad der skal stå først. "Fem slides: status, årsag, tre muligheder, anbefaling, næste skridt."

  Ret i resultatet på samme måde som i lektionen "Skriv og ret lange tekster". Peg på det sted, der halter: "Slide tre har for meget tekst. Skær ned til tre punkter, og behold resten."

  Tjek tallene. En pæn graf kan godt vise et forkert tal. Hold mindst ét tal op mod kilden, som i lektionen "Analysér et regneark".

  Med nogle abonnementer kan du også få præsentationen som en færdig side, der kan deles med et link. Det er et tilvalg og ikke nødvendigt for lektionen.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Vælg noget inden for {opgave_2}, som du snart skal vise til andre. Bed om et færdigt dokument eller en præsentation: sig, hvem der skal se det, hvad det skal bygge på, og hvordan det skal se ud. Ret mindst ét bestemt sted bagefter. Fjern navne og tal, før du skriver.
- Opgave, egen opgave (fallback): Vælg noget fra dit arbejde, som du snart skal vise til andre. Bed om et færdigt dokument eller en præsentation: sig, hvem der skal se det, hvad det skal bygge på, og hvordan det skal se ud. Ret mindst ét bestemt sted bagefter. Fjern navne og tal, før du skriver.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Ledelsen hos Nordlys Logistik vil have en kvartalsstatus på leveringerne efter klagen fra Bølgegrøn Kaffe. Bed om en præsentation: sig, hvem der skal se den, hvad den skal bygge på, og hvordan den skal se ud. Ret mindst ét bestemt sted bagefter.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Leveringsdata og referatet fra kundemødet (faste filer i øvemiljøet). TJEK: om øvemiljøet kan vise et dokument eller en præsentation som resultat, eller kun en beskrivelse af den.
- Kriterier:
  1. id: publikum | beskrivelse: Angiver, hvem der skal se resultatet, og hvad de skal bruge det til.
  2. id: opbygning | beskrivelse: Angiver omfang eller rækkefølge, fx antal slides eller afsnit.
  3. id: afgraenset_rettelse | beskrivelse: Retter en bestemt del af resultatet i stedet for at bede om et helt nyt.
  4. id: brugbart | beskrivelse: Det endelige resultat kan vises til publikum uden større omskrivning.
- Hint 1: Hvem sidder i rummet, når det her bliver vist, og hvad skal de beslutte?
- Hint 2: Skriv, hvem der skal se det, hvad det bygger på, og hvordan det er bygget op. Find så det svageste sted, og ret kun det.
- Hint 3 (eksempel på god løsning): Første besked: "Lav en præsentation til ledelsen, som skal beslutte, om vi skifter fragtleverandør. Byg på de vedhæftede leveringstal og mødereferatet. Fem slides: status, årsag, tre muligheder, anbefaling, næste skridt. Højst tre punkter pr. slide." Anden: "Slide to forklarer årsagen for løst. Brug tallene for de tre værste uger, og behold resten uændret." Tredje: "Jeg har tjekket tallet for uge 46 i arket, og det stemmer."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Lav en præsentation om vores leveringer." Derefter: "Lav en ny."

## Miwas afrunding
Nu kan du gå fra tal til noget, der kan vises frem. Sidst i modulet sætter du en opgave til at køre af sig selv.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvilke filtyper der kan laves, plankrav for Slides og Sites, og hvordan resultatet vises og hentes.
- Kilde til fakta: OpenAIs udgivelsesnoter om Slides (16. oktober 2026) og prisside, tjekket 20.–26. november 2026. De gamle lektioner 16.1–16.3 er ikke skrevet.

---

# Lektion 6.4: Planlæg opgaver, der kører selv

- id: chatgpt-6-4
- Modul: 6 · Agenter
- Niveau: 4
- Læringsmål (én sætning): Brugeren kan sætte en tilbagevendende opgave op med tidspunkt, indhold, grundlag og godkendelse, så den kan køre uden opsyn.
- Rytme: kort
- Plankrav hos OpenAI: Plus anbefales. Antal aktive opgaver ved tjek: 5 på Plus, 10 på Business, 15 på Pro. Gratis og Go: TJEK (hjælpecenteret siger 3, prissiden siger ingen). Opgaver, der starter på en hændelse i fx Gmail eller Slack, kræver Plus.
- Status hos OpenAI: Aktuel. Tjekket 20.–26. november 2026.
- Anslået tid: 8 min.
- Opdateret: 5. december 2026

## Miwas indledning
- Med kontekst: Nogle ting laver du hver uge på præcis samme måde, {fornavn}. Én af dem skal ChatGPT overtage nu.
- Fallback: Nogle ting laver du hver uge på præcis samme måde. Én af dem skal ChatGPT overtage nu.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En planlagt opgave kører igen og igen. Du skriver den én gang, og ChatGPT løser den, når tiden er inde.

  Den kan starte på to måder:

  - **På et tidspunkt.** "Hver mandag kl. 8."
  - **På en hændelse.** "Når der kommer en mail med ordet klage i emnet." Det kræver et betalt abonnement, og at programmet er forbundet.

  En opgave, der kører uden dig, skal være mere præcis end en, du selv sidder ved. Fortæl fire ting:

  - **Hvornår den skal køre.**
  - **Hvad den skal lave.** Og hvordan resultatet skal se ud. Samme format hver gang.
  - **Hvad den skal bygge på.** Hvilke filer, hvilket projekt, hvilket program.
  - **Hvad der skal ske med resultatet.** Skal den vise det til dig eller sende det videre? Skal det til andre, så lad den vente, til du har sagt ja.

  Du har et begrænset antal aktive opgaver, og antallet afhænger af dit abonnement. Brug dem på det, der faktisk gentager sig.

  Kig på dine planlagte opgaver en gang om måneden. Slet en opgave, hvis ingen længere læser resultatet. Og en opgave, der bygger på en fil, som ikke bliver opdateret, sender den samme status uge efter uge.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: ret prompten
- Opgave, egen opgave (med pladsholdere): En kollega vil sætte opgaven herunder til at køre af sig selv. Ret den, så den passer til noget, du selv gør fast inden for {opgave_3}, og så den kan køre uden dig. Skriv ikke navne eller fortrolige tal.
- Opgave, egen opgave (fallback): En kollega vil sætte opgaven herunder til at køre af sig selv. Ret den, så den passer til noget, du selv gør fast, og så den kan køre uden dig. Skriv ikke navne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim vil have en ugentlig status på leveringerne til Bølgegrøn Kaffe og har skrevet opgaven herunder. Ret den, så den kan køre uden Kim, og så intet bliver sendt til kunden, før Kim har sagt ja.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): "Send mig en status hver uge." TJEK: om øvemiljøet kan vise en planlagt opgave, der "kører" og beder om godkendelse. Kan det ikke det, bedømmes kun den rettede prompt.
- Kriterier:
  1. id: hvornaar | beskrivelse: Angiver et bestemt tidspunkt eller en bestemt hændelse.
  2. id: indhold_format | beskrivelse: Angiver, hvad status skal indeholde, og i hvilket format.
  3. id: grundlag | beskrivelse: Angiver, hvad opgaven skal bygge på, fx en fil, et projekt eller et program.
  4. id: godkendelse | beskrivelse: Angiver, hvad der skal ske med resultatet, og at intet sendes til andre uden godkendelse.
- Hint 1: Hvad ville en vikar spørge om, hvis vikaren skulle lave den status for dig?
- Hint 2: Tag de fire ting én ad gangen: hvornår, hvad, bygget på hvad, og hvad der skal ske med resultatet.
- Hint 3 (eksempel på god løsning): "Hver mandag kl. 8: Lav en status på sidste uges leveringer til vores største kunde ud fra leveringsarket i projektet. Vis antal leveringer, antal forsinkede og den længste forsinkelse, i tre linjer og en lille tabel. Vis den til mig først. Send den ikke til kunden, før jeg har godkendt."
- Facit (kun lette typer): En god rettelse har tidspunkt, indhold og fast format, grundlag og et trin, hvor du godkender, før noget sendes videre.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Send mig en god status hver mandag."

## Miwas afrunding
Nu kører den selv hver mandag. I sidste modul gør du din bedste arbejdsgang til noget, hele teamet kan bruge.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Antal aktive opgaver pr. abonnement, hvilke programmer der kan starte en opgave, og om gratisudgaven har funktionen. Tallene står kun i metadata og ikke i teksten, brugeren læser.
- Kilde til fakta: OpenAIs hjælpecenter om planlagte opgaver og prisside, tjekket 20.–26. november 2026. De to kilder er uenige om gratisudgaven. De gamle lektioner 17.1 og 17.2 er ikke skrevet.
