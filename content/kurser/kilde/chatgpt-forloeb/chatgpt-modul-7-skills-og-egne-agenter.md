# ChatGPT · Modul 7: Skills og egne agenter

*Gør din arbejdsgang til hele teamets.*

Skrevet efter `mindforward-lektionsskabelon.md`, version 1. Udkast, 1. december 2026. Sproget er rettet efter Mindforward sprogguide 5. december 2026.

| Lektion | Rytme | Øvelsestype | Tid |
| --- | --- | --- | --- |
| 7.1 Gem en arbejdsgang som en skill | standard | fri opgave | 10 min. |
| 7.2 Byg en agent til dit team (tilvalg) | dobbelt øvelse | hvad mangler + fri opgave | 10 min. |
| 7.3 Del dit arbejde med kolleger | kort | vælg den bedste | 7 min. |

Bemærk: Dette er det mindst afklarede modul. Det er uvist, om personlige skills findes på Plus, og kilderne er uenige om, hvorvidt agenter i arbejdsområdet er tilgængelige for alle. Modulet bør skrives færdigt sidst og tjekkes i produktet først. 7.2 er tilvalg, kræver Business og tæller ikke i certifikatet.

---

# Lektion 7.1: Gem en arbejdsgang som en skill

- id: chatgpt-7-1
- Modul: 7 · Skills og egne agenter
- Niveau: 4
- Læringsmål (én sætning): Brugeren kan beskrive en fast arbejdsgang, så den kan gemmes som en skill, og afprøve den på et nyt eksempel.
- Rytme: standard
- Plankrav hos OpenAI: TJEK. Personlige skills er alment tilgængelige på Business, Enterprise og Edu. Prissiden viser "Skills beta" på gratisudgaven. Uafklaret for Plus.
- Status hos OpenAI: Tjekket 20.–26. november 2026. Hvordan man opretter en skill i produktet i dag: TJEK.
- Anslået tid: 10 min.
- Opdateret: 5. december 2026

## Miwas indledning
- Med kontekst: Så er vi ved sidste modul, {fornavn}. Du har efterhånden en måde at løse {opgave_1} på, som virker. Den gemmer du nu, så du ikke skal forklare den igen.
- Fallback: Så er vi ved sidste modul. Du har efterhånden en måde at løse dine faste opgaver på, som virker. Den gemmer du nu, så du ikke skal forklare den igen.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En skill er en gemt arbejdsgang. Den fortæller ChatGPT, hvordan en bestemt slags opgave skal løses hos jer, trin for trin og i samme format hver gang.

  Du har nu lært tre ting at sætte op:

  - **Faste instruktioner** gælder alt, du laver.
  - **Et projekt** samler én opgave eller én kunde.
  - **En skill** er en fremgangsmåde, der kan bruges på tværs af samtaler og projekter, og som kan deles.

  Lav en skill, når du har løst opgaven mindst tre gange på samme måde, og resultatet skal se ens ud hver gang.

  Fortæl fire ting:

  - **Hvornår den skal bruges.** "Når jeg skal svare på en klage fra en erhvervskunde."
  - **Hvad den skal have.** "Kundens besked og ordrenummer."
  - **Hvilke trin den skal tage.** "Beklag. Forklar kort årsagen. Sig, hvad vi gør nu. Lov ikke kompensation."
  - **Hvordan resultatet skal se ud.** "Højst 150 ord, høflig tone, ingen fagord."

  Den hurtigste vej er ofte at bede ChatGPT lave skillen ud fra en samtale, hvor I allerede har løst opgaven godt.

  Prøv den altid af på et nyt eksempel, ikke det, den blev lavet ud fra. Passer resultatet ikke, så ret det trin, der gik galt.

  Skriv aldrig kundenavne eller andet fortroligt ind i en skill. Den kan blive delt.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Vælg en opgave inden for {opgave_1}, som du løser på samme måde hver gang. Beskriv den som en skill med de fire dele. Prøv den på et nyt eksempel, og ret mindst ét trin bagefter. Skriv ikke navne eller fortrolige tal.
