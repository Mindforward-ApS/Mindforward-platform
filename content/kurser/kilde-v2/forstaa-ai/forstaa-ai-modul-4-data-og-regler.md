# Forstå AI · Modul 4: Data og regler

*Vid, hvad du må, og hvem der har ansvaret.*

Ny udgave 15. december 2026 efter `lektionsskabelon.md`, formatreglerne og pensumkortet. Bygger på de korrekturlæste lektioner i `kilde/forstaa-ai/`. Niveau 1. Sprog, historie og øvelser er flettet ind fra den redigerede udgave af 21. december 2026; struktur, id'er, knapnavne, klik selv-trin og videomanuskripter er uændrede.

4.1 og 4.2 er kæden "Data": Brugeren sorterer oplysninger i 4.1 og slår op i AI-politikken, når farverne ikke svarer, i 4.2. 4.3 og 4.4 står alene.

| Lektion | Måltype | Hjælp | Format | Rytme | Tid |
| --- | --- | --- | --- | --- | --- |
| 4.1 Vurdér, hvad du må indsætte | Dømmekraft | Vist | Video → Let øvelse → Quiz | kort | 9 min. |
| 4.2 Find svaret i jeres AI-politik | Formulering | Støttet | Tekst → Tekstfelt → Quiz | standard | 9 min. |
| 4.3 Kend dit ansvar efter AI-forordningen | Dømmekraft | Vist | Video → Let øvelse → Quiz | kort | 7 min. |
| 4.4 Brug AI-billeder uden at bryde ophavsretten | Dømmekraft | Vist | Video → Let øvelse → Quiz | kort | 7 min. |

Bemærk: I repoet kan man ikke bestå `core-data-01` uden at svare rigtigt på spørgsmålene om CPR-numre og kundelister. I 4.1 er det løst med kriteriet `intet_personligt`, som er markeret `skal: ja` (se "Sådan bedømmer Miwa" i skabelonen). Det skal Marco og Nicholas tage stilling til. Lektion 4.3 og 4.4, også videomanuskripterne, skal til jurist, før de udgives.

## Afvigelser og spørgsmål

1. **Fletning med den redigerede udgave (21. december 2026).** Miwas indledninger og afrundinger, sproget i øvelserne (opgavetekster og hints) og historien er flettet ind fra den redigerede udgave. Alle juridiske udsagn står ordret som før: SE-teksterne i 4.1, 4.3 og 4.4 følger videoerne og er uændrede bortset fra én historiesætning i 4.1 og én i 4.4, og SE-teksten i 4.2 har kun fået to sætninger. Ikke taget med: den redigerede udgaves SE-tekster i 4.1, 4.3 og 4.4, fordi de siger noget andet om reglerne end video og quiz (bl.a. "AI-færdigheder" i stedet for "AI-kompetencer", henvisning til artikel 50 og til forordning (EU) 2026/1744, blødere formulering af de tre ting, et billede ikke må indeholde); dens opgavetekster i 4.2, fordi de bygger på AI-politikken som vedhæftet fil, og brugeren her selv sætter de seks punkter ind; dens formulering af kriteriet `intet_personligt` (her står `skal: ja` som før). Forskellene skal til jurist sammen med resten af modulet.

---

# Lektion 4.1: Vurdér, hvad du må indsætte

