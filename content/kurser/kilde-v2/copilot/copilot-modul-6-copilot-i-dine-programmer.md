# Copilot · Modul 6: Copilot i dine programmer

*Brug det hele i Outlook, Teams, Word og Excel.*

Ny udgave 15. december 2026 efter `lektionsskabelon.md` (med afsnittet KLIK SELV), `specifikationer/copilot.md`, formatreglerne og pensumkortet. Intet i modulet er prøvet i en rigtig Copilot-konto. Knapnavne og menuer er derfor skrevet generelt, og alt usikkert står som TJEK i Status. Niveau 3. Quizzen ligger i `kilde-v2/quiz/copilot-modul-6.json`. Sprog, historie og øvelser er flettet ind fra den redigerede udgave af 20. december 2026 (21. december 2026); struktur, id'er, knapnavne, klik selv-trin og videomanuskripter er uændrede.

Modulet ligger efter Agenter, fordi brugeren her tager instruktioner, filer, færdigheder og agenter med ind i de programmer, de arbejder i hver dag. Hver lektion foregår i en øvelseskopi af programmet.

| Lektion | Måltype | Hjælp | Format | Rytme | Licens | Tid |
| --- | --- | --- | --- | --- | --- | --- |
| 6.1 Svar på mails i Outlook | Betjening + skrivning | Vist (kæde: Outlook) | Video → Klik selv → Tekstfelt → Quiz | dobbelt øvelse | Nej | 10 min. |
| 6.2 Få overblik over indbakken | Betjening | Støttet (kæde: Outlook) | Tekst → Klik selv → Quiz | kort | Delvist | 6 min. |
| 6.3 Få et referat af dit Teams-møde | Tilsyn | Vist | Video → Klik selv → Quiz | kort | Ja | 8 min. |
| 6.4 Skriv og ret i Word | Betjening + skrivning | Vist | Video → Klik selv → Tekstfelt → Quiz | dobbelt øvelse | 2.000+ | 10 min. |
| 6.5 Forstå og skriv formler i Excel | Betjening | Vist (kæde: Excel) | Tekst → Klik selv → Quiz | kort | 2.000+ | 7 min. |
| 6.6 Find mønstre i dine tal | Betjening + skrivning | Støttet (kæde: Excel) | Tekst → Klik selv → Tekstfelt → Quiz | dobbelt øvelse | 2.000+ | 10 min. |

Bemærk: "2.000+" betyder, at Copilot i Word, Excel og PowerPoint ifølge avisartikler kun kræver licens i virksomheder med over 2.000 brugere. Det er ikke bekræftet af Microsoft (TJEK). Pensumkortet giver 6.5 en teaser til 6.6, men 6.5 har ingen video. Teaseren er derfor lagt i Miwas afrunding.

## Afvigelser og spørgsmål

1. **Fletning med den redigerede udgave (21. december 2026).** Miwas indledninger og afrundinger, SE-teksterne i 6.2, 6.5 og 6.6 og de frie opgaver i 6.1, 6.4 og 6.6 har fået sprog og historie fra den redigerede udgave. Ikke taget med: datoen "tirsdag den 3." rettet til "onsdag den 4." i 6.1 (klik selv og video bruger torsdag rettet til fredag kl. 7–10, som står i kundens mail), "otte mails" og "Ali venter på dig" i 6.2 (tråden har syv indlæg, og det er kunden, der venter på salgschefens beslutning), videoen i 6.6 (lektionen er tekst her), pivottabel og Analyst i 6.6 (ikke set i appen; Status siger, at lektionen ikke nævner Analyst endnu), eksemplet med lagerets omsætning på 2,5 % som tjekrække i 6.5 (klik selv tjekker Husleje, Leasing varebiler og Marketing) og sætningerne om fotoet af tavlen (findes ikke i dette forløb). De frie opgaver beder ikke længere om en rettelse i et udkast, fordi deltageren kun skriver sin besked; kriteriet `rettelse` i 6.1 er derfor skiftet ud med `indhold`. Ingen nye lektioner.

---

# Lektion 6.1: Svar på mails i Outlook

- id: copilot-6-1
- Modul: 6 · Copilot i dine programmer
- Niveau: 3
- Måltype: Betjening + skrivning
- Hjælp: Vist
- Kæde: Outlook
- Læringsmål (én sætning): Du kan få et udkast til et svar i Outlook, rette tone og fakta og selv trykke send.
- Rytme: dobbelt øvelse
- Licens: Nej
- Plankrav hos Microsoft: Copilot Chat findes i sidepanelet i Outlook også uden licens.
- Status hos Microsoft: Fakta fra PDF'ens tjek 14. december 2026: Copilot Chat findes i sidepanelet i Outlook også uden licens. TJEK: om man kan få et udkast direkte i mailen uden licens, eller kun via sidepanelet. TJEK: hvad knappen til et udkast hedder.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Her er klagen fra Bølgegrøn Kaffe igen, {fornavn}. Nu skal du svare i Outlook. Når du selv skriver til {modtagere}, hvilken sætning læser du så en ekstra gang, før du sender?
- Fallback: Her er klagen fra Bølgegrøn Kaffe igen. Nu skal du svare i Outlook. Hvilken sætning ville du læse en ekstra gang, før du sender?

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Copilot i Outlook skriver et udkast til et svar, mens du står i mailen. Copilot Chat findes i sidepanelet i Outlook, også uden licens.

  Den er til de mails, der tager tid at formulere: klager, afslag, svar med mange fakta. Du får et udkast at rette i, ikke en tom side. I videoen svarer Kim på klagen fra Bølgegrøn Kaffe.

  Sådan gør du:

  - **Bed om et udkast.** Sig tone og længde, og sig, hvad mailen ikke må love. "Venlig og konkret, højst 150 ord. Lov ikke kompensation."
  - **Ret tonen.** Lyder det for stift eller for blødt, så bed om en ny tone. Hvordan tone virker, lærte du i "Skriv mails i den rigtige tone".
  - **Tjek fakta.** Navne, datoer og løfter. Hold dem op mod mailen og jeres filer, som du lærte i "Tjek arbejdet, før du sender". Er der nogen, der har sagt ja til det, du lover kunden?
  - **Du trykker selv send.** Copilot skriver udkastet. Det er dig, der sender det, og dit navn, der står under.
