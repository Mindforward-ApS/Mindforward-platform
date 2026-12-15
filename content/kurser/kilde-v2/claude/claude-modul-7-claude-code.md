# Claude · Modul 7: Claude Code

*Byg små værktøjer uden at være udvikler.*

Skrevet efter `lektionsskabelon.md` (med afsnittet KLIK SELV fra 13. december), `specifikationer/claude.md` (14. december 2026), `pensumkort-data.json` og UI-tjekket af den danske Claude-app 14. december 2026. Udkast, 15. december 2026.

| Lektion | Måltype | Format | Hjælp | Kæde | Tid |
| --- | --- | --- | --- | --- | --- |
| 7.1 Find ud af, om Claude Code er noget for dig | Dømmekraft | Tekst → Let øvelse → Quiz | Vist | ingen | 6 min. |
| 7.2 Bestem, hvad Claude Code må | Betjening | Tekst → Klik selv → Quiz | Vist | Claude Code | 7 min. |
| 7.3 Byg dit første værktøj | Formulering | Tekst → Tekstfelt → Quiz | Støttet | Claude Code | 9 min. |
| 7.4 Giv projektet en hukommelse | Formulering | Tekst → Tekstfelt → Quiz | Selv | Claude Code | 8 min. |

Bemærk:

- **Modulet er for dem, der ikke er udviklere.** Det kræver et betalt abonnement (Pro og op).
- **Åbent spørgsmål til Marco:** Claude Code kan ikke øves i øvelseskopien af Claude-appen. Klik selv i 7.2 kræver en ny skærm, der ligner Claude Code i appen. De frie opgaver i 7.3 og 7.4 bedømmes på teksten, brugeren skriver, ikke på et værktøj, der kører.
- **Pensumkortet siger, at 7.2 er første led i kæden og skal slutte med en teaser,** men 7.2 har ikke video. Lektionen er derfor skrevet som tekst, og Miwas afrunding peger frem i stedet.
- **Set i den danske app 14. december 2026:** Knappen **Code** ligger øverst i sidemenuen. Startsiden i Code har skrivefeltet "Beskriv en opgave eller stil et spørgsmål" og en vælger med **Start fra bunden, Åbn en mappe, Mapper, Repositories** og **Miljøer**. Ved siden af vælger man, hvor det kører: **Sky, Lokal** eller **Andre maskiner**. Lokal kræver Claude-appen på computeren. Hvad tilladelsesvalgene hedder inde i Code, er ikke set.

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
- Med kontekst: Sidste modul, {fornavn}. Claude Code lyder som noget for udviklere, men det kan også være noget for dig som {rolle}. Her finder du ud af, om du har opgaver til det.
- Fallback: Sidste modul. Claude Code lyder som noget for udviklere, men det kan også være noget for dig. Her finder du ud af, om du har opgaver til det.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Claude Code er Claude, der arbejder i en mappe med filer og kan skrive og køre små programmer. Du finder det under **Code** i sidemenuen.

  Det er til at bygge et lille værktøj, rydde op i mange filer på én gang eller lave noget, der skal køre igen og igen. Du behøver ikke kunne kode, men du skal kunne beskrive, hvad du vil have, og tjekke resultatet.

  Brug Claude Code, når:

  - **Der er mange filer.** 300 fakturaer, der skal omdøbes, er for mange til at gøre i hånden og for mange til at vedhæfte i en chat.
  - **Det skal køre igen.** Hver måned kommer der nye filer, og det samme skal ske med dem.
  - **Resultatet er et lille program.** Et værktøj, du kan bruge igen, ikke en tekst.

  Bliv i den almindelige Claude, når opgaven er en tekst, et dokument, en præsentation eller en analyse. Det klarer den bedre og hurtigere.

  Claude Code kan køre tre steder: i **Sky**, så det virker fra browseren, **Lokal** på din egen computer med Claude-appen, eller på **Andre maskiner**. Skal den arbejde med filer på din computer, vælger du Lokal.

  Claude Code kræver et betalt abonnement.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Her er tre opgaver. Vælg den, der hører til i Claude Code, og skriv én sætning om hvorfor. Skriv så, om noget i dit arbejde med {opgave_1} kunne være en opgave til Claude Code.
