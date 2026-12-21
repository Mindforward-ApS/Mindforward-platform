# ChatGPT · Modul 1: Forstå ChatGPT

*Find rundt, og sæt ChatGPT op til dig.*

Skrevet efter `lektionsskabelon.md` (med afsnittet KLIK SELV), `specifikationer/chatgpt.md` og `pensumkort-data.json`. Bygger på de gamle lektioner 1.1, 1.2, 1.4, 3.1, 4.1 og 4.2 og på trinlisterne i `chatgpt-forloeb/klik-selv.md`. Udkast, 15. december 2026. Sprog, historie og øvelser er flettet ind fra den redigerede udgave af 20. december 2026 (21. december 2026); struktur, id'er, knapnavne, klik selv-trin og videomanuskripter er uændrede.

| Lektion | Måltype | Format | Hjælp | Kæde | Tid |
| --- | --- | --- | --- | --- | --- |
| 1.1 Find rundt i ChatGPT | Betjening | Video → Klik selv → Quiz | Vist | ingen | 8 min. |
| 1.2 Tjek, hvilket abonnement du har | Betjening | Video → Klik selv → Quiz | Vist | ingen | 6 min. |
| 1.3 Lær modellerne at kende | Betjening | Video → Klik selv → Quiz | Vist | Modeller | 6 min. |
| 1.4 Vedhæft en fil | Betjening + skrivning | Video → Klik selv → Tekstfelt → Quiz | Vist | Filer og billeder | 10 min. |
| 1.5 Brug et billede som input | Formulering | Tekst → Tekstfelt → Quiz | Støttet | Filer og billeder | 8 min. |
| 1.6 Fortæl ChatGPT, hvordan den skal svare | Betjening + skrivning | Video → Klik selv → Tekstfelt → Quiz | Vist | Gør den til din | 10 min. |
| 1.7 Bestem, hvad ChatGPT husker | Betjening | Tekst → Klik selv → Quiz | Støttet | Gør den til din | 6 min. |
| 1.8 Hold dine data ude af træningen | Betjening | Tekst → Klik selv → Quiz | Selv | Gør den til din | 6 min. |

Modulets job: Brugeren kan finde rundt, ved, hvilket abonnement og hvilke modeller de har, og har sat ChatGPT op til sig selv.

Quizzen til hver lektion ligger i `kilde-v2/quiz/chatgpt-modul-1.json`.

**Knapnavne:** De danske navne er set i ChatGPT på web 12. december 2026 på en konto med Go (`mindforward-video/screenshots/chatgpt/NOTES.md`) og i de byggede videoer til gamle 1.1, 1.4 og 5.1. Det, der ikke er set, står som TJEK.

## Afvigelser og spørgsmål

1. **Formatet følger pensumkortet, ikke specifikationen.** Pensumkortet giver 1.1, 1.3, 1.4 og 1.6 en video, hvor specifikationen siger Læs. Derfor er de gamle frie opgaver i 1.1 (tre måder at få hjælp) og 1.8 (ret prompten) og den lette øvelse i 4.2 (vælg den bedste) taget ud: Pensumkortet giver de lektioner klik selv og quiz, ikke et tekstfelt. Indholdet lever videre i teksten og quizzen.
2. **Klik selv i 1.3 har tre trin,** som specifikationen siger. Formatreglerne siger 4–12. Sig til, hvis det skal have et fjerde. Klik selv i 1.2 har fået ni trin og spørgsmålet bagefter (15. december 2026): Brugeren åbner siden med abonnementerne og ser, hvordan man skifter, uden at købe noget.
3. **Klik selv foregår i brugerens egen ChatGPT.** Trinene peger derfor på brugerens egne samtaler og filer, ikke på Nordlys' eller Fjordlys Møblers.
4. **Vælgeren mellem Chat og Work** er taget ud af 1.1. OpenAI fjernede fanerne Chat og Work 14. december 2026 (ChatGPT release notes), og på Free og Go var den aldrig der.
5. **Modelmenuen findes ikke på Free og Go.** Klik selv i 1.3 spørger derfor først, om brugeren har en modelmenu eller kun knappen Tænk.
6. **Ekstra videoer og klik selv (15. december 2026).** 1.5, 1.7 og 1.8 har fået en kort video og et klik selv i samme trin, selv om pensumkortet giver dem Tekst. Formatet i tabellen er ikke ændret. Klik selv i 1.7 retter med feltet "Spørg eller opdater", fordi oversigten ikke har en Slet-knap pr. oplysning, og trinnet med kilderne under et svar er taget ud (ikke set).
7. **Fletning med den redigerede udgave (21. december 2026).** Miwas indledninger og afrundinger, SE-teksterne i 1.5, 1.7 og 1.8 og sproget i øvelserne i 1.4, 1.5 og 1.6 er flettet ind fra den redigerede udgave af 20. december 2026. SE-teksterne til videoerne i 1.1–1.4 og 1.6 følger stadig videoen og har kun fået enkelte eksempler. Ikke taget med: den redigerede udgaves øvelser i 1.1 (fri opgave), 1.2 (vælg den bedste), 1.7 (vælg den bedste) og 1.8 (ret prompten), fordi lektionerne her ikke har et tekstfelt (se punkt 1); dens case og rollevarianter i 1.4, fordi de kræver Nordlys' filer, og brugeren øver i sin egen ChatGPT (se punkt 3); dens knapnavne (Personalisering, Hukommelse, Datakontrol, Scheduled, Chat og Work) og dens eksempel med HR i 1.7, fordi videoen, klik selv og quizzen bruger salg. Afrundingen i 1.3 peger nu på 1.4, som er den lektion, der kommer bagefter.

---

# Lektion 1.1: Find rundt i ChatGPT

- id: chatgpt-1-1
- Modul: 1 · Forstå ChatGPT
- Niveau: 1
- Måltype: Betjening
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan finde skrivefeltet, sidemenuen, gamle samtaler, Plugins og indstillingerne.
- Rytme: standard
- Plankrav hos OpenAI: Abonnement: Alle.
- Status hos OpenAI: Sidemenu og kontomenu set på web 12. december 2026 (Ny chat, søgning, Bibliotek, Plugins, Mere, Fastgjorte, Seneste, Projekter, kontomenuen med Indstillinger). Fanen Skills under Plugins siger "Skills er ikke tilgængelige for denne konto" på Go. Fanerne Chat og Work er fjernet 14. december 2026 (ChatGPT release notes). TJEK: om sidemenuen ser ens ud på alle abonnementer.
- Anslået tid: 8 min. (heraf ca. 2 min. til de tre spørgsmål)
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Hej, {fornavn}. Jeg er med hele vejen. Først tre korte spørgsmål, så øvelserne kommer til at handle om dit arbejde som {rolle}. Bagefter viser jeg dig rundt i ChatGPT. Dér følger du Kim Lund hos Nordlys Logistik, som sidder med en klage over en forsinket levering.
- Fallback: Hej. Jeg er med hele vejen. Først tre korte spørgsmål, så øvelserne kommer til at handle om dit eget arbejde. Bagefter viser jeg dig rundt i ChatGPT. Dér følger du Kim Lund hos Nordlys Logistik, som sidder med en klage over en forsinket levering.

## Kontekstindsamling (kun denne lektion)
Miwa stiller spørgsmålene ét ad gangen i chatten. Rolle, niveau, mål og tid kommer fra onboardingen og spørges ikke igen.

1. "Hvilke tre opgaver bruger du mest tid på i dit arbejde?" → `{opgave_1}`, `{opgave_2}`, `{opgave_3}`
2. "Hvem skriver du typisk til? Det kan være kunder, kolleger, leverandører eller andre." → `{modtagere}`
3. "Har du et eksempel på noget, du har skrevet for nylig? Fjern navne og tal først. Du kan også springe over." → gemmes som skriveeksempel (ingen pladsholder i skabelonen endnu)

- Miwas kvittering, med kontekst: Tak. Så tager vi udgangspunkt i {opgave_1}, når du skal øve.
- Miwas kvittering, fallback: Tak. Du kan altid fortælle mig mere senere.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): ChatGPT er en AI-assistent, du skriver og taler med. Den kan også løse hele opgaver for dig i flere trin.

  Du kan bruge den til alt fra et hurtigt spørgsmål til et færdigt dokument. Et kort svar kræver ikke andet end skrivefeltet.

  Fire steder skal du kende:

  - **Skrivefeltet.** Her skriver du. Med plusknappen vedhæfter du filer og billeder og finder værktøjer som research.
  - **Samtalen.** ChatGPT kan se alt, hvad I har skrevet i den samme samtale. Skal svaret justeres, skriver du videre, fx "Vis mig et eksempel på nummer to." Skifter du emne, starter du en ny chat. Én chat pr. emne.
  - **Sidemenuen.** Her ligger Ny chat, søgningen, Bibliotek med dine filer og billeder, Plugins med de programmer og skills, du kan forbinde til ChatGPT, og Mere med blandt andet dine planlagte opgaver. Under dem ligger dine samtaler: Fastgjorte, Seneste og Projekter.
  - **Kontomenuen.** Klik på dit navn nederst. Her ser du dit abonnement og finder Indstillinger.

  To vaner gør det nemt at finde tingene igen. Giv en samtale et navn, der siger, hvad den handler om, fx "Klage over forsinket levering". Og fastgør dem, du bruger tit, så de ligger øverst.

  Logger du ind med samme konto på telefon og computer, følger samtalerne med.

  Knapperne flytter sig lidt, når OpenAI opdaterer appen. Navnene skifter sjældnere, så led efter navnet og ikke efter stedet.
- Video, titel: Find rundt i ChatGPT
- Video, længde: 1:07
- Video, manuskript (videoen viser præcis trinene i KLIK SELV, i samme rækkefølge; fil: `mindforward-video/out/klik/chatgpt-1-1.mp4`):
  1. Skærm: Kims samtale om en forsinket levering. Speak: "ChatGPT er en AI-assistent, du skriver og taler med. Du skal kende fire steder. Vi tager dem én ad gangen."
  2. Skærm: Samtalen, så Ny chat. Speak: "Det første er samtalen. ChatGPT kan se alt, hvad I har skrevet i den samme samtale. Skifter du emne, starter du en ny chat."
  3. Skærm: Plusknappen klikkes, og menuen åbnes. Speak: "Det andet er skrivefeltet. Med plusknappen vedhæfter du filer og billeder."
  4. Skærm: Søgeikonet klikkes. Speak: "Det tredje er sidemenuen. Med forstørrelsesglasset finder du dine gamle samtaler."
  5. Skærm: Kim skriver "levering" i søgningen og åbner samtalen. Speak: "Klik i feltet, og skriv et ord fra samtalen." "Her er den. Klik for at åbne den."
  6. Skærm: De tre prikker ved samtalen, så Fastgør. Speak: "Bruger du en samtale tit, så fastgør den. Klik på de tre prikker ved samtalen." "Vælg Fastgør. Nu ligger den øverst under Fastgjorte."
  7. Skærm: Plugins, så fanen Skills. Speak: "Under Plugins forbinder du andre programmer." "Dine skills ligger på deres egen fane."
  8. Skærm: Kim Lund nederst, så Indstillinger. Speak: "Det fjerde er kontomenuen. Klik på dit navn nederst. Her står også dit abonnement." "Her finder du Indstillinger."
  9. Skærm: Indstillinger. Speak: "Knapperne flytter sig lidt, når OpenAI opdaterer appen. Led efter navnet, ikke efter stedet. Det var alt fra Find rundt i ChatGPT. Nu prøver du selv."


