# Copilot · Modul 1: Kom godt i gang

*Find rundt, og find ud af, hvilken Copilot du har.*

Modulet viser, hvor Copilot sidder, hvilken udgave brugeren har, hvor en opgave skal starte, hvordan man peger Copilot på sine egne filer, og hvorfor Copilot kan vise ting, man ikke vidste, man havde adgang til. Skrevet efter `lektionsskabelon.md` og `copilot-forloeb/struktur.md` (8. december 2026). Fakta om Copilot er kun det, strukturen siger. Resten er markeret TJEK.

Udkast skrevet af Claude 9. december 2026 efter strukturen. Ikke læst af Nicholas endnu.

## Overblik

| Lektion | Rytme | Øvelsestype | Tid |
| --- | --- | --- | --- |
| 1.1 Find rundt i Copilot | standard | fri opgave | 10 min. |
| 1.2 Find ud af, hvilken Copilot du har | kort | vælg den bedste | 7 min. |
| 1.3 Vælg det rigtige sted at starte | dobbelt øvelse | vælg den bedste + fri opgave | 10 min. |
| 1.4 Peg Copilot på dine egne filer | standard | ret prompten | 9 min. |
| 1.5 Forstå, hvad Copilot kan se | kort | hvad mangler? | 7 min. |

Regel 5 og 6 er overholdt: ingen rytme står tre gange i træk, og fire af fem lektioner har en let øvelsestype.

---

# Lektion 1.1: Find rundt i Copilot

- id: copilot-1-1
- Modul: 1 · Kom godt i gang
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan finde Copilot i appen og i programmerne, vælge mellem Arbejde og Web og arbejde videre i den samme samtale.
- Rytme: standard
- Plankrav hos Microsoft: Copilot Chat (ingen licens)
- Status hos Microsoft: Fra strukturen 8. december 2026, ikke prøvet i produktet. TJEK: fanernes danske navne og valget mellem Arbejde og Web.
- Anslået tid: 10 min.
- Opdateret: 9. december 2026

## Miwas indledning
- Med kontekst: Hej {fornavn}. Jeg hedder Miwa, og jeg er med hele vejen gennem Copilot. Først viser jeg dig, hvor tingene ligger, og så prøver du det på {opgave_1}. Det tager cirka ti minutter.
- Fallback: Hej. Jeg hedder Miwa, og jeg er med hele vejen gennem Copilot. Først viser jeg dig, hvor tingene ligger, og så prøver du det på en opgave fra dit arbejde. Det tager cirka ti minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Du møder Copilot to steder: i Copilot-appen og inde i de programmer, du bruger hver dag.

  - **Copilot-appen.** I menuen i siden ligger fanerne Chat, Søgning, Notesbøger, Agenter og Opret (TJEK: fanernes danske navne). Chat er der, du arbejder det meste af tiden. De andre faner kommer vi til senere i forløbet.
  - **Arbejde og Web.** I chatten vælger du, hvad Copilot skal svare ud fra (TJEK: hvor valget sidder, og hvad det hedder i dag). Med Web svarer Copilot ud fra nettet og det, du selv lægger ind. Med Arbejde kan Copilot også bruge dine mails, møder, chats og filer. Det kræver en licens, og det ser vi på i næste lektion.
  - **Programmerne.** Copilot sidder også i Word, Excel, PowerPoint, Outlook og Teams, typisk som et panel ved siden af det, du arbejder på (TJEK: hvordan man åbner panelet efter det nye udseende fra oktober). Du finder den også i Edge, Windows, OneNote og på telefonen. Det er den samme Copilot.

  I en samtale kan Copilot se alt, hvad I har skrevet. Skal svaret justeres, skriver du videre i samme samtale. Skifter du emne, starter du en ny.

  Knapperne flytter sig, når Microsoft opdaterer. Navnene skifter sjældnere, så led efter navnet og ikke efter stedet.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Du nævnte {opgave_1}. Bed Copilot om tre forslag til, hvordan den kan hjælpe dig med den. Vælg det forslag, der lyder bedst, og bed Copilot uddybe det i samme samtale. Fjern navne og tal, før du skriver.
