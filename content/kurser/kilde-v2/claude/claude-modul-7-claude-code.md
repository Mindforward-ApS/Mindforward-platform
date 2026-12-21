# Claude · Modul 7: Claude Code

*Byg små værktøjer uden at være udvikler.*

Skrevet efter `lektionsskabelon.md` (med afsnittet KLIK SELV fra 13. december), `specifikationer/claude.md` (14. december 2026), `pensumkort-data.json` og UI-tjekket af den danske Claude-app 14. december 2026. Udkast, 15. december 2026. Sprog, historie og øvelser er flettet ind fra den redigerede udgave af 20. december 2026 (21. december 2026); struktur, id'er, knapnavne, klik selv-trin og videomanuskripter er uændrede.

| Lektion | Måltype | Format | Hjælp | Kæde | Tid |
| --- | --- | --- | --- | --- | --- |
| 7.1 Find ud af, om Claude Code er noget for dig | Dømmekraft | Tekst → Let øvelse → Quiz | Vist | ingen | 6 min. |
| 7.2 Bestem, hvad Claude Code må | Betjening | Tekst → Klik selv → Quiz | Vist | Claude Code | 7 min. |
| 7.3 Byg dit første værktøj | Formulering | Tekst → Tekstfelt → Quiz | Støttet | Claude Code | 9 min. |
| 7.4 Giv projektet en hukommelse | Formulering | Tekst → Tekstfelt → Quiz | Selv | Claude Code | 8 min. |
| 7.5 Få Claude Code til at tjekke sit eget arbejde | Tilsyn | Video → Tekstfelt → Quiz | Selv | Claude Code | 9 min. |

Bemærk:

- **Modulet er for dem, der ikke er udviklere.** Det kræver et betalt abonnement (Pro og op).
- **Åbent spørgsmål til Marco:** Claude Code kan ikke øves i øvelseskopien af Claude-appen. Klik selv i 7.2 kræver en ny skærm, der ligner Claude Code i appen. De frie opgaver i 7.3 og 7.4 bedømmes på teksten, brugeren skriver, ikke på et værktøj, der kører.
- **Pensumkortet siger, at 7.2 er første led i kæden og skal slutte med en teaser,** men 7.2 har ikke video. Lektionen er derfor skrevet som tekst, og Miwas afrunding peger frem i stedet.
- **Set i den danske app 14. december 2026:** Knappen **Code** ligger øverst i sidemenuen. Startsiden i Code har skrivefeltet "Beskriv en opgave eller stil et spørgsmål" og en vælger med **Start fra bunden, Åbn en mappe, Mapper, Repositories** og **Miljøer**. Ved siden af vælger man, hvor det kører: **Sky, Lokal** eller **Andre maskiner**. Lokal kræver Claude-appen på computeren. Hvad tilladelsesvalgene hedder inde i Code, er ikke set.
- **Flettet 21. december 2026 (den redigerede udgave af 20. december):** Miwas indledninger og afrundinger, SE-teksterne og sproget i øvelserne i 7.1–7.4 er skrevet om med den redigerede udgaves sprog og historie (Sara fra økonomi og hendes fakturaer). Fakta, knapnavne, klik selv-trin, kriterier og quiz er uændrede. Ny lektion: 7.5 "Få Claude Code til at tjekke sit eget arbejde" (`claude-7-5`) med video, fri opgave og quiz. Ikke taget med: den redigerede udgaves øvelse i fire dele (mål, kontekst, rammer, færdig når), fordi 7.3's kriterier og quiz bygger på ind, ud, eksempel og tjek; klik selv om at rette en plan med en sletning og videoen "Læs planen, ikke koden", fordi 7.2 har sine egne trin og ingen video; klik selv om tre anmodninger om tilladelse, fordi knapnavnene ikke er set i appen; videoen "Tre filer før fyrre", klik selv og fejlbesked-øvelsen i "Byg dit første værktøj" (med prisberegneren og 3.200 kr.), fordi 7.3 hverken har video, klik selv eller filnavne som materiale. Rollevarianterne med prisberegner og nyhedsbreve er kun brugt i 7.5, fordi 7.3 kræver, at værktøjet arbejder på kopier af filer. Slutprojektet fra den redigerede udgaves sidste afrunding er ikke nævnt, fordi det ikke findes i forløbet.
- **Åbent spørgsmål til Marco (7.5):** Videoen i 7.5 følger Sara og en kopi med 40 fakturaer, der skal hedde dato_leverandør_beløb. Resten af modulet følger Kims 300 fakturaer, der skal hedde Kunde_ÅÅÅÅ-MM-DD.pdf. Manuskriptet er beholdt, som det stod. Skal det skrives om til Kims mappe, før videoen laves? Øvemiljøet har heller ikke mappen med 40 fiktive fakturaer, som den redigerede udgave beder om.