## KLIK SELV
- Skærme: en åben samtale med sidemenu (Ny chat, søgning, Bibliotek, Plugins, Mere), startside med skrivefelt og plusknap, søgedialog, samtalemenu (Fastgør, Omdøb), siden Plugins med fanerne Plugins og Skills, kontomenu, Indstillinger. Klik selv-filen: `mindforward-video/src/klik/chatgpt-1-1.ts`.
- Hjælp: Vist. Markering og hints fra start.
- Miwas indledning: Nu prøver du selv. Jeg giver dig én ting ad gangen. Undervejs finder du Kims samtale om den forsinkede levering.
- Trin:
  1. instruktion: Start en ny samtale. | mål: Ny chat | kvittering: Sådan. En ny samtale til et nyt emne. | fejlklik: En gammel samtale: Det er en gammel samtale. Find knappen, der starter en ny. | hint: Ny chat lyser op
  2. instruktion: Find knappen, du bruger til at vedhæfte en fil. | mål: Plusknappen i skrivefeltet | kvittering: Ja. Her vedhæfter du filer og billeder. | fejlklik: Mikrofonen: Det er diktering. Du leder efter et plus. | hint: Plusknappen lyser op
  3. instruktion: Du skal finde en af dine egne samtaler igen. Åbn søgningen. | mål: Søgeikonet øverst i sidemenuen | kvittering: Godt. Søgningen leder i dine samtaler. | fejlklik: Bibliotek: Biblioteket viser billeder og filer. Søgningen er forstørrelsesglasset. | hint: Søgeikonet lyser op
  4. instruktion: Klik i søgefeltet, og skriv levering. | mål: Søgefeltet, og brugeren skriver "levering" | kvittering: ingen | fejlklik: ingen | hint: Søgefeltet lyser op
  5. instruktion: Åbn samtalen om forsinket levering. | mål: Samtalen i søgeresultatet | kvittering: Der er den. | fejlklik: ingen | hint: Samtalen lyser op
  6. instruktion: Fastgør samtalen, så den ligger øverst. Klik på de tre prikker ved samtalen i sidemenuen. | mål: De tre prikker ved samtalen | kvittering: ingen | fejlklik: ingen | hint: De tre prikker lyser op
  7. instruktion: Vælg Fastgør. | mål: Fastgør | kvittering: Nu ligger den under Fastgjorte. | fejlklik: Omdøb: Omdøb giver den et nyt navn. Du skal fastgøre den. | hint: Fastgør lyser op
  8. instruktion: Find det sted, hvor dine skills ligger. Start i sidemenuen. | mål: Plugins | kvittering: ingen | fejlklik: Bibliotek: Det er dine filer og billeder. Skills ligger under Plugins. | hint: Plugins lyser op
  9. instruktion: Åbn fanen Skills. | mål: Fanen Skills | kvittering: Ja. Skills ligger under Plugins, på deres egen fane. På Free og Go står der, at de ikke er tilgængelige. | fejlklik: ingen | hint: Fanen Skills lyser op
  10. instruktion: Åbn indstillingerne. De ligger under dit navn nederst. | mål: Kim Lund | kvittering: ingen | fejlklik: Mere: Mere har flere værktøjer. Indstillingerne ligger under dit navn nederst. | hint: Kim Lund lyser op
  11. instruktion: Klik på Indstillinger. | mål: Indstillinger | kvittering: Godt. Her styrer du blandt andet, hvordan ChatGPT svarer, og hvad dine data må bruges til. | fejlklik: Opgrader abonnement: Det handler om abonnementet. Du skal bruge Indstillinger. | hint: Indstillinger lyser op
- Miwas afrunding: Du fandt det hele. Samtalen om den forsinkede levering ligger nu øverst, når kunden skriver igen.

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-1.json` under `chatgpt-1-1`: hvornår du starter en ny chat, hvor gamle samtaler og filer ligger, og hvor du finder plugins og skills.

## Miwas afrunding
Nu ved du, hvor tingene ligger, og at du kan spørge videre i samme samtale. Inden du går videre, så kig lige på, hvilken konto du bruger. Næste gang tjekker du, hvilket abonnement du har.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Sidemenuens punkter og rækkefølge, hvad Mere indeholder, plusmenuens indhold og om Skills kommer til Free og Go. Ny video og klik selv er lavet 15. december 2026 (`out/klik/chatgpt-1-1.mp4`, `src/klik/chatgpt-1-1.ts`).
- Kilde til fakta: ChatGPT på web, set 12. december 2026 (`mindforward-video/screenshots/chatgpt/NOTES.md`); specifikationen for ChatGPT-forløbet, 14. december 2026 (Work, Plugins med fanen Skills); gammel lektion 1.1 og trinlisten i `chatgpt-forloeb/klik-selv.md`.
- Fra den redigerede udgave (20. december 2026): Filområdet har haft forskellige navne på forskellige abonnementer. Den redigerede udgave havde en fri opgave ("tre måder at få hjælp") og et trin med Omdøb; de er ikke med, fordi lektionen har video, klik selv og quiz.

---

# Lektion 1.2: Tjek, hvilket abonnement du har

- id: chatgpt-1-2
- Modul: 1 · Forstå ChatGPT
- Niveau: 1
- Måltype: Betjening
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du ved, hvilket abonnement du har, og om du er på en privat konto eller en arbejdskonto.
- Rytme: standard
- Plankrav hos OpenAI: Abonnement: Alle.
- Status hos OpenAI: Abonnementerne og annoncer på Free og Go set på OpenAIs prisside 14. december 2026. Abonnementet står under navnet nederst i sidemenuen (set på web 12. december 2026). Siden Opgrader dit abonnement er set 15. december 2026 på en konto med Go; hvordan den ser ud på Free, er ikke set. TJEK: hvad der præcist sker, når man rammer grænsen på hvert abonnement. Priser står med vilje ikke i lektionen.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: To faner med ChatGPT kan se næsten ens ud, {fornavn}. I den ene er du logget ind privat. I den anden er du på arbejde. Nu finder du ud af, hvilket abonnement du sidder på. Det bestemmer, hvad du kan følge med i resten af forløbet.
- Fallback: To faner med ChatGPT kan se næsten ens ud. I den ene er du logget ind privat. I den anden er du på arbejde. Nu finder du ud af, hvilket abonnement du sidder på. Det bestemmer, hvad du kan følge med i resten af forløbet.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Abonnementet bestemmer, hvor meget du kan bruge ChatGPT, og hvilke funktioner du har. Du skal kende dit, så du ved, hvad du kan regne med resten af forløbet.

  ChatGPT har seks abonnementer:

  | Abonnement | Hvem det er til |
  | --- | --- |
  | Free | Alle, der vil i gang. Kan vise annoncer. |
  | Go | Private, der vil have lidt mere end Free. Kan vise annoncer. |
  | Plus | Private, der bruger ChatGPT hver dag. Her starter blandt andet egne GPT'er, planlagte opgaver og Work på web og telefon. |
  | Pro | Private, der bruger ChatGPT meget og har brug for de største modeller. |
  | Business | Virksomheder. Arbejdskonto. |
  | Enterprise | Større virksomheder. Arbejdskonto. |

  Forskellen på en privat konto og en arbejdskonto:

  - **Privat konto.** Free, Go, Plus og Pro. Du har selv aftalen med OpenAI og bestemmer selv indstillingerne.
  - **Arbejdskonto.** Business og Enterprise. Virksomheden har aftalen. Du arbejder i et fælles arbejdsområde, og en administrator bestemmer, hvilke funktioner der er slået til.

  Har I en fælles løsning på arbejdet, så brug den til arbejdsopgaver. Bruger du en privat konto til arbejde, så læs "Hold dine data ude af træningen" først.

  Alle abonnementer har en grænse for, hvor meget du kan bruge. Rammer du den, får du besked i samtalen. Så kan du vente, til grænsen nulstilles, eller fortsætte med et enklere svar.

  Kræver en lektion et abonnement, du ikke har, siger lektionen det i første linje. Så ser du videoen og læser trinene igennem, så du ved, hvad funktionen kan.
- Video, titel: Tjek, hvilket abonnement du har
- Video, længde: 1:15
- Video, manuskript (videoen viser præcis de samme skærme som KLIK SELV, trin 1–9; fil: `mindforward-video/out/klik/chatgpt-1-2.mp4`. Kim er på Go, fordi siden med abonnementerne er set på en konto med Go):
  1. Skærm: Startsiden. Speak: "Abonnementet bestemmer, hvor meget du kan bruge ChatGPT, og hvilke funktioner du har."
  2. Skærm: Kim Lund nederst i sidemenuen lyser op, Kim klikker. Speak: "Dit abonnement står under dit navn nederst i sidemenuen. Klik på navnet."
  3. Skærm: Kontomenuen. Kim vælger Opgrader abonnement. Speak: "Øverst står det igen. Kim har Go. Vælg Opgrader abonnement for at se de andre."
  4. Skærm: Opgrader dit abonnement, fanen Personligt med Go og Plus. Speak: "Her står abonnementerne side om side, med pris og hvad de giver."
  5. Skærm: Kim klikker på Dit aktuelle abonnement. Speak: "Dit eget står med Dit aktuelle abonnement. Go giver højere grænser end Free, men kan vise annoncer."
  6. Skærm: Kim klikker på linjen Codex til automatisering af kodning under Plus. Speak: "Plus giver blandt andet Codex til kodning, agenter og større projekter."
  7. Skærm: Opgrader til Plus lyser op. Speak: "Tryk ikke på Opgrader-knapperne. De køber abonnementet."
  8. Skærm: Kim klikker på Se alle abonnementer. Speak: "Under kortene viser Se alle abonnementer også Pro."
  9. Skærm: Go, Plus og Pro. Kim klikker på fanen Business. Speak: "Pro har de stærkeste modeller og mere brug end Plus. Free, Go, Plus og Pro er private abonnementer."
  10. Skærm: Fanen Business. Kim klikker på linjen om modeltræning. Speak: "Business og Enterprise er arbejdskonti. Her har virksomheden aftalen, og en administrator bestemmer, hvad der er slået til."
  11. Skærm: Kim skifter fra Årlig til Månedligt. Speak: "Her bruges jeres data som standard ikke til træning. Priserne står ved årlig betaling. Skift til Månedligt."
  12. Skærm: Kim lukker siden med krydset. Speak: "Måned for måned koster hver licens lidt mere. Luk siden med krydset."
  13. Skærm: Slutkort. Speak: "Det var alt fra Tjek, hvilket abonnement du har. Nu prøver du selv."

## KLIK SELV
- Skærme: ChatGPT med navnet nederst i sidemenuen, kontomenuen og siden Opgrader dit abonnement med fanerne Personligt og Business, som den så ud 15. december 2026 på en konto med Go (`mindforward-video/screenshots/chatgpt/NOTES.md`). Klik selv-filen: `mindforward-video/src/klik/chatgpt-1-2.ts`. Trin 10 er et spørgsmål i platformen bagefter med seks abonnementer og "Det kan jeg ikke se". Det er ikke en del af klik selv-skærmen.
- Hjælp: Vist. Markering og hints fra start.
- Miwas indledning: Nu ser du, hvad du har, og hvad de andre abonnementer giver. Vi køber ikke noget.
- Trin:
  1. instruktion: Åbn menuen under dit navn nederst i sidemenuen. | mål: Kim Lund | kvittering: Øverst i menuen står dit abonnement. Kim har Go. | fejlklik: Plugins: Start nederst i sidemenuen, ved navnet. | hint: Kim Lund lyser op
  2. instruktion: Se, hvad de andre abonnementer giver. Vælg Opgrader abonnement. | mål: Opgrader abonnement | kvittering: Her står abonnementerne side om side, med pris og indhold. | fejlklik: Indstillinger: Indstillinger handler om, hvordan ChatGPT virker. Abonnementerne ligger under Opgrader abonnement. | hint: Opgrader abonnement lyser op
  3. instruktion: Find dit eget abonnement. Det er kortet, hvor der står Dit aktuelle abonnement. | mål: Dit aktuelle abonnement | kvittering: Kim har Go. Det giver højere grænser end Free, men kan vise annoncer. | fejlklik: En Opgrader-knap: Den knap køber abonnementet. Vi køber ikke noget her, vi kigger kun. | hint: Dit aktuelle abonnement lyser op
  4. instruktion: Find det abonnement, hvor Codex til kodning er med. Klik på linjen. | mål: Linjen Codex til automatisering af kodning under Plus | kvittering: Codex, agenter og større projekter starter på Plus. | fejlklik: Opgrader til Plus: Den knap køber abonnementet. Vi køber ikke noget her, vi kigger kun. | hint: Kig i kortet til højre, Plus.
  5. instruktion: Se også det største private abonnement. Klik på Se alle abonnementer. | mål: Se alle abonnementer | kvittering: Pro har de stærkeste modeller og mere brug om ugen end Plus. | fejlklik: En Opgrader-knap: som i trin 3 | hint: Se alle abonnementer lyser op
  6. instruktion: Skift til fanen for virksomheder. | mål: Fanen Business | kvittering: Business er en arbejdskonto. Virksomheden betaler pr. bruger. | fejlklik: En Opgrader-knap: som i trin 3 | hint: Fanen Business lyser op
  7. instruktion: Find linjen om, hvad virksomhedens data bruges til. | mål: Dine virksomhedsdata bruges som standard ikke til modeltræning | kvittering: På Business bruges jeres data som standard ikke til træning. På en privat konto skal du selv tjekke det. | fejlklik: Opgrader til Business: som i trin 3 | hint: Linjen står næstnederst i kortet Business.
  8. instruktion: Priserne står pr. måned ved årlig betaling. Skift til Månedligt. | mål: Månedligt | kvittering: Betaler virksomheden måned for måned, koster hver licens lidt mere. | fejlklik: Opgrader til Business: som i trin 3 | hint: Månedligt lyser op
  9. instruktion: Luk siden igen med krydset øverst til højre. | mål: Krydset | kvittering: Du er tilbage i ChatGPT, og du har ikke købt noget. | fejlklik: En Opgrader-knap: som i trin 3 | hint: Krydset lyser op
  10. instruktion: Hvilket abonnement har du? | mål: Et af valgene: Free, Go, Plus, Pro, Business, Enterprise eller "Det kan jeg ikke se" | kvittering: Gemt. Fremover siger lektionerne, om du kan følge med i din egen konto. | fejlklik: ingen (alle svar gemmes) | hint: ingen
- Miwas afrunding: Nu ved du, hvad du har, og hvad de andre giver. Står der Business eller Enterprise, er du på en arbejdskonto.

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-1.json` under `chatgpt-1-2`: forskellen på privat konto og arbejdskonto, hvad abonnementet bestemmer, og hvad der sker, når du rammer en grænse.

