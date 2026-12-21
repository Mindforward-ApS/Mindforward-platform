# ChatGPT · Modul 4: Samarbejde

*Brug ChatGPT sammen med dit team.*

Skrevet efter `lektionsskabelon.md` (med afsnittet KLIK SELV), `specifikationer/chatgpt.md` og `pensumkort-data.json`. Udkast, 15. december 2026. Sprog, historie og øvelser er flettet ind fra den redigerede udgave af 20. december 2026 (21. december 2026); struktur, id'er, knapnavne, klik selv-trin og videomanuskripter er uændrede.

| Lektion | Måltype | Format | Hjælp | Kæde | Tid |
| --- | --- | --- | --- | --- | --- |
| 4.1 Del et svar eller en samtale | Betjening | Tekst → Klik selv → Quiz | Vist | ingen | 6 min. |
| 4.2 Del et projekt med teamet | Betjening | Tekst → Klik selv → Quiz | Støttet | Projekter | 6 min. |
| 4.3 Del en skill med kolleger | Formulering | Tekst → Tekstfelt → Quiz | Selv | Skills | 7 min. |

Modulet er mest for Business og Enterprise. Delingslektionerne er et af de tre faste steder for datasikkerhed i forløbet; andre lektioner henviser hertil med titel.

Alle tre lektioner bygger på den gamle lektion 7.3 "Del dit arbejde med kolleger", som er delt i tre.

Quizzen til hver lektion ligger i `kilde-v2/quiz/chatgpt-modul-4.json`.

## Afvigelser og spørgsmål

1. **Fletning med den redigerede udgave (21. december 2026).** Indledninger, SE-tekster, klik selv-indledninger og afrundinger har fået den redigerede udgaves sprog og historie (Peter, der skal kunne tage over). Tre ting er ikke taget med: Samtalen om cut-off i juleugerne (4.1) og projektnavnet "Klager fra erhvervskunder" med Budget 2026 som filen, der skal fjernes (4.2), fordi klik selv-trinene bruger samtalen "Svar til Bølgegrøn Kaffe" og projektet "Klager, Bølgegrøn Kaffe" med tre filer, som alle må deles. Øvelsen "vælg den bedste" (4.3), fordi lektionen har en fri opgave, og pensumkortet giver den et tekstfelt. Knappen hedder Del, ikke Share. Den tredje linje til kollegerne er stadig "hvad den ikke kan" (ikke "hvad du selv skal tjekke"), fordi quizzen spørger til den.

---

# Lektion 4.1: Del et svar eller en samtale

- id: chatgpt-4-1
- Modul: 4 · Samarbejde
- Niveau: 3
- Læringsmål (én sætning): Du kan dele en samtale med et link og ved, hvem der kan åbne det.
- Rytme: kort
- Plankrav hos OpenAI: Alle abonnementer.
- Status hos OpenAI: TJEK: hvem der kan åbne et link fra en arbejdskonto. TJEK: hvor man sletter delte links. TJEK: hvad knappen til at oprette linket hedder på dansk.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026
- Måltype: Betjening
- Hjælp: Vist
- Kæde: ingen

## Miwas indledning
- Med kontekst: "Kan du sende mig det svar, du fik lavet til Bølgegrøn Kaffe?" spørger Peter, {fornavn}. I samtalen ligger der både et svar og alt det, du skrev for at nå frem til det. Nu lærer du at dele den uden at dele mere, end du vil. Det tager cirka seks minutter.
- Fallback: "Kan du sende mig det svar, du fik lavet til Bølgegrøn Kaffe?" spørger Peter. I samtalen ligger der både et svar og alt det, du skrev for at nå frem til det. Nu lærer du at dele den uden at dele mere, end du vil. Det tager cirka seks minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Når du deler en samtale med et link, kan andre læse den, som den så ud, da du delte den. De kan ikke skrive i din samtale.

  Nogle gange er det nyttigt, at Peter kan følge dine spørgsmål og rettelser og se, hvordan du kom frem til svaret. Andre gange skal han bare bruge selve svaret. Så kopiér det ind i en mail.

  Inden du deler, så overvej to ting:

  - **Hvad følger med?** Alt i samtalen følger med, også det, du skrev i starten og har glemt. Gå helt tilbage til den første besked, og læs samtalen, som modtageren vil se den. Står der navne, kundedata eller fortrolige tal, så lad linket være. Kopiér svaret i stedet.
  - **Hvem kan se det bagefter?** Et link kan sendes videre. Læs, hvem der kan åbne det, før du opretter det.

  Send en linje med om, hvad modtageren skal bruge samtalen til. Fx "Peter, her kan du se, hvordan jeg kom frem til svaret til Bølgegrøn Kaffe."

  På arbejdskontoen bestemmer en administrator, hvad der må deles, og med hvem. Kan du ikke dele noget? Så er det nok en regel hos jer og ikke en fejl. Spørg it, hvis du er i tvivl.

  Slet linket, når I er færdige. Så kan ingen åbne det, heller ikke dem, der har fået det sendt videre. Husk, at nogen allerede kan have kopieret teksten.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: sidemenu med samtaler, samtalen "Svar til Bølgegrøn Kaffe", delingsvinduet med tekst om, hvem der kan åbne linket, og knappen til at oprette linket.