- Opgave, egen opgave (fallback): Her er tre opgaver. Vælg den, der hører til i Claude Code, og skriv én sætning om hvorfor. Skriv så, om du har en opgave med mange filer eller noget, der skal køre igen.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Efter klagen fra Bølgegrøn Kaffe har Kim tre ting på listen. Vælg den, der hører til i Claude Code, og skriv én sætning om hvorfor.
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
Mange filer eller noget, der skal køre igen. Så er det Claude Code. Næste gang bestemmer du, hvad den må, før den rører en eneste fil.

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
- Med kontekst: Claude Code kan ændre og slette filer, {fornavn}. Derfor bestemmer du først, hvad den må. Så kan du prøve ting af uden at ødelægge noget.
- Fallback: Claude Code kan ændre og slette filer. Derfor bestemmer du først, hvad den må. Så kan du prøve ting af uden at ødelægge noget.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Claude Code kan ændre, flytte og slette filer. Derfor bestemmer du, hvor meget den må gøre uden at spørge.

  Det er til, at du kan prøve ting af uden at ødelægge noget. Det er det samme princip, som du lærte i "Bestem, hvad Claude må gøre uden at spørge", men Claude Code har flere valg.

  Sådan starter du sikkert:

  - **Lav en kopi af mappen.** Lad Claude Code arbejde på kopierne, ikke på originalerne. Går noget galt, har du stadig dine filer.
  - **Åbn kun den mappe.** Ikke hele dit drev.
  - **Start med planlægning.** I planlægningstilstand viser Claude Code, hvad den vil gøre, og ændrer intet. Du læser planen, retter den, hvis noget er forkert, og godkender den.
  - **Lad den arbejde, når planen er rigtig.** Først nu ændrer den i filerne.

  På de fleste abonnementer går Claude Code som standard selv videre. Vælg derfor planlægning med vilje, når opgaven er ny.

  Claude Code kræver et betalt abonnement. Du øver på en skærm, der ligner Claude Code.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme (ny skærm, der ligner Claude Code i appen): Sidemenuen med Code, startsiden i Code med mappevælgeren (Start fra bunden, Åbn en mappe, Mapper) og stedvælgeren (Sky, Lokal), vælgeren for, hvad Claude Code må, beskrivelsen klar i skrivefeltet, planen.
- Miwas indledning: Kim har kopieret 300 fakturaer til mappen "Fakturaer kopi". Claude Code skal omdøbe dem, men først vil Kim se planen.
- Hjælp: markering og hints fra start
- Trin:
  1. instruktion: Åbn Claude Code. | mål: Code i sidemenuen | kvittering: Du er i Claude Code. | fejlklik: Projekter: Projekter er til chats og filer. Claude Code ligger under Code. | hint: Code lyser op
  2. instruktion: Filerne ligger på Kims computer. Vælg, hvor Claude Code skal køre. | mål: Lokal | kvittering: Claude Code kører på din computer og kan se mappen. | fejlklik: Sky: Så kører den i skyen og kan ikke se filerne på Kims computer. | hint: Lokal lyser op
  3. instruktion: Åbn mappen med kopierne. | mål: Åbn en mappe → Fakturaer kopi | kvittering: Claude Code arbejder nu kun i kopierne. | fejlklik: Fakturaer: Det er originalerne. Brug kopierne. | hint: Fakturaer kopi lyser op
  4. instruktion: Vælg, at Claude Code skal planlægge først og ikke ændre noget endnu. | mål: Planlægning | kvittering: Nu viser Claude Code planen, før den ændrer noget. | fejlklik: Auto: Så går den selv videre og ændrer filerne med det samme. | hint: Planlægning lyser op
  5. instruktion: Beskrivelsen står klar. Send den. | mål: Send | kvittering: Claude Code laver en plan. | fejlklik: – | hint: Send lyser op
  6. instruktion: Læs planen. Hvad vil Claude Code gøre med filerne? | mål: Planens trin 2: "Omdøb hver fil til Kunde_ÅÅÅÅ-MM-DD.pdf. Ingen filer slettes." | kvittering: Den omdøber og sletter ingenting. Det er det, Kim bad om. | fejlklik: Godkend: Læs planen, før du godkender den. | hint: Planens trin 2 lyser op
  7. instruktion: Planen er rigtig. Godkend den. | mål: Godkend | kvittering: Nu går Claude Code i gang med kopierne. | fejlklik: Afvis: Planen gør præcis det, Kim bad om. | hint: Godkend lyser op