- Opgave, egen opgave (fallback): Tænk på en opgave, du bruger meget tid på. Bed Copilot om tre forslag til, hvordan den kan hjælpe dig med den. Vælg det forslag, der lyder bedst, og bed Copilot uddybe det i samme samtale. Fjern navne og tal, før du skriver.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Du er Kim Lund hos Nordlys Logistik ApS. Kunden Bølgegrøn Kaffe har klaget over forsinkede leveringer. Bed Copilot om tre forslag til, hvordan den kan hjælpe dig med klagen. Vælg det bedste, og bed Copilot uddybe det i samme samtale.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): intet. TJEK: om øvemiljøet viser valget mellem Arbejde og Web. Hvis ja, tilføjes "vælg Web" som første trin.
- Kriterier:
  1. id: konkret_opgave | beskrivelse: Beskriver en konkret arbejdsopgave og ikke kun et emne.
  2. id: samme_samtale | beskrivelse: Følger op mindst én gang i samme samtale i stedet for at starte forfra.
  3. id: brugbart | beskrivelse: Samtalen ender med mindst ét forslag, brugeren kan prøve af uden større omskrivning.
- Hint 1: Hvad laver du helt konkret, når du sidder med opgaven? Skriv det, som du ville sige det til en ny kollega.
- Hint 2: Når du har fået de tre forslag, skal du ikke starte en ny samtale. Skriv bare "Uddyb nummer to".
- Hint 3 (eksempel på god løsning): Første besked: "Jeg arbejder i kundeservice og bruger meget tid på at svare på klager over forsinkede leveringer. Giv mig tre konkrete forslag til, hvordan du kan hjælpe mig med det." Anden besked i samme samtale: "Uddyb nummer to, og vis et eksempel."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: Én besked: "Hvad kan du?" Ingen opfølgning.

## Miwas afrunding
Nu ved du, hvor Copilot sidder, og at du kan blive i samme samtale. Næste skridt er at finde ud af, hvilken Copilot du har.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Fanernes navne i appen, valget mellem Arbejde og Web, og hvor Copilot åbnes i programmerne. Word, Excel og PowerPoint har fået nyt udseende siden oktober 2026.
- Kilde til fakta: `copilot-forloeb/struktur.md`, afsnittet "Det, der er anderledes ved Copilot" og rækken for 1.1 (8. december 2026). Ikke prøvet i produktet.

---

# Lektion 1.2: Find ud af, hvilken Copilot du har

- id: copilot-1-2
- Modul: 1 · Kom godt i gang
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan skelne Copilot Chat fra Microsoft 365 Copilot og afgøre, hvilke opgaver der kræver licens.
- Rytme: kort
- Plankrav hos Microsoft: Copilot Chat (ingen licens)
- Status hos Microsoft: Tjekket mod Microsofts supportside 8. december 2026 (ifølge strukturen). TJEK: hvordan brugeren selv ser, om de har licens.
- Anslået tid: 7 min.
- Opdateret: 9. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, der findes to slags Copilot på arbejdet, og de kan ikke det samme. Når du ved, hvilken du har, ved du også, hvilke lektioner du kan tage fuldt ud.
- Fallback: Der findes to slags Copilot på arbejdet, og de kan ikke det samme. Når du ved, hvilken du har, ved du også, hvilke lektioner du kan tage fuldt ud.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): På arbejdet findes Copilot i to udgaver.

  - **Copilot Chat.** Følger med Microsoft 365 uden ekstra betaling. Den kan bruge nettet og de filer, du selv lægger ind i samtalen.
  - **Microsoft 365 Copilot.** Kræver en licens, som virksomheden betaler for. Så kan Copilot også bruge dine møder, mails, chats og filer.

  Forskellen er altså, hvad Copilot kan se. Begge kan skrive, opsummere og give idéer. Kun den med licens kan svare på "Hvad skal jeg svare på i min indbakke?" eller "Hvad blev besluttet på mødet i går?".

  Sådan finder du ud af, hvad du har:

  - **Spørg IT eller din leder.** Det er den sikreste vej.
  - **Prøv selv.** Vælg Arbejde, og bed Copilot opsummere dine mails fra i går. Kan den det, har du licens. TJEK: om der er et sted i appen, der viser det direkte.

  Der findes også en privat Copilot, som man bruger med sin private Microsoft-konto. Den er noget tredje og hører ikke hjemme på arbejdet. Log altid ind med din arbejdskonto, når opgaven har med arbejdet at gøre.

  Hver lektion i forløbet siger, om den kræver licens. Har du kun Copilot Chat, kan du tage det meste af dette modul og bruge resten til at se, hvad en licens ville give jer.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Forestil dig, at du kun har Copilot Chat. Hvilken af de tre opgaver kan du løse, og hvorfor? Skriv bagefter, hvilken Copilot du tror, du selv har til {opgave_1}, og hvordan du vil tjekke det.