- Video, titel: Fra klage til svar
- Video, længde: 1:50
- Video, manuskript:
  1. Skærm: Outlook. Klagen fra Hanne hos Bølgegrøn Kaffe er åben: tre forsinkede leverancer, næste levering fredag kl. 7–10.
     Speak: "Kim har fået en klage fra Bølgegrøn Kaffe. Tre leverancer er kommet for sent, og kunden vil have svar."
  2. Skærm: Copilot åbnes. Kim skriver: "Skriv et svar. Venlig og konkret tone, højst 150 ord. Lov ikke kompensation. Det beslutter salgschefen."
     Speak: "Kim beder om et udkast. Hun siger tone og længde, og hun siger, hvad mailen ikke må love."
  3. Skærm: Udkastet. Det er korrekt, men stift. Kim skriver: "Gør det mere personligt, og undskyld én gang."
     Speak: "Udkastet er korrekt, men lyder som et brev fra en myndighed. Hun beder om en ny tone."
  4. Skærm: Det nye udkast. Datoen for næste levering står som torsdag. Kim markerer den.
     Speak: "Nu tjekker hun fakta. Udkastet skriver torsdag. I kundens mail står der fredag mellem syv og ti."
  5. Skærm: Kim retter datoen og læser mailen igennem en sidste gang.
     Speak: "Hun retter datoen og læser det hele igennem."
  6. Skærm: Kim trykker send.
     Speak: "Til sidst trykker hun selv send. Copilot skrev udkastet. Det er Kims navn, der står under."
  7. Skærm (teaser, 8 sek.): Indbakken med mange ulæste mails og en lang tråd øverst.
     Speak: "Næste gang starter du her, i en fyldt indbakke, med en tråd, ingen orker at læse forfra."

## KLIK SELV
- Skærme: Outlook med klagen fra Bølgegrøn Kaffe; Copilot i sidepanelet med tre færdige forslag til hver besked; to udkast, hvor det andet har en forkert dag; knappen Send. Skærmen viser tydeligt, at det er en øvelseskopi.
- Hjælp: markering fra start, hint efter 2 fejlklik.
- Miwas indledning: Nu svarer du på klagen. Jeg giver dig én ting ad gangen.
- Trin:
  1. instruktion: Åbn klagen fra Bølgegrøn Kaffe. | mål: Mailen "Klage: 3 forsinkede leverancer" | kvittering: Klagen er åben. Læg mærke til datoen for næste levering. | fejlklik: "Driftsstatus: forsinkelser": Det er fragtpartnerens mail. Find kundens klage. | hint: Mailen lyser op.
  2. instruktion: Bed Copilot om et udkast. Vælg den besked, der siger tone, længde og hvad mailen ikke må love. | mål: Forslaget "Skriv et svar. Venlig og konkret tone, højst 150 ord. Lov ikke kompensation." | kvittering: Du har et udkast. Læs det, før du gør noget. | fejlklik: "Svar på mailen": Så bestemmer Copilot selv tone og længde, og den kan komme til at love noget. | hint: Forslaget lyser op.
  3. instruktion: Udkastet lyder stift. Ret tonen. | mål: Forslaget "Gør det mere personligt, og undskyld én gang." | kvittering: Tonen er rettet. Nu lyder det som en person og ikke et brev fra en myndighed. | fejlklik: "Gør det kortere": Længden er fin. Det er tonen, der skal rettes. | hint: Forslaget lyser op.
  4. instruktion: En dag i udkastet passer ikke med kundens mail. Find den, og ret den. | mål: Ordet "torsdag" → forslaget "fredag mellem kl. 7 og 10" | kvittering: Rettet. I kundens mail står der fredag mellem kl. 7 og 10. | fejlklik: Ordrenumrene: De passer med kundens mail. Find dagen for næste levering. | hint: Ordet lyser op.
  5. instruktion: Mailen er tjekket. Send den. | mål: Send | kvittering: Sendt. Copilot skrev udkastet, men det var dig, der tjekkede og sendte det. | fejlklik: Knappen til at kassere udkastet: Så forsvinder dit svar. Send det. | hint: Send lyser op.
- Miwas afrunding: Nu står der fredag mellem kl. 7 og 10 i den mail, kunden får. Den rettelse var vigtigere end alle ændringerne i tonen.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Tænk på en mail fra {modtagere}, som du skal svare på. Skriv din besked til Copilot. Hvad skal svaret indeholde, hvor langt skal det være, hvilken tone skal det have, og hvad må det ikke love? Skriv ikke navne, kundedata eller fortrolige tal.
- Opgave, egen opgave (fallback): Tænk på en mail, du skal svare på. Skriv din besked til Copilot. Sig indhold, tone og længde. Hvad må svaret ikke love? Skriv ikke navne, kundedata eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Du åbner en ny sag. Fjordlys Møbler mener ikke, de skal betale returgebyr for returer med transportskader. Salgschefen har ikke besluttet noget endnu. Bed Copilot om et udkast til et svar. Sig indhold, tone og længde, og sæt en grænse for, hvad du kan love kunden.
- Opgave, rollevariant salg: En indkøber beder om en rabat, som du ikke kan give. Bed Copilot om et udkast. Sig indhold, tone og længde, og skriv, hvad svaret ikke må love.
- Opgave, rollevariant marketing: En samarbejdspartner spørger, om I vil være med i en kampagne, I ikke har tid til. Bed Copilot om et udkast. Sig indhold, tone og længde, og skriv, hvad svaret ikke må love.
- Opgave, rollevariant økonomi: Kragsø Vin mener, at september-fakturaen for palleleje er for høj. Tallene er ikke tjekket endnu. Bed Copilot om et udkast. Sig indhold, tone og længde, og skriv, hvad svaret ikke må love.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Tråden om returneringer hos Fjordlys Møbler og mailen om fakturaen fra Kragsø Vin ligger i øvelseskopiens indbakke. Standardkontrakten (returgebyr i § 7) og prislisten 2026 (returhåndtering 18 kr. pr. retur) ligger som filer.
- Kriterier:
  1. id: tone_laengde | beskrivelse: Siger, hvilken tone og længde svaret skal have.
  2. id: ikke_love | beskrivelse: Siger, hvad mailen ikke må love.
  3. id: indhold | beskrivelse: Siger, hvad svaret skal indeholde.
  4. id: ingen_navne | beskrivelse: Indeholder ikke navne på rigtige personer eller kunder. (Gælder kun varianten med egen opgave.) | skal: ja
- Hint 1: Hvad skal modtageren vide, og hvad må mailen ikke love, før nogen har besluttet det?
- Hint 2: Skriv fire ting i din besked: indholdet, tonen, længden og ét forbud.
- Hint 3 (eksempel på god løsning): "Skriv et kort, venligt svar til kunden om returgebyret, højst seks linjer. Forklar, at gebyret er vores faste gebyr for returhåndtering, og at det står i § 7 i kontrakten. Skriv, at vi ser på returerne med transportskader. Lov ikke, at gebyret bliver fjernet. Det beslutter salgschefen."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Svar på mailen."