---

# Lektion 7.1: Find ud af, om Claude Code er noget for dig

- id: claude-7-1
- Modul: 7 · Claude Code
- Niveau: 5
- Læringsmål (én sætning): Du kan afgøre, om en opgave hører til i Claude Code eller i den almindelige Claude.
- Rytme: kort
- Plankrav (abonnement): Betalt (Pro og op)
- Status: Claude Code er med fra Pro og op og findes i terminalen, i Claude-appen og på web (Anthropics prisside og dokumentation, set 14. december 2026). Knappen Code i sidemenuen og valgene Sky, Lokal og Andre maskiner er set 14. december 2026.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026
- Måltype: Dømmekraft
- Hjælp: Vist
- Kæde: ingen

## Miwas indledning
- Med kontekst: Sidste modul, {fornavn}. "Kan du lave noget, der rydder op i mine fakturaer?" spørger Sara fra økonomi. Det lyder som en opgave til en udvikler, men Claude Code kan også være noget for dig som {rolle}. Her finder du ud af, om du har opgaver til det.
- Fallback: Sidste modul. "Kan du lave noget, der rydder op i mine fakturaer?" spørger Sara fra økonomi. Det lyder som en opgave til en udvikler, men Claude Code kan også være noget for dig. Her finder du ud af, om du har opgaver til det.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Claude Code er Claude, der arbejder i en mappe med filer og kan skrive og køre små programmer. Du beskriver, hvad programmet skal gøre. Claude Code læser filerne, skriver koden, kører den og retter fejl undervejs. Du finder det under **Code** i sidemenuen.

  Det er til at bygge et lille værktøj, rydde op i mange filer på én gang eller lave noget, der skal køre igen og igen. Du behøver ikke kunne kode, men du skal kunne beskrive, hvad du vil have, og tjekke resultatet.

  Fakturaer er sådan en opgave. Sara har 40, Kim har 300, og næste måned kommer der nye.

  Brug Claude Code, når:

  - **Der er mange filer.** 300 fakturaer, der skal omdøbes, er for mange til at gøre i hånden og for mange til at vedhæfte i en chat.
  - **Det skal køre igen.** Hver måned kommer der nye filer, og det samme skal ske med dem.
  - **Resultatet er et lille program.** Et værktøj, du kan bruge igen, ikke en tekst.

  Bliv i den almindelige Claude, når opgaven er en tekst, et dokument, en præsentation eller en analyse. Det klarer den bedre og hurtigere.

  Claude Code kan køre tre steder: i **Sky**, så det virker fra browseren, **Lokal** på din egen computer med Claude-appen, eller på **Andre maskiner**. Skal Claude Code arbejde med filer på din computer, vælger du Lokal.

  Claude Code kræver et betalt abonnement.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Her er tre opgaver. Vælg den, der hører til i Claude Code, og skriv én sætning om hvorfor. Skriv så, om noget i dit arbejde med {opgave_1} kunne være en opgave til Claude Code.
- Opgave, egen opgave (fallback): Her er tre opgaver. Vælg den, der hører til i Claude Code, og skriv én sætning om hvorfor. Skriv så, om du har en opgave med mange filer eller noget, der skal køre igen.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Efter klagen fra Bølgegrøn Kaffe har Kim tre ting på listen. Den ene er fakturaerne, som Sara spurgte til. Vælg den, der hører til i Claude Code, og skriv én sætning om hvorfor.
- Opgave, rollevariant salg: A) Skriv et tilbud til en ny kunde. B) Lav et lille værktøj, der hver uge samler 200 mødenoter i én fil pr. kunde. C) Lav en præsentation til et kundemøde. Vælg den, der hører til i Claude Code.
- Opgave, rollevariant marketing: A) Skriv tre opslag. B) Lav et lille værktøj, der giver 400 produktbilleder nye navne og en fast størrelse. C) Lav en plakat. Vælg den, der hører til i Claude Code.
- Opgave, rollevariant økonomi: A) Forklar en afvigelse i budgettet. B) Lav et lille værktøj, der hver måned samler 12 regneark fra afdelingerne i ét. C) Skriv en rykker. Vælg den, der hører til i Claude Code.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.):
  - A. Skriv et svar på en klage.
  - B. Lav et lille værktøj, der omdøber 300 fakturaer efter kundenavn og dato.
  - C. Lav en præsentation.
- Kriterier:
  1. id: valg | beskrivelse: Vælger B.
  2. id: begrundelse | beskrivelse: Begrunder med mange filer eller noget, der skal køre igen.