- Opgave, egen opgave (fallback): Forestil dig, at du kun har Copilot Chat. Hvilken af de tre opgaver kan du løse, og hvorfor? Skriv bagefter, hvilken Copilot du tror, du selv har, og hvordan du vil tjekke det.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim Lund hos Nordlys Logistik ApS har kun Copilot Chat og arbejder på klagen fra Bølgegrøn Kaffe. Hvilken af de tre opgaver kan Kim løse, og hvorfor?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.):
  - A. "Opsummér de mails, kunden har sendt mig i denne uge, og sig, hvad jeg skal svare på."
  - B. "Her er kundens klage, som jeg har sat ind herunder. Foreslå tre ting, mit svar skal indeholde."
  - C. "Hvad blev der besluttet om kunden på teammødet i tirsdags?"
- Kriterier:
  1. id: valg | beskrivelse: Vælger en mulighed og siger tydeligt hvilken.
  2. id: begrundelse | beskrivelse: Begrunder valget med, hvad Copilot kan se uden licens, fx at teksten er lagt ind i samtalen, mens mails og møder kræver licens.
  3. id: egen_copilot | beskrivelse: Angiver, hvilken Copilot de tror, de har, og én måde at tjekke det på. (Gælder kun varianten med egen opgave.)
- Hint 1: Se på, hvor Copilot skal hente oplysningerne fra i hver opgave.
- Hint 2: Uden licens kan Copilot bruge nettet og det, du selv lægger ind. Hvilken opgave har alt, hvad der skal bruges, i selve prompten?
- Hint 3 (eksempel på god løsning): "B, fordi klagen står i prompten. A og C kræver, at Copilot kan se mails og møder, og det kræver licens. Jeg tror, jeg kun har Copilot Chat. Jeg spørger IT for at være sikker."
- Facit (kun lette typer): B. Teksten er lagt ind i samtalen, så Copilot Chat kan arbejde med den. A kræver adgang til mails, og C kræver adgang til møder. Begge dele kræver en Microsoft 365 Copilot-licens.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "A, fordi den er mest nyttig."

## Miwas afrunding
Nu ved du, hvad din Copilot kan se. Næste gang handler det om, hvor en opgave skal starte: i chatten, i programmet eller hos en agent.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnene Copilot Chat og Microsoft 365 Copilot, hvad der følger med uden licens, og hvordan man ser sin licens. Microsoft har forskellige regler for virksomheder over og under 2.000 brugere (se "Forbehold" i strukturen).
- Kilde til fakta: `copilot-forloeb/struktur.md`, "Det, der er anderledes ved Copilot" og rækken for 1.2. Microsofts prisside og supportside er læst 8. december 2026, men ikke prøvet i produktet.

---

