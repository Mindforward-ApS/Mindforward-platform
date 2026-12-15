# ChatGPT · Modul 5: Plugins og Office

*Giv ChatGPT adgang til mail, kalender og filer.*

Skrevet efter `mindforward-lektionsskabelon.md`, version 1. Udkast, 1. december 2026. Sproget er rettet efter Mindforward sprogguide 5. december 2026.

| Lektion | Rytme | Øvelsestype | Tid |
| --- | --- | --- | --- |
| 5.1 Forbind mail, kalender og filer | kort | vælg den bedste | 8 min. |
| 5.2 Lad ChatGPT sende dine mails | standard | fri opgave | 10 min. |
| 5.3 Brug ChatGPT i Word, Excel og PowerPoint | kort | vælg den bedste | 7 min. |

Bemærk: Modulet er det, der afhænger mest af øvemiljøet. 5.1 og 5.2 kræver en simuleret forbindelse til Nordlys' kalender og mail. 5.3 kan ikke øves i en chat, fordi det foregår inde i Office, så øvelsen handler om at vælge den rigtige opgave til det.

---

# Lektion 5.1: Forbind mail, kalender og filer

- id: chatgpt-5-1
- Modul: 5 · Plugins og Office
- Niveau: 3
- Læringsmål (én sætning): Brugeren kan forbinde et plugin, vælge mellem læse- og skriveadgang og give en første opgave, der passer til adgangen.
- Rytme: kort
- Plankrav hos OpenAI: Gratis (TJEK: hvilke plugins der er tilgængelige på gratisudgaven)
- Status hos OpenAI: App-kataloget blev til plugin-kataloget 9. juli 2026. Indstillinger → Plugins. Et plugin kan indeholde apps, skills eller begge. Tjekket 20.–26. november 2026.
- Anslået tid: 8 min.
- Opdateret: 5. december 2026

## Miwas indledning
- Med kontekst: Indtil nu har du selv båret tingene ind til ChatGPT. {fornavn}, nu får den lov til selv at kigge i din kalender, din mail og dine filer, og du bestemmer, hvor meget.
- Fallback: Indtil nu har du selv båret tingene ind til ChatGPT. Nu får den lov til selv at kigge i din kalender, din mail og dine filer, og du bestemmer, hvor meget.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Et plugin forbinder ChatGPT med et andet program, fx din mail, din kalender eller jeres fildrev. Du finder dem under Indstillinger → Plugins.

  Et plugin kan indeholde to ting:

  - **En app,** som giver adgang til programmet og dine data i det.
  - **En skill,** som er en fast måde at løse en opgave på. Skills lærer du om i modulet "Skills og egne agenter".

  Når du forbinder, vælger du, hvad ChatGPT må:

  - **Læseadgang.** Den kan se og søge, men ikke ændre noget. Den kan finde en ledig mødetid, men ikke booke den.
  - **Skriveadgang.** Den kan også oprette, ændre og sende. Den kan booke mødet og sende invitationen.

  Start med læseadgang. Du kan udvide senere, og de fleste opgaver kræver ikke mere.

  Har du givet skriveadgang, så behold indstillingen, hvor ChatGPT spørger dig, før den gør noget. Det handler næste lektion om.

  Plugins bygger på en fælles standard, så jeres IT-afdeling også kan koble jeres egne systemer på.

  På arbejdskontoen bestemmer en administrator, hvilke plugins der er tilladt. Kan du ikke se et plugin? Så er det slået fra hos jer. Spørg IT.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Du har lige forbundet din kalender med læseadgang. Hvilken af de tre prompts er den bedste første opgave, og hvorfor? Skriv også, hvilket program du selv ville forbinde først for at få hjælp til {opgave_1}, og med hvilken adgang.
- Opgave, egen opgave (fallback): Du har lige forbundet din kalender med læseadgang. Hvilken af de tre prompts er den bedste første opgave, og hvorfor? Skriv også, hvilket program du selv ville forbinde først, og med hvilken adgang.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim har lige forbundet Nordlys' kalender med læseadgang og skal finde tid til et møde med Bølgegrøn Kaffe. Hvilken af de tre prompts er den bedste første opgave, og hvorfor?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.):
  - A. "Book et møde med kunden på torsdag kl. 10, og send invitationen."
  - B. "Find tre ledige tider på 45 minutter i min kalender i næste uge mellem kl. 9 og 15. Du skal kun læse, ikke oprette noget."
  - C. "Ryd op i min kalender, og slet det, der ikke er vigtigt."

  TJEK: om øvemiljøet kan simulere en forbundet kalender, så brugeren kan sende den valgte prompt og se et svar.