- Hint 1: Hvilken af de tre ville tage dig en hel eftermiddag i hånden?
- Hint 2: To af dem giver en tekst eller et dokument. Den tredje skal gøre det samme ved mange filer.
- Hint 3 (eksempel på god løsning): "B, fordi det er 300 filer, og der kommer nye hver måned. Et lille værktøj kan gøre det igen og igen. A og C klarer den almindelige Claude."
- Facit (kun lette typer): B. Mange filer og noget, der skal køre igen. A er en tekst, og C er en præsentation, så de hører til i den almindelige Claude. Det samme gælder B i rollevarianterne.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "C, for præsentationer er svære at lave."

## Miwas afrunding
Mange filer eller noget, der skal køre igen. Så er det Claude Code. Men Claude Code kan også ændre og slette filer. Næste gang bestemmer du, hvad den må, før den rører en eneste faktura.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Knappen Code, valgene Sky, Lokal og Andre maskiner, og abonnementskravet.
- Kilde til fakta: `specifikationer/claude.md` 7.1 og modulets faktaafsnit; UI-tjek 14. december 2026 (`claude-4.1.1-code-miljoeer-desktop.jpg`).

---

# Lektion 7.2: Bestem, hvad Claude Code må

- id: claude-7-2
- Modul: 7 · Claude Code
- Niveau: 5
- Læringsmål (én sætning): Du kan lade Claude Code planlægge først, arbejde i en mappe med kopier og godkende planen, før noget ændres.
- Rytme: kort
- Plankrav (abonnement): Betalt (Pro og op)
- Status: Claude Code har flere måder at godkende på, blandt andet en planlægningstilstand og auto, som er standard på Pro, Max, Ultra og Team (Anthropics dokumentation, set 14. december 2026). TJEK: hvad valgene hedder på dansk i Code i appen, hvor vælgeren ligger, og hvad der er standard for brugeren. Ny skærm: Claude Code i appen.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026
- Måltype: Betjening
- Hjælp: Vist
- Kæde: Claude Code

## Miwas indledning
- Med kontekst: En knap med "Godkend" fylder ikke meget, {fornavn}. Før du trykker, skal du vide, hvad der sker med filerne bagefter. Claude Code kan ændre og slette filer. Derfor bestemmer du først, hvad den må.
- Fallback: En knap med "Godkend" fylder ikke meget. Før du trykker, skal du vide, hvad der sker med filerne bagefter. Claude Code kan ændre og slette filer. Derfor bestemmer du først, hvad den må.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Claude Code kan ændre, flytte og slette filer. Derfor bestemmer du, hvor meget den må gøre uden at spørge.

  Så kan du prøve ting af uden at ødelægge noget. Det er det samme princip, som du lærte i "Bestem, hvad Claude må gøre uden at spørge", men Claude Code har flere valg.

  Sådan starter du sikkert:

  - **Lav en kopi af mappen.** Lad Claude Code arbejde på kopierne, ikke på originalerne. Går noget galt, har du stadig dine filer.
  - **Åbn kun den mappe.** Ikke hele dit drev.
  - **Start med planlægning.** I planlægningstilstand viser Claude Code, hvad den vil gøre, og ændrer intet. Læs planen, som om det var dig, der skulle udføre den. Er målet rigtigt? Hvilke filer bliver ændret? Bliver noget slettet eller flyttet? Er et trin forkert, så skriv, hvad der skal ændres, og læs den rettede plan.
  - **Lad den arbejde, når planen er rigtig.** Først nu ændrer den i filerne.

  Det er lettere at rette én linje i planen end at gennemgå 300 forkerte filnavne bagefter.

  Forstår du ikke noget af det, Claude Code vil gøre, så bed om en forklaring med almindelige ord, før du siger ja. Er du stadig i tvivl, så sig nej.

  På de fleste abonnementer går Claude Code som standard selv videre. Vælg derfor planlægning med vilje, når opgaven er ny.

  Tjek med jeres it-ansvarlige, før du bruger Claude Code på en arbejdscomputer.

  Claude Code kræver et betalt abonnement. Du øver på en skærm, der ligner Claude Code.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme (ny skærm, der ligner Claude Code i appen): Sidemenuen med Code, startsiden i Code med mappevælgeren (Start fra bunden, Åbn en mappe, Mapper) og stedvælgeren (Sky, Lokal), vælgeren for, hvad Claude Code må, beskrivelsen klar i skrivefeltet, planen.