# Lektion 1.3: Vælg det rigtige sted at starte

- id: copilot-1-3
- Modul: 1 · Kom godt i gang
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan afgøre, om en opgave skal starte i chatten, i et program eller hos en agent, og om den skal have et hurtigt eller et grundigt svar.
- Rytme: dobbelt øvelse
- Plankrav hos Microsoft: Copilot Chat. Modelvalg kræver licens (TJEK).
- Status hos Microsoft: Ny lektion efter gennemgangen af ti kurser 8. december 2026. TJEK: hvad valget mellem hurtigt og grundigt svar hedder, og hvem der kan vælge model.
- Anslået tid: 10 min.
- Opdateret: 9. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, Copilot sidder mange steder. Starter du det rigtige sted med {opgave_1}, sparer du både tid og omskrivning. Det tager cirka ti minutter.
- Fallback: Copilot sidder mange steder. Starter du det rigtige sted, sparer du både tid og omskrivning. Det tager cirka ti minutter.

## SE
- Type: video + opsummering
- Tekst eller opsummering (maks. 300 ord): En huskeregel med tre dele:

  - **Tænk i chatten.** Idéer, spørgsmål, et første udkast eller noget, du vil forstå. Chatten er hurtig, og du kan skrive frem og tilbage.
  - **Byg i programmet.** Skal det ende som et dokument, et regneark, en præsentation eller en mail, så start i Word, Excel, PowerPoint eller Outlook. Så lander resultatet dér, hvor du skal bruge det.
  - **Giv det store til en agent.** En agent er til opgaver i flere trin, fx research på tværs af mange kilder. Den bruger længere tid. Agenter kommer senere i forløbet.

  Inde i chatten kan du også vælge, hvor meget Copilot skal tænke. Et hurtigt svar er nok til at omskrive en sætning eller give tre idéer. Et grundigt svar er bedre, når noget skal sammenlignes, vejes eller regnes igennem. TJEK: hvad valget hedder i Copilot i dag.

  Med licens kan du også vælge model. Det behøver du sjældent. Start med standarden, og skift kun, hvis svaret ikke er godt nok. TJEK: om modelvalg kræver licens.

  En tommelfingerregel: Ville en kollega svare med det samme? Brug chatten og et hurtigt svar. Skal det ende som en fil? Start i programmet. Ville kollegaen bede om en dag? Så er det en opgave til en agent.
- Video, titel: Chat, program eller agent
- Video, længde: 1:40
- Video, manuskript: Forestil dig, at du har tre slags hjælp på kontoret.

  Den første er kollegaen ved kaffemaskinen. Du stiller et spørgsmål, du får et svar, og I taler videre. Det er chatten. Den er god til idéer, spørgsmål og et første udkast.

  Den anden er kollegaen, der sætter sig ved din skærm og arbejder i dit dokument. Det er Copilot inde i programmet. Skal det ende som et dokument, et regneark eller en mail, så start dér, hvor det skal ende.

  Den tredje er kollegaen, du giver en hel opgave og først hører fra igen, når den er løst. Det er en agent. Den er til det store, der tager flere trin, og du skal ikke bruge den til at rette en sætning.

  Der er én ting mere. Du kan bede Copilot svare hurtigt eller tænke sig om. Spørg dig selv: Ville en kollega svare med det samme, eller ville hun bede om ti minutter? Så ved du, hvad du skal vælge.

  Tænk i chatten. Byg i programmet. Giv det store til en agent.

