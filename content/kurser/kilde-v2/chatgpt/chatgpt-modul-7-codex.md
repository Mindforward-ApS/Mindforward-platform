# ChatGPT · Modul 7: Codex

*Få mest muligt ud af Codex.*

Skrevet efter `lektionsskabelon.md` (med afsnittet KLIK SELV), `specifikationer/chatgpt.md` og `pensumkort-data.json`. Udkast, 15. december 2026. Alle seks lektioner er nye. Quizzen ligger i `kilde-v2/quiz/chatgpt-modul-7.json`. Sprog, historie og øvelser er flettet ind fra den redigerede udgave af 20. december 2026 (21. december 2026); struktur, id'er, knapnavne, klik selv-trin og videomanuskripter er uændrede.

| Lektion | Format | Hjælp | Tid |
| --- | --- | --- | --- |
| 7.1 Giv Codex en god opgave | Tekst → fri opgave → quiz | Vist (kæde: Codex) | 9 min. |
| 7.2 Få en plan, før Codex bygger | Tekst → fri opgave → quiz | Støttet (kæde: Codex) | 8 min. |
| 7.3 Bestem, hvad Codex må | Tekst → klik selv → quiz | Vist | 6 min. |
| 7.4 Byg dit første værktøj | Tekst → fri opgave → quiz | Selv (kæde: Codex) | 8 min. |
| 7.5 Få Codex til at tjekke sit eget arbejde | Tekst → fri opgave → quiz | Selv (kæde: Codex) | 7 min. |
| 7.6 Gem det, der virker, i AGENTS.md | Tekst → fri opgave → quiz | Selv (kæde: Codex) | 8 min. |

Bemærk: Modulet lærer én vane pr. lektion og er skrevet til folk, der ikke er udviklere. Samme opgave går igennem hele modulet: et lille værktøj, der omdøber Nordlys' fakturaer efter kunde og dato. Brugeren kan vælge sin egen opgave i stedet. Codex kan ikke køres i øvelseskopien af ChatGPT. TJEK med Marco: De frie opgaver bedømmes derfor på det, brugeren skriver, og klik selv i 7.3 kræver sin egen skærm. Har brugeren Codex, kan de prøve teksten af bagefter.

## Afvigelser og spørgsmål

1. **Fletning med den redigerede udgave (21. december 2026).** Miwas indledninger og afrundinger, SE-teksterne og sproget i øvelserne er skrevet om ud fra den redigerede udgave. Historien er holdt på Kim, 300 fakturaer og navne efter kunde og dato, som quizzen og klik selv i 7.3 bruger. Den redigerede udgave har Sara, 40 fakturaer og navne efter dato, leverandør og beløb. Ikke taget med: klik selv i 7.2 og 7.4 og videoerne i 7.2, 7.4 og 7.5 (lektionerne har ikke de blokke her), klik selv i 7.3 med enkeltgodkendelser (trinene her er låst, og navnene er ikke set), og øvelserne i 7.4 (beløb uden moms) og 7.5 (to tjek med et kendt eksempel), fordi de bygger på filnavne med leverandør og beløb og på materiale, øvelserne her ikke har. Rollevarianterne er beholdt, fordi de samme tre opgaver går igen i 7.2 og 7.4–7.6. Afrundingen i 7.2 pegede på "Byg dit første værktøj"; den peger nu på 7.3, som er den næste lektion.

---

# Lektion 7.1: Giv Codex en god opgave

- id: chatgpt-7-1
- Modul: 7 · Codex
- Niveau: 5
- Læringsmål (én sætning): Du kan skrive en opgave til Codex med fire dele, så resultatet er brugbart første gang.
- Rytme: standard
- Måltype: Formulering
- Hjælp: Vist
- Kæde: Codex
- Plankrav hos OpenAI (abonnement): Alle, med begrænsninger på Free. Kræver ChatGPT-appen på computeren.
- Status hos OpenAI: Codex er en tilstand i ChatGPT-appen på computeren og kan ikke vælges på web eller telefon. Prissiden viser begrænset Codex på Free og mere på Plus (set 14. december 2026). TJEK: hvordan man vælger Codex i appen.
- Anslået tid: 9 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Der kommer flere fakturaer i næste måned, {fornavn}. Kim vil gerne kunne gentage arbejdet uden at forklare hele opgaven forfra. Hvad skulle et lille værktøj kunne gøre? Det begynder med en god opgave. Det tager cirka ni minutter.
- Fallback: Der kommer flere fakturaer i næste måned. Kim vil gerne kunne gentage arbejdet uden at forklare hele opgaven forfra. Hvad skulle et lille værktøj kunne gøre? Det begynder med en god opgave. Det tager cirka ni minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): **Hvad det er:** Codex er ChatGPT, der arbejder i en mappe med filer på din computer. Den kan skrive og køre små programmer, der gør arbejdet for dig.

  **Hvad det er til:** en opgave, du vil løse flere gange, og alt, der skal ske med mange filer på én gang. Det kan være at give Kims fakturaer ensartede navne. Er opgaven et dokument eller en præsentation, så brug Work i stedet.

  Codex findes i ChatGPT-appen på computeren, ikke på web eller telefon.

  Begynd med det, du kender fra dit arbejde. Skriv opgaven i fire dele, så du bagefter kan afgøre, om værktøjet virker.

  - **Mål:** Hvad skal være anderledes bagefter?
  - **Kontekst:** Hvilke filer og mapper handler det om?
  - **Rammer:** Hvad må den ikke røre?
  - **Færdig, når:** Hvordan ser du, at det virker?

  Den del, der oftest mangler, er "færdig, når". Uden den ved Codex ikke, hvornår den skal stoppe, og du ved ikke, hvad du skal tjekke.

  Læs de to udgaver. Hvilken ville du helst selv modtage?

  Svag udgave:

  > "Ryd op i fakturaerne."

  God udgave:

  > "Mål: Alle fakturaer i mappen skal hedde kundens navn og fakturadatoen, fx Bølgegrøn Kaffe 2026-11-03.pdf. Kontekst: Mappen Fakturaer 2026 med cirka 300 PDF-filer. Kundenavn og dato står øverst på første side. Rammer: Rør ingen andre mapper, og slet ingen filer. Færdig, når: Alle filer har det nye navn, der er stadig lige så mange filer som før, og du viser mig en liste med gammelt og nyt navn."

  Den sidste del giver både dig og Codex noget at kontrollere.

  Codex findes på Free med begrænsninger. Øvelsen foregår her på platformen, så du kan tage lektionen uden Codex.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Du nævnte {opgave_1}. Find en opgave dér, som du gør igen og igen i hånden med mange filer. Beskriv den til Codex i fire dele: mål, kontekst, rammer og færdig, når. Fjern navne og tal, før du skriver.