- Miwas indledning: Kim har kopieret 300 fakturaer til mappen "Fakturaer kopi". Claude Code skal omdøbe dem, men først vil Kim se planen. Læs den, mens originalerne stadig ligger i fred.
- Hjælp: markering og hints fra start
- Trin:
  1. instruktion: Åbn Claude Code. | mål: Code i sidemenuen | kvittering: Du er i Claude Code. | fejlklik: Projekter: Projekter er til chats og filer. Claude Code ligger under Code. | hint: Code lyser op
  2. instruktion: Filerne ligger på Kims computer. Vælg, hvor Claude Code skal køre. | mål: Lokal | kvittering: Claude Code kører på din computer og kan se mappen. | fejlklik: Sky: Så kører den i skyen og kan ikke se filerne på Kims computer. | hint: Lokal lyser op
  3. instruktion: Åbn mappen med kopierne. | mål: Åbn en mappe → Fakturaer kopi | kvittering: Claude Code arbejder nu kun i kopierne. | fejlklik: Fakturaer: Det er originalerne. Brug kopierne. | hint: Fakturaer kopi lyser op
  4. instruktion: Vælg, at Claude Code skal planlægge først og ikke ændre noget endnu. | mål: Planlægning | kvittering: Nu viser Claude Code planen, før den ændrer noget. | fejlklik: Auto: Så går den selv videre og ændrer filerne med det samme. | hint: Planlægning lyser op
  5. instruktion: Beskrivelsen står klar. Send den. | mål: Send | kvittering: Claude Code laver en plan. | fejlklik: – | hint: Send lyser op
  6. instruktion: Læs planen. Hvad vil Claude Code gøre med filerne? | mål: Planens trin 2: "Omdøb hver fil til Kunde_ÅÅÅÅ-MM-DD.pdf. Ingen filer slettes." | kvittering: Den omdøber og sletter ingenting. Det er det, Kim bad om. | fejlklik: Godkend: Læs planen, før du godkender den. | hint: Planens trin 2 lyser op
  7. instruktion: Planen er rigtig. Godkend den. | mål: Godkend | kvittering: Nu går Claude Code i gang med kopierne. | fejlklik: Afvis: Planen gør præcis det, Kim bad om. | hint: Godkend lyser op
- Miwas afrunding: Kopier, én mappe, planen først. Du læste planen, mens alle filerne stadig lå urørte i mappen.

## Miwas afrunding
Du så planen, før en eneste fil blev ændret, og du ved, hvad du har givet lov til. Næste gang beskriver du dit første værktøj og prøver det på tre fakturaer først.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnene på tilladelsesvalgene i Claude Code (planlægning, auto) og hvad der er standard. Trin 4, 6 og 7 er skrevet uden kendte knapnavne: TJEK.
- Kilde til fakta: `specifikationer/claude.md` 7.2 og modulets faktaafsnit; UI-tjek 14. december 2026 (`claude-4.1.1-code-miljoeer-desktop.jpg`: Code, Åbn en mappe, Sky, Lokal, Andre maskiner).
- Fra den redigerede udgave (20. december 2026): Rådene om at læse planen trin for trin og bede om en forklaring med almindelige ord bygger på Anthropics best practices og dokumentation om tilladelser for Claude Code, set 14. december 2026. Den redigerede udgave nævner genvejen Shift+Tab og faste tilladelser ("spørg ikke igen"); de er ikke set i appen og er udeladt. TJEK, hvis de skal med.

---

# Lektion 7.3: Byg dit første værktøj

- id: claude-7-3
- Modul: 7 · Claude Code
- Niveau: 5
- Læringsmål (én sætning): Du kan beskrive et lille værktøj med det, der skal ind og ud, et eksempel og en måde at tjekke det på, og prøve det på få filer først.
- Rytme: standard
- Plankrav (abonnement): Betalt (Pro og op)
- Status: Lektionen nævner ingen knapper. Den frie opgave bedømmes på beskrivelsen, ikke på et værktøj, der kører: se modulets åbne spørgsmål.
- Anslået tid: 9 min.
- Opdateret: 15. december 2026
- Måltype: Formulering
- Hjælp: Støttet
- Kæde: Claude Code