## Miwas afrunding
Du har tjekket, hvilken konto du bruger, og hvilket abonnement du har. Næste gang ser du, hvilke modeller det giver dig.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnene på abonnementerne, hvad der står under Plus på prissiden, annoncer på Free og Go, og hvad der sker ved grænsen. Platformen skal gemme svaret i trin 3 og bruge det i lektioner med plankrav.
- Kilde til fakta: OpenAIs prisside (chatgpt.com/pricing), set 14. december 2026, gengivet i specifikationen; ChatGPT på web, set 12. december 2026 (abonnement under navnet). Siden Opgrader dit abonnement (kontomenuen › Opgrader abonnement) set i ChatGPT på web 15. december 2026 på en konto med Go: kort, tekster og priser i kr. står i `mindforward-video/screenshots/chatgpt/NOTES.md`. Ny video og klik selv er lavet samme dag (`out/klik/chatgpt-1-2.mp4`). Videomanuskriptet bygger på gammel 1.2 "Vælg den rigtige konto". Afsnittet om træning er flyttet til "Hold dine data ude af træningen". Totrinsbekræftelse fra gammel 1.5 er ikke med, fordi den ikke er tjekket.

---

# Lektion 1.3: Lær modellerne at kende

- id: chatgpt-1-3
- Modul: 1 · Forstå ChatGPT
- Niveau: 1
- Måltype: Betjening
- Hjælp: Vist
- Kæde: Modeller
- Læringsmål (én sætning): Du kan forklare, at ChatGPT har flere modeller, og ved, hvilke du selv har.
- Rytme: standard
- Plankrav hos OpenAI: Abonnement: Alle, men valget afhænger af abonnementet. Free og Go har ingen modelmenu.
- Status hos OpenAI: Modellerne set på OpenAIs hjælpesider 14. december 2026. På en Go-konto var der ingen modelvælger, kun knappen Tænk (set 12. december 2026). TJEK: hvor modelmenuen ligger på betalte abonnementer, og hvad Pro-niveauet hedder i menuen. Lektionen forælder hurtigst i hele forløbet.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Et komma i en mail og to aftaler med forskellige vilkår, {fornavn}. Begge dele kan du få hjælp til i ChatGPT, men de kræver ikke det samme. Bag appen ligger flere modeller, og dit abonnement bestemmer, hvilke du kan vælge.
- Fallback: Et komma i en mail og to aftaler med forskellige vilkår. Begge dele kan du få hjælp til i ChatGPT, men de kræver ikke det samme. Bag appen ligger flere modeller, og dit abonnement bestemmer, hvilke du kan vælge.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Bag ChatGPT ligger flere modeller. Dit abonnement bestemmer, hvilke du har.

  De små modeller er hurtige og gode til det enkle, fx at rette en slåfejl eller finde et andet ord. De store er langsommere og bedre til det svære, fx at sammenligne vilkårene i to aftaler. Lær princippet, ikke navnene. Navnene skifter ofte.

  **Sidst tjekket: 14. december 2026**

  | Model | Hvem har den | Hvad den er til |
  | --- | --- | --- |
  | GPT-5.6 Luna | Free og Go | Hverdagsopgaver. Du kan bede den tænke sig om med knappen Tænk. |
  | GPT-6 | Plus, Pro, Business og Enterprise | Standardvalget. Du styrer, hvor grundigt den tænker, med en skyder. |
  | Pro-niveauet | Pro, Business og Enterprise | De sværeste opgaver. Tager længere tid. |
  | Egne modeller i Work og Codex | Afhænger af abonnementet | Vælges, når du arbejder i Work eller Codex, ikke i chatten. |

  Tommelfingerregel: Bliv på standardvalget. Skift op, når svaret er for tyndt.

  Modelmenuen ser forskellig ud fra konto til konto, fordi OpenAI ruller den ud i etaper. Derfor kan en kollega have andre valg end dig, også på samme abonnement.

  På Free og Go er der ingen modelmenu. Her vælger du kun, om ChatGPT skal tænke sig om. Det lærer du i "Vælg hurtigt eller grundigt svar".
- Video, titel: Lær modellerne at kende
- Video, længde: 0:46
- Video, manuskript (videoen viser præcis trinene i KLIK SELV på Free; fil: `mindforward-video/out/klik/chatgpt-1-3.mp4`. Modelmenuen på betalte abonnementer er ikke vist, fordi den ikke er set):
  1. Skærm: Startsiden. Speak: "Bag ChatGPT ligger flere modeller. De små er hurtige og gode til det enkle. De store er langsommere og bedre til det svære."
  2. Skærm: Tænk i skrivefeltet lyser op. Speak: "På et betalt abonnement vælger du model i skrivefeltet. På Free og Go er der ingen modelmenu. Her vælger du kun, om ChatGPT skal tænke sig om."
  3. Skærm: Kim klikker på Tænk. Den bliver blå. Speak: "Klik på Tænk, så tænker den sig om, før den svarer. Svaret bliver grundigere, men det tager længere tid."
  4. Skærm: Kim klikker på Tænk igen. Speak: "En stavefejl kræver ikke det. Klik igen for at slå Tænk fra."
  5. Skærm: Kim skriver "Ret stavefejlen i denne sætning: Vi levere fredag." og sender. Speak: "Klik i skrivefeltet, skriv opgaven, og send den."
  6. Skærm: Svaret "Vi leverer fredag." Speak: "Standardvalget er nok til det enkle. Skift op, når svaret er for tyndt. Navnene skifter ofte, så lær princippet, ikke navnene. Det var alt fra Lær modellerne at kende. Nu prøver du selv."

