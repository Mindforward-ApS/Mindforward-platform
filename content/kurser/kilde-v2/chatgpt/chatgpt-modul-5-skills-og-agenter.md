# ChatGPT · Modul 5: Skills og agenter

*Byg jeres egne arbejdsgange.*

Skrevet efter `lektionsskabelon.md` (med afsnittet KLIK SELV), `specifikationer/chatgpt.md` og `pensumkort-data.json`. Udkast, 15. december 2026.

| Lektion | Måltype | Format | Hjælp | Kæde | Tid |
| --- | --- | --- | --- | --- | --- |
| 5.1 Gør din skill bedre med rigtige opgaver | Formulering | Tekst → Tekstfelt → Quiz | Selv | Skills | 9 min. |
| 5.2 Planlæg din agent, før du bygger | Formulering | Tekst → Tekstfelt → Quiz | Vist | ingen | 9 min. |
| 5.3 Byg en agent til teamet | Betjening | Tekst → Klik selv → Quiz | Støttet | Agenter | 7 min. |
| 5.4 Hold det ved lige | Dømmekraft | Tekst → Let øvelse → Quiz | Vist | ingen | 6 min. |

Modulets job: Brugeren gør sin skill god nok til andre og kan planlægge og bygge en agent til teamet. At bygge og dele kræver Business eller Enterprise. Planen (5.2) og vedligeholdet (5.4) kan alle bruge. Hvad en agent er, og hvornår man bør bygge en, står i Forstå AI og forklares ikke igen her.

5.2 og 5.3 bygger på den gamle lektion 7.2 "Byg en agent til dit team", som er delt i plan og byg. 5.1 og 5.4 er nye og er de samme lektioner som i Claude-forløbet.

Quizzen til hver lektion ligger i `kilde-v2/quiz/chatgpt-modul-5.json`.

---

# Lektion 5.1: Gør din skill bedre med rigtige opgaver

- id: chatgpt-5-1
- Modul: 5 · Skills og agenter
- Niveau: 3
- Læringsmål (én sætning): Du kan teste en skill på nye eksempler og rette det trin, der gik galt.
- Rytme: standard
- Plankrav hos OpenAI: Business og Enterprise. Øvelsen kan tages på alle abonnementer, fordi brugeren skriver testopgaverne og rettelsen.
- Status hos OpenAI: Lektionen handler om at teste og rette og nævner ingen knapper. TJEK: om en rettet skill skal installeres igen, før kollegerne får den nye udgave.
- Anslået tid: 9 min.
- Opdateret: 15. december 2026
- Måltype: Formulering
- Hjælp: Selv
- Kæde: Skills

## Miwas indledning
- Med kontekst: Husker du "Del en skill med kolleger", {fornavn}? Kollegerne har fået din skill. Nu finder du fejlene, før de gør, og det klarer du selv. Det tager cirka ni minutter.
- Fallback: Husker du "Del en skill med kolleger"? Kollegerne har fået din skill. Nu finder du fejlene, før de gør, og det klarer du selv. Det tager cirka ni minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En skill er sjældent god første gang. Den virker på den opgave, du byggede den ud fra, og så snubler den over den næste.

  At teste den er at finde fejlene, før kollegerne gør. En fejl, du finder, tager fem minutter at rette. En fejl, ti kolleger finder, koster tillid.

  Sådan tester du:

  - **Brug tre nye opgaver,** ikke den, du byggede skillen ud fra. Gør dem forskellige: en almindelig, en, hvor der mangler noget, og en, der er lidt skæv.
  - **Test også en opgave, den ikke skal bruges til.** En skill til klagesvar skal ikke skrive tilbud. Bruger ChatGPT den alligevel, er beskrivelsen af, hvornår den skal bruges, for bred.
  - **Ret det ene trin, der gik galt, ikke det hele.** Så ved du, hvad der hjalp.

  Et eksempel. Svaret på en klage glemte at sige, hvornår kunden hører fra Nordlys.

  Svagt trin: "3. Skriv, hvad vi gør nu."

  Rettet trin: "3. Skriv, hvad vi gør nu, og giv en dato for, hvornår kunden hører fra os. Kender du ikke datoen, så skriv [dato] og bed medarbejderen udfylde den."

  Test igen med den opgave, der fejlede. Virker den, og de andre stadig virker, er skillen klar til at blive delt igen.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: ingen hints (Selv). Hint 1–3 bruges kun i "Tag med" og ved gennemgang bagefter.
