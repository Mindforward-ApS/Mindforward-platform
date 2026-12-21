# ChatGPT · Modul 2: Funktioner

*De værktøjer, der gør ChatGPT til mere end en chat.*

Skrevet efter `lektionsskabelon.md` (med afsnittet KLIK SELV), `specifikationer/chatgpt.md` og `pensumkort-data.json`. Bygger på de gamle lektioner 1.3, 2.1, 2.2, 2.3, 3.2, 3.3, 4.3, 5.1, 5.2, 6.4 og 7.1, på trinlisterne i `chatgpt-forloeb/klik-selv.md` og på de byggede videoer til gamle 4.3, 5.1, 6.4 og 7.1. Udkast, 15. december 2026. Sprog, historie og øvelser er flettet ind fra den redigerede udgave af 20. december 2026 (21. december 2026); struktur, id'er, knapnavne, klik selv-trin og videomanuskripter er uændrede.

| Lektion | Måltype | Format | Hjælp | Kæde | Tid |
| --- | --- | --- | --- | --- | --- |
| 2.1 Vælg hurtigt eller grundigt svar | Betjening | Tekst → Klik selv → Quiz | Støttet | Modeller | 6 min. |
| 2.2 Saml arbejdet i et projekt | Betjening + skrivning | Video → Klik selv → Tekstfelt → Quiz | Vist | Projekter | 10 min. |
| 2.3 Forbind mail, kalender og filer | Betjening | Tekst → Klik selv → Quiz | Vist | ingen | 9 min. |
| 2.4 Byg din egen GPT | Betjening + skrivning | Video → Klik selv → Tekstfelt → Quiz | Vist | Agenter | 10 min. |
| 2.5 Byg din første skill | Betjening + skrivning | Video → Klik selv → Tekstfelt → Quiz | Vist | Skills | 10 min. |
| 2.6 Brug en skill | Betjening | Tekst → Klik selv → Quiz | Støttet | Skills | 6 min. |
| 2.7 Skriv og ret lange tekster | Formulering | Tekst → Tekstfelt → Quiz | Vist | ingen | 9 min. |
| 2.8 Diktér i stedet for at skrive | Formulering | Tekst → Tekstfelt → Quiz | Vist | ingen | 9 min. |
| 2.9 Lav referat af en optagelse | Formulering | Tekst → Tekstfelt → Quiz | Vist | ingen | 9 min. |
| 2.10 Lav research med kilder | Formulering | Video → Tekstfelt → Quiz | Vist | ingen | 10 min. |
| 2.11 Analysér et regneark | Formulering | Video → Tekstfelt → Quiz | Vist | ingen | 10 min. |
| 2.12 Planlæg opgaver, der kører selv | Betjening | Tekst → Klik selv → Quiz | Vist | ingen | 8 min. |

Modulets job: Brugeren kender de værktøjer, resten af forløbet bygger på. Modulet kan deles i to, hvis det bliver for langt: "Funktioner" (2.1–2.6) og "Tekst, tale og tal" (2.7–2.12).

Quizzen til hver lektion ligger i `kilde-v2/quiz/chatgpt-modul-2.json`.

**Knapnavne:** De danske navne er set i ChatGPT på web 12. december 2026 på en konto med Go (`mindforward-video/screenshots/chatgpt/NOTES.md`) og i de byggede videoer `mfv-chatgpt-4-3`, `-5-1`, `-6-4` og `-7-1`, der bygger på samme skærme og OpenAIs hjælpesider. Det, der ikke er set, står som TJEK.

## Afvigelser og spørgsmål

1. **Én øvelse pr. lektion, hvor pensumkortet siger det.** Gamle 2.2, 2.3 og 3.2 havde to øvelser. Pensumkortet giver dem ét tekstfelt. Den første øvelse er lagt ind i tekstfeltet (2.8) eller i SE som svag og god udgave (2.9, 2.11). Kriterier og hints er beholdt.
2. **Gamle 5.1 havde "vælg den bedste".** Pensumkortet giver 2.3 klik selv og quiz. Valget mellem de tre prompts er nu trin 11 i klik selv.
3. **Planlagte opgaver i et projekt kan ikke læse projektets filer** (hjælpesiden 14. december 2026). Den gamle 6.4 og den byggede video lader opgaven bygge på "leveringsarket i projektet". Det er rettet i 2.12. Videoen `mfv-chatgpt-6-4` skal rettes.
4. **Ny fil:** Leveringsdata fra Nordlys (2.11), en udskrift af kundemødet med Bølgegrøn Kaffe (2.9) og en delt skill fra kundeservice (2.6) findes ikke i `sandbox-world`.
5. **Retningslinjer for klager findes ikke som fil.** Projekt, GPT og skill bruger i stedet `faq-kundeservice.md` og `tone-of-voice-nordlys.md`.
6. **Fletning med den redigerede udgave (21. december 2026).** Miwas indledninger og afrundinger, SE-teksterne og opgavetekster, hints og eksempler i PRØV har fået sprog og historie fra den redigerede udgave af 20. december 2026. Ikke taget med: de lette øvelser i 2.1 (vælg den bedste), 2.3 (vælg den bedste) og 2.12 (ret prompten), fordi lektionerne her kun har klik selv og quiz; den redigerede udgaves videomanuskripter og korte trinlister, fordi videoer og klik selv-trin ligger fast; dens rollevarianter i 2.2, 2.4, 2.7, 2.8, 2.9, 2.10 og 2.11, fordi de ikke bruger Nordlys' filer; og dens knapnavne (Think, Scheduled, Læse/Skrive, Forbind, Kun læse), fordi navnene her er set i appen. Nye oplysninger, der ikke er tjekket (besked ved forbrugsgrænsen i 2.1, tidsrum i stedet for klokkeslæt på Free og 10 aktive opgaver på Edu i 2.12), er ikke med i teksten.

---

# Lektion 2.1: Vælg hurtigt eller grundigt svar

- id: chatgpt-2-1
- Modul: 2 · Funktioner
- Niveau: 2
- Måltype: Betjening
- Hjælp: Støttet
- Kæde: Modeller
- Læringsmål (én sætning): Du kan vælge, hvor meget ChatGPT skal tænke, før den svarer, og ved, hvornår det er det rigtige valg.
- Rytme: kort
- Plankrav hos OpenAI: Abonnement: Alle, med færre valg på Free og Go.
- Status hos OpenAI: Skyderen med Instant, Medium, High og Extra High på betalte abonnementer og valget Think på Free og Go er set på OpenAIs hjælpesider 14. december 2026. På en Go-konto hed knappen Tænk (set på web 12. december 2026). TJEK: hvor skyderen ligger, og hvad trinene hedder på dansk.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Tænk på {opgave_1}, {fornavn}. Noget kan du klare på stående fod, og andet vil du helst have ro til at tænke over. Sådan er det også for ChatGPT. I "Lær modellerne at kende" valgte du, hvem der svarer. Nu vælger du, hvor grundigt.
- Fallback: En høflig indledning til kunden kan du skrive på stående fod. Tre tilbud fra fragtfirmaer vil du gerne have længere tid til at sammenligne. Sådan er det også for ChatGPT. I "Lær modellerne at kende" valgte du, hvem der svarer. Nu vælger du, hvor grundigt.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Du kan vælge, hvor meget ChatGPT skal tænke, før den svarer. Hurtigt til det enkle, grundigt til det, du selv ville bruge tid på.

  Vurdér opgaven, inden du skriver. Hvor mange oplysninger skal holdes op mod hinanden?

  - **Hurtigt svar** (i appen Instant) er til det enkle: omskriv en sætning, ret en stavefejl, giv mig tre idéer.
  - **Grundigt svar** er til det svære: afvej flere muligheder, find en fejl i en plan, regn noget igennem, læs et langt dokument. Du venter længere, og svaret er mere gennemarbejdet.

  Tommelfingerregel: Kunne en dygtig kollega svare uden at tænke sig om? Vælg hurtigt. Ville kollegaen bede om ti minutter? Vælg grundigt.

  Længden på din besked siger ikke meget om, hvor svær opgaven er. En lang mail kan være let at forkorte. Et spørgsmål på én linje kan kræve, at tre aftaler bliver læst.

  Hvor du vælger, afhænger af dit abonnement:

  - **Plus og op:** Under modellerne er der en skyder med fire trin: Instant, Medium, High og Extra High.
  - **Free og Go:** Der er en knap i skrivefeltet, der hedder Tænk. Slå den til, når opgaven er svær.

  Det er noget andet end at vælge model. Modellen er, hvem der svarer. Skyderen og Tænk bestemmer, hvor grundigt den svarer.

  ChatGPT skifter ikke selv op. Mangler der vigtige forbehold i svaret på en svær opgave, så bed om et grundigt svar, før du skriver prompten om.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: ChatGPT med Kim Lund på Nordlys' Business-konto, skrivefelt med opgaven "Her er tre tilbud fra fragtleverandører. Sammenlign pris, leveringstid og vilkår, og anbefal ét.", modelmenu med skyderen, et hurtigt svar og et grundigt svar på samme opgave (skrevet på forhånd).
- Variant til Free og Go: Trin 3 og 4 bliver ét trin: "Slå Tænk til" (mål: Tænk i skrivefeltet). Fejlklik: Send: Du sendte uden at slå Tænk til. Prøv igen. TJEK: om varianten skal have sin egen skærm.
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Miwas indledning: Send den samme opgave på to måder, og se forskellen selv.
- Trin:
  1. instruktion: Opgaven står klar: tre tilbud skal sammenlignes. Send den, som den er. | mål: Send | kvittering: Det gik hurtigt. Læs svaret. Det er kort. | fejlklik: Modelmenuen: Ikke endnu. Send først, som den er. | hint: efter 2 fejlklik, ingen markering: "Send opgaven uden at ændre noget."
  2. instruktion: Start en ny samtale. Opgaven står klar igen. | mål: Ny chat | kvittering: Godt. | fejlklik: Samtalen: Bliv ikke i den gamle. Du skal sammenligne to nye svar. | hint: efter 2 fejlklik, ingen markering: "En ny samtale starter øverst i sidemenuen."
  3. instruktion: Find det sted, hvor du bestemmer, hvor grundigt ChatGPT skal tænke. | mål: Modelmenuen (TJEK placering) | kvittering: Under modellerne ligger skyderen. | fejlklik: Plusknappen: Den vedhæfter filer. Du leder efter modellerne. | hint: efter 2 fejlklik, ingen markering: "Skyderen ligger samme sted som modellerne."
  4. instruktion: Opgaven kræver afvejning. Sæt skyderen, så ChatGPT tænker sig grundigt om. | mål: High | kvittering: Sat til High. | fejlklik: Instant: Det er det hurtigste. Opgaven skal have et grundigt svar. | hint: efter 2 fejlklik, ingen markering: "Vælg et af de høje trin."
  5. instruktion: Send opgaven. | mål: Send | kvittering: Det tog længere, og svaret sammenligner pris, levering og vilkår hver for sig. | fejlklik: Ny chat: Du har allerede en ny samtale. Send opgaven. | hint: efter 2 fejlklik, ingen markering: "Send står ved skrivefeltet."