## PRØV 1
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Tre opgaver skal løses: fem forslag til en emnelinje, et færdigt svarbrev til en kunde og en grundig gennemgang af, hvordan andre firmaer håndterer forsinkelser, med kilder. Her er tre måder at fordele dem på. Hvilken fordeling er bedst, og hvorfor? Skriv også, hvor du selv vil starte med {opgave_1}.
- Opgave, egen opgave (fallback): Tre opgaver skal løses: fem forslag til en emnelinje, et færdigt svarbrev til en kunde og en grundig gennemgang af, hvordan andre firmaer håndterer forsinkelser, med kilder. Her er tre måder at fordele dem på. Hvilken fordeling er bedst, og hvorfor? Skriv også, hvor du selv vil starte med din næste arbejdsopgave.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim Lund hos Nordlys Logistik ApS har tre opgaver i sagen om Bølgegrøn Kaffe: fem forslag til en emnelinje, det færdige svarbrev til kunden og en grundig gennemgang af, hvordan andre logistikfirmaer håndterer forsinkelser, med kilder. Hvilken fordeling er bedst, og hvorfor?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.):
  - A. Emnelinjerne hos en agent. Svarbrevet i chatten. Gennemgangen med kilder i Word.
  - B. Emnelinjerne i chatten. Svarbrevet i Word eller Outlook. Gennemgangen med kilder hos en agent.
  - C. Emnelinjerne, svarbrevet og gennemgangen i chatten med et hurtigt svar.
- Kriterier:
  1. id: valg | beskrivelse: Vælger en fordeling og siger tydeligt hvilken.
  2. id: begrundelse | beskrivelse: Begrunder valget med, hvad slags opgaver det er, fx at det korte hører til i chatten, det færdige i programmet og det store hos en agent.
  3. id: eget_sted | beskrivelse: Angiver, hvor de selv vil starte med en af deres egne opgaver. (Gælder kun varianten med egen opgave.)
- Hint 1: Hvilken af de tre opgaver ville du selv bruge længst tid på?
- Hint 2: Brug huskereglen: tænk i chatten, byg i programmet, giv det store til en agent.
- Hint 3 (eksempel på god løsning): "B. Emnelinjer er hurtige idéer, så chatten er nok. Svarbrevet skal ende som en mail, så det skal laves i Outlook. Gennemgangen kræver mange kilder og flere trin, så den passer til en agent. Mine ugerapporter vil jeg starte i Word."
- Facit (kun lette typer): B. A giver en lille opgave til en agent og lægger den store i Word. C kan klare emnelinjerne, men svarbrevet ender ikke i mailen, og gennemgangen bliver for tynd med et hurtigt svar.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "C, fordi chatten er nemmest."

## PRØV 2
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Tag en konkret opgave fra {opgave_2}. Skriv først, hvor du ville starte den, og om den skal have et hurtigt eller et grundigt svar. Tag så første skridt her i chatten, og arbejd videre med svaret mindst én gang. Fjern navne og tal, før du skriver.
- Opgave, egen opgave (fallback): Tag en konkret opgave fra dit arbejde. Skriv først, hvor du ville starte den, og om den skal have et hurtigt eller et grundigt svar. Tag så første skridt her i chatten, og arbejd videre med svaret mindst én gang. Fjern navne og tal, før du skriver.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim skal finde ud af, hvad Nordlys Logistik kan tilbyde Bølgegrøn Kaffe for at beholde kunden. Skriv først, hvor du ville starte, og om det skal have et hurtigt eller et grundigt svar. Tag så første skridt her i chatten, og arbejd videre med svaret mindst én gang.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): intet. TJEK: om øvemiljøet har et valg mellem hurtigt og grundigt svar. Hvis ikke, skriver brugeren bare, hvad de ville vælge.
- Kriterier:
  1. id: sted_begrundet | beskrivelse: Siger, hvor opgaven skal starte, og om den skal have et hurtigt eller grundigt svar, med en kort begrundelse.
  2. id: videre | beskrivelse: Arbejder videre med Copilots første svar mindst én gang i samme samtale.
  3. id: brugbart | beskrivelse: Samtalen ender med noget, brugeren kan tage med over i det næste skridt uden større omskrivning.