- Opgave, egen opgave (fallback): Find en opgave fra dit arbejde, som du gør igen og igen i hånden med mange filer. Beskriv den til Codex i fire dele: mål, kontekst, rammer og færdig, når. Fjern navne og tal, før du skriver.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Hjælp Kim med de 300 fakturaer, blandt andet til Bølgegrøn Kaffe. De ligger i én mappe og hedder bare et løbenummer. De skal omdøbes efter kunde og dato. Beskriv for Codex, hvad der skal være anderledes bagefter, hvilke filer det handler om, hvad den ikke må røre, og hvordan du vil tjekke resultatet.
- Opgave, rollevariant salg: Du har en mappe med 80 tilbud som PDF. Codex skal samle kunde, dato og beløb fra hvert tilbud i ét regneark. Skriv opgaven i de fire dele.
- Opgave, rollevariant marketing: Du har en mappe med 200 produktbilleder i forskellige størrelser. Codex skal gøre dem lige store og give dem navne efter varenummer. Skriv opgaven i de fire dele.
- Opgave, rollevariant økonomi: Du har tolv månedlige udtræk fra banken som CSV-filer. Codex skal samle dem i ét regneark og markere dobbelte posteringer. Skriv opgaven i de fire dele.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen. Codex kører ikke i øvelseskopien. Miwa bedømmer opgaveteksten. TJEK: om platformen skal vise et forventet svar fra Codex.
- Kriterier:
  1. id: maal | beskrivelse: Siger, hvad der skal være anderledes bagefter.
  2. id: kontekst | beskrivelse: Peger på bestemte filer eller mapper.
  3. id: rammer | beskrivelse: Siger, hvad Codex ikke må røre.
  4. id: faerdig | beskrivelse: Siger, hvordan resultatet tjekkes, fx med et antal eller et navn.
- Hint 1: Hvad gør du i dag, trin for trin, når du løser opgaven i hånden? Og hvad er anderledes, når den er løst?
- Hint 2: Skriv fire overskrifter: Mål, Kontekst, Rammer, Færdig, når. Skriv én til to sætninger under hver. "Færdig, når" skal kunne tjekkes: et antal, et navn eller et tal.
- Hint 3 (eksempel på god løsning): "Mål: Alle fakturaer i mappen skal hedde kundens navn og fakturadatoen, fx Bølgegrøn Kaffe 2026-11-03.pdf. Kontekst: Mappen Fakturaer 2026 med cirka 300 PDF-filer. Kundenavn og dato står øverst på første side. Rammer: Rør ingen andre mapper, og slet ingen filer. Færdig, når: Alle filer har det nye navn, der er stadig lige så mange filer som før, og du viser mig en liste med gammelt og nyt navn."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Lav et program, der omdøber mine fakturaer, så de giver mening."

## Miwas afrunding
Den opgave kan Codex gå i gang med. Men forestil dig, at Codex havde forstået "ryd op" som "slet de gamle filer". Det vil du gerne opdage, mens det stadig kun står i en plan. Næste gang beder du den lave en plan først, så du kan fange fejl, før en eneste fil bliver ændret.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvor Codex findes, og hvad den kræver på Free. De fire dele forælder ikke.
- Pensumkortet siger, at lektionen er først i kæden Codex, og at "videoen slutter med en teaser" for "Få en plan, før Codex bygger". Formatet er tekst, så teaseren ligger i Miwas afrunding. TJEK med Marco: skal lektionen have en video alligevel?
- Kilde til fakta: OpenAIs hjælpeside "ChatGPT Work and Codex", prissiden og vejledningen "Best practices" for Codex, set 14. december 2026 (via specifikationen). Ny lektion.
- De fire dele er Mindforwards opstilling af OpenAIs råd om at give klar kontekst og et mål, der kan tjekkes.

---

# Lektion 7.2: Få en plan, før Codex bygger