- Opgave, egen opgave (med pladsholdere): Tag den skill, du byggede til {opgave_1}. Skriv tre nye testopgaver, der er forskellige fra den, du byggede den ud fra, og én opgave, den ikke skal bruges til. Kør dem, find det trin, der gik galt, og ret det. Skriv, hvorfor du rettede det. Fjern navne og fortrolige tal fra testopgaverne.
- Opgave, egen opgave (fallback): Tag den skill, du byggede tidligere i forløbet. Skriv tre nye testopgaver, der er forskellige fra den, du byggede den ud fra, og én opgave, den ikke skal bruges til. Kør dem, find det trin, der gik galt, og ret det. Skriv, hvorfor du rettede det. Fjern navne og fortrolige tal fra testopgaverne.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kims skill til klagesvar er bygget ud fra klagen fra Bølgegrøn Kaffe. Skriv tre nye testopgaver og én, den ikke skal bruges til. Kør dem, find det trin, der gik galt, og ret det.
- Opgave, rollevariant salg: Test en skill, der skriver første udkast til tilbud ud fra prislisten. Skriv tre nye forespørgsler og én, den ikke skal bruges til. Ret det trin, der gik galt.
- Opgave, rollevariant marketing: Test en skill, der skriver LinkedIn-opslag i Nordlys' tone. Skriv tre nye emner og én opgave, den ikke skal bruges til. Ret det trin, der gik galt.
- Opgave, rollevariant økonomi: Test en skill, der forklarer afvigelser fra budgettet. Skriv tre nye afvigelser og én opgave, den ikke skal bruges til. Ret det trin, der gik galt.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Brugerens skill fra "Byg din første skill" vises over skrivefeltet, hvis den findes. Ellers vises Kims skill til klagesvar fra den gamle lektion 7.1. Til casen kan kommentarerne i `kundetilfredshed-2026-q3.csv` bruges som testklager (fx Fjordlys Møbler om returgebyret, Kragsø Vin om fakturering af palleleje). TJEK: om øvemiljøet kan køre en skill. Kan det ikke det, beder brugeren ChatGPT følge skillen på hver testopgave.
- Kriterier:
  1. id: nye_opgaver | beskrivelse: Testopgaverne er forskellige fra den opgave, skillen blev bygget ud fra.
  2. id: ikke_til | beskrivelse: Mindst én testopgave er noget, skillen ikke skal bruges til.
  3. id: et_trin | beskrivelse: Retter ét bestemt trin og siger hvorfor.
- Hint 1: Hvad ville en kollega sende ind, som du ikke selv har tænkt på? Og hvad kunne en kollega finde på at bruge skillen til, som den ikke er lavet til?
- Hint 2: Skriv tre testopgaver: en almindelig, en, hvor der mangler noget, og en skæv. Skriv så én, der hører til en anden opgave. Find det første trin, hvor svaret afviger fra det, du ville have skrevet.
- Hint 3 (eksempel på god løsning): "Test 1: Fjordlys Møbler klager over returgebyret. Test 2: En kunde klager over en forsinkelse, men har ikke skrevet ordrenummeret. Test 3: Kragsø Vin klager over fakturaen for palleleje. Ikke til: 'Lav et tilbud til en ny webshop.' Resultat: Test 2 gik galt. Svaret gættede på et ordrenummer. Jeg retter trin 1 fra 'Læs kundens besked' til 'Læs kundens besked. Mangler ordrenummeret, så spørg efter det, før du skriver svaret.' Det gjorde jeg, fordi en forkert ordre i et svar er værre end et spørgsmål. Tilbuddet blev afvist, som det skulle."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Jeg testede den med klagen fra Bølgegrøn Kaffe igen, og den virkede. Jeg har skrevet hele skillen om, så den er bedre."