- Hint 1: Skal opgaven ende som en fil, eller skal du bare blive klogere først?
- Hint 2: Første skridt i chatten kan godt være en plan eller et udkast, som du bagefter tager med over i programmet.
- Hint 3 (eksempel på god løsning): "Det skal ende som en mail, så jeg ville bygge den i Outlook. Der er flere ting at veje, så jeg vil have et grundigt svar." Første prompt: "En fast kunde har klaget over to forsinkede leveringer og overvejer at skifte leverandør. Giv mig tre ting, vi kan tilbyde, og hvad hver koster os." Opfølgning: "Vælg den, der løser årsagen, og skriv tre punkter, mailen skal indeholde."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Chatten." Derefter én prompt uden opfølgning.

## Miwas afrunding
Tænk i chatten, byg i programmet, og giv det store til en agent. Næste gang lærer du at pege Copilot på dine egne filer, så svaret bygger på det, du ved.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnet på valget mellem hurtigt og grundigt svar, modelvalg og plankravet for det, og hvilke agenter der følger med. Videoen nævner ingen knapper og bør holde.
- Kilde til fakta: `copilot-forloeb/struktur.md`, rækken for 1.3 og afsnittet "Seks mønstre". Huskereglen er Mindforwards egen.

---

# Lektion 1.4: Peg Copilot på dine egne filer

- id: copilot-1-4
- Modul: 1 · Kom godt i gang
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan bygge en prompt på bestemte filer, mails eller møder og ved, hvad der virker uden licens.
- Rytme: standard
- Plankrav hos Microsoft: Microsoft 365 Copilot-licens for møder, mails og chats. Copilot Chat for filer, du selv lægger ind.
- Status hos Microsoft: Ny lektion efter gennemgangen af ti kurser 8. december 2026. TJEK: hvordan man henviser til en fil i prompten i dag.
- Anslået tid: 9 min.
- Opdateret: 9. december 2026

## Miwas indledning
- Med kontekst: {fornavn}, Copilot skriver bedre, når den ved, hvad den skal bygge på. Nu lærer du at pege den på de filer, du bruger til {opgave_1}.
- Fallback: Copilot skriver bedre, når den ved, hvad den skal bygge på. Nu lærer du at pege den på dine egne filer.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Spørger du Copilot om noget uden at sige, hvad den skal bygge på, gætter den. Peger du på en fil, bygger den på det, der står i filen. Svaret bliver mere præcist, og du kan tjekke det bagefter.

  Du kan pege på tre slags ting:

  - **En fil.** Fx en prisliste, en kontrakt eller et referat.
  - **En mail eller en mailtråd.**
  - **Et møde.** Fx referatet eller noterne fra et møde i Teams.

  Sådan gør du: Skriv i prompten, hvilken fil den skal bruge, og henvis til den. TJEK: hvordan man henviser til en fil, en mail eller et møde i prompten i dag, og hvad knappen til at lægge en fil ind hedder.

  En god prompt har fire dele: hvad du vil have, hvem det er til, hvilke kilder Copilot skal bygge på, og hvordan svaret skal se ud. Det meste kender du fra Forstå AI. Det nye her er kilden.

  Uden licens kan Copilot kun bruge de filer, du selv lægger ind i samtalen. Mails, møder og chats kræver en Microsoft 365 Copilot-licens.

  To gode vaner:

  - **Sig, hvad Copilot ikke skal bruge.** Fx "brug kun prislisten, ikke nettet".
  - **Tjek ét tal.** Find ét tal i svaret, og se, om det står i filen.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: ret prompten