- id: chatgpt-7-2
- Modul: 7 · Codex
- Niveau: 5
- Læringsmål (én sætning): Du beder om en plan ved svære opgaver og kan rette planen, før noget bliver ændret.
- Rytme: standard
- Måltype: Formulering
- Hjælp: Støttet
- Kæde: Codex
- Plankrav hos OpenAI (abonnement): Alle. Kræver ChatGPT-appen på computeren.
- Status hos OpenAI: TJEK: hvad planlægningen hedder i appen i dag, og hvor man slår den til. Lektionen beder derfor om planen med almindelige ord i opgaven.
- Anslået tid: 8 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: I "Giv Codex en god opgave" skrev du opgaven i fire dele, {fornavn}. Nu beder du Codex om en plan, før den bygger. En plan på dansk kan du holde op mod din egen bestilling og rette. Det tager cirka otte minutter.
- Fallback: I "Giv Codex en god opgave" skrev du opgaven i fire dele. Nu beder du Codex om en plan, før den bygger. En plan på dansk kan du holde op mod din egen bestilling og rette. Det tager cirka otte minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): **Hvad det er:** Du kan bede Codex planlægge først og vente med at bygge. Så skriver den, hvad den vil gøre, trin for trin, og ændrer ingenting, før du siger ja.

  **Hvad det er til:** opgaver, der er store, uklare eller svære at beskrive. En lille, klar opgave kræver ikke en plan.

  Tre måder at bede om det på:

  - **Bed om en plan.** "Lav en plan først. Vis mig trinene på dansk, og vent med at ændre filer, til jeg har godkendt planen."
  - **Bed den stille dig spørgsmål.** "Spørg mig om det, du er i tvivl om, før du går i gang."
  - **Bed den skrive planen ned.** "Gem planen i en fil i mappen, så vi kan vende tilbage til den."

  Læs planen som en bestilling, du har fået tilbage:

  - **Mangler der noget?** Har den forstået alle fire dele af opgaven?
  - **Gør den mere, end du bad om?** Vil den ændre, flytte eller slette filer, du ikke nævnte?
  - **Gætter den?** Står der "jeg går ud fra" eller "formentlig", så er det et gæt. Ret det, før den bygger.

  Peg på det trin, du vil have ændret:

  > "Ret trin 3. Arbejd kun i kopien af mappen, og lad originalerne ligge."

  Læs den rettede plan, før du siger ja.

  Kim bad Codex omdøbe fakturaerne uden en plan. Codex læste 03-11-2026 som 11. marts, og alle fakturaer fra november fik forkert navn. Med en plan havde Kim set gættet, før en eneste fil var ændret. Det er lettere at rette én linje i planen end at omdøbe 300 filer igen.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: Støttet. Hint efter 2 forsøg.
- Opgave, egen opgave (med pladsholdere): Tag den opgave til {opgave_1}, du skrev i "Giv Codex en god opgave", og bed Codex om en plan. Læs planen, den kommer med, og skriv, hvilke trin du vil have ændret, før den må gå i gang. Kan du ikke prøve Codex, så brug planen herunder.
- Opgave, egen opgave (fallback): Tag den opgave, du skrev i "Giv Codex en god opgave", og bed Codex om en plan. Læs planen, og skriv, hvilke trin du vil have ændret, før den må gå i gang. Kan du ikke prøve Codex, så brug planen herunder.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Her er Codex' plan for at omdøbe Kims 300 fakturaer, blandt andet til Bølgegrøn Kaffe. Hold den op mod Kims bestilling, og skriv, hvilke trin du vil have ændret, før den må gå i gang.
- Opgave, rollevariant salg: Codex' plan for dine 80 tilbud: "1. Jeg læser alle PDF-filer i mappen Tilbud. 2. Jeg finder kunde, dato og beløb. 3. Beløb uden 'ekskl. moms' går jeg ud fra er inklusive moms. 4. Jeg skriver det hele ind i et nyt regneark og sletter de tilbud, der ligger dobbelt." Skriv, hvad du vil have ændret.
- Opgave, rollevariant marketing: Codex' plan for dine 200 produktbilleder: "1. Jeg åbner alle billeder i mappen Produkter. 2. Jeg gør dem 1000 × 1000 pixel og beskærer dem, der ikke er kvadratiske. 3. Jeg går ud fra, at varenummeret er det første tal i filnavnet. 4. Jeg gemmer de nye billeder oven i de gamle." Skriv, hvad du vil have ændret.
- Opgave, rollevariant økonomi: Codex' plan for dine tolv bankudtræk: "1. Jeg læser alle CSV-filer i mappen Bank. 2. Jeg går ud fra, at kolonnen Beløb bruger punktum som decimaltegn. 3. Jeg samler dem i ét ark. 4. Jeg sletter posteringer, der ser ud til at stå to gange." Skriv, hvad du vil have ændret.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Codex' plan, som brugeren ser: "Plan: 1. Jeg læser alle 300 PDF-filer i mappen Fakturaer 2026. 2. Jeg finder kundenavn og dato øverst på første side. 3. Datoer som 03-11-2026 går jeg ud fra er måned-dag-år. 4. Jeg omdøber hver fil til Kundenavn ÅÅÅÅ-MM-DD.pdf. 5. Jeg viser dig en liste med gammelt og nyt navn, når jeg er færdig." Det, brugeren skal fange: Codex omdøber originalerne, og datoformatet er et gæt (dansk format er dag-måned-år).
- Kriterier:
  1. id: originaler | beskrivelse: Fanger, at planen ændrer de originale filer, og beder om kopier eller en anden løsning.
  2. id: gaet | beskrivelse: Fanger, at noget i planen er et gæt, fx datoformatet, og siger, hvad der er rigtigt.
  3. id: konkret_aendring | beskrivelse: Beder om en konkret ændring af planen, før Codex må gå i gang.
