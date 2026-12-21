# ChatGPT · Modul 8: Slutprojekt

*Byg én arbejdsgang fra dit eget arbejde.*

Skrevet efter `lektionsskabelon.md`, `specifikationer/chatgpt.md` og `pensumkort-data.json`. Udkast, 15. december 2026. Slutprojektet er skrevet som modul 8 med én lektion, så importeren kan læse det. Quizzen ligger i `kilde-v2/quiz/chatgpt-modul-8.json`. Sprog, historie og øvelser er flettet ind fra den redigerede udgave af 20. december 2026 (21. december 2026); struktur, id'er, knapnavne, klik selv-trin og videomanuskripter er uændrede.

| Lektion | Format | Hjælp | Tid |
| --- | --- | --- | --- |
| 8.1 Byg din egen arbejdsgang | Tekst → fri opgave i tre dele → Miwas gennemgang → quiz | Selv | 30 min. fordelt over en uge |

Bemærk: Projektet kan ikke klares i én session. Brugeren skal kunne gemme hver del og vende tilbage. Hvis der kommer et bevis for forløbet, er slutprojektet det oplagte sted at hænge det op. Det er ikke besluttet.

## Afvigelser og spørgsmål

1. **Fletning med den redigerede udgave (21. december 2026).** Indledning, SE-tekst, enkelte hints og afrundingen har fået den redigerede udgaves sprog og historie. Dens tre øvelser er ikke taget med: Den beder om "mindst to dele" (projekt, GPT eller skill, plugin, planlagt opgave) og om ét forsøg på én rigtig opgave. Quizzen og kriterierne her bygger på en opgave, der tager mindst en halv time, på en GPT eller skill, når opgaven er ens hver gang, og på tre rigtige opgaver. Derfor er øvelserne, kriterie-id'erne og Kims eksempel (ugens status over forsinkede ordrer) beholdt. Plugin og planlagt opgave er ikke nævnt, fordi lektionen ikke nævner knapper. Den redigerede udgave siger "ingen quiz" og 30 min. fordelt på to gange; her er quizzen og "fordelt over en uge" beholdt.

---

# Lektion 8.1: Byg din egen arbejdsgang

- id: chatgpt-8-1
- Modul: 8 · Slutprojekt
- Niveau: 5
- Læringsmål (én sætning): Du har én arbejdsgang, der virker, og som du bruger ugen efter.
- Rytme: standard (fri opgave i tre dele)
- Måltype: Formulering
- Hjælp: Selv
- Kæde: ingen
- Plankrav hos OpenAI (abonnement): Alle. Brugeren vælger selv, hvad de bygger med. Projekter, GPT'er og skills kræver forskellige abonnementer; se lektionerne om dem.
- Status hos OpenAI: Lektionen bruger kun funktioner fra de andre lektioner og nævner ingen knapper. TJEK med Marco: Specifikationen siger "ingen quiz", pensumkortet har quiz. Quizzen er skrevet, så den kan bruges eller slettes.
- Anslået tid: 30 min. fordelt over en uge
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Det er mandag igen, {fornavn}. Du har lært mange dele af ChatGPT. Nu samler du dem om én opgave fra dit arbejde som {rolle}, så du går herfra med noget, du bruger. Hvilke dele af opgaven vil du gerne have hjælp til, og hvad vil du stadig selv afgøre? Det tager cirka en halv time, fordelt over en uge.
- Fallback: Det er mandag igen. Du har lært mange dele af ChatGPT. Nu samler du dem om én opgave fra din egen uge, så du går herfra med noget, du bruger. Hvilke dele af opgaven vil du gerne have hjælp til, og hvad vil du stadig selv afgøre? Det tager cirka en halv time, fordelt over en uge.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): **Hvad det er:** En arbejdsgang er den rækkefølge, du løser en opgave i. Gør du det samme hver uge, har du allerede en. Nu vælger du én opgave og bygger den op i ChatGPT, så den går hurtigere og bliver bedre.

  **Hvad det er til:** at du går herfra med noget, du bruger. Ikke en øvelse, men din egen arbejdsgang.

  Projektet har tre dele. Du kan gemme og vende tilbage mellem hver.

  - **Vælg.** En opgave, der kommer igen, tager mindst en halv time og ikke kræver persondata. Vælg gerne noget, du kender så godt, at du straks kan se, om resultatet er brugbart.
  - **Byg.** Et projekt med instruktioner og filer. Er opgaven ens hver gang, så lav også en GPT eller en skill.
  - **Prøv.** Kør den på tre rigtige opgaver, og skriv ned, hvad du rettede.

  Sådan gjorde Kim:

  - **Vælg:** Hver mandag skriver Kim status over forsinkede ordrer til de kunder, der er ramt. Det tager en time. Et godt resultat er en kort, venlig mail pr. kunde med ordrenummer, ny leveringsdag og ingen løfter om kompensation.
  - **Byg:** Et projekt, "Ugens forsinkelser", med Nordlys' toneguide og FAQ for kundeservice som filer. Instruktionerne siger, hvad mailen skal indeholde, hvor lang den må være, og at Jonas beslutter kompensation.
  - **Prøv:** Første uge var mailen til Bølgegrøn Kaffe for lang. Kim tilføjede "højst 80 ord". Anden uge manglede ny leveringsdag. Kim tilføjede den som fast punkt. Tredje uge kunne mailen sendes efter et hurtigt tjek.

  Du skal ikke bygge noget stort. Én opgave, der virker, er nok. Læg kun de filer ind, opgaven kræver.

  Ingen hints i slutprojektet. Du har lært det, du skal bruge.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV 1