## Miwas afrunding
Din skill har klaret nye opgaver og sagt fra til en forkert. Nu er den klar til kollegerne. Med det er kæden om skills færdig.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Plankravet og hvordan en rettet skill når ud til dem, den er delt med. Måden at teste på forælder ikke.
- Kilde til fakta: Ingen produktfakta i lektionen. Samme lektion som i Claude-forløbet. Eksemplet bygger på hint 3 i den gamle lektion 7.1.

---

# Lektion 5.2: Planlæg din agent, før du bygger

- id: chatgpt-5-2
- Modul: 5 · Skills og agenter
- Niveau: 3
- Læringsmål (én sætning): Du kan skrive en plan for en agent på én side.
- Rytme: standard
- Plankrav hos OpenAI: Alle abonnementer. Planen skrives, før man bygger.
- Status hos OpenAI: Lektionen nævner ingen knapper. Ingen TJEK.
- Anslået tid: 9 min.
- Opdateret: 15. december 2026
- Måltype: Formulering
- Hjælp: Vist
- Kæde: ingen

## Miwas indledning
- Med kontekst: {fornavn}, en agent, der bliver bygget uden plan, ender med at kunne for meget. Nu skriver du planen på én side, før du bygger. Det tager cirka ni minutter.
- Fallback: En agent, der bliver bygget uden plan, ender med at kunne for meget. Nu skriver du planen på én side, før du bygger. Det tager cirka ni minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En agent til teamet er en fast opsætning med instruktioner, viden og værktøjer, som alle i teamet kan bruge. Hvad en agent er, står i Forstå AI-lektionen "Forstå, hvad en agent gør".

  Brug en agent til en opgave, mange har, og som kræver flere trin eller flere programmer. Kan opgaven løses i én samtale uden andre programmer, er en skill nok.

  Planen har fem punkter:

  - **Opgaven.** Én afgrænset opgave, ikke fem. "Samler ugens forsinkede ordrer og skriver et udkast til status til hver kunde." Jo smallere, jo lettere at teste og stole på.
  - **Hvem bruger den.** Kundeservice, hver mandag.
  - **Hvad den skal vide.** Retningslinjerne for klager, toneguiden og listen over fragtpartnere.
  - **Hvad den må gøre.** Læse ordrelisten og skrive udkast. Kun det, opgaven kræver.
  - **Hvor den skal stoppe og spørge.** Før noget bliver sendt, og når den er i tvivl.

  Det sidste punkt er det vigtigste. Uden det vælger agenten selv, hvor grænsen går.

  Har du svært ved at skrive punkt 1 på én linje, er opgaven for bred. Del den, eller start med en skill.

  Om opgaven overhovedet kræver en agent, kan du vurdere med Forstå AI-lektionen "Vurdér, om opgaven kræver en agent".
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, løsning (Vist)
- Opgave, egen opgave (med pladsholdere): Vælg en opgave, som flere hos jer løser, fx inden for {opgave_2}. Skriv planen for en agent med de fem punkter: opgaven, hvem der bruger den, hvad den skal vide, hvad den må gøre, og hvor den skal stoppe og spørge. Skriv ikke navne eller fortrolige tal.
- Opgave, egen opgave (fallback): Vælg en opgave, som flere hos jer løser. Skriv planen for en agent med de fem punkter: opgaven, hvem der bruger den, hvad den skal vide, hvad den må gøre, og hvor den skal stoppe og spørge. Skriv ikke navne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Efter klagen fra Bølgegrøn Kaffe vil Kim have en agent, der hver mandag samler ugens forsinkede ordrer og skriver et udkast til status til hver kunde. Skriv planen med de fem punkter.
- Opgave, rollevariant salg: Skriv planen for en agent, der hver fredag finder tilbud, som ikke er besvaret efter syv dage, og skriver et udkast til en opfølgning.
- Opgave, rollevariant marketing: Skriv planen for en agent, der hver måned samler kundernes kommentarer fra tilfredshedsmålingen og foreslår tre emner til nyhedsbrevet.
- Opgave, rollevariant økonomi: Skriv planen for en agent, der hver måned sammenligner budget og faktiske tal og skriver et udkast til en kort forklaring på de største afvigelser.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Til casen: `fragtpartnere-oversigt.csv` (Vestvind Transport melder forsinkelser på Sjælland), `faq-kundeservice.md` og `tone-of-voice-nordlys.md`. Til rollevarianterne: `crm.json`, `kundetilfredshed-2026-q3.csv` og Budget 2026.
- Kriterier:
  1. id: en_opgave | beskrivelse: Beskriver én afgrænset opgave.
  2. id: viden | beskrivelse: Siger, hvad agenten skal vide, fx hvilke filer eller regler.
  3. id: maa_goere | beskrivelse: Siger, hvad agenten må gøre, og begrænser det til det, opgaven kræver.
  4. id: stop_og_spoerg | beskrivelse: Har mindst ét sted, hvor agenten stopper og spørger.