- Hint 1: Hvad sker der med de filer, du har nu, når planen er fulgt til ende?
- Hint 2: Kig efter ordene "går jeg ud fra". Er det rigtigt for jeres filer?
- Hint 3 (eksempel på god løsning): "Før du går i gang: 1. Lav en kopi af mappen, og omdøb kun kopierne. Originalerne må ikke røres. 2. Vores datoer er dag-måned-år, så 03-11-2026 er 3. november 2026. 3. Vis mig de første ti nye navne, før du tager resten."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Planen ser fin ud. Gå i gang."

## Miwas afrunding
Du fangede det, før en eneste fil var ændret. Beder Codex senere om lov til noget andet end det, der står i planen, skal du tage stilling igen. Næste gang bestemmer du, hvad Codex må.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvad planlægningen hedder i appen, og om den har sin egen knap.
- Specifikationen har en video, der viser opgaven med og uden plan. Pensumkortet har Hjælp: Støttet og formatet tekst, så eksemplet med datoformatet står i teksten i stedet. TJEK med Marco.
- Kilde til fakta: OpenAIs vejledning "Best practices" for Codex, set 14. december 2026 (via specifikationen). Ny lektion.
- Den redigerede udgave af 20. december 2026 har en video ("Læs planen, ikke koden") og klik selv i stedet for den frie opgave. De er ikke taget med, fordi lektionen her er tekst og fri opgave.

---

# Lektion 7.3: Bestem, hvad Codex må

- id: chatgpt-7-3
- Modul: 7 · Codex
- Niveau: 5
- Læringsmål (én sætning): Du kan vælge, hvor meget Codex må gøre uden at spørge, og arbejder altid på kopier første gang.
- Rytme: standard
- Måltype: Betjening
- Hjælp: Vist
- Kæde: ingen
- Plankrav hos OpenAI (abonnement): Alle. Kræver ChatGPT-appen på computeren. TJEK, det meste.
- Status hos OpenAI: Opgaver på computeren kører afskærmet, så risikoen for ændringer uden for arbejdsmappen er mindre. Dokumentationen nævner tre niveauer: kun læse, skrive i arbejdsmappen og fuld adgang (OpenAIs dokumentation, set 14. december 2026). TJEK: hvad valgene hedder i appen, og hvad der er standard. Ikke set. TJEK: Codex findes ikke i øvelseskopien, så klik selv kræver sin egen skærm.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Codex kan ændre og slette filer, {fornavn}. Hvilke af dine filer kommer den til at røre? Det bestemmer du her, før du giver den dine fakturaer. Det tager cirka seks minutter.
- Fallback: Codex kan ændre og slette filer. Hvilke af dine filer kommer den til at røre? Det bestemmer du her, før du giver den dine filer. Det tager cirka seks minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): **Hvad det er:** et valg af, hvor meget Codex må gøre på din computer uden at spørge. Codex kan ændre og slette filer, så det er dig, der sætter grænsen.

  **Hvad det er til:** at prøve ting af uden at ødelægge noget. Det er samme princip som i "Bestem, hvad ChatGPT må gøre uden at spørge".

  Codex har tre niveauer:

  - **Kun læse.** Den kan se filerne, men ikke ændre dem. God, når du bare vil have en plan eller en forklaring.
  - **Skrive i arbejdsmappen.** Den kan ændre filer i den mappe, du har valgt, men skal spørge, før den gør noget uden for mappen eller på nettet.
  - **Fuld adgang.** Den kan gøre alt uden at spørge. Det har du ikke brug for som ny bruger.

  Tre vaner:

  - **Giv den én mappe, ikke hele computeren.** Vælg mappen med det, opgaven handler om.
  - **Arbejd på kopier,** til du har set den løse opgaven rigtigt. Kopiér mappen med fakturaer, og giv Codex kopien. Går det galt, har du stadig originalerne.
  - **Lad den spørge,** før den gør noget uden for mappen eller på nettet.

  Når Codex spørger, så læs, hvad den beder om lov til. Er du usikker, kan du altid bede om en forklaring:

  > "Forklar med almindelige ord, hvad det gør, og hvad der kan gå galt."

  Er du stadig i tvivl, så sig nej, og få hjælp til at vurdere det.

  Codex kører afskærmet på computeren, så risikoen for ændringer uden for mappen er mindre. Men en fil, den har slettet i mappen, er slettet. Derfor kopierne.

  Tjek med jeres it-ansvarlige, før du bruger Codex på en arbejdscomputer.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: ChatGPT-appen på computeren med Codex valgt; mappevælgeren med mapperne "Fakturaer 2026" og "Fakturaer 2026 (kopi)"; valget af, hvad Codex må, med de tre niveauer; skrivefeltet med Kims opgave fra "Giv Codex en god opgave". TJEK: hvad valget og de tre niveauer hedder i appen, og hvor valget ligger. Navnene nedenfor er pladsholdere.