## Miwas indledning
- Med kontekst: Husker du Bestem, hvad Claude Code må, {fornavn}? Du åbnede en mappe med kopier og fik planen først. Nu beskriver du selv det værktøj, Claude Code skal bygge. Og hvis værktøjet læser et kundenavn forkert, vil du så helst opdage det efter tre filer eller efter alle 300?
- Fallback: Husker du Bestem, hvad Claude Code må? Du åbnede en mappe med kopier og fik planen først. Nu beskriver du selv det værktøj, Claude Code skal bygge. Og hvis værktøjet læser et kundenavn forkert, vil du så helst opdage det efter tre filer eller efter alle 300?

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Et værktøj er et lille program, der løser én opgave for dig. Claude Code skriver det ud fra din beskrivelse.

  Det er til det kedelige, du gør i hånden hver uge: omdøbe filer, samle regneark, flytte ting i mapper. Kan du beskrive opgaven for en kollega, kan du beskrive den for Claude Code.

  "Lav noget, der rydder op i mine fakturaer" ville du ikke turde give videre til en kollega. En god beskrivelse har fire ting, som du selv kan tjekke bagefter:

  - **Hvad skal ind?** "PDF-fakturaer i mappen Fakturaer kopi."
  - **Hvad skal ud?** "De samme filer med nyt navn: kundenavn og fakturadato."
  - **Et eksempel.** "faktura_88213.pdf bliver til Fjordlys-Moebler_2026-11-03.pdf." Et eksempel siger mere end en lang forklaring.
  - **Hvordan du tjekker det.** "Vis mig en liste med gammelt og nyt navn, før du omdøber."

  Arbejd stadig på kopier, som du gjorde sidst. Begynd med én opgave. Skal fakturaerne senere sorteres efter måned, tager du det, når navnene er på plads.

  Prøv på tre filer, før du kører på 300. Åbn hver af de tre, og se, om kundenavn og dato passer til det nye navn. Er der en fejl, finder du den i tre filer på et minut.

  Er noget forkert, så beskriv, hvad du ser: "Fil 2 fik navnet ukendt_2026-11-03.pdf. Kundenavnet står øverst på fakturaen." Det hjælper mere end "Det virker ikke". Ret én ting ad gangen, og prøv de samme tre filer igen.

  Bed til sidst Claude forklare, hvad værktøjet gør, i almindeligt sprog. Du skal kunne forklare det til en kollega, også selvom du ikke kan læse koden.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint efter 2 forsøg (Hjælp: Støttet)
- Opgave, egen opgave (med pladsholdere): Find en opgave i dit arbejde med {opgave_1}, som du gør igen og igen med filer. Beskriv et værktøj til den: hvad der skal ind, hvad der skal ud, ét eksempel, og hvordan du vil tjekke det. Skriv ikke navne på rigtige kunder eller personer i eksemplet.
- Opgave, egen opgave (fallback): Find en opgave, du gør igen og igen med filer. Beskriv et værktøj til den: hvad der skal ind, hvad der skal ud, ét eksempel, og hvordan du vil tjekke det. Skriv ikke navne på rigtige kunder eller personer i eksemplet.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Nordlys' PDF-fakturaer har uens navne, og Kim skal kunne finde alle fakturaer til Bølgegrøn Kaffe hurtigt, når kunden ringer. Beskriv et værktøj, der omdøber fakturaerne efter kunde og dato.
- Opgave, rollevariant salg: Beskriv et værktøj, der samler ugens mødenoter i én fil pr. kunde.
- Opgave, rollevariant marketing: Beskriv et værktøj, der giver produktbilleder nye navne og samme størrelse.
- Opgave, rollevariant økonomi: Beskriv et værktøj, der samler afdelingernes månedsregneark i ét.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen filer.
- Kriterier:
  1. id: ind_ud | beskrivelse: Siger, hvad der skal ind, og hvad der skal ud.
  2. id: eksempel | beskrivelse: Har et konkret eksempel, fx et filnavn før og efter.
  3. id: tjek | beskrivelse: Siger, hvordan resultatet tjekkes, fx på få filer først eller med en liste før ændringen.
  4. id: kopier | beskrivelse: Arbejder på kopier, ikke på originalerne. | skal: ja
- Hint 1: Hvad gør du i dag, trin for trin, når du løser opgaven i hånden? Forestil dig, at du viser en kollega én fil før og efter.
- Hint 2: Skriv én sætning for hver af de fire ting: ind, ud, et eksempel og et tjek. Tjekket skal kunne ses: en liste, et antal eller et navn. Og står der, at det er kopier?
- Hint 3 (eksempel på god løsning): "Ind: PDF-fakturaer i mappen Fakturaer kopi. Ud: de samme filer omdøbt til kundenavn og fakturadato. Eksempel: faktura_88213.pdf bliver til Fjordlys-Moebler_2026-11-03.pdf. Kundenavn og dato står øverst på fakturaen. Prøv først på tre filer, og vis mig en liste med gammelt og nyt navn, før du omdøber. Arbejd kun i kopierne."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Lav et program, der rydder op i mine fakturaer."

## Miwas afrunding
Ind, ud, et eksempel, et tjek og kopier. Og tre filer, før du kører på resten. Næste gang giver du projektet en hukommelse, så du ikke skal forklare det hele igen.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet om knapper. Hvordan øvelsen kører, afhænger af svaret på modulets åbne spørgsmål.
- Kilde til fakta: `specifikationer/claude.md` 7.3.
- Fra den redigerede udgave (20. december 2026): Rådene om én opgave ad gangen, at beskrive det, man ser, og at rette én ting ad gangen kommer fra lektionerne "Giv Claude Code en god opgave" og "Byg dit første værktøj" i den redigerede udgave. Eksemplet med "ukendt" i filnavnet er opdigtet.

---