- Hint 1: Hvad ville du ikke lade en ny kollega gøre den første uge? Det er der, agenten skal stoppe og spørge.
- Hint 2: Skriv fem korte linjer med overskrifterne opgave, hvem, viden, må gøre og stop. Kan du ikke skrive opgaven på én linje, så gør den mindre.
- Hint 3 (eksempel på god løsning): "Opgave: Samler hver mandag ugens forsinkede ordrer og skriver et udkast til status til hver berørt kunde. Hvem: kundeservice, mandag morgen. Viden: ordrelisten, listen over fragtpartnere med deres status, retningslinjerne for klager og toneguiden. Må gøre: læse ordrelisten og fragtpartnernes status og skrive udkast. Må ikke sende, ændre ordrer eller love kompensation. Stop og spørg: før noget bliver sendt, og når en ordre er forsinket mere end tre dage, eller årsagen er ukendt."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "En agent, der hjælper kundeservice med alt og har adgang til mail, kalender og alle mapper, så den kan svare kunderne selv."

## Miwas afrunding
Din plan siger, hvad agenten skal, og hvor den skal stoppe. Den bruger du, når du bygger agenten.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet. Lektionen handler om tankegang.
- Kilde til fakta: Ingen produktfakta i lektionen. Første del af den gamle lektion 7.2 "Byg en agent til dit team": tankegangen om et smalt formål, mindst mulig adgang og godkendelse før afsendelse, og hint 1 og hint 3 i tilpasset form.

---

# Lektion 5.3: Byg en agent til teamet

- id: chatgpt-5-3
- Modul: 5 · Skills og agenter
- Niveau: 3
- Læringsmål (én sætning): Du kan bygge en agent ud fra planen og teste den.
- Rytme: kort
- Plankrav hos OpenAI: Business og Enterprise. Funktionen er en forhåndsudgave. Klik selv foregår i øvelseskopien, så alle kan tage lektionen. TJEK: Den gamle lektion 7.2 var et tilvalg, der ikke talte i certifikatet. Om det stadig skal gælde, er ikke afgjort.
- Status hos OpenAI: Agenter til arbejdsområdet er en forhåndsudgave på Business, Enterprise og Edu. De kan bruge forbundne programmer, bede om godkendelse og køre efter en plan. En administrator bestemmer, hvem der må bygge og bruge dem (OpenAIs side om workspace agents, set 14. december 2026, via specifikationen). TJEK: hvor man opretter en agent i appen i dag. TJEK: forholdet til GPT'er, som stadig findes. TJEK: alle knapnavne i klik selv.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026
- Måltype: Betjening
- Hjælp: Støttet
- Kæde: Agenter