## Miwas afrunding
Du har set, hvad en enkelt dag betyder for kunden. Sådan en oplysning er let at overse, når den står midt i en lang mailtråd. Næste gang får du overblik over en fyldt indbakke.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvor Copilot ligger i Outlook, og om udkast direkte i mailen kræver licens. Outlook har fået nyt udseende flere gange i 2026.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 6.1, og PDF'ens tjek 14. december 2026. Klagen er mail `m02` i `content/sandbox-world/mail.json` (næste levering fredag kl. 7–10, ingen lovet kompensation). Fjordlys-sagen er `m08`; returgebyret står i standardkontraktens § 7. Returhåndtering 18 kr. pr. retur står i `content/sandbox-world/files/prisliste-2026.csv`. Den frie opgave er flettet med den redigerede udgave 21. december 2026; rollevarianterne salg og marketing bruger ikke længere en mail i øvelseskopien.

---

# Lektion 6.2: Få overblik over indbakken

- id: copilot-6-2
- Modul: 6 · Copilot i dine programmer
- Niveau: 3
- Måltype: Betjening
- Hjælp: Støttet
- Kæde: Outlook
- Læringsmål (én sætning): Du kan få en lang tråd opsummeret, finde ud af, hvem der venter på hvad, og finde en mail ved at spørge.
- Rytme: kort
- Licens: Delvist. TJEK
- Plankrav hos Microsoft: Delvist. PDF'en siger, at Copilot i Outlook med indbakke og kalender bliver for brugere uden licens (TJEK).
- Status hos Microsoft: TJEK: hvad der virker uden licens. PDF'en siger, at Copilot i Outlook med indbakke og kalender bliver for brugere uden licens, men det er ikke prøvet. TJEK: om man kan finde en mail ved at spørge Copilot uden licens.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Tråden om returneringer hos Fjordlys Møbler er blevet lang, {fornavn}. Tænk, hvis der midt i den står et spørgsmål, som alle regner med, at du svarer på. I "Svar på mails i Outlook" bad du om et udkast. Nu får du overblik, før du svarer.
- Fallback: Tråden om returneringer hos Fjordlys Møbler er blevet lang. Tænk, hvis der midt i den står et spørgsmål, som alle regner med, at du svarer på. I "Svar på mails i Outlook" bad du om et udkast. Nu får du overblik, før du svarer.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): I Outlook kan du bede Copilot læse en lang tråd og pege på de steder, hvor nogen venter på svar. Den kan også finde en mail, når du spørger, som du ville spørge en kollega.

  Det er til de dage, hvor indbakken er fuld, og du skal vide, hvad der haster. Og til de gange, hvor du husker kunden og sagen, men har glemt, hvad der stod i emnelinjen.

  Her er tre måder at begynde på:

  - **Få overblik over en tråd.** Spørg, hvad tråden handler om, og hvem der venter på hvad. "Opsummér tråden. Hvem venter på svar, og fra hvem?"
  - **Spørg i stedet for at søge.** Kan du ikke huske afsenderen eller ordet i emnelinjen, så beskriv sagen: "Find mailen om fakturaen fra Kragsø Vin." Kender du fakturanummeret, er en almindelig søgning ofte lige så hurtig.
  - **Få en liste til i dag.** "Hvilke mails skal jeg svare på i dag?"

  Opsummeringen giver dig et sted at begynde. Åbn først den mail, der kræver svar fra dig.

  - **Læs selv det vigtige.** Skal du svare, beslutte eller love noget, så læs selve mailen. En bisætning som "medmindre vi hører andet inden fredag" kan afgøre, om du skal gøre noget i dag.

  Hvad der virker uden licens, er ikke helt på plads. Har du ikke licens, så lav øvelsen i øvelseskopien.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: Outlook med en fyldt indbakke; tråden "SV: Returneringer Fjordlys Møbler"; Copilot i sidepanelet med tre færdige forslag til hver besked. Skærmen viser tydeligt, at det er en øvelseskopi.
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Licens: Øvelsen kører i øvelseskopien.
- Miwas indledning: Kim skal til møde med Fjordlys Møbler i morgen. Tråden er lang. Få overblikket.
- Trin:
  1. instruktion: Åbn tråden om returneringer hos Fjordlys Møbler. | mål: Tråden "SV: Returneringer Fjordlys Møbler" | kvittering: Tråden er lang. Du skal ikke læse den forfra. | fejlklik: "Påmindelse: kundemøde Fjordlys i morgen": Det er kalenderen. Find tråden om returneringer. | hint: Tråden lyser op.
  2. instruktion: Bed om en opsummering af tråden. | mål: Forslaget "Opsummér tråden." | kvittering: Kunden mener ikke, de skal betale gebyr for returer med transportskader. Lageret har fundet ud af, at 8 af 12 er skadet i transporten. | fejlklik: "Svar på tråden": Du skal vide, hvad den handler om, før du svarer. | hint: Forslaget lyser op.
  3. instruktion: Find ud af, hvem der venter på hvad. | mål: Forslaget "Hvem venter på svar, og fra hvem?" | kvittering: Kunden venter på, om gebyret for de 8 transportskader bliver frafaldet. Det skal salgschefen beslutte. | fejlklik: "Opsummér tråden kortere": Du har opsummeringen. Nu skal du vide, hvem der venter. | hint: Forslaget lyser op.
  4. instruktion: Sara har bedt dig se på en faktura fra Kragsø Vin. Find mailen ved at spørge Copilot. | mål: Forslaget "Find mailen om fakturaen fra Kragsø Vin." | kvittering: Der er den. Du fandt den uden at huske afsender eller emnelinje. | fejlklik: Søgefeltet: Det virker også, men så skal du kende ordene i mailen. Spørg Copilot i stedet. | hint: Forslaget lyser op.
- Miwas afrunding: Kunden venter på svar om gebyret, og det skal salgschefen beslutte. Mailen om fakturaen fra Kragsø Vin er en anden sag. Nu har du fundet begge dele. Læs selv det, du skal svare på.

## Alternativ uden licens
- Øvelse: Samme klik selv i øvelseskopien.
- Miwa siger: Hvad der virker uden licens i Outlook, er ikke helt på plads (TJEK). Prøv det i din egen Outlook. Virker det ikke, så øv det her, til du får licens.
- Forslag fra skribenten. Specifikationen har intet alternativ til lektionen.

## Miwas afrunding
Du ved nu, hvad tråden handler om, og hvem der venter. Næste gang skal du vide, hvad Ali præcis sagde om lagerplads på driftsmødet. Det finder du med Copilot i Teams.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvad der virker uden licens i Outlook, og om man kan finde mails ved at spørge.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 6.2. Tråden er mail `m08` i `content/sandbox-world/mail.json` (8 af 12 skadede returer skyldes transporten; salgschefen beslutter). Specifikationen siger "en tråd med otte mails"; `m08` har syv indlæg. Øvelseskopien kan få et ekstra indlæg, eller tallet kan udgå. Fakturamailen er `m22`.

---

# Lektion 6.3: Få et referat af dit Teams-møde