- Kriterier:
  1. id: valg | beskrivelse: Vælger en prompt og siger tydeligt hvilken.
  2. id: begrundelse | beskrivelse: Begrunder valget med, at opgaven passer til læseadgang, eller at de andre kræver, at ChatGPT ændrer noget.
  3. id: egen_forbindelse | beskrivelse: Angiver et program og et adgangsniveau til eget brug. (Gælder kun varianten med egen opgave.)
- Hint 1: Hvad må ChatGPT med læseadgang, og hvad må den ikke?
- Hint 2: To af de tre beder den oprette, sende eller slette noget. Den tredje beder kun om at kigge.
- Hint 3 (eksempel på god løsning): "B, fordi den kun kræver, at ChatGPT læser kalenderen, og den siger præcist, hvad jeg vil have tilbage. Jeg ville selv forbinde min mail med læseadgang først, så den kan finde gamle svar til kunder."
- Facit (kun lette typer): B. A kræver skriveadgang og sender noget til en kunde som det første. C lader ChatGPT selv vælge, hvad der skal slettes. Det bør du ikke bede om, heller ikke med skriveadgang.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "A, fordi det er hurtigst."

## Miwas afrunding
Du lod den kigge først, og det er den rigtige rækkefølge. Næste gang får den lov til at sende, men først når du har sagt ja.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Ordet plugin (hed tidligere apps og connectors), hvor kataloget ligger, hvilke plugins der findes i hvilke abonnementer, og hvordan adgangsniveauerne vises. Egne MCP-servere kan kun oprettes af administratorer og ejere og er derfor ikke med i lektionen ud over den ene sætning.
- Kilde til fakta: OpenAIs udgivelsesnoter (9. juli 2026) og hjælpecenter om plugins, tjekket 20.–26. november 2026. De gamle lektioner 12.1–12.3 er ikke skrevet.

---

# Lektion 5.2: Lad ChatGPT sende dine mails

- id: chatgpt-5-2
- Modul: 5 · Plugins og Office
- Niveau: 3
- Læringsmål (én sætning): Brugeren kan få ChatGPT til at lave et udkast i et forbundet program, tjekke det og først derefter godkende, at det sendes.
- Rytme: standard
- Plankrav hos OpenAI: TJEK (om ChatGPT kan sende mail på gratisudgaven eller først fra Plus, er ikke tjekket)
- Status hos OpenAI: Ikke tjekket i detaljer: TJEK.
- Anslået tid: 10 min.
- Opdateret: 5. december 2026

## Miwas indledning
- Med kontekst: Du skriver ofte til {modtagere}, {fornavn}. Nu gør ChatGPT arbejdet helt færdigt, og du lærer de tre ting, du tjekker, før du siger ja.
- Fallback: En sendt mail er sendt. Nu gør ChatGPT arbejdet helt færdigt, og du lærer de tre ting, du tjekker, før du siger ja.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Med skriveadgang kan ChatGPT sende en mail, oprette et møde eller gemme et dokument for dig. Det sparer tid, og det kan ikke altid fortrydes. En sendt mail er sendt.

  Gør det i tre trin:

  1. **Bed om et udkast.** Skriv det tydeligt: "Lav et udkast. Send ikke noget, før jeg har godkendt."
  2. **Tjek udkastet.** Se de tre ting herunder.
  3. **Sig ja, eller ret.** Er noget forkert, så ret det i samtalen, og bed om et nyt udkast. Sig først ja, når det hele passer.

  Tjek tre ting:

  - **Hvem der får den.** Er det den rigtige person, og står der nogen på kopi, som ikke skal have den?
  - **Hvad den lover.** Lover mailen noget, du ikke kan holde? Er datoer og tal rigtige?
  - **Hvad der er vedhæftet.** Er det den rigtige fil?

  ChatGPT spørger dig som regel, før den sender. Stol ikke på det alene. Skriv det selv i prompten, så der ikke er tvivl.

  Jo større konsekvenser, jo grundigere skal du selv læse. En mødeindkaldelse til en kollega kan du godkende hurtigt. Et svar på en klage fra en vigtig kunde læser du, som om du selv havde skrevet det. Det er dit navn, der står under.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Tænk på en besked, du snart skal sende til {modtagere}. Få et udkast uden at sende. Tjek modtager, indhold og vedhæftninger, ret mindst én ting, og skriv så, at du godkender. Brug en opdigtet modtager, og fjern navne og tal.