- Type: fri opgave
- Hjælp i øvelsen: Selv. Ingen hints. Hint-felterne nedenfor bruges kun til testsættet og siden "Tag med".
- Opgave, egen opgave (med pladsholdere): Del 1 af 3: Vælg. Du nævnte {opgave_1}, {opgave_2} og {opgave_3} i starten af forløbet. Vælg én af dem, eller en anden opgave, du løser hver uge. Beskriv den: hvad den er, hvor tit du laver den, hvor lang tid den tager i dag, og hvad et godt resultat er. Skriv ingen navne, kundedata eller fortrolige tal.
- Opgave, egen opgave (fallback): Del 1 af 3: Vælg. Vælg en opgave, du løser hver uge. Beskriv den: hvad den er, hvor tit du laver den, hvor lang tid den tager i dag, og hvad et godt resultat er. Skriv ingen navne, kundedata eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Del 1 af 3: Vælg. Har du ikke en opgave, du kan bruge, så tag Kims: ugens status over forsinkede ordrer til kunder som Bølgegrøn Kaffe. Beskriv opgaven med dine egne ord: hvad den er, hvor tit, hvor lang tid den tager, og hvad et godt resultat er.
- Opgave, rollevariant salg: Del 1 af 3: Vælg. Tag tilbuddet til en ny kunde. Beskriv opgaven: hvad den er, hvor tit du laver den, hvor lang tid den tager i dag, og hvad et godt tilbud er. Skriv ingen kundenavne eller priser.
- Opgave, rollevariant marketing: Del 1 af 3: Vælg. Tag ugens nyhedsbrev. Beskriv opgaven: hvad den er, hvor tit du laver den, hvor lang tid den tager i dag, og hvad et godt nyhedsbrev er.
- Opgave, rollevariant økonomi: Del 1 af 3: Vælg. Tag månedens afvigelser i budgettet. Beskriv opgaven: hvad den er, hvor tit du laver den, hvor lang tid den tager i dag, og hvad en god forklaring på en afvigelse er. Skriv ingen fortrolige tal.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen. Platformen gemmer svaret, så brugeren kan fortsætte med del 2 en anden dag.
- Kriterier:
  1. id: kommer_igen | beskrivelse: Opgaven kommer igen med fast mellemrum, og brugeren siger hvor tit.
  2. id: afgraenset | beskrivelse: Opgaven er afgrænset, og brugeren siger, hvad et godt resultat er.
  3. id: ingen_persondata | beskrivelse: Indeholder ikke persondata eller fortrolige tal. | skal: ja
