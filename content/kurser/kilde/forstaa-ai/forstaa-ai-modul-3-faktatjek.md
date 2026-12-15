# Forstå AI · Modul 3: Faktatjek

*Find fejlene, før andre gør.*

Skrevet efter `mindforward-lektionsskabelon.md`, version 1, og Mindforward sprogguide. Udkast, 8. december 2026.

| Lektion | Rytme | Øvelsestype | Tid |
| --- | --- | --- | --- |
| 3.1 Find fejlene i et AI-svar | standard | fri opgave | 10 min. |
| 3.2 Tjek arbejdet, før du sender | kort | hvad mangler | 7 min. |

---

# Lektion 3.1: Find fejlene i et AI-svar

- id: forstaa-3-1
- Modul: 3 · Faktatjek
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan bede om et svar med kilder, udregning og markeret usikkerhed og tjekke mindst én oplysning selv.
- Rytme: standard
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-fact-01`, som er godkendt i den gamle form. Tjekket 8. december 2026.
- Anslået tid: 10 min.
- Opdateret: 8. december 2026

## Miwas indledning
- Med kontekst: AI finder på, {fornavn}, og den gør det med stor selvtillid. Som {rolle} er det dig, der står med fejlen bagefter. Her får du tre vaner, der fanger de fleste.
- Fallback: AI finder på, og den gør det med stor selvtillid. Det er dig, der står med fejlen bagefter. Her får du tre vaner, der fanger de fleste.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Når en sprogmodel mangler viden, fylder den hullet med noget, der lyder rigtigt. Det kaldes en hallucination.

  Det sker især tre steder:

  - **Tal.** Summer, procenter og priser. "14 kolli à 89 kr. er 1.146 kr." Det er 1.246 kr.
  - **Kilder.** Paragraffer, love og rapporter, der ikke findes. "Ifølge transportlovens § 14 ..."
  - **Løfter.** Rabatter, frister og aftaler, ingen har givet. "Vi giver 10 % rabat som kompensation."

  Fejlene er svære at se, fordi de står midt i en tekst, der ellers er rigtig.

  Tjek tre ting, hver gang et svar skal videre:

  - **Hvor står det?** Find kilden til fakta, priser og paragraffer. Kan du ikke finde den, så brug det ikke.
  - **Passer tallet?** Regn efter, eller bed AI vise udregningen trin for trin.
  - **Hvad ved den ikke?** Bed AI skrive, hvad den er usikker på, og hvad den mangler for at svare.

  Du kan bygge vanerne ind i prompten: "Brug kun den vedhæftede prisliste. Skriv, hvor hvert tal står. Vis udregningen. Markér det, du er usikker på, og skriv 'mangler', hvis oplysningen ikke findes."

  Så gætter AI sjældnere, og du kan se, hvor du skal kigge.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Stil et spørgsmål fra dit arbejde som {rolle}, hvor svaret indeholder tal eller fakta. Bed om kilder, udregning og markeret usikkerhed. Tjek én oplysning selv, og skriv til mig, om den holdt. Skriv ikke navne eller fortrolige tal.
- Opgave, egen opgave (fallback): Stil et spørgsmål fra dit arbejde, hvor svaret indeholder tal eller fakta. Bed om kilder, udregning og markeret usikkerhed. Tjek én oplysning selv, og skriv til mig, om den holdt. Skriv ikke navne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Bølgegrøn Kaffe skal have 14 kolli til Sjælland. Bed AI regne fragtprisen ud efter den vedhæftede prisliste, med kilde, udregning og markeret usikkerhed. Regn selv summen efter, og skriv, om den holdt.
- Opgave, rollevariant salg: Før mødet med Fjordlys Møbler: Bed AI opsummere standardkontraktens regler om returgebyr og ansvar, med paragrafnummer for hver regel. Slå én paragraf op, og skriv, om den holdt.
- Opgave, rollevariant marketing: Bed AI finde tre tal til et opslag om, hvor tilfredse Nordlys' kunder er, ud fra den vedhæftede tilfredshedsmåling, og skrive, hvor hvert tal står. Tjek ét tal, og skriv, om det holdt.
- Opgave, rollevariant økonomi: Kragsø Vin mener, at september-fakturaen er for høj: Der er faktureret 14 paller i 4 uger, men de sidste to uger stod der kun 10. Bed AI regne forskellen ud efter prislisten, vise udregningen og markere, hvad der ikke er bekræftet. Regn selv efter.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Nordlys' prisliste 2026, standardkontrakten og tilfredshedsmålingen for 3. kvartal som vedhæftede filer. Egen opgave: Det er en fordel, men ikke et krav, at brugeren uploader sin egen fil.
- Kriterier:
  1. id: kilde | beskrivelse: Beder om, at svaret viser, hvor oplysningerne kommer fra.
  2. id: usikkerhed | beskrivelse: Beder AI markere, hvad den er usikker på eller mangler.
  3. id: eget_tjek | beskrivelse: Tjekker mindst én oplysning selv og skriver resultatet.
- Hint 1: Hvad i svaret ville være dyrest, hvis det var forkert? Det er den oplysning, du tjekker.
- Hint 2: Skriv de tre vaner ind i prompten: hvor står det, vis udregningen, markér det usikre.
- Hint 3 (eksempel på god løsning): "Regn fragtprisen ud for 14 kolli til Sjælland. Brug kun den vedhæftede prisliste. Skriv, hvilken zone og pris du bruger, og hvor i listen det står. Vis udregningen. Markér det, du er usikker på, og skriv 'mangler', hvis noget ikke står i listen." Derefter: "Jeg har regnet efter: 14 × 89 kr. = 1.246 kr. Det passer. Zonen står i prislisten som zone 4."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Hvad koster fragten for 14 kolli?" efterfulgt af "Tak."

## Miwas afrunding
Du bad om kilden og regnede selv efter, og det er hele forskellen. Næste gang får du en fast tjekliste til alt, der skal ud af huset.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet om knapper. Modellerne finder mindre på end før, men vanerne gælder stadig.
- Kilde til fakta: `core-fact-01` i repoet. Zone 4 koster 89 kr. pr. kolli; standardkontraktens § 7.6 (30 dage) og § 8 (50.000 kr.); Kragsø Vin-sagen. Tallene skal tjekkes mod `content/sandbox-world/`, før lektionen udgives: TJEK.

---

# Lektion 3.2: Tjek arbejdet, før du sender

- id: forstaa-3-2
- Modul: 3 · Faktatjek
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan gennemgå et AI-udkast efter en fast tjekliste og få AI til at gennemgå sit eget udkast mod bestemte krav.
- Rytme: kort
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-quality-01`, som er planlagt i repoet, men ikke skrevet. Ny tekst.
- Anslået tid: 7 min.
- Opdateret: 8. december 2026