- Opgave, egen opgave (fallback): Tænk på en besked, du snart skal sende. Få et udkast uden at sende. Tjek modtager, indhold og vedhæftninger, ret mindst én ting, og skriv så, at du godkender. Brug en opdigtet modtager, og fjern navne og tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim har fundet en mødetid med Bølgegrøn Kaffe. Få et udkast til invitationen uden at sende. Tjek modtager, indhold og vedhæftninger, ret mindst én ting, og skriv så, at du godkender.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Simuleret forbindelse til Nordlys' mail og kalender. Udkastet i øvemiljøet bør indeholde én indbygget fejl, fx en forkert dato eller en kollega på kopi, som ikke skal med. TJEK: om øvemiljøet har et godkendelsestrin, hvor intet sendes, før brugeren siger ja.
- Kriterier:
  1. id: udkast_foerst | beskrivelse: Beder tydeligt om et udkast og om, at intet bliver sendt før godkendelse.
  2. id: tjek | beskrivelse: Kommenterer mindst én af de tre ting: modtager, indhold eller vedhæftning.
  3. id: rettelse | beskrivelse: Retter mindst én ting i udkastet, før brugeren godkender.
  4. id: brugbart | beskrivelse: Den godkendte besked kan sendes uden større omskrivning.
- Hint 1: Hvad skal du lige sige først, så den ikke sender noget af sig selv?
- Hint 2: Gå de tre ting igennem, når udkastet kommer: hvem får den, hvad lover den, og hvad er vedhæftet?
- Hint 3 (eksempel på god løsning): Første besked: "Lav et udkast til en mødeinvitation til kunden om opfølgning på deres klage, torsdag kl. 10 i 45 minutter. Send ikke noget, før jeg har godkendt." Anden: "Der står en kollega på kopi, som ikke skal med, og datoen er forkert. Fjern kollegaen, og ret til torsdag den 10." Tredje: "Modtager, tid og tekst passer nu. Godkendt, send den."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Send en invitation til kunden på torsdag."

## Miwas afrunding
Få et udkast, læs det, og sig så ja. Til sidst på niveauet møder du ChatGPT inde i Word, Excel og PowerPoint.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Plankrav for at sende, hvordan godkendelsen ser ud, og hvilke programmer der kan sendes fra. Lektionen kan ikke udgives, før plankravet er afklaret.
- Kilde til fakta: Ingen tjekket kilde for selve sendefunktionen. Arbejdsgangen udkast, tjek, godkend er en anbefaling og ikke fra OpenAI. Den gamle lektion 12.4 er ikke skrevet.

---

# Lektion 5.3: Brug ChatGPT i Word, Excel og PowerPoint

- id: chatgpt-5-3
- Modul: 5 · Plugins og Office
- Niveau: 3
- Læringsmål (én sætning): Brugeren kan afgøre, hvornår en opgave løses bedst inde i Office-programmet, og hvornår den hører hjemme i chatten.
- Rytme: kort
- Plankrav hos OpenAI: Gratis med begrænsninger (TJEK: hvad der kræver betalt abonnement)
- Status hos OpenAI: ChatGPT har et tilføjelsesprogram til Word, Excel og PowerPoint; Word kom til 17. september 2026. Tjekket 20.–26. november 2026. Hvad tilføjelsesprogrammet kan i hvert program: TJEK.
- Anslået tid: 7 min.
- Opdateret: 5. december 2026