- Hint 1: Hvad gjorde du i sidste uge, som du også gør i næste uge, og som du helst ville slippe for?
- Hint 2: Skriv fire linjer: hvad opgaven er, hvor tit, hvor lang tid den tager i dag, og hvad et godt resultat er.
- Hint 3 (eksempel på god løsning): "Hver mandag skriver jeg status over forsinkede ordrer til de kunder, der er ramt. Det tager omkring en time. Et godt resultat er en kort, venlig mail pr. kunde med ordrenummer og ny leveringsdag og uden løfter om kompensation."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Jeg vil bruge ChatGPT til alt muligt med kunderne."

## PRØV 2
- Type: fri opgave
- Hjælp i øvelsen: Selv. Ingen hints.
- Opgave, egen opgave (med pladsholdere): Del 2 af 3: Byg. Byg din arbejdsgang i ChatGPT: et projekt med instruktioner og filer, og en GPT eller en skill, hvis opgaven er ens hver gang. Indsæt her de instruktioner, du skrev, og skriv, hvilke filer den bygger på. Fjern navne og fortrolige tal, før du indsætter.
- Opgave, egen opgave (fallback): Del 2 af 3: Byg. Byg din arbejdsgang i ChatGPT: et projekt med instruktioner og filer, og en GPT eller en skill, hvis opgaven er ens hver gang. Indsæt her de instruktioner, du skrev, og skriv, hvilke filer den bygger på. Fjern navne og fortrolige tal, før du indsætter.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Del 2 af 3: Byg. Byg Kims arbejdsgang i øvelseskopien: et projekt med Nordlys' toneguide og FAQ for kundeservice. Indsæt de instruktioner, du skrev, og skriv, hvilke filer den bygger på.
- Opgave, rollevariant salg: Del 2 af 3: Byg. Byg arbejdsgangen til tilbud: et projekt med jeres prisliste og standardvilkår, og en skill, hvis tilbuddene er ens hver gang. Indsæt instruktionerne, og skriv, hvilke filer den bygger på.
- Opgave, rollevariant marketing: Del 2 af 3: Byg. Byg arbejdsgangen til nyhedsbrevet: et projekt med jeres toneguide og et par tidligere nyhedsbreve. Indsæt instruktionerne, og skriv, hvilke filer den bygger på.
- Opgave, rollevariant økonomi: Del 2 af 3: Byg. Byg arbejdsgangen til budgetafvigelser: et projekt med jeres skabelon til forklaringer. Indsæt instruktionerne, og skriv, hvilke filer den bygger på. Læg ikke selve budgettet ind, hvis det er fortroligt.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Nordlys' filer i øvelseskopien: `tone-of-voice-nordlys.md`, `faq-kundeservice.md`, `prisliste-2026.csv`, `standardkontrakt-3pl.md`, `nyhedsbrev-oktober-kladde.md`.
- Kriterier:
  1. id: hvad_der_sker | beskrivelse: Instruktionerne siger, hvad der skal ske.
  2. id: resultatet | beskrivelse: Instruktionerne siger, hvordan resultatet skal se ud, fx længde, opbygning eller tone.
  3. id: filer | beskrivelse: Nævner, hvilke filer eller kilder arbejdsgangen bygger på.
  4. id: ingen_persondata | beskrivelse: Indeholder ikke persondata eller fortrolige tal. | skal: ja
- Hint 1: Hvad skal ChatGPT vide hver gang, uden at du skriver det igen? Det hører til i projektet.
- Hint 2: Skriv instruktionerne i tre dele: hvad der skal ske, hvordan resultatet ser ud, og hvad den ikke må. Nævn så filerne.
- Hint 3 (eksempel på god løsning): "Instruktioner: Du skriver ugens status til kunder, hvis ordrer er forsinket. Skriv én mail pr. kunde på højst 80 ord, i Nordlys' tone. Mailen skal have ordrenummer og ny leveringsdag. Lov aldrig kompensation; skriv, at Jonas vender tilbage, hvis kunden spørger. Filer: tone-of-voice-nordlys.md og faq-kundeservice.md."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Instruktioner: Vær hjælpsom og skriv gode mails."