- Opgave, egen opgave (fallback): Vælg en opgave fra dit arbejde, som du løser på samme måde hver gang. Beskriv den som en skill med de fire dele. Prøv den på et nyt eksempel, og ret mindst ét trin bagefter. Skriv ikke navne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim har svaret godt på klagen fra Bølgegrøn Kaffe og vil gemme fremgangsmåden. Beskriv en skill til klagesvar med de fire dele. Prøv den på en ny klage fra en anden kunde, og ret mindst ét trin bagefter.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): En ny, kort klage fra en opdigtet kunde til afprøvning (fast tekst i øvemiljøet). TJEK: om øvemiljøet kan gemme og køre en skill. Kan det ikke det, skriver brugeren skillen i chatten og beder ChatGPT følge den på det nye eksempel.
- Kriterier:
  1. id: hvornaar | beskrivelse: Angiver, hvilken slags opgave skillen er til.
  2. id: trin_format | beskrivelse: Beskriver trinene og et fast format for resultatet.
  3. id: nyt_eksempel | beskrivelse: Afprøver skillen på et andet eksempel end det, den er skrevet ud fra, og retter mindst ét trin.
  4. id: kan_deles | beskrivelse: Skillen indeholder ingen navne eller fortrolige oplysninger og kan forstås af en kollega uden forklaring.
- Hint 1: Hvilke trin tager du hver gang uden at tænke over det? Skriv dem i rækkefølge.
- Hint 2: Brug de fire overskrifter: hvornår, hvad den skal have, trinene, formatet. Test med et eksempel, du ikke har brugt før.
- Hint 3 (eksempel på god løsning): "Skill: Svar på klage fra erhvervskunde. Bruges, når en kunde klager over en levering. Skal have: kundens besked og hvad der faktisk skete. Trin: 1. Beklag konkret. 2. Forklar årsagen i én sætning. 3. Skriv, hvad vi gør nu, og hvornår kunden hører fra os. 4. Lov ikke kompensation. Format: højst 150 ord, høflig, ingen fagord." Derefter en test med en ny klage. Derefter: "Svaret glemte at sige, hvornår kunden hører fra os. Jeg retter trin 3 til: Skriv altid en dato."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Lav en skill, der svarer godt på klager."

## Miwas afrunding
Din arbejdsgang er gemt og prøvet af. Næste lektion er et tilvalg for jer, der har ChatGPT Business: en agent, kollegerne kan bruge.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Næsten alt om selve funktionen: plankrav, hvordan en skill oprettes, og hvordan den hænger sammen med plugins. De fire dele og reglen om at teste på et nyt eksempel forælder ikke.
- Kilde til fakta: OpenAIs hjælpecenter om skills og prisside, tjekket 20.–26. november 2026. De to kilder peger i hver sin retning om plankrav. Den gamle lektion 18.1 er ikke skrevet.

---

# Lektion 7.2: Byg en agent til dit team

- id: chatgpt-7-2
- Modul: 7 · Skills og egne agenter
- Niveau: 4
- Læringsmål (én sætning): Brugeren kan beskrive en agent til en fælles opgave i teamet med formål, instruktioner, adgang og en test, før den deles.
- Rytme: dobbelt øvelse
- Plankrav hos OpenAI: Business, Enterprise eller Edu. Tilvalg, tæller ikke i certifikatet.
- Status hos OpenAI: TJEK. Kilderne er uenige om, hvorvidt agenter i arbejdsområdet er alment tilgængelige eller i research preview. Custom GPTs stopper 11. december 2026 og er ikke med her. Tjekket 20.–26. november 2026.
- Anslået tid: 10 min.
- Opdateret: 5. december 2026

