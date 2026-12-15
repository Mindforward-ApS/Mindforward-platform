# Forstå AI · Modul 3: Faktatjek

*Find fejlene, før andre gør.*

Ny udgave 15. december 2026 efter `lektionsskabelon.md`, formatreglerne og pensumkortet. Bygger på de korrekturlæste lektioner i `kilde/forstaa-ai/`. Niveau 1.

Modulet er én kæde, "Faktatjek": Brugeren finder fejlene i et svar i 3.1 og tjekker et færdigt udkast, før det sendes, i 3.2.

| Lektion | Måltype | Hjælp | Format | Rytme | Tid |
| --- | --- | --- | --- | --- | --- |
| 3.1 Find fejlene i et AI-svar | Formulering | Vist | Video → Tekstfelt → Quiz | standard | 10 min. |
| 3.2 Tjek arbejdet, før du sender | Dømmekraft | Støttet | Tekst → Let øvelse → Quiz | kort | 7 min. |

---

# Lektion 3.1: Find fejlene i et AI-svar

- id: forstaa-ai-3-1
- Modul: 3 · Faktatjek
- Niveau: 1
- Måltype: Formulering
- Hjælp: Vist
- Kæde: Faktatjek
- Læringsmål (én sætning): Du kan bede om et svar med kilder, udregning og markeret usikkerhed og tjekke mindst én oplysning selv.
- Rytme: standard
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-fact-01`, som er godkendt i den gamle form. TJEK: tallene i øvelsen (zone 4 til 89 kr., kontraktens § 7.6 og § 8, Kragsø Vin) mod `content/sandbox-world/`, før lektionen udgives.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: AI finder på, {fornavn}, og den gør det med stor selvtillid. Som {rolle} er det dig, der står med fejlen bagefter. Her får du tre vaner, der fanger de fleste.
- Fallback: AI finder på, og den gør det med stor selvtillid. Det er dig, der står med fejlen bagefter. Her får du tre vaner, der fanger de fleste.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Et faktatjek er, at du selv kontrollerer de tal, kilder og løfter, AI har skrevet. AI's fejl står midt i en tekst, der ellers er rigtig, og de er skrevet lige så sikkert som resten.

  Faktatjekket er til alt, der skal videre til andre. Når en sprogmodel mangler viden, fylder den hullet med noget, der lyder rigtigt. Det kaldes en hallucination.

  Det sker især tre steder:

  - **Tal.** Summer, procenter og priser. "14 kolli à 89 kr. er 1.146 kr." Det er 1.246 kr.
  - **Kilder.** Paragraffer, love og rapporter, der ikke findes. "Ifølge transportlovens § 14 ..."
  - **Løfter.** Rabatter, frister og aftaler, ingen har givet. "Vi giver 10 % rabat som kompensation."

  Tjek tre ting, hver gang et svar skal videre:

  - **Hvor står det?** Find kilden til fakta, priser og paragraffer. Kan du ikke finde den, så brug det ikke.
  - **Passer tallet?** Regn efter, eller bed AI vise udregningen trin for trin.
  - **Hvad ved den ikke?** Bed AI skrive, hvad den er usikker på, og hvad den mangler for at svare.

  Du kan bygge vanerne ind i prompten: "Brug kun den vedhæftede prisliste. Skriv, hvor hvert tal står. Vis udregningen. Markér det, du er usikker på, og skriv 'mangler', hvis oplysningen ikke findes."

  Så gætter AI sjældnere, og du kan se, hvor du skal kigge.
- Video, titel: Tre steder, AI finder på
- Video, længde: 1:45
- Video, manuskript:
  1. Animation: Et AI-svar om en fragtpris står på skærmen. Det ser pænt og færdigt ud.
     Speak: "Her er et svar fra AI. Det ser rigtigt ud. Næsten alt i det er også rigtigt. Men tre steder kan der gemme sig en fejl."
  2. Animation: En gul overstregningspen markerer "14 kolli à 89 kr. er 1.146 kr." En lommeregner dukker op og viser 1.246.
     Speak: "Det første sted er tal. AI regner, som den skriver. Her er 14 gange 89 blevet til 1.146. Det rigtige er 1.246."
  3. Animation: Pennen markerer "Ifølge transportlovens § 14". En lovbog åbnes, og siden er tom.
     Speak: "Det andet sted er kilder. AI kan henvise til en paragraf eller en rapport, der ikke findes."
  4. Animation: Pennen markerer "Vi giver 10 % rabat som kompensation." En leder med et spørgsmålstegn dukker op.
     Speak: "Det tredje sted er løfter. En rabat eller en frist, som ingen har besluttet."
  5. Animation: Tre skilte stiller sig op: "Hvor står det?", "Passer tallet?", "Hvad ved den ikke?"
     Speak: "Derfor tjekker du tre ting. Hvor står det? Passer tallet? Og hvad ved den ikke?"
  6. Animation: Skiltene bliver til linjer i en prompt. Et nyt svar ruller frem med kildehenvisninger, en udregning og ordet "mangler" ét sted.
     Speak: "Du kan bygge vanerne ind i prompten. Bed om kilden, udregningen og et 'mangler', hvor den ikke ved det. Så gætter den sjældnere, og du kan se, hvor du skal kigge."
  7. Animation: En markør peger på ét tal i svaret.
     Speak: "Nu er det din tur. Bed om et svar med kilder, og tjek én oplysning selv."
  8. Teaser (8 sek.). Animation: En færdig mail ligger klar med markøren over send. Markøren stopper.
     Speak: "Næste gang starter du lige her: før du trykker send."

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Stil et spørgsmål fra dit arbejde som {rolle}, hvor svaret indeholder tal eller fakta. Bed om kilder, udregning og markeret usikkerhed. Tjek én oplysning selv, og skriv til mig, om den holdt. Skriv ikke navne eller fortrolige tal.
- Opgave, egen opgave (fallback): Stil et spørgsmål fra dit arbejde, hvor svaret indeholder tal eller fakta. Bed om kilder, udregning og markeret usikkerhed. Tjek én oplysning selv, og skriv til mig, om den holdt. Skriv ikke navne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Bølgegrøn Kaffe skal have 14 kolli til Sjælland. I Nordlys' prisliste for 2026 står der: "Fragt zone 4 (Sjælland og øer): 89,00 kr. pr. kolli, højst 20 kg pr. kolli." Sæt linjen ind i prompten, og bed AI regne fragtprisen ud efter den, med kilde, udregning og markeret usikkerhed. Regn selv summen efter, og skriv, om den holdt.
- Opgave, rollevariant salg: Før mødet med Fjordlys Møbler skal du kende Nordlys' regler. I standardkontrakten står der: "§ 7, stk. 2: Returgebyret er 18,00 kr. pr. retur. § 7, stk. 3: Retur, der skyldes fejl hos Nordlys, er gratis for kunden. § 7, stk. 6: Indsigelser mod et returgebyr skal ske skriftligt senest 30 dage efter fakturadato. § 8: Nordlys' ansvar for bortkomne eller beskadigede varer er højst 50.000 kr. pr. skadesbegivenhed." Sæt teksten ind i prompten, og bed AI opsummere reglerne med paragrafnummer for hver regel. Tjek én regel mod teksten, og skriv, om den holdt.
- Opgave, rollevariant marketing: Du skal skrive et opslag om, hvor tilfredse Nordlys' kunder er. Fra tilfredshedsmålingen for 3. kvartal har du: "Egebark Hundefoder: NPS 50, 13 svar. Nordkap Outdoor: NPS 45, 14 svar. Vindrose Elektronik: NPS 30, 18 svar. Bølgegrøn Kaffe: NPS -20, 12 svar." Sæt tallene ind i prompten, og bed AI finde tre tal til opslaget og skrive, hvor hvert tal kommer fra. Tjek ét tal, og skriv, om det holdt.
- Opgave, rollevariant økonomi: Kragsø Vin mener, at september-fakturaen er for høj: Der er faktureret 14 paller i 4 uger, men de sidste to uger stod der kun 10. I prislisten står der: "Lagerplads: 32,00 kr. pr. palle pr. uge." Bed AI regne forskellen ud efter den, vise udregningen og markere, hvad der ikke er bekræftet. Regn selv efter.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen filer. De tal, casen og rollevarianterne skal bruge, står i opgaveteksten (fra Nordlys' prisliste 2026, standardkontrakten og tilfredshedsmålingen for 3. kvartal). Egen opgave: Det er en fordel, men ikke et krav, at brugeren vedhæfter sin egen fil.
- Kriterier:
  1. id: kilde | beskrivelse: Beder om, at svaret viser, hvor oplysningerne kommer fra.
  2. id: usikkerhed | beskrivelse: Beder AI markere, hvad den er usikker på eller mangler.
  3. id: eget_tjek | beskrivelse: Tjekker mindst én oplysning selv og skriver resultatet.
- Hint 1: Hvad i svaret ville være dyrest, hvis det var forkert? Det er den oplysning, du tjekker.
- Hint 2: Skriv de tre vaner ind i prompten: hvor står det, vis udregningen, markér det usikre.
- Hint 3 (eksempel på god løsning): "Regn fragtprisen ud for 14 kolli til Sjælland. Brug kun denne linje fra prislisten: Fragt zone 4 (Sjælland og øer): 89,00 kr. pr. kolli, højst 20 kg pr. kolli. Skriv, hvilken zone og pris du bruger, og hvor det står. Vis udregningen. Markér det, du er usikker på, og skriv 'mangler', hvis noget ikke står i listen." Derefter: "Jeg har regnet efter: 14 × 89 kr. = 1.246 kr. Det passer. Zonen står i prislisten som zone 4."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Hvad koster fragten for 14 kolli?" efterfulgt af "Tak."

## Miwas afrunding
Du bad om kilden og regnede selv efter, og det er hele forskellen. Næste gang står du med et færdigt udkast, der skal ud af huset, og så tjekker du det, før du sender.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet om knapper. Modellerne finder mindre på end før, men vanerne gælder stadig.
- Kilde til fakta: `core-fact-01` i repoet. Zone 4 koster 89 kr. pr. kolli; standardkontraktens § 7.6 (30 dage) og § 8 (50.000 kr.); Kragsø Vin-sagen. Tallene skal tjekkes mod `content/sandbox-world/`, før lektionen udgives: TJEK.

---

# Lektion 3.2: Tjek arbejdet, før du sender

- id: forstaa-ai-3-2
- Modul: 3 · Faktatjek
- Niveau: 1
- Måltype: Dømmekraft
- Hjælp: Støttet
- Kæde: Faktatjek
- Læringsmål (én sætning): Du kan gennemgå et AI-udkast efter en fast tjekliste og få AI til at gennemgå sit eget udkast mod bestemte krav.
- Rytme: kort
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-quality-01`, som er planlagt i repoet, men ikke skrevet. TJEK hos jurist: afsnittet om, hvornår du skal sige, at AI har været med.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Husker du de tre vaner fra Find fejlene i et AI-svar, {fornavn}? Hvor står det, passer tallet, og hvad ved den ikke. I dag bruger du dem på et færdigt udkast. Det, du sender til {modtagere}, har dit navn på, også når AI har skrevet det.
- Fallback: Husker du de tre vaner fra Find fejlene i et AI-svar? Hvor står det, passer tallet, og hvad ved den ikke. I dag bruger du dem på et færdigt udkast. Det, du sender, har dit navn på, også når AI har skrevet det.
- Stillbillede: De tre skilte "Hvor står det?", "Passer tallet?" og "Hvad ved den ikke?" fra trin 5 i videoen i 3.1.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En tjekliste er de samme fire ting, du ser efter, hver gang noget skal ud af huset. Den tager et minut.

  Den er til det sidste tjek før send, for du har ansvaret for det, du sender, også når AI har skrevet det.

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
- Hints vises: Støttet. Hint 1 først efter 2 forsøg, derefter hint 2 og løsningen.
- Opgave, egen opgave (med pladsholdere): Se på prompten nedenfor. Skriv, hvad der mangler, for at gennemgangen bliver brugbar. Skriv så de krav, du selv ville tjekke en tekst til {modtagere} imod, fx svaret, du tjekkede sidst.
- Opgave, egen opgave (fallback): Se på prompten nedenfor. Skriv, hvad der mangler, for at gennemgangen bliver brugbar. Skriv så de krav, du selv ville tjekke en af dine egne tekster imod, fx svaret, du tjekkede sidst.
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
- Kilde til fakta: Beskrivelsen af `core-quality-01` i `content/curriculum.md` og punkt 3 i Nordlys' AI-politik (læs altid AI's svar igennem). Afsnittet om at sige, at AI har været med, er ikke juridisk tjekket: TJEK.
