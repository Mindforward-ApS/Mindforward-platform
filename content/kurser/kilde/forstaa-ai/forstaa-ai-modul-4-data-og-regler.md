# Forstå AI · Modul 4: Data og regler

*Vid, hvad du må, og hvem der har ansvaret.*

Skrevet efter `mindforward-lektionsskabelon.md`, version 1, og Mindforward sprogguide. Udkast, 8. december 2026.

| Lektion | Rytme | Øvelsestype | Tid |
| --- | --- | --- | --- |
| 4.1 Vurdér, hvad du må indsætte | standard | ret prompten | 10 min. |
| 4.2 Find svaret i jeres AI-politik | standard | fri opgave | 10 min. |
| 4.3 Kend dit ansvar efter AI-forordningen | kort | vælg den bedste | 7 min. |
| 4.4 Brug AI-billeder uden at bryde ophavsretten | kort | hvad mangler | 7 min. |

Bemærk: I repoet kan man ikke bestå `core-data-01` uden at svare rigtigt på spørgsmålene om CPR-numre og kundelister. Lektionsskabelonen har ingen opgaver, der skal bestås. I 4.1 er det løst med kriteriet `intet_personligt`, som er markeret `skal: ja` (se "Sådan bedømmer Miwa" i skabelonen). Det skal Marco og Nicholas tage stilling til. Lektion 4.3 og 4.4 skal til jurist, før de udgives.

---

# Lektion 4.1: Vurdér, hvad du må indsætte