- id: forstaa-ai-4-1
- Modul: 4 · Data og regler
- Niveau: 1
- Måltype: Dømmekraft
- Hjælp: Vist
- Kæde: Data
- Læringsmål (én sætning): Du kan sortere oplysninger i grøn, gul og rød og fjerne personoplysninger fra en tekst, før den bruges i en prompt.
- Rytme: kort
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-data-01`, som er juridisk gennemgået i den gamle form. TJEK hos jurist: den nye tekst og videomanuskriptet.
- Anslået tid: 9 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Du markerer hele mailen for at kopiere den, {fornavn}. Nederst står kundens mobilnummer. Skal det nummer med, hvis du kun skal have hjælp til at formulere et svar? Det er den vigtigste lektion i forløbet. Som {rolle} sidder du med oplysninger om andre mennesker hver dag. Her lærer du, hvad der må med ind i en prompt.
- Fallback: Du markerer hele mailen for at kopiere den. Nederst står kundens mobilnummer. Skal det nummer med, hvis du kun skal have hjælp til at formulere et svar? Det er den vigtigste lektion i forløbet. Du sidder med oplysninger om andre mennesker hver dag. Her lærer du, hvad der må med ind i en prompt.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Grøn, gul og rød er en enkel måde at sortere det, du vil skrive i et AI-værktøj. Det, du skriver, forlader din skærm, så du sorterer, før du indsætter noget.

  Sorteringen er til at beskytte kunder, kolleger og virksomheden, uden at du holder op med at bruge AI.

  - **Grøn: offentligt.** Det, der står på hjemmesiden eller i nyhedsbrevet. Må bruges frit.
  - **Gul: internt.** Interne tal, planer og procedurer. Kun i det AI-værktøj, virksomheden har godkendt.
  - **Rød: persondata og fortroligt.** Navne, adresser, mails, telefonnumre, CPR-numre, helbredsoplysninger, løn, prisudkast og kontrakter under forhandling. CPR-numre og helbredsoplysninger hører aldrig hjemme i en prompt. Resten kun i det godkendte værktøj, og kun det, opgaven kræver.

  Kunden har skrevet fem linjer om en forsinkelse, og nedenunder følger en lang mailtråd med navne og ordrenumre. Vil du bruge en rigtig mail som udgangspunkt, så fjern det, AI ikke har brug for:

  - **Skift navne ud med roller.** "Hanne" bliver til "indkøbschefen" eller [kunde].
  - **Slet kontaktoplysninger.** Mailadresser, telefonnumre og adresser.
  - **Slet numre, der peger på en person eller kunde.** Ordrenumre, kundenumre og firmanavne, hvis opgaven kan løses uden dem.
  - **Behold det, opgaven kræver.** Hvad der er sket, hvornår, og hvad der skal ske nu.

  Læs prompten igennem som en fremmed. Kan du se, hvem det handler om, er du ikke færdig.

  Og brug det godkendte værktøj. Det hjælper ikke at bruge en privat app og slette samtalen bagefter.
- Video, titel: Grøn, gul og rød
- Video, længde: 1:50
- Video, manuskript:
  1. Animation: En kundemail glider ud af en indbakke og hen mod et skrivefelt. Den stopper midt på vejen.
     Speak: "Det, du skriver i et AI-værktøj, forlader din skærm. Derfor stopper du op, før du indsætter noget."
  2. Animation: Tre kasser med farverne grøn, gul og rød. Kort med "Hjemmesidetekst", "Nyhedsbrev" og "Åbningstider" falder i den grønne.
     Speak: "Grøn er det offentlige. Det, der står på jeres hjemmeside eller i nyhedsbrevet. Det må du bruge frit."
  3. Animation: Kort med "Interne tal", "Planer" og "Procedurer" falder i den gule. En lås med teksten "Godkendt værktøj" lukker sig om kassen.
     Speak: "Gul er det interne. Tal, planer og procedurer. Det må kun ind i det værktøj, virksomheden har godkendt."
  4. Animation: Kort med "Navn", "Mail", "Telefon", "Løn" og "Kontrakt" falder i den røde. To kort, "CPR-nummer" og "Helbred", prøver at falde i og bliver stoppet af et kryds.
     Speak: "Rød er persondata og det fortrolige. Navne, mails, telefonnumre, løn og kontrakter. CPR-numre og helbredsoplysninger kommer aldrig med i en prompt. Resten kun i det godkendte værktøj, og kun det, opgaven kræver."
  5. Animation: Kundemailen fra trin 1 kommer tilbage. Navnet "Hanne" bliver til "[kunde]", mailadressen viskes ud, og ordrenumrene forsvinder. Tilbage står forsinkelsen og den nye levering.
     Speak: "Vil du bruge en rigtig mail, så rens den først. Skift navne ud med roller. Slet kontaktoplysninger og numre, der peger på en person. Behold det, opgaven kræver."
  6. Animation: En figur med et forstørrelsesglas læser den rensede prompt og trækker på skuldrene.
     Speak: "Læs prompten som en fremmed. Kan du se, hvem det handler om, er du ikke færdig. Og at slette samtalen bagefter i en privat app gør det ikke i orden."
  7. Animation: En prompt med navne og numre i dukker op.
     Speak: "Nu skal du rense en prompt selv."
  8. Teaser (8 sek.). Animation: Et spørgsmål dukker op mellem de tre kasser og passer ikke i nogen af dem: "Må jeg det her?" Et dokument med titlen "AI-politik" toner frem bagved.
     Speak: "Næste gang starter du her: med et spørgsmål, farverne ikke kan svare på."

## PRØV
- Type: ret prompten
- Opgave, egen opgave (med pladsholdere): Tænk på en mail eller en sag, du har haft med {modtagere}. Skriv en prompt, som kan hjælpe dig med opgaven, uden at afsløre, hvem personen eller kunden er. Brug roller og felter som [kunde] i stedet for navne.
- Opgave, egen opgave (fallback): Tænk på en mail eller en sag fra dit arbejde. Skriv en prompt, som kan hjælpe dig med opgaven, uden at afsløre, hvem personen eller kunden er. Brug roller og felter som [kunde] i stedet for navne.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim Lund har kopieret hele klagen fra Bølgegrøn Kaffe ind i sin prompt. Ret prompten nedenfor, så ingen kan genkende kunden eller kontaktpersonen. Behold det, AI skal bruge for at skrive en svarskabelon til kunder, der er ramt af forsinkelser.
- Opgave, rollevariant salg: Ret denne prompt: "Lav en top-5 over vores leads. Her er alle 30 kunder fra CRM med kontaktperson, mail, telefon, omsætning og tilfredshed: [liste]." Skriv, hvilke felter der skal med, og hvilke der skal ud.
- Opgave, rollevariant marketing: Ret denne prompt: "Skriv en kundehistorie til LinkedIn. Lise Holm fra Klitrose Keramik, lise@klitrose.example, tlf. 55 51 23 45, fortalte, at hun var sygemeldt i foråret, og at vi reddede hendes julesalg."
- Opgave, rollevariant økonomi: Ret denne prompt: "Forklar fradragene på denne lønseddel: Peter Skov, Havnegade 12, CPR 010190-XXXX, 4 sygedage i september, fradrag 1.840 kr. under 'øvrige'."
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Prompt, der skal rettes: "Skriv en svarskabelon ud fra denne klage: Hanne, indkøbschef hos Bølgegrøn Kaffe ApS (hanne@boelgegroen-kaffe.example), har klaget over ordre 40118, 40127 og 40133, som er forsinket, fordi Vestvind Transport er en dag bagud. Næste levering er fredag kl. 7–10." Navn, telefonnummer og adresse i rollevarianterne er opdigtede til øvelsen.
- Kriterier:
  1. id: intet_personligt | beskrivelse: Prompten indeholder ikke navne på personer, kontaktoplysninger, CPR-numre eller helbredsoplysninger. | skal: ja
  2. id: roller_felter | beskrivelse: Navne og numre er skiftet ud med roller eller felter, eller fjernet.
  3. id: stadig_brugbar | beskrivelse: Prompten indeholder stadig det, opgaven kræver: hvad der er sket, og hvad AI skal lave.
- Hint 1: Læs prompten som en fremmed, der ikke kender sagen. Kan du alligevel se, hvem kunden er?
- Hint 2: Hvad har AI brug for at vide om selve forsinkelsen? Behold forsinkelsen, årsagen og den nye levering. Skift navnet, mailadressen, firmaet og ordrenumrene ud.
- Hint 3 (eksempel på god løsning): "Skriv en svarskabelon til erhvervskunder, der har fået leverancer for sent. Situationen: Tre leverancer til [kunde] er forsinket, fordi vores fragtpartner er en dag bagud. Næste levering er [dag og tidsrum]. Modtageren er indkøbschef. Rolig og venlig tone, højst 120 ord. Lov ikke kompensation."
- Facit (kun lette typer): Ud: Hannes navn, mailadressen, firmanavnet, ordrenumrene og fragtpartnerens navn. Ind: roller og felter. I salgsvarianten skal kontaktperson, mail og telefon ud, og listen hører kun hjemme i det godkendte værktøj. I marketingvarianten skal navn, kontaktoplysninger og sygemeldingen ud, og kunden skal have sagt ja til historien. I økonomivarianten skal navn, adresse, CPR-nummer og sygedage ud; kun linjen med fradraget er nødvendig.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: Den oprindelige prompt med mailadressen slettet og resten bevaret.

## Miwas afrunding
Nu kan du forklare en forsinkelse uden at røbe, hvem kunden er. Næste gang står du med et "må jeg?", som farverne ikke svarer på, og så finder du svaret i jeres AI-politik.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet om knapper. Reglerne om persondata ændrer sig sjældent, men lektionen skal læses af en jurist ved hver større ændring.
- Kilde til fakta: `core-data-01` i repoet, som er juridisk gennemgået i den gamle form. Den nye tekst og videomanuskriptet er ikke gennemgået: TJEK.
- Ændret 15. december 2026: Rytmen er "kort" (video og en let øvelse), fordi pensumkortet siger Video → Let øvelse. Øvelsen er den samme.

---

# Lektion 4.2: Find svaret i jeres AI-politik

- id: forstaa-ai-4-2
- Modul: 4 · Data og regler
- Niveau: 1
- Måltype: Formulering
- Hjælp: Støttet
- Kæde: Data
- Læringsmål (én sætning): Du kan finde svaret på et "må jeg?"-spørgsmål i en AI-politik og ved, hvem der kan spørges, når politikken ikke svarer.
- Rytme: standard
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-policy-01`, som er godkendt i den gamle form. TJEK: de seks punkter mod `content/sandbox-world/files/ai-politik-nordlys-v1.md`, hvis filen ændres.
- Anslået tid: 9 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Du har fjernet navn og telefonnummer, {fornavn}. Men hvad må du bruge resten af mailen til? Husker du grøn, gul og rød fra Vurdér, hvad du må indsætte? Farverne svarer på meget, men ikke på alt. "Må jeg egentlig det her?" dukker op flere gange om ugen, når du bruger AI som {rolle}. Svaret står som regel i jeres AI-politik, hvis I har en.
- Fallback: Du har fjernet navn og telefonnummer. Men hvad må du bruge resten af mailen til? Husker du grøn, gul og rød fra Vurdér, hvad du må indsætte? Farverne svarer på meget, men ikke på alt. "Må jeg egentlig det her?" dukker op flere gange om ugen, når du bruger AI. Svaret står som regel i jeres AI-politik, hvis I har en.
- Stillbillede: De tre farvede kasser fra trin 4 i videoen i 4.1.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En AI-politik er virksomhedens regler for, hvordan I bruger AI. Den er typisk en side eller to.

  Den er til at svare på "må jeg?", før du gør noget. Den findes af tre grunde:

  - **Ansvar.** Du har ansvaret for det, du sender, også når AI har skrevet det.
  - **Data.** Kunders data og virksomhedens fortrolige tal må ikke havne de forkerte steder.
  - **Kvalitet.** AI tager fejl, og nogen skal fange det.

  De fleste politikker svarer på de samme spørgsmål. I øvelsen arbejder du hos Nordlys Logistik. Nordlys Logistiks politik har seks punkter:

  1. Ingen kundedata eller persondata i værktøjer, der ikke er godkendt.
  2. Brug kun det godkendte AI-værktøj til arbejde.
  3. Læs altid AI's svar igennem, og tjek fakta, før du bruger det.
  4. Mærk tekst til kunder og offentligheden, når den mest er skrevet af AI.
  5. Del aldrig fortrolige oplysninger med værktøjer, der ikke er godkendt.
  6. Spørg din leder, hvis du er i tvivl.

  Start med det punkt, der passer bedst til din situation, og find den præcise formulering. Ingen politik dækker alt. Står du med noget, den ikke nævner, så følg tanken bag: ingen vildledning, pas på data, og du har ansvaret. Og spørg.

  Går noget galt, så sig det med det samme. Jo hurtigere det bliver opdaget, jo mindre bliver skaden.

  Har jeres virksomhed ingen AI-politik, er det et godt spørgsmål at stille din leder i dag.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hints vises: Støttet. Hint 1 først efter 2 forsøg, derefter hint 2 og løsningen.