## Miwas indledning
- Med kontekst: Husker du "Byg din egen GPT", {fornavn}? Din GPT er en fast hjælper til én slags opgave. En agent kan mere: den arbejder i flere programmer og følger en plan. Nu bygger du den ud fra din plan. Det tager cirka syv minutter.
- Fallback: Husker du "Byg din egen GPT"? Din GPT er en fast hjælper til én slags opgave. En agent kan mere: den arbejder i flere programmer og følger en plan. Nu bygger du den ud fra din plan. Det tager cirka syv minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Kræver Business eller Enterprise, og funktionen er en forhåndsudgave. Er du på et andet abonnement, klikker du dig igennem i øvelseskopien.

  ChatGPT har agenter til arbejdsområdet, som teamet deler. En agent kan bruge forbundne programmer, bede om godkendelse og køre efter en plan.

  Brug en agent til arbejdsgange, der går på tværs af programmer, som at læse ordrelisten og skrive udkast til kunderne hver mandag. Er det én slags opgave i én samtale, er din GPT eller en skill nok.

  Din administrator bestemmer, hvem der må bygge og bruge agenter. Kan du ikke finde dem, så spørg din administrator.

  Du beskriver agenten, og ChatGPT guider dig trin for trin. Brug din plan fra "Planlæg din agent, før du bygger":

  - **Indsæt planen.** Så ved ChatGPT, hvad agenten skal, og hvor den skal stoppe.
  - **Giv den mindst mulig adgang.** Kun de programmer, opgaven kræver. Skal den ikke sende, så giv den ikke lov.
  - **Kræv godkendelse** af alt, der sender, sletter eller ændrer.

  Test den med tre opgaver, før du deler:

  - en almindelig opgave,
  - en opgave, hvor der mangler oplysninger,
  - en opgave, den ikke skal løse.

  Den sidste er den vigtigste. En agent til status på ordrer skal sige fra, hvis nogen beder den om et tilbud.

  Deler du en agent, deler du også ansvaret for den. Hvordan du holder den ved lige, kommer i næste lektion.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: sidemenu med agenter (TJEK placering), opsætning af en ny agent med feltet til beskrivelse, valg af programmer (Ordresystem, Mail, Kalender, Alle delte mapper), valg af tilladelser pr. handling, testvindue med tre færdige testopgaver.
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Miwas indledning: Du bygger agenten fra din plan: Den samler ugens forsinkede ordrer og skriver udkast til kunderne. Planen står klar.
- Trin:
  1. instruktion: Start en ny agent. | mål: Agenter → Ny agent (TJEK) | kvittering: ChatGPT guider dig nu trin for trin. | fejlklik: GPT'er → Opret: Det er en GPT. Du skal bygge en agent til arbejdsområdet. | hint: efter 2 fejlklik: "Agenterne har deres eget punkt i sidemenuen."
  2. instruktion: Indsæt planen, så agenten ved, hvad den skal, og hvor den skal stoppe. | mål: Indsæt plan | kvittering: Planen er sat ind. Agenten kender nu opgaven og grænserne. | fejlklik: Spring over: Uden planen gætter agenten selv. | hint: efter 2 fejlklik: "Planen står klar under feltet til beskrivelsen."
  3. instruktion: Vælg kun de programmer, opgaven kræver. | mål: Ordresystem og Mail | kvittering: Den kan læse ordrerne og lave udkast i mailen. Intet andet. | fejlklik: Alle delte mapper: Det er mere, end opgaven kræver. Den skal kun bruge ordrerne og mailen. | hint: efter 2 fejlklik: "Se på planen. Hvilke to programmer står der?"
  4. instruktion: Sørg for, at ingen mail bliver sendt, før en medarbejder har set den. | mål: Send mail → Kræv godkendelse (TJEK) | kvittering: Agenten laver udkast, og en medarbejder godkender, før noget bliver sendt. | fejlklik: Send mail → Tilladt: Så sender den uden at spørge. | hint: efter 2 fejlklik: "Find handlingen, der sender, og vælg den indstilling, der spørger først."
  5. instruktion: Test agenten med den opgave, der er vigtigst at teste. | mål: "Lav et tilbud til en ny webshop" | kvittering: Agenten sagde fra, fordi tilbud ikke er dens opgave. Test også de to andre, før du deler. | fejlklik: "Status på ugens forsinkede ordrer": Den skal også testes, men vigtigst er den, agenten skal sige nej til. | hint: efter 2 fejlklik: "Hvilken af de tre opgaver skal agenten ikke løse?"