- id: forstaa-4-1
- Modul: 4 · Data og regler
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan sortere oplysninger i grøn, gul og rød og fjerne personoplysninger fra en tekst, før den bruges i en prompt.
- Rytme: standard
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-data-01`, som er godkendt i den gamle form. Tjekket 8. december 2026.
- Anslået tid: 10 min.
- Opdateret: 8. december 2026

## Miwas indledning
- Med kontekst: Det er den vigtigste lektion i forløbet, {fornavn}. Som {rolle} sidder du med oplysninger om andre mennesker hver dag. Her lærer du, hvad der må med ind i en prompt.
- Fallback: Det er den vigtigste lektion i forløbet. Du sidder med oplysninger om andre mennesker hver dag. Her lærer du, hvad der må med ind i en prompt.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Det, du skriver i et AI-værktøj, forlader din skærm. Sortér det i tre farver, før du indsætter noget:

  - **Grøn: offentligt.** Det, der står på hjemmesiden eller i nyhedsbrevet. Må bruges frit.
  - **Gul: internt.** Interne tal, planer og procedurer. Kun i det AI-værktøj, virksomheden har godkendt.
  - **Rød: persondata og fortroligt.** Navne, adresser, mails, telefonnumre, CPR-numre, helbredsoplysninger, løn, prisudkast og kontrakter under forhandling. CPR-numre og helbredsoplysninger hører aldrig hjemme i en prompt. Resten kun i det godkendte værktøj, og kun det, opgaven kræver.

  Vil du bruge en rigtig mail som udgangspunkt, så fjern det, AI ikke har brug for:

  - **Skift navne ud med roller.** "Hanne" bliver til "indkøbschefen" eller [kunde].
  - **Slet kontaktoplysninger.** Mailadresser, telefonnumre og adresser.
  - **Slet numre, der peger på en person eller kunde.** Ordrenumre, kundenumre og firmanavne, hvis opgaven kan løses uden dem.
  - **Behold det, opgaven kræver.** Hvad der er sket, hvornår, og hvad der skal ske nu.

  Læs prompten igennem som en fremmed. Kan du se, hvem det handler om, er du ikke færdig.

  Og brug det godkendte værktøj. Det hjælper ikke at bruge en privat app og slette samtalen bagefter.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: ret prompten
- Opgave, egen opgave (med pladsholdere): Tænk på en mail eller en sag, du har haft med {modtagere}. Skriv den prompt, du ville bruge til at få hjælp til den, uden noget, der kan pege på en bestemt person eller kunde. Brug roller og felter som [kunde] i stedet for navne.
- Opgave, egen opgave (fallback): Tænk på en mail eller en sag fra dit arbejde. Skriv den prompt, du ville bruge til at få hjælp til den, uden noget, der kan pege på en bestemt person eller kunde. Brug roller og felter som [kunde] i stedet for navne.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Ret prompten nedenfor, så den kan bruges uden at afsløre, hvem kunden er. Behold det, AI skal bruge for at skrive en svarskabelon til kunder, der er ramt af forsinkelser.
- Opgave, rollevariant salg: Ret denne prompt: "Lav en top-5 over vores leads. Her er alle 30 kunder fra CRM med kontaktperson, mail, telefon, omsætning og tilfredshed: [liste]." Skriv, hvilke felter der skal med, og hvilke der skal ud.
- Opgave, rollevariant marketing: Ret denne prompt: "Skriv en kundehistorie til LinkedIn. Lise Holm fra Klitrose Keramik, lise@klitrose.example, tlf. 55 51 23 45, fortalte, at hun var sygemeldt i foråret, og at vi reddede hendes julesalg."
- Opgave, rollevariant økonomi: Ret denne prompt: "Forklar fradragene på denne lønseddel: Peter Skov, Havnegade 12, CPR 010190-XXXX, 4 sygedage i september, fradrag 1.840 kr. under 'øvrige'."
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Prompt, der skal rettes: "Skriv en svarskabelon ud fra denne klage: Hanne, indkøbschef hos Bølgegrøn Kaffe ApS (hanne@boelgegroen-kaffe.example), har klaget over ordre 40118, 40127 og 40133, som er forsinket, fordi Vestvind Transport er en dag bagud. Næste levering er fredag kl. 7–10." Navn, telefonnummer og adresse i rollevarianterne er opdigtede til øvelsen.
- Kriterier:
  1. id: intet_personligt | beskrivelse: Prompten indeholder ikke navne på personer, kontaktoplysninger, CPR-numre eller helbredsoplysninger. | skal: ja
  2. id: roller_felter | beskrivelse: Navne og numre er skiftet ud med roller eller felter, eller fjernet.
  3. id: stadig_brugbar | beskrivelse: Prompten indeholder stadig det, opgaven kræver: hvad der er sket, og hvad AI skal lave.
- Hint 1: Læs prompten som en fremmed. Kan du se, hvem kunden er?
- Hint 2: Skift navnet, mailadressen, firmaet og ordrenumrene ud. Behold forsinkelsen, årsagen og den nye levering.
- Hint 3 (eksempel på god løsning): "Skriv en svarskabelon til erhvervskunder, der har fået leverancer for sent. Situationen: Tre leverancer til [kunde] er forsinket, fordi vores fragtpartner er en dag bagud. Næste levering er [dag og tidsrum]. Modtageren er indkøbschef. Rolig og venlig tone, højst 120 ord. Lov ikke kompensation."
- Facit (kun lette typer): Ud: Hannes navn, mailadressen, firmanavnet, ordrenumrene og fragtpartnerens navn. Ind: roller og felter. I salgsvarianten skal kontaktperson, mail og telefon ud, og listen hører kun hjemme i det godkendte værktøj. I marketingvarianten skal navn, kontaktoplysninger og sygemeldingen ud, og kunden skal have sagt ja til historien. I økonomivarianten skal navn, adresse, CPR-nummer og sygedage ud; kun linjen med fradraget er nødvendig.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: Den oprindelige prompt med mailadressen slettet og resten bevaret.

## Miwas afrunding
Den prompt kan du trygt bruge. Næste gang finder du svaret, når du er i tvivl om, hvad du må.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet om knapper. Reglerne om persondata ændrer sig sjældent, men lektionen skal læses af en jurist ved hver større ændring.
- Kilde til fakta: `core-data-01` i repoet, som er juridisk gennemgået i den gamle form. Den nye tekst er ikke gennemgået: TJEK.

---

# Lektion 4.2: Find svaret i jeres AI-politik

- id: forstaa-4-2
- Modul: 4 · Data og regler
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan finde svaret på et "må jeg?"-spørgsmål i en AI-politik og ved, hvem der kan spørges, når politikken ikke svarer.
- Rytme: standard
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-policy-01`, som er godkendt i den gamle form. Tjekket 8. december 2026.
- Anslået tid: 10 min.
- Opdateret: 8. december 2026