- id: copilot-6-3
- Modul: 6 · Copilot i dine programmer
- Niveau: 3
- Måltype: Tilsyn
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan få beslutninger og opgaver fra et Teams-møde og stille spørgsmål til mødet bagefter.
- Rytme: kort
- Licens: Ja
- Plankrav hos Microsoft: Copilot i Teams kræver licens.
- Status hos Microsoft: Fakta fra PDF'ens tjek 14. december 2026: Copilot i Teams kræver licens. TJEK: hvor Copilot åbnes i et møde, og hvordan man slår optagelse og transskription til i dag.
- Anslået tid: 8 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: På driftsmødet i uge 40 blev der talt om ekstra lagerplads, {fornavn}. Skulle Ali undersøge mulighederne, eller var det allerede besluttet at leje mere plads? Her ser du, hvordan Copilot finder beslutninger og opgaver fra mødet, og hvad der skal være på plads, før det virker.
- Fallback: På driftsmødet i uge 40 blev der talt om ekstra lagerplads. Skulle Ali undersøge mulighederne, eller var det allerede besluttet at leje mere plads? Her ser du, hvordan Copilot finder beslutninger og opgaver fra mødet, og hvad der skal være på plads, før det virker.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Copilot i Teams kan lave et referat af et møde og svare på spørgsmål om det bagefter. Det kræver licens.

  Det er til de møder, hvor beslutninger og opgaver skal skrives ned. Hvordan et godt referat ser ud, lærte du i "Lav et referat, der kan bruges".

  Sådan gør du:

  - **Optag eller transskribér mødet.** Copilot kan kun lave et referat, når mødet er optaget eller transskriberet.
  - **Sig det til deltagerne først.** Alle skal vide, at mødet bliver optaget, før I går i gang.
  - **Bed om tre ting.** Beslutninger. Opgaver med ansvarlig og frist. Åbne spørgsmål.
  - **Spørg til det, du mangler.** "Hvad sagde Ali om lagerkapaciteten?"
  - **Hold referatet op mod det, du selv husker.** Er en beslutning blevet til en snak, er et forslag blevet til en beslutning, eller mangler der en opgave, så ret det.

  Har du ikke licens, kan du vedhæfte mødenoterne i Copilot Chat og bede om det samme.
- Video, titel: Fra møde til referat
- Video, længde: 1:40
- Video, manuskript:
  1. Skærm: Teams. Driftsmødet i uge 40 starter. Ali, Kim og Peter er med.
     Speak: "Driftsmødet starter. Før de går i gang, siger Ali, at mødet bliver optaget og transskriberet."
  2. Skærm: Mødet er slut. Kim åbner mødet i Teams og åbner Copilot.
     Speak: "Mødet er slut. Kim åbner det igen og spørger Copilot."
  3. Skærm: Kim skriver: "Hvilke beslutninger blev der truffet?" Svaret viser fem beslutninger.
     Speak: "Først beslutningerne. Fem i alt."
  4. Skærm: Kim skriver: "Hvilke opgaver blev der fordelt? Med ansvarlig og frist." Svaret viser en tabel.
     Speak: "Så opgaverne, med hvem der har dem, og hvornår de skal være færdige."
  5. Skærm: Kim skriver: "Hvad sagde Ali om lagerkapaciteten i uge 47 til 51?" Svaret: Der er ingen plan, hvis belægningen går over 95 procent. Ali undersøger midlertidig lagerplads.
     Speak: "Kim kan også spørge til noget bestemt. Hvad sagde Ali om lagerkapaciteten?"
  6. Skærm: Kim sammenligner referatet med sine egne noter og retter en frist.
     Speak: "Til sidst holder hun referatet op mod det, hun selv husker. Én frist var forkert. Den retter hun."

## KLIK SELV
- Skærme: Teams med driftsmødet i uge 40 (optaget og transskriberet); Copilot i mødet med tre færdige forslag til hver besked. Skærmen viser tydeligt, at det er en øvelseskopi.
- Hjælp: markering fra start, hint efter 2 fejlklik.
- Licens: Øvelsen kører i øvelseskopien. Uden licens: vedhæft mødenoterne i Copilot Chat, og bed om det samme.
- Miwas indledning: Driftsmødet er slut. Få beslutningerne og opgaverne ud af det.
- Trin:
  1. instruktion: Åbn driftsmødet fra uge 40. | mål: Mødet "Driftsmøde uge 40" | kvittering: Mødet blev optaget og transskriberet, så Copilot har noget at arbejde med. | fejlklik: "Julefrokost": Det er en anden aftale. Find driftsmødet. | hint: Mødet lyser op.
  2. instruktion: Åbn Copilot i mødet. | mål: Copilot | kvittering: Copilot er klar til at svare på spørgsmål om mødet. | fejlklik: Chatten i mødet: Den er til deltagerne. Du leder efter Copilot. | hint: Copilot lyser op.
  3. instruktion: Bed om de beslutninger, der blev truffet. | mål: Forslaget "Hvilke beslutninger blev der truffet?" | kvittering: Fem beslutninger, blandt andet ekstra reolplads og cut-off kl. 13 i uge 47–51. | fejlklik: "Opsummér mødet": Så får du det hele. Du skal have beslutningerne for sig. | hint: Forslaget lyser op.
  4. instruktion: Bed om opgaverne, med hvem der har dem. | mål: Forslaget "Hvilke opgaver blev der fordelt? Med ansvarlig og frist." | kvittering: Nu kan du se, hvem der skal gøre hvad. | fejlklik: "Hvem deltog i mødet?": Det ved du allerede. Du skal have opgaverne. | hint: Forslaget lyser op.
  5. instruktion: Spørg, hvad Ali sagde om lagerkapaciteten. | mål: Forslaget "Hvad sagde Ali om lagerkapaciteten i uge 47 til 51?" | kvittering: Der er ingen plan, hvis belægningen går over 95 %. Ali undersøger midlertidig lagerplads uden for huset. | fejlklik: "Hvad sagde Ali?": Det er for bredt. Spørg til det emne, du vil vide noget om. | hint: Forslaget lyser op.
- Miwas afrunding: Fristen kl. 13 er besluttet. Ali skal undersøge, om I kan leje ekstra plads. Det er stadig et åbent spørgsmål, om I gør det. Hold det op mod det, du selv husker.

## Alternativ uden licens
- Øvelse: Samme klik selv i øvelseskopien.
- Miwa siger: Copilot i Teams kræver licens. Uden licens vedhæfter du mødenoterne i Copilot Chat og beder om det samme: beslutninger, opgaver med ansvarlig og frist, og åbne spørgsmål.