- Opgave, egen opgave (med pladsholdere): Tænk på en tekst, du skal lave til {modtagere}. Ret prompten herunder, så den passer til din opgave og bygger på to af dine egne filer. Skriv filernes navne uden kundenavne og tal.
- Opgave, egen opgave (fallback): Tænk på en tekst, du skal lave til en kunde eller kollega. Ret prompten herunder, så den passer til din opgave og bygger på to af dine egne filer. Skriv filernes navne uden kundenavne og tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim Lund hos Nordlys Logistik ApS skal sende et nyt tilbud til Bølgegrøn Kaffe efter klagen. Kim har filerne "Prisliste 2026" og "Standardkontrakt 3PL". Ret prompten, så tilbuddet bygger på de to filer.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Svag prompt: "Skriv et tilbud."
- Kriterier:
  1. id: kilder | beskrivelse: Peger på mindst to bestemte filer, mails eller møder, som Copilot skal bygge på.
  2. id: maal_modtager | beskrivelse: Siger, hvem tilbuddet er til, og hvad det skal opnå.
  3. id: form | beskrivelse: Siger, hvordan svaret skal se ud, fx længde, opbygning eller tone.
  4. id: brugbart | beskrivelse: Svaret bygger på filerne og kan bruges uden større omskrivning.
- Hint 1: Hvad skal Copilot vide for at kunne skrive dit tilbud og ikke bare et tilbud?
- Hint 2: Skriv navnet på hver fil, og hvad Copilot skal hente fra den. Sig også, hvem tilbuddet er til.
- Hint 3 (eksempel på god løsning): "Skriv et tilbud til en fast kunde, der har klaget over forsinkede leveringer og overvejer at skifte. Brug priserne fra Prisliste 2026 og vilkårene fra Standardkontrakt 3PL. Brug ikke nettet. Målet er at beholde kunden. Højst én side, med pris, levering og vilkår som tre afsnit."
- Facit (kun lette typer): Prompten skal pege på de to filer og sige, hvad der skal hentes fra hver. Den skal sige, hvem tilbuddet er til, og hvad det skal opnå. Den skal sige noget om form eller længde. Gerne også, at Copilot kun skal bruge filerne.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Skriv et godt tilbud til Bølgegrøn Kaffe." Ingen filer nævnt.

## Miwas afrunding
Kilden er det, der gør Copilot anderledes end en almindelig chat. Til sidst i modulet ser vi på, hvad Copilot egentlig kan se, når du peger den på jeres filer.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvordan man henviser til en fil, en mail eller et møde, og hvad der virker uden licens. Promptmodellen med fire dele er Microsofts egen (mål, kontekst, kilde, forventning) og ændrer sig sjældent.
- Kilde til fakta: `copilot-forloeb/struktur.md`, rækken for 1.4 og "Tre ting, kurserne gør, som vi ikke gør". Filerne i casen findes i `content/sandbox-world/files.json` (f02 og f04).

---

# Lektion 1.5: Forstå, hvad Copilot kan se

- id: copilot-1-5
- Modul: 1 · Kom godt i gang
- Niveau: 1
- Læringsmål (én sætning): Brugeren ved, at Copilot ser det samme, som brugeren selv har adgang til, og kan handle rigtigt, når et svar viser noget, de ikke burde se.
- Rytme: kort
- Plankrav hos Microsoft: Microsoft 365 Copilot-licens
- Status hos Microsoft: Fra strukturen 8. december 2026. Følsomhedsmærkater nævnes med én sætning. TJEK: hvem brugeren skal kontakte, afhænger af virksomheden.
- Anslået tid: 7 min.
- Opdateret: 9. december 2026