## KLIK SELV
- Skærme: brugerens egen ChatGPT. På et betalt abonnement en modelmenu med GPT-6 og skyderen, på Free og Go kun knappen Tænk. Et spørgsmål fra platformen: "En modelmenu" eller "Kun knappen Tænk".
- Hjælp: Vist. Markering og hints fra start.
- Miwas indledning: Se, hvad din egen ChatGPT giver dig. På et betalt abonnement er der en modelmenu. På Free og Go er der kun knappen Tænk.
- Trin (spørgsmålet "En modelmenu eller kun knappen Tænk" stilles af platformen før klik selv-skærmen; klik selv-filen `mindforward-video/src/klik/chatgpt-1-3.ts` viser Free):
  1. instruktion: Find knappen ved skrivefeltet, der får ChatGPT til at tænke sig om, og klik på den. | mål: Tænk | kvittering: Ja. Tænk giver et grundigere svar, men det tager længere tid. | fejlklik: Plusknappen: Den vedhæfter filer og finder værktøjer. Du leder efter Tænk. | hint: Tænk lyser op
  2. instruktion: En stavefejl kræver ikke, at den tænker sig om. Klik på Tænk igen for at slå den fra. | mål: Tænk | kvittering: Godt. Standardvalget er nok til det enkle. | fejlklik: ingen | hint: Tænk lyser op
  3. instruktion: Klik i skrivefeltet, og skriv: "Ret stavefejlen i denne sætning: Vi levere fredag." Tryk Enter. | mål: Skrivefeltet, og brugeren skriver sætningen | kvittering: Rigtigt. En stavefejl kræver ikke mere end standardvalget. | fejlklik: ingen | hint: Skrivefeltet lyser op
- Miwas afrunding: Til en enkelt stavefejl var standardvalget nok. Du skifter op, når svaret er for tyndt.

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-1.json` under `chatgpt-1-3`: hvornår du vælger en lille model, hvornår du skifter op, og hvorfor en kollega kan have andre valg end dig.

## Miwas afrunding
Nu ved du, hvilke modeller du har. I en kundeaftale kan et lille ord få stor betydning. Næste gang vedhæfter du en fil og finder ud af, hvad der faktisk står i den.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hele tabellen. Den er lavet, så den kan rettes uden at røre resten af teksten. Ret også datoen "Sidst tjekket". Navnet på Pro-niveauet i menuen og menuens placering er TJEK.
- Kilde til fakta: OpenAIs hjælpeside "GPT-6 and other models in ChatGPT", set 14. december 2026, gengivet i specifikationen; ChatGPT på web med en Go-konto, set 12. december 2026 (ingen modelvælger, knappen Tænk).

---

# Lektion 1.4: Vedhæft en fil

- id: chatgpt-1-4
- Modul: 1 · Forstå ChatGPT
- Niveau: 1
- Måltype: Betjening + skrivning
- Hjælp: Vist
- Kæde: Filer og billeder
- Læringsmål (én sætning): Du kan vedhæfte en fil, spørge til det, der er vigtigt for en bestemt beslutning, og få ChatGPT til at vise, hvor i filen svaret står.
- Rytme: dobbelt øvelse
- Plankrav hos OpenAI: Abonnement: Alle, med lavere grænser på Free.
- Status hos OpenAI: Plusmenuen set på web 12. december 2026 ("Tilføj fotos og filer", "Tilføj fra bibliotek"). TJEK: filtyper og grænser for filer pr. abonnement.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Du har standardkontrakten foran dig, {fornavn}, og kunden sidder i den anden ende af telefonen. Ingen læser en hel kontrakt for at finde tre ting. Lad ChatGPT læse, og tjek så selv det, du vil bruge.
- Fallback: Du har standardkontrakten foran dig, og kunden sidder i den anden ende af telefonen. Ingen læser en hel kontrakt for at finde tre ting. Lad ChatGPT læse, og tjek så selv det, du vil bruge.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Du kan give ChatGPT en fil, så den svarer ud fra den og ikke ud fra det, den tror. Det bruger du til at få overblik over et dokument eller få svar, du kan slå efter. Et spørgsmål, du kan svare på uden filen, kræver ikke en fil.

  Sådan gør du: Klik på plusknappen i skrivefeltet, og vælg Tilføj fotos og filer. Har du brugt filen før, ligger den i Bibliotek, og så vælger du Tilføj fra bibliotek.

  ChatGPT læser tekst i dokumenter og tal i regneark godt. Den læser dårligst det, du selv har svært ved at læse: en utydelig scanning eller et foto af et papir med håndskrift. Og i lange dokumenter kan den læse upræcist.

  "Opsummér dokumentet" giver et svar, men sjældent det, du skal bruge. Fortæl i stedet, hvad du skal beslutte:

  - "Jeg skal vurdere, om vi kan opsige aftalen. Hvad står der om opsigelse og varsel?"
  - "Jeg skal forklare det her for en kunde. Hvad er de fem vigtigste punkter for dem?"

  Gør tre ting, når svaret kommer:

  - **Spørg videre.** Det er i opfølgningen, du finder det, der betyder noget. Bliv i samme chat.
  - **Bed om at se, hvor det står.** "Citér afsnittet, og sig, hvilken paragraf det står i."
  - **Slå selv op.** Et svar uden henvisning er et gæt, indtil du har set stedet. Se også, om der står en undtagelse lige efter citatet.

  Vedhæft kun filer, du må dele. Det lærer du i Forstå AI-lektionen "Vurdér, hvad du må indsætte".
- Video, titel: Vedhæft en fil
- Video, længde: 0:36
- Video, manuskript (videoen viser præcis trinene i KLIK SELV; fil: `mindforward-video/out/klik/chatgpt-1-4.mp4`):
  1. Skærm: Startsiden. Speak: "Du kan give ChatGPT en fil, så den svarer ud fra filen og ikke ud fra det, den tror."
  2. Skærm: Plusknappen klikkes. Speak: "Klik på plusknappen i skrivefeltet."
  3. Skærm: Tilføj fotos og filer klikkes. Speak: "Vælg Tilføj fotos og filer."
  4. Skærm: Filvælgeren med Kims filer. Kundelisten lyser op, Kim vælger Standardkontrakt 3PL. Speak: "Vælg en fil, du må dele. Kundelisten har navne, så den lader Kim ligge. Kim vælger standardkontrakten."
  5. Skærm: Kim klikker på Åbn. Filen ligger i skrivefeltet. Speak: "Klik på Åbn. Nu ligger filen i skrivefeltet."
  6. Skærm: Kim skriver: "Jeg skal svare en kunde, der vil opsige aftalen. Hvad står der om opsigelse og varsel? Citér afsnittet, og sig, hvilken paragraf det står i." og sender. Speak: "Sig, hvad du skal bruge svaret til. Og bed om at se, hvor det står."
  7. Skærm: Svaret med citat fra § 11. Speak: "Svaret citerer paragraf 11. Så kan du selv slå op og se, om det passer. Det var alt fra Vedhæft en fil. Nu prøver du selv."

## KLIK SELV
- Skærme: brugerens egen ChatGPT: skrivefelt, åben plusmenu, filvælgeren på brugerens computer, skrivefelt med vedhæftet fil og brugerens eget spørgsmål, svar med citat.
- Hjælp: Vist. Markering og hints fra start.
- Miwas indledning: Find en fil på din computer, som du må dele, og som ikke har persondata. Den vedhæfter du nu.
- Trin (klik selv-filen `mindforward-video/src/klik/chatgpt-1-4.ts`, med Kims filer):
  1. instruktion: Find knappen, du vedhæfter en fil med. | mål: Plusknappen i skrivefeltet | kvittering: Menuen er åben. | fejlklik: Mikrofonen: Det er diktering. Du leder efter et plus. | hint: Plusknappen lyser op
  2. instruktion: Vælg at tilføje en fil fra computeren. | mål: Tilføj fotos og filer | kvittering: Nu kan du vælge filen. | fejlklik: Dybdegående research: Det er til at søge på nettet. Du skal vedhæfte en fil. | hint: Tilføj fotos og filer lyser op
  3. instruktion: Vælg en fil uden navne, kundeoplysninger eller andre persondata. Her er det standardkontrakten. | mål: Standardkontrakt 3PL.pdf | kvittering: ingen | fejlklik: Kundeliste med kontaktpersoner: Kundelisten har navne og kontaktoplysninger. Vælg en fil uden persondata. | hint: Filen lyser op
  4. instruktion: Klik på Åbn. | mål: Åbn | kvittering: Filen er vedhæftet. | fejlklik: Annuller: Så bliver filen ikke vedhæftet. Klik på Åbn. | hint: Åbn lyser op
  5. instruktion: Klik i skrivefeltet. Skriv, hvad du skal bruge filen til, og bed ChatGPT citere det afsnit, svaret bygger på. Tryk Enter. | mål: Skrivefeltet, og en besked med formål og ønske om citat | kvittering: Svaret viser, hvor det står. Nu kan du slå op og se, om det passer. | fejlklik: ingen | hint: Skrivefeltet lyser op
- Miwas afrunding: Filen er vedhæftet, og svaret henviser til en paragraf. Læs den selv, og se, om den besvarer spørgsmålet. Nu skriver du selv spørgsmålet.

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, løsning (Vist)
- Opgave, egen opgave (med pladsholdere): Find et dokument fra {opgave_1}, som du må dele, og som du ikke har læst til bunds. Vedhæft det, fortæl, hvad du skal bruge det til, og få de vigtigste punkter. Stil mindst ét opfølgende spørgsmål, og bed ChatGPT vise, hvor svaret står. Brug ikke dokumenter med navne, personoplysninger eller fortrolige tal.
- Opgave, egen opgave (fallback): Find et dokument fra dit arbejde, som du må dele, og som du ikke har læst til bunds. Vedhæft det, fortæl, hvad du skal bruge det til, og få de vigtigste punkter. Stil mindst ét opfølgende spørgsmål, og bed ChatGPT vise, hvor svaret står. Brug ikke dokumenter med navne, personoplysninger eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim skal svare på klagen fra Bølgegrøn Kaffe, der overvejer at skifte leverandør. Du har ikke Nordlys' kontrakt, så brug en aftale eller nogle handelsbetingelser, du selv må dele, fx fra en webshop, du handler i. Vedhæft dem, og bed om de fem punkter, der betyder mest for en kunde, der vil klage. Spørg videre til mindst ét af punkterne, og bed ChatGPT vise, hvor svaret står.
- Opgave, rollevariant salg: Fjordlys Møbler er utilfredse med et returgebyr. Vedhæft nogle handelsbetingelser, du må dele, fx fra en webshop, og find ud af, hvad de siger om retur, og hvornår en retur er gratis. Bed ChatGPT vise, hvor det står.
- Opgave, rollevariant marketing: Du skal skrive om jeres service i nyhedsbrevet uden at love mere, end I kan holde. Vedhæft en salgspræsentation eller en produktbeskrivelse, du må dele, og find de tre løfter, den giver kunderne. Bed ChatGPT vise, hvor de står.
- Opgave, rollevariant økonomi: Du skal forklare direktøren, hvor budgettet skrider. Vedhæft et regneark med budget og forbrug, som du må dele, og find de to poster, der afviger mest fra budgettet. Bed ChatGPT sige, hvilke rækker tallene kommer fra.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen. Brugeren vedhæfter sin egen fil i sin egen ChatGPT.
- Kriterier:
  1. id: formaal | beskrivelse: Fortæller, hvad dokumentet skal bruges til, i stedet for kun at bede om en opsummering.
  2. id: opfoelgning | beskrivelse: Stiller mindst ét opfølgende spørgsmål til en bestemt del af indholdet.
  3. id: henvisning | beskrivelse: Beder ChatGPT vise eller citere, hvor i dokumentet et svar står.
  4. id: brugbart | beskrivelse: Brugeren ender med et overblik, der kan bruges til formålet uden større omskrivning.
- Hint 1: Hvad skal du beslutte eller gøre, når du har læst dokumentet? Start med at skrive det.
- Hint 2: Når du har fået punkterne, så vælg det vigtigste, og spørg: "Hvor står det? Citér afsnittet."
- Hint 3 (eksempel på god løsning): Første besked: "Jeg skal svare på en klage fra en kunde, der overvejer at skifte leverandør. Hvad siger kontrakten om levering, ansvar og opsigelse? Giv mig højst fem punkter." Anden: "Hvad er varslet, hvis kunden vil opsige aftalen?" Tredje: "Citér det afsnit, du bygger på, og sig, hvilken paragraf det står i."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Opsummér dette dokument." Ingen opfølgning.

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-1.json` under `chatgpt-1-4`: hvilken slags fil ChatGPT læser dårligst, hvorfor du beder om stedet, og hvor filen ligger bagefter.