- Miwas afrunding: Samme opgave, to svar. Det grundige holdt pris, levering og vilkår op mod hinanden. Nu ved du, hvornår du skal bede den tænke sig om.

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-1`: hvornår hurtigt, hvornår grundigt, og forskellen på model og grundighed.

## Miwas afrunding
Hurtigt til det enkle, grundigt til det svære. Når kunden skriver igen, skal du bruge de samme filer og den samme forklaring en gang til. Næste gang samler du det hele ét sted.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Skyderens trin og placering, knappen Tænk på Free og Go, og reglen om, at ChatGPT ikke selv skifter op.
- Kilde til fakta: OpenAIs hjælpeside "GPT-6 and other models in ChatGPT", set 14. december 2026, gengivet i specifikationen; ChatGPT på web med en Go-konto, set 12. december 2026 (Tænk). Gammel lektion 1.3 og trinlisten i `klik-selv.md` (rettet fra Tænk til skyderen). De gamle øvelser "vælg den bedste" og "fri opgave" er taget ud, fordi pensumkortet giver lektionen klik selv og quiz.
- Fra den redigerede udgave (20. december 2026): Rådet om afvisninger fra den gamle lektion er taget ud, fordi det ikke er tjekket. Udgaven har også en sætning om, at man får besked i samtalen, når man rammer abonnementets grænse. Den er ikke med, før den er tjekket. TJEK: hvad der sker ved forbrugsgrænsen på hvert abonnement.

---

# Lektion 2.2: Saml arbejdet i et projekt

- id: chatgpt-2-2
- Modul: 2 · Funktioner
- Niveau: 2
- Måltype: Betjening + skrivning
- Hjælp: Vist
- Kæde: Projekter
- Læringsmål (én sætning): Du kan oprette et projekt med egne instruktioner og filer til en opgave, der kommer igen, og afprøve, om det svarer rigtigt uden forklaring.
- Rytme: dobbelt øvelse
- Plankrav hos OpenAI: Abonnement: Alle. TJEK: grænser for filer og projekter på Free.
- Status hos OpenAI: Projekter findes på alle abonnementer; projektets instruktioner gælder kun i projektet og går forud for dine egne; links til Google Drive og Slack kan bruges som kilder (OpenAIs hjælpeside "Projects in ChatGPT", set 14. december 2026). Dialogen "Opret projekt" set på web 12. december 2026. Projektindstillinger og Kilder fra den byggede video `mfv-chatgpt-4-3`. TJEK: hvordan man gemmer et svar som kilde i projektet.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Hvad skal du næsten altid finde frem, når du arbejder med {opgave_1}, {fornavn}? Hos Nordlys begynder en klage fra Bølgegrøn Kaffe med de samme filer og den samme forklaring hver gang. Det er dét, et projekt er til.
- Fallback: Hver gang Bølgegrøn Kaffe skriver, finder Kim de samme filer frem og giver ChatGPT den samme forklaring. Det er dét, et projekt er til.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Et projekt er en mappe til én opgave eller ét emne, med egne filer, egne instruktioner og egne samtaler. Til en enkelt mail kan du nøjes med en chat. Kim svarer på klager fra Bølgegrøn Kaffe hver uge, og dér er det rart at kunne finde både filerne og det svar, I arbejdede på sidst. Det er et projekt.

  Du opretter et projekt med plusset ved Projekter i sidemenuen. Tre ting gælder kun inde i projektet:

  - **Egne instruktioner.** De ligger under Projektindstillinger. Skriv det, der er særligt for opgaven: "Vi svarer altid inden for 24 timer og tilbyder aldrig rabat uden godkendelse." De gælder kun i projektet og går forud for dine egne instruktioner.
  - **Egne filer.** Læg kontrakten og jeres retningslinjer ind under Kilder én gang, så kan alle samtaler i projektet bruge dem. Vælg de dokumenter, du plejer at slå op i. Du kan også lægge links til Google Drive og Slack ind og gemme et godt svar som kilde.
  - **Egne samtaler.** Alt om opgaven ligger samlet, og ChatGPT kan bygge videre på det, I tidligere har talt om i projektet.

  Lav et projekt, når to af de tre ting passer på opgaven:

  - Den kommer igen.
  - Den bruger de samme filer.
  - Den kræver en bestemt tone eller bestemte regler.

  Prøv projektet af: Start en ny chat i projektet, og stil et kort spørgsmål uden at forklare noget. Svarer den i den rigtige tone og med viden fra filerne, virker det.

  Læg kun filer ind, du må dele på den konto, du bruger. Et kundeprojekt hører hjemme på arbejdskontoen.
- Video, titel: Saml arbejdet i et projekt
- Video, længde: 1:40
- Video, manuskript:
  1. Skærm: Kim starter tre chats i træk og skriver samme forklaring om Bølgegrøn Kaffe i hver.
     Speak: "Nogle opgaver kommer igen uge efter uge, og hver gang skal ChatGPT have de samme filer og den samme forklaring. Det er dét, et projekt er til."
  2. Skærm: Plusset ved Projekter i sidemenuen lyser op. Dialogen "Opret projekt" åbnes, og Kim skriver "Klager, Bølgegrøn Kaffe".
     Speak: "Et projekt er en mappe til én opgave eller ét emne. Du opretter det med plusset ved Projekter. Giv det et navn, der siger, hvad det er til."
  3. Skærm: Projektsiden. Projektindstillinger åbnes, og Kim skriver: "Vi svarer altid inden for 24 timer og tilbyder aldrig rabat uden godkendelse."
     Speak: "Tre ting gælder kun inde i projektet. Det første er egne instruktioner. De gælder kun her og går forud for dine egne."
  4. Skærm: Kilder åbnes. Kim lægger FAQ for kundeservice og toneguiden ind.
     Speak: "Det andet er egne filer. Læg dem ind under Kilder én gang. Så kan alle samtaler i projektet bruge dem."
  5. Skærm: Listen med projektets samtaler.
     Speak: "Det tredje er egne samtaler. Alt om opgaven ligger samlet."
  6. Skærm: Tre linjer dukker op og får et flueben: "Kommer igen", "Samme filer", "Bestemte regler".
     Speak: "Lav et projekt, når to af de tre passer. En enkelt mail kræver ikke et projekt. En kunde, du skriver med hver uge, gør."
  7. Skærm: Ny chat i projektet. Kim skriver: "Kunden spørger, om de kan få rabat på næste levering. Skriv et svar." Svaret lover ikke rabat og siger 24 timer.
     Speak: "Prøv det af. Stil et spørgsmål uden at forklare noget. Svarer den i den rigtige tone og med viden fra filerne, virker det."
  8. Skærm: Knappen Del på projektsiden. Teksten "Næste gang: Del et projekt med teamet" står ved den. (Teaser, 6 sek.)
     Speak: "Det var alt fra Saml arbejdet i et projekt. På næste side får du selv lov til at prøve. Og når du kommer til Samarbejde, starter du lige her."

## KLIK SELV
- Skærme: sidemenu med Projekter og plusset "Tilføj nyt projekt", dialogen "Opret projekt" med tre navneforslag, projektsiden med Kilder og Projektindstillinger, filvælger med Nordlys' filer, ny chat i projektet.
- Hjælp: Vist. Markering og hints fra start.
- Sammenhæng: Trin 1–6 kommer før tekstfeltet og slutter i feltet til projektets instruktioner. Tekstfeltet er at skrive dem. Trin 7 kommer efter tekstfeltet.
- Miwas indledning: Opret Kims projekt til klager fra Bølgegrøn Kaffe.
- Trin:
  1. instruktion: Lav et nyt projekt. | mål: Plusset ved Projekter (Tilføj nyt projekt) | kvittering: Godt. | fejlklik: Ny chat: Det er en almindelig samtale. Du leder efter Projekter. | hint: Plusset ved Projekter lyser op
  2. instruktion: Giv projektet et navn, der siger, hvad det handler om. Vælg det forslag, der passer bedst. | mål: "Klager, Bølgegrøn Kaffe" | kvittering: Ja. Et navn, du kan finde igen. | fejlklik: "Projekt 1": Det siger ikke noget om en måned. | hint: Det rigtige navn lyser op
  3. instruktion: Opret projektet. | mål: Opret projekt | kvittering: Projektet er oprettet. | fejlklik: Luk: Så bliver projektet ikke oprettet. | hint: Opret projekt lyser op
  4. instruktion: Læg en fil ind, som alle samtaler i projektet skal bruge. | mål: Kilder → Tilføj | kvittering: Nu kan du vælge filen. | fejlklik: Projektindstillinger: Dér skriver du instruktioner. Filer ligger under Kilder. | hint: Kilder lyser op
  5. instruktion: Vælg den fil, der siger, hvordan I svarer kunder. | mål: FAQ kundeservice | kvittering: Den kan alle samtaler i projektet nu bruge. | fejlklik: Prisliste 2027 udkast: Den er fortrolig og hører ikke hjemme i et kundeprojekt. | hint: FAQ kundeservice lyser op
  6. instruktion: Åbn projektets instruktioner. | mål: Projektindstillinger | kvittering: Her skriver du det, der er særligt for opgaven. Nu er det din tur. | fejlklik: Kilder: Det er projektets filer. Instruktionerne ligger under Projektindstillinger. | hint: Projektindstillinger lyser op
  7. instruktion: Start en ny samtale inde i projektet. | mål: Ny chat i projektet | kvittering: Stil et spørgsmål uden at forklare noget, og se, om svaret bruger filen og dine instruktioner. | fejlklik: Ny chat i sidemenuen: Den ligger uden for projektet. | hint: Knappen i projektet lyser op
- Miwas afrunding: Projektet er klar. FAQ'en og instruktionerne ligger der, næste gang kunden skriver.

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, løsning (Vist)
- Opgave, egen opgave (med pladsholdere): Vælg en opgave inden for {opgave_1}, som kommer igen. Skriv projektets instruktioner, og skriv, hvilke filer der skal ligge i det. Stil så et kort spørgsmål i projektet uden at gentage baggrunden, og ret instruktionerne, hvis svaret ikke passer. Skriv ikke navne, personoplysninger eller fortrolige tal.
- Opgave, egen opgave (fallback): Vælg en opgave fra dit arbejde, som kommer igen. Skriv projektets instruktioner, og skriv, hvilke filer der skal ligge i det. Stil så et kort spørgsmål i projektet uden at gentage baggrunden, og ret instruktionerne, hvis svaret ikke passer. Skriv ikke navne, personoplysninger eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Skriv instruktionerne til projektet "Klager, Bølgegrøn Kaffe", og vælg de relevante filer fra Nordlys. Stil så et nyt spørgsmål om kunden uden at genfortælle sagen, og ret instruktionerne, hvis tonen rammer ved siden af.
- Opgave, rollevariant salg: Byg et projekt til tilbud til Kragsø Vin: Skriv instruktionerne, og vælg filerne. Prøv det af med et spørgsmål om et tilbud på lagerplads, og ret instruktionerne, hvis svaret ikke passer.
- Opgave, rollevariant marketing: Byg et projekt til Nordlys' månedlige nyhedsbrev: Skriv instruktionerne, og vælg filerne. Prøv det af med et spørgsmål om et afsnit til december, og ret instruktionerne, hvis tonen rammer ved siden af.
- Opgave, rollevariant økonomi: Byg et projekt til den månedlige budgetopfølgning: Skriv instruktionerne, og vælg filerne. Prøv det af med et spørgsmål om årets største afvigelse, og ret instruktionerne, hvis svaret ikke passer.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Projektet fra klik selv. Nordlys' filer: `faq-kundeservice.md`, `tone-of-voice-nordlys.md`, `standardkontrakt-3pl.md`, `prisliste-2026.csv`, `nyhedsbrev-oktober-kladde.md` og Budget 2026. TJEK: at øvemiljøet bruger projektets instruktioner og filer i en ny chat i projektet.
- Kriterier:
  1. id: instruktioner | beskrivelse: Skriver instruktioner, der er særlige for opgaven, fx tone, regler eller fast format.
  2. id: materiale | beskrivelse: Angiver, hvilke filer eller hvilket materiale der hører til projektet.
  3. id: afproevet | beskrivelse: Stiller et nyt spørgsmål uden at gentage baggrunden og vurderer, om svaret passer.
  4. id: brugbart | beskrivelse: Svaret på testspørgsmålet kan bruges uden større omskrivning, eventuelt efter én rettelse af instruktionerne.
- Hint 1: Hvad forklarer du ChatGPT hver eneste gang, du arbejder med den her opgave? Det er projektets instruktioner.
- Hint 2: Skriv tre ting: hvad projektet er til, hvilke regler og hvilken tone der gælder, og hvilke filer det skal have. Test med et kort spørgsmål.
- Hint 3 (eksempel på god løsning): "Projekt: Klager fra faste kunder. Instruktioner: Svar altid høfligt og konkret. Start med at beklage, forklar kort, hvad der skete, og slut med, hvad vi gør nu. Lov aldrig kompensation, før jeg har godkendt det. Højst 150 ord. Filer: standardkontrakten, FAQ for kundeservice og toneguiden." Derefter: "Kunden spørger, hvornår de hører fra os igen. Skriv et svar." Derefter: "Svaret lovede en dato. Jeg tilføjer: Lov aldrig en dato, jeg ikke selv har nævnt."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Lav et projekt om klager." Ingen instruktioner, ingen test.

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-2`: hvad der kun gælder inde i projektet, hvornår du laver et, og hvor du lægger en kundes filer.