- Miwas indledning: Kim har lavet en kopi af fakturamappen. Sæt Codex op, så den kun kan ændre kopien.
- Trin:
  1. instruktion: Åbn den mappe, Codex skal arbejde i. Tag kopien. | mål: Fakturaer 2026 (kopi) | kvittering: Godt. Går noget galt, er originalerne urørte. | fejlklik: Fakturaer 2026: Det er originalerne. Første gang arbejder du på en kopi. | hint: Mappen med kopien lyser op
  2. instruktion: Find valget af, hvad Codex må. | mål: Adgang (TJEK: navnet) | kvittering: Her bestemmer du, hvor meget den må uden at spørge. | fejlklik: Model: Det er, hvor meget den tænker. Du leder efter, hvad den må. | hint: Valget lyser op
  3. instruktion: Vælg, at den kun må ændre filer i mappen. | mål: Skrive i arbejdsmappen (TJEK: navnet) | kvittering: Nu kan den omdøbe filerne i kopien og skal spørge, før den gør noget andet. | fejlklik: Fuld adgang: Så må den alt uden at spørge. Det har du ikke brug for. Eller: Kun læse: Så kan den ikke omdøbe filerne. | hint: Det midterste niveau lyser op
  4. instruktion: Opgaven står klar i skrivefeltet. Start den. | mål: Send | kvittering: Codex er i gang i kopien. Spørger den om noget uden for mappen, så læs, før du svarer. | fejlklik: – | hint: Send lyser op
- Miwas afrunding: En mappe, en kopi og så lidt adgang som muligt. Sådan starter du hver ny opgave i Codex.

## Miwas afrunding
Nu er der styr på mappen og på, hvad Codex må. Hvor mange fakturaer skal du bruge for at opdage den første fejl? Næste gang bygger du fakturaværktøjet i små skridt.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvad niveauerne hedder, hvad der er standard, og hvor valget ligger. De tre vaner forælder ikke.
- Klik selv kræver en Codex-skærm, som øvelseskopien ikke har. Trinnene er foreløbige fra specifikationen.
- Den redigerede udgave af 20. december 2026 øver i stedet enkeltgodkendelser: at sige ja én gang, at sige ja fast, at bede om en forklaring af en kommando og at sige nej til at slette. Den er ikke taget med, fordi trinene her er låst, og fordi svarmulighederne i appen ikke er set. Rådet om at bede om en forklaring og om at spørge it-ansvarlige er lagt ind i teksten. TJEK med Marco: skal klik selv øve godkendelserne, når appen er set?
- Kilde til fakta: OpenAIs dokumentation for Codex, set 14. december 2026 (via specifikationen). Ny lektion.

---

# Lektion 7.4: Byg dit første værktøj

- id: chatgpt-7-4
- Modul: 7 · Codex
- Niveau: 5
- Læringsmål (én sætning): Du har bygget et lille værktøj i små skridt.
- Rytme: standard
- Måltype: Formulering
- Hjælp: Selv
- Kæde: Codex
- Plankrav hos OpenAI (abonnement): Alle, med begrænsninger på Free. Kræver ChatGPT-appen på computeren.
- Status hos OpenAI: Lektionen handler om vaner, ikke knapper. TJEK: om øvelseskopien skal vise resultatet af de tre første filer som en skærm.
- Anslået tid: 8 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: I "Få en plan, før Codex bygger" rettede du planen, {fornavn}. Nu bygger Codex værktøjet, og du styrer det i små skridt. Begynd med tre fakturaer, der ser lidt forskellige ud. Det tager cirka otte minutter.
- Fallback: I "Få en plan, før Codex bygger" rettede du planen. Nu bygger Codex værktøjet, og du styrer det i små skridt. Begynd med tre fakturaer, der ser lidt forskellige ud. Det tager cirka otte minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): **Hvad det er:** et lille program, der løser én opgave for dig. Fx et, der omdøber alle nye fakturaer efter kunde og dato, hver gang du kører det.

  **Hvad det er til:** at slippe for den samme håndbevægelse hver uge. Du bygger det én gang og bruger det igen.

  Tre vaner:

  - **Byg i små skridt.** Bed Codex lave én ting ad gangen, og se resultatet efter hvert skridt.
  - **Prøv på tre filer, før du kører på 300.** Er der en fejl, rammer den tre filer og ikke alle. Og du kan nå at åbne hver enkelt og se, om navnet passer.
  - **Bed Codex forklare værktøjet i almindeligt sprog.** "Forklar, hvad værktøjet gør, trin for trin, uden kode." Så kan du selv vurdere, om det gør det rigtige.

  Når noget går galt, så beskriv, hvad du så, og hvad du forventede. Bed den ikke bare prøve igen. Hvilken af de to beskeder giver mest at arbejde med?

  - "Det virker ikke."
  - "Faktura 2 fik navnet Ukendt 2026-10-14.pdf. Kundens navn står øverst til højre på den faktura."

  "Det virker ikke" giver Codex intet at gå efter. Med filen og stedet kan den undersøge netop dér, hvor det gik galt. Ret én ting ad gangen, og prøv de samme tre filer igen.

  Kims værktøj blev bygget i tre skridt:

  - **Først tre filer.** To blev rigtige. Den tredje fik forkert dato.
  - **Så en rettelse.** Kim skrev, hvad der skete, hvad der var forventet, og hvilken fil det drejede sig om.
  - **Så alle 300.** Først da de tre var rigtige.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: Selv. Ingen hints. Hint-felterne nedenfor bruges kun til testsættet og siden "Tag med".