- Opgave, egen opgave (med pladsholdere): Tænk på noget, du var i tvivl om i sidste lektion, eller noget, du har været i tvivl om, når du bruger AI til {opgave_1}. Sæt Nordlys' seks punkter fra teksten før øvelsen ind i din AI, eller brug jeres egen AI-politik, hvis I har en. Stil det som et "må jeg?"-spørgsmål, og bed om det punkt, svaret bygger på. Tjek punktet selv. Skriv til sidst, hvem du ville spørge på din egen arbejdsplads.
- Opgave, egen opgave (fallback): Tænk på noget, du var i tvivl om i sidste lektion, eller noget, du har været i tvivl om, når du bruger AI i dit arbejde. Sæt Nordlys' seks punkter fra teksten før øvelsen ind i din AI, eller brug jeres egen AI-politik, hvis I har en. Stil det som et "må jeg?"-spørgsmål, og bed om det punkt, svaret bygger på. Tjek punktet selv. Skriv til sidst, hvem du ville spørge på din egen arbejdsplads.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim Lund vil lade AI skrive svaret til Bølgegrøn Kaffe og sende det uden at nævne, at AI har skrevet det. Sæt Nordlys' seks punkter fra teksten før øvelsen ind i din AI, spørg, om Kim må det, og bed om det punkt, svaret bygger på. Tjek punktet selv.
- Opgave, rollevariant salg: Du vil indsætte udkastet til prislisten for 2027 i en gratis AI-chat for at sammenligne det med konkurrenternes priser. Sæt Nordlys' seks punkter fra teksten før øvelsen ind i din AI, spørg, om du må, og bed om punktet. Tjek punktet selv.
- Opgave, rollevariant marketing: Du vil bruge et AI-billede af glade pakkere, der ikke findes, i et LinkedIn-opslag. Sæt Nordlys' seks punkter fra teksten før øvelsen ind i din AI, spørg, om du må, og hvad du gør, når politikken ikke svarer. Tjek punktet selv.
- Opgave, rollevariant økonomi: Du vil bruge AI til at analysere lønbudgettet for næste år. Sæt Nordlys' seks punkter fra teksten før øvelsen ind i din AI, spørg, om du må, og under hvilke betingelser. Tjek punktet selv.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Nordlys' AI-politik, version 1. De seks punkter står i SE-teksten, og brugeren sætter dem ind i sin egen AI. Har virksomheden lagt et link til sin egen AI-politik ind på platformen, vises det efter øvelsen.
- Kriterier:
  1. id: spoergsmaal | beskrivelse: Stiller et konkret "må jeg?"-spørgsmål om en bestemt situation.
  2. id: punkt | beskrivelse: Beder om, eller finder selv, det punkt i politikken, svaret bygger på.
  3. id: eget_tjek | beskrivelse: Tjekker punktet i politikken og skriver, om svaret holdt.
  4. id: hvem_spoerger | beskrivelse: Nævner, hvem de ville spørge på egen arbejdsplads. (Gælder kun varianten med egen opgave.)