## Miwas afrunding
Du ved nu, hvad der skal være slået til, og hvad du beder om. Forskellen på en beslutning og en opgave skal Mette kunne se, når hun læser dit notat om julesæsonen. Det skriver du næste gang i Word.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvor Copilot åbnes i et Teams-møde, hvordan optagelse og transskription slås til, og licenskravet.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 6.3, og PDF'ens tjek 14. december 2026. Indholdet kommer fra `content/sandbox-world/files/moedereferat-driftsmoede-uge-40.md`. Ny fil: en udskrift af driftsmødet i uge 40, så øvelseskopien har noget at svare ud fra.

---

# Lektion 6.4: Skriv og ret i Word

- id: copilot-6-4
- Modul: 6 · Copilot i dine programmer
- Niveau: 3
- Måltype: Betjening + skrivning
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan få overblik over et dokument, få et udkast ud fra en disposition og en fil og rette ét afsnit ad gangen i Word.
- Rytme: dobbelt øvelse
- Licens: 2.000+
- Plankrav hos Microsoft: Ifølge avisartikler kræver Copilot i Word kun licens i virksomheder med over 2.000 brugere (TJEK).
- Status hos Microsoft: TJEK: grænsen på 2.000 brugere er ikke bekræftet af Microsoft. TJEK: agent mode i Word: hvad det er, og om det skal med her. TJEK: hvordan man åbner Copilot i Word efter det nye udseende.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: "Vi lejer ekstra lagerplads." Den sætning går lidt længere, end Ali gjorde på mødet, {fornavn}. Læg referatet ved siden af dig, mens du skriver til Mette. Her bestiller du et udkast i Word og retter ét afsnit ad gangen.
- Fallback: "Vi lejer ekstra lagerplads." Den sætning går lidt længere, end Ali gjorde på mødet. Læg referatet ved siden af dig, mens du skriver til Mette. Her bestiller du et udkast i Word og retter ét afsnit ad gangen.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Copilot i Word kan opsummere et dokument, skrive et udkast og rette et afsnit, mens du står i dokumentet.

  Det er til de dokumenter, hvor den tomme side er det sværeste: notater, oplæg og breve. Og til lange dokumenter, du har fået og skal forstå hurtigt.

  Sådan gør du:

  - **Opsummér et dokument, du har fået.** "Hvad er de fem vigtigste punkter?"
  - **Bestil et udkast.** Sig formål og modtager, giv en disposition, og henvis til den fil, udkastet skal bygge på. Så kan du tjekke, hvad der faktisk står i kilden.
  - **Ret ét afsnit ad gangen.** "Skriv andet afsnit om, så det er kortere og nævner fristen." Retter du det hele på én gang, kan du ikke se, hvad der er ændret.
  - **Brug det, du har sat op.** Dine instruktioner fra "Fortæl Copilot, hvordan den skal svare" og jeres toneguide gør udkastet mere jeres.

  Har din virksomhed over 2.000 brugere, og har du ikke licens, så vedhæft dokumentet i Copilot Chat, og bed om det samme dér.
- Video, titel: Fra disposition til udkast
- Video, længde: 1:50
- Video, manuskript:
  1. Skærm: Word. Standardkontrakten er åben. Kim åbner Copilot og skriver: "Hvad er de fem vigtigste punkter for en ny kunde?"
     Speak: "Kim skal sætte sig ind i standardkontrakten. Hun beder Copilot om de fem vigtigste punkter for en ny kunde."
  2. Skærm: Svaret med fem punkter og paragrafnumre.
     Speak: "Hun får fem punkter, hvert med sin paragraf, så hun kan slå dem op."
  3. Skærm: Et tomt dokument. Kim skriver: "Skriv et notat til direktøren om julesæsonen. Formål: beslutte, om vi skal leje ekstra lagerplads. Disposition: 1) Status, 2) Risiko, 3) Forslag. Brug referatet fra driftsmødet i uge 40."
     Speak: "Nu skal hun skrive et notat. Hun siger formål og modtager, giver en disposition og henviser til mødereferatet."
  4. Skærm: Udkastet med tre afsnit.
     Speak: "Udkastet følger dispositionen. Første afsnit er fint."
  5. Skærm: Kim markerer andet afsnit og skriver: "Gør afsnittet kortere, og nævn grænsen på 95 procent."
     Speak: "Andet afsnit er for langt. Hun retter kun det."
  6. Skærm: Det rettede afsnit. Resten af notatet er uændret.
     Speak: "Ét afsnit ad gangen. Så kan hun se præcis, hvad der er ændret."

## KLIK SELV
- Skærme: Word med standardkontrakten; et tomt dokument; Copilot i Word med tre færdige forslag til hver besked; et udkast med tre afsnit. Skærmen viser tydeligt, at det er en øvelseskopi.
- Hjælp: markering fra start, hint efter 2 fejlklik.
- Licens: Øvelsen kører i øvelseskopien. Uden licens i en virksomhed over 2.000 brugere: vedhæft dokumentet i Copilot Chat.
- Miwas indledning: Først får du overblik over kontrakten. Så bestiller du et notat og retter ét afsnit.
- Trin:
  1. instruktion: Åbn standardkontrakten. | mål: Filen "Standardkontrakt 3PL" | kvittering: Kontrakten er åben. Den er lang, så du starter med et overblik. | fejlklik: "Salgspræsentation 2026": Det er en anden fil. Find kontrakten. | hint: Filen lyser op.
  2. instruktion: Bed om en opsummering. | mål: Forslaget "Hvad er de fem vigtigste punkter for en ny kunde? Skriv paragraffen ved hvert punkt." | kvittering: Fem punkter med paragraffer. Så kan du slå dem op. | fejlklik: "Skriv kontrakten om": Du skal forstå den, ikke ændre den. | hint: Forslaget lyser op.
  3. instruktion: Åbn et tomt dokument til notatet. | mål: Nyt tomt dokument | kvittering: Klar. Nu bestiller du udkastet. | fejlklik: Kontrakten: Du skal ikke skrive i den. Åbn et nyt dokument. | hint: Nyt dokument lyser op.
  4. instruktion: Bed om et udkast. Vælg den bestilling, der har formål, modtager, disposition og kilde. | mål: Forslaget "Skriv et notat til direktøren om julesæsonen. Formål: beslutte, om vi skal leje ekstra lagerplads. Disposition: 1) Status, 2) Risiko, 3) Forslag. Brug referatet fra driftsmødet i uge 40." | kvittering: Udkastet følger dispositionen og bygger på referatet. | fejlklik: "Skriv et notat om julesæsonen": Copilot ved ikke, hvem det er til, eller hvad det skal bygge på. | hint: Forslaget lyser op.
  5. instruktion: Andet afsnit er for langt. Ret kun det. | mål: Andet afsnit → forslaget "Gør afsnittet kortere, og nævn grænsen på 95 %." | kvittering: Kun andet afsnit er rettet. Så kan du se, hvad der er ændret. | fejlklik: "Gør hele notatet kortere": Så ændrer Copilot også de afsnit, der var fine. | hint: Afsnittet lyser op.