- Opgave, egen opgave (med pladsholdere): Du har prøvet dit værktøj til {opgave_1} på tre filer. Den ene blev forkert. Skriv til Codex, hvad du ser, hvad der skulle have stået, og hvordan rettelsen skal prøves af. Har du ikke prøvet endnu, så brug Kims tre filer herunder.
- Opgave, egen opgave (fallback): Du har prøvet dit værktøj på tre filer. Den ene blev forkert. Skriv til Codex, hvad du ser, hvad der skulle have stået, og hvordan rettelsen skal prøves af. Har du ikke prøvet endnu, så brug Kims tre filer herunder.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim har kørt fakturaværktøjet på tre filer. Se på de tre nye filnavne. Fakturaen til Bølgegrøn Kaffe fik forkert dato. Skriv til Codex, hvad du ser, hvad der skal rettes, og hvordan rettelsen skal prøves af.
- Opgave, rollevariant salg: Dit værktøj har læst tre tilbud ind i regnearket. Ved det ene står beløbet uden moms, selvom tilbuddet er med moms. Skriv beskeden til Codex.
- Opgave, rollevariant marketing: Dit værktøj har lavet tre produktbilleder om. På det ene er produktet skåret over i toppen. Skriv beskeden til Codex.
- Opgave, rollevariant økonomi: Dit værktøj har samlet tre bankudtræk. I det ene er 1.250,50 kr. blevet til 125.050 kr. Skriv beskeden til Codex.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Resultatet af de tre første filer, som brugeren ser: "40118.pdf → Fjordlys Møbler 2026-10-14.pdf. 40127.pdf → Bølgegrøn Kaffe 2026-03-11.pdf. 40133.pdf → Kragsø Vin 2026-11-20.pdf." På fakturaen 40127 står datoen 03-11-2026, altså 3. november 2026.
- Kriterier:
  1. id: hvad_skete | beskrivelse: Siger, hvad der skete.
  2. id: forventet | beskrivelse: Siger, hvad der var forventet.
  3. id: eksempel | beskrivelse: Giver et konkret eksempel på den fil, det drejer sig om.
  4. id: ny_proeve | beskrivelse: Beder om en ny prøve på få filer, før alle køres. | skal: ja
- Hint 1: Hvad ser du, og hvad havde du forventet at se? Hvad ville en kollega have brug for at vide for at finde fejlen?
- Hint 2: Skriv tre ting: hvad du så, hvad du forventede, og hvilken fil. Slut med, hvad den skal gøre nu.
- Hint 3 (eksempel på god løsning): "Faktura 40127 blev til Bølgegrøn Kaffe 2026-03-11.pdf. På fakturaen står 03-11-2026, og det er 3. november, så navnet skulle være Bølgegrøn Kaffe 2026-11-03.pdf. Vores datoer er dag-måned-år. Ret det, og kør igen på de samme tre filer. Vis mig de nye navne, før du tager resten."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Den ene dato er forkert. Prøv igen, og kør dem alle."

## Miwas afrunding
Tre filer, en præcis rettelse og så resten. Men hvordan opdager Kim det, hvis to fakturaer i den store bunke ender med præcis det samme navn? Næste gang beder du Codex tjekke sit eget arbejde, før du stoler på det.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Plankrav på Free. Vanerne forælder ikke.
- Specifikationen har en video, der viser værktøjet blive bygget i tre skridt. Pensumkortet har Hjælp: Selv og formatet tekst, så de tre skridt står i teksten. TJEK med Marco.
- Skal-kriteriet "ny prøve på få filer" er sat efter specifikationen, selvom skabelonen kun bruger skal-kriterier til persondata og fortrolige oplysninger.
- Den redigerede udgave af 20. december 2026 har en video ("Tre filer før fyrre"), klik selv og en fri opgave om et beløb uden moms. De er ikke taget med: Lektionen her har ikke de blokke, og filnavnene her har ikke beløb. Eksemplet med "Ukendt" i teksten er hentet derfra og tilpasset.
- Kilde til fakta: OpenAIs vejledning "Best practices" for Codex, set 14. december 2026 (via specifikationen). Ny lektion.

---

# Lektion 7.5: Få Codex til at tjekke sit eget arbejde

- id: chatgpt-7-5
- Modul: 7 · Codex
- Niveau: 5
- Læringsmål (én sætning): Du beder altid Codex teste og gennemgå resultatet og laver selv en stikprøve.
- Rytme: standard
- Måltype: Formulering
- Hjælp: Selv
- Kæde: Codex
- Plankrav hos OpenAI (abonnement): Alle. Kræver ChatGPT-appen på computeren.
- Status hos OpenAI: Lektionen handler om vaner, ikke knapper.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: I "Byg dit første værktøj" fik du værktøjet til at køre, {fornavn}. Forestil dig, at hvert eneste filnavn i mappen ser rigtigt ud. Kan der alligevel mangle en faktura? Nu sørger du for, at værktøjet også gør det rigtige. Det tager cirka syv minutter.
- Fallback: I "Byg dit første værktøj" fik du værktøjet til at køre. Forestil dig, at hvert eneste filnavn i mappen ser rigtigt ud. Kan der alligevel mangle en faktura? Nu sørger du for, at værktøjet også gør det rigtige. Det tager cirka syv minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): **Hvad det er:** Codex kan mere end at bygge. Den kan også prøve det, den har bygget, og gennemgå det for fejl.

  **Hvad det er til:** at fange det, du ikke selv kan se, når du ikke læser kode. "Det virker" fra Codex betyder, at værktøjet kørte. Det betyder ikke, at resultatet er rigtigt.

  Bed om tre ting hver gang:

  - **Prøv værktøjet af, og vis mig resultatet.** Ikke "det gik godt", men listen over, hvad der skete med filerne, og hvor mange filer der er før og efter.
  - **Fortæl, hvad der kan gå galt.** Fx to fakturaer til samme kunde på samme dag, der ville få samme navn. Så kan den ene blive overskrevet, selvom alle navne ser rigtige ud.
  - **Gennemgå det, du har lavet, som om en anden havde skrevet det.** Så leder den efter fejl i stedet for at forsvare sit arbejde.

  Én ting gør du selv:

  - **Tag en stikprøve.** Åbn fem tilfældige filer, og se efter, om navnet passer med det, der står i filen. En optælling fortæller dig ikke, om datoen er rigtig.

  Sæt en linje som denne sidst i hver opgave:

  > "Når du er færdig: Prøv værktøjet på tre filer, og vis mig gammelt og nyt navn. Tæl filerne før og efter. Skriv, hvad der kan gå galt. Gennemgå så dit arbejde, som om en kollega havde lavet det."

  Stemmer noget ikke, så bed Codex stoppe og forklare forskellen, før den retter.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: Selv. Ingen hints. Hint-felterne nedenfor bruges kun til testsættet og siden "Tag med".