## Miwas afrunding
Din faste opgave har fået sit eget sted, og filerne ligger i projektet. En ledig tid til et kundemøde skal du finde et andet sted. Næste gang får ChatGPT adgang til din kalender, din mail og dine filer.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Grænser for filer og projekter pr. abonnement, navnene Projektindstillinger og Kilder, og hvordan man gemmer et svar som kilde. Den byggede video `mfv-chatgpt-4-3` siger "På Free kan et projekt rumme fem filer". Det står ikke i teksten, før det er tjekket.
- Kilde til fakta: OpenAIs hjælpeside "Projects in ChatGPT", set 14. december 2026, gengivet i specifikationen; ChatGPT på web, set 12. december 2026 (Opret projekt); den byggede video `mfv-chatgpt-4-3`. Gammel lektion 4.3 og trinlisten i `klik-selv.md` (rettet til de danske knapnavne og Nordlys' rigtige filer).

---

# Lektion 2.3: Forbind mail, kalender og filer

- id: chatgpt-2-3
- Modul: 2 · Funktioner
- Niveau: 2
- Måltype: Betjening
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan forbinde et plugin, bestemme, hvad ChatGPT må læse og ændre, og give en første opgave, der passer til adgangen.
- Rytme: kort
- Plankrav hos OpenAI: Abonnement: Alle. TJEK: hvilke plugins Free har.
- Status hos OpenAI: Plugins i sidemenuen, fanerne Plugins og Skills og søgefeltet set på web 12. december 2026. "Installér plugin", Read og Write, Indstillinger → Plugins → Tilladelser og "Tillad læseværktøjer" fra den byggede video `mfv-chatgpt-5-1` (OpenAIs hjælpesider "Administration af apptilladelser" og "Tilknytning og administration af appkonti", december 2026). Et plugin kan indeholde forbundne programmer, skills eller begge; nogle er verificeret af OpenAI (hjælpeside "Plugins in ChatGPT", set 14. december 2026). TJEK: hvornår ChatGPT spørger, før den bruger et plugin, og om man kan sende mail på Free.
- Anslået tid: 9 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Du skal finde plads til et møde med Bølgegrøn Kaffe, {fornavn}. Indtil nu har du selv båret tingene ind til ChatGPT. Hvor meget behøver den egentlig at kunne gøre i din kalender for at hjælpe dig?
- Fallback: Du skal finde plads til et møde med Bølgegrøn Kaffe. Indtil nu har du selv båret tingene ind til ChatGPT. Hvor meget behøver den egentlig at kunne gøre i din kalender for at hjælpe dig?

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Et plugin er et program, du forbinder til ChatGPT, fx din mail, din kalender eller jeres fildrev. Så kan ChatGPT finde og bruge det, du ellers skulle kopiere ind. Den kan fx lede efter en ledig mødetid, mens du bliver i samtalen.

  Du finder dem under Plugins i sidemenuen. Et plugin kan indeholde to ting: en app, som giver adgang til dine data, og en skill, som er en fast måde at løse en opgave på.

  Når du åbner appen i et plugin, ser du, hvad den kan:

  - **Read** er det, den kan læse og søge i. Den kan finde en ledig mødetid.
  - **Write** er det, den kan oprette, ændre og slette. Den kan booke mødet og sende invitationen.

  Når du har installeret pluginet, bestemmer du under Indstillinger → Plugins → Tilladelser, hvad ChatGPT må uden at spørge:

  - **Start med læseadgang.** Vælg Tillad læseværktøjer. Så læser den uden at spørge, men spørger, før den ændrer noget. De fleste opgaver kræver ikke mere, og du kan altid tage stilling til mere adgang senere.
  - **Undgå Tillad alle værktøjer.** Så gør den tingene uden at spørge dig først.

  Tjek, hvem der står bag et plugin, før du installerer det. Nogle er mærket som verificeret af OpenAI.

  Du bruger pluginet ved at skrive @ i skrivefeltet og vælge det.

  Alt, der sender, skal forbi dig. Bed om et udkast, og skriv "Send ikke noget, før jeg har godkendt". Tjek tre ting, før du siger ja: hvem der får den, hvad den lover, og hvad der er vedhæftet. Er der fx en intern fil, kunden ikke skal have? En sendt mail er sendt.

  På arbejdskontoen bestemmer en administrator, hvilke plugins der er tilladt. Kan du ikke se et plugin, så spørg IT.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: sidemenu med Plugins, siden Plugins med søgefeltet "Søg efter plugins", pluginsiden for Google Calendar med appen og dens Read- og Write-værktøjer, knappen "Installér plugin", Indstillinger med Plugins under Integrationer, appens side med Tilladelser, skrivefelt med @-menuen og tre færdige prompts. Skal stemme med den byggede øvelse "Forbind et plugin" (11 trin). TJEK: at trinene nedenfor er de samme som i den byggede øvelse. Googles egen login-skærm vises ikke.
- Hjælp: Vist. Markering og hints fra start.
- Miwas indledning: Kim skal finde en mødetid med Bølgegrøn Kaffe. Du forbinder Nordlys' kalender og lader ChatGPT læse i den.
- Trin:
  1. instruktion: Find det sted, hvor du forbinder andre programmer. | mål: Plugins i sidemenuen | kvittering: Her ligger alle plugins. | fejlklik: Bibliotek: Det er dine filer og billeder. Du leder efter Plugins. | hint: Plugins lyser op
  2. instruktion: Find kalenderen. Søgeordet står klar. | mål: Søg efter plugins → Google Calendar | kvittering: Der er den. | fejlklik: Gmail: Det er mailen. Du skal bruge kalenderen. | hint: Søgefeltet lyser op
  3. instruktion: Se, hvad pluginet indeholder. | mål: Appen Google Calendar i pluginet | kvittering: Her ser du, hvad appen kan læse, og hvad den kan ændre. | fejlklik: Installér plugin: Se først, hvad det kan. | hint: Appen lyser op
  4. instruktion: Find det, appen kan ændre. | mål: Write | kvittering: Rigtigt. Write er det, den kan oprette, ændre og slette. Read er det, den kan læse. | fejlklik: Read: Det er det, den kan læse. Du leder efter det, den kan ændre. | hint: Write lyser op
  5. instruktion: Installér pluginet. | mål: Installér plugin | kvittering: Installeret. Kim har logget ind med Nordlys' Google-konto. | fejlklik: Luk: Så bliver det ikke installeret. | hint: Installér plugin lyser op
  6. instruktion: Nu bestemmer du, hvad ChatGPT må. Åbn indstillingerne. | mål: Kim Lund → Indstillinger | kvittering: Godt. | fejlklik: Plugins i sidemenuen: Dér finder du nye plugins. Tilladelserne ligger i indstillingerne. | hint: Kim Lund lyser op
  7. instruktion: Find dine plugins i indstillingerne. | mål: Plugins (under Integrationer) | kvittering: Her ligger de plugins, du har installeret. | fejlklik: Datastyring: Det handler om træning. Du leder efter Plugins. | hint: Plugins lyser op
  8. instruktion: Åbn kalenderen. | mål: Google Calendar | kvittering: Ja. | fejlklik: Et andet plugin: Du skal bruge kalenderen. | hint: Google Calendar lyser op
  9. instruktion: Find det sted, hvor du bestemmer, hvad den må. | mål: Tilladelser | kvittering: Her vælger du adgang. | fejlklik: Afbryd forbindelse: Så fjerner du pluginet igen. | hint: Tilladelser lyser op
  10. instruktion: Lad ChatGPT læse uden at spørge, men spørge, før den ændrer noget. | mål: Tillad læseværktøjer | kvittering: Valgt. Den læser selv og spørger, før den ændrer. | fejlklik: Tillad alle værktøjer: Så ændrer den også uden at spørge dig først. | hint: Tillad læseværktøjer lyser op
  11. instruktion: Tilbage i chatten. Skriv @, vælg Google Calendar, og vælg den første opgave, der passer til læseadgang. | mål: "Find tre ledige tider på 45 minutter i min kalender i næste uge mellem kl. 9 og 15. Du skal kun læse, ikke oprette noget." | kvittering: Svaret foreslår tre tider ud fra kalenderen. Mødet booker du selv. | fejlklik: "Book et møde med kunden på torsdag kl. 10, og send invitationen.": Den kræver, at ChatGPT ændrer og sender. Start med at lade den læse. "Ryd op i min kalender, og slet det, der ikke er vigtigt.": Så lader du ChatGPT selv vælge, hvad der skal slettes. | hint: Den rigtige prompt lyser op
- Miwas afrunding: Du gav adgang til at finde ledige tider og lod den kigge først. Det er stadig dig, der booker mødet.

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-3`: hvad et plugin er, hvad der altid skal forbi dig, og hvem der bestemmer på arbejdskontoen.

## Miwas afrunding
Du har fundet plads i kalenderen, og ChatGPT har kun fået læseadgang. Mens vi venter på mødet, tager vi fat på det, der går igen i næsten alle klagesager. Næste gang bygger du din egen udgave af ChatGPT til det.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Ordet plugin (hed tidligere apps og connectors), hvor tilladelserne ligger, navnene Read, Write, "Tillad læseværktøjer" og "Tillad alle værktøjer", hvilke plugins Free har, og om man kan sende mail på Free.
- Kilde til fakta: ChatGPT på web, set 12. december 2026; den byggede video `mfv-chatgpt-5-1` (skærme fra chatgpt.com og OpenAIs hjælpesider); OpenAIs hjælpeside "Plugins in ChatGPT", set 14. december 2026, gengivet i specifikationen. Gammel lektion 5.1 (de tre prompts er nu trin 11) og de sidste linjer fra gammel 5.2 "Lad ChatGPT sende dine mails".
- Fra den redigerede udgave (20. december 2026): Den frie opgave fra gammel 5.2 (udkast til en mødeinvitation med en indbygget fejl) er ikke med her; den kan bruges i "Følg med, godkend og stop".

---

# Lektion 2.4: Byg din egen GPT

- id: chatgpt-2-4
- Modul: 2 · Funktioner
- Niveau: 2
- Måltype: Betjening + skrivning
- Hjælp: Vist
- Kæde: Agenter
- Læringsmål (én sætning): Du har bygget en GPT til en opgave, du løser ofte, og ved, hvornår en GPT er nok, og hvornår det skal være en skill.
- Rytme: dobbelt øvelse
- Plankrav hos OpenAI: Abonnement: Plus for at bygge. På Free og Go øver brugeren i øvelseskopien. TJEK: om Free og Go kan bruge andres GPT'er.
- Status hos OpenAI: Egne GPT'er står under Plus på prissiden; planlagte opgaver virker ikke i GPT'er; OpenAI har skrevet, at GPT'er bliver ved med at findes og senere kan laves om til agenter i arbejdsområdet (OpenAIs prisside og hjælpesider, set 14. december 2026). TJEK: hvor man opretter en GPT i appen i dag, hvad felterne hedder, og hvad delingsvalgene hedder. Skærmen er ikke set siden november.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Tænk på {opgave_1}, {fornavn}. Hvis en ny kollega skulle tage første udkast hver gang, hvad ville du så fortælle på den første arbejdsdag? Det giver du nu til en fast hjælper.
- Fallback: Forestil dig, at en kollega skal skrive det første udkast til svar på alle nye klager. Hvad ville du fortælle, inden den første mail landede? Det giver du nu til en fast hjælper.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): En GPT er din egen udgave af ChatGPT med faste instruktioner og filer. Du kan åbne den igen og igen og dele den med andre.

  Du bruger den til en opgave, du løser ofte på samme måde, når du ikke har adgang til skills. Hos Nordlys samler Kim det, Kim plejer at fortælle om et godt klagesvar. Det er det, alle på Plus kan bygge i deres egen konto. Har du ikke Plus, øver du her på platformen.

  En GPT har tre dele:

  - **Hvad den skal gøre, og for hvem.** "Du skriver første udkast til svar på klager fra erhvervskunder i en logistikvirksomhed."
  - **Hvordan den skal svare.** "Høflig og konkret. Beklag én gang. Højst 150 ord. Lov aldrig kompensation."
  - **Hvilke filer den skal bygge på.** FAQ for kundeservice og toneguiden.

  Tre ting ligner hinanden:

  - **Et projekt** er en mappe til ét emne, fx én kunde som Bølgegrøn Kaffe.
  - **En GPT** er en fast hjælper til én slags opgave, fx klagesvar, uanset hvilken kunde der har skrevet.
  - **En skill** er en arbejdsgang, ChatGPT selv finder frem, når opgaven passer. Den kræver Business eller Enterprise.

  Prøv din GPT med tre forskellige opgaver, før du deler den. Læg aldrig kundedata i filerne, og tjek, hvem der kan åbne den. Start med kun dig selv.

  Planlagte opgaver virker ikke i en GPT.
- Video, titel: Byg din egen GPT
- Video, længde: 1:50
- Video, manuskript:
  1. Skærm: Kim åbner ChatGPT med en ny klage fra en erhvervskunde.
     Speak: "En GPT er din egen udgave af ChatGPT med faste instruktioner og filer. Du bruger den til en opgave, du løser ofte på samme måde. Kim svarer på klager hver uge, så Kim bygger en GPT til det."
  2. Skærm: Kim åbner GPT'er og vælger at oprette en ny. (TJEK: placering og knapnavne.)
     Speak: "Du opretter den under GPT'er. Det kræver Plus."
  3. Skærm: Feltet til navnet. Kim skriver "Udkast til klagesvar".
     Speak: "Giv den et navn, der siger, hvad den er til."
  4. Skærm: Feltet til instruktioner. To korte afsnit skrives ind.
     Speak: "Skriv hvad den skal gøre og for hvem. Og hvordan den skal svare: tone, længde og hvad den aldrig må love."
  5. Skærm: Kim tilføjer FAQ kundeservice og toneguiden. CRM-udtrækket bliver liggende.
     Speak: "Læg de filer ind, den skal bygge på. Aldrig kundedata."
  6. Skærm: Prøvevinduet ved siden af. Kim sender tre forskellige klager én ad gangen og retter én linje i instruktionerne.
     Speak: "Prøv den med tre forskellige opgaver, før du deler den. Ret den linje, der ikke virker."
  7. Skærm: Delingsvalget. Kim vælger, at kun Kim kan åbne den. (TJEK: navnet på valget.)
     Speak: "Tjek, hvem der kan åbne den. Start med kun dig."
  8. Skærm: En linje med teksten "Næste gang i Skills og agenter: Byg en agent til teamet" over GPT'ens side. (Teaser, 7 sek.)
     Speak: "Det var alt fra Byg din egen GPT. På næste side får du selv lov til at prøve. Senere i forløbet starter du herfra, når du bygger en agent til hele teamet."

## KLIK SELV
- Skærme: sidemenu, siden GPT'er med knappen til at oprette en ny, editoren med felterne navn, instruktioner og filer, filvælger med Nordlys' filer, delingsvalg. TJEK: alle skærme. De skal bygges efter den rigtige editor, når den er set.
- Hjælp: Vist. Markering og hints fra start.
- Sammenhæng: Klik selv viser stederne med færdig tekst. Tekstfeltet bagefter er at skrive dine egne instruktioner.
- Miwas indledning: Byg Kims GPT til første udkast til klagesvar. Jeg giver dig én ting ad gangen.
- Trin:
  1. instruktion: Find det sted, hvor dine GPT'er ligger. | mål: GPT'er (TJEK placering) | kvittering: Her ligger de GPT'er, du har bygget og brugt. | fejlklik: Projekter: Et projekt er en mappe til ét emne. Du skal bygge en fast hjælper. | hint: GPT'er lyser op
  2. instruktion: Opret en ny GPT. | mål: Opret (TJEK knappens navn) | kvittering: Editoren er åben. | fejlklik: En eksisterende GPT: Den åbner bare den. Du skal lave en ny. | hint: Opret lyser op
  3. instruktion: Giv den et navn, der siger, hvad den er til. Vælg det forslag, der passer bedst. | mål: "Udkast til klagesvar" | kvittering: Et navn, du og dine kolleger forstår. | fejlklik: "Min GPT": Det siger ikke, hvad den er til. | hint: Det rigtige navn lyser op
  4. instruktion: Instruktionerne står klar. Sæt dem ind i det rigtige felt. | mål: Feltet til instruktioner | kvittering: Instruktionerne er sat ind. | fejlklik: Beskrivelse: Den fortæller andre, hvad GPT'en er. Instruktionerne er til GPT'en selv. (TJEK feltets navn) | hint: Feltet lyser op
  5. instruktion: Læg den fil ind, der siger, hvordan I svarer kunder. | mål: FAQ kundeservice | kvittering: Nu bygger den på jeres egne svar. | fejlklik: CRM-udtræk: Det har kundedata. Læg aldrig kundedata i en GPT. | hint: FAQ kundeservice lyser op
  6. instruktion: Vælg, hvem der kan åbne den. Start forsigtigt. | mål: Kun mig (TJEK navnet) | kvittering: Gemt. Kun du kan åbne den, til du har prøvet den af. | fejlklik: Alle med linket: Så kan andre åbne den, før du har prøvet den. | hint: Kun mig lyser op
- Miwas afrunding: GPT'en er gemt, og kun du kan åbne den, til den er prøvet af. Nu skriver du instruktionerne til din egen.

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, løsning (Vist)
- Opgave, egen opgave (med pladsholdere): Du bruger tid på {opgave_1}. Skriv instruktionerne til en GPT, der hjælper dig med den, i de tre dele: hvad den skal gøre og for hvem, hvordan den skal svare, og hvilke filer den skal bygge på. Prøv den på én opgave. Skriv ikke navne eller fortrolige tal.
- Opgave, egen opgave (fallback): Vælg en opgave, du løser ofte på samme måde. Skriv instruktionerne til en GPT, der hjælper dig med den, i de tre dele: hvad den skal gøre og for hvem, hvordan den skal svare, og hvilke filer den skal bygge på. Prøv den på én opgave. Skriv ikke navne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Skriv instruktionerne til Kims GPT, der laver første udkast til svar på klager fra erhvervskunder som Bølgegrøn Kaffe. Hvem skriver den til, hvordan skal svaret lyde, og hvilke filer skal den bruge? Prøv den på klagen over tre forsinkede leverancer.
- Opgave, rollevariant salg: Skriv instruktionerne til en GPT, der skriver første udkast til tilbud på lagerplads ud fra prislisten for 2026. Prøv den på et tilbud til Kragsø Vin.
- Opgave, rollevariant marketing: Skriv instruktionerne til en GPT, der skriver LinkedIn-opslag i Nordlys' tone. Prøv den på et opslag om julefristerne.
- Opgave, rollevariant økonomi: Skriv instruktionerne til en GPT, der forklarer budgetafvigelser til ledelsen i højst 100 ord. Prøv den på afvigelsen i 'Omsætning lager'.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Nordlys' filer: `faq-kundeservice.md`, `tone-of-voice-nordlys.md`, `prisliste-2026.csv` og Budget 2026. TJEK: om øvemiljøet kan køre en GPT med brugerens instruktioner. Kan det ikke det, skriver brugeren instruktionerne som første besked og prøver i samme chat.
- Kriterier:
  1. id: opgave_modtager | beskrivelse: Siger, hvad GPT'en skal gøre, og for hvem.
  2. id: svarform | beskrivelse: Siger, hvordan den skal svare, fx tone, længde eller hvad den ikke må love.
  3. id: filer | beskrivelse: Peger på de filer, den skal bygge på.
  4. id: intet_fortroligt | beskrivelse: Instruktioner og filer indeholder ikke navne, kundedata eller fortrolige tal. | skal: ja
- Hint 1: Hvad ville du sige til en ny kollega, der skulle overtage opgaven? Det er instruktionerne.
- Hint 2: Skriv tre korte afsnit med overskrifterne "Opgave", "Sådan svarer du" og "Filer".
- Hint 3 (eksempel på god løsning): "Opgave: Du skriver første udkast til svar på klager fra erhvervskunder i en logistikvirksomhed. Udkastet læses af en medarbejder i kundeservice, før det sendes. Sådan svarer du: Høflig og konkret. Beklag én gang. Forklar kort årsagen, og sig, hvad vi gør nu. Lov aldrig kompensation eller datoer. Højst 150 ord. Filer: Byg på FAQ for kundeservice og toneguiden. Står svaret ikke i filerne, så sig det."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Du er en hjælpsom assistent, der svarer på klager. Brug kundelisten."

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-4`: forskellen på projekt, GPT og skill, de tre dele, og hvad du tjekker, før du deler.

## Miwas afrunding
Du har beskrevet, hvad et klagesvar skal indeholde, og har en fast hjælper til det. Senere bygger du en agent, hele teamet kan bruge. Er det især rækkefølgen af trinene, du vil gemme, så tag en af dine gode samtaler frem. Næste gang gemmer du den som en skill.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvor man opretter en GPT, felternes navne, delingsvalgene, plankravet, og OpenAIs plan om at gøre GPT'er til agenter i arbejdsområdet.
- Kilde til fakta: OpenAIs prisside og hjælpesider, set 14. december 2026, gengivet i specifikationen. Ny lektion. Hele klik selv er TJEK.

---

# Lektion 2.5: Byg din første skill

- id: chatgpt-2-5
- Modul: 2 · Funktioner
- Niveau: 2
- Måltype: Betjening + skrivning
- Hjælp: Vist
- Kæde: Skills
- Læringsmål (én sætning): Du har beskrevet en opgave, du løser ofte, som en skill med de fire dele og afprøvet den på et nyt eksempel.
- Rytme: dobbelt øvelse
- Plankrav hos OpenAI: Abonnement: Business og Enterprise. På Free, Go og Plus foregår alt i øvelseskopien. TJEK: om Plus har fået skills.
- Status hos OpenAI: Skills findes på Business, Enterprise og Edu, ligger under Plugins på fanen Skills, kan laves ved at chatte, i en editor eller ved at hente en fil ind, og egne skills følger ikke automatisk med mellem appen på computeren og web (OpenAIs hjælpeside "Skills in ChatGPT", set 14. december 2026). Fanen Skills set på web 12. december 2026. Knappen Tilføj fra den byggede video `mfv-chatgpt-7-1`. TJEK: hvad de tre valg under Tilføj hedder på dansk.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Hvilke trin går igen, når du arbejder med {opgave_1}, {fornavn}? Tænk på en gang, hvor du blev glad for resultatet. Den fremgangsmåde gemmer du nu, så du ikke skal forklare den igen.
- Fallback: Tænk på et klagesvar, du gerne ville skrive igen. Denne gang ser vi på, hvordan du nåede frem til det. Den fremgangsmåde gemmer du nu, så du ikke skal forklare den igen.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Skills findes på Business og Enterprise. Har du Free, Go eller Plus, øver du her på platformen.

  En skill er en gemt arbejdsgang, som ChatGPT kan bruge igen. Den bruges til en opgave, du har løst mindst tre gange på samme måde, og som skal se ens ud hver gang. Så har du allerede en lille opskrift. Den lange forklaring står i Forstå AI-lektionen "Forstå, hvad en skill er".

  Fortæl fire ting:

  - **Hvornår den skal bruges.** "Når jeg skal svare på en klage fra en erhvervskunde."
  - **Hvad den skal have.** "Kundens besked og hvad der faktisk skete."
  - **Hvilke trin den skal tage.** "Beklag. Forklar kort årsagen. Sig, hvad vi gør nu. Lov ikke kompensation."
  - **Hvordan resultatet skal se ud.** "Højst 150 ord, høflig tone, ingen fagord."

  Den hurtigste vej: Løs opgaven godt i en chat, og bed ChatGPT lave en skill ud fra samtalen. Du kan også starte under Plugins → Skills → Tilføj og lave den ved at chatte, i en editor eller ved at hente en fil ind.

  Prøv den altid af på et nyt eksempel, ikke det, den blev lavet ud fra. Passer resultatet ikke, så find det trin, der gik galt, og ret det.

  Skriv aldrig kundenavne eller andet fortroligt ind i en skill. Den kan blive delt.

  Din skill følger ikke automatisk med mellem appen på computeren og web.
- Video, titel: Byg din første skill
- Video, længde: 1:40
- Video, manuskript:
  1. Skærm: Kim på Nordlys' Business-konto. En chat, hvor Kim lige har svaret godt på en klage.
     Speak: "En skill er en gemt arbejdsgang. Den fortæller ChatGPT, hvordan en bestemt slags opgave skal løses, trin for trin og i samme format hver gang. Skills findes på Business og Enterprise."
  2. Skærm: Tre linjer glider frem: "Dine instruktioner: alt, du laver", "Projekt: én kunde", "Skill: én slags opgave, på tværs".
     Speak: "Dine instruktioner gælder alt, du laver. Et projekt samler én kunde. En skill kan bruges på tværs af samtaler og projekter, og den kan deles."
  3. Skærm: Kim skriver i samme chat: "Lav en skill ud fra den måde, vi lige har svaret på klagen."
     Speak: "Lav en skill, når du har løst opgaven mindst tre gange på samme måde. Den hurtigste vej er at bede ChatGPT lave den ud fra en samtale, hvor opgaven er løst godt."
  4. Skærm: ChatGPT viser skillen med fire overskrifter: Hvornår, Skal have, Trin, Resultat. Kim klikker Installer.
     Speak: "Den skal have fire ting: hvornår den bruges, hvad den skal have, trinene, og hvordan resultatet ser ud."
  5. Skærm: Plugins → fanen Skills. Den nye skill står i listen. Tilføj lyser op.
     Speak: "Dine skills ligger under Plugins, på fanen Skills. Under Tilføj kan du også lave en ved at chatte eller i en editor."
  6. Skærm: Kim sender en ny klage fra en anden kunde. Svaret glemmer at sige, hvornår kunden hører fra Nordlys. Kim retter trin tre.
     Speak: "Prøv den altid på et nyt eksempel. Går noget galt, så ret det trin, der gik galt."
  7. Skærm: Et kundenavn i skillen streges over.
     Speak: "Skriv aldrig kundenavne ind i en skill. Den kan blive delt."
  8. Skærm: Fanen Skills med filtrene for egne og delte skills. Teksten "Næste gang: Brug en skill" står over. (Teaser, 6 sek.)
     Speak: "Det var alt fra Byg din første skill. På næste side får du selv lov til at prøve. Og næste gang starter du lige her, på fanen Skills."

## KLIK SELV
- Skærme: ChatGPT med Kim Lund på Nordlys' Business-konto, siden Plugins med fanerne Plugins og Skills, menuen Tilføj med tre valg, en chat, hvor skillen bliver lavet, tre færdige beskrivelser af opgaven, skillen med knappen Installer.
- Hjælp: Vist. Markering og hints fra start.
- Miwas indledning: Byg Kims skill til svar på klager. Den laves ved at chatte.
- Trin:
  1. instruktion: Find det sted, hvor skills ligger. | mål: Plugins i sidemenuen | kvittering: Godt. | fejlklik: Bibliotek: Det er dine filer og billeder. Skills ligger under Plugins. | hint: Plugins lyser op
  2. instruktion: Åbn fanen med skills. | mål: Skills | kvittering: Her ligger dine skills og dem, andre har delt med dig. | fejlklik: Plugins-fanen: Den viser programmer, du kan forbinde. Du leder efter Skills. | hint: Fanen Skills lyser op
  3. instruktion: Lav en ny skill. | mål: Tilføj | kvittering: Du kan lave en ved at chatte, i en editor eller ved at hente en fil ind. | fejlklik: En skill i listen: Den åbner bare den. Du skal lave en ny. | hint: Tilføj lyser op
  4. instruktion: Vælg at lave den ved at chatte med ChatGPT. | mål: Opret i en chat (TJEK det danske navn) | kvittering: En chat åbner, hvor du beskriver opgaven. | fejlklik: Hent fil: Du har ingen fil. Lav den ved at chatte. | hint: Valget lyser op
  5. instruktion: Beskriv opgaven. Vælg den beskrivelse, der er præcis nok til en skill. | mål: "Når en erhvervskunde klager over en levering: Beklag konkret, forklar årsagen i én sætning, sig, hvad vi gør nu, og hvornår kunden hører fra os. Lov ikke kompensation. Højst 150 ord." | kvittering: Den har hvornår, trin og format. Skillen bliver skrevet ud fra den. | fejlklik: "Lav en skill, der svarer godt på klager.": Den siger hverken hvornår, hvilke trin eller hvordan svaret skal se ud. | hint: Den rigtige beskrivelse lyser op
  6. instruktion: ChatGPT har skrevet skillen. Installer den. | mål: Installer | kvittering: Installeret. Den ligger nu på fanen Skills. | fejlklik: Del: Prøv den af, før du deler den. | hint: Installer lyser op
- Miwas afrunding: Skillen er installeret. Nu skriver du de fire ting til din egen.

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, løsning (Vist)
- Opgave, egen opgave (med pladsholdere): Vælg en opgave inden for {opgave_1}, som du løser på samme måde hver gang. Beskriv den som en skill med de fire dele. Prøv den på et nyt eksempel, og ret mindst ét trin bagefter. Skriv ikke navne, personoplysninger eller fortrolige tal.
- Opgave, egen opgave (fallback): Vælg en opgave fra dit arbejde, som du løser på samme måde hver gang. Beskriv den som en skill med de fire dele. Prøv den på et nyt eksempel, og ret mindst ét trin bagefter. Skriv ikke navne, personoplysninger eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Svaret til Bølgegrøn Kaffe er klar, og Kim vil gemme fremgangsmåden. Beskriv en skill til klagesvar med de fire dele, så den kan bruges til andre klager. Prøv den på en ny klage fra en anden kunde, og ret mindst ét trin ud fra resultatet.
- Opgave, rollevariant salg: Beskriv en skill til opfølgning efter et salgsmøde med de fire dele. Prøv den på et møde med Kragsø Vin om lagerplads, og ret mindst ét trin.
- Opgave, rollevariant marketing: Beskriv en skill til LinkedIn-opslag i Nordlys' tone med de fire dele. Prøv den på et opslag om julefristerne, og ret mindst ét trin.
- Opgave, rollevariant økonomi: Beskriv en skill til den månedlige forklaring af budgetafvigelser med de fire dele. Prøv den på Budget 2026, og ret mindst ét trin.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): En ny, kort klage fra en opdigtet kunde til afprøvning: "Hej. Vores palleleje er faktureret to gange i oktober. Det er anden gang i år. Hvad sker der?" (ny tekst i øvemiljøet). TJEK: om øvemiljøet kan gemme og køre en skill. Kan det ikke det, skriver brugeren skillen i chatten og beder ChatGPT følge den på det nye eksempel.
- Kriterier:
  1. id: hvornaar | beskrivelse: Angiver, hvilken slags opgave skillen er til.
  2. id: trin_format | beskrivelse: Beskriver trinene og et fast format for resultatet.
  3. id: nyt_eksempel | beskrivelse: Afprøver skillen på et andet eksempel end det, den er skrevet ud fra, og retter mindst ét trin.
  4. id: kan_deles | beskrivelse: Skillen indeholder ingen navne eller fortrolige oplysninger. | skal: ja