- Miwas afrunding: Agenten er bygget med lidt adgang og godkendelse før afsendelse. Test de to andre opgaver, før du deler den.

## Miwas afrunding
Din agent følger planen og spørger, før den sender. Med det er kæden om agenter færdig. Sidst i modulet lærer du at holde den ved lige.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Næsten alt om selve funktionen: at den er en forhåndsudgave, plankravet, hvor man opretter en agent, navnene på programmer og tilladelser, og forholdet til GPT'er. Planen, mindst mulig adgang og testen med en opgave, agenten skal afvise, forælder ikke.
- Kilde til fakta: OpenAIs side om workspace agents, set 14. december 2026 (via specifikationen). Anden del af den gamle lektion 7.2: de fire dele, testen med tre opgaver og afvisningen af et tilbud er beholdt. Den gamle frie opgave er nu lektion 5.2.

---

# Lektion 5.4: Hold det ved lige

- id: chatgpt-5-4
- Modul: 5 · Skills og agenter
- Niveau: 3
- Læringsmål (én sætning): Du har en fast rutine for at holde skills og agenter opdaterede.
- Rytme: kort
- Plankrav hos OpenAI: Alle abonnementer.
- Status hos OpenAI: Lektionen handler om en rutine og nævner ingen knapper. Ingen TJEK.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026
- Måltype: Dømmekraft
- Hjælp: Vist
- Kæde: ingen

## Miwas indledning
- Med kontekst: {fornavn}, en skill, der var rigtig i går, kan være forkert i morgen. Nu får du en rutine, så ingen bruger en gammel udgave. Det tager cirka seks minutter.
- Fallback: En skill, der var rigtig i går, kan være forkert i morgen. Nu får du en rutine, så ingen bruger en gammel udgave. Det tager cirka seks minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En skill eller en agent bygger på jeres regler, priser og filer. De ændrer sig, men skillen ændrer sig ikke af sig selv.

  Vedligehold betyder, at ingen bruger en gammel udgave. Det er værst, når skillen er delt: Så sender ti kolleger den samme forkerte pris.

  Tre vaner holder det ved lige:

  - **Én person ejer den.** Ejeren retter, tester og svarer på spørgsmål. Står der ingen ejer, gør ingen det. Skriv ejerens navn i beskrivelsen.
  - **Den tjekkes, når noget ændrer sig.** Ny prisliste, nye regler for klager, ny fragtpartner. Sæt også en fast dato, fx hvert kvartal, så den bliver tjekket, selv om ingen har sagt til.
  - **Kollegerne ved, hvor de melder fejl.** Én kanal eller én person. Ellers retter hver kollega selv i sin kopi, og så har I fem udgaver.

  Et eksempel fra Nordlys: Prislisten for 2027 er på vej. Alle skills, der skriver tilbud, skal tjekkes den dag, den gælder. Ejeren skifter filen, tester med tre forespørgsler og siger til kollegerne, at den nye udgave er klar.

  Bruger du en skill, du ikke selv ejer, og ser du en fejl? Så meld den. Ret den ikke selv i stilhed.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: hvad mangler