- Opgave, egen opgave (med pladsholdere): Skriv de linjer, du vil slutte din opgave til {opgave_1} med, så Codex tjekker sit eget arbejde. Hvad ved du med sikkerhed om resultatet, før værktøjet har kørt? Skriv også, hvad din egen stikprøve er.
- Opgave, egen opgave (fallback): Skriv de linjer, du vil slutte din næste opgave til Codex med, så den tjekker sit eget arbejde. Hvad ved du med sikkerhed om resultatet, før værktøjet har kørt? Skriv også, hvad din egen stikprøve er.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kims fakturaværktøj er klar til alle 300 fakturaer, også dem til Bølgegrøn Kaffe. Skriv de linjer, Kim skal slutte opgaven med, så Codex viser, hvad der skete, og siger, hvad der kan gå galt. Skriv også, hvad Kims egen stikprøve er.
- Opgave, rollevariant salg: Dit værktøj samler kunde, dato og beløb fra 80 tilbud i et regneark. Skriv de linjer, du slutter opgaven med, og hvad din egen stikprøve er.
- Opgave, rollevariant marketing: Dit værktøj gør 200 produktbilleder lige store og giver dem nye navne. Skriv de linjer, du slutter opgaven med, og hvad din egen stikprøve er.
- Opgave, rollevariant økonomi: Dit værktøj samler tolv bankudtræk og markerer dobbelte posteringer. Skriv de linjer, du slutter opgaven med, og hvad din egen stikprøve er.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen. Codex kører ikke i øvelseskopien. Miwa bedømmer teksten.
- Kriterier:
  1. id: proev_af | beskrivelse: Beder Codex prøve resultatet af og vise det.
  2. id: kan_gaa_galt | beskrivelse: Beder Codex sige, hvad der kan gå galt.
  3. id: stikproeve | beskrivelse: Beskriver en stikprøve, brugeren selv laver.
- Hint 1: Hvad ville du bede en kollega om at vise dig, før du stoler på arbejdet?
- Hint 2: Bed om tre ting: et resultat, du kan se, hvad der kan gå galt, og en gennemgang. Et antal, der ikke må ændre sig, er et godt resultat at bede om. Skriv så, hvor mange filer du selv åbner.
- Hint 3 (eksempel på god løsning): "Når du er færdig: Kør værktøjet på fem fakturaer, og vis mig gammelt og nyt navn. Tæl filerne før og efter. Skriv, hvad der kan gå galt, fx to fakturaer til samme kunde samme dag. Gennemgå dit arbejde, som om en kollega havde lavet det. Min egen stikprøve: Jeg åbner fem tilfældige fakturaer og tjekker, at kunde og dato i navnet passer med fakturaen."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Tjek, at det virker."

## Miwas afrunding
Nu stoler du ikke bare på "det virker". Kim beholder originalerne, prøver på tre kopier og tæller filerne bagefter. Det er værd at skrive ned, så Kim slipper for at huske det hele næste måned. Næste gang gemmer du det, der virker, så du ikke skal skrive det igen.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet. Lektionen handler om vaner.
- Kilde til fakta: OpenAIs vejledning "Best practices" for Codex, set 14. december 2026 (via specifikationen). Ny lektion.
- Den redigerede udgave af 20. december 2026 har en video ("Bed om beviset") og en øvelse med to tjek: et antal, der skal stemme, og et kendt eksempel (faktura 7 fra Vestfragt), plus en liste over filer, værktøjet ikke kan læse. Øvelsen er ikke taget med, fordi quizzen og teksten her bygger på de tre ting og stikprøven. Optællingen før og efter er lagt ind i teksten og hint 3. TJEK med Marco: skal "et kendt eksempel" og "listen over undtagelser" med som kriterier?

---

# Lektion 7.6: Gem det, der virker, i AGENTS.md

