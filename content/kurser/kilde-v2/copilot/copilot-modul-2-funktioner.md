# Copilot · Modul 2: Funktioner

*De værktøjer, der gør Copilot til mere end en chat.*

Modulets job: Brugeren kender de fem værktøjer, resten af forløbet bygger på. Skrevet 15. december 2026 efter `specifikationer/copilot.md`, `pensumkort-data.json`, `formatregler.md` og lektionsskabelonen. Intet i modulet er prøvet i en rigtig Copilot-konto. Fakta om notesbøger er fra Microsofts hjælpesider, set 14. december 2026; resten står som TJEK.

## Overblik

| Lektion | Måltype | Format | Hjælp | Licens | Tid |
| --- | --- | --- | --- | --- | --- |
| 2.1 Vælg hurtigt eller grundigt svar | Betjening | Tekst → Klik selv → Quiz | Vist | Nej (TJEK) | 6 min. |
| 2.2 Gem dine bedste prompts | Betjening | Tekst → Klik selv → Quiz | Vist | Nej | 6 min. |
| 2.3 Saml et projekt i en notesbog | Betjening + skrivning | Video → Klik selv → Tekstfelt → Quiz | Vist (kæde: Notesbøger) | Delvist | 10 min. |
| 2.4 Brug en færdighed | Betjening | Video → Klik selv → Quiz | Vist | TJEK | 6 min. |
| 2.5 Planlæg opgaver, der kører selv | Betjening | Tekst → Klik selv → Quiz | Vist | Ja | 7 min. |

Quizzen til hver lektion ligger i `kilde-v2/quiz/copilot-modul-2.json`.

## Afvigelser og spørgsmål

1. **2.4 er ikke færdig.** Specifikationen siger: "Skriv ikke lektionen, før det er tjekket." Hvor færdighederne ligger, hvordan man slår dem til, og hvilken licens de kræver, er ikke set i en konto. Lektionen har hoveddata, Miwas tekster, en SE-tekst om det, der ikke afhænger af knapperne, og quizzen. Videomanuskript og klik selv venter på tjekket.
2. **2.5 bruger kilden "Leveringsdata",** som specifikationen nævner. Den findes ikke i `content/sandbox-world/`. Den står som ny fil under lektionen.
3. **2.3 kæden Notesbøger** fortsætter i Del en notesbog med teamet i modulet Samarbejde, ikke i dette modul. Teaseren peger derhen.

---

# Lektion 2.1: Vælg hurtigt eller grundigt svar