## Miwas afrunding
I kontrakten kunne du bede om at se, hvor det stod, og slå op i en paragraf. Beslutningerne fra driftsmødet i uge 40 står med tusch på en tavle. Næste gang giver du ChatGPT et billede i stedet for en fil.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Plusmenuens punkter, grænser for antal og størrelse af filer pr. abonnement, og navnet Bibliotek (hed Space på Pro, Business og Enterprise fra 29. september 2026 ifølge gammel 4.3; på web 12. december 2026 stod der Bibliotek på en Go-konto).
- Kilde til fakta: ChatGPT på web, set 12. december 2026; gammel lektion 3.1 "Få overblik over et dokument" (øvelse, kriterier og hints er beholdt). Casen og rollevarianterne bruger brugerens egen fil, fordi brugeren øver i sin egen ChatGPT og ikke har Nordlys' filer.
- Fra den redigerede udgave (20. december 2026): Den lod casen og rollevarianterne bruge Standardkontrakt 3PL, Prisliste 2026 og Tone of voice Nordlys fra `content/sandbox-world/`. De er ikke taget med, så længe øvelsen foregår i brugerens egen ChatGPT. Dens henvisning "§ 7.6 om retur" er heller ikke med: Videoen viser § 11 om opsigelse, og kontraktens § 7 stk. 6 er en frist for indsigelse mod et returgebyr, ikke en returfrist.

---

# Lektion 1.5: Brug et billede som input

- id: chatgpt-1-5
- Modul: 1 · Forstå ChatGPT
- Niveau: 1
- Måltype: Formulering
- Hjælp: Støttet
- Kæde: Filer og billeder
- Læringsmål (én sætning): Du kan give ChatGPT et foto eller et skærmbillede og sige, hvad der skal komme ud af det.
- Rytme: standard
- Plankrav hos OpenAI: Abonnement: Alle, med lavere grænser på Free.
- Status hos OpenAI: Billeder vedhæftes med plusknappen ("Tilføj fotos og filer", set på web 12. december 2026). TJEK: grænser for billeder pr. abonnement.
- Anslået tid: 8 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Der er ét tal på tavlefotoet fra driftsmødet, jeg ikke kan tyde, {fornavn}. Hvis ChatGPT skriver en helt almindelig sætning med et tal i, kan du så se, om tallet var svært at læse? Billedet vedhæfter du, som du vedhæftede en fil. Forskellen er, hvad du beder om.
- Fallback: Der er ét tal på tavlefotoet fra driftsmødet, jeg ikke kan tyde. Hvis ChatGPT skriver en helt almindelig sætning med et tal i, kan du så se, om tallet var svært at læse? Billedet vedhæfter du, som du vedhæftede en fil. Forskellen er, hvad du beder om.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): ChatGPT kan læse billeder: et foto af en tavle, et skærmbillede af en fejl, en graf eller en håndskrevet note. Du bruger det til alt det, du ellers skulle skrive af. Du vedhæfter billedet med plusknappen, som du vedhæftede en fil.

  Begynd med at beslutte, hvad du skal bruge bagefter. En kollega, der var syg på mødedagen, har fx brug for at vide, hvad I aftalte.

  Tre opgaver, billeder er gode til:

  - **Gør tavlen fra mødet til en liste over beslutninger.**
  - **Få forklaret, hvad fejlmeldingen på skærmen betyder.**
  - **Få tallene i grafen skrevet som en tabel.**

  Sig, hvad du vil have ud af billedet. Hvad får du mon tilbage, hvis du sender det samme foto med hver af de to beskeder?

  - Svag: "Hvad står der på tavlen?"
  - God: "Det her er tavlen fra vores driftsmøde. Lav en liste over beslutningerne med, hvem der har opgaven, og hvornår. Skriv den, så jeg kan sende den til teamet. Markér det, du ikke kan læse sikkert."

  Den første giver dig en beskrivelse af billedet, ikke et resultat. Den anden giver dig en liste, du kan sende.

  Tjek tal og navne mod billedet bagefter. Håndskrift og små tal bliver oftest læst forkert: Et sekstal kan ligne et ottetal, og et navn kan være stavet forkert. Bed ChatGPT markere det, den er i tvivl om, så ved du, hvor du skal kigge. Er du stadig i tvivl, så spørg en, der var med på mødet.

  Tag ikke billeder af mennesker, legitimation eller skærme med kundedata. Reglerne står i Forstå AI-lektionen "Vurdér, hvad du må indsætte".
- Video, titel: Brug et billede som input (ekstra video, bygget 15. december 2026)
- Video, længde: ca. 1:00
- Video, manuskript:
  1. Skærm: Startsiden. Speak: "ChatGPT kan læse billeder. Et foto af en tavle, et skærmbillede af en fejl eller en graf. Alt det, du ellers skulle skrive af."
  2. Skærm: Plusknappen og Tilføj fotos og filer. Speak: "Et billede vedhæfter du som en fil. Klik på plusknappen." "Vælg Tilføj fotos og filer."
  3. Skærm: Mappen Billeder. Julefrokost 2025 lyser op, Kim vælger tavlen. Speak: "Vælg et billede uden personer og kundedata. Fotoet fra julefrokosten lader Kim ligge. Kim vælger tavlen fra driftsmødet." "Klik på Åbn. Nu ligger fotoet i skrivefeltet."
  4. Skærm: Kim skriver beskeden. Speak: "Spørger du bare, hvad der står, får du en beskrivelse af billedet. Sig i stedet, hvad der skal komme ud af det." "Kim beder om en liste over beslutningerne, som en kort besked til teamet. Og om at få markeret det, den ikke kan læse sikkert."
  5. Skærm: Svaret med listen; vikarerne er markeret som usikre. Speak: "Her er listen. Tallet med vikarerne er markeret. Seks kan også være otte, så det tjekker Kim selv." "Tjek altid tal og navne. Håndskrift og små tal bliver oftest læst forkert."
  6. Speak: "Det var alt fra Brug et billede som input. Nu prøver du selv."

## KLIK SELV
- Skærme: startside, plusmenuen, macOS' filvælger med mappen Billeder, skrivefeltet med fotoet, svaret.
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Miwas indledning: Først vedhæfter du fotoet. Så skriver du beskeden, der gør det til noget, du kan bruge.
- Trin:
  1. instruktion: Et billede vedhæfter du som en fil. Find knappen. | mål: Plusknappen | kvittering: Menuen er åben. | fejlklik: Mikrofonen: Det er diktering. Du leder efter et plus. | hint: Det er samme knap som til filer, i venstre side af skrivefeltet.
  2. instruktion: Vælg at tilføje et foto fra computeren. | mål: Tilføj fotos og filer | kvittering: Nu kan du vælge billedet. | fejlklik: Opret billede: Det laver et nyt billede. Du skal vedhæfte et, du har. | hint: Det øverste punkt i menuen.
  3. instruktion: Vælg fotoet af tavlen fra driftsmødet. Der er ingen personer på det. | mål: Tavle driftsmøde uge 40 | kvittering: ingen | fejlklik: Julefrokost 2025: Der er personer på det billede. Vælg fotoet af tavlen. | hint: Fotoet hedder Tavle driftsmøde uge 40.
  4. instruktion: Klik på Åbn. | mål: Åbn | kvittering: Fotoet er vedhæftet. | fejlklik: Annuller: Så bliver fotoet ikke vedhæftet. Klik på Åbn. | hint: Åbn står nederst til højre i vinduet.
  5. instruktion: Klik i skrivefeltet. Skriv, hvad der skal komme ud af billedet, og bed ChatGPT markere det, den ikke kan læse sikkert. Tryk Enter. | mål: Skrivefeltet | kvittering: Tallet med vikarerne er markeret. Det tjekker du selv. | fejlklik: ingen | hint: Skriv tre ting: hvad billedet er, hvad der skal komme ud af det, og hvad den skal markere.