## Miwas indledning
- Med kontekst: Sidste lektion i modulet, {fornavn}. Med licens kan Copilot søge i jeres filer. Nu ser vi på, hvad den kan finde, og hvad du gør, hvis den finder noget, du ikke burde se.
- Fallback: Sidste lektion i modulet. Med licens kan Copilot søge i jeres filer. Nu ser vi på, hvad den kan finde, og hvad du gør, hvis den finder noget, du ikke burde se.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Copilot ser det samme, som du selv har adgang til. Hverken mere eller mindre.

  Kan du åbne en fil, kan Copilot også bruge den i et svar. Det gælder også filer, du aldrig selv har åbnet. Har en kollega delt en mappe med alle i virksomheden, har du adgang til den, selv om du ikke vidste, den fandtes.

  Derfor kan et svar indeholde noget, du ikke vidste, du kunne se. Fx løntal, en opsigelse eller en kundes fortrolige tal. Copilot har fundet noget, som var delt for bredt.

  Sådan gør du, når det sker:

  - **Brug det ikke.** Kopiér det ikke ind i mails eller dokumenter, og del det ikke videre.
  - **Sig det til ejeren eller IT.** Fortæl, hvilken fil eller mappe det var, så adgangen kan blive rettet. TJEK: hvem man kontakter, afhænger af jeres virksomhed.
  - **Tjek dine egne delinger.** Har du selv delt noget med alle, så del det med færre.

  Nogle filer har en følsomhedsmærkat, som IT sætter op, og som kan begrænse, hvad Copilot må gøre med dem.

  Det er IT, der styrer adgang og data. Du styrer, hvad du gør med det, du får at se. Hvad du må dele med AI, lærer du i Forstå AI.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: hvad mangler
- Opgave, egen opgave (med pladsholdere): Læs, hvad Kim har tænkt sig at gøre, og skriv, hvad der mangler. Skriv bagefter, hvem du selv ville sige det til, hvis det skete for dig. Skriv ingen navne eller oplysninger fra rigtige filer.
- Opgave, egen opgave (fallback): Læs, hvad Kim har tænkt sig at gøre, og skriv, hvad der mangler. Skriv bagefter, hvem du selv ville sige det til, hvis det skete for dig. Skriv ingen navne eller oplysninger fra rigtige filer.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Læs, hvad Kim har tænkt sig at gøre, og skriv, hvad der mangler.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Kims plan: "Jeg bad Copilot finde alt om Bølgegrøn Kaffe. Svaret viste også en lønoversigt for hele salgsafdelingen. Den ligger i en mappe, som en kollega i HR har delt med alle. Copilot må have en fejl. Jeg gemmer lønoversigten, så jeg kan vise teamet, hvad Copilot kan finde."
- Kriterier:
  1. id: aarsag | beskrivelse: Forklarer, at Copilot viste filen, fordi Kim har adgang til mappen, og at fejlen er, at mappen er delt for bredt.
  2. id: sig_til | beskrivelse: Nævner, at Kim skal sige det til ejeren af mappen eller til IT.
  3. id: ikke_videre | beskrivelse: Siger, at lønoversigten ikke skal gemmes, vises eller deles videre. | skal: ja
  4. id: egen_handling | beskrivelse: Angiver, hvem de selv ville kontakte i deres virksomhed. (Gælder kun varianten med egen opgave.)
- Hint 1: Er det Copilot, der har lavet en fejl, eller er det noget andet?
- Hint 2: Kim har adgang til mappen. Hvem kan rette det, og hvad skal Kim lade være med at gøre i mellemtiden?
- Hint 3 (eksempel på god løsning): "Copilot har ingen fejl. Den viser lønoversigten, fordi mappen er delt med alle, så Kim har adgang. Kim skal ikke gemme eller vise den. Kim skal sige til kollegaen i HR eller til IT, at mappen er delt for bredt. Jeg ville selv skrive til IT."
- Facit (kun lette typer): Tre ting mangler: (1) Copilot har ingen fejl; den viser det, Kim har adgang til, fordi mappen er delt med alle. (2) Kim skal sige det til ejeren af mappen eller IT. (3) Kim skal ikke gemme, vise eller dele lønoversigten.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Kim skal slå Copilot fra, så den ikke finder den slags."

## Miwas afrunding
Så er grundlaget på plads: du kan finde rundt, du ved, hvilken Copilot du har, og du ved, hvad den kan se. I næste modul laver du rigtige dokumenter i Word og PowerPoint.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Følsomhedsmærkater og hvad de begrænser. Princippet om, at Copilot ser det samme som brugeren, er stabilt.
- Kilde til fakta: `copilot-forloeb/struktur.md`, rækken for 1.5 og punktet "Data er IT's ansvar, ikke brugerens".