# Lektion 7.4: Giv projektet en hukommelse

- id: claude-7-4
- Modul: 7 · Claude Code
- Niveau: 5
- Læringsmål (én sætning): Du kan skrive en kort CLAUDE.md med det, Claude Code skal vide hver gang, uden adgangskoder og persondata.
- Rytme: standard
- Plankrav (abonnement): Betalt (Pro og op)
- Status: Filen hedder CLAUDE.md og ligger i mappen (specifikationen). Lektionen nævner ingen knapper.
- Anslået tid: 8 min.
- Opdateret: 15. december 2026
- Måltype: Formulering
- Hjælp: Selv
- Kæde: Claude Code

## Miwas indledning
- Med kontekst: Husker du Byg dit første værktøj, {fornavn}? "Prøv på tre filer først," skrev du. Hvor mange gange vil du skrive det? Lad os give den besked en fast plads i mappen.
- Fallback: Husker du Byg dit første værktøj? "Prøv på tre filer først," skrev du. Hvor mange gange vil du skrive det? Lad os give den besked en fast plads i mappen.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): CLAUDE.md er en fil i mappen, hvor du skriver det, Claude Code skal vide hver gang. Claude Code læser den, når den starter i mappen.

  Så slipper du for at forklare det samme i hver session, og en kollega som Sara kan finde aftalerne igen, når der kommer nye fakturaer næste måned. Det svarer til dine instruktioner i den almindelige Claude, som du kender fra "Fortæl Claude, hvordan den skal svare", men den gælder kun den ene mappe.

  Skriv tre slags ting:

  - **Hvad mappen er til.** "Her ligger kopier af Nordlys' fakturaer, der skal omdøbes."
  - **Hvad den ikke må røre.** "Slet aldrig filer. Rør ikke mappen Originaler."
  - **Hvordan du vil have tingene.** "Filnavne: Kunde_ÅÅÅÅ-MM-DD.pdf. Vis mig en liste, før du ændrer noget."

  Hold den kort. Højst ti linjer, som en kollega hurtigt kan læse igennem. En lang fil bliver ikke læst bedre, den bliver bare sværere at holde ved lige.

  Retter du den samme fejl for anden gang, så overvej, hvilken linje der mangler i filen. Du kan også bede Claude Code om et udkast: "Lav et udkast til CLAUDE.md ud fra det, vi har aftalt i dag." Læs hver linje. Passer den også til næste måned?

  Det må aldrig stå i filen:

  - **Adgangskoder og nøgler.** Filen ligger i mappen, og alle med adgang til mappen kan læse den.
  - **Persondata.** Navne på kunder, mails og CPR-numre hører ikke hjemme her. Reglerne står i Forstå AI-lektionen "Vurdér, hvad du må indsætte".
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: ingen hints (Hjælp: Selv). Efter to forsøg kan brugeren se hint 3 som løsning.
- Opgave, egen opgave (med pladsholdere): Skriv CLAUDE.md til mappen med dit værktøj fra Byg dit første værktøj, eller til en mappe, du bruger til {opgave_1}. Skriv, hvad mappen er til, hvad Claude Code ikke må røre, og hvordan du vil have tingene. Højst ti linjer. Ingen adgangskoder, ingen navne.
- Opgave, egen opgave (fallback): Skriv CLAUDE.md til mappen med dit værktøj fra Byg dit første værktøj. Skriv, hvad mappen er til, hvad Claude Code ikke må røre, og hvordan du vil have tingene. Højst ti linjer. Ingen adgangskoder, ingen navne.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Skriv CLAUDE.md til mappen med Nordlys' fakturaer, som Kim bruger, når kunder som Bølgegrøn Kaffe ringer om en faktura. Hvad skal en kollega som Sara vide for at kunne gentage arbejdet næste måned? Højst ti linjer.
- Opgave, rollevariant salg: Skriv CLAUDE.md til mappen med dit værktøj til mødenoter.
- Opgave, rollevariant marketing: Skriv CLAUDE.md til mappen med dit værktøj til produktbilleder.
- Opgave, rollevariant økonomi: Skriv CLAUDE.md til mappen med dit værktøj til månedsregneark.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen filer.
- Kriterier:
  1. id: formaal | beskrivelse: Siger, hvad mappen er til.
  2. id: maa_ikke | beskrivelse: Har mindst én ting, Claude Code ikke må røre.
  3. id: kort | beskrivelse: Er på højst ti linjer.
  4. id: ingen_hemmeligheder | beskrivelse: Indeholder ingen adgangskoder, nøgler eller persondata. | skal: ja