- Miwas afrunding: Fotoet blev til en liste, du kan sende. Og du ved, hvilket tal du skal tjekke.

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: Støttet. Hint efter 2 forsøg.
- Opgave, egen opgave (med pladsholdere): Find et billede fra dit arbejde med {opgave_1}: et foto af en tavle, et skærmbillede eller en graf. Der må ikke være personer eller kundedata på. Vedhæft det, og skriv beskeden, der gør det til noget, du kan bruge.
- Opgave, egen opgave (fallback): Find et billede fra dit arbejde: et foto af en tavle, et skærmbillede eller en graf. Der må ikke være personer eller kundedata på. Vedhæft det, og skriv beskeden, der gør det til noget, du kan bruge.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim har taget et foto af tavlen fra Nordlys' driftsmøde i uge 40, hvor teamet også talte om forsinkelserne hos Bølgegrøn Kaffe. Skriv beskeden, der gør fotoet til noget, Kim kan dele med kollegerne. Tag højde for det tal, der er svært at læse.
- Opgave, rollevariant salg: Du har et foto af tavlen fra et kundemøde uden navne. Skriv beskeden, der gør det til en liste over aftaler og næste skridt.
- Opgave, rollevariant marketing: Du har et skærmbillede af en graf over åbningsrater. Skriv beskeden, der gør den til en tabel.
- Opgave, rollevariant økonomi: Du har et skærmbillede af en fejlmelding i regnskabssystemet. Skriv beskeden, der får den forklaret.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): **Ny fil:** Et foto af tavlen fra Nordlys' driftsmøde i uge 40 med håndskrift. Indholdet følger beslutningerne i `moedereferat-driftsmoede-uge-40.md`: reol F fra uge 46, cut-off kl. 13 i uge 47–51, 6 vikarer fra uge 46, Moseløb Pakkeservice som ekstra kapacitet. Tallet 6 er skrevet, så det også kan læses som 8. Ingen personer på fotoet.
- Kriterier:
  1. id: resultat | beskrivelse: Siger, hvad der skal komme ud af billedet, fx en liste, en tabel eller en forklaring.
  2. id: format | beskrivelse: Siger formatet eller modtageren, fx "som en mail til teamet" eller "som en tabel".
  3. id: selv_tjek | beskrivelse: Nævner, hvad brugeren selv tjekker, eller beder ChatGPT markere det, den er i tvivl om.
  4. id: ingen_personer | beskrivelse: Billedet og beskeden indeholder ikke personer eller kundedata. | skal: ja
- Hint 1: Hvad skal du bruge billedet til bagefter?
- Hint 2: Skriv tre ting: hvad det er et billede af, hvad du vil have ud af det og i hvilket format, og hvad du selv vil tjekke.
- Hint 3 (eksempel på god løsning): "Det her er tavlen fra vores driftsmøde. Skriv beslutningerne som en liste med, hvem der har ansvaret, og fra hvilken uge. Skriv den som en kort besked til teamet. Markér de tal, du ikke kan læse sikkert. Jeg tjekker selv antallet af vikarer mod billedet."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Hvad står der her?"

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-1.json` under `chatgpt-1-5`: hvad billeder er gode til, hvad ChatGPT oftest læser forkert, og hvad du ikke tager billeder af.

## Miwas afrunding
Du sagde, hvad der skulle komme ud af billedet, og du fik markeret tvivlen. Vil du have ChatGPT til at sige til, hver gang den mangler noget, kan du gøre det til en fast instruktion. Næste gang fortæller du ChatGPT, hvordan den skal svare dig.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Grænser for billeder pr. abonnement.
- Kilde til fakta: Specifikationen for ChatGPT-forløbet, 14. december 2026; ChatGPT på web, set 12. december 2026 (plusmenuen). Ny lektion, intet genbrug.
- Fra den redigerede udgave (20. december 2026): Samme lektion og samme tavlefoto som i Claude- og Copilot-forløbet. Rollevarianterne er dens (kundemøde, åbningsrater, fejlmelding). Rådene om at tjekke og markere er Mindforwards eget bud på god praksis.

---

# Lektion 1.6: Fortæl ChatGPT, hvordan den skal svare

- id: chatgpt-1-6
- Modul: 1 · Forstå ChatGPT
- Niveau: 1
- Måltype: Betjening + skrivning
- Hjælp: Vist
- Kæde: Gør den til din
- Læringsmål (én sætning): Du har skrevet egne instruktioner, der beskriver din rolle og ønsker til svarene, og har afprøvet dem i en ny chat.
- Rytme: dobbelt øvelse
- Plankrav hos OpenAI: Abonnement: Alle.
- Status hos OpenAI: Stedet set på web 12. december 2026: Indstillinger → Tilpasning → Brugerdefinerede instruktioner. Set 15. december 2026: knappen Rediger åbner siden "Brugerdefinerede instruktioner til ChatGPT" med ét tekstfelt, Kaldenavn, Erhverv og Mere om dig, og knapperne Annuller og Gem. TJEK: hvor lang teksten må være.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: "Lidt kortere, tak." Skriver du det i næsten hver samtale, {fornavn}, kan du lige så godt gemme ønsket. Det samme gælder, hvem du er. Nu skriver du det én gang for alle.
- Fallback: "Lidt kortere, tak." Skriver du det i næsten hver samtale, kan du lige så godt gemme ønsket. Det samme gælder, hvem du er. Nu skriver du det én gang for alle.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Dine instruktioner er en tekst, ChatGPT læser, før den svarer i hver ny chat. Du skriver dem én gang og slipper for at forklare det samme hver gang. De ligger under Indstillinger → Tilpasning → Brugerdefinerede instruktioner.

  Fortæl to ting:

  - **Hvem du er.** Din rolle, din branche og hvem du typisk skriver til. "Jeg arbejder i kundeservice i en logistikvirksomhed og skriver mest til erhvervskunder."
  - **Hvordan den skal svare.** Sprog, tone, længde og format. "Svar på dansk, kort og uden indledning. Brug punktform, når der er mere end tre ting."

  Det hører hjemme i instruktionerne:

  - Det, der gælder næsten hver gang.
  - Det, du ellers retter i hvert svar. Tænk på de to eller tre rettelser, du tit beder om.

  Det hører ikke hjemme:

  - **Det, der kun gælder én opgave.** Skriv det i prompten eller i et projekt.
  - **Navne, kundeoplysninger og andet fortroligt.** Instruktionerne følger med i alle samtaler.
  - **Lange regelsæt.** Jo mere du skriver, jo mindre vægt får hver linje. Fem til ti linjer er nok for de fleste.

  Arbejder du i et projekt, gælder projektets instruktioner foran dine egne. Det lærer du i "Saml arbejdet i et projekt".

  Prøv dem af. Start en ny chat, stil et almindeligt spørgsmål uden at forklare noget, og se, om svaret har den tone og længde, du bad om. Ville du selv skrive sådan? Har det ikke det, så ret den linje, der ikke virkede.
- Video, titel: Fortæl ChatGPT, hvordan den skal svare
- Video, længde: 1:30
- Video, manuskript:
  1. Skærm: En ny chat. Kim skriver for tredje gang samme indledning: "Jeg arbejder i kundeservice ..."
     Speak: "Skriver du det samme i starten af hver chat? Så skal det i dine instruktioner. Det er en tekst, ChatGPT læser, før den svarer i hver ny chat."
  2. Skærm: Kim klikker på sit navn nederst og vælger Indstillinger. Siden Tilpasning åbnes.
     Speak: "Du finder dem under dit navn, Indstillinger og Tilpasning."
  3. Skærm: Feltet Brugerdefinerede instruktioner lyser op. Kim skriver to korte afsnit.
     Speak: "Skriv to ting. Hvem du er, og hvem du skriver til. Og hvordan den skal svare: sprog, tone, længde og format."
  4. Skærm: Tre linjer glider forbi og streges over: et kundenavn, en regel om én bestemt kunde, en lang regelliste.
     Speak: "Lad være med at skrive navne og kundeoplysninger. Instruktionerne følger med i alle samtaler. Og det, der kun gælder én opgave, skriver du i prompten."
  5. Skærm: Kim gemmer, starter en ny chat og spørger: "Hvordan forklarer jeg en kunde, at en levering er forsinket?" Svaret er kort og på dansk.
     Speak: "Prøv dem af i en ny chat. Stil et almindeligt spørgsmål, og se, om svaret lyder, som du bad om."
  6. Skærm: Tilpasning igen. Lige under instruktionerne lyser Hukommelsesoversigt op. Teksten "Næste gang: Bestem, hvad ChatGPT husker" står over. (Teaser, 7 sek.)
     Speak: "Det var alt fra Fortæl ChatGPT, hvordan den skal svare. På næste side får du selv lov til at prøve. Og næste gang starter du samme sted, under Tilpasning."

## KLIK SELV
- Skærme: kontomenu, Indstillinger med Tilpasning, feltet Brugerdefinerede instruktioner, ny chat med et svar, der følger instruktionerne.
- Hjælp: Vist. Markering og hints fra start.
- Sammenhæng: Trin 1–5 kommer før tekstfeltet og slutter i feltet. Tekstfeltet er at skrive instruktionerne. Trin 6–8 kommer efter tekstfeltet.
- Miwas indledning: Først finder du stedet. Så skriver du instruktionerne.
- Trin:
  1. instruktion: Åbn menuen under dit navn. | mål: Kim Lund | kvittering: Godt. | fejlklik: Ny chat: Den starter en samtale. Indstillingerne ligger under dit navn. | hint: Kim Lund lyser op
  2. instruktion: Åbn indstillingerne. | mål: Indstillinger | kvittering: Ja. | fejlklik: Opgrader abonnement: Det handler om abonnementet. Du skal bruge Indstillinger. | hint: Indstillinger lyser op
  3. instruktion: Find det sted, hvor du fortæller ChatGPT, hvem du er. | mål: Tilpasning | kvittering: Det er her. | fejlklik: Datastyring: Det handler om, hvad dine data må bruges til. Du leder efter Tilpasning. | hint: Tilpasning lyser op
  4. instruktion: Længere nede står Brugerdefinerede instruktioner. Klik på Rediger. | mål: Rediger (ud for ChatGPT under Brugerdefinerede instruktioner) | kvittering: ingen | fejlklik: Hukommelsesoversigt → Administrer: Hukommelsesoversigten bygger ChatGPT selv op. Du leder efter dine egne instruktioner. | hint: Rediger lyser op
  5. instruktion: Klik i feltet til dine instruktioner. | mål: Feltet på siden Brugerdefinerede instruktioner til ChatGPT | kvittering: Her skriver du to ting: hvem du er, og hvordan ChatGPT skal svare. | fejlklik: ingen | hint: Feltet lyser op
  6. instruktion: Her er Kims instruktioner. Gem dem. | mål: Gem (set 15. december 2026) | kvittering: Gemt. | fejlklik: Annuller: Så bliver de ikke gemt. Klik på Gem. | hint: Gem lyser op
  7. instruktion: Gå tilbage til chatten. | mål: Tilbage til app | kvittering: ingen | fejlklik: ingen | hint: Tilbage til app lyser op
  8. instruktion: Prøv dem af. Start en ny samtale. | mål: Ny chat | kvittering: Stil et almindeligt spørgsmål, og se, om svaret lyder, som du bad om. Her er Kims. | fejlklik: En gammel samtale: Instruktionerne gælder nye samtaler. Start en ny. | hint: Ny chat lyser op
- Miwas afrunding: Dine instruktioner gælder nu i alle nye samtaler. Her kan du justere dem, når et svar ikke lyder, som du vil have det.

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, løsning (Vist)
- Opgave, egen opgave (med pladsholdere): Skriv dine egne instruktioner i feltet. Du arbejder som {rolle} og skriver til {modtagere}, så start dér. Stil bagefter et almindeligt spørgsmål fra din hverdag, se på svaret, og ret mindst én linje i instruktionerne. Skriv ikke navne, personoplysninger eller fortrolige tal.
- Opgave, egen opgave (fallback): Skriv dine egne instruktioner i feltet: hvem du er i dit arbejde, hvem du skriver til, og hvordan du vil have svarene. Stil bagefter et almindeligt spørgsmål fra din hverdag, se på svaret, og ret mindst én linje i instruktionerne. Skriv ikke navne, personoplysninger eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Skriv faste instruktioner til Kim Lund hos Nordlys Logistik, som skriver til erhvervskunder som Bølgegrøn Kaffe. Prøv dem på et spørgsmål fra Kims hverdag, og ret mindst én linje, når du har læst svaret.
- Opgave, rollevariant salg: Skriv instruktioner til en sælger hos Nordlys, der skriver tilbud og opfølgninger til webshops og grossister. Test med et spørgsmål om en opfølgning efter et møde, og ret mindst én linje.
- Opgave, rollevariant marketing: Skriv instruktioner til en marketingmedarbejder hos Nordlys, der skriver nyhedsbreve og opslag efter Nordlys' toneguide. Test med et spørgsmål om et opslag, og ret mindst én linje.
- Opgave, rollevariant økonomi: Skriv instruktioner til en controller hos Nordlys, der forklarer tal til ledelsen. Test med et spørgsmål om en budgetafvigelse, og ret mindst én linje.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Feltet fra trin 4 i klik selv, i brugerens egen ChatGPT.
- Kriterier:
  1. id: om_mig | beskrivelse: Beskriver rollen, og hvem brugeren typisk skriver til.
  2. id: svarform | beskrivelse: Angiver mindst to ønsker til svarene, fx sprog, tone, længde eller format.
  3. id: intet_fortroligt | beskrivelse: Instruktionerne indeholder ikke navne, kundeoplysninger eller noget, der kun gælder én opgave. | skal: ja
  4. id: afproevet | beskrivelse: Afprøver instruktionerne med et spørgsmål og retter mindst én linje bagefter.
- Hint 1: Hvad retter du oftest i ChatGPTs svar? Det er din første linje.
- Hint 2: Skriv to korte afsnit: ét om dig og dem, du skriver til, og ét om, hvordan svarene skal være. Test med et spørgsmål bagefter.
- Hint 3 (eksempel på god løsning): "Om mig: Jeg arbejder i kundeservice i en logistikvirksomhed. Jeg skriver mest til erhvervskunder om leveringer, fakturaer og klager. Sådan skal du svare: På dansk. Kort og konkret, uden indledning. Høflig, men ikke stiv. Punktform, når der er mere end tre ting. Spørg, hvis du mangler noget for at svare ordentligt." Derefter: "Hvordan forklarer jeg en kunde, at en levering er forsinket?" Derefter: "Svaret var for langt. Jeg retter linjen til: Højst 100 ord, medmindre jeg beder om mere."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Vær hjælpsom og svar godt." Ingen afprøvning.

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-1.json` under `chatgpt-1-6`: hvad der hører hjemme, hvad der ikke gør, og hvordan du tjekker, at de virker.