- Hint 1: Hvilke trin tager du hver gang, uden at tænke over det? Skriv dem i rækkefølge.
- Hint 2: Brug de fire overskrifter: hvornår, hvad den skal have, trinene, formatet. Test med et eksempel, du ikke har brugt før.
- Hint 3 (eksempel på god løsning): "Skill: Svar på klage fra erhvervskunde. Bruges, når en kunde klager over en levering. Skal have: kundens besked og hvad der faktisk skete. Trin: 1. Beklag konkret. 2. Forklar årsagen i én sætning. 3. Skriv, hvad vi gør nu, og hvornår kunden hører fra os. 4. Lov ikke kompensation. Format: højst 150 ord, høflig, ingen fagord." Derefter en test med en ny klage. Derefter: "Svaret glemte at sige, hvornår kunden hører fra os. Jeg retter trin 3 til: Skriv altid, hvornår kunden hører fra os. Brug kun en dato, jeg har bekræftet, og spørg mig, hvis den mangler."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Lav en skill, der svarer godt på klager fra Bølgegrøn Kaffe."

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-5`: hvornår en opgave er klar til at blive en skill, den hurtigste vej til at lave en, og hvad der aldrig må stå i den.

## Miwas afrunding
Nu har du din egen måde at gribe en klage an på, gemt og prøvet af. Kundeservice har også delt en. Næste gang bruger du begge.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Plankravet (TJEK for Plus), navnene på valgene under Tilføj, og om skills følger med mellem computer og web. De fire dele og reglen om at teste på et nyt eksempel forælder ikke.
- Kilde til fakta: OpenAIs hjælpeside "Skills in ChatGPT", set 14. december 2026, gengivet i specifikationen; ChatGPT på web, set 12. december 2026 (fanen Skills); den byggede video `mfv-chatgpt-7-1`. Gammel lektion 7.1 "Gem en arbejdsgang som en skill" (øvelse, kriterier og hints er beholdt; kriterie 4 er nu et skal-kriterie).

---

# Lektion 2.6: Brug en skill

- id: chatgpt-2-6
- Modul: 2 · Funktioner
- Niveau: 2
- Måltype: Betjening
- Hjælp: Støttet
- Kæde: Skills
- Læringsmål (én sætning): Du kan bruge din egen og en delt skill og se, at ChatGPT bruger den.
- Rytme: kort
- Plankrav hos OpenAI: Abonnement: Business og Enterprise. TJEK. På Free, Go og Plus foregår alt i øvelseskopien.
- Status hos OpenAI: ChatGPT bruger selv en skill, når opgaven passer (OpenAIs hjælpeside "Skills in ChatGPT", set 14. december 2026). TJEK: om man kan vælge en skill direkte i skrivefeltet, hvordan man ser, at den er brugt, og hvad grupperne i listen hedder på dansk (installeret, lavet af dig, delt med dig, delt af arbejdsområdet).
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Husker du "Byg din første skill", {fornavn}? Nu ligger der flere slags skills på listen. Vi finder den, kundeservice har delt med dig, og prøver den på en klage, du kender.
- Fallback: Husker du "Byg din første skill"? Nu ligger der flere slags skills på listen. Vi finder den, kundeservice har delt med dig, og prøver den på en klage, du kender.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Når du har en skill, finder ChatGPT den selv frem, når opgaven passer. Du får samme resultat hver gang uden at skrive prompten igen. Derfor er beskrivelsen af, hvornår den skal bruges, vigtig.

  Du ser dine skills under Plugins, på fanen Skills. De ligger i fire grupper:

  - **Installeret:** de skills, ChatGPT kan bruge for dig nu.
  - **Lavet af dig:** dem, du selv har bygget.
  - **Delt med dig:** dem, en kollega har delt med dig.
  - **Delt af jeres arbejdsområde:** dem, virksomheden har gjort tilgængelige for alle.

  Du bruger en skill ved at give ChatGPT en opgave, der passer til den. Skriv opgaven med dine egne ord, som du plejer. Passer den til skillen, bruger ChatGPT den. Læs svaret, og se efter de trin, du forventede: Følger det skillens trin og format? Gør det ikke, så tjek, at skillen er installeret.

  Henter du en skill udefra, så læs den, før du installerer den. Tjek, hvem der har lavet den, og hvad den beder ChatGPT om at gøre. Er der trin, du ville tøve med at bede en kollega udføre? En skill er instruktioner, og dem følger ChatGPT.

  Selv når opbygningen passer, kan en dato være forkert. Sammenlign med kundens mail, før du sender noget.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: ChatGPT med Kim Lund på Nordlys' Business-konto, siden Plugins med fanen Skills, listen med grupperne, den delte skill "Svar på klager" fra kundeservice med knappen Installer, ny chat med klagen fra Bølgegrøn Kaffe klar i skrivefeltet, svar, der følger skillens format.
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Miwas indledning: Kundeservice har delt en skill til klagesvar med Kim. Find den, og brug den på klagen fra Bølgegrøn Kaffe.
- Trin:
  1. instruktion: Find det sted, hvor dine skills ligger. | mål: Plugins i sidemenuen | kvittering: Godt. | fejlklik: Projekter: Projekter er mapper til et emne. Skills ligger et andet sted. | hint: efter 2 fejlklik, ingen markering: "Samme sted som i 'Byg din første skill'."
  2. instruktion: Åbn fanen med skills. | mål: Skills | kvittering: Her er dine egne og dem, andre har delt. | fejlklik: Plugins-fanen: Den viser programmer. Du leder efter skills. | hint: efter 2 fejlklik, ingen markering: "Der er to faner øverst."
  3. instruktion: Find den skill, kundeservice har delt med dig. | mål: Delt med dig → Svar på klager | kvittering: Der er den. Delt af kundeservice. | fejlklik: Lavet af dig: Det er dine egne. Du leder efter en, en kollega har delt. | hint: efter 2 fejlklik, ingen markering: "Se efter gruppen med det, andre har delt med dig."
  4. instruktion: Installer den, så ChatGPT kan bruge den. | mål: Installer | kvittering: Installeret. | fejlklik: Del: Du skal ikke dele den videre. Du skal bruge den. | hint: efter 2 fejlklik, ingen markering: "Den skal være installeret, før ChatGPT kan bruge den."
  5. instruktion: Start en ny chat, og send klagen fra Bølgegrøn Kaffe, der står klar. | mål: Ny chat → Send | kvittering: Svaret følger skillens trin: beklager, forklarer, siger hvad der sker nu og hvornår. | fejlklik: En gammel samtale: Start en ny chat til den nye klage. | hint: efter 2 fejlklik, ingen markering: "Ny chat først, så Send."
- Miwas afrunding: ChatGPT fandt selv skillen frem, og du kan genkende trinene i svaret. Nu kan du vurdere, om teksten passer til kunden.

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-6`: hvor dine skills ligger, hvem der kan have delt en skill med dig, og hvad du tjekker, før du henter en udefra.