- Hjælp: Vist. Markering og hints fra start.
- Miwas indledning: Kim vil vise Peter, hvordan han fik et godt svar til Bølgegrøn Kaffe. Du deler samtalen. Tjek indholdet og adgangen, før du opretter linket. Jeg giver dig én ting ad gangen.
- Trin:
  1. instruktion: Åbn samtalen med svaret til Bølgegrøn Kaffe. | mål: Svar til Bølgegrøn Kaffe | kvittering: Læs den igennem. Alt, hvad der står her, følger med. | fejlklik: En anden samtale: Se efter navnet Bølgegrøn Kaffe. | hint: Samtalen lyser op
  2. instruktion: Samtalen indeholder ingen kundedata, så du må gerne dele den. Find stedet, hvor du deler. | mål: Del | kvittering: Her laver du et link til samtalen. | fejlklik: Samtalens menu → Omdøb: Det giver den et nyt navn. Du leder efter Del. | hint: Del lyser op
  3. instruktion: Find den tekst, der siger, hvem der kan åbne linket. | mål: Teksten om, hvem der kan åbne linket | kvittering: Læs den. Er du i tvivl, så del ikke. | fejlklik: Opret link: Læs først, hvem der kan åbne det. | hint: Teksten lyser op
  4. instruktion: Opret linket. | mål: Opret link (TJEK det danske navn) | kvittering: Linket er klar til Peter. Slet det, når han har set det. | fejlklik: Luk: Så bliver der ikke lavet noget link. | hint: Knappen lyser op
- Miwas afrunding: Linket er klar. Du tjekkede, hvad Peter og alle andre med linket kan læse. Husk: Alt i samtalen følger med, og et link kan sendes videre.

## Miwas afrunding
Peter har fået det, han bad om, og du ved, hvad der følger med et link. Men på de dage, hvor du er væk, skal han også kunne finde retningslinjerne og svare kunderne på egen hånd. Næste gang deler du et helt projekt med teamet.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvem der kan åbne et link fra en arbejdskonto, hvor delte links slettes, og knappernes navne. De to spørgsmål før deling forælder ikke.
- Kilde til fakta: Første del af den gamle lektion 7.3 "Del dit arbejde med kolleger". Ingen tjekket kilde for delingsfunktionen i detaljer. Peter Skov er i kundeservice hos Nordlys.

---

# Lektion 4.2: Del et projekt med teamet

- id: chatgpt-4-2
- Modul: 4 · Samarbejde
- Niveau: 3
- Læringsmål (én sætning): Du kan dele et projekt og vælge, hvad kollegerne må.
- Rytme: kort
- Plankrav hos OpenAI: Business og Enterprise. TJEK. Klik selv foregår i øvelseskopien, så alle kan tage lektionen.
- Status hos OpenAI: Deling med knappen Share, invitation med mail, gruppe eller link, adgangsniveauerne edit og chat og valget mellem "kun inviterede" og "alle med linket" er set på OpenAIs hjælpeside om projekter, 14. december 2026 (via specifikationen). TJEK: hvilke abonnementer der kan dele projekter i dag. TJEK: om kollegerne kan se hinandens samtaler i projektet. TJEK: de danske navne på knappen og de to adgangsniveauer.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026
- Måltype: Betjening
- Hjælp: Støttet
- Kæde: Projekter