- Miwas afrunding: Du har fået overblik, bestilt et udkast og rettet ét afsnit. Nu kan Mette læse andet afsnit uden at lede efter grænsen på 95 %.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Tænk på et dokument fra dit arbejde med {opgave_1}. Skriv bestillingen til Copilot: formål, modtager, disposition og kilde. Skriv ikke navne, kundedata eller fortrolige tal.
- Opgave, egen opgave (fallback): Tænk på et dokument, du skal skrive i den kommende tid. Skriv bestillingen til Copilot: formål, modtager, disposition og kilde. Skriv ikke navne, kundedata eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Bed Copilot skrive et notat til direktøren om julesæsonen. Hvad skal hun kunne beslutte, og hvordan vil du bygge notatet op? Brug referatet fra driftsmødet i uge 40 som kilde.
- Opgave, rollevariant salg: Skriv bestillingen på et tilbudsbrev til en ny lagerkunde. Brug prislisten 2026 som kilde.
- Opgave, rollevariant marketing: Skriv bestillingen på en artikel til nyhedsbrevet om juleugerne. Brug referatet fra driftsmødet i uge 40 og toneguiden.
- Opgave, rollevariant økonomi: Skriv bestillingen på et notat til direktøren om lagerets resultat. Brug Budget 2026 som kilde.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Mødereferatet fra uge 40, lagerbelægningen for uge 40–52, prislisten 2026, toneguiden og Budget 2026 ligger i øvelseskopien.
- Kriterier:
  1. id: formaal_modtager | beskrivelse: Siger, hvad dokumentet skal bruges til, og hvem der skal læse det.
  2. id: disposition | beskrivelse: Har en disposition med mindst tre punkter.
  3. id: kilde | beskrivelse: Siger, hvilken fil eller hvilke oplysninger udkastet skal bygge på.
- Hint 1: Hvad skal læseren kunne gøre, når de har læst dokumentet?
- Hint 2: Skriv én sætning om formålet, én om modtageren, tre punkter i dispositionen og den fil, Copilot skal bruge.
- Hint 3 (eksempel på god løsning): "Skriv et notat til direktøren om julesæsonen, højst én side. Formålet er, at hun kan beslutte, om vi skal leje ekstra lagerplads i uge 47–51. Disposition: 1) Situationen, 2) Tre muligheder, 3) Min anbefaling. Byg på referatet fra driftsmødet i uge 40 og lagerbelægningen for uge 40–52. Markér, hvor der mangler oplysninger eller en vurdering fra mig."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Skriv et notat om julen."

## Alternativ uden licens
- Gælder brugere i virksomheder, hvor Copilot i Word kræver licens (TJEK: grænsen på 2.000 brugere).
- Øvelse: Samme klik selv i øvelseskopien. Den frie opgave er den samme.
- Miwa siger: Har du ikke Copilot i Word, så vedhæft dokumentet i Copilot Chat, og bed om det samme dér. Sæt udkastet ind i Word bagefter.

## Miwas afrunding
Du har bestilt et udkast med formål, modtager, disposition og kilde. Når Mette spørger, hvordan lageret ligger i forhold til budgettet, skal du kunne vise hende regnestykket. Næste gang bruger du Copilot til formler i Excel.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Licensgrænsen på 2.000 brugere, agent mode i Word, og hvordan Copilot åbnes i Word.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 6.4. Notatets indhold bygger på `content/sandbox-world/files/moedereferat-driftsmoede-uge-40.md` (ingen plan over 95 % belægning) og `lagerbelaegning-uge-40-52.csv`. Direktøren er Mette Krogh (`employees.json`). Ali undersøger midlertidig ekstern lagerplads ifølge referatet; det er en løs ende, ikke en beslutning.

---

# Lektion 6.5: Forstå og skriv formler i Excel

- id: copilot-6-5
- Modul: 6 · Copilot i dine programmer
- Niveau: 3
- Måltype: Betjening
- Hjælp: Vist
- Kæde: Excel
- Læringsmål (én sætning): Du kan få en formel forklaret og få en ny formel, som du selv tjekker på tre rækker.
- Rytme: kort
- Licens: 2.000+
- Plankrav hos Microsoft: Ifølge avisartikler kræver Copilot i Excel kun licens i virksomheder med over 2.000 brugere (TJEK).
- Status hos Microsoft: TJEK: grænsen på 2.000 brugere er ikke bekræftet af Microsoft. TJEK: hvordan man åbner Copilot i Excel, og om man kan markere en celle og spørge til formlen i den.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Du overtager Budget 2026, {fornavn}. Der står et tal i cellen, men når du klikker på den, får du en hel linje med bogstaver, tal og parenteser. Hvor begynder du? Her får du Copilot til at forklare formlen og skrive en ny, som du selv kan tjekke.
- Fallback: Du overtager Budget 2026. Der står et tal i cellen, men når du klikker på den, får du en hel linje med bogstaver, tal og parenteser. Hvor begynder du? Her får du Copilot til at forklare formlen og skrive en ny, som du selv kan tjekke.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): I Excel kan Copilot forklare en formel med almindelige ord og foreslå en ny, når du fortæller, hvad du vil regne ud.

  Det er til de regneark, du har arvet, og til de beregninger, du ikke selv kan huske, hvordan man skriver. I budgettet vil du fx vide, hvor mange procent en post ligger over eller under det, I havde regnet med.

  Gå frem i to trin:

  - **Bed om en forklaring.** Markér cellen, og spørg: "Hvad gør formlen her?" Copilot forklarer, hvilke celler den regner på, og hvordan.
  - **Bed om en formel, ikke et tal.** "Skriv en formel, der viser afvigelsen fra budget i procent."

  Hvorfor bede om selve formlen?

  - **Et tal** viser kun resultatet. Du kan ikke se, hvilke celler der indgik, så du kan ikke tjekke det.
  - **En formel** viser dig regnestykket. Du kan tjekke cellerne og se, hvad der sker, når du ændrer et tal.

  Tjek bagefter:

  - **Prøv formlen på tre rækker.** Vælg tre rækker, du kan regne i hovedet. Marketing står til 485.000 kr. mod et budget på 500.000 kr. Forskellen er 15.000 kr., og det er 3 % af budgettet. Passer de tre rækker, passer formlen sikkert også på resten.
  - **Brug ikke en formel, du ikke forstår.** Kan du ikke forklare den til den næste, der overtager arket, så bed om en forklaring, før du sætter den ind.

  Har din virksomhed over 2.000 brugere, og har du ikke licens, så vedhæft regnearket i Copilot Chat, og bed om formlen dér.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: Excel med Budget 2026 (kolonne A–H: Post, Q1–Q4, I alt, Budget, Afvigelse); Copilot i Excel med tre færdige forslag til hver besked; en ny kolonne "Afvigelse i %". Skærmen viser tydeligt, at det er en øvelseskopi.