- Hint 1: Beskriv situationen så konkret som muligt: Hvad vil du gøre, hvilke oplysninger vil du bruge, og i hvilket værktøj?
- Hint 2: Bed om et ja, et nej eller "står ikke i politikken" sammen med et ordret citat fra det punkt, svaret bygger på.
- Hint 3 (eksempel på god løsning): "Må jeg sende et svar til en kunde, som AI har skrevet, uden at nævne, at AI har skrevet det? Svar ud fra AI-politikken herunder, og citér det punkt, du bygger på. Skriv 'står ikke i politikken', hvis den ikke svarer." Derefter: "Svaret henviser til punkt 4 om mærkning og punkt 3 om at læse igennem. Jeg har læst begge, og det passer. Hos os ville jeg spørge min teamleder."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Hvad står der i politikken?"

## Miwas afrunding
Du fandt punktet og tjekkede det selv. Hos Nordlys kan du nu slå op, hvad der gælder for en kundemail. Men hvorfor skal en kollega i HR måske lære noget andet om AI end dig? Næste gang ser vi på de regler, der gælder alle virksomheder i EU.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Nordlys' AI-politik, hvis filen ændres. De seks punkter er skrevet af efter version 1.
- Kilde til fakta: `core-policy-01` og `content/sandbox-world/files/ai-politik-nordlys-v1.md`, læst 8. december 2026.