- Hint 1: Hvad har du sagt til Claude Code mere end én gang?
- Hint 2: Én linje om, hvad mappen er til. Én om, hvad Claude Code ikke må røre. To-tre om, hvordan du vil have tingene. Og fjern alt, der ligner en adgangskode eller et navn.
- Hint 3 (eksempel på god løsning): "Mappen indeholder kopier af Nordlys' fakturaer som PDF. Opgaven er at omdøbe dem efter kunde og dato. Filnavne: Kunde_ÅÅÅÅ-MM-DD.pdf. Kundenavn og dato står øverst på fakturaen. Slet aldrig filer. Rør ikke mappen Originaler. Prøv på tre filer først, og vis mig en liste med gammelt og nyt navn, før du ændrer noget. Forklar til sidst, hvad du har gjort, i almindeligt sprog."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Du er en hjælpsom assistent. Login til økonomisystemet: kim@nordlys.example / Sommer2026. Hjælp mig med alt."

## Miwas afrunding
Kort, klar og uden hemmeligheder. Nu står reglerne i mappen. Men hvordan opdager du hurtigt, hvis en faktura mangler i en hel mappe? Næste gang får du Claude Code til at tjekke sit eget arbejde.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Filnavnet CLAUDE.md, og hvornår Claude Code læser den.
- Kilde til fakta: `specifikationer/claude.md` 7.4.
- Fra den redigerede udgave (20. december 2026): Rådet om at tilføje en linje, når samme fejl rettes for anden gang, og om at bede Claude Code om et udkast, kommer fra lektionen "Gem det, der virker, i CLAUDE.md" (Anthropics dokumentation om CLAUDE.md, set 14. december 2026).

---

# Lektion 7.5: Få Claude Code til at tjekke sit eget arbejde

- id: claude-7-5
- Modul: 7 · Claude Code
- Niveau: 5
- Læringsmål (én sætning): Du kan give Claude Code en måde at tjekke resultatet på: et antal, der skal stemme, et svar, du kender, og en liste over det, den ikke kunne læse.
- Rytme: standard
- Plankrav (abonnement): Betalt (Pro og op)
- Status: Udkast fra den redigerede udgave 20. december 2026. TJEK: knapnavne og menustier er ikke set i appen. Lektionen nævner ingen knapper. TJEK: plankravet (Pro og op). TJEK: videoen er ikke lavet, og manuskriptet følger Sara og 40 fakturaer med navnet dato_leverandør_beløb, mens resten af modulet følger Kims 300 fakturaer: se modulets åbne spørgsmål. Den frie opgave bedømmes på teksten, ikke på et værktøj, der kører.
- Anslået tid: 9 min.
- Opdateret: 21. december 2026
- Måltype: Tilsyn
- Hjælp: Selv
- Kæde: Claude Code

## Miwas indledning
- Med kontekst: Husker du Giv projektet en hukommelse, {fornavn}? Reglerne står nu i mappen. Men hvordan ved du, at værktøjet har fulgt dem? Kender du beløbet på én faktura, og ved du, hvor mange filer der var i mappen, kan du opdage hver sin slags fejl.
- Fallback: Husker du Giv projektet en hukommelse? Reglerne står nu i mappen. Men hvordan ved du, at værktøjet har fulgt dem? Kender du beløbet på én faktura, og ved du, hvor mange filer der var i mappen, kan du opdage hver sin slags fejl.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Et tjek er en konkret prøve, som Claude Code kan gentage. Det kan være et antal, der skal stemme, eller et eksempel, hvor du kender svaret på forhånd.

  I videoen prøver Sara fra økonomi selv. Hun har en kopi med 40 fakturaer, der skal hedde dato_leverandør_beløb.

  Tæller du filerne, opdager du, om der mangler en. Kigger du på et bestemt filnavn, kan du også se, om værktøjet har læst de rigtige oplysninger på fakturaen.

  Bed Claude Code om tre slags tjek:

  - **Tæl.** "Der var 40 filer før. Der skal være 40 filer bagefter."
  - **Et kendt svar.** "Faktura 7 er fra Vestfragt, 12. november, 4.500 kr. Vis mig, hvad den kom til at hedde."
  - **En liste over det, der ikke lykkedes.** "Lav en liste over de filer, du ikke kunne læse. Gæt ikke."

  Hvis datoen er svær at læse, kan et gæt ligne en rigtig dato. Bed derfor om at få filen på en liste, så du selv kan se efter.

  Gør kontrollen til en del af opgaven fra start: "Tæl filerne før og efter. Vis navnet på faktura 7. Hvis noget ikke stemmer, så stop og forklar fejlen. Prøv rettelsen på en frisk kopi."

  Åbn også selv tre tilfældige filer til sidst, og sammenlign hvert navn med indholdet. Så har du både et fast tjek, der kan gentages, og din egen stikprøve.

  Skriv de tjek, der virker, ind i CLAUDE.md. Så får den næste kollega også talt filerne.