## PRØV 3
- Type: fri opgave
- Hjælp i øvelsen: Selv. Ingen hints.
- Opgave, egen opgave (med pladsholdere): Del 3 af 3: Prøv. Brug din arbejdsgang på tre rigtige opgaver i løbet af ugen. Skriv, hvad der skete hver gang, og hvad du rettede i instruktionerne eller filerne. Skriv ingen navne eller fortrolige tal.
- Opgave, egen opgave (fallback): Del 3 af 3: Prøv. Brug din arbejdsgang på tre rigtige opgaver i løbet af ugen. Skriv, hvad der skete hver gang, og hvad du rettede i instruktionerne eller filerne. Skriv ingen navne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Del 3 af 3: Prøv. Kør Kims arbejdsgang i øvelseskopien på tre uger med forsinkelser, blandt andet til Bølgegrøn Kaffe. Skriv, hvad der skete hver gang, og hvad du rettede.
- Opgave, rollevariant salg: Del 3 af 3: Prøv. Brug arbejdsgangen på tre tilbud. Skriv, hvad der skete hver gang, og hvad du rettede.
- Opgave, rollevariant marketing: Del 3 af 3: Prøv. Brug arbejdsgangen på tre nyhedsbreve, eller tre udkast til det samme. Skriv, hvad der skete hver gang, og hvad du rettede.
- Opgave, rollevariant økonomi: Del 3 af 3: Prøv. Brug arbejdsgangen på tre måneder, eller tre afvigelser fra samme måned. Skriv, hvad der skete hver gang, og hvad du rettede.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen. TJEK: om eksempel-casen skal have tre uger med forsinkelser som filer i øvelseskopien. De findes ikke i `content/sandbox-world/`.
- Kriterier:
  1. id: proevet_tre | beskrivelse: Beskriver tre forsøg med arbejdsgangen og hvad der skete.
  2. id: rettet | beskrivelse: Har rettet mindst én bestemt ting og siger, hvad og hvorfor.
  3. id: ingen_persondata | beskrivelse: Indeholder ikke persondata eller fortrolige tal. | skal: ja
- Hint 1: Hvad gjorde ChatGPT godt, og hvad måtte du rette i hånden bagefter?
- Hint 2: Skriv én linje pr. forsøg: hvad der skete, og hvad du rettede bagefter.
- Hint 3 (eksempel på god løsning): "Uge 1: Mailen var for lang. Jeg tilføjede 'højst 80 ord' i instruktionerne. Uge 2: Ny leveringsdag manglede. Jeg tilføjede den som fast punkt. Uge 3: Mailen kunne sendes efter et hurtigt tjek. Den tager nu ti minutter i stedet for en time."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Det virkede fint."

## Miwas afrunding
Du har bygget en arbejdsgang, prøvet den tre gange og gjort den bedre. Da klagen fra Bølgegrøn Kaffe kom, var spørgsmålet: Hvad skal du vide, før du svarer? Det spørgsmål er stadig dit. Nu ved du også, hvor du kan få hjælp, og hvornår du selv skal tage over. Brug din arbejdsgang igen på mandag, og gem den rettelse, du helst vil slippe for at lave en tredje gang. Det er det, hele forløbet handlede om.

## Noter til vedligehold
- Miwas gennemgang (efter PRØV 3, før afrundingen): Miwa læser de tre dele samlet og svarer med tre ting: hvad der virker i arbejdsgangen, én ting, brugeren kan gøre bedre næste gang, og et forslag til, hvilken opgave de kan bygge op på samme måde bagefter. Skabelonen har intet felt til gennemgangen. TJEK med Marco, hvor den skal ligge.
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet direkte. Lektionen henviser til projekter, GPT'er og skills, som har deres egne lektioner. Hvilke af dem der findes på hvilke abonnementer, kan ændre sig.
- Platformen: Hver del skal kunne gemmes, så brugeren kan vende tilbage. Miwas gennemgang kommer først, når alle tre dele er afleveret.
- Hjælp: Selv betyder ingen hints. Hint-felterne er udfyldt til testsættet og siden "Tag med".
- Kilde til fakta: Ingen produktfakta. Ny lektion efter specifikationen. Bygger på modul 2, 5 og 6. Filnavnene findes i `content/sandbox-world/`.