- id: copilot-2-1
- Modul: 2 · Funktioner
- Niveau: 2
- Læringsmål (én sætning): Du kan vælge, om Copilot skal svare med det samme eller tænke sig om.
- Rytme: kort
- Måltype: Betjening
- Hjælp: Vist
- Kæde: ingen
- Licens: Nej. TJEK
- Plankrav hos Microsoft: Copilot Chat på arbejdskontoen (TJEK: hvilke valg brugere uden licens har).
- Status hos Microsoft: Ikke prøvet i en konto. TJEK: hvad valget mellem hurtigt og grundigt svar hedder i Copilot på dansk, og hvilke valg brugere uden licens har.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, Copilot kan svare med det samme, eller den kan tænke sig om først. Vælger du rigtigt, får du et godt svar til {opgave_1} uden at vente for længe. Det tager cirka seks minutter.
- Fallback: Copilot kan svare med det samme, eller den kan tænke sig om først. Vælger du rigtigt, får du et godt svar uden at vente for længe. Det tager cirka seks minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Du kan selv vælge, om Copilot skal svare hurtigt eller grundigt. Et grundigt svar betyder, at Copilot tænker sig om, før den svarer.

  Valget er til, at du får det svar, opgaven kræver. Det enkle får du med det samme, og det svære får den tid, det skal have.

  **Hurtigt eller grundigt?**

  - **Hurtigt svar** er til det enkle: omskriv en sætning, ret en stavefejl, giv tre forslag til en emnelinje.
  - **Grundigt svar** er til det, du selv ville bruge tid på: sammenlign to tilbud, find fejl i en plan, regn noget igennem, læs et langt dokument.

  **En tommelfingerregel.** Kunne en dygtig kollega svare uden at tænke sig om? Så vælg hurtigt. Ville kollegaen bede om ti minutter? Så vælg grundigt.

  **Du venter længere på det grundige svar.** Til gengæld er det mere gennemarbejdet.

  **Får du et tyndt svar på en svær opgave,** så prøv igen med grundigt svar, før du skriver prompten om. Hvordan du følger op på et svar, lærte du i Gør et middelmådigt svar godt.

  Hvad valget hedder, og hvor det ligger, kan skifte, når Microsoft opdaterer. Led efter ordet for et grundigt svar. (TJEK: navnet på dansk)
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: tom chat i øvelseskopien med en opgave, der står klar ("Sammenlign de to tilbud fra fragtpartnerne, og anbefal ét"), valget mellem hurtigt og grundigt svar (TJEK: placering), et hurtigt svar og et grundigt svar på samme opgave (skrevet på forhånd).
- Miwas indledning: Du skal se forskellen selv. Samme opgave, to slags svar.
- Trin:
  1. instruktion: Opgaven står klar: to tilbud fra fragtpartnere skal sammenlignes. Send den, som den er, med hurtigt svar. | mål: Send | kvittering: Det gik hurtigt. Læs svaret. Det er kort og anbefaler uden at vise hvorfor. | fejlklik: Valget af svar: Ikke endnu. Send først med hurtigt svar. | hint: Send lyser op
  2. instruktion: Start en ny chat, så du kan prøve igen. | mål: Ny chat | kvittering: Opgaven står klar igen. | fejlklik: Skrivefeltet: Start en ny chat først, så svarene ikke blander sig. | hint: Ny chat lyser op
  3. instruktion: Bed nu Copilot tænke sig om, før den svarer. | mål: Valget af svar → Grundigt svar (TJEK: navnet) | kvittering: Grundigt svar er valgt. | fejlklik: Send: Du sendte uden at vælge grundigt svar. Prøv igen. | hint: Valget af svar lyser op
  4. instruktion: Send opgaven, og se forskellen. | mål: Send | kvittering: Det tog længere. Svaret sammenligner pris, levering og vilkår hver for sig og siger, hvorfor det anbefaler det ene. | fejlklik: ingen | hint: Send lyser op
- Miwas afrunding: Samme opgave, to svar. Nu ved du, hvornår du skal bede Copilot tænke sig om.

## Miwas afrunding
Hurtigt til det enkle, grundigt til det, du selv ville bruge tid på. Næste gang gemmer du de prompts, du bruger igen og igen.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnet på valget og hvilke valg der findes med og uden licens.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 2.1. Forbillede: ChatGPT-lektionen "Vælg hurtigt eller grundigt svar". Casen bruger `content/sandbox-world/files/fragtpartnere-oversigt.csv`. Ikke prøvet i en konto.

---

# Lektion 2.2: Gem dine bedste prompts