- Hjælp: markering fra start, hint efter 2 fejlklik.
- Licens: Øvelsen kører i øvelseskopien. Uden licens i en virksomhed over 2.000 brugere: vedhæft regnearket i Copilot Chat.
- Miwas indledning: Kim har arvet Budget 2026. En af formlerne ser mærkelig ud. Find ud af, hvad den gør, og få så en ny formel.
- Trin:
  1. instruktion: Åbn Budget 2026. | mål: Filen "Budget 2026" | kvittering: Regnearket er åbent. | fejlklik: "Prisliste 2026": Det er en anden fil. Find budgettet. | hint: Filen lyser op.
  2. instruktion: Markér cellen med I alt for brændstof. | mål: Celle F8 | kvittering: Formlen står øverst: =SUM(B8:D8). | fejlklik: Budget for brændstof: Det er budgettallet. Find I alt. | hint: Cellen lyser op.
  3. instruktion: Bed Copilot forklare formlen. | mål: Forslaget "Hvad gør formlen her?" | kvittering: Formlen lægger kun Q1, Q2 og Q3 sammen. Q4 er ikke med. Derfor ser brændstof billigere ud, end det er. | fejlklik: "Ret formlen": Forstå den først. Så ved du, hvad der skal rettes. | hint: Forslaget lyser op.
  4. instruktion: Nu skal du have afvigelsen fra budget i procent for alle rækker. Bed om det, du kan tjekke. | mål: Forslaget "Skriv en formel til en ny kolonne, der viser afvigelsen fra budget i procent." | kvittering: Du har en formel. Den kan du tjekke. | fejlklik: "Hvad er afvigelsen i procent for overtid?": Så får du ét tal, du ikke kan tjekke. Bed om en formel. | hint: Forslaget lyser op.
  5. instruktion: Sæt formlen ind i den nye kolonne. | mål: Indsæt | kvittering: Formlen er sat ind for alle rækker. Nu tjekker du den. | fejlklik: Kolonne H, Afvigelse: Den er i kroner. Formlen skal i den nye kolonne. | hint: Indsæt lyser op.
  6. instruktion: Tjek formlen på tre rækker, du kan regne i hovedet. | mål: Rækkerne Husleje, Leasing varebiler og Marketing | kvittering: Husleje og leasing står på 0 %, og marketing er 3 % fra budget. Det kan du regne i hovedet, og formlen passer. | fejlklik: Omsætning lager: Den er svær at regne i hovedet. Vælg rækker med runde tal. | hint: De tre rækker lyser op.
- Miwas afrunding: Du fik en formel forklaret og fandt en fejl i den. Nu har du også en ny formel, du forstår og selv har tjekket.

## Alternativ uden licens
- Gælder brugere i virksomheder, hvor Copilot i Excel kræver licens (TJEK: grænsen på 2.000 brugere).
- Øvelse: Samme klik selv i øvelseskopien.
- Miwa siger: Har du ikke Copilot i Excel, så vedhæft regnearket i Copilot Chat, og bed om formlen dér. Sæt den ind i Excel, og tjek tre rækker, som du gjorde her.

## Miwas afrunding
Du har bedt om en formel i stedet for et tal og tjekket den selv. Marketing ligger 3 % fra budgettet. Er det meget eller lidt i forhold til resten af arket? Næste gang finder du mønstre i de samme tal, og så kommer formlen for brændstof til at betyde noget.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Licensgrænsen på 2.000 brugere, og hvordan man spørger Copilot om en bestemt celle.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 6.5. Formlen i `content/sandbox-world/budget.json`, række 8 (Brændstof), er =SUM(B8:D8) og mangler Q4. Husleje og Leasing varebiler afviger 0 %; Marketing er 485.000 mod 500.000 i budget, 3 %. Specifikationen har fire trin; her er de delt i seks, så hvert trin er ét klik. Pensumkortet nævner en teaser, men lektionen har ingen video, så teaseren står i afrundingen. Den redigerede udgave bruger Omsætning lager (17,93 mod 17,5 mio. kr., 2,46 %) som tjekrække; den er ikke brugt her, fordi klik selv kalder netop den række svær at regne i hovedet.

---

# Lektion 6.6: Find mønstre i dine tal

- id: copilot-6-6
- Modul: 6 · Copilot i dine programmer
- Niveau: 3
- Måltype: Betjening + skrivning
- Hjælp: Støttet
- Kæde: Excel
- Læringsmål (én sætning): Du kan få afvigelser og en graf ud af et regneark, bede om beregningen bag og tjekke ét tal selv.
- Rytme: dobbelt øvelse
- Licens: 2.000+
- Plankrav hos Microsoft: Ifølge avisartikler kræver Copilot i Excel kun licens i virksomheder med over 2.000 brugere (TJEK).
- Status hos Microsoft: TJEK: grænsen på 2.000 brugere er ikke bekræftet af Microsoft. TJEK: agent mode i Excel. TJEK: hvordan Analyst fra modulet Agenter adskiller sig fra Copilot i Excel. Lektionen nævner ingen af delene endnu.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Sara fra økonomi skal til budgetopfølgning og har hele Budget 2026 foran sig, {fornavn}. I "Forstå og skriv formler i Excel" fandt du en formel, der manglede et kvartal. Nu vil Sara gerne kende de tre største afvigelser, og du skal tjekke det, Copilot finder.
- Fallback: Sara fra økonomi skal til budgetopfølgning og har hele Budget 2026 foran sig. I "Forstå og skriv formler i Excel" fandt du en formel, der manglede et kvartal. Nu vil Sara gerne kende de tre største afvigelser, og du skal tjekke det, Copilot finder.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Copilot i Excel kan finde de største afvigelser i et regneark, lave en graf og forklare, hvordan den har regnet.

  Det er til, når du skal finde det vigtige i mange tal hurtigt: før et budgetmøde, en status eller en rapport til ledelsen.

  Bestem først, om du leder efter de største forskelle i kroner eller i procent. Det er ikke sikkert, at de samme rækker kommer øverst.

  Sådan gør du:

  - **Bed om de største afvigelser og beregningen bag.** "Hvilke tre poster afviger mest fra budget? Vis, hvordan du har regnet."
  - **Bed om en graf.** En graf viser mønsteret hurtigere end en tabel.
  - **Skeln mellem "hænger sammen med" og "skyldes".** Overtiden steg i 3. kvartal, og samme kvartal manglede der to pakkere. Det hænger sammen, og det kan tallene vise. Regnearket viser ikke, at det ene skyldes det andet. Den forklaring skal du selv kunne stå inde for.
  - **Tjek ét tal selv.** Tag det tal, du vil bruge mest, eller det, der ville være dyrest at tage fejl af, før du viser noget til andre. Find rækken i regnearket, og regn efter, eller find formlen bag. Det lærte du i "Forstå og skriv formler i Excel".

  Spørger nogen til tallet på mødet, kan du vise regnestykket.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: Excel med Budget 2026; Copilot i Excel med tre færdige forslag til hver besked; en liste med tre afvigelser; en søjlegraf; beregningen bag brændstof. Skærmen viser tydeligt, at det er en øvelseskopi.
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Licens: Øvelsen kører i øvelseskopien.
- Miwas indledning: Find de tre største afvigelser i Budget 2026, og tjek den første.
- Trin:
  1. instruktion: Åbn Budget 2026. | mål: Filen "Budget 2026" | kvittering: Regnearket er åbent. | fejlklik: "Lagerbelægning uge 40–52": Det er en anden fil. Find budgettet. | hint: Filen lyser op.
  2. instruktion: Bed om de tre største afvigelser fra budget. | mål: Forslaget "Hvilke tre poster afviger mest fra budget? Vis, hvordan du har regnet." | kvittering: Brændstof ligger 435.000 kr. under budget. Omsætning lager og omsætning pluk/pak ligger over. | fejlklik: "Er budgettet godt?": Det kan Copilot ikke svare på. Spørg til afvigelserne. | hint: Forslaget lyser op.
  3. instruktion: Bed om en graf over afvigelserne. | mål: Forslaget "Lav en søjlegraf over afvigelsen fra budget for hver post." | kvittering: Grafen viser det samme som listen, bare hurtigere. | fejlklik: "Lav en tabel": Du har tallene. En graf viser mønsteret. | hint: Forslaget lyser op.
  4. instruktion: Brændstof er den største afvigelse. Bed om beregningen bag. | mål: Forslaget "Vis beregningen bag afvigelsen for brændstof." | kvittering: Beregningen bygger på formlen fra sidst, som kun tæller tre kvartaler. Afvigelsen er en fejl i formlen, ikke en besparelse. | fejlklik: "Hvorfor er brændstof så billigt?": Så får du en forklaring, der lyder rigtig. Bed om beregningen. | hint: Forslaget lyser op.