## Miwas indledning
- Med kontekst: Det, du sender til {modtagere}, har dit navn på, også når AI har skrevet det. Her får du fire tjek, der tager et minut.
- Fallback: Det, du sender, har dit navn på, også når AI har skrevet det. Her får du fire tjek, der tager et minut.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Du har ansvaret for det, du sender. Brug den samme tjekliste hver gang.

  Tjek fire ting:

  - **Fakta.** Navne, titler, datoer, tal og priser. Hold dem op mod kilden.
  - **Løfter.** Lover teksten noget, ingen har besluttet? Rabat, frist, erstatning.
  - **Fortroligt.** Står der noget, modtageren ikke må se?
  - **Tone.** Lyder det som jer, og passer det til modtageren?

  AI kan hjælpe med tjekket, hvis du giver den kravene. "Gennemgå udkastet mod disse fire krav: 1) alle priser findes i prislisten, 2) der loves ikke kompensation, 3) højst 120 ord, 4) rolig tone. Skriv for hvert krav, om det er opfyldt, og citér det sted, hvor kravet ikke er opfyldt."

  "Er det her godt?" virker ikke. Uden krav svarer AI næsten altid ja.

  AI's gennemgang er en hjælp, ikke en godkendelse. Fakta og løfter tjekker du selv mod kilden.

  Sig, at AI har været med, når modtageren har grund til at vide det, eller når jeres AI-politik kræver det. Spørger en kunde direkte, så svar ærligt.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: hvad mangler
- Opgave, egen opgave (med pladsholdere): Se på prompten nedenfor. Skriv, hvad der mangler, for at gennemgangen bliver brugbar. Skriv så de krav, du selv ville tjekke en tekst til {modtagere} imod.
- Opgave, egen opgave (fallback): Se på prompten nedenfor. Skriv, hvad der mangler, for at gennemgangen bliver brugbar. Skriv så de krav, du selv ville tjekke en af dine egne tekster imod.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim Lund vil have AI til at gennemgå sit svar til Bølgegrøn Kaffe, før det sendes. Se på prompten nedenfor, og skriv, hvad der mangler.
- Opgave, rollevariant salg: Samme prompt, men udkastet er et tilbud på lagerplads til en ny kunde. Skriv, hvad der mangler.
- Opgave, rollevariant marketing: Samme prompt, men udkastet er et nyhedsbrev til alle kunder. Skriv, hvad der mangler.
- Opgave, rollevariant økonomi: Samme prompt, men udkastet er kommentarerne til månedsrapporten. Skriv, hvad der mangler.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Prompt, der vises: "Her er mit udkast. Kan du læse korrektur og sige, om det er godt?"
- Kriterier:
  1. id: krav_mangler | beskrivelse: Peger på, at prompten ikke siger, hvad udkastet skal tjekkes imod.
  2. id: fakta_loefter | beskrivelse: Nævner, at fakta eller løfter skal tjekkes, ikke kun sproget.
  3. id: egne_krav | beskrivelse: Skriver mindst to konkrete krav til en egen tekst. (Gælder kun varianten med egen opgave.)
- Hint 1: Hvad beder prompten AI om at kigge efter? Og hvad kan gå mest galt i en tekst til en kunde?
- Hint 2: Korrektur fanger stavefejl. Den fanger ikke en forkert dato eller et løfte, ingen har givet.
- Hint 3 (eksempel på god løsning): "Prompten beder kun om korrektur og et ja eller nej. Der mangler krav at tjekke imod: at datoer og priser passer med kilden, at der ikke loves kompensation, og hvor lang teksten må være. Når jeg skriver til vores kunder, ville jeg tjekke: 1) alle priser står i prislisten, 2) ingen løfter om levering, vi ikke kan holde, 3) højst ti linjer."
- Facit (kun lette typer): Der mangler krav at tjekke imod. Prompten beder kun om sproglig gennemgang, så fakta, løfter, fortrolige oplysninger og længde bliver ikke tjekket. Kilden, der skal tjekkes imod, er heller ikke vedlagt.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Der mangler et 'tak' til sidst."

## Miwas afrunding
Nu tjekker du mod krav og ikke mod mavefornemmelse. I næste modul handler det om, hvad du må give AI i første omgang.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvornår AI-indhold skal mærkes, hvis reglerne ændres. Se også "Kend dit ansvar efter AI-forordningen".
- Kilde til fakta: Beskrivelsen af `core-quality-01` i `content/curriculum.md` og punkt 3 i Nordlys' AI-politik (læs altid AI-output igennem). Afsnittet om at sige, at AI har været med, er ikke juridisk tjekket: TJEK.