- id: chatgpt-7-6
- Modul: 7 · Codex
- Niveau: 5
- Læringsmål (én sætning): Du kan skrive en kort fil med faste oplysninger, som Codex læser hver gang, og holder den ved lige.
- Rytme: standard
- Måltype: Formulering
- Hjælp: Selv
- Kæde: Codex
- Plankrav hos OpenAI (abonnement): Alle. Kræver ChatGPT-appen på computeren.
- Status hos OpenAI: AGENTS.md læses automatisk. OpenAI anbefaler at starte med det grundlæggende og tilføje regler, når fejl gentager sig (vejledningen "Best practices" for Codex, set 14. december 2026).
- Anslået tid: 8 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Forestil dig, at en kollega overtager mappen i morgen, {fornavn}. Hvordan skal både kollegaen og Codex vide, at datoerne på fakturaerne er dag-måned-år? I "Få Codex til at tjekke sit eget arbejde" skrev du de linjer, du slutter hver opgave med. Nu gemmer du dem, så Codex læser dem af sig selv. Det tager cirka otte minutter.
- Fallback: Forestil dig, at en kollega overtager mappen i morgen. Hvordan skal både kollegaen og Codex vide, hvilke regler der gælder dér? I "Få Codex til at tjekke sit eget arbejde" skrev du de linjer, du slutter hver opgave med. Nu gemmer du dem, så Codex læser dem af sig selv. Det tager cirka otte minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): **Hvad det er:** AGENTS.md er en lille tekstfil i mappen, som Codex selv læser, hver gang den arbejder dér. Det svarer til "Fortæl ChatGPT, hvordan den skal svare", men gælder kun den ene mappe.

  **Hvad det er til:** at slippe for at gentage det samme. Når en besked har virket to gange, hører den til i filen. Hos Kim er filen stedet til det, I opdagede, da værktøjet blev prøvet på fakturaerne.

  Skriv fire ting:

  - **Hvad mappen er til.**
  - **Hvordan tingene skal hedde.**
  - **Hvad Codex aldrig må røre.**
  - **Hvordan den tjekker sit arbejde.**

  Hold den kort, højst ti linjer. En kort og præcis fil virker bedre end en lang og vag. Vælg de regler, der gælder hver gang. Skriv aldrig adgangskoder eller persondata i den.

  Tilføj en regel, når den samme fejl sker anden gang. Første gang retter du den i opgaven.

  Du kan bede Codex om et udkast: "Skriv en AGENTS.md ud fra det, vi har aftalt i dag." Læs filen, og ret det, der kun gjaldt den seneste opgave.

  Sådan kan Kims fil se ud:

  > Mappen indeholder Nordlys' fakturaer som PDF.
  > Filer hedder Kundenavn ÅÅÅÅ-MM-DD.pdf.
  > Datoer på fakturaerne er dag-måned-år.
  > Mappen Originaler må aldrig ændres eller slettes.
  > Arbejd på en kopi, og prøv på tre filer først.
  > Når du er færdig: vis gammelt og nyt navn, og skriv, hvad der kan gå galt.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: Selv. Ingen hints. Hint-felterne nedenfor bruges kun til testsættet og siden "Tag med".
- Opgave, egen opgave (med pladsholdere): Skriv AGENTS.md til den mappe, du bruger til {opgave_1}: hvad mappen er til, de faste regler, og hvordan arbejdet tjekkes. Højst ti linjer. Ingen adgangskoder, navne eller andre persondata.
- Opgave, egen opgave (fallback): Skriv AGENTS.md til en mappe, du arbejder i: hvad mappen er til, de faste regler, og hvordan arbejdet tjekkes. Højst ti linjer. Ingen adgangskoder, navne eller andre persondata.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Skriv højst ti linjer til AGENTS.md i mappen med Nordlys' fakturaer, blandt andet til Bølgegrøn Kaffe. Forklar formålet, skriv, hvad der aldrig må ske, og hvordan resultatet kontrolleres. Udelad adgangskoder og persondata.
- Opgave, rollevariant salg: Skriv AGENTS.md til mappen med tilbud, som dit værktøj læser ind i regnearket. Højst ti linjer. Ingen kundenavne eller kontaktoplysninger.
- Opgave, rollevariant marketing: Skriv AGENTS.md til mappen med produktbilleder. Højst ti linjer.
- Opgave, rollevariant økonomi: Skriv AGENTS.md til mappen med bankudtræk. Højst ti linjer. Ingen kontonumre eller adgangskoder.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen. Codex kører ikke i øvelseskopien. Miwa bedømmer teksten.
- Kriterier:
  1. id: formaal | beskrivelse: Siger, hvad mappen er til.
  2. id: maa_ikke | beskrivelse: Har mindst én ting, Codex ikke må røre.
  3. id: tjek | beskrivelse: Siger, hvordan arbejdet tjekkes.
  4. id: kort_sikker | beskrivelse: Er på højst ti linjer og indeholder ingen adgangskoder eller persondata. | skal: ja
- Hint 1: Hvad har du skrevet til Codex mere end én gang?
- Hint 2: Skriv fire ting: hvad mappen er til, hvordan tingene skal hedde, hvad den ikke må røre, og hvordan den tjekker. Én linje til hver er nok. Tæl linjerne.
- Hint 3 (eksempel på god løsning): "Mappen indeholder Nordlys' fakturaer som PDF. Filer hedder Kundenavn ÅÅÅÅ-MM-DD.pdf. Datoer på fakturaerne er dag-måned-år. Mappen Originaler må aldrig ændres eller slettes. Arbejd på en kopi, og prøv på tre filer først. Når du er færdig: vis gammelt og nyt navn, og skriv, hvad der kan gå galt."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Vær grundig og lav ingen fejl. Login til økonomisystemet: kim.lund / Nordlys2026."

## Miwas afrunding
Nu husker mappen det, du har lært Codex. Kim kan åbne den igen næste måned og finde både værktøjet og reglerne. Det var sidste lektion om Codex. Hvilken tilbagevendende opgave ville du selv gerne gøre lidt lettere? Tag den med til slutprojektet, hvor du bygger din egen arbejdsgang.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Om Codex stadig læser AGENTS.md automatisk, og om filen stadig hedder sådan.
- Kilde til fakta: OpenAIs vejledning "Best practices" for Codex, set 14. december 2026 (via specifikationen). Ny lektion.