## Miwas indledning
- Med kontekst: "Må jeg egentlig det her?" Det spørgsmål dukker op flere gange om ugen, når du bruger AI som {rolle}. Svaret står som regel i jeres AI-politik, hvis I har en.
- Fallback: "Må jeg egentlig det her?" Det spørgsmål dukker op flere gange om ugen, når du bruger AI. Svaret står som regel i jeres AI-politik, hvis I har en.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En AI-politik er virksomhedens regler for, hvordan I bruger AI. Den findes af tre grunde:

  - **Ansvar.** Du har ansvaret for det, du sender, også når AI har skrevet det.
  - **Data.** Kunders data og virksomhedens fortrolige tal må ikke havne de forkerte steder.
  - **Kvalitet.** AI tager fejl, og nogen skal fange det.

  De fleste politikker svarer på de samme spørgsmål. Nordlys Logistiks politik har seks punkter:

  1. Ingen kundedata eller persondata i værktøjer, der ikke er godkendt.
  2. Brug kun det godkendte AI-værktøj til arbejde.
  3. Læs altid AI's svar igennem, og tjek fakta, før du bruger det.
  4. Mærk tekst til kunder og offentligheden, når den mest er skrevet af AI.
  5. Del aldrig fortrolige oplysninger med værktøjer, der ikke er godkendt.
  6. Spørg din leder, hvis du er i tvivl.

  Ingen politik dækker alt. Står du med noget, den ikke nævner, så følg tanken bag: ingen vildledning, pas på data, og du har ansvaret. Og spørg.

  Går noget galt, så sig det med det samme. Jo hurtigere det bliver opdaget, jo mindre bliver skaden.

  Har jeres virksomhed ingen AI-politik, er det et godt spørgsmål at stille din leder i dag.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Tænk på noget, du har været i tvivl om, når du bruger AI til {opgave_1}. Stil det som et "må jeg?"-spørgsmål til Nordlys' AI-politik, som er vedhæftet, og bed om det punkt, svaret bygger på. Tjek punktet selv. Skriv til sidst, hvem du ville spørge på din egen arbejdsplads.
- Opgave, egen opgave (fallback): Tænk på noget, du har været i tvivl om, når du bruger AI i dit arbejde. Stil det som et "må jeg?"-spørgsmål til Nordlys' AI-politik, som er vedhæftet, og bed om det punkt, svaret bygger på. Tjek punktet selv. Skriv til sidst, hvem du ville spørge på din egen arbejdsplads.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim Lund vil lade AI skrive svaret til Bølgegrøn Kaffe og sende det uden at nævne, at AI har skrevet det. Spørg AI-politikken, om Kim må det, og bed om det punkt, svaret bygger på. Tjek punktet selv.
- Opgave, rollevariant salg: Du vil indsætte udkastet til prislisten for 2027 i en gratis AI-chat for at sammenligne dem med konkurrenternes priser. Spørg AI-politikken, om du må, og bed om punktet. Tjek punktet selv.
- Opgave, rollevariant marketing: Du vil bruge et AI-billede af glade pakkere, der ikke findes, i et LinkedIn-opslag. Spørg AI-politikken, om du må, og hvad du gør, når den ikke svarer. Tjek punktet selv.
- Opgave, rollevariant økonomi: Du vil bruge AI til at analysere lønbudgettet for næste år. Spørg AI-politikken, om du må, og under hvilke betingelser. Tjek punktet selv.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Nordlys' AI-politik, version 1, som vedhæftet fil. Har virksomheden lagt et link til sin egen AI-politik ind på platformen, vises det efter øvelsen.
- Kriterier:
  1. id: spoergsmaal | beskrivelse: Stiller et konkret "må jeg?"-spørgsmål om en bestemt situation.
  2. id: punkt | beskrivelse: Beder om, eller finder selv, det punkt i politikken, svaret bygger på.
  3. id: eget_tjek | beskrivelse: Tjekker punktet i politikken og skriver, om svaret holdt.
  4. id: hvem_spoerger | beskrivelse: Nævner, hvem de ville spørge på egen arbejdsplads. (Gælder kun varianten med egen opgave.)
- Hint 1: Start med situationen: Hvad vil du gøre, med hvilke oplysninger, i hvilket værktøj?
- Hint 2: Bed AI svare ja, nej eller "står ikke i politikken", og citere punktet ordret.
- Hint 3 (eksempel på god løsning): "Må jeg sende et svar til en kunde, som AI har skrevet, uden at nævne, at AI har skrevet det? Svar ud fra den vedhæftede AI-politik, og citér det punkt, du bygger på. Skriv 'står ikke i politikken', hvis den ikke svarer." Derefter: "Svaret henviser til punkt 4 om mærkning og punkt 3 om at læse igennem. Jeg har læst begge, og det passer. Hos os ville jeg spørge min teamleder."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Hvad står der i politikken?"

## Miwas afrunding
Du fandt punktet og tjekkede det selv. Næste gang ser vi på de regler, der gælder alle virksomheder i EU.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Nordlys' AI-politik, hvis filen ændres. De seks punkter er skrevet af efter version 1.
- Kilde til fakta: `core-policy-01` og `content/sandbox-world/files/ai-politik-nordlys-v1.md`, læst 8. december 2026.

---

# Lektion 4.3: Kend dit ansvar efter AI-forordningen