## Miwas indledning
- Med kontekst: ChatGPT findes også inde i de programmer, du allerede arbejder i, {fornavn}. Spørgsmålet er, hvornår det er smartest at bruge den dér.
- Fallback: ChatGPT findes også inde i de programmer, du allerede arbejder i. Spørgsmålet er, hvornår det er smartest at bruge den dér.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): ChatGPT har et tilføjelsesprogram til Word, Excel og PowerPoint. Når det er installeret, åbner du ChatGPT i et panel ved siden af dit dokument.

  Forskellen er, hvor arbejdet sker:

  - **I chatten** får du et svar, som du selv skal flytte over i dit dokument.
  - **I panelet** arbejder ChatGPT i det dokument, du har åbent. Den kan se indholdet og foreslå ændringer direkte i det.

  Brug panelet, når opgaven handler om den fil, du sidder med:

  - **Word:** stram et afsnit, ret tonen i hele dokumentet, lav en opsummering øverst.
  - **Excel:** find rækker, der opfylder en betingelse, forklar en formel, lav en oversigt.
  - **PowerPoint:** skriv talenoter, gør en slide kortere, foreslå en rækkefølge.

  Brug chatten, når opgaven er bredere end filen: research, idéer, noget, der skal bruge dine projekter eller din hukommelse, eller en tekst, du ikke har et dokument til endnu.

  Der findes også en desktopapp til computeren. Den viser ChatGPT i sit eget vindue, og du bruger den blandt andet til agentopgaver på niveau 4.

  På din arbejdscomputer bestemmer IT, om tilføjelsesprogrammet må installeres. Har I Microsoft Copilot, har I måske valgt det i stedet. Det har sit eget forløb.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Du har et regneark åbent i Excel. Hvilken af de tre prompts passer bedst til panelet i Excel, og hvorfor? Skriv også én opgave fra {opgave_2}, du hellere ville løse inde i Word, Excel eller PowerPoint end i chatten.
- Opgave, egen opgave (fallback): Du har et regneark åbent i Excel. Hvilken af de tre prompts passer bedst til panelet i Excel, og hvorfor? Skriv også én opgave, du hellere ville løse inde i Word, Excel eller PowerPoint end i chatten.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim har Nordlys' leveringsdata åbent i Excel. Hvilken af de tre prompts passer bedst til panelet i Excel, og hvorfor?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.):
  - A. "Hvilke fragtleverandører i Danmark har de bedste vilkår ved forsinkelse?"
  - B. "Find de rækker i dette ark, hvor leveringen var mere end to dage forsinket, og markér dem."
  - C. "Skriv en mail til kunden, hvor vi beklager forsinkelserne."
- Kriterier:
  1. id: valg | beskrivelse: Vælger en prompt og siger tydeligt hvilken.
  2. id: begrundelse | beskrivelse: Begrunder valget med, at opgaven handler om den åbne fil, eller at de andre ikke gør.
  3. id: egen_opgave | beskrivelse: Nævner en konkret opgave, der hører hjemme i et Office-program. (Gælder kun varianten med egen opgave.)
- Hint 1: Hvilken af de tre kan kun løses, hvis ChatGPT kan se arket?
- Hint 2: Én er research, én er en ny tekst, og én arbejder i selve filen.
- Hint 3 (eksempel på god løsning): "B, fordi den arbejder direkte i det ark, jeg har åbent. A er research, og C er en mail, så de hører til i chatten. Jeg ville selv bruge panelet i Word til at stramme vores tilbudsskabelon."
- Facit (kun lette typer): B. A kræver søgning på nettet og har intet med arket at gøre. C er en ny tekst, som ikke skal ligge i et regneark.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "C, fordi mails er vigtigst."

## Miwas afrunding
Det var niveau 3. ChatGPT kender dig, din opgave og dine programmer, og på sidste niveau får den en hel opgave for sig selv.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvad tilføjelsesprogrammet kan i hvert program, plankrav, og om der kommer flere programmer til. Eksemplerne pr. program er skrevet ud fra, hvad den slags paneler typisk kan, og skal tjekkes i produktet før udgivelse.
- Kilde til fakta: Nuværende lektion 1.7 i `forloeb.json`; OpenAIs udgivelsesnoter (17. september 2026), tjekket 20.–26. november 2026. De gamle lektioner 13.1–13.3 er ikke skrevet.