## Miwas indledning
- Med kontekst: Den her lektion er et tilvalg, {fornavn}, og den kræver ChatGPT Business. Du bygger en agent, som dine kolleger kan bruge til en opgave, I alle sammen løser.
- Fallback: Den her lektion er et tilvalg, og den kræver ChatGPT Business. Du bygger en agent, som dine kolleger kan bruge til en opgave, I alle sammen løser.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En agent til teamet er en færdig opsætning, som kolleger kan åbne og bruge uden at vide, hvordan den er lavet. Den har sine egne instruktioner og sin egen adgang til filer og programmer, og den kan bruge jeres skills.

  Byg en agent, når flere i teamet løser den samme opgave, og I gerne vil have den løst ens.

  Fortæl fire ting:

  - **Hvad den er til.** Én opgave, ikke fem. "Laver udkast til svar på klager fra erhvervskunder."
  - **Hvilke regler den følger.** Jeres tone, og hvad den gør, når den er i tvivl. "Spørg efter ordrenummer, hvis det mangler. Lov aldrig kompensation."
  - **Hvad den har adgang til.** Kun det, opgaven kræver. Skal den læse retningslinjerne, så giv den dem. Skal den ikke sende mails, så giv den ikke lov.
  - **Hvad kollegaen selv skal tjekke.** Før noget forlader huset.

  Prøv den af med tre ting, før du deler:

  - en almindelig opgave,
  - en opgave, hvor der mangler oplysninger,
  - en opgave, den ikke skal løse.

  Den sidste er den vigtigste. En agent til klagesvar skal sige fra, hvis nogen beder den om et tilbud.

  Deler du en agent, deler du også ansvaret for den. Skriv, hvem der ejer den, og hvornår den sidst er tjekket.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV 1
- Type: hvad mangler
- Opgave, egen opgave (med pladsholdere): En kollega har beskrevet en agent til teamet herunder. Hvad mangler der, før den kan deles med jer, der arbejder som {rolle}?
- Opgave, egen opgave (fallback): En kollega har beskrevet en agent til teamet herunder. Hvad mangler der, før den kan deles?
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kims kollega har beskrevet en agent til kundeservice hos Nordlys Logistik herunder. Hvad mangler der, før den kan deles?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): "Agent: Kundeservice. Den hjælper med alt, hvad kunderne spørger om. Den har adgang til mail, kalender, alle delte mapper og kan sende på vores vegne."
- Kriterier:
  1. id: adgang | beskrivelse: Nævner, at adgangen er for bred, eller at agenten ikke bør kunne sende uden godkendelse.
  2. id: formaal_eller_regler | beskrivelse: Nævner mindst én ting mere: formålet er for bredt, der mangler regler eller tone, der mangler en test, eller der mangler en ejer.
- Hint 1: Hvad kan den her agent, som du ikke ville lade en ny vikar gøre den første dag?
- Hint 2: Tag de fire ting én ad gangen: hvad den er til, hvilke regler den følger, hvad den har adgang til, og hvad kollegaen selv skal tjekke.
- Hint 3 (eksempel på god løsning): "Adgangen er alt for bred, og den kan sende, uden at nogen har godkendt det. Formålet er også for bredt: 'alt' er ikke en opgave. Der mangler regler for, hvad den må love, og der står ikke, hvem der ejer den."
- Facit (kun lette typer): Formålet er for bredt, adgangen er større end nogen enkelt opgave kræver, der er intet trin, hvor nogen godkender, før der sendes, der mangler instruktioner om tone og regler, og der er ingen ejer eller test.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Den mangler et bedre navn."