## Miwas afrunding
Nu har du både bygget og brugt en skill. Det meste af klagesvaret kan bruges, men ét afsnit lyder som et brev fra en myndighed. Næste gang retter du et langt udkast ét afsnit ad gangen.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Gruppernes navne, om man kan vælge en skill direkte i skrivefeltet, og hvordan appen viser, at en skill er brugt.
- Kilde til fakta: OpenAIs hjælpeside "Skills in ChatGPT", set 14. december 2026, gengivet i specifikationen. Ny lektion. **Ny fil:** den delte skill "Svar på klager" fra kundeservice i øvelseskopien.

---

# Lektion 2.7: Skriv og ret lange tekster

- id: chatgpt-2-7
- Modul: 2 · Funktioner
- Niveau: 2
- Måltype: Formulering
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan få et langt udkast og rette det ét afsnit ad gangen i stedet for at bede om en helt ny tekst.
- Rytme: standard
- Plankrav hos OpenAI: Abonnement: Alle.
- Status hos OpenAI: Canvas findes ikke længere. Lange svar kommer i et kort, der hedder Skrivning, med knapper til at kopiere og udvide (set på web 12. december 2026). TJEK: om man kan markere tekst i kortet og bede om en ændring kun dér, og om kortet gemmer tidligere versioner.
- Anslået tid: 9 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Når du skriver til {modtagere}, {fornavn}, er der tit en sætning, du vil beholde ord for ord. Nu får du resten rettet, uden at den forsvinder.
- Fallback: Den første sætning i svaret til kunden sidder lige i skabet. Den næste er tre linjer lang. Nu retter du den ene uden at miste den anden.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Lange svar kommer som en skriveblok, du kan rette i. Appen kalder den Skrivning. Du bruger den til tekster på mere end en halv side: et svar på en klage, et notat, et nyhedsbrev. Blokken kan udvides, så du kan læse og rette som i et dokument.

  Den vigtigste vane er at rette i teksten og ikke starte forfra. Beder du om "en ny version", får du en helt anden tekst, og det gode fra første udkast forsvinder. Find derfor først det, du vil beholde. Er indledningen god, skal den ikke skrives om, bare fordi afslutningen er uklar.

  Gør sådan:

  1. Få et første udkast.
  2. Læs det, og find det ene sted, der halter mest.
  3. Bed om en ændring kun dér: "Gør andet afsnit kortere, og behold resten uændret."
  4. Læs afsnittet i sammenhæng, og gentag, til teksten er klar.

  To ting sparer tid:

  - **Stop efter tre rettelser.** Skal du rette mere end det, var bestillingen ikke god nok. Fik du fx fortalt, hvad kunden især var utilfreds med? Så er det hurtigere at begynde forfra med en bedre beskrivelse.
  - **Ret selv de små ting.** Du kan skrive direkte i blokken. Det er tit hurtigere at rette et ord end at forklare ChatGPT, hvilket ord der skal rettes.

  Læs hele teksten, før du sender den. Tjek navne, datoer og løfter. Er der sneget sig en ny aftale ind, mens du rettede sproget? Hvordan du tjekker, står i Forstå AI-lektionen "Tjek arbejdet, før du sender".
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, løsning (Vist)
- Opgave, egen opgave (med pladsholdere): Du nævnte {opgave_1}. Vælg en længere tekst derfra, som du skal skrive snart. Få et udkast, og ret det mindst to gange, ét sted ad gangen. Sig mindst én gang, hvad der skal stå uændret. Fjern navne, personoplysninger og fortrolige tal, før du skriver.
- Opgave, egen opgave (fallback): Vælg en længere tekst, du skal skrive snart, fx en mail, et notat eller en vejledning. Få et udkast, og ret det mindst to gange, ét sted ad gangen. Sig mindst én gang, hvad der skal stå uændret. Fjern navne, personoplysninger og fortrolige tal, før du skriver.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim skal svare på klagen fra Bølgegrøn Kaffe. Bed om et udkast til svaret, og ret det i mindst to omgange, ét sted ad gangen. Skriv mindst én gang, hvad der skal stå uændret. Læs til sidst mailen, som kunden ville læse den.
- Opgave, rollevariant salg: Du skal skrive et tilbud på lagerplads til Kragsø Vin. Få et udkast ud fra prislisten for 2026, og ret det mindst to gange, ét sted ad gangen. Sig mindst én gang, hvad der skal stå uændret.
- Opgave, rollevariant marketing: Du skal gøre oktobernyhedsbrevet færdigt. Vedhæft kladden, få et nyt udkast, og ret det mindst to gange, ét sted ad gangen. Sig mindst én gang, hvad der skal stå uændret.
- Opgave, rollevariant økonomi: Du skal skrive en halv side til ledelsen om, hvorfor omsætningen ligger over budget. Få et udkast ud fra Budget 2026, og ret det mindst to gange, ét sted ad gangen. Sig mindst én gang, hvad der skal stå uændret.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Klagen fra Bølgegrøn Kaffe i øvemiljøets mail. `prisliste-2026.csv`, `nyhedsbrev-oktober-kladde.md` og Budget 2026 til rollevarianterne. TJEK: om øvemiljøet viser lange svar som en blok, der kan rettes afsnit for afsnit.
- Kriterier:
  1. id: afgraenset_rettelse | beskrivelse: Beder om en ændring i en bestemt del af teksten i stedet for at bede om en helt ny tekst.
  2. id: flere_runder | beskrivelse: Retter teksten mindst to gange.
  3. id: bevar_resten | beskrivelse: Siger mindst én gang, hvad der skal blive, som det er.
  4. id: brugbart | beskrivelse: Den endelige tekst kan bruges uden større omskrivning.