- Miwas afrunding: Kopier, én mappe, planen først. Sådan prøver du ting af uden at ødelægge noget.

## Miwas afrunding
Du så planen, før en eneste fil blev ændret. Næste gang bygger du dit første værktøj.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnene på tilladelsesvalgene i Claude Code (planlægning, auto) og hvad der er standard. Trin 4, 6 og 7 er skrevet uden kendte knapnavne: TJEK.
- Kilde til fakta: `specifikationer/claude.md` 7.2 og modulets faktaafsnit; UI-tjek 14. december 2026 (`claude-4.1.1-code-miljoeer-desktop.jpg`: Code, Åbn en mappe, Sky, Lokal, Andre maskiner).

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
- Med kontekst: Husker du Bestem, hvad Claude Code må, {fornavn}? Du åbnede en mappe med kopier og fik planen først. Nu beskriver du selv det værktøj, Claude Code skal bygge.
- Fallback: Husker du Bestem, hvad Claude Code må? Du åbnede en mappe med kopier og fik planen først. Nu beskriver du selv det værktøj, Claude Code skal bygge.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Et værktøj er et lille program, der løser én opgave for dig. Claude Code skriver det ud fra din beskrivelse.

  Det er til det kedelige, du gør i hånden hver uge: omdøbe filer, samle regneark, flytte ting i mapper. Kan du beskrive opgaven for en kollega, kan du beskrive den for Claude Code.

  En god beskrivelse har fire ting:

  - **Hvad skal ind?** "PDF-fakturaer i mappen Fakturaer kopi."
  - **Hvad skal ud?** "De samme filer med nyt navn: kundenavn og fakturadato."
  - **Et eksempel.** "faktura_88213.pdf bliver til Fjordlys-Moebler_2026-11-03.pdf." Et eksempel siger mere end en lang forklaring.
  - **Hvordan du tjekker det.** "Vis mig en liste med gammelt og nyt navn, før du omdøber."

  Arbejd stadig på kopier, som du gjorde sidst.

  Prøv på tre filer, før du kører på 300. Er der en fejl, finder du den i tre filer på et minut.

  Bed til sidst Claude forklare, hvad værktøjet gør, i almindeligt sprog. Du skal kunne forklare det til en kollega, også selvom du ikke kan læse koden.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint efter 2 forsøg (Hjælp: Støttet)
- Opgave, egen opgave (med pladsholdere): Tænk på noget kedeligt, du gør i hånden hver uge, måske i forbindelse med {opgave_1}. Beskriv et værktøj til det: hvad der skal ind, hvad der skal ud, ét eksempel, og hvordan du vil tjekke det. Skriv ikke navne på rigtige kunder eller personer i eksemplet.
- Opgave, egen opgave (fallback): Tænk på noget kedeligt, du gør i hånden hver uge. Beskriv et værktøj til det: hvad der skal ind, hvad der skal ud, ét eksempel, og hvordan du vil tjekke det. Skriv ikke navne på rigtige kunder eller personer i eksemplet.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim skal finde alle fakturaer til Bølgegrøn Kaffe hurtigt, når kunden ringer. Beskriv et værktøj, der omdøber Nordlys' fakturaer efter kunde og dato.
- Opgave, rollevariant salg: Beskriv et værktøj, der samler ugens mødenoter i én fil pr. kunde.
- Opgave, rollevariant marketing: Beskriv et værktøj, der giver produktbilleder nye navne og samme størrelse.
- Opgave, rollevariant økonomi: Beskriv et værktøj, der samler afdelingernes månedsregneark i ét.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen filer.
- Kriterier:
  1. id: ind_ud | beskrivelse: Siger, hvad der skal ind, og hvad der skal ud.
  2. id: eksempel | beskrivelse: Har et konkret eksempel, fx et filnavn før og efter.
  3. id: tjek | beskrivelse: Siger, hvordan resultatet tjekkes, fx på få filer først eller med en liste før ændringen.
  4. id: kopier | beskrivelse: Arbejder på kopier, ikke på originalerne. | skal: ja
- Hint 1: Forestil dig, at du viser en kollega én fil før og efter. Hvad skal hun se?
- Hint 2: Tjek de fire ting: ind, ud, et eksempel og et tjek. Og står der, at det er kopier?
- Hint 3 (eksempel på god løsning): "Ind: PDF-fakturaer i mappen Fakturaer kopi. Ud: de samme filer omdøbt til kundenavn og fakturadato. Eksempel: faktura_88213.pdf bliver til Fjordlys-Moebler_2026-11-03.pdf. Kundenavn og dato står øverst på fakturaen. Prøv først på tre filer, og vis mig en liste med gammelt og nyt navn, før du omdøber. Arbejd kun i kopierne."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Lav et program, der rydder op i mine fakturaer."