- id: copilot-2-2
- Modul: 2 · Funktioner
- Niveau: 2
- Læringsmål (én sætning): Du kan gemme en prompt i Copilot, finde den igen og dele den.
- Rytme: kort
- Måltype: Betjening
- Hjælp: Vist
- Kæde: ingen
- Licens: Nej
- Plankrav hos Microsoft: Copilot Chat på arbejdskontoen (TJEK: om deling kræver licens).
- Status hos Microsoft: Ikke prøvet i en konto. TJEK: hvad funktionen hedder på dansk (PDF'en kalder den Prompt Gallery), hvor de gemte prompts ligger, om deling kræver licens, og hvem der kan se en delt prompt.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, har du skrevet en prompt til {opgave_1}, der virker, så skal du ikke skrive den forfra næste gang. Nu gemmer du den i Copilot. Det tager cirka seks minutter.
- Fallback: Har du skrevet en prompt, der virker, så skal du ikke skrive den forfra næste gang. Nu gemmer du den i Copilot. Det tager cirka seks minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Copilot har et sted, hvor du kan gemme dine prompts. Du gemmer dem én gang og henter dem frem, når du skal bruge dem igen.

  Det er til de prompts, du bruger tit: ugens status, svar på en bestemt slags mail, en fast opsummering. Du sparer tid, og du starter fra noget, der har virket før.

  **Sådan gør du**

  - **Gem en prompt.** Find en prompt, der gav et godt svar, og gem den.
  - **Find den igen.** Åbn dine gemte prompts, og vælg den, du skal bruge.
  - **Brug den.** Hent den frem, ret det, der er anderledes i dag, og send.

  **Del den med teamet**

  En prompt, der virker for dig, virker ofte også for dine kolleger. Du kan dele den, så de ikke skal starte forfra. (TJEK: om deling kræver licens)

  **Fjern kundenavne og tal, før du deler.** En prompt, du deler, kan blive læst af andre. Skriv "[kunde]" eller "[beløb]" i stedet.

  Hvordan du gør en prompt til en skabelon med felter, der skal udfyldes, lærte du i Gem dine bedste prompts som skabeloner.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: historikken i øvelseskopien med chatten "Ugestatus til drift", prompten i chatten med en knap til at gemme, stedet med gemte prompts (TJEK: navnet), en ny chat.
- Miwas indledning: Kim skriver den samme ugestatus hver fredag. Gem prompten, og brug den igen.
- Trin:
  1. instruktion: Åbn chatten "Ugestatus til drift", og find den prompt, Kim skrev. | mål: Kims prompt i chatten "Ugestatus til drift" | kvittering: Det er den. Den gav et godt svar sidste fredag. | fejlklik: Copilots svar: Det er svaret. Du skal gemme det, Kim skrev. | hint: Prompten lyser op
  2. instruktion: Gem prompten. | mål: Gem prompt (TJEK: navn og placering) | kvittering: Gemt. Nu ligger den sammen med dine andre gemte prompts. | fejlklik: Kopiér: Så har du den kun, til du kopierer noget andet. Gem den i Copilot. | hint: Gem prompt lyser op
  3. instruktion: Det er fredag igen. Åbn dine gemte prompts. | mål: Gemte prompts (TJEK: navnet) | kvittering: Her er alle dine gemte prompts. | fejlklik: Historikken: Den viser gamle chats. Du leder efter dine gemte prompts. | hint: Gemte prompts lyser op
  4. instruktion: Brug prompten om ugestatus i en ny chat. | mål: "Ugestatus til drift" → Brug | kvittering: Prompten står i skrivefeltet. Ret ugenummeret, og send. | fejlklik: En anden prompt: Den handler om noget andet. Find ugestatus. | hint: Prompten om ugestatus lyser op
- Miwas afrunding: Nu skal Kim ikke skrive ugestatus forfra hver fredag.

## Miwas afrunding
Gem det, der virker, og del det, når navne og tal er fjernet. Næste gang samler du filerne til et projekt i en notesbog.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Funktionens navn (Prompt Gallery i PDF'en), hvor den ligger, og om deling kræver licens.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 2.2. Ikke prøvet i en konto.

---

# Lektion 2.3: Saml et projekt i en notesbog

- id: copilot-2-3
- Modul: 2 · Funktioner
- Niveau: 2
- Læringsmål (én sætning): Du kan oprette en notesbog, lægge kilder i den og stille spørgsmål på tværs af dem.
- Rytme: dobbelt øvelse
- Måltype: Betjening + skrivning
- Hjælp: Vist
- Kæde: Notesbøger
- Licens: Delvist
- Plankrav hos Microsoft: Delvist. Notesbøger findes både med og uden tilkøbslicens. Kontoen skal have SharePoint eller OneDrive. Uden licens op til 50 kilder og ingen mails, Teams-møder og SharePoint-sider som kilder. Med licens over 300 kilder.
- Status hos Microsoft: Fakta fra Microsofts hjælpesider, set 14. december 2026. Ikke prøvet i en konto. TJEK: knapnavnene (Notesbøger, ny notesbog, tilføj kilder) og hvor man giver notesbogen egne instruktioner.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, bruger du de samme filer, hver gang du arbejder med {opgave_2}? Så saml dem i en notesbog, så svarer Copilot kun ud fra dem. Det tager cirka ti minutter.
- Fallback: Bruger du de samme filer, hver gang du arbejder med en bestemt opgave? Så saml dem i en notesbog, så svarer Copilot kun ud fra dem. Det tager cirka ti minutter.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): En notesbog er en mappe til ét projekt. Du lægger dine kilder i den, og Copilot svarer kun ud fra det, du har lagt ind.

  Den er til opgaver, der kommer igen og bruger de samme filer. Så skal du ikke vedhæfte dem hver gang, og svaret bygger på jeres egne papirer.

  **Sådan bruger du den**

  - **Opret en notesbog** til ét projekt, og giv den et navn, der siger, hvad den er til.
  - **Læg kilder ind,** fx kontrakter, referater og vejledninger, der hører til projektet.
  - **Stil spørgsmål på tværs.** Copilot finder svaret i alle kilderne på én gang.
  - **Giv den egne instruktioner,** hvis notesbogen skal svare på en bestemt måde.

  **Notesbog eller almindelig chat?**

  - **Notesbog:** Opgaven kommer igen, og du bruger de samme filer.
  - **Chat:** Et enkelt spørgsmål, der er klaret i dag.

  **Med og uden licens**

  | | Uden licens | Med licens |
  | --- | --- | --- |
  | Notesbøger | Ja | Ja |
  | Antal kilder | Op til 50 | Over 300 |
  | Mails, Teams-møder og SharePoint-sider som kilder | Nej | Ja |

  Din konto skal have OneDrive eller SharePoint, før du kan oprette en notesbog.

  Læg kun kilder ind, notesbogen har brug for. Hvad du må dele med Copilot, står i Se, hvad Copilot har adgang til.
- Video, titel: Saml et projekt i en notesbog
- Video, længde: 1:50
- Video, manuskript: Bygget af de samme skærme som klik selv-øvelsen.
  1. Skærm: Kim med tre chats om klager, hvor den samme kontrakt er vedhæftet hver gang. Speak: "Kim får tit klager. Hver gang vedhæfter Kim de samme filer. Det kan gøres smartere."
  2. Skærm: Notesbøger åbnes, og en ny notesbog oprettes. Speak: "En notesbog er en mappe til ét projekt. Her laver Kim en til klagesager."
  3. Skærm: navnet "Klagesager, kundeservice" skrives. Speak: "Giv den et navn, der siger, hvad den er til."
  4. Skærm: tre filer lægges ind: Standardkontrakt 3PL, FAQ kundeservice og Tone of voice Nordlys. Speak: "Læg de kilder ind, der hører til: kontrakten, kundeservicens FAQ og toneguiden."
  5. Skærm: spørgsmålet "En kunde klager over et returgebyr. Hvad siger kontrakten, og hvordan skal vi svare?" og et svar, der henviser til både kontrakten og toneguiden. Speak: "Nu svarer Copilot ud fra alle tre på én gang. Reglen fra kontrakten og tonen fra toneguiden."
  6. Skærm: notesbogens egne instruktioner. Speak: "Notesbogen kan også have sine egne instruktioner, fx at svarene altid skal være korte."
  7. Skærm: notesbogen i listen. Speak: "Næste klage starter Kim bare her. Filerne ligger klar."
  8. Teaser (8 sek.). Skærm: notesbogen åben med en kollega, der kigger med over skulderen. Speak: "Kollegerne kunne også bruge den. Næste gang starter du her i notesbogen."

## KLIK SELV
- Skærme: Copilot i øvelseskopien med Notesbøger, knappen til en ny notesbog, et navnefelt med tre forslag, filvælgeren med Nordlys' filer, og en notesbog med et spørgsmål, der står klar.
- Miwas indledning: Nu laver du Kims notesbog til klagesager.
- Trin:
  1. instruktion: Åbn stedet, hvor dine notesbøger ligger. | mål: Notesbøger (TJEK: navn og placering) | kvittering: Her ligger notesbøgerne. Der er ingen endnu. | fejlklik: Historikken: Det er dine chats. Du leder efter notesbøgerne. | hint: Notesbøger lyser op
  2. instruktion: Opret en ny notesbog. | mål: Ny notesbog (TJEK: navnet) | kvittering: En tom notesbog. | fejlklik: Ny chat: Det er en almindelig chat. Du skal oprette en notesbog. | hint: Ny notesbog lyser op
  3. instruktion: Giv notesbogen et navn. Vælg det, der siger mest om, hvad den er til. | mål: "Klagesager, kundeservice" (de to andre forslag: "Notesbog 1" og "Kim") | kvittering: Godt navn. Du kan se, hvad den er til. | fejlklik: "Notesbog 1": Det siger ikke, hvad den er til. Om en måned ved du ikke, hvad der er i den. | hint: "Klagesager, kundeservice" lyser op
  4. instruktion: Læg de tre filer ind, der hører til klagesager. | mål: Standardkontrakt 3PL, FAQ kundeservice og Tone of voice Nordlys | kvittering: Tre kilder, der hører sammen. | fejlklik: Sikkerhedsprocedure truck: Den handler om lageret, ikke om klager. Vælg dem, kundeservice bruger. | hint: De tre filer lyser op
  5. instruktion: Spørgsmålet står klar: "En kunde klager over et returgebyr. Hvad siger kontrakten, og hvordan skal vi svare?" Send det. | mål: Send | kvittering: Copilot svarer ud fra både kontrakten og toneguiden. | fejlklik: ingen | hint: Send lyser op
- Miwas afrunding: Notesbogen er klar. Næste klage starter Kim her.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Tænk på {opgave_1}. Beskriv en notesbog til den: hvad den skal hedde, hvilke kilder der skal i, og to spørgsmål, du vil stille den. Skriv filernes navne, ikke deres indhold, og ingen kundenavne.
- Opgave, egen opgave (fallback): Tænk på en opgave, der kommer igen og bruger de samme filer. Beskriv en notesbog til den: hvad den skal hedde, hvilke kilder der skal i, og to spørgsmål, du vil stille den. Skriv filernes navne, ikke deres indhold, og ingen kundenavne.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Bølgegrøn Kaffe klager igen, og Kim vil have en notesbog til klagerne fra den kunde. Beskriv notesbogen: navn, kilder og to spørgsmål. Brug Nordlys' filer.
- Opgave, rollevariant salg: Beskriv en notesbog til dine tilbud: hvad den skal hedde, hvilke kilder der skal i (fx prisliste og standardvilkår), og to spørgsmål, du vil stille den. Ingen kundenavne.
- Opgave, rollevariant marketing: Beskriv en notesbog til jeres nyhedsbrev: hvad den skal hedde, hvilke kilder der skal i (fx toneguide og tidligere udgaver), og to spørgsmål, du vil stille den. Ingen kundenavne.
- Opgave, rollevariant økonomi: Beskriv en notesbog til månedsafslutningen: hvad den skal hedde, hvilke kilder der skal i (fx budget og vejledninger), og to spørgsmål, du vil stille den. Ingen lønoplysninger.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Nordlys' filer i `content/sandbox-world/files/` vises som liste til casen.
- Kriterier:
  1. id: navn | beskrivelse: Navnet siger, hvad notesbogen er til.
  2. id: kilder | beskrivelse: Nævner mindst to kilder, der hører sammen om samme opgave.
  3. id: spoergsmaal | beskrivelse: Spørgsmålene kan besvares ud fra de kilder, der er nævnt.
  4. id: ingen_persondata | beskrivelse: Nævner ingen kilder med persondata, som opgaven ikke har brug for.
- Hint 1: Hvilke filer åbner du, hver gang du arbejder med opgaven?
- Hint 2: Skriv tre ting: et navn, der siger, hvad den er til, to eller tre filer, og to spørgsmål, du ved, svaret på står i filerne.
- Hint 3 (eksempel på god løsning): "Navn: Klager fra Bølgegrøn Kaffe. Kilder: Standardkontrakt 3PL, FAQ kundeservice og Tone of voice Nordlys. Spørgsmål 1: Hvad siger kontrakten om returgebyr, og hvornår er det gratis? Spørgsmål 2: Hvordan skriver vi et svar på en klage i vores tone?"
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Notesbog 1 med alle mine filer. Spørgsmål: Hvad skal jeg gøre?"

## Alternativ uden licens
- Øvelse: Den samme. Notesbøger findes også uden licens, op til 50 kilder.
- Miwa siger: Uden licens kan du ikke bruge mails, Teams-møder og SharePoint-sider som kilder. Filer kan du godt.

## Miwas afrunding
Nu har du et sted, hvor projektets filer ligger klar. Senere i forløbet deler du en notesbog med teamet. Næste gang ser du på færdigheder.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Grænserne på 50 og over 300 kilder, hvilke kildetyper der kræver licens, og kravet om OneDrive eller SharePoint. Knapnavnene er ikke set.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 2.3: Microsofts hjælpesider om notesbøger, set 14. december 2026. Ordet "notesbog" fra Microsofts danske produktside. Ikke prøvet i en konto.

---

# Lektion 2.4: Brug en færdighed

- id: copilot-2-4
- Modul: 2 · Funktioner
- Niveau: 2
- Læringsmål (én sætning): Du kan finde en færdighed i Copilot, slå den til og bruge den.
- Rytme: kort
- Måltype: Betjening
- Hjælp: Vist
- Kæde: ingen
- Licens: TJEK
- Plankrav hos Microsoft: TJEK. Ukendt, om færdigheder kræver licens.
- Status hos Microsoft: Venter. Specifikationen siger: Skriv ikke lektionen, før færdighederne er set i en rigtig konto. TJEK, alt: hvor færdighederne ligger, hvordan man slår dem til, hvordan man ser, at Copilot bruger en, om brugeren selv kan lave dem, og hvilken licens de kræver. At de hedder færdigheder på dansk, er oplyst af Nicholas 14. december 2026.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, en færdighed får Copilot til at løse en opgave i faste trin, hver gang. Nu finder du en og bruger den. Det tager cirka seks minutter.
- Fallback: En færdighed får Copilot til at løse en opgave i faste trin, hver gang. Nu finder du en og bruger den. Det tager cirka seks minutter.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): En færdighed er en fast fremgangsmåde, som Copilot kan bruge. Når den er slået til, løser Copilot opgaven i de samme trin hver gang.

  Den er til opgaver, der skal laves på samme måde hver gang. Så afhænger resultatet ikke af, hvordan du lige skrev prompten i dag.

  I ChatGPT og Claude hedder det en skill.

  **Sådan bruger du en færdighed**

  - **Find den** blandt Copilots færdigheder. (TJEK: hvor de ligger)
  - **Slå den til.** (TJEK: hvordan)
  - **Giv Copilot opgaven,** som du plejer.
  - **Se, at den er i brug.** Copilot viser, når den bruger en færdighed. (TJEK: hvordan det ses)

  Hvad en færdighed er, og hvornår det kan betale sig at lave en, lærte du i Forstå, hvad en skill er.