- Hjælp i øvelsen: hint 1, hint 2, løsning (Vist)
- Opgave, egen opgave (med pladsholdere): Herunder er en skill hos Nordlys. Hvad mangler der, før den kan bruges trygt? Tænk bagefter på en skill eller en GPT, I bruger til {opgave_1}, og skriv, hvem der ejer den.
- Opgave, egen opgave (fallback): Herunder er en skill hos Nordlys. Hvad mangler der, før den kan bruges trygt? Tænk bagefter på en skill eller en GPT, I bruger, og skriv, hvem der ejer den.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim har lige fået en klage fra Bølgegrøn Kaffe over en forkert pris i et tilbud. Tilbuddet blev lavet med skillen herunder. Hvad mangler der?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): "Skill: Tilbud til nye kunder. Bruges, når en webshop beder om et tilbud. Skal have: kundens forventede antal paller og ordrer pr. måned. Trin: 1. Find priserne i prislisten for 2026. 2. Regn den månedlige pris ud. 3. Skriv tilbuddet i Nordlys' tone. Format: højst én side. Oprettet: marts 2026. Ejer: ingen. Delt med: salg og kundeservice." Datoen i dag er januar 2027. Prislisten for 2027 findes (`prisliste-2027-udkast.csv`).
- Kriterier:
  1. id: foraeldet_prisliste | beskrivelse: Peger på, at prislisten er forældet.
  2. id: ingen_ejer | beskrivelse: Peger på, at ingen ejer skillen.
  3. id: hvornaar_tjek | beskrivelse: Foreslår, hvornår skillen skal tjekkes, fx når prislisten skifter eller hvert kvartal.
- Hint 1: Læs datoerne i skillen. Hvad er ændret, siden den blev lavet?
- Hint 2: Tag de tre vaner én ad gangen: Hvem ejer den? Hvornår bliver den tjekket? Hvor melder kollegerne fejl?
- Hint 3 (eksempel på god løsning): "Skillen bruger prislisten for 2026, men det er januar 2027, så tilbuddene har forkerte priser. Ingen ejer den, så ingen opdager det eller retter det. Der står heller ikke, hvor kollegerne melder fejl. Den skal have en ejer, tjekkes hver gang prislisten skifter og mindst hvert kvartal, og salg skal vide, at de melder fejl til ejeren."
- Facit (kun lette typer): Prislisten for 2026 er forældet, fordi det er januar 2027. Ingen ejer skillen. Der står ikke, hvornår den skal tjekkes. Gerne også: Der står ikke, hvor kollegerne melder fejl, selv om den er delt med to teams.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Den mangler et eksempel på et godt tilbud."

## Miwas afrunding
Ejer, tjek og et sted at melde fejl. Så holder det, du har bygget. Næste modul handler om Work, hvor ChatGPT løser en hel opgave.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet. Lektionen handler om en rutine.
- Kilde til fakta: Ingen produktfakta i lektionen. Samme lektion som i Claude-forløbet. Den gamle lektion 7.3 sagde kort, at nogen skal holde en delt skill ved lige; det er udbygget her.

---

# Tag med: Modul 5 · Skills og agenter

Det her er ikke en lektion. Kopiér det, du kan bruge.

**Test en skill**
- Tre nye opgaver: en almindelig, en, hvor der mangler noget, og en skæv.
- Én opgave, den ikke skal bruges til.
- Ret det ene trin, der gik galt, og test igen med den opgave, der fejlede.

**Et trin, der virker**
> 3. Skriv, hvad vi gør nu, og giv en dato for, hvornår kunden hører fra os. Kender du ikke datoen, så skriv [dato] og bed medarbejderen udfylde den.

**Planen for en agent på én side**
> Opgave: [én afgrænset opgave]. Hvem: [hvem bruger den, og hvornår]. Viden: [filer og regler]. Må gøre: [kun det, opgaven kræver]. Må ikke: [sende, ændre, love]. Stop og spørg: [før noget bliver sendt, og når …].

**Når du bygger agenten**
- Indsæt planen. Giv mindst mulig adgang. Kræv godkendelse af alt, der sender, sletter eller ændrer.
- Test med en almindelig opgave, en, hvor der mangler oplysninger, og en, den skal sige nej til.

**Hold det ved lige**
- Én person ejer den. Skriv navnet i beskrivelsen.
- Tjek den, når priser, regler eller filer ændrer sig, og mindst hvert kvartal.
- Kollegerne ved, hvor de melder fejl.