## Miwas indledning
- Med kontekst: Husker du "Saml arbejdet i et projekt", {fornavn}? Du lavede et projekt til klager fra Bølgegrøn Kaffe. Nu skal Peter også kunne svare kunden. Se projektet igennem, inden du inviterer ham, så hele teamet arbejder ud fra de samme filer. Det tager cirka seks minutter.
- Fallback: Husker du "Saml arbejdet i et projekt"? Du lavede et projekt til klager fra Bølgegrøn Kaffe. Nu skal Peter også kunne svare kunden. Se projektet igennem, inden du inviterer ham, så hele teamet arbejder ud fra de samme filer. Det tager cirka seks minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Kræver Business eller Enterprise. Er du på et andet abonnement, klikker du dig igennem i øvelseskopien.

  Når du deler et projekt, kan kollegerne bruge de samme filer og de samme instruktioner som dig.

  Det er praktisk, når I skiftes til at tage telefonen i kundeservice. Når Kim, Peter og Mette alle svarer Bølgegrøn Kaffe, slår de op i de samme retningslinjer. Er projektet kun dit eget, så lad det være.

  Du deler med knappen Del og inviterer med mail, en gruppe eller et link. Der er to slags adgang:

  - **Rette projektet:** Kollegaen kan ændre filer og instruktioner.
  - **Kun chatte i det:** Kollegaen kan bruge projektet, men ikke ændre det.

  Giv de fleste lov til kun at chatte. Så er der én, der holder styr på filerne.

  Gennemgå projektet, før du deler det:

  - **Må alle se alle filerne?** Alle med adgang kan se dem. En lønoversigt hører ikke hjemme i et kundeprojekt. Fjern de filer, der hører til andre opgaver.
  - **Hvem inviterer du?** Vælg "kun inviterede", når du kan. "Alle med linket" betyder, at linket kan sendes videre.
  - **Hvem må slette?** Sletter én en fil, er den væk for alle. Aftal, hvem der passer på den fælles samling.

  Se også instruktionerne igennem. Står der noget, der kun gælder dig? Skriv kun det i et delt projekt, som de andre må læse.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: sidemenu med Projekter, projektet "Klager, Bølgegrøn Kaffe" med fanen Filer (retningslinjer for klager, FAQ for kundeservice, toneguide), delingsvindue med feltet til invitation, valget af adgang og valget mellem "kun inviterede" og "alle med linket".
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Miwas indledning: Peter skal også svare på klager fra Bølgegrøn Kaffe. Tjek projektet først. Del det så med ham, så han kan bruge det, men ikke ændre det.
- Trin:
  1. instruktion: Åbn projektet med klager fra Bølgegrøn Kaffe. | mål: Klager, Bølgegrøn Kaffe | kvittering: Det er det projekt, du lavede. | fejlklik: Ny chat: Det er en almindelig samtale. Du leder efter projektet under Projekter. | hint: efter 2 fejlklik: "Projekter ligger i sidemenuen."
  2. instruktion: Tjek, at alle filerne må ses af teamet. | mål: Filer | kvittering: Retningslinjer, FAQ og toneguide. Dem må hele kundeservice gerne se. | fejlklik: Instruktioner: Det er teksten, du skrev. Du skal tjekke filerne. | hint: efter 2 fejlklik: "Filerne har deres egen fane i projektet."
  3. instruktion: Find stedet, hvor du deler projektet. | mål: Del | kvittering: Her inviterer du kolleger. | fejlklik: Tilføj filer: Det lægger flere filer ind. Du skal dele. | hint: efter 2 fejlklik: "Se efter Del øverst i projektet."
  4. instruktion: Giv Peter adgang til kun at chatte i projektet. | mål: Peter Skov → Kan chatte (TJEK det danske navn) | kvittering: Peter kan bruge projektet, men ikke ændre filer eller instruktioner. | fejlklik: Kan redigere: Så kan Peter også ændre og slette filer. Han skal kun bruge projektet. | hint: efter 2 fejlklik: "Der er to slags adgang. Vælg den, der ikke kan ændre noget."
  5. instruktion: Vælg, hvem der kan åbne projektet. | mål: Kun inviterede | kvittering: Kun dem, du har inviteret, kan åbne det. Projektet er delt. | fejlklik: Alle med linket: Så kan linket sendes videre til andre. | hint: efter 2 fejlklik: "Vælg det, der kun gælder dem, du selv har valgt."