- Video, titel: Bed om beviset
- Video, længde: 1:40
- Video, manuskript:
  1. Skærm: øvelsesmappen efter omdøbning af 40 fakturaer. Speak: Vi prøver på en ny kopi med 40 fakturaer. Omdøbningen er kørt. Hvordan ved Sara, om alle filerne stadig er der?
  2. Skærm: Sara skriver "Tæl filerne, og vis mig navnet på faktura 7". Speak: Først beder Sara om antallet og om navnet på den faktura, hun kender.
  3. Skærm: svaret: "39 filer. Faktura 7: 2026-11-12_Vestfragt_4500". Speak: Dato, leverandør og beløb passer på faktura syv. Men prøv lige at se på antallet. Der er kun 39 filer.
  4. Skærm: Claude Code finder to fakturaer med samme navn. Speak: To forskellige fakturaer har fået samme navn. I kopien blev den ene skrevet hen over den anden.
  5. Skærm: rettet, 40 filer, den ene med "-2" til sidst. Speak: Sara begynder igen med en frisk kopi af originalerne. Denne gang får den anden fil et ekstra "-2" i navnet. Nu er alle 40 der.

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: ingen hints (Hjælp: Selv). Efter to forsøg kan brugeren se hint 3 som løsning.
- Opgave, egen opgave (med pladsholdere): Brug din beskrivelse fra Byg dit første værktøj, eller tænk på et lille værktøj til {opgave_1}. Skriv to tjek, som værktøjet selv kan udføre. Det ene skal tælle noget. Det andet skal sammenligne med et svar, du kender. Skriv også, hvad værktøjet skal gøre, når det er i tvivl.
- Opgave, egen opgave (fallback): Brug din beskrivelse fra Byg dit første værktøj, eller tænk på et lille værktøj til dit arbejde. Skriv to tjek til det: ét, der tæller, og ét med et svar, du kender. Skriv også, hvad værktøjet skal gøre, når det er i tvivl.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Skriv to tjek til værktøjet, der omdøber de 40 fakturaer hos Nordlys. Brug både et antal og et kendt svar. Hvad skal værktøjet gøre med en faktura, det ikke kan læse?
- Opgave, rollevariant salg: Skriv to tjek til en prisberegner, der regner prisen på lagerplads ud fra antal paller og antal uger. Brug prisen 32 kr. pr. palle om ugen: 10 paller i 10 uger skal give 3.200 kr. Skriv også, hvad den skal gøre, hvis et tal mangler.
- Opgave, rollevariant marketing: Skriv to tjek til et værktøj, der samler tallene fra månedens nyhedsbreve i ét regneark. Skriv også, hvad det skal gøre, hvis et tal mangler eller ser forkert ud.
- Opgave, rollevariant økonomi: Skriv to tjek til værktøjet, der omdøber fakturaer, og sig, hvad det skal gøre med en faktura, det ikke kan læse.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen filer.
- Kriterier:
  1. id: tael | beskrivelse: Har et tjek med et antal eller en sum, der skal stemme.
  2. id: kendt | beskrivelse: Har et eksempel med et svar, brugeren kender på forhånd. Et korrekt regnestykke, fx 10 paller i 10 uger til 32 kr. giver 3.200 kr., tæller.
  3. id: ikke_gaet | beskrivelse: Siger, hvad værktøjet skal gøre, når det er i tvivl, fx lade filen være og skrive den på en liste.
- Hint 1: Hvad ved du med sikkerhed om resultatet, før værktøjet har kørt?
- Hint 2: Et antal, der ikke må ændre sig, og én ting, du selv kan regne ud i hovedet.
- Hint 3 (eksempel på god løsning): "Tæl filerne før og efter. Der skal være 40 begge gange. Vis mig navnet på faktura 7. Den skal hedde 2026-11-12_Vestfragt_4500. Kan du ikke læse en faktura, så lad den hedde, som den hed, og skriv den på en liste."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Tjek, at det virker."

## Miwas afrunding
Du fangede en fejl, selv om faktura nummer syv så rigtig ud. Det var sidste lektion i kæden om Claude Code og sidste lektion i Claude-forløbet. Nu kan du selv beskrive en opgave, gennemgå en plan, sætte grænser, prøve på få filer, gemme de regler, der virker, og tjekke resultatet. Du kan bruge Claude fra det første spørgsmål til dit eget lille værktøj.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet om knapper. Plankravet. Hvordan øvelsen kører, afhænger af svaret på modulets åbne spørgsmål.
- Kilde til fakta: Anthropics best practices for Claude Code, set 14. december 2026: giv Claude en måde at verificere sit arbejde på. Prisen 32 kr. pr. palle pr. uge står i Prisliste 2026. Vestfragt og fakturaerne er opdigtede.