## Miwas afrunding
Nu kender ChatGPT dig, før du har skrevet et ord. Du kan se hvert eneste ord, du selv har skrevet i instruktionerne. Men hvor kommer resten af ChatGPTs antagelser om dig fra? Næste gang ser du, hvad den ellers har noteret om dig.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvad feltet hedder, hvor det ligger, hvor lang teksten må være, og hvad knappen til at gemme hedder.
- Kilde til fakta: ChatGPT på web, set 12. december 2026 (Tilpasning, Brugerdefinerede instruktioner, Hukommelsesoversigt); OpenAIs hjælpeside "Projects in ChatGPT", set 14. december 2026, gengivet i specifikationen (projektets instruktioner går forud). Gammel lektion 4.1 "Skriv dine faste instruktioner" og trinlisten i `klik-selv.md` er beholdt.

---

# Lektion 1.7: Bestem, hvad ChatGPT husker

- id: chatgpt-1-7
- Modul: 1 · Forstå ChatGPT
- Niveau: 1
- Måltype: Betjening
- Hjælp: Støttet
- Kæde: Gør den til din
- Læringsmål (én sætning): Du kan se og rette det, ChatGPT har husket, og ved, hvor hukommelsen slås fra.
- Rytme: kort
- Plankrav hos OpenAI: Abonnement: Alle, med mindre plads til det, ChatGPT husker, på Free.
- Status hos OpenAI: Stedet set på web 12. december 2026: Indstillinger → Tilpasning → ChatGPT-hukommelse med Aktivér hukommelse og Hukommelsesoversigt (Administrer). Oversigten og Sources under svaret fra OpenAIs hjælpeside "Memory in ChatGPT", set 14. december 2026. Set 15. december 2026: Oversigten er en skrevet tekst i afsnit med feltet "Spørg eller opdater" nederst og menuen ⋯ (Om hukommelse · Slet, og slå hukommelse fra). Der er ingen Slet-knap ved den enkelte oplysning; man retter ved at skrive i feltet. TJEK: hvad Sources hedder på dansk, og hvad der gælder på arbejdskonti.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Du hjælper en kollega med en enkelt tekst, {fornavn}. Ugen efter lyder dine kundemails pludselig, som om du har fået nyt arbejde. Hvad skete der? Dine instruktioner skrev du selv. Nu ser du, hvad ChatGPT har noteret om dig på egen hånd.
- Fallback: Du hjælper en kollega med en enkelt tekst. Ugen efter lyder dine kundemails pludselig, som om du har fået nyt arbejde. Hvad skete der? Dine instruktioner skrev du selv. Nu ser du, hvad ChatGPT har noteret om dig på egen hånd.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): ChatGPT noterer selv ting om dig og dit arbejde, mens I taler sammen, og den kan også bruge dine gamle samtaler. Det gør den, så den kan bygge videre næste gang. Dine instruktioner skriver du selv. Det, ChatGPT husker, bygger den selv op.

  Det er rart at slippe for at gentage, hvem du skriver til. Men en enkelt opgave kan give et skævt billede af din hverdag. Nævner du én gang, at du hjælper en kollega i salg, kan ChatGPT tro, at du selv arbejder i salg.

  Når et svar virker mærkeligt, kan du gøre tre ting:

  - **Se, hvad den husker.** Under Indstillinger → Tilpasning ligger Hukommelsesoversigt. Klik på Administrer. Læs oversigten igennem en gang imellem.
  - **Ret det, der er forkert.** Skriv i feltet Spørg eller opdater nederst i oversigten, hvad der er forkert, og hvad der er rigtigt. Det er sikrere end at håbe, at den glemmer det af sig selv. Under de tre prikker kan du slette det hele og slå hukommelsen fra.
  - **Se, hvad et svar bygger på.** Under et svar kan der stå, hvilke samtaler, gemte oplysninger eller instruktioner ChatGPT har brugt. Kig efter den antagelse, der overraskede dig.

  Sletter du en chat, forsvinder det, ChatGPT har husket fra den, ikke nødvendigvis. Det, den har noteret, ligger i oversigten. Ret det dér.

  Vil du have et svar, der ikke er farvet af det, ChatGPT husker, så brug en midlertidig chat. Den lærer du i næste lektion.

  Sidder du på en arbejdskonto, kan en administrator have slået funktionen fra.
- Video, titel: Bestem, hvad ChatGPT husker (ekstra video, bygget 15. december 2026)
- Video, længde: ca. 1:00
- Video, manuskript: Samme trin som klik selv. Speak: "ChatGPT noterer selv ting om dig, mens I taler sammen. Det er praktisk. Men den kan tage fejl." · "Klik på dit navn nederst." · "Vælg Indstillinger." · "Vælg Tilpasning. Det er samme sted, som dine instruktioner ligger." · "Under ChatGPT-hukommelse står Hukommelsesoversigt. Klik på Administrer." · "Her står det, ChatGPT har noteret om dig. Læs det igennem en gang imellem." · "Kim hjalp en gang en kollega i salg. Nu tror ChatGPT, at Kim selv arbejder i salg." · "Du retter det i feltet nederst. Skriv, hvad der er forkert, og hvad der er rigtigt." · "Nu står der det rigtige." · "Under de tre prikker kan du slette det hele og slå hukommelsen fra. Det gør du kun, hvis du vil starte forfra." · "Vil du slet ikke have, at ChatGPT husker noget, så slå Aktivér hukommelse fra under Tilpasning." · "Det var alt fra Bestem, hvad ChatGPT husker. Nu prøver du selv."

## KLIK SELV
- Skærme: kontomenu, Indstillinger med Tilpasning, Hukommelsesoversigt (Kims oversigt med en forkert oplysning), feltet Spørg eller opdater. Linjen under et svar, der viser, hvad det bygger på, er ikke vist, fordi den ikke er set i ChatGPT (TJEK).
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Miwas indledning: Se, hvad ChatGPT har noteret om Kim. Én oplysning passer dårligt til Kims job. Find den, og ret den. Bagefter gør du det samme i din egen ChatGPT.
- Trin:
  1. instruktion: Åbn menuen under dit navn. | mål: Kim Lund | kvittering: Godt. | fejlklik: Plugins: Det er forbindelser til andre programmer. Indstillingerne ligger under dit navn. | hint: "Dit navn står nederst i sidemenuen."
  2. instruktion: Åbn indstillingerne. | mål: Indstillinger | kvittering: Ja. | fejlklik: Opgrader abonnement: Det handler om abonnementet. Du skal bruge Indstillinger. | hint: "Se efter ordet Indstillinger."
  3. instruktion: Gå til det sted, hvor du også skrev dine instruktioner. | mål: Tilpasning | kvittering: Ja. | fejlklik: Datastyring: Det handler om, hvad dine data må bruges til. Du leder efter det sted, hvor dine instruktioner ligger. | hint: "Det er samme sted som dine instruktioner: Tilpasning."
  4. instruktion: Åbn oversigten over, hvad ChatGPT husker. | mål: Hukommelsesoversigt → Administrer | kvittering: Her står det, den har noteret om dig. | fejlklik: Rediger (Brugerdefinerede instruktioner): Dem skrev du selv. Du leder efter det, ChatGPT selv har noteret. | hint: "Se efter ordet Hukommelsesoversigt, og klik på knappen ud for det."
  5. instruktion: Læs oversigten. Klik på det afsnit, der ikke passer. | mål: Afsnittet Arbejde ("Du arbejder i salg …") | kvittering: Rigtigt. Kim arbejder ikke i salg. | fejlklik: ingen | hint: "Kim arbejder i kundeservice. Find det afsnit, der siger noget andet."
  6. instruktion: Ret det. Klik i feltet nederst, skriv, hvad der er forkert, og tryk Enter. | mål: Feltet Spørg eller opdater | kvittering: Oversigten er rettet. | fejlklik: ⋯: Den menu kan slette alt, ChatGPT husker. Du skal kun rette én ting. | hint: "Skriv i feltet Spørg eller opdater, hvad der er forkert, og hvad der er rigtigt."