## Miwas afrunding
Ind, ud, et eksempel, et tjek og kopier. Næste gang giver du projektet en hukommelse, så du ikke skal forklare det hele igen.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet om knapper. Hvordan øvelsen kører, afhænger af svaret på modulets åbne spørgsmål.
- Kilde til fakta: `specifikationer/claude.md` 7.3.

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
- Med kontekst: Husker du Byg dit første værktøj, {fornavn}? Du forklarede, hvad der skulle ind og ud. Nu skriver du det, Claude Code skal vide hver gang, ned ét sted.
- Fallback: Husker du Byg dit første værktøj? Du forklarede, hvad der skulle ind og ud. Nu skriver du det, Claude Code skal vide hver gang, ned ét sted.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): CLAUDE.md er en fil i mappen, hvor du skriver det, Claude Code skal vide hver gang. Claude Code læser den, når den starter i mappen.

  Den er til, at du slipper for at forklare det samme i hver session. Det svarer til dine instruktioner i den almindelige Claude, som du kender fra "Fortæl Claude, hvordan den skal svare", men den gælder kun den ene mappe.

  Skriv tre slags ting:

  - **Hvad mappen er til.** "Her ligger kopier af Nordlys' fakturaer, der skal omdøbes."
  - **Hvad den ikke må røre.** "Slet aldrig filer. Rør ikke mappen Originaler."
  - **Hvordan du vil have tingene.** "Filnavne: Kunde_ÅÅÅÅ-MM-DD.pdf. Vis mig en liste, før du ændrer noget."

  Hold den kort. Højst ti linjer. En lang fil bliver ikke læst bedre, den bliver bare sværere at holde ved lige.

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
- Opgave, eksempel-case (Bølgegrøn Kaffe): Skriv CLAUDE.md til mappen med Nordlys' fakturaer, som Kim bruger, når kunder som Bølgegrøn Kaffe ringer om en faktura.
- Opgave, rollevariant salg: Skriv CLAUDE.md til mappen med dit værktøj til mødenoter.
- Opgave, rollevariant marketing: Skriv CLAUDE.md til mappen med dit værktøj til produktbilleder.
- Opgave, rollevariant økonomi: Skriv CLAUDE.md til mappen med dit værktøj til månedsregneark.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen filer.
- Kriterier:
  1. id: formaal | beskrivelse: Siger, hvad mappen er til.
  2. id: maa_ikke | beskrivelse: Har mindst én ting, Claude Code ikke må røre.
  3. id: kort | beskrivelse: Er på højst ti linjer.
  4. id: ingen_hemmeligheder | beskrivelse: Indeholder ingen adgangskoder, nøgler eller persondata. | skal: ja
- Hint 1: Hvad har du skullet forklare Claude Code mere end én gang?
- Hint 2: Tjek tre ting: hvad mappen er til, hvad den ikke må røre, og hvordan du vil have tingene. Og fjern alt, der ligner en adgangskode eller et navn.
- Hint 3 (eksempel på god løsning): "Mappen indeholder kopier af Nordlys' fakturaer som PDF. Opgaven er at omdøbe dem efter kunde og dato. Filnavne: Kunde_ÅÅÅÅ-MM-DD.pdf. Kundenavn og dato står øverst på fakturaen. Slet aldrig filer. Rør ikke mappen Originaler. Prøv på tre filer først, og vis mig en liste med gammelt og nyt navn, før du ændrer noget. Forklar til sidst, hvad du har gjort, i almindeligt sprog."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Du er en hjælpsom assistent. Login til økonomisystemet: kim@nordlys.example / Sommer2026. Hjælp mig med alt."

## Miwas afrunding
Kort, klar og uden hemmeligheder. Det var sidste lektion i kæden om Claude Code og sidste lektion i Claude-forløbet. Du kan nu bruge Claude fra det første spørgsmål til dit eget lille værktøj.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Filnavnet CLAUDE.md, og hvornår Claude Code læser den.
- Kilde til fakta: `specifikationer/claude.md` 7.4.