- Hint 1: Læs udkastet. Hvilket ene sted ville du rette først, hvis du selv skulle gøre det?
- Hint 2: Peg på stedet, og sig, hvad der skal ske med det: "Gør indledningen kortere" eller "Skriv tredje afsnit mere konkret". Tilføj "behold resten".
- Hint 3 (eksempel på god løsning): Første besked: "Skriv et svar til en fast kunde, der klager over en forsinket levering. Beklag forsinkelsen, forklar kort, hvad der gik galt, og beskriv, hvad vi følger op på. Høflig tone, højst 200 ord." Anden: "Gør første afsnit kortere, og behold resten uændret." Tredje: "Sidste afsnit er for vagt. Skriv, at vi undersøger forsinkelsen med lageret. Lov ikke en ny leveringsdato."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Skriv et svar på en klage." Derefter: "Lav en ny version." Derefter: "Prøv igen."

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-7`: hvordan du retter ét afsnit uden at få hele teksten skrevet om, hvornår du starter forfra, og hvad du tjekker, før du sender.

## Miwas afrunding
Du rettede i teksten i stedet for at satse på en helt ny. Mailen er til kunden. På næste møde skal kollegerne høre, hvad der skete. Næste gang forklarer du det højt i stedet for at skrive.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnet Skrivning, blokkens knapper, markering af tekst og versioner. Arbejdsgangen med at rette ét sted ad gangen forælder ikke.
- Kilde til fakta: ChatGPT på web, set 12. december 2026 (kortet Skrivning); specifikationen for ChatGPT-forløbet, 14. december 2026 (Canvas findes ikke længere). Gammel lektion 2.1 er beholdt.

---

# Lektion 2.8: Diktér i stedet for at skrive

- id: chatgpt-2-8
- Modul: 2 · Funktioner
- Niveau: 2
- Måltype: Formulering
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan diktere en lang besked med al den baggrund, du ellers ville springe over, og ved, hvornår det er hurtigere end at skrive.
- Rytme: standard
- Plankrav hos OpenAI: Abonnement: Alle.
- Status hos OpenAI: Mikrofonen (Dikter) og knappen til at tale med ChatGPT (Start Stemme) set i skrivefeltet på web 12. december 2026; selve dikteringen kunne ikke ses. OpenAI skiftede stemmefunktion omkring 11. december 2026. TJEK: hele lektionen mod dagens stemmefunktion, også om diktering har en tidsgrænse.
- Anslået tid: 9 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Hvis jeg sad ved siden af dig, {fornavn}, hvordan ville du så forklare mig opgaven med {opgave_1}? Du ville sige meget mere, end du plejer at taste. Nu taler du til ChatGPT i stedet for at skrive.
- Fallback: Forestil dig, at du skal fortælle en kollega om klagen fra Bølgegrøn Kaffe. Du ville sige meget mere, end du plejer at taste. Nu taler du til ChatGPT i stedet for at skrive.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Når du dikterer, taler du, og ChatGPT skriver det ned som din besked. Du bruger det til lange forklaringer, hvor du ellers ville skrive for kort. En kort besked er hurtigere at skrive.

  Du taler hurtigere, end du skriver. Derfor får ChatGPT mere at vide, når du dikterer: baggrunden, forbeholdene og det, du er i tvivl om. Taler du frit, får du også den detalje med, du glemte på skrift, fx at kunden især var vred over, at ingen ringede.

  Du kan bruge stemmen på to måder:

  - **Diktér.** Tryk på mikrofonen i skrivefeltet, og tal. Det, du siger, bliver til tekst, som du kan rette, før du sender. Brug det til lange beskeder.
  - **Tal med ChatGPT.** Den runde knap ved siden af starter en stemmesamtale. I taler frem og tilbage som i telefonen. Brug det til at tænke højt eller øve en svær samtale.

  Fortæl tre ting, når du dikterer:

  - **Hvad der er sket.** Tal, som du ville forklare det til en kollega. Det må gerne være rodet, og du må gerne komme i tanke om noget undervejs.
  - **Hvem det er til, og hvad du vil have ud af det.**
  - **Hvad du vil have tilbage.** "Gør det til et oplæg på fem minutter med tre pointer."

  Læs teksten, før du sender. Har ChatGPT hørt et navn eller et tal forkert, så ret det i feltet.

  Diktér ikke navne og fortrolige tal, bare fordi det går hurtigt. Reglerne er de samme, som når du skriver.

  Sidder du et sted, hvor andre kan høre med, kan du skrive på samme måde: langt, rodet og med det hele. Det er længden og baggrunden, der gør forskellen, ikke mikrofonen.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, løsning (Vist)
- Opgave, egen opgave (med pladsholdere): Tænk på en opgave inden for {opgave_2}, som er lidt indviklet at forklare. Skriv først en kort besked, som du plejer, og send den. Diktér så i mindst et halvt minut om den samme opgave: situationen, modtageren og dit mål. Slut med det, du vil have tilbage. Beskriv forskellen på de to svar i én sætning. Kan du ikke tale lige nu, så skriv, som du ville tale. Undlad navne, personoplysninger og fortrolige tal.
- Opgave, egen opgave (fallback): Tænk på en opgave fra dit arbejde, som er lidt indviklet at forklare. Skriv først en kort besked, som du plejer, og send den. Diktér så i mindst et halvt minut om den samme opgave: situationen, modtageren og dit mål. Slut med det, du vil have tilbage. Beskriv forskellen på de to svar i én sætning. Kan du ikke tale lige nu, så skriv, som du ville tale. Undlad navne, personoplysninger og fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim skal holde et kort oplæg for teamet om klagen fra Bølgegrøn Kaffe. Bed først kort om oplægget. Diktér derefter baggrunden: Hvad gik galt, hvordan reagerede kunden, og hvad skal kollegerne gøre anderledes? Slut med længde og format, og sammenlign de to svar i én sætning.
- Opgave, rollevariant salg: Du skal forberede et møde med Fjordlys Møbler om returgebyret. Skriv først en kort prompt. Diktér så alt, hvad du ved om kunden og sagen, og slut med, at du vil have tre ting at sige på mødet. Sammenlign de to svar i én sætning.
- Opgave, rollevariant marketing: Du skal briefe en kollega på julenyhedsbrevet. Skriv først en kort prompt. Diktér så alt, hvad du ved om fristerne, målgruppen og tonen, og slut med, at du vil have en brief på en halv side. Sammenlign de to svar i én sætning.
- Opgave, rollevariant økonomi: Du skal forklare, hvorfor overtiden i tredje kvartal ligger over budget. Skriv først en kort prompt. Diktér så, hvad du ved, hvad du tror, og hvad ledelsen vil spørge om, og slut med, at du vil have en forklaring på højst 100 ord. Sammenlign de to svar i én sætning.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): `moedereferat-driftsmoede-uge-40.md` til rollevarianterne. TJEK: om øvemiljøet har diktering. Har det ikke det, skriver brugeren langt, og opgaveteksten siger "skriv, som du ville tale".
- Kriterier:
  1. id: baggrund | beskrivelse: Giver væsentligt mere baggrund i den dikterede besked end i den første: situation, modtager og mål.
  2. id: oensket_resultat | beskrivelse: Slutter med, hvad der skal komme tilbage, fx format eller længde.
  3. id: brugbart | beskrivelse: Svaret på den dikterede besked kan bruges uden større omskrivning.
  4. id: sammenligning | beskrivelse: Skriver én sætning om forskellen på de to svar.
- Hint 1: Hvad ville du fortælle en kollega, der skulle overtage opgaven fra dig?
- Hint 2: Sig tre ting: hvad der er sket, hvem der skal bruge resultatet, og hvad du vil have ud af det. Slut med formatet.
- Hint 3 (eksempel på god løsning): Første prompt: "Lav et oplæg om, hvad vi kan lære af en kundeklage." Dikteret: "Okay, jeg skal holde et oplæg for mit team på fem minutter. En fast kunde klagede, fordi to leveringer kom for sent på en måned, og vi svarede først efter tre dage. Kunden var mest sur over, at ingen ringede. Vi har ikke nogen fast regel for, hvem der tager klager, når den ansvarlige er væk. Jeg vil gerne have teamet til at blive enige om en regel, uden at nogen føler sig hængt ud. Lav et oplæg med tre pointer og et spørgsmål til sidst, som vi kan diskutere." Bagefter: "Det første svar var generelt. Det andet handler om vores sag og kan bruges næsten direkte."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Lav et oplæg om en kundeklage til mit team." To gange, uden mere baggrund.

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-8`: hvornår diktering er bedst, forskellen på diktering og samtale, og hvad du gør, når den hører forkert.

## Miwas afrunding
Der kan du se, hvad en lang besked gør. Her kunne du selv rette det, du sagde. På et kundemøde er der flere stemmer, og det betyder noget, hvem der sagde hvad. Næste gang får du et referat ud af en optagelse.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Alt om stemmefunktionen efter skiftet omkring 11. december 2026: knappernes navne og placering, og hvad en stemmesamtale kan. Teksten nævner med vilje ingen produktnavne for stemmefunktionen.
- Kilde til fakta: ChatGPT på web, set 12. december 2026 (Dikter, Start Stemme); gammel lektion 2.2. De to gamle øvelser er slået sammen til én, fordi pensumkortet giver lektionen ét tekstfelt. Kriterier og hints er beholdt.

---

# Lektion 2.9: Lav referat af en optagelse

- id: chatgpt-2-9
- Modul: 2 · Funktioner
- Niveau: 2
- Måltype: Formulering
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan få en optagelse eller rå mødenoter gjort til et referat med beslutninger, ansvarlige og frister og tjekke det, før det sendes.
- Rytme: standard
- Plankrav hos OpenAI: Abonnement: TJEK. Hvilket abonnement det kræver at vedhæfte lyd, er ikke tjekket.
- Status hos OpenAI: Vedhæftning af lyd kom 6. oktober 2026 (gammel 2.3, tjekket 20.–26. november 2026). TJEK: abonnement, længde og filtyper for lyd.
- Anslået tid: 9 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: "Vi kunne måske have en ny plan klar på fredag." Hvad ville du skrive i referatet, {fornavn}, hvis det var den sidste sætning, du hørte, inden mødet sluttede? Et referat er først noget værd, når der står, hvem der gør hvad og hvornår.
- Fallback: "Vi kunne måske have en ny plan klar på fredag." Hvad ville du skrive i referatet, hvis det var den sidste sætning, du hørte, inden mødet sluttede? Et referat er først noget værd, når der står, hvem der gør hvad og hvornår.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En udskrift gengiver det, der blev sagt. Et referat samler det, deltagerne skal kunne finde bagefter. ChatGPT kan lave en udskrift af en optagelse og skrive et referat ud fra den. Du bruger det til møder, hvor ingen tog noter. Har du ingen optagelse, virker det samme med dine egne rå noter.

  Bed om tre ting:

  - **Hvad der blev besluttet.**
  - **Hvem der gør hvad.**
  - **Hvornår det skal være gjort.**

  Beder du bare om "et referat", får du en genfortælling af mødet, og den er der ingen, der læser.

  - Svag: "Lav et referat af det her møde."
  - God: "Lav et referat til kunden og mit team: beslutninger først, derefter opgaver med ansvarlig og frist. Højst 150 ord. Markér det, du er i tvivl om."

  Tjek tre ting mod udskriften eller dine noter, før du sender:

  - **Navne og tal.** Det er dem, der oftest bliver hørt forkert.
  - **Beslutninger.** Blev det besluttet, eller blev det kun foreslået? ChatGPT kan ikke altid høre forskel.
  - **Frister.** Står der en dato, som ingen sagde højt? Så har ChatGPT gættet.

  Spørg ind, når noget er uklart: "Hvor i optagelsen blev det besluttet?" Kan den ikke pege på stedet, skal det ud. Blev noget kun foreslået, hører det til under åbne punkter.

  Optag kun møder, hvor deltagerne ved det og har sagt ja. Reglerne står i Forstå AI-lektionen "Vurdér, hvad du må indsætte". Hvad et godt referat indeholder, står i "Lav et referat, der kan bruges".
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, løsning (Vist)
- Opgave, egen opgave (med pladsholdere): Find dine noter fra et møde for nylig, og sæt dem ind. Få dem gjort til et referat, du kan sende til {modtagere}, og tjek mindst én beslutning eller frist ved at spørge ind. Fjern navne, personoplysninger og fortrolige tal først.
- Opgave, egen opgave (fallback): Find dine noter fra et møde for nylig, og sæt dem ind. Få dem gjort til et referat, du kan sende til deltagerne, og tjek mindst én beslutning eller frist ved at spørge ind. Fjern navne, personoplysninger og fortrolige tal først.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Brug udskriften af kundemødet med Bølgegrøn Kaffe. Lav et referat, Kim kan sende til kunden og teamet. Bed om beslutninger og opgaver med ansvarlig og frist. Spørg ind til mindst én beslutning eller frist, og tjek svaret mod udskriften.
- Opgave, rollevariant salg: Brug dine noter fra et salgsmøde med Kragsø Vin om lagerplads. Få dem gjort til et referat, du kan sende til kunden, og spørg ind til mindst én aftale eller frist.
- Opgave, rollevariant marketing: Brug noterne fra et planlægningsmøde om julenyhedsbrevet. Få dem gjort til et referat til teamet, og spørg ind til mindst én beslutning eller frist.
- Opgave, rollevariant økonomi: Brug noterne fra en budgetopfølgning. Få dem gjort til et referat til ledelsen, og spørg ind til mindst én beslutning eller frist.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): **Ny fil:** Udskrift af en optagelse fra kundemødet med Bølgegrøn Kaffe, gerne med lydfil. Den skal have én frist, der kun blev foreslået, og ét navn, der er svært at høre. `moedereferat-driftsmoede-uge-40.md` kan bruges som forbillede for indholdet. TJEK: om øvemiljøet kan vise en lydfil med udskrift. Kan det ikke det, bruges udskriften som tekstfil.
- Kriterier:
  1. id: tre_ting | beskrivelse: Beder om beslutninger og opgaver med ansvarlig og frist.
  2. id: tjek | beskrivelse: Spørger ind til mindst én beslutning, et navn, et tal eller en frist i stedet for at tage første udkast for gode varer.
  3. id: brugbart | beskrivelse: Det endelige referat kan sendes uden større omskrivning.