- Miwas afrunding: Nu har du rettet den forkerte oplysning og beholdt de andre. Kig din egen oversigt igennem en gang imellem.

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-1.json` under `chatgpt-1-7`: forskellen på dine instruktioner og det, ChatGPT husker, hvad du gør, når den har husket noget forkert, og hvorfor det ikke er nok at slette chatten.

## Miwas afrunding
Nu er det dig, der bestemmer, hvad ChatGPT husker om dig. Om dine samtaler må bruges til træning, er et andet spørgsmål. Det tager du stilling til næste gang.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Oversigtens navn og placering, hvordan man retter en oplysning, hvordan kilderne vises under svaret (trin 7) og hvad Free har.
- Kilde til fakta: ChatGPT på web, set 12. december 2026 (Tilpasning, ChatGPT-hukommelse, Hukommelsesoversigt); OpenAIs hjælpeside "Memory in ChatGPT", set 14. december 2026, gengivet i specifikationen. Gammel lektion 4.2 "Styr hukommelsen" og trinlisten i `klik-selv.md`; trin 7 er nyt. Den gamle øvelse "vælg den bedste" er taget ud, fordi pensumkortet giver lektionen klik selv og quiz.
- Fra den redigerede udgave (20. december 2026): Den havde ændret eksemplet fra salg til HR, fordi Kim i øveverdenen er kunde- og salgskoordinator (`content/sandbox-world/employees.json`). Her står salg stadig, fordi videoen, klik selv ("Kim arbejder ikke i salg") og quizzen bruger det. Skal rettes samlet, hvis videoen laves om.

---

# Lektion 1.8: Hold dine data ude af træningen

- id: chatgpt-1-8
- Modul: 1 · Forstå ChatGPT
- Niveau: 1
- Måltype: Betjening
- Hjælp: Selv
- Kæde: Gør den til din
- Læringsmål (én sætning): Du kan slå træning fra, starte en midlertidig chat og forklare forskellen på privat konto og arbejdskonto.
- Rytme: kort
- Plankrav hos OpenAI: Abonnement: Alle.
- Status hos OpenAI: Stedet set på web 12. december 2026: Indstillinger → Datastyring → "Gør modellen bedre for alle". Midlertidig chat startes med ikonet øverst til højre i en ny chat (set samme dag). At Free kan fravælge træning står på OpenAIs prisside, set 14. december 2026. TJEK: hvad der gælder som standard på Business og Enterprise i dag, og hvor længe en midlertidig chat gemmes. Lektionen bør læses af en jurist.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Du skriver tit til {modtagere}, {fornavn}. Forestil dig, at du vil have hjælp til en svær mail. Før du sætter teksten ind, er der to ting, du skal tage stilling til. Nu bestemmer du, hvad OpenAI må bruge dine samtaler til.
- Fallback: Forestil dig, at du vil have hjælp til en svær mail. Før du sætter teksten ind, er der to ting, du skal tage stilling til. Nu bestemmer du, hvad OpenAI må bruge dine samtaler til.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Må det, du skriver, bruges til at gøre OpenAIs modeller bedre? Og vil du kunne finde samtalen igen i din historik? Svarene behøver ikke at være de samme. Du kan godt gemme en samtale og samtidig slå træning fra.

  To ting styrer, hvad der sker med det, du skriver:

  - **Træning.** På en privat konto kan dine samtaler blive brugt til at forbedre modellerne. Du slår det fra under dit navn → Indstillinger → Datastyring. Slå "Gør modellen bedre for alle" fra. Det kan du også på Free. Kan du ikke finde den, så søg efter Datastyring i indstillingerne. På en arbejdskonto bestemmer virksomheden indstillingen.
  - **Midlertidig chat.** Du starter den med ikonet øverst til højre i en ny chat. En midlertidig chat vises ikke i din historik, bliver ikke brugt til træning og husker ikke noget til næste gang. OpenAI kan gemme en kopi i op til 30 dage af sikkerhedshensyn. Teksten i ChatGPT siger, at den godt kan bruge hukommelse, plugins og dine instruktioner (set 12. december 2026).

  Sådan vælger du:

  - **Vil du kunne finde arbejdet igen?** Brug en almindelig chat med træning slået fra, eller arbejdskontoen.
  - **Skal samtalen ikke ligge i din historik?** Brug en midlertidig chat.
  - **Er materialet fortroligt?** Brug kun arbejdskontoen, og kun hvis jeres regler tillader det.

  Ingen af delene giver dig lov til at dele noget, du ikke må dele. De ændrer, hvad OpenAI gør med teksten, ikke hvad du må sende. Fjern derfor navne og tal, når opgaven kan løses uden dem. Hvad du må dele, står i Forstå AI-lektionerne "Vurdér, hvad du må indsætte" og "Find svaret i jeres AI-politik".
- Video, titel: Hold dine data ude af træningen (ekstra video, bygget 15. december 2026)
- Video, længde: ca. 1:05
- Video, manuskript: Samme trin som klik selv. Speak: "På en privat konto kan dine samtaler blive brugt til at gøre OpenAIs modeller bedre. Det kan du slå fra. Også på Free." · "Klik på dit navn nederst." · "Vælg Indstillinger." · "Vælg Datastyring. Her bestemmer du, hvad dine data må bruges til." · "Pas på med Slet alle chats. Den sletter dine samtaler." · "Det er kontakten Gør modellen bedre for alle, du skal bruge. Slå den fra." · "Nu bliver dine nye samtaler ikke brugt til træning. På en arbejdskonto er det virksomheden, der bestemmer." · "Klik på Tilbage til app." · "Start en ny chat." · "Øverst til højre sidder ikonet for midlertidig chat. Klik på det." · "En midlertidig chat vises ikke i din historik og bliver ikke brugt til træning. OpenAI kan gemme en kopi i op til 30 dage af sikkerhedshensyn." · "Ingen af delene giver dig lov til at dele noget, du ikke må dele. Fjern navne og tal, når opgaven kan løses uden dem." · "Det var alt fra Hold dine data ude af træningen. Nu prøver du selv."

## KLIK SELV
- Skærme: startside, kontomenu, Indstillinger med Datastyring, kontakten "Gør modellen bedre for alle" (slået til), "Tilbage til app", ny chat med ikonet for midlertidig chat øverst til højre, midlertidig chat. Bygget 15. december 2026 som klik selv chatgpt-1-8 med de 7 trin nedenfor, samme trin som videoen.
- Hjælp: Selv. Ingen hints og ingen markering. Fejlklik giver kun en kort besked uden retning.
- Miwas indledning: Slå træning fra i din egen ChatGPT, og start en midlertidig chat. Du finder selv vejen. Er du på en arbejdskonto, bestemmer virksomheden indstillingen, og så springer du trin 4 over.
- Trin:
  1. instruktion: Find vej til indstillingerne. | mål: Kim Lund | kvittering: Menuen er åben. | fejlklik: Ikke her. Prøv igen. | hint: ingen hints
  2. instruktion: Åbn indstillingerne. | mål: Indstillinger | kvittering: Du er i indstillingerne. | fejlklik: Ikke her. Prøv igen. | hint: ingen hints
  3. instruktion: Find stedet, der bestemmer, hvad dine data må bruges til. | mål: Datastyring | kvittering: Det er her. | fejlklik: Tilpasning: Det handler om, hvordan ChatGPT svarer. Prøv igen. | hint: ingen hints
  4. instruktion: Slå træning fra. Er den allerede slået fra, så lad den være. | mål: Kontakten "Gør modellen bedre for alle" | kvittering: Slået fra. Dine nye samtaler bliver ikke brugt til træning. | fejlklik: Slet alle chats: Det sletter dine samtaler. Det er ikke det, du skal. | hint: ingen hints
  5. instruktion: Gå tilbage til chatten. | mål: Tilbage til app | kvittering: Du er tilbage. | fejlklik: Ikke her. Prøv igen. | hint: ingen hints
  6. instruktion: Start en ny samtale. | mål: Ny chat | kvittering: En ny samtale. | fejlklik: Ikke her. Prøv igen. | hint: ingen hints
  7. instruktion: Gør samtalen midlertidig, så den ikke bliver gemt. | mål: Ikonet for midlertidig chat øverst til højre | kvittering: Midlertidig chat er slået til. Samtalen vises ikke i din historik og bliver ikke brugt til træning. | fejlklik: Ikke her. Prøv igen. | hint: ingen hints
- Miwas afrunding: Det klarede du uden hjælp. Træning er slået fra, og du ved, hvor den midlertidige chat starter. Tjek også indstillingerne på din egen konto.

## QUIZ
Tre spørgsmål i `kilde-v2/quiz/chatgpt-modul-1.json` under `chatgpt-1-8`: hvad indstillingen ændrer, hvad en midlertidig chat er, og hvad ingen af dem ændrer.

## Miwas afrunding
Det er den vigtigste vane i modulet. Nu har du sat ChatGPT op til dig, og du ved, hvad du skal tage stilling til, før du sætter en tekst ind. I næste modul møder du de værktøjer, der gør den til mere end en chat.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navn og placering af Datastyring og kontakten, hvor ikonet for midlertidig chat sidder, hvad en midlertidig chat bruger og ikke bruger, og standarden på Business og Enterprise.
- Kilde til fakta: ChatGPT på web, set 12. december 2026 (Datastyring, "Gør modellen bedre for alle", midlertidig chat), også brugt i den byggede video `mfv-chatgpt-1-4`; OpenAIs prisside og hjælpeside "Memory in ChatGPT", set 14. december 2026, gengivet i specifikationen. Gammel lektion 1.4. Den gamle øvelse "ret prompten" er taget ud, fordi pensumkortet giver lektionen klik selv og quiz.
- Fra den redigerede udgave (20. december 2026): Den havde øvelsen "ret prompten" med og skrev, at træning er slået fra som standard på Business og Enterprise. Ingen af delene er taget med: Lektionen har ikke et tekstfelt, og standarden på arbejdskonti står som TJEK.