- Miwas afrunding: Peter kan nu bruge projektet uden at kunne ændre det. Du har beholdt ansvaret for filerne og instruktionerne.

## Miwas afrunding
Projektet er delt, og Peter har de samme filer som dig. Med det er kæden om projekter færdig. Nu mangler han bare at vide, hvordan du griber en ny klage an, når kunden stadig er i røret. Næste gang deler du en skill.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvilke abonnementer der kan dele projekter, navnene på de to adgangsniveauer, om kolleger kan se hinandens samtaler, og hvor Del ligger.
- Kilde til fakta: OpenAIs hjælpeside om projekter, set 14. december 2026 (via specifikationen). Midterste del af den gamle lektion 7.3.

---

# Lektion 4.3: Del en skill med kolleger

- id: chatgpt-4-3
- Modul: 4 · Samarbejde
- Niveau: 3
- Læringsmål (én sætning): Du kan dele en skill og fortælle kollegerne, hvad den kan.
- Rytme: standard
- Plankrav hos OpenAI: Business og Enterprise. Øvelsen kan tages på alle abonnementer, fordi brugeren skriver beskeden til kollegerne.
- Status hos OpenAI: Deling fra fanen Skills via menuen ved skillen og valget mellem at dele med kolleger og lægge den i arbejdsområdets bibliotek er set 14. december 2026 (via specifikationen). TJEK: de danske navne på menupunkterne.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026
- Måltype: Formulering
- Hjælp: Selv
- Kæde: Skills

## Miwas indledning
- Med kontekst: En kollega har bedt om din skill til {opgave_1}, {fornavn}. Hvad skriver du sammen med linket, så kollegaen kan prøve den med det samme? Du prøvede selv en skill i "Brug en skill". Nu deler du din egen, og det klarer du selv. Det tager cirka syv minutter.
- Fallback: Peter har fået din skill til klagesvar. "Skal jeg bare sætte mailen ind?" spørger han. Hvad ville du ønske, du havde skrevet sammen med linket? Du prøvede selv en skill i "Brug en skill". Nu deler du din egen, og det klarer du selv. Det tager cirka syv minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Kræver Business eller Enterprise. Er du på et andet abonnement, kan du stadig tage øvelsen.

  Med en delt skill kan kollegerne bruge de samme trin som dig, så alle løser opgaven ens.

  Det er nyttigt, når flere på skift svarer på klager eller skriver tilbud. En skill, kun du bruger, behøver du ikke dele.

  Der er to måder at dele på. Begge starter på fanen Skills under Plugins, i menuen ved skillen:

  - **Del med kolleger:** Du vælger, hvem der får den.
  - **Læg den i arbejdsområdets bibliotek:** Alle i arbejdsområdet kan finde den.

  Begynd gerne med dit eget team. Så når du at få kollegernes erfaringer med, før du lægger den i biblioteket.

  Læs skillen igennem, før du deler. Står der kundenavne eller fortrolige tal i den, fx fra dit første eksempel? Fjern dem. Skillen kan blive brugt af mange, og de kan se, hvad der står i den.

  Forestil dig, at Peter åbner linket, mens du er til møde. Om han bruger skillen, afhænger af den besked, du sender med. Skriv tre linjer:

  - **Hvad den er til.** Én sætning.
  - **Hvad den skal have.** Hvad skal kollegaen give den?
  - **Hvad den ikke kan.** Hvor skal kollegaen selv tage over?

  Et eksempel:

  "Skillen skriver første udkast til svar på klager fra erhvervskunder. Giv den kundens besked og hvad der skete. Den kan ikke love kompensation eller give en dato for levering, det skal du selv."

  Uden de tre linjer bliver en god skill til et link, ingen åbner. Læs beskeden igen: Kunne Peter komme i gang uden at ringe til dig?
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: ingen hints (Selv). Hint 1–3 bruges kun i "Tag med" og ved gennemgang bagefter.
- Opgave, egen opgave (med pladsholdere): Tag den skill, du byggede til {opgave_1}, eller en anden, du har lavet. Skriv de tre linjer, kollegerne får med, når du deler den: hvad den er til, hvad den skal have, og hvad den ikke kan. Skriv ikke navne, personoplysninger eller fortrolige tal.
- Opgave, egen opgave (fallback): Tag den skill, du byggede tidligere i forløbet, eller en anden, du har lavet. Skriv de tre linjer, kollegerne får med, når du deler den: hvad den er til, hvad den skal have, og hvad den ikke kan. Skriv ikke navne, personoplysninger eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim deler sin skill til svar på klager, som han byggede efter klagen fra Bølgegrøn Kaffe, med Peter og resten af kundeservice. Skriv de tre linjer, kollegerne får med, så Peter kan komme i gang uden at spørge Kim.
- Opgave, rollevariant salg: Du deler en skill, der skriver første udkast til tilbud ud fra prislisten. Skriv de tre linjer til salgsteamet.
- Opgave, rollevariant marketing: Du deler en skill, der skriver opslag til LinkedIn i Nordlys' tone. Skriv de tre linjer til marketing.
- Opgave, rollevariant økonomi: Du deler en skill, der laver en kort forklaring på afvigelser fra budgettet. Skriv de tre linjer til økonomiteamet.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Brugerens skill fra "Byg din første skill" vises over skrivefeltet, hvis den findes. Ellers vises Kims skill til klagesvar. Til rollevarianterne: `prisliste-2026.csv`, `tone-of-voice-nordlys.md` og Budget 2026.
- Kriterier:
  1. id: til | beskrivelse: Siger, hvad skillen er til.
  2. id: input | beskrivelse: Siger, hvad kollegaen skal give den.
  3. id: graenser | beskrivelse: Siger, hvad den ikke kan, eller hvor kollegaen selv skal tage over.