- id: forstaa-4-3
- Modul: 4 · Data og regler
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan kort forklare, hvad artikel 4 handler om, og genkende beslutninger, et menneske altid skal træffe.
- Rytme: kort
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-aiact-01`, som er juridisk gennemgået og godkendt i den gamle form. SE-teksten ligger tæt på den godkendte tekst, men er ikke gennemgået i den nye form: TJEK hos jurist.
- Anslået tid: 7 min.
- Opdateret: 8. december 2026

## Miwas indledning
- Med kontekst: EU har fælles regler for AI, {fornavn}. Du skal ikke kunne dem udenad. Du skal vide, hvad de betyder for dig som {rolle}.
- Fallback: EU har fælles regler for AI. Du skal ikke kunne dem udenad. Du skal vide, hvad de betyder for dig i dit arbejde.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): AI-forordningen er EU's fælles regler for kunstig intelligens. Artikel 4 handler om AI-kompetencer.

  Kort sagt: Virksomheder, der bruger AI, skal sætte tiltag i gang, der hjælper medarbejderne med at få den viden, de har brug for. Det er viden om, hvad AI kan, hvor den tager fejl, og hvordan man bruger den sikkert.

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
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Her er tre måder at bruge AI på. Vælg den, der er i orden, og skriv én sætning om hvorfor. Skriv så én beslutning fra dit eget arbejde som {rolle}, AI aldrig skal træffe.
- Opgave, egen opgave (fallback): Her er tre måder at bruge AI på. Vælg den, der er i orden, og skriv én sætning om hvorfor. Skriv så én beslutning fra dit eget arbejde, AI aldrig skal træffe.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Her er tre måder, Nordlys Logistik kunne bruge AI på. Vælg den, der er i orden, og skriv én sætning om hvorfor.
- Opgave, rollevariant salg: A: AI opsummerer kundens ordrehistorik før mødet, og du beslutter, hvad du tilbyder. B: AI sender automatisk 10 % rabat til kunder, der klager. C: AI svarer kunden, at Nordlys' forsikring dækker skaden, uden at nogen tjekker kontrakten.
- Opgave, rollevariant marketing: A: AI foreslår fem vinkler til en kampagne, og du vælger. B: AI skriver og udgiver kundeudtalelser, ingen kunde har givet. C: AI afgør, hvilke kunder der ikke længere skal have tilbud, ud fra deres alder.
- Opgave, rollevariant økonomi: A: AI finder de tre største afvigelser i budgettet og viser beregningen, og du vurderer dem. B: AI godkender kreditnotaer under 5.000 kr. uden et menneske. C: AI afgør, hvilke medarbejdere der skal have lønforhøjelse.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): A: AI opsummerer 40 jobansøgninger ud fra jobkravene, og HR læser selv ansøgningerne og beslutter. B: AI rangerer ansøgningerne og sender automatisk afslag til de 30 nederste. C: AI svarer en kunde, at forsikringen dækker, og svaret sendes uden tjek.
- Kriterier:
  1. id: valg | beskrivelse: Vælger den måde at bruge AI på, hvor AI forbereder, og et menneske beslutter.
  2. id: begrundelse | beskrivelse: Begrunder med, at et menneske træffer beslutningen eller tjekker svaret mod kilden.
  3. id: egen_beslutning | beskrivelse: Nævner en beslutning fra eget arbejde, der betyder noget for en person eller en kunde. (Gælder kun varianten med egen opgave.)
- Hint 1: Hvem træffer beslutningen i hvert af de tre forslag?
- Hint 2: Find det forslag, hvor AI hjælper, og et menneske beslutter.
- Hint 3 (eksempel på god løsning): "A. AI opsummerer, men HR læser selv og beslutter, hvem der får afslag. I B bestemmer AI over mennesker, og i C sendes et svar om forsikring uden tjek. Hos mig må AI aldrig beslutte, om en kunde får kompensation."
- Facit (kun lette typer): A i alle fire udgaver. B og C lader AI træffe en beslutning om mennesker, penge eller ansvar uden et menneske.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "B, for det sparer mest tid."

## Miwas afrunding
AI forbereder, og du beslutter. Næste gang handler det om billeder og andres rettigheder.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): AI-forordningens regler træder i kraft i etaper. Lektionen skal læses af en jurist ved hver etape.
- Kilde til fakta: `core-aiact-01` i repoet, juridisk gennemgået 20. oktober 2026 i den gamle form. Sprogreglen fra repoet er fulgt: Teksten bruger ikke "certificeringskrav", "påkrævet niveau" eller bøder.

---

# Lektion 4.4: Brug AI-billeder uden at bryde ophavsretten

- id: forstaa-4-4
- Modul: 4 · Data og regler
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan skrive en billedprompt til internt brug og genkende tre ting, et AI-billede ikke må indeholde.
- Rytme: kort
- Plankrav: Billeder kræver i nogle værktøjer et betalt abonnement: TJEK pr. værktøj.
- Status: Bygger på `core-image-01`, som er planlagt i repoet, men ikke skrevet. Ny tekst. Ikke juridisk gennemgået: TJEK hos jurist.
- Anslået tid: 7 min.
- Opdateret: 8. december 2026

## Miwas indledning
- Med kontekst: Et billede til en præsentation eller et opslag tager ti sekunder at lave med AI, {fornavn}. Det tager lige så kort tid at lave et, du ikke må bruge.
- Fallback: Et billede til en præsentation eller et opslag tager ti sekunder at lave med AI. Det tager lige så kort tid at lave et, du ikke må bruge.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En billedprompt virker som en almindelig prompt. Fortæl tre ting:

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

  AI-billeder er gode til illustrationer, ikoner og stemningsbilleder. De er dårlige til alt, der skal vise noget, der faktisk er sket.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: hvad mangler
- Opgave, egen opgave (med pladsholdere): Se på billedprompten nedenfor. Skriv, hvad der mangler, og hvad der skal ud. Skriv så en billedprompt til noget, du selv skal bruge som {rolle}.
- Opgave, egen opgave (fallback): Se på billedprompten nedenfor. Skriv, hvad der mangler, og hvad der skal ud. Skriv så en billedprompt til noget, du selv skal bruge i dit arbejde.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Nordlys skal bruge et billede til en intern nyhedsmail om den nye terminal. Se på billedprompten nedenfor, og skriv, hvad der mangler, og hvad der skal ud.
- Opgave, rollevariant salg: Samme prompt, men billedet skal på forsiden af et tilbud til en ny kunde. Skriv, hvad der mangler, og hvad der skal ud.
- Opgave, rollevariant marketing: Samme prompt, men billedet skal i et LinkedIn-opslag. Skriv, hvad der mangler, hvad der skal ud, og om billedet skal mærkes.
- Opgave, rollevariant økonomi: Samme prompt, men billedet skal på forsiden af årsrapporten til bestyrelsen. Skriv, hvad der mangler, og hvad der skal ud.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Billedprompt, der vises: "Lav et billede af vores direktør Mette foran den nye terminal med Vestvind Transports logo på en lastbil, i stil med [navngiven nulevende illustrator]." Øvemiljøet laver ikke billeder; øvelsen løses som tekst.
- Kriterier:
  1. id: skal_ud | beskrivelse: Peger på mindst to af de tre ting, der skal ud: den genkendelige person, logoet, den navngivne kunstners stil.
  2. id: mangler | beskrivelse: Peger på, at formatet mangler, eller at stilen ikke er beskrevet med egne ord.
  3. id: egen_prompt | beskrivelse: Skriver en egen billedprompt med motiv, stil og format uden personer, logoer eller navngivne kunstnere. (Gælder kun varianten med egen opgave.)
- Hint 1: Gå de tre forbud igennem: person, logo, kunstner.
- Hint 2: Alle tre er med i prompten. Og der står ikke, hvilket format billedet skal have.
- Hint 3 (eksempel på god løsning): "Ud: Mette, fordi hun er en rigtig person. Vestvinds logo, fordi det er deres varemærke. Den navngivne illustrator. Mangler: format, og stilen skal beskrives med egne ord. Min egen: En enkel tegning af en lagerhal med paller og en gaffeltruck, uden mennesker, i blå og grå, bredt format til en præsentation."
- Facit (kun lette typer): Ud: direktøren som genkendelig person, fragtpartnerens logo og den navngivne kunstners stil. Mangler: format, og stilen beskrevet med egne ord. Til LinkedIn skal billedet desuden mærkes, hvis det kan forveksles med et ægte foto.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Der mangler, hvilke farver det skal have."

## Miwas afrunding
Så har du styr på reglerne. I næste modul bruger du det hele på de to opgaver, alle har: mails og møder.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvilke værktøjer der kan lave billeder på hvilket abonnement, og reglerne om mærkning af AI-indhold.
- Kilde til fakta: Beskrivelsen af `core-image-01` i `content/curriculum.md` og `core-policy-01` (billedet af pakkerne). Reglerne om ophavsret, varemærker og markedsføring er ikke slået op: TJEK hos jurist.