- Video, titel: Brug en færdighed
- Video, længde: 1:20
- Video, manuskript: Venter. Skrives, når færdighederne er set i en rigtig konto. Videoen skal vise en færdighed, der bliver valgt og løser en opgave i faste trin.

## KLIK SELV
- Skærme: Venter på tjekket.
- Miwas indledning: Venter.
- Trin: Venter. Trinnene kan først skrives, når færdighederne er set i en rigtig konto.
- Miwas afrunding: Venter.

## Miwas afrunding
Nu ved du, hvordan Copilot løser en opgave på samme måde hver gang. Næste gang sætter du en opgave op, der kører af sig selv.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Det hele. Funktionen er ikke set i en konto.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 2.4. Nicholas, 14. december 2026: at det hedder færdigheder på dansk. Ifølge specifikationens rækkefølge skrives lektionen færdig til sidst.

---

# Lektion 2.5: Planlæg opgaver, der kører selv

- id: copilot-2-5
- Modul: 2 · Funktioner
- Niveau: 2
- Læringsmål (én sætning): Du kan sætte en fast opgave op, der kører på et tidspunkt.
- Rytme: kort
- Måltype: Betjening
- Hjælp: Vist
- Kæde: ingen
- Licens: Ja
- Plankrav hos Microsoft: Kræver tilkøbslicens. Uden licens laves klik selv i øvelseskopien.
- Status hos Microsoft: Fra PDF'ens tjek 14. december 2026: Funktionen hed tidligere planlagte prompts og styres nu i Task Hub. Den kræver licens. Ikke prøvet i en konto. TJEK: hvad Task Hub hedder på dansk, hvor mange planlagte opgaver man må have, og knapnavnene.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, er der noget i {opgave_1}, du laver på samme tid hver uge? Så kan Copilot gøre det af sig selv. Det tager cirka syv minutter.
- Fallback: Er der noget, du laver på samme tid hver uge? Så kan Copilot gøre det af sig selv. Det tager cirka syv minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En planlagt opgave er en prompt, der kører af sig selv på et tidspunkt, du vælger. Copilot laver opgaven og lægger resultatet klar.

  Den er til det, der kommer igen: en status hver mandag, et overblik over ugens møder, en opsummering af nye klager. Du får resultatet uden at skulle huske at bede om det.

  **Fortæl fire ting**

  - **Hvornår:** fx hver mandag kl. 8.
  - **Hvad den skal lave, og i hvilket format:** fx "en status på fem punkter".
  - **Hvad den skal bygge på:** de filer eller mails, svaret skal komme fra.
  - **Hvem der får resultatet.**

  **Lad resultatet gå til dig selv først.** Så kan du se, om det er godt nok, før andre får det.

  **Ryd op en gang om måneden.** Kig dine planlagte opgaver igennem, og slet dem, du ikke bruger. En opgave, ingen læser, er spild.

  Du finder dine planlagte opgaver i én oversigt. (TJEK: hvad den hedder på dansk)

  Funktionen kræver licens. Har du ikke licens, kan du stadig øve dig i øvelseskopien.

  Hvordan du skriver en prompt, der er præcis nok, lærte du i Skriv din første gode prompt.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: oversigten over planlagte opgaver i øvelseskopien (tom), formularen til en ny opgave med valg af tidspunkt, tre færdige beskrivelser og valg af kilde, og en bekræftelse. Kilden Leveringsdata findes i øvelseskopien.