- Hint 1: Start med at sige, hvem referatet er til, og hvad der skal stå i det.
- Hint 2: Når du har udkastet, så vælg én frist eller beslutning, og spørg: "Hvor står det?"
- Hint 3 (eksempel på god løsning): Første besked: "Her er mine noter fra et kundemøde. Lav et referat til kunden og mit team: beslutninger først, derefter opgaver med ansvarlig og frist. Højst 150 ord. Markér det, du er i tvivl om." Anden besked: "Du skriver, at vi leverer en ny plan senest fredag. Hvor står det i noterne?" Tredje: "Det blev kun foreslået. Flyt det ned under åbne punkter."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Lav et referat af det her." Ingen opfølgning.

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-9`: hvad du skal have, før du optager, hvad et brugbart referat indeholder, og hvad du tjekker.

## Miwas afrunding
"Måske fredag" var et forslag, og i referatet hører det til under åbne punkter. Du tjekkede, før du sendte. Nu vil Nordlys undersøge, om andre fragtfirmaer kan levere mere stabilt. Næste gang bestiller du en research med kilder.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Abonnement og grænser for lyd (længde, filtyper). Tjeklisten med navne, beslutninger og frister forælder ikke.
- Kilde til fakta: Gammel lektion 2.3 (udgivelsesnoterne om lyd, 6. oktober 2026). Den gamle øvelse "hvad mangler" er nu den svage og den gode udgave i SE, fordi pensumkortet giver lektionen ét tekstfelt. Reglen om samtykke er et generelt råd og ikke juridisk rådgivning.

---

# Lektion 2.10: Lav research med kilder

- id: chatgpt-2-10
- Modul: 2 · Funktioner
- Niveau: 2
- Måltype: Formulering
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan bestille en research med et klart formål, åbne kilderne og skelne mellem det, der er tjekket, og det, der ikke er.
- Rytme: standard
- Plankrav hos OpenAI: Abonnement: Alle, med få researchopgaver på Free.
- Status hos OpenAI: Plusmenuen har "Dybdegående research — Få en detaljeret rapport" og "Internetsøgning" (set på web 12. december 2026). TJEK: antal researchopgaver pr. abonnement.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Et fragtfirma lover hurtig levering, {fornavn}. Et andet har en lavere pris. Hvad skal du vide, før du kan anbefale et af dem? ChatGPT kan samle det i en rapport med kilder. Kilder gør bare ikke svaret rigtigt af sig selv.
- Fallback: Et fragtfirma lover hurtig levering. Et andet har en lavere pris. Hvad skal du vide, før du kan anbefale et af dem? ChatGPT kan samle det i en rapport med kilder. Kilder gør bare ikke svaret rigtigt af sig selv.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Research er en funktion, hvor ChatGPT søger mange steder, læser og samler et svar med kilder. Du bruger den til spørgsmål, der kræver flere kilder end en almindelig søgning. Et hurtigt faktaspørgsmål klarer en almindelig internetsøgning. Skal du sammenligne tre fragtfirmaer, skal flere kilder holdes op mod hinanden.

  Du starter den med plusknappen i skrivefeltet og vælger Dybdegående research. Den tager længere tid og giver en samlet rapport.

  Fortæl tre ting:

  - **Hvad du skal beslutte.** "Vi skal vælge en ekstra fragtpartner til Jylland."
  - **Hvad du vil sammenligne.** "Pris, leveringstid og vilkår ved forsinkelse."
  - **Hvilke kilder du stoler på.** "Brug leverandørernes egne sider og officielle prislister. Ikke fora."

  Afgræns opgaven. Jo bredere spørgsmålet er, jo mere generelt bliver svaret, og jo flere kilder skal du tjekke.

  Kilder gør ikke et svar rigtigt. Tjek tre ting, før du bruger det:

  - **Åbn kilden.** I hvert fald dem, dine vigtigste tal kommer fra.
  - **Se, om der står det, ChatGPT skriver.** Det gør der ikke altid. Gælder prisen fx den rigtige vægt og den rigtige rute?
  - **Se på datoen.** En prisliste fra sidste år er ikke en pris.

  Skriv til sidst, hvad du selv har tjekket, og hvad du ikke har. Så ved den, der læser din rapport, hvad der er til at stole på. Mere om at finde fejl i et svar står i Forstå AI-lektionen "Find fejlene i et AI-svar".
- Video, titel: Lav research med kilder
- Video, længde: 1:40
- Video, manuskript:
  1. Skærm: Startsiden. Kim skriver i skrivefeltet.
     Speak: "Research er en funktion, hvor ChatGPT søger mange steder, læser og samler et svar med kilder. Du bruger den, når et spørgsmål kræver flere kilder end en almindelig søgning."
  2. Skærm: Plusmenuen åbnes. Dybdegående research lyser op og vælges.
     Speak: "Du starter den med plusknappen og vælger Dybdegående research."
  3. Skærm: Kim skriver: "Vi skal vælge en ekstra fragtpartner til pakker i Jylland. Sammenlign tre leverandører på pris, leveringstid og vilkår ved forsinkelse. Brug deres egne sider og officielle prislister, og skriv dato på hver kilde."
     Speak: "Fortæl tre ting. Hvad du skal beslutte. Hvad du vil sammenligne. Og hvilke kilder du stoler på."
  4. Skærm: ChatGPT arbejder. En liste over søgninger og sider, den læser, ruller forbi.
     Speak: "Den tager længere tid end et almindeligt svar. Imens søger den, læser og sorterer."
  5. Skærm: Rapporten. Et tal har et kildemærke. Kim åbner kilden, og siden viser samme tal med en dato fra sidste år.
     Speak: "Kilder gør ikke svaret rigtigt. Åbn kilden til dine vigtigste tal. Står der det samme? Og hvad er datoen? En prisliste fra sidste år er ikke en pris."
  6. Skærm: Kim skriver under rapporten: "Pris og leveringstid er tjekket hos to af dem. Vilkår ved forsinkelse er ikke tjekket."
     Speak: "Skriv til sidst, hvad du har tjekket, og hvad du ikke har. Det var alt fra Lav research med kilder. På næste side får du selv lov til at prøve."

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, løsning (Vist)
- Opgave, egen opgave (med pladsholdere): Find noget inden for {opgave_3}, hvor du mangler viden udefra for at kunne beslutte dig. Bestil en research, åbn mindst én kilde, og skriv til sidst, hvad du har tjekket, og hvad du ikke har. Skriv ikke navne, personoplysninger eller fortrolige tal i bestillingen.
- Opgave, egen opgave (fallback): Find noget i dit arbejde, hvor du mangler viden udefra for at kunne beslutte dig. Bestil en research, åbn mindst én kilde, og skriv til sidst, hvad du har tjekket, og hvad du ikke har. Skriv ikke navne, personoplysninger eller fortrolige tal i bestillingen.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Efter klagen fra Bølgegrøn Kaffe vil Nordlys Logistik undersøge, om en anden fragtleverandør kan levere mere stabilt. Bestil en research af tre leverandører: Skriv, hvad I skal beslutte, hvilke vilkår du vil sammenligne, og hvilke kilder ChatGPT skal bruge. Åbn mindst én kilde, og skriv til sidst, hvad du har tjekket, og hvad du ikke har.
- Opgave, rollevariant salg: Kragsø Vin overvejer at flytte deres lager. Bed om en research af, hvad vinhandlere lægger vægt på, når de vælger lagerpartner. Åbn mindst én kilde, og skriv, hvad du har tjekket.
- Opgave, rollevariant marketing: Bed om en research af, hvordan andre danske logistikfirmaer fortæller om julefrister. Åbn mindst én kilde, og skriv, hvad du har tjekket.
- Opgave, rollevariant økonomi: Bed om en research af, hvordan prisen på lagerplads har udviklet sig i Danmark det seneste år. Åbn mindst én kilde, og skriv, hvad du har tjekket.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): `fragtpartnere-oversigt.csv` fra Nordlys' filer. TJEK: om øvemiljøet kan søge på nettet og vise kilder, der kan åbnes, eller om researchen er forberedt på forhånd.
- Kriterier:
  1. id: formaal | beskrivelse: Angiver, hvilken beslutning researchen skal bruges til.
  2. id: afgraensning | beskrivelse: Angiver, hvad der skal sammenlignes, eller hvilke slags kilder der skal bruges.
  3. id: kildetjek | beskrivelse: Spørger ind til eller kommenterer mindst én kilde, fx dato, afsender, eller om der står det, svaret påstår.
  4. id: tjekket_ikke_tjekket | beskrivelse: Slutter med at skrive, hvad der er tjekket, og hvad der ikke er.
- Hint 1: Hvad skal du kunne beslutte, når researchen er færdig?
- Hint 2: Skriv beslutningen, de to eller tre ting, du vil sammenligne, og hvilke kilder du vil have. Når svaret kommer, så åbn den kilde, det vigtigste tal kommer fra.
- Hint 3 (eksempel på god løsning): Første besked: "Vi skal vælge en fragtleverandør til pakker i Jylland. Sammenlign tre leverandører på pris, leveringstid og vilkår ved forsinkelse. Brug deres egne sider og officielle prislister, og skriv dato på hver kilde." Anden: "Prisen for den første er fra en side uden dato. Find den aktuelle prisliste." Tredje: "Jeg har åbnet kilderne for pris og leveringstid hos to af dem, og de stemmer. Vilkår ved forsinkelse har jeg ikke tjekket."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Hvilken fragtleverandør er bedst?" Derefter: "Tak, det bruger jeg."

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-10`: hvornår research er bedre end et almindeligt svar, hvad du tjekker, og hvorfor du afgrænser.

## Miwas afrunding
Du åbnede kilden og skrev, hvad du havde tjekket. En prisliste fortæller, hvad en levering koster. Hvor tit bilen faktisk kom for sent, står i Nordlys' egne tal. Næste gang regner ChatGPT på dem.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnet Dybdegående research, hvor den startes, antal researchopgaver pr. abonnement og hvordan kilder vises.
- Kilde til fakta: ChatGPT på web, set 12. december 2026 (plusmenuen); gammel lektion 3.3 er beholdt (OpenAIs udgivelsesnoter 26. marts 2026 og hjælpesider, tjekket 20.–26. november 2026).

---

# Lektion 2.11: Analysér et regneark

- id: chatgpt-2-11
- Modul: 2 · Funktioner
- Niveau: 2
- Måltype: Formulering
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan bede om en bestemt analyse af et regneark, få den vist som graf og tjekke mindst ét tal.
- Rytme: standard
- Plankrav hos OpenAI: Abonnement: Alle, med lavere grænser på Free.
- Status hos OpenAI: Gammel 3.2, tjekket 20.–26. november 2026. TJEK: grænser for filstørrelse og analyse pr. abonnement.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Kunden har fortalt, hvordan forsinkelserne opleves, {fornavn}. Kan du se i regnearket, om det især gik galt i bestemte uger? ChatGPT kan godt regne på dine tal. Den ved bare ikke, hvad du leder efter, før du siger det.
- Fallback: Kunden har fortalt, hvordan forsinkelserne opleves. Kan du se i regnearket, om det især gik galt i bestemte uger? ChatGPT kan godt regne på dine tal. Den ved bare ikke, hvad du leder efter, før du siger det.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): ChatGPT kan regne på en fil i stedet for at gætte på tallene. Du bruger det til afvigelser, summer og mønstre i et regneark, du har vedhæftet. Den kan også tegne grafer.

  Fortæl tre ting:

  - **Hvad kolonnerne betyder.** ChatGPT gætter ud fra overskrifterne. Hedder en kolonne "LT", så skriv, at det er leveringstid i dage.
  - **Hvad du leder efter.** Vælg, hvad du vil måle. "Analysér arket" giver en beskrivelse af arket. "Find de uger, hvor leveringstiden var mere end 20 % over gennemsnittet" giver et svar.
  - **Hvordan du vil se det.** Skal du vise det til andre, så bed om en graf, og sig, hvad der skal være på akserne.

  Sådan ser forskellen ud:

  - Svag: "Analysér det her regneark."
  - God: "Arket viser vores leveringer de sidste tre måneder. Kolonne C er lovet leveringsdato, og D er faktisk leveringsdato. Find de leveringer, der var mere end to dage forsinkede, og vis antal pr. uge i en graf."

  Bed om beregningen bag: "Hvilke rækker indgår, og hvordan regnede du?" Find så en af rækkerne i dit eget ark, og se, om det passer. Stemmer ét tal, er det ikke bevis for, at alt er rigtigt. Men stemmer det ikke, ved du, at du skal stoppe.

  Skeln mellem "hænger sammen med" og "skyldes". At forsinkelserne steg samme uge, som I skiftede fragtpartner, betyder ikke, at skiftet var årsagen.

  Fejl opstår typisk, når arket har tomme rækker, flettede celler eller tal, der er gemt som tekst.

  Brug kun ark, du må dele. Fjern kolonner med navne og andet personligt, før du vedhæfter.