- Miwas afrunding: Den største afvigelse var en fejl i formlen. Du fandt den, fordi du bad om beregningen og kunne gå tilbage til de celler, tallet kommer fra.

## PRØV
- Type: fri opgave
- Hjælp: Støttet. Hint efter 2 forsøg.
- Opgave, egen opgave (med pladsholdere): Vælg et regneark fra dit arbejde med {opgave_1}. Stil et konkret spørgsmål, og bed om at se beregningen. Hvilket tal vil du selv regne efter? Skriv ikke navne, kundedata eller fortrolige tal.
- Opgave, egen opgave (fallback): Vælg et regneark fra dit arbejde. Stil et konkret spørgsmål, og bed om at se beregningen. Hvilket tal vil du selv regne efter? Skriv ikke navne, kundedata eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Nordlys skal til budgetopfølgning, og Sara vil have en forklaring på overtiden. Stil et konkret spørgsmål til Budget 2026. Bed om at se beregningen, og fortæl, hvilket tal du selv vil tjekke i arket.
- Opgave, rollevariant salg: Du har CRM-udtrækket og vil vide, hvilke kunder der fylder mest i omsætningen. Stil et konkret spørgsmål, bed om at se beregningen, og vælg ét tal, du selv vil tjekke.
- Opgave, rollevariant marketing: Du har tilfredshedsmålingen for 3. kvartal og vil vide, hvad kunderne er mindst tilfredse med. Stil et konkret spørgsmål, bed om at se beregningen, og vælg ét tal, du selv vil tjekke.
- Opgave, rollevariant økonomi: Du har Budget 2026 og skal forklare de største afvigelser. Stil et konkret spørgsmål, bed om at se beregningen, og vælg ét tal, du selv vil tjekke.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Budget 2026, CRM-udtrækket og tilfredshedsmålingen for 3. kvartal ligger i øvelseskopien.
- Kriterier:
  1. id: konkret_spoergsmaal | beskrivelse: Stiller et konkret spørgsmål til tallene, ikke "hvad viser regnearket?".
  2. id: beregning | beskrivelse: Beder om beregningen bag svaret.
  3. id: eget_tjek | beskrivelse: Siger, hvilket tal brugeren selv vil tjekke, og hvordan.
  4. id: ingen_fortrolige | beskrivelse: Indeholder ikke fortrolige tal. (Gælder kun varianten med egen opgave.) | skal: ja
- Hint 1: Hvad ville din leder spørge om, hvis I kiggede på arket sammen?
- Hint 2: Skriv tre ting: dit spørgsmål, at Copilot skal vise beregningen, og hvilket tal du selv regner efter.
- Hint 3 (eksempel på god løsning): "Hvor meget ligger overtiden over budget, og i hvilke kvartaler er den steget mest? Vis, hvordan du har regnet. Skriv, hvad der hænger sammen med stigningen, men skriv ikke, at noget skyldes det, hvis regnearket ikke viser det." Tjek: "Jeg regner selv I alt for overtid efter i arket: Q1 til Q4 lagt sammen, og jeg ser, at formlen tager alle fire kvartaler med."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Fortæl mig noget om tallene." Intet om at tjekke.

## Alternativ uden licens
- Gælder brugere i virksomheder, hvor Copilot i Excel kræver licens (TJEK: grænsen på 2.000 brugere).
- Øvelse: Samme klik selv i øvelseskopien. Den frie opgave er den samme.
- Miwa siger: Har du ikke Copilot i Excel, så vedhæft regnearket i Copilot Chat, og bed om afvigelserne og beregningen dér. Tjek ét tal selv i Excel.
- Forslag fra skribenten. Specifikationen har intet alternativ til lektionen.

## Miwas afrunding
Du har tjekket én beregning i ét ark. Det var sidste lektion i kæden om Excel. Næste modul handler om Cowork, hvor Copilot løser en hel opgave for dig. Til fredagens status over forsinkede ordrer skal tre regneark stemme.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Licensgrænsen på 2.000 brugere, agent mode i Excel, og forskellen på Analyst og Copilot i Excel.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 6.6. Tallene kommer fra `content/sandbox-world/budget.json`: Brændstof −1.365.000 mod budget −1.800.000 (formlen mangler Q4), Omsætning lager 17.930.000 mod 17.500.000, Omsætning pluk/pak 16.000.000 mod 15.600.000. Noten om overtid (to manglende pakkere i august) bruges som eksempel på sammenhæng og årsag. Sara Damgaard er økonomiansvarlig (`employees.json`). Den redigerede udgave har video, pivottabel og en henvisning til Analyst i lektionen; ingen af delene er taget med, før de er set i appen.