- Hint 1: Forestil dig en kollega, der aldrig har hørt om skillen. Hvad skal hun vide for at bruge den uden at spørge dig om noget?
- Hint 2: Skriv tre linjer, der begynder med "Den er til", "Giv den" og "Den kan ikke".
- Hint 3 (eksempel på god løsning): "Den er til første udkast til svar på klager fra erhvervskunder. Giv den kundens besked og hvad der faktisk skete. Den kan ikke love kompensation eller en leveringsdato, det skal du selv, og du skal læse udkastet, før du sender."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Her er den skill, jeg talte om. Prøv den."

## Miwas afrunding
Kollegerne ved nu, hvad skillen kan, og hvad den ikke kan. Peter har prøvet den. "Den forklarer næsten hele lagerets arbejdsgang," siger han. "Kunden ville bare vide, hvorfor pakken kom for sent." I næste modul gør du din skill bedre med rigtige opgaver.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvor man deler en skill, navnene i menuen, og om biblioteket hedder det samme. De tre linjer forælder ikke.
- Kilde til fakta: Specifikationen for ChatGPT-forløbet (14. december 2026), som bygger på OpenAIs hjælpeside "Skills in ChatGPT", set 14. december 2026. Sidste del af den gamle lektion 7.3, hvis gode besked (B) og hints er brugt som eksempel og hint 3.

---

# Tag med: Modul 4 · Samarbejde

Det her er ikke en lektion. Kopiér det, du kan bruge.

**Før du deler noget**
- Hvad følger med? Læs det igennem, som modtageren vil se det.
- Hvem kan se det bagefter? Et link kan sendes videre.
- Kan du ikke dele? Så er det nok en regel hos jer og ikke en fejl.

**En samtale**
- Alt i samtalen følger med. Står der navne, kundedata eller fortrolige tal, så kopiér svaret i stedet.
- Slet linket, når det ikke skal bruges mere.

**Et projekt**
- Giv de fleste lov til kun at chatte. Én holder styr på filerne.
- Vælg "kun inviterede", når du kan.
- Tjek, at alle må se alle filerne. Sletter én en fil, er den væk for alle.

**En skill: de tre linjer til kollegerne**
> Den er til [opgave]. Giv den [det, den skal have]. Den kan ikke [grænse], det skal du selv.