- Video, titel: Analysér et regneark
- Video, længde: 1:40
- Video, manuskript:
  1. Skærm: Kim vedhæfter leveringsarket med plusknappen.
     Speak: "ChatGPT kan regne på en fil i stedet for at gætte på tallene. Det er godt til afvigelser, summer og mønstre."
  2. Skærm: Kim skriver: "Analysér det her regneark." Svaret beskriver kolonnerne og siger ingenting.
     Speak: "Beder du den bare analysere arket, får du en beskrivelse af arket. Den ved ikke, hvad du leder efter."
  3. Skærm: Kim skriver den gode prompt med kolonnerne, hvad der skal findes, og en graf pr. uge.
     Speak: "Fortæl tre ting. Hvad kolonnerne betyder. Hvad du leder efter. Og hvordan du vil se det."
  4. Skærm: Svaret med tre uger og en søjlegraf.
     Speak: "Nu får du et svar og en graf, du kan vise til andre."
  5. Skærm: Kim spørger: "Hvilke rækker indgår i uge 46, og hvordan regnede du?" Svaret viser rækkerne. Kim åbner arket og tæller efter.
     Speak: "Bed om beregningen bag, og tjek mindst ét tal i dit eget ark. Stemmer det ikke, så stop."
  6. Skærm: To linjer: "Hænger sammen med" og "Skyldes". Den anden streges over.
     Speak: "Og husk, at to ting, der sker samtidig, ikke betyder, at den ene skyldes den anden. Det var alt fra Analysér et regneark. På næste side får du selv lov til at prøve."

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, løsning (Vist)
- Opgave, egen opgave (med pladsholdere): Vælg et regneark fra {opgave_2}, som du må dele. Fjern kolonner med navne, personoplysninger og fortrolige tal. Vedhæft arket, forklar kolonnerne, sig, hvad du leder efter, og bed om en graf. Bed om at se beregningen. Skriv, hvilket tal du selv regnede efter i dit eget ark, og om det stemte.
- Opgave, egen opgave (fallback): Vælg et regneark fra dit arbejde, som du må dele. Fjern kolonner med navne, personoplysninger og fortrolige tal. Vedhæft arket, forklar kolonnerne, sig, hvad du leder efter, og bed om en graf. Bed om at se beregningen. Skriv, hvilket tal du selv regnede efter i dit eget ark, og om det stemte.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Brug Nordlys' leveringsdata. Find de tre største afvigelser i leveringerne til Bølgegrøn Kaffe, og fortæl, hvad du måler. Bed om en graf og om at se beregningen bag den. Skriv, hvilket tal du selv har tjekket, og om det passede.
- Opgave, rollevariant salg: Brug prislisten for 2026. Find, hvad en kunde med 200 pallepladser og 3.000 ordrer om måneden betaler om året, og bed ChatGPT vise beregningen. Skriv, hvilket tal du har tjekket.
- Opgave, rollevariant marketing: Brug tilfredshedsmålingen for 3. kvartal. Find de kunder med lavest NPS, få dem vist i en graf, og bed ChatGPT vise, hvilke rækker den bygger på. Skriv, hvilket tal du har tjekket.
- Opgave, rollevariant økonomi: Brug Budget 2026. Find de tre største afvigelser fra budgettet, få dem vist i en graf, og bed ChatGPT vise beregningen bag den største. Skriv, hvilket tal du har tjekket.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): **Ny fil:** Leveringsdata fra Nordlys Logistik for de sidste tre måneder med kolonnerne kunde, ordrenummer, lovet leveringsdato og faktisk leveringsdato, herunder leveringerne til Bølgegrøn Kaffe. Til rollevarianterne: `prisliste-2026.csv`, `kundetilfredshed-2026-q3.csv` og Budget 2026. TJEK: om øvemiljøet kan regne på filen og tegne en graf, eller om svarene er forberedt på forhånd.
- Kriterier:
  1. id: bestemt_analyse | beskrivelse: Beder om en bestemt analyse og ikke en generel gennemgang.
  2. id: vis_beregning | beskrivelse: Beder ChatGPT vise, hvilke rækker eller hvilken beregning svaret bygger på.
  3. id: kontrol | beskrivelse: Skriver, hvilket tal brugeren selv har tjekket, og om det stemte.
  4. id: brugbart | beskrivelse: Resultatet kan bruges eller vises til andre uden større omskrivning.
- Hint 1: Hvad er det helt præcist, du vil måle? Og hvad betyder de kolonner, du skal bruge?
- Hint 2: Når du har svaret, så spørg: "Hvilke rækker indgår i det største tal, og hvordan regnede du?"
- Hint 3 (eksempel på god løsning): Første besked: "Arket viser vores leveringer de sidste tre måneder. Kolonne C er lovet leveringsdato, og D er faktisk leveringsdato. Find de leveringer, der var mere end to dage forsinkede, og vis antal pr. uge i en graf." Anden: "Vis de tre uger med flest forsinkelser, og skriv, hvilke rækker der indgår i hver." Tredje: "Jeg har talt uge 46 efter i arket. Der er syv forsinkelser, som du skriver. Lav grafen med uger på den vandrette akse."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Find afvigelser." Derefter: "Tak."

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-11`: hvad du beder om ud over svaret, forskellen på sammenhæng og årsag, og hvor mange tal du mindst tjekker.

## Miwas afrunding
Du talte efter og fandt de uger, der skiller sig ud. Ville det hjælpe at få en kort oversigt hver mandag, før den første kunde ringer? Næste gang sætter du en opgave op, der kører af sig selv.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Grænser for filstørrelse og analyse pr. abonnement. Rådene om at forklare kolonner og tjekke et tal forælder ikke.
- Kilde til fakta: Gammel lektion 3.2 (OpenAIs hjælpecenter om filer og dataanalyse, tjekket 20.–26. november 2026). Den gamle øvelse "ret prompten" er nu den svage og den gode udgave i SE og hint 1, fordi pensumkortet giver lektionen ét tekstfelt. Afsnittet om sammenhæng og årsag er nyt, fordi specifikationens quiz tester det.

---

# Lektion 2.12: Planlæg opgaver, der kører selv

- id: chatgpt-2-12
- Modul: 2 · Funktioner
- Niveau: 2
- Måltype: Betjening
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan sætte en fast opgave op med tidspunkt, indhold, grundlag og godkendelse, så den kan køre uden opsyn.
- Rytme: kort
- Plankrav hos OpenAI: Abonnement: Plus anbefales. TJEK for Free og Go.
- Status hos OpenAI: Planlagte opgaver ligger under Scheduled i sidemenuen på web og telefon, ikke i appen på computeren; antal aktive opgaver er 3 på Free og Go, 5 på Plus, 10 på Business og 15 på Pro og Enterprise; en opgave, der er lavet i et projekt, kan ikke læse projektets filer; handlinger, der kræver godkendelse, kan sætte opgaven på pause (OpenAIs hjælpeside "Scheduled tasks in ChatGPT", set 14. december 2026). På dansk: Mere → Planlagt, Ny → Opret manuelt, fanen Aktiv (set på web 12. december 2026 og i den byggede video `mfv-chatgpt-6-4`). TJEK: en ældre udgave af hjælpesiden siger, at funktionen kun findes på Plus og op; hvad Free og Go har i dag; og hvad felterne i formularen hedder.
- Anslået tid: 8 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Det er mandag klokken otte, {fornavn}. Du vil se, om nogen ventede usædvanligt længe i sidste uge. Det gør du hver uge på præcis samme måde, så nu overtager ChatGPT det som en fast opgave.
- Fallback: Det er mandag klokken otte. Du vil se, om nogen ventede usædvanligt længe i sidste uge. Det gør du hver uge på præcis samme måde, så nu overtager ChatGPT det som en fast opgave.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En planlagt opgave er en opgave, du beskriver én gang, og som ChatGPT løser på et fast tidspunkt eller når noget sker. Du bruger den til den ugentlige status og morgenoverblikket, fx en kort status på sidste uges leveringer. En opgave, du kun skal løse én gang, skal ikke planlægges.

  Du finder dem under Mere → Planlagt i sidemenuen på web og telefon. I appen på computeren er de der ikke.

  Skriv opgaven, som om du ikke er der til at svare på spørgsmål. Den skal være mere præcis end en, du selv sidder ved. Fortæl fire ting:

  - **Hvornår den skal køre.** "Hver mandag kl. 8."
  - **Hvad den skal lave, og i hvilket format.** Samme format hver gang.
  - **Hvad den skal bygge på.** Et forbundet program, fx jeres fildrev. Bemærk: En opgave, du laver inde i et projekt, kan ikke læse projektets filer.
  - **Hvem der får resultatet.** Bed om at få det selv. Skal det til andre, så lad den vise det til dig først.

  En opgave, der kræver din godkendelse, står stille, til du svarer. Det er meningen. Men husk at kigge efter den.

  Du har et begrænset antal aktive opgaver: 3 på Free og Go, 5 på Plus, 10 på Business og 15 på Pro og Enterprise. Brug dem på det, der faktisk gentager sig.

  Kig dine planlagte opgaver igennem en gang om måneden. Slet en opgave, hvis ingen længere læser resultatet. Og en status, der ser ens ud uge efter uge, kan bygge på en fil, ingen længere opdaterer.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: sidemenu med Mere, menuen Mere med Planlagt, oversigten over planlagte opgaver med fanen Aktiv, menuen Ny med Opret manuelt, formularen til en ny opgave med færdige valg. Abonnement: Skærmen viser Kim Lund på et abonnement, der har funktionen.
- Hjælp: Vist. Markering og hints fra start.
- Miwas indledning: Kim vil have en oversigt over forsinkede ordrer hver mandag morgen. Sæt den op, så den kan køre uden Kim.
- Trin:
  1. instruktion: Find planlagte opgaver. De ligger under Mere. | mål: Mere → Planlagt | kvittering: Godt. Her ligger alle dine planlagte opgaver. | fejlklik: Plugins: Det er forbindelser til andre programmer. | hint: Mere lyser op
  2. instruktion: Lav en ny opgave, og byg den selv. | mål: Ny → Opret manuelt | kvittering: Formularen er åben. | fejlklik: En opgave i listen: Den åbner bare den. Du skal lave en ny. | hint: Ny lyser op
  3. instruktion: Vælg, hvornår den skal køre. | mål: Ugentlig, mandag, 08.00 | kvittering: Mandag morgen, før ugen går i gang. | fejlklik: Dagligt: Kim skal kun bruge den om mandagen. | hint: Valget lyser op
  4. instruktion: Vælg den beskrivelse, der er præcis nok til at køre uden dig. | mål: "Lav en status på sidste uges leveringer: antal leveringer, antal forsinkede og den længste forsinkelse, i tre linjer og en lille tabel." | kvittering: Ja. Den siger, hvad der skal laves, og hvordan det skal se ud. | fejlklik: "Lav en status.": Den er for løs. Hvilken status, og i hvilket format? | hint: Den rigtige beskrivelse lyser op
  5. instruktion: Vælg, hvad den skal bygge på. | mål: Leveringsarket i jeres fildrev (forbundet med et plugin) | kvittering: Godt. Den kan læse arket, hver gang den kører. | fejlklik: Filerne i projektet "Klager, Bølgegrøn Kaffe": En planlagt opgave i et projekt kan ikke læse projektets filer. | hint: Leveringsarket lyser op
  6. instruktion: Hvad skal der ske med resultatet? | mål: Vis det til mig først | kvittering: Rigtigt. Intet går videre til andre, før du har set det. | fejlklik: Send til kunderne: Så sender den uden dig. | hint: Valget lyser op
  7. instruktion: Gem opgaven. | mål: Gem (TJEK knappens navn) | kvittering: Gemt. Den står nu under Aktiv. | fejlklik: Annuller: Så bliver opgaven ikke gemt. | hint: Gem lyser op
- Miwas afrunding: Oversigten er sat til mandag kl. 8, og den bliver vist til dig først. Kig på dine planlagte opgaver en gang om måneden.

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-2.json` under `chatgpt-2-12`: de fire ting, hvad der sker, når opgaven skal have din godkendelse, og hvad en opgave i et projekt ikke kan.

## Miwas afrunding
Mandagens tal er til dig, og du har set alle de værktøjer, resten af forløbet bygger på. En indkøber, der leder efter lagerplads til julevarerne, skal have noget helt andet ud af en enkelt side. I næste modul laver du design, der ligner jer.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Antal aktive opgaver pr. abonnement, om Free og Go har funktionen, hvor Planlagt ligger, felterne i formularen, og reglen om projektets filer. Trin 5 er nyt i forhold til `klik-selv.md`; den byggede video `mfv-chatgpt-6-4` lader opgaven bygge på "leveringsarket i projektet" og skal rettes.
- Kilde til fakta: OpenAIs hjælpeside "Scheduled tasks in ChatGPT", set 14. december 2026, gengivet i specifikationen; ChatGPT på web, set 12. december 2026 (Mere → Planlagt); den byggede video `mfv-chatgpt-6-4`. Gammel lektion 6.4 og trinlisten i `klik-selv.md`. Den gamle øvelse "ret prompten" er nu trin 4–6 i klik selv, fordi pensumkortet giver lektionen klik selv og quiz.
- Fra den redigerede udgave (20. december 2026): Udgaven skriver, at Free vælger et tidsrum i stedet for et klokkeslæt, at Edu har 10 aktive opgaver, og at stedet i menuen hedder Scheduled. Det er ikke med i teksten: Navnet her er set på dansk i appen, og de to andre oplysninger er ikke tjekket. TJEK. Udgavens lette øvelse "ret prompten" er ikke med, fordi den allerede er trin 4–6 i klik selv.