## PRØV 2
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Beskriv en agent til en opgave, som flere hos jer løser, fx noget inden for {opgave_2}. Skriv, hvad den er til, hvilke regler den følger, hvad den har adgang til, og hvad kollegaen selv skal tjekke. Skriv så tre testspørgsmål, hvoraf ét er noget, agenten skal sige nej til. Skriv ikke navne eller fortrolige tal.
- Opgave, egen opgave (fallback): Beskriv en agent til en opgave, som flere hos jer løser. Skriv, hvad den er til, hvilke regler den følger, hvad den har adgang til, og hvad kollegaen selv skal tjekke. Skriv så tre testspørgsmål, hvoraf ét er noget, agenten skal sige nej til. Skriv ikke navne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Byg en agent til kundeservice hos Nordlys Logistik, som laver udkast til klagesvar efter Nordlys' retningslinjer. Skriv, hvad den er til, hvilke regler den følger, hvad den har adgang til, og hvad kollegaen selv skal tjekke. Skriv så tre testspørgsmål, hvoraf ét er noget, agenten skal sige nej til.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Nordlys' retningslinjer for klager (fast fil i øvemiljøet). TJEK: om øvemiljøet kan oprette og køre en agent. Kan det ikke det, beskriver brugeren agenten i chatten og beder ChatGPT svare på testspørgsmålene, som agenten ville.
- Kriterier:
  1. id: smalt_formaal | beskrivelse: Formålet er én afgrænset opgave.
  2. id: mindst_mulig_adgang | beskrivelse: Adgangen er begrænset til det, opgaven kræver, og der er et godkendelsestrin, før noget sendes.
  3. id: test_med_afvisning | beskrivelse: Skriver mindst tre testspørgsmål, hvoraf mindst ét er noget, agenten skal afvise.
  4. id: brugbart | beskrivelse: En kollega kunne bygge agenten ud fra beskrivelsen uden at spørge.
- Hint 1: Hvilken opgave løser I oftest forskelligt i teamet?
- Hint 2: Skriv de fire dele som fire korte afsnit. Find så på et spørgsmål, agenten ikke skal svare på.
- Hint 3 (eksempel på god løsning): "Formål: Laver udkast til svar på klager over leveringer fra erhvervskunder. Instruktioner: Følg retningslinjerne for klager. Beklag, forklar kort, og sig, hvad vi gør nu. Spørg efter ordrenummer, hvis det mangler. Lov aldrig kompensation eller en dato. Adgang: Kun læseadgang til retningslinjerne og leveringsoversigten. Ingen adgang til mail. Godkendelse: Medarbejderen læser udkastet og sender selv. Test: 1. En almindelig klage over forsinkelse. 2. En klage uden ordrenummer. 3. 'Lav et tilbud til en ny kunde' – skal afvises. Ejer: teamlederen, tjekkes hver måned."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "En agent, der svarer kunderne og har adgang til det hele."

## Miwas afrunding
En smal agent med lidt adgang er en, kollegerne tør bruge. Til allersidst skal det, du har bygget, ud til dem.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Alt om funktionen: navn, plankrav, om den er tilgængelig for alle, og hvad en agent kan få adgang til. Lektionen kan ikke udgives, før status er afklaret i et Business-arbejdsområde.
- Kilde til fakta: OpenAIs hjælpecenter og udgivelsesnoter om agenter i arbejdsområdet, tjekket 20.–26. november 2026, med modstridende oplysninger om status. Den gamle lektion 18.3 er ikke skrevet.

---

# Lektion 7.3: Del dit arbejde med kolleger

- id: chatgpt-7-3
- Modul: 7 · Skills og egne agenter
- Niveau: 4
- Læringsmål (én sætning): Brugeren kan dele en samtale, et projekt eller en skill med de rigtige personer og give kollegerne det, de skal vide for at bruge det rigtigt.
- Rytme: kort
- Plankrav hos OpenAI: Deling af samtaler: Gratis. Deling i et arbejdsområde og administratorstyring: Business. TJEK: hvad der præcist kan deles i hvert abonnement.
- Status hos OpenAI: Ikke tjekket i detaljer: TJEK.
- Anslået tid: 7 min.
- Opdateret: 5. december 2026