---

# Lektion 4.3: Kend dit ansvar efter AI-forordningen

- id: forstaa-ai-4-3
- Modul: 4 · Data og regler
- Niveau: 1
- Måltype: Dømmekraft
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan kort forklare, hvad artikel 4 handler om, og genkende beslutninger, et menneske altid skal træffe.
- Rytme: kort
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-aiact-01`, som er juridisk gennemgået og godkendt i den gamle form. TJEK hos jurist: SE-teksten og videomanuskriptet i den nye form.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: En kollega bruger AI til at skrive nyhedsbreve, og en anden læser jobansøgninger. Hvad med dig, {fornavn}? EU har fælles regler for AI. Du skal ikke kunne dem udenad. Du skal vide, hvad de betyder for dig som {rolle}.
- Fallback: En kollega bruger AI til at skrive nyhedsbreve, og en anden læser jobansøgninger. Hvad skal de hver især kunne opdage, hvis AI tager fejl? EU har fælles regler for AI. Du skal ikke kunne dem udenad. Du skal vide, hvad de betyder for dig i dit arbejde.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): AI-forordningen er EU's fælles regler for kunstig intelligens. Artikel 4 handler om AI-kompetencer.

  Den er til at sikre, at de, der bruger AI på arbejdet, ved nok til at bruge den sikkert. Kort sagt: Virksomheder, der bruger AI, skal sætte tiltag i gang, der hjælper medarbejderne med at få den viden, de har brug for. Det er viden om, hvad AI kan, hvor den tager fejl, og hvordan man bruger den sikkert.

  Reglen kræver ikke et bestemt niveau eller en bestemt prøve. Et godt tiltag er:

  - **Rollebaseret.** Tilpasset det, den enkelte bruger AI til i sit job.
  - **Dokumenteret.** Så virksomheden kan vise, hvad den har gjort.

  Det forløb, du er i gang med, er et eksempel på sådan et tiltag.

  Nogle beslutninger skal altid træffes af et menneske. Det gælder især, når beslutningen betyder meget for en person eller en kunde:

  - **Hvem der bliver ansat eller afvist.**
  - **Løn og forhold for medarbejdere.**
  - **Priser, rabatter og kompensation til kunder.**
  - **Svar om ansvar, forsikring og aftaler.**

  AI må gerne forberede beslutningen: opsummere, sortere og foreslå. Den må ikke træffe den.

  Og når en tekst til kunder eller offentligheden mest er skrevet af AI, bør det stå i teksten. Fx: "Skrevet med hjælp fra AI og læst igennem af Kim Lund."
- Video, titel: AI forbereder, du beslutter
- Video, længde: 1:40
- Video, manuskript:
  1. Animation: Et kort over Europa med en stjernekreds, der samler sig til en bog med titlen "AI-forordningen". Bogen slår op på "Artikel 4".
     Speak: "AI-forordningen er EU's fælles regler for kunstig intelligens. Artikel 4 handler om AI-kompetencer."
  2. Animation: En virksomhed som et lille hus. Små figurer går ind ad døren og kommer ud med en bog under armen.
     Speak: "Virksomheder, der bruger AI, skal sætte tiltag i gang, der hjælper medarbejderne med at få den viden, de har brug for. Viden om, hvad AI kan, hvor den tager fejl, og hvordan man bruger den sikkert."
  3. Animation: Et navneskilt med en rolle og en mappe med et flueben.
     Speak: "Reglen kræver ikke et bestemt niveau eller en bestemt prøve. Et godt tiltag er tilpasset din rolle, og det er dokumenteret. Det forløb, du er i gang med, er sådan et tiltag."
  4. Animation: En AI-figur lægger papirer i bunker og skriver små gule sedler med forslag. Ved siden af står et stempel med teksten "Besluttet", som AI-figuren ikke kan nå.
     Speak: "Nogle beslutninger skal altid træffes af et menneske. AI må gerne forberede: opsummere, sortere og foreslå. Den må ikke beslutte."
  5. Animation: Fire kort lyser op ét ad gangen: "Ansættelse og afslag", "Løn og forhold", "Priser og kompensation", "Ansvar, forsikring og aftaler". En hånd tager stemplet.
     Speak: "Det gælder især beslutninger, der betyder meget for en person eller en kunde. Hvem der bliver ansat. Løn. Priser og kompensation. Og svar om ansvar og aftaler."
  6. Animation: En mail til en kunde får en lille linje nederst: "Skrevet med hjælp fra AI og læst igennem af Kim Lund."
     Speak: "Og når en tekst til kunder mest er skrevet af AI, bør det stå i teksten."
  7. Animation: Tre måder at bruge AI på vises som tre kort.
     Speak: "Nu skal du finde den måde at bruge AI på, hvor et menneske beslutter."

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Her er tre måder at bruge AI på. Vælg den, der er i orden, og begrund dit valg i én sætning. Skriv så én beslutning fra dit eget arbejde som {rolle}, AI aldrig skal træffe.
- Opgave, egen opgave (fallback): Her er tre måder at bruge AI på. Vælg den, der er i orden, og begrund dit valg i én sætning. Skriv så én beslutning fra dit eget arbejde, AI aldrig skal træffe.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Tre kolleger hos Nordlys Logistik foreslår hver en måde at bruge AI på. Vælg den, der er i orden, og begrund dit valg i én sætning.
- Opgave, rollevariant salg: A: AI opsummerer kundens ordrehistorik før mødet, og du beslutter, hvad du tilbyder. B: AI sender automatisk 10 % rabat til kunder, der klager. C: AI svarer kunden, at Nordlys' forsikring dækker skaden, uden at nogen tjekker kontrakten. Vælg A, B eller C, og begrund dit valg i én sætning.
- Opgave, rollevariant marketing: A: AI foreslår fem vinkler til en kampagne, og du vælger. B: AI skriver og udgiver kundeudtalelser, ingen kunde har givet. C: AI afgør, hvilke kunder der ikke længere skal have tilbud, ud fra deres alder. Vælg A, B eller C, og begrund dit valg i én sætning.
- Opgave, rollevariant økonomi: A: AI finder de tre største afvigelser i budgettet og viser beregningen, og du vurderer dem. B: AI godkender kreditnotaer under 5.000 kr. uden et menneske. C: AI afgør, hvilke medarbejdere der skal have lønforhøjelse. Vælg A, B eller C, og begrund dit valg i én sætning.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): A: AI opsummerer 40 jobansøgninger ud fra jobkravene, og HR læser selv ansøgningerne og beslutter. B: AI rangerer ansøgningerne og sender automatisk afslag til de 30 nederste. C: AI svarer en kunde, at forsikringen dækker, og svaret sendes uden tjek.
- Kriterier:
  1. id: valg | beskrivelse: Vælger den måde at bruge AI på, hvor AI forbereder, og et menneske beslutter.
  2. id: begrundelse | beskrivelse: Begrunder med, at et menneske træffer beslutningen eller tjekker svaret mod kilden.
  3. id: egen_beslutning | beskrivelse: Nævner en beslutning fra eget arbejde, der betyder noget for en person eller en kunde. (Gælder kun varianten med egen opgave.)
- Hint 1: Hvem får det sidste ord i hvert af de tre forslag?
- Hint 2: Find det forslag, hvor AI hjælper, og et menneske tjekker grundlaget og beslutter.
- Hint 3 (eksempel på god løsning): "A. AI opsummerer, men HR læser selv og beslutter, hvem der får afslag. I B bestemmer AI over mennesker, og i C sendes et svar om forsikring uden tjek. Hos mig må AI aldrig beslutte, om en kunde får kompensation."
- Facit (kun lette typer): A i alle fire udgaver. B og C lader AI træffe en beslutning om mennesker, penge eller ansvar uden et menneske.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "B, for det sparer mest tid."

## Miwas afrunding
AI forbereder, og du beslutter. Du har lige taget stilling til, hvem der må love en kunde noget. Et billede kan også give et løfte: Viser du et foto af en ny terminal, regner læseren med, at den faktisk ser sådan ud. Næste gang handler det om billeder og andres rettigheder.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): AI-forordningens regler træder i kraft i etaper. Lektionen og videoen skal læses af en jurist ved hver etape.
- Kilde til fakta: `core-aiact-01` i repoet, juridisk gennemgået 20. oktober 2026 i den gamle form. Sprogreglen fra repoet er fulgt i tekst og video: ingen "certificeringskrav", "påkrævet niveau" eller bøder.
- Fra den redigerede udgave (21. december 2026), ikke brugt i teksten og ikke verificeret: Den henviser til et redaktionelt opslag i artikel 4 "som ændret ved forordning (EU) 2026/1744" og til reglerne om gennemsigtighed i artikel 50, skriver "AI-færdigheder" i stedet for "AI-kompetencer" og kalder de fire eksempler på beslutninger for øvelsens arbejdsgang, ikke en regel. TJEK hos jurist.

---

# Lektion 4.4: Brug AI-billeder uden at bryde ophavsretten

- id: forstaa-ai-4-4
- Modul: 4 · Data og regler
- Niveau: 1
- Måltype: Dømmekraft
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan skrive en billedprompt til internt brug og genkende tre ting, et AI-billede ikke må indeholde.
- Rytme: kort
- Plankrav: Billeder kræver i nogle værktøjer et betalt abonnement: TJEK pr. værktøj.
- Status: Bygger på `core-image-01`, som er planlagt i repoet, men ikke skrevet. TJEK hos jurist: ophavsret, varemærker, markedsføring og mærkning i både tekst og video.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Der mangler et billede til nyheden om Nordlys' nye terminal, {fornavn}. Vil du vise, hvordan der faktisk ser ud, eller vil du forklare, hvad en terminal er? Et billede tager ti sekunder at lave med AI. Det tager lige så kort tid at lave et, du ikke må bruge.
- Fallback: Der mangler et billede til nyheden om Nordlys' nye terminal. Vil du vise, hvordan der faktisk ser ud, eller vil du forklare, hvad en terminal er? Et billede tager ti sekunder at lave med AI. Det tager lige så kort tid at lave et, du ikke må bruge.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Et AI-billede er et billede, AI laver ud fra en prompt, du skriver. Billedprompten virker som en almindelig prompt.

  AI-billeder er gode til illustrationer, ikoner og stemningsbilleder. De er dårlige til alt, der skal vise noget, der faktisk er sket. Skal du forklare, hvad der sker på en terminal, kan en tegning af en truck med en palle være nok.

  Fortæl tre ting:

  - **Motivet.** Hvad skal man se? "En gaffeltruck i en lys lagerhal, set forfra."
  - **Stilen.** Foto, tegning eller ikon? Farver? "Enkel tegning i blå og grå."
  - **Formatet.** Bredt til en præsentation, kvadratisk til et opslag.

  Tre ting må billedet ikke indeholde:

  - **Genkendelige personer.** Hverken kolleger, kunder eller kendte. Og lav ikke om på et foto af en rigtig person uden et ja fra personen.
  - **Andres logoer og varemærker.** Heller ikke konkurrentens, og heller ikke for sjov.
  - **En bestemt kunstners stil.** "I stil med" en navngiven, nulevende kunstner er at låne noget, der ikke er dit.

  Tjek to ting, før du bruger billedet:

  - **Kan nogen tro, det er ægte?** Et billede af "vores hold" med mennesker, der ikke findes, vildleder. Mærk det som AI-genereret, eller lad være.
  - **Hvor skal det bruges?** Internt er der mere frihed. Til kunder og offentligheden gælder jeres AI-politik og reglerne om markedsføring. Spørg, hvis du er i tvivl.
- Video, titel: Et godt AI-billede, du må bruge
- Video, længde: 1:30
- Video, manuskript:
  1. Animation: En tom billedramme. Ord fra en prompt flyver ind og bliver til en enkel tegning af en lagerhal med en gaffeltruck i blå og grå.
     Speak: "Et AI-billede laves ud fra en prompt. Den virker som en almindelig prompt. Fortæl motivet, stilen og formatet."
  2. Animation: Rammen skifter mellem bredt og kvadratisk format.
     Speak: "Motivet er det, man skal se. Stilen er foto, tegning eller ikon. Og formatet er bredt til en præsentation eller kvadratisk til et opslag."
  3. Animation: Tre ting forsøger at komme ind i rammen og bliver stoppet af et rødt kryds: en silhuet af en genkendelig person, et opdigtet logo på en lastbil og en pensel med et navneskilt.
     Speak: "Tre ting må billedet ikke indeholde. Genkendelige personer. Andres logoer og varemærker. Og en navngiven, nulevende kunstners stil."
  4. Animation: Et billede af et smilende "hold" med mennesker, der ikke findes. Et lille mærke med teksten "AI-genereret" sættes i hjørnet.
     Speak: "Kan nogen tro, at billedet er ægte, så vildleder det. Mærk det som AI-genereret, eller lad være."
  5. Animation: Billedet glider først ind i en intern præsentation og derefter mod en annonce, hvor et lille skilt med "AI-politik" dukker op.
     Speak: "Internt er der mere frihed. Til kunder og offentligheden gælder jeres AI-politik og reglerne om markedsføring. Spørg, hvis du er i tvivl."
  6. Animation: En billedprompt med flere fejl står på skærmen.
     Speak: "AI-billeder er gode til illustrationer og stemning, ikke til at vise noget, der faktisk er sket. Nu skal du finde fejlene i en billedprompt."

## PRØV
- Type: hvad mangler
- Opgave, egen opgave (med pladsholdere): Læs billedprompten nedenfor. Hvad skal ud, og hvad mangler? Skriv derefter en billedprompt til noget, du har brug for i dit arbejde som {rolle}.
- Opgave, egen opgave (fallback): Læs billedprompten nedenfor. Hvad skal ud, og hvad mangler? Skriv derefter en billedprompt til noget, du har brug for i dit arbejde.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Nordlys skal fortælle om den nye terminal i en intern nyhedsmail og mangler et billede. Læs billedprompten nedenfor. Hvad skal ud, og hvad mangler?
- Opgave, rollevariant salg: Forestil dig, at billedet skal på forsiden af et tilbud til en ny kunde. Læs billedprompten nedenfor. Hvad skal ud, og hvad mangler?
- Opgave, rollevariant marketing: Forestil dig, at billedet skal i et LinkedIn-opslag. Læs billedprompten nedenfor. Hvad skal ud, hvad mangler, og skal billedet mærkes?
- Opgave, rollevariant økonomi: Forestil dig, at billedet skal på forsiden af årsrapporten til bestyrelsen. Læs billedprompten nedenfor. Hvad skal ud, og hvad mangler?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Billedprompt, der vises: "Lav et billede af vores direktør Mette foran den nye terminal med Vestvind Transports logo på en lastbil, i stil med [navngiven nulevende illustrator]." Øvelsen løses som tekst, så du skal ikke lave billedet.
- Kriterier:
  1. id: skal_ud | beskrivelse: Peger på mindst to af de tre ting, der skal ud: den genkendelige person, logoet, den navngivne kunstners stil.
  2. id: mangler | beskrivelse: Peger på, at formatet mangler, eller at stilen ikke er beskrevet med egne ord.
  3. id: egen_prompt | beskrivelse: Skriver en egen billedprompt med motiv, stil og format uden personer, logoer eller navngivne kunstnere. (Gælder kun varianten med egen opgave.)
- Hint 1: Gå de tre ting igennem, et billede ikke må indeholde: genkendelige personer, andres logoer og en navngiven kunstners stil.
- Hint 2: Alle tre er med i prompten. Se også på, hvor billedet skal bruges: Står formatet der, og er stilen beskrevet med egne ord?
- Hint 3 (eksempel på god løsning): "Ud: Mette, fordi hun er en rigtig person. Vestvinds logo, fordi det er deres varemærke. Den navngivne illustrator. Mangler: format, og stilen skal beskrives med egne ord. Min egen: En enkel tegning af en lagerhal med paller og en gaffeltruck, uden mennesker, i blå og grå, bredt format til en præsentation."
- Facit (kun lette typer): Ud: direktøren som genkendelig person, fragtpartnerens logo og den navngivne kunstners stil. Mangler: format, og stilen beskrevet med egne ord. Til LinkedIn skal billedet desuden mærkes, hvis det kan forveksles med et ægte foto.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Der mangler, hvilke farver det skal have."

## Miwas afrunding
Så har du styr på reglerne. En tegning kan forklare, hvordan en pakke kommer fra lageret ud i bilen. Men i indbakken venter en kunde med et mere konkret spørgsmål: Hvornår kommer den næste levering? I næste modul, Hverdagsopgaver, bruger du det hele på de to opgaver, alle har: mails og møder.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvilke værktøjer der kan lave billeder på hvilket abonnement, og reglerne om mærkning af AI-indhold.
- Kilde til fakta: Beskrivelsen af `core-image-01` i `content/curriculum.md` og `core-policy-01` (billedet af pakkerne). Reglerne om ophavsret, varemærker og markedsføring er ikke slået op: TJEK hos jurist.