- Miwas indledning: Kim vil have en status over forsinkede leveringer hver mandag morgen. Sæt den op.
- Trin:
  1. instruktion: Åbn oversigten over dine planlagte opgaver. | mål: Oversigten over planlagte opgaver (TJEK: navnet, Task Hub på dansk) | kvittering: Her ligger dine planlagte opgaver. Der er ingen endnu. | fejlklik: Historikken: Det er dine gamle chats. Du leder efter opgaver, der kører af sig selv. | hint: Oversigten lyser op
  2. instruktion: Opret en ny planlagt opgave. | mål: Ny opgave (TJEK: navnet) | kvittering: En ny opgave. Først skal den vide hvornår. | fejlklik: Ny chat: Det er en almindelig chat. Du skal oprette en opgave, der kører af sig selv. | hint: Ny opgave lyser op
  3. instruktion: Vælg, at den skal køre hver mandag kl. 8. | mål: Hver uge → mandag → 08:00 | kvittering: Den kører hver mandag kl. 8. | fejlklik: Hver dag: Så kører den også i weekenden. Kim skal bruge den om mandagen. | hint: Mandag lyser op
  4. instruktion: Vælg den beskrivelse, der er præcis nok. | mål: "Lav en status over sidste uges forsinkede leveringer: antal, de tre kunder med flest forsinkelser og årsagen, hvis den står i data. Fem punkter. Send den til mig." (de to andre forslag: "Lav en status." og "Fortæl mig alt om vores leveringer.") | kvittering: Den siger, hvad der skal med, i hvilket format, og hvem der får den. | fejlklik: "Lav en status.": Copilot ved ikke, hvad statussen skal handle om. Vælg den, der siger hvad, hvordan og til hvem. | hint: Den præcise beskrivelse lyser op
  5. instruktion: Vælg, hvad den skal bygge på. | mål: Leveringsdata | kvittering: Nu bygger statussen på leveringsdata og ikke på et gæt. | fejlklik: Prisliste 2026: Priserne siger ikke noget om forsinkelser. Vælg leveringsdata. | hint: Leveringsdata lyser op
  6. instruktion: Gem opgaven. | mål: Gem | kvittering: Gemt. Første status kommer mandag kl. 8, og den går til dig. | fejlklik: Annuller: Så forsvinder det, du har sat op. | hint: Gem lyser op
- Miwas afrunding: Nu kommer statussen af sig selv hver mandag. Husk at rydde op en gang om måneden.

## Alternativ uden licens
- Øvelse: Samme klik selv i øvelseskopien.
- Miwa siger: Planlagte opgaver kræver licens, så du kan ikke sætte dem op i din egen Copilot. Har I brug for funktionen, så tal med IT.

## Miwas afrunding
Hvornår, hvad, hvad den bygger på, og hvem der får det. Det var modulet om Copilots funktioner. Næste modul handler om præsentationer og billeder.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnet Task Hub og den danske oversættelse, hvor mange planlagte opgaver man må have, og licenskravet.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 2.5, "Fakta fra PDF'ens tjek". Forbillede: ChatGPT-lektionen "Planlæg opgaver, der kører selv". Ikke prøvet i en konto.
- Ny fil: Leveringsdata for Nordlys (forsinkede leveringer pr. kunde og uge), så øvelseskopien har en kilde at vælge. Findes ikke i `content/sandbox-world/` i dag.