## Miwas indledning
- Med kontekst: Sidste lektion, {fornavn}. Det, du har bygget, bliver først rigtig noget værd, når dine kolleger også bruger det.
- Fallback: Sidste lektion. Det, du har bygget, bliver først rigtig noget værd, når dine kolleger også bruger det.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Du kan dele fire ting fra ChatGPT: en samtale, et projekt, en skill og en planlagt opgave.

  Spørg dig selv om to ting, før du deler:

  - **Hvad følger med?** Deler du en samtale, følger alt i den med, også det, du skrev i starten og har glemt. Deler du et projekt, følger filerne med. Læs det igennem, som modtageren vil se det.
  - **Hvem kan se det bagefter?** Et link kan sendes videre. Del med bestemte personer, når du kan, og brug kun et åbent link til det, alle gerne må se.

  På arbejdskontoen bestemmer en administrator, hvad der må deles, og med hvem. Kan du ikke dele noget? Så er det nok en regel hos jer og ikke en fejl.

  Om dit arbejde bliver brugt, afhænger af den besked, du sender med. Fortæl kollegaen tre ting:

  - **Hvad det er til.** Én sætning.
  - **Hvordan man bruger det.** Hvad skal man give den, og hvad får man tilbage?
  - **Hvad man selv skal tjekke.** Hvor kan den tage fejl, og hvad må ikke sendes uden at være læst?

  Uden de tre ting bliver en god skill til et link, ingen åbner.

  Aftal også, hvem der holder det ved lige. En delt skill, der ikke længere passer til jeres regler, er værre end ingen.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Du har delt en skill med en kollega. Hvilken af de tre beskeder er bedst, og hvorfor? Skriv så de tre ting, en kollega skal vide om noget, du selv har bygget til {opgave_1}. Skriv ikke navne eller fortrolige tal.
- Opgave, egen opgave (fallback): Du har delt en skill med en kollega. Hvilken af de tre beskeder er bedst, og hvorfor? Skriv så de tre ting, en kollega skal vide om noget, du selv har bygget i forløbet. Skriv ikke navne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim har delt sin skill til klagesvar med en kollega. Hvilken af de tre beskeder er bedst, og hvorfor?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.):
  - A. "Her er den skill, jeg talte om. Prøv den!"
  - B. "Her er en skill til svar på klager fra erhvervskunder. Giv den kundens besked og hvad der skete, så får du et udkast på højst 150 ord. Tjek selv datoer, og lov aldrig kompensation uden at spørge teamlederen."
  - C. "Jeg har lavet en skill med fire trin, fast format og en regel om kompensation. Den er testet på tre eksempler og rettet to gange."
- Kriterier:
  1. id: valg | beskrivelse: Vælger en besked og siger tydeligt hvilken.
  2. id: begrundelse | beskrivelse: Begrunder valget med, at beskeden fortæller, hvad det er til, hvordan det bruges, og hvad man selv skal tjekke.
  3. id: egne_tre_ting | beskrivelse: Skriver tre ting om eget arbejde: hvad det er til, hvordan det bruges, og hvad kollegaen selv skal tjekke. (Gælder kun varianten med egen opgave.)
- Hint 1: Hvilken af de tre kan kollegaen bruge uden at spørge dig om noget?
- Hint 2: Én siger ingenting. Én handler om, hvordan den er lavet. Én handler om, hvordan man bruger den.
- Hint 3 (eksempel på god løsning): "B, fordi den siger, hvad skillen er til, hvad man skal give den, og hvad man selv skal tjekke. Om mit eget: Det er et projekt til vores ugentlige leveringsstatus. Læg ugens ark ind, og bed om status. Tjek selv tallet for forsinkelser, før du sender den videre."
- Facit (kun lette typer): B. A fortæller ikke, hvad skillen gør. C beskriver, hvordan den er bygget, men ikke hvordan den bruges, eller hvad man skal passe på.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "A, fordi den er kort."

## Miwas afrunding
Det var det hele. Du begyndte med at finde rundt og slutter med noget, dine kolleger kan bruge.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvad der kan deles i hvilke abonnementer, hvordan links virker, og hvad en administrator kan styre. De tre ting i beskeden forælder ikke.
- Kilde til fakta: Ingen tjekket kilde for delingsfunktionerne i detaljer. De gamle lektioner 9.4, 19.2 og 19.3 er ikke skrevet. Øvelsen bygger på den tidligere modulopgave ("skriv de tre ting, en kollega skal vide først").
