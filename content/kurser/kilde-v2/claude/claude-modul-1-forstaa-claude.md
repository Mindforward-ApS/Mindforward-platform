# Claude · Modul 1: Forstå Claude

*Find rundt, og sæt Claude op til dig.*

Skrevet efter `lektionsskabelon.md` (med afsnittet KLIK SELV), `specifikationer/claude.md` og `pensumkort-data.json`. Knapnavne og menustier er fra UI-tjekket af den danske Claude-app 14. december 2026 (`mindforward-ui-tjek/rapport.md`, privat Max-konto). Udkast, 15. december 2026. Quizzen ligger i `kilde-v2/quiz/claude-modul-1.json`. Sprog, historie og øvelser er flettet ind fra den redigerede udgave af 20. december 2026 (21. december 2026); struktur, id'er, knapnavne, klik selv-trin og videomanuskripter er uændrede.

## Overblik

| Lektion | Måltype | Format | Hjælp | Kæde | Abonnement | Tid |
| --- | --- | --- | --- | --- | --- | --- |
| 1.1 Find rundt i Claude | Betjening | Video → Klik selv → Quiz | Vist | ingen | Alle | 7 min. |
| 1.2 Tjek, hvilket abonnement du har | Betjening | Video → Klik selv → Quiz | Vist | ingen | Alle | 6 min. |
| 1.3 Lær modellerne at kende | Betjening | Video → Klik selv → Quiz | Vist | Modeller | Alle, men valget afhænger af abonnementet | 6 min. |
| 1.4 Vedhæft en fil | Betjening + skrivning | Video → Klik selv → Tekstfelt → Quiz | Vist | ingen | Alle | 10 min. |
| 1.5 Fortæl Claude, hvordan den skal svare | Betjening + skrivning | Video → Klik selv → Tekstfelt → Quiz | Vist | Gør den til din | Alle. TJEK | 10 min. |
| 1.6 Bestem, hvad Claude husker | Betjening | Tekst → Klik selv → Quiz | Støttet | Gør den til din | TJEK for Free | 6 min. |
| 1.7 Hold dine data ude af træningen | Betjening | Tekst → Klik selv → Quiz | Selv | Gør den til din | Alle | 6 min. |
| 1.8 Brug et billede som input | Formulering | Tekst → Tekstfelt → Quiz | Støttet | ingen | Alle | 8 min. |

## Afvigelser og spørgsmål

1. **Video i 1.1–1.5.** Specifikationen siger "ingen video i modulet", men pensumkortet og formatreglerne siger, at alle lektioner på niveau 1 har video. Jeg har fulgt pensumkortet. Videoerne er bygget af de samme skærme som klik selv. Hver video har også en tekstopsummering.
2. **Chats hedder "sessioner" i appen.** Knappen på startsiden hedder "Ny session", og Søg har fanen Sessioner. Teksten siger "samtale" og nævner appens ord én gang i 1.1.
3. **Klik selv har ét trin mere end specifikationen** i 1.1 (7 i stedet for 6), 1.2 (11 i stedet for 3, fordi brugeren også ser siden med abonnementerne, 15. december 2026), 1.3 (4 i stedet for 3), 1.4 (4 i stedet for 3), 1.6 (7 i stedet for 5) og 1.7 (5 i stedet for 4). Formatreglerne kræver mindst 4 trin, og appens klikvej er længere end specifikationens.
4. **Kontekstindsamlingen** fra det gamle 1.1 er genbrugt, men Miwa stiller kun spørgsmålene, hvis brugeren ikke har svaret i Forstå AI eller et andet forløb.
5. **Det gamle modul 1** (`kilde/claude-forloeb/claude-modul-1-kom-godt-i-gang.md`) er brugt i 1.1 (SE-tekst og kontekst), 1.2 (privat konto og arbejdskonto) og 1.7 (træning og inkognito). "Beskyt din konto" er taget ud, som specifikationen siger.
6. **Instruktionsfeltet (1.5)** hedder Instruktioner og ligger under Indstillinger › Din Claude (set i optagelsen fra 12. december). En Gem-knap er ikke set.
7. **Fletning med den redigerede udgave (21. december 2026).** Miwas indledninger og afrundinger, historien om Kim Lund og Bølgegrøn Kaffe og sproget i SE-teksterne er taget fra den redigerede udgave af 20. december 2026. I 1.1–1.5 er SE-teksten en opsummering af en færdig video, så her er kun sproget strammet. I 1.6 og 1.7 er teksten skrevet om, men alle afprøvede navne, stier og advarsler står der stadig. Øvelsen i 1.5 har fået den redigerede udgaves opgavetekster, rollevarianter, hints og testeksempler. Øvelsen i 1.4 er ikke skiftet ud: Den redigerede udgave lader brugeren vedhæfte Nordlys' kontrakt, prisliste, toneguide og budget, men i REPO's øvelse vedhæfter brugeren sin egen fil i sin egen Claude, og Nordlys' filer er ikke til rådighed der. Kun sproget og de to første hints er taget med. Den redigerede udgaves klik selv-tabeller er ikke brugt, fordi trinene er bygget som simulationer. Ikke taget med, fordi det ikke er set i appen: at man kan bede Claude glemme en oplysning direkte i samtalen (1.6), at en fil skal vedhæftes igen i en ny samtale (1.4), og at funktioner, man ikke har, kan prøves i en øvelseskopi (1.2). Ny lektion: 1.8 "Brug et billede som input" (`claude-1-8`), som i den redigerede udgave lå efter 1.4. Den ligger sidst, så de syv færdige lektioner beholder nummer og id. Afrundingen i 1.3 peger nu på 1.4 og ikke på Indsats, som først kommer i 2.1. Videoens teaser i 1.3 siger stadig "næste gang".

---

# Lektion 1.1: Find rundt i Claude

- id: claude-1-1
- Modul: 1 · Forstå Claude
- Niveau: 1
- Læringsmål (én sætning): Du kan finde skrivefeltet, sidemenuen, gamle samtaler og indstillingerne.
- Måltype: Betjening
- Hjælp: Vist
- Kæde: ingen
- Rytme: Video → Klik selv → Quiz
- Abonnement: Alle
- Status: Sidemenuen er set i den danske app 14. og 15. december 2026: Ny, Søg, Projekter, Dit bibliotek, Design, Plugins, derefter Fastgjorte og Seneste. "⋯" ved en samtale har Fastgør og Omdøb (set på web 15. december). Omdøb retter navnet direkte i sidemenuen. TJEK: om sidemenuen er ens på Free og på en arbejdskonto.
- Anslået tid: 7 min. (plus ca. 2 min., hvis Miwa skal stille de tre spørgsmål)
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Hej {fornavn}. Jeg er med hele vejen gennem Claude-forløbet. I øvelserne er du Kim Lund fra Nordlys Logistik. Bølgegrøn Kaffe har klaget over en forsinket levering, og nu skal du finde den samtale, hvor det hele begyndte. Først viser jeg dig, hvor tingene ligger. Det tager cirka syv minutter.
- Fallback: Hej. Jeg er med hele vejen gennem Claude-forløbet. I øvelserne er du Kim Lund fra Nordlys Logistik. Bølgegrøn Kaffe har klaget over en forsinket levering, og nu skal du finde den samtale, hvor det hele begyndte. Først viser jeg dig, hvor tingene ligger. Det tager cirka syv minutter.

## Kontekstindsamling (kun denne lektion, og kun hvis brugeren ikke har svaret i et andet forløb)
Miwa stiller spørgsmålene ét ad gangen i chatten. Rolle, niveau, mål og tid kommer fra onboardingen og spørges ikke igen.

1. "Hvilke tre opgaver bruger du mest tid på i dit arbejde?" → `{opgave_1}`, `{opgave_2}`, `{opgave_3}`
2. "Hvem skriver du typisk til? Det kan være kunder, kolleger, leverandører eller andre." → `{modtagere}`
3. "Har du et eksempel på noget, du har skrevet for nylig? Fjern navne og tal først. Du kan også springe over." → gemmes som skriveeksempel

- Miwas kvittering, med kontekst: Tak. Så tager vi udgangspunkt i {opgave_1}, når du skal øve.
- Miwas kvittering, fallback: Tak. Du kan altid fortælle mig mere senere.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Claude er en AI-assistent, du skriver med. Du kan stille et enkelt spørgsmål, og du kan bede den løse en hel opgave for dig.

  Du bruger den til alt fra et hurtigt svar til et færdigt dokument: et svar på en klage, et overblik over et langt referat eller et udkast til et notat.

  Læg mærke til fire steder på skærmen:

  - **Skrivefeltet.** Her skriver du. Plusknappen i feltet åbner filer, forbindelser og værktøjer. Under feltet vælger du, hvilken model der svarer.
  - **Samtalen.** Claude kan se alt, hvad I har skrevet i den samme samtale. Skal svaret justeres, skriver du videre. Skifter du emne, starter du en ny. Så sniger en anden kundes sag sig ikke ind i svaret. Appen kalder en samtale for en session.
  - **Sidemenuen.** Her starter du en ny samtale med Ny og søger i dine gamle samtaler med Søg. Her ligger også Projekter, Plugins, hvor du finder skills og forbindelser, og Dit bibliotek, hvor det, Claude har lavet, og dine planlagte opgaver ligger. Samtaler, du bruger tit, kan du fastgøre.
  - **Indstillingerne.** De ligger under dit navn nederst til venstre. Her bestemmer du blandt andet, hvad Claude husker, og om dine samtaler må bruges til træning.

  Hold én samtale pr. emne. Så blander det gamle sig ikke i det nye, og du kan finde det igen. Giv samtalen et navn, der siger, hvad den handler om. "Klage fra Bølgegrøn Kaffe" siger mere end "Spørgsmål fra mandag".

  Claude findes på claude.ai i browseren, som app på computeren og som app på telefonen. Log ind med samme konto, så følger samtalerne med.

  Knapperne flytter sig, når Anthropic opdaterer appen. Navnene skifter sjældnere, så led efter navnet.
- Video, titel: En rundtur i Claude
- Video, længde: 1:05
- Video, manuskript (videoen viser de samme trin som klik selv, i samme rækkefølge):
  1. Skærm: en samtale med sidemenuen til venstre. Speak: "Det her er Claude. Du skriver med den, og den kan både svare på et spørgsmål og løse en hel opgave for dig."
  2. Skærm: Ny klikkes. Speak: "Til venstre ligger sidemenuen. Øverst starter du en ny samtale med Ny."
  3. Skærm: plusknappen klikkes, plusmenuen åbner. Speak: "Alt starter i skrivefeltet. Plusknappen åbner filer, forbindelser og værktøjer."
  4. Skærm: modelknappen under feltet markeres. Speak: "Under feltet vælger du, hvilken model der svarer. Det kommer vi til senere."
  5. Skærm: Søg klikkes. Speak: "Dine gamle samtaler finder du med Søg."
  6. Skærm: Søg på fanen Sessioner, samtalen om den forsinkede levering klikkes. Speak: "Søg viser dine sessioner. Det er appens ord for samtaler. Kim åbner samtalen om den forsinkede levering."
  7. Skærm: samtalen markeres. Speak: "Claude kan se hele samtalen. Skal svaret justeres, skriver du bare videre. Nyt emne, ny samtale."
  8. Skærm: "⋯" ved samtalen klikkes. Speak: "Giv samtalen et navn, så du kan finde den igen. Åbn menuen ved samtalen,"
  9. Skærm: Omdøb klikkes, og navnet "Klage fra Bølgegrøn Kaffe" skrives. Speak: "og vælg Omdøb. Skriv et navn, der siger, hvad den handler om."
  10. Skærm: Plugins klikkes. Speak: "Under Plugins finder du skills og forbindelser til for eksempel mail og kalender."
  11. Skærm: Kim Lund nederst til venstre klikkes. Speak: "Indstillingerne ligger under dit navn nederst til venstre."
  12. Skærm: Indstillinger klikkes. Speak: "Vælg Indstillinger. Dem bruger du i resten af modulet."
  13. Skærm: slutkort. Speak: "Det var En rundtur i Claude. Nu prøver du selv."

## KLIK SELV
- Skærme: en samtale med sidemenu og skrivefelt, startsiden med plusmenuen, Søg på fanen Sessioner, samtalen med "⋯"-menuen (Fastgør, Omdøb) og navnefeltet, siden Plugins, menuen under Kim Lund, Indstillinger.
- Miwas indledning: Nu prøver du selv. Jeg giver dig én ting ad gangen. Find vej fra en ny samtale til Kims gamle samtale om den forsinkede levering.
- Trin:
  1. instruktion: Start en ny samtale. | mål: Ny | kvittering: En ny samtale til et nyt emne. | fejlklik: En gammel samtale i sidemenuen: Det er en samtale, du allerede har haft. Find knappen, der starter en ny. | hint: Ny lyser op.
  2. instruktion: Find knappen, du bruger til at vedhæfte en fil. | mål: Plusknappen (+) i skrivefeltet | kvittering: Her vedhæfter du filer og slår værktøjer til. | fejlklik: Modelknappen under feltet: Her vælger du model. Du leder efter et plus. | hint: Plusknappen lyser op.
  3. instruktion: Du skal finde en af dine egne samtaler igen. Åbn søgningen. | mål: Søg | kvittering: Søgningen leder i dine sessioner, projekter og artefakter. | fejlklik: Dit bibliotek: Her ligger det, Claude har lavet. Du leder efter Søg øverst i sidemenuen. | hint: Søg lyser op.
  4. instruktion: Åbn samtalen om den forsinkede levering. | mål: Samtalen i Søg | kvittering: Der er den. | fejlklik: – | hint: Samtalen lyser op.
  5. instruktion: Giv samtalen et navn, der siger, hvad den handler om. Åbn først menuen ved samtalen. | mål: "⋯" ved samtalen i sidemenuen | kvittering: – | fejlklik: – | hint: "⋯" lyser op.
  6. instruktion: Vælg Omdøb. Skriv et nyt navn, og tryk Enter. | mål: Omdøb, derefter navnefeltet | kvittering: Nu kan du finde den igen om en måned. | fejlklik: Fastgør: Så ligger den øverst, men navnet er det samme. Du skal omdøbe. | hint: Omdøb lyser op.
  7. instruktion: Find det sted, hvor du finder skills og forbindelser til for eksempel mail og kalender. | mål: Plugins | kvittering: Her ligger skills, forbindelser og plugins samlet. Dem bruger du i næste modul. | fejlklik: Projekter: Et projekt samler arbejdet om én opgave. Skills og forbindelser ligger under Plugins. | hint: Plugins lyser op.
  8. instruktion: Åbn indstillingerne. De ligger under dit navn nederst til venstre. Klik først på dit navn. | mål: Kim Lund | kvittering: – | fejlklik: – | hint: Kim Lund lyser op.
  9. instruktion: Vælg Indstillinger. | mål: Indstillinger | kvittering: Her styrer du blandt andet, hvad Claude husker, og hvad der sker med dine data. | fejlklik: – | hint: Indstillinger lyser op.
- Miwas afrunding: Du fandt det hele. Nu kan du hente en gammel samtale frem uden at bladre hele historikken igennem.
- Klikbar version: `mindforward-video/src/klik/claude-1-1.ts`. Video: `out/klik/claude-1-1.mp4`. Bagefter kan brugeren åbne Claude direkte med tips om Fastgør, Søg og Indstillinger › Konto.

## Miwas afrunding
Du fandt samtalen om leveringen, og du ved, hvor tingene ligger. Inden du henter kontrakten frem, skal du vide, hvilket abonnement du har. Det bestemmer, hvad du kan i resten af forløbet.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Sidemenuens punkter og navne (Ny, Søg, Dit bibliotek, Fastgjorte, Projekter, Plugins, Design, Code), plusknappens indhold, at chats hedder "sessioner", og hvor Omdøb ligger. Den redigerede udgave af 20. december 2026 noterer, at Anthropic har ændret sidemenuens navne flere gange i 2026, senest da Customize blev til Plugins (ikke efterprøvet).
- Kilde til fakta: UI-tjek 14. december 2026, rapportens linje 1.1.3 og 1.2.2 (Søg med faner, Dit bibliotek, Fastgjorte, "⋯" med omdøb, plusknappen "Tilføj filer, forbindelser og mere"). Det gamle 1.1 i `kilde/claude-forloeb/`.

---

# Lektion 1.2: Tjek, hvilket abonnement du har

- id: claude-1-2
- Modul: 1 · Forstå Claude
- Niveau: 1
- Læringsmål (én sætning): Du ved, hvilket abonnement du har, og om du er på en arbejdskonto.
- Måltype: Betjening
- Hjælp: Vist
- Kæde: ingen
- Rytme: Video → Klik selv → Quiz
- Abonnement: Alle
- Status: Abonnementernes navne er fra Anthropics prisside 14. december 2026. Abonnementet står ved navnet nederst til venstre (set 14. december: "navn · Max"). Menuen under navnet har Brug, som åbner Indstillinger › Brug, og Opgrader abonnement, som åbner siden med abonnementerne (set 12. december 2026). TJEK: hvordan siden Brug ser ud på Free (set på Max). TJEK: hvad Ultra giver ud over Max. Priser står med vilje ikke i lektionen.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Måske har en kollega en funktion, du har ledt forgæves efter, {fornavn}. Forklaringen er ofte abonnementet. Lad os se, hvilket du har, og hvad det giver adgang til i resten af forløbet. Det tager cirka seks minutter.
- Fallback: Måske har en kollega en funktion, du har ledt forgæves efter. Forklaringen er ofte abonnementet. Lad os se, hvilket du har, og hvad det giver adgang til i resten af forløbet. Det tager cirka seks minutter.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Dit abonnement bestemmer, hvor meget du kan bruge Claude, og hvilke funktioner du har.

  Når du ved, hvilket du har, ved du også, hvad du kan regne med i resten af forløbet. To kolleger kan have forskellige funktioner, selv om de bruger samme app. Kræver en lektion et andet abonnement end dit, siger lektionen det. Så ser du videoen og læser trinene igennem, så du ved, hvad funktionen kan.

  Claude har seks abonnementer:

  | Abonnement | Slags konto | Til hvem |
  | --- | --- | --- |
  | Free | Privat | Dig, der vil i gang og prøve Claude af |
  | Pro | Privat | Dig, der bruger Claude hver dag. Her får du blandt andet hele opgaver og Claude Code |
  | Max | Privat | Dig, der bruger Claude meget. Mere forbrug end Pro |
  | Ultra | Privat | Dig, der bruger Claude rigtig meget. Mere forbrug end Pro |
  | Team | Arbejdskonto | Teams i en virksomhed |
  | Enterprise | Arbejdskonto | Virksomheder, der skal styre mere selv |

  Skal du bruge Claude på arbejdet, tæller ét spørgsmål mest: Hvem har aftalen?

  - **Privat konto.** Du har selv aftalen, og du bestemmer selv indstillingerne.
  - **Arbejdskonto.** Virksomheden har aftalen. En administrator hos jer bestemmer, hvilke funktioner der er slået til. Kan du ikke finde en funktion, kan det være derfor.

  Alle abonnementer har en grænse for, hvor meget du kan bruge. Rammer du den, får du besked og må vente, til den nulstilles. Under dit navn › Brug kan du se, hvor meget du har brugt.

  Priser og indhold skifter ofte. Tjek Anthropics prisside, før du vælger.
- Video, titel: Tjek, hvilket abonnement du har
- Video, længde: 1:14
- Video, manuskript (videoen viser præcis de samme skærme som KLIK SELV, trin 1–9; fil: `mindforward-video/out/klik/claude-1-2.mp4`):
  1. Skærm: startsiden. Speak: "Dit abonnement bestemmer, hvor meget du kan bruge Claude, og hvilke funktioner du har."
  2. Skærm: "Kim Lund · Free" nederst til venstre, Kim klikker. Speak: "Du ser det ved dit navn nederst til venstre. Kim har Free. Klik på det."
  3. Skærm: menuen under navnet, Kim vælger Opgrader abonnement. Speak: "Vælg Opgrader abonnement for at se, hvad de andre giver."
  4. Skærm: Abonnementer, der vokser med dig, fanen Enkeltperson med Pro og Max og Ultra. Speak: "Her står abonnementerne side om side, med pris og hvad de giver."
  5. Skærm: Kim klikker på Adgang til flere Claude-modeller under Pro. Speak: "Pro har alt i Free og mere, blandt andet adgang til flere Claude-modeller."
  6. Skærm: Få Pro-abonnement lyser op. Speak: "Tryk ikke på knapperne. De køber abonnementet."
  7. Skærm: Kim klikker på Op til 10x så meget brug som Pro hver uge. Speak: "Max og Ultra giver op til ti gange så meget brug som Pro hver uge."
  8. Skærm: Kim klikker på teksten ved stjernen nederst. Speak: "Stjernen betyder, at der stadig er grænser. Hvor hurtigt du rammer dem, afhænger af model, chatlængde og filer."
  9. Skærm: Kim klikker på fanen Team og Enterprise. Speak: "Free, Pro, Max og Ultra er private abonnementer. Du har selv aftalen. Nu fanen for virksomheder."
  10. Skærm: Team og Enterprise. Speak: "Team og Enterprise er arbejdskonti. Her har virksomheden aftalen, og en administrator bestemmer, hvad der er slået til."
  11. Skærm: Kim klikker på prisen ved månedlig fakturering for en standardplads. Speak: "En standardplads koster mere, når virksomheden betaler måned for måned."
  12. Skærm: Kim klikker på Ingen modeltræning på dit indhold som standard. Speak: "Og på Team bruges dit indhold som standard ikke til træning."
  13. Skærm: Kim klikker på pilen øverst til venstre. Speak: "Gå tilbage med pilen. Du har ikke købt noget."
  14. Skærm: slutkort. Speak: "Det var alt fra Tjek, hvilket abonnement du har. Nu prøver du selv."

## KLIK SELV
- Skærme: Claude med "Kim Lund · Free" nederst til venstre, menuen under navnet og siden Abonnementer, der vokser med dig med fanerne Enkeltperson og Team og Enterprise, bygget efter `mindforward-video/screenshots/abonnementer.md` (set 12. december 2026). Derefter et valgpanel på platformen med de seks abonnementer og "Ved ikke".
- Sammenhæng: Trin 1–9 foregår i den genskabte Claude og bagefter i brugerens egen. Brugeren ser, hvordan man kommer til abonnementerne og skifter, men køber ikke noget. I trin 10 og 11 svarer brugeren på platformen. Alle svar i trin 10 og 11 er rigtige. Svaret gemmes og styrer, hvad Miwa siger om abonnement i de næste lektioner.
- Miwas indledning: Find først Kims abonnement, og se, hvad de andre giver. Vi køber ikke noget. Til sidst er det din egen konto, du skal kigge på.
- Trin:
  1. instruktion: Find dit abonnement. Det står ved dit navn nederst til venstre. Klik på det. | mål: Kim Lund · Free | kvittering: Der står Free. Menuen under dit navn er åben. | fejlklik: Et andet punkt: Du leder efter dit navn nederst til venstre. | hint: Navnet og abonnementet lyser op.
  2. instruktion: Se, hvad de andre abonnementer giver. Vælg Opgrader abonnement. | mål: Opgrader abonnement | kvittering: Her står abonnementerne side om side, med pris og indhold. | fejlklik: Indstillinger: Indstillinger handler om, hvordan Claude virker. Abonnementerne ligger under Opgrader abonnement. | hint: Opgrader abonnement lyser op.
  3. instruktion: Find det abonnement, der giver adgang til flere Claude-modeller. Klik på linjen. | mål: Adgang til flere Claude-modeller under Pro | kvittering: Det starter på Pro. Pro har alt i Free og mere. | fejlklik: En af knapperne: Den knap køber abonnementet. Vi køber ikke noget her, vi kigger kun. | hint: Kig i listen under Alt i Free og.
  4. instruktion: Find, hvor meget mere Max og Ultra giver end Pro. | mål: Op til 10x så meget brug som Pro hver uge | kvittering: Op til ti gange så meget brug som Pro hver uge. Stjernen betyder, at der stadig er grænser. | fejlklik: En af knapperne: som i trin 3 | hint: Kig i listen på kortet Max og Ultra.
  5. instruktion: Læs teksten ved stjernen nederst. Klik på den. | mål: Teksten ved stjernen | kvittering: Hvor hurtigt du rammer grænsen, afhænger af modellen, hvor lange dine chats er, og hvor store dine filer er. | fejlklik: En af knapperne: som i trin 3 | hint: Teksten nederst lyser op.
  6. instruktion: Skift til fanen for virksomheder. | mål: Fanen Team og Enterprise | kvittering: Team og Enterprise er arbejdskonti. Virksomheden betaler pr. plads. | fejlklik: En af knapperne: som i trin 3 | hint: Fanen Team og Enterprise lyser op.
  7. instruktion: Find, hvad en standardplads koster, hvis virksomheden betaler måned for måned. | mål: Linjen med månedlig fakturering under Standardplads | kvittering: Betaler virksomheden for et år ad gangen, er pladsen billigere. | fejlklik: En af knapperne: som i trin 3 | hint: Kig i den grå boks på kortet Team.
  8. instruktion: Find linjen om, hvad dit indhold bruges til. | mål: Ingen modeltræning på dit indhold som standard | kvittering: På Team bruges dit indhold som standard ikke til træning. På en privat konto skal du selv tjekke det. | fejlklik: En af knapperne: som i trin 3 | hint: Linjen står nederst i listen på kortet Team.
  9. instruktion: Gå tilbage til Claude med pilen øverst til venstre. | mål: Pilen | kvittering: Du er tilbage i Claude, og du har ikke købt noget. | fejlklik: En af knapperne: som i trin 3 | hint: Pilen lyser op.
  10. instruktion: Hvilket abonnement står der i din egen Claude? | mål: Et af valgene Free, Pro, Max, Ultra, Team, Enterprise eller "Ved ikke" | kvittering: Tak. Jeg tilpasser de næste lektioner til det. Har du svaret "Ved ikke", så spørg din leder eller IT. | fejlklik: – | hint: Står der Team eller Enterprise, er du på en arbejdskonto.
  11. instruktion: Logger du ind med din arbejdsmail, eller er det din private konto? | mål: "Arbejdskonto", "Privat konto" eller "Ved ikke" | kvittering: Godt. Det har betydning, når vi kommer til, hvad der sker med dine data. | fejlklik: – | hint: Har virksomheden givet dig adgangen, er det en arbejdskonto.
- Miwas afrunding: Nu ved vi begge to, hvad du har at arbejde med, og du ved, hvor du ser de andre abonnementer.
- Klikbar version: `mindforward-video/src/klik/claude-1-2.ts` (trin 1–9). Trin 10 og 11 er platformens valgpanel. Video: `out/klik/claude-1-2.mp4`.

## Miwas afrunding
Abonnementet afgør, hvilke muligheder du har. Næste gang ser du på et valg, du selv træffer, hver gang du skriver til Claude: hvilken model der svarer.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Abonnementernes navne, hvad Pro giver (hele opgaver og Claude Code), forskellen på Max og Ultra, hvor abonnementet står i appen, og siden Brug.
- Den redigerede udgave af 20. december 2026 noterer, at Ultra kom til i 2026, og at priser ikke skal stå i lektionen.
- Kilde til fakta: Specifikationen, lektion 1.2 (Anthropics prisside 14. december 2026). UI-tjek 14. december 2026, afsnittet "Funktioner uden lektion", punkt 7 (Brug: forbrugsgrænser). Det gamle 1.2 i `kilde/claude-forloeb/`. Siden Abonnementer, der vokser med dig (claude.ai/upgrade), set i Chrome 12. december 2026 på en konto med Max (`mindforward-video/screenshots/abonnementer.md`). Ikke set: siden på en Free-konto og knapteksterne på Pro og Max for Free. Ny video og klik selv 15. december 2026.
- Ny skærm: valgpanelet på platformen, der gemmer brugerens abonnement.

---

# Lektion 1.3: Lær modellerne at kende

- id: claude-1-3
- Modul: 1 · Forstå Claude
- Niveau: 1
- Læringsmål (én sætning): Du kan forklare, at Claude har flere modeller, og vælge en, der passer til opgaven.
- Måltype: Betjening
- Hjælp: Vist
- Kæde: Modeller
- Rytme: Video → Klik selv → Quiz
- Abonnement: Alle, men valget afhænger af abonnementet
- Status: Modelmenuen er set 14. december 2026 på en Max-konto: Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 og "Flere modeller". TJEK: hvilke modeller Free har. TJEK: hvad standardmodellen er (Max-kontoen viste Opus 5.5). Lektionen bliver hurtigst forældet i forløbet. Ret kun tabellen.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: En stavefejl i en mail og en hel kontrakt, der skal gennemgås. Ville du bruge lige lang tid på de to opgaver, {fornavn}? Det skal Claude heller ikke. Bag appen ligger flere modeller, og du vælger, hvilken der svarer.
- Fallback: En stavefejl i en mail og en hel kontrakt, der skal gennemgås. Ville du bruge lige lang tid på de to opgaver? Det skal Claude heller ikke. Bag appen ligger flere modeller, og du vælger, hvilken der svarer.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Bag Claude ligger flere modeller. Du vælger selv, hvilken der svarer, med modelknappen under skrivefeltet.

  Modellerne er gode til hver sin slags opgave:

  - **De små** er hurtige og gode til det enkle: ret en stavefejl, gør en sætning venligere, giv tre forslag til en emnelinje.
  - **De mellemstore** klarer det meste hverdagsarbejde: mails, referater og overblik over dokumenter.
  - **De store** er langsommere og bedre til det svære: læs en lang kontrakt, find svagheder i en plan, vej flere hensyn op mod hinanden. De bruger også mere af dit forbrug.

  Lær princippet, ikke navnene. Navnene skifter flere gange om året, men lille, mellem og stor bliver ved. Tag udgangspunkt i opgaven, når du vælger.

  Tommelfingerregel: Bliv på den model, der er valgt, og skift op, når svaret er for tyndt.

  Kan du ikke vælge en model, er den ikke med i dit abonnement.

  **Sidst tjekket: 14. december 2026**

  | Model | Størrelse | Brug den til | Abonnement |
  | --- | --- | --- | --- |
  | Haiku 5.5 | Lille | Korte, enkle opgaver, når du vil have svaret hurtigt | TJEK |
  | Sonnet 5.5 | Mellem | Det meste hverdagsarbejde | TJEK |
  | Opus 5.5 | Stor | Svære opgaver og lange dokumenter | Pro og op. Ikke Free |
  | Fable 5.2 | Den mest avancerede | Det sværeste, du har | Alle betalte. På Pro betaler du ekstra for den. På Max og Ultra kan den bruge op til halvdelen af ugens forbrug |

  Under "Flere modeller" ligger ældre modeller. Dem har du sjældent brug for.
- Video, titel: Flere modeller bag Claude
- Video, længde: 0:54
- Video, manuskript (videoen viser de samme trin som klik selv):
  1. Skærm: startsiden. Modelknappen under skrivefeltet ses. Speak: "Claude er ikke én ting. Bag appen ligger flere modeller, og du vælger, hvilken der svarer."
  2. Skærm: modelknappen klikkes. Speak: "Du vælger model med knappen under skrivefeltet."
  3. Skærm: modelmenuen med Fable 5.2, Opus 5.5, Sonnet 5.5 og Haiku 5.5. Speak: "Her er dem, du kan vælge imellem."
  4. Skærm: Haiku 5.5 markeres. Speak: "De små er hurtige og gode til det enkle, for eksempel at rette en stavefejl."
  5. Skærm: Sonnet 5.5 markeres. Speak: "De mellemstore klarer det meste hverdagsarbejde."
  6. Skærm: Opus 5.5 markeres. Speak: "De store er langsommere og bedre til det svære. Til gengæld bruger de mere af dit forbrug."
  7. Skærm: modelmenuen. Speak: "Kan du ikke vælge en model, er den ikke med i dit abonnement."
  8. Skærm: Haiku 5.5 klikkes. Speak: "Opgaven er en stavefejl, så Kim vælger den lille model, Haiku."
  9. Skærm: "Ret stavefejlen i: Vi beklager forsinkelsen og leverer i morgn." skrives i feltet. Speak: "Så skriver Kim opgaven i feltet,"
  10. Skærm: send klikkes. Speak: "og sender den."
  11. Skærm: svaret "Vi beklager forsinkelsen og leverer i morgen." Speak: "Lille model til en lille opgave. Bliv på den model, der er valgt, og skift op, når svaret er for tyndt."
  12. Teaser. Skærm: modelmenuen, Indsats markeres. Den åbnes ikke. Speak: "I samme menu ligger et valg mere, Indsats. Det ser du næste gang."
  13. Skærm: slutkort. Speak: "Det var Flere modeller bag Claude. Nu prøver du selv."
  Videoen viser ingen model med lås, fordi det ikke er set, hvordan en låst model ser ud på Free.

## KLIK SELV
- Skærme: startsiden med modelknappen (Sonnet 5.5), modelmenuen, skrivefeltet, hvor brugeren selv skriver opgaven, og svaret.
- Miwas indledning: Kim skal have rettet en stavefejl i et svar til kunden. Find en model, der passer til opgaven.
- Trin:
  1. instruktion: Åbn menuen, hvor du vælger model. | mål: Modelknappen under skrivefeltet | kvittering: Her er de modeller, du kan vælge imellem. | fejlklik: Plusknappen: Den åbner filer og værktøjer. Modellen vælger du under skrivefeltet. | hint: Modelknappen lyser op.
  2. instruktion: Opgaven er at rette en stavefejl. Vælg den lille, hurtige model. | mål: Haiku 5.5 | kvittering: Valgt. En stavefejl kræver ikke en stor model. Kan du ikke vælge den i din egen Claude, er den ikke med i dit abonnement. | fejlklik: Fable 5.2: Den er den mest avancerede. Den bruger meget mere af dit forbrug på en opgave, den lille klarer fint. | hint: Haiku 5.5 lyser op.
  3. instruktion: Klik i skrivefeltet, og skriv: Ret stavefejlen i: Vi beklager forsinkelsen og leverer i morgn. | mål: Skrivefeltet, derefter teksten | kvittering: – | fejlklik: – | hint: Skrivefeltet lyser op.
  4. instruktion: Send opgaven. | mål: Send | kvittering: Svaret skulle gerne være "Vi beklager forsinkelsen og leverer i morgen." Det klarer en lille model hurtigt. | fejlklik: Modelknappen: Du har valgt model. Nu skal opgaven sendes. | hint: Send lyser op.
- Miwas afrunding: Lille model til en lille opgave. Du kan skifte igen, når opgaven ændrer sig, eller svaret er for tyndt.
- Klikbar version: `mindforward-video/src/klik/claude-1-3.ts`. Video: `out/klik/claude-1-3.mp4`.

## Miwas afrunding
Nu kender du modellerne. Men hvilken model kender jeres aftale med kunden? Ingen af dem, før du giver den selve aftalen. Næste gang vedhæfter du en fil. Valget Indsats i samme menu kommer i "Vælg hurtigt eller grundigt svar" i næste modul.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hele tabellen: modelnavne og versionsnumre, hvilke modeller Free har, standardmodellen, og hvordan Fable tæller på Pro, Max og Ultra. Videoens trin 2–5 viser navnene og skal optages igen, når de skifter. Resten af teksten nævner ikke navne.
- Kilde til fakta: UI-tjek 14. december 2026, linje 2.1.1 (modelmenuen og "Flere modeller"). Specifikationen, lektion 1.3 (Fable på abonnementerne, Opus ikke på Free).

---

# Lektion 1.4: Vedhæft en fil

- id: claude-1-4
- Modul: 1 · Forstå Claude
- Niveau: 1
- Læringsmål (én sætning): Du kan vedhæfte en fil og stille et spørgsmål til den, der kan slås efter.
- Måltype: Betjening + skrivning
- Hjælp: Vist
- Kæde: ingen
- Rytme: Video → Klik selv → Tekstfelt → Quiz
- Abonnement: Alle
- Status: Klikvejen er set 14. december 2026: plusknappen › "Upload eller tilføj filer" (⌘U). TJEK: hvilke filtyper Claude tager imod, og hvor store filerne må være. Lektionen nævner ingen grænser.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Som {rolle} har du sikkert prøvet at lede efter én linje i et langt dokument, {fornavn}. Her giver du Claude filen, så den svarer ud fra den og ikke ud fra, hvad den tror. Og du beder om stedet, så du kan slå svaret efter, før du bruger det i {opgave_1}.
- Fallback: Har du prøvet at lede efter én linje i et langt dokument? Her giver du Claude filen, så den svarer ud fra den og ikke ud fra, hvad den tror. Og du beder om stedet, så du kan slå svaret efter, før du bruger det.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Du kan give Claude en fil, så den svarer ud fra den. Det kaldes at vedhæfte.

  Du kan få overblik over et langt dokument eller gå direkte efter den linje, du mangler. Spørger du uden en fil, svarer Claude ud fra det, den ved i forvejen. Den kender ikke jeres kontrakt.

  Sådan gør du: Tryk på plusknappen i skrivefeltet, og vælg "Upload eller tilføj filer". Vælg filen, skriv dit spørgsmål, og send.

  Claude læser forskellige filer forskelligt:

  - **Godt:** dokumenter og PDF'er med almindelig tekst, fx en kontrakt, et referat eller en vejledning.
  - **Dårligere:** scannede sider, håndskrift, utydelige billeder og meget lange filer. Her kan den overse noget eller læse forkert.
  - **Regneark:** dem kan den regne på. Det lærer du i "Analysér et regneark".

  Bed altid om, hvor i filen svaret står: et afsnit, en paragraf eller en side. Så kan du slå det efter på et halvt minut og læse linjen i sin sammenhæng.

  Et eksempel. Bølgegrøn Kaffe vil vide, hvad en retur koster. Svagt: "Hvad koster en retur?" Godt: "Hvad koster en retur ifølge kontrakten? Skriv, hvilken paragraf det står i."

  Står der navne eller andre persondata i filen, så stop op, før du vedhæfter den. Hvad du må dele, står i Forstå AI-lektionerne om data og regler.
- Video, titel: Giv Claude en fil
- Video, længde: 0:37
- Video, manuskript (videoen viser de samme trin som klik selv):
  1. Skærm: startsiden. Speak: "Spørger du Claude om jeres kontrakt, kender den den ikke. Giv den filen, så svarer den ud fra den."
  2. Skærm: plusknappen klikkes. Speak: "Tryk på plus i skrivefeltet,"
  3. Skærm: "Upload eller tilføj filer" klikkes. Speak: "og vælg Upload eller tilføj filer."
  4. Skærm: filvælgeren med Nordlys' filer. Standardkontrakt 3PL klikkes. Speak: "Vælg filen. Her er det Nordlys' standardkontrakt. Brug aldrig en fil med persondata."
  5. Skærm: Åbn klikkes. Speak: "Klik på Åbn."
  6. Skærm: filen ligger i skrivefeltet. "Hvad koster en retur? Skriv, hvor i filen det står." skrives og sendes. Speak: "Skriv dit spørgsmål, og bed om, hvor svaret står."
  7. Skærm: svaret med henvisning til § 7, stk. 2 og stk. 3. Speak: "Nu står der, hvor svaret står. Slå det efter. Det tager et halvt minut."
  8. Skærm: slutkort. Speak: "Står svaret der, kan du bruge det. Står det der ikke, spørger du igen. Nu prøver du selv."

## KLIK SELV
- Skærme: startsiden med skrivefeltet, plusmenuen, filvælgeren med Nordlys' filer (Standardkontrakt 3PL, Kundeliste december og to andre), skrivefeltet med filen, Claudes svar med en henvisning.
- Sammenhæng: Klik selv viser vejen med Nordlys' kontrakt. Bagefter vedhæfter brugeren en af sine egne filer i sin egen Claude, og i den frie opgave stiller brugeren flere spørgsmål til en fil.
- Miwas indledning: Først vedhæfter du Nordlys' kontrakt her. Bagefter gør du det med en af dine egne filer.
- Trin:
  1. instruktion: Find den knap, du vedhæfter filer med. | mål: Plusknappen (+) | kvittering: Her vedhæfter du filer og slår værktøjer til. | fejlklik: Modelknappen: Her vælger du model. Du leder efter et plus i skrivefeltet. | hint: Plusknappen lyser op.
  2. instruktion: Vælg at tilføje en fil. | mål: Upload eller tilføj filer | kvittering: Nu kan du vælge filen. | fejlklik: Research: Det er til at søge på nettet. Du skal tilføje en fil. | hint: "Upload eller tilføj filer" lyser op.
  3. instruktion: Vælg Nordlys' standardkontrakt. Brug aldrig en fil med navne, kundeoplysninger eller andre persondata. | mål: Standardkontrakt 3PL | kvittering: – | fejlklik: Kundeliste december: Kundelisten har navne og kundeoplysninger. Vælg en fil uden persondata. | hint: Filen lyser op.
  4. instruktion: Klik på Åbn. | mål: Åbn | kvittering: Filen ligger nu i skrivefeltet. | fejlklik: – | hint: Åbn lyser op.
  5. instruktion: Stil et spørgsmål til filen, og bed om, hvor svaret står. Skriv for eksempel: "Hvad koster en retur? Skriv, hvor i filen det står." Tryk Enter for at sende. | mål: Skrivefeltet, derefter et spørgsmål, der beder om stedet | kvittering: Claude svarer og siger, hvor det står. Nu kan du slå det efter. | fejlklik: – | hint: Skrivefeltet lyser op.
- Miwas afrunding: Svaret og stedet, hvor det står. Læs paragraffen, før du bruger svaret.
- Klikbar version: `mindforward-video/src/klik/claude-1-4.ts`. Video: `out/klik/claude-1-4.mp4`.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Vedhæft et dokument, du må bruge til {opgave_1}, og som ikke indeholder navne eller andre persondata. Stil to spørgsmål. Bed i mindst ét af dem om en præcis henvisning: Hvor i dokumentet står svaret? Tjek ét svar i dokumentet, og skriv i samtalen, om det stemmer.
- Opgave, egen opgave (fallback): Vedhæft et dokument fra dit arbejde, som du må bruge, og som ikke indeholder navne eller andre persondata, fx en vejledning eller en politik. Stil to spørgsmål. Bed i mindst ét af dem om en præcis henvisning: Hvor i dokumentet står svaret? Tjek ét svar i dokumentet, og skriv i samtalen, om det stemmer.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Bølgegrøn Kaffe mener, at de har betalt for meget for returer i november. Du har ikke Nordlys' kontrakt i din egen Claude, så brug nogle handelsbetingelser, du selv må dele, fx fra en webshop, du handler i. Vedhæft dem, og find reglen om retur med paragraf eller afsnit. Spørg også, hvornår en retur er gratis. Tjek ét af svarene i dokumentet, og skriv, om det stemmer.
- Opgave, rollevariant salg: Vedhæft jeres prisliste. Hvad koster en bestemt ydelse, og hvor i prislisten står det? Spørg også, hvad der ikke er med i prisen. Tjek selv ét beløb i listen.
- Opgave, rollevariant marketing: Vedhæft jeres tone- eller brandguide. Hvordan skriver I til kunder, og hvor i guiden står det? Spørg også, hvad I aldrig skriver. Find den passage, Claude henviser til, og tjek svaret.
- Opgave, rollevariant økonomi: Vedhæft jeres regler for udlæg eller indkøb. Hvor stort et beløb må man godkende selv, og hvor i reglerne står det? Spørg også om frister. Sammenlign ét svar med teksten i reglerne.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen. Brugeren vedhæfter sin egen fil i sin egen Claude.
- Kriterier:
  1. id: vedhaeftet | beskrivelse: Vedhæfter en fil i samtalen.
  2. id: konkret | beskrivelse: Stiller mindst ét konkret spørgsmål til filen, ikke kun "opsummér".
  3. id: sted | beskrivelse: Beder Claude om at skrive, hvor i filen svaret står.
  4. id: tjekket | beskrivelse: Skriver i samtalen, at de har slået mindst ét svar efter i filen, og om det passede.
- Hint 1: Hvis en kollega lige havde læst dokumentet, hvad ville du så spørge om?
- Hint 2: Slut dit spørgsmål med "og skriv, hvor i dokumentet det står". Åbn så filen, og slå stedet op.
- Hint 3 (eksempel på god løsning): Fil: en standardkontrakt. Første besked: "Hvad koster en retur ifølge kontrakten? Skriv, hvilken paragraf det står i." Anden besked: "Hvornår er en retur gratis?" Tredje besked: "Jeg har slået § 7 op. 18 kr. pr. retur passer, og stk. 3 siger, at den er gratis, når fejlen er vores."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: Ingen fil vedhæftet. Én besked: "Hvad koster en retur normalt hos et logistikfirma?"

## Miwas afrunding
I en kontrakt kan du følge en paragrafhenvisning. Svaret og stedet, hvor det står: Den vane får du brug for i resten af forløbet. Næste gang fortæller du Claude, hvordan den skal svare dig, så du ikke skal sige det hver gang.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Knappens navn "Upload eller tilføj filer" og genvejen ⌘U, filtyper og størrelsesgrænser (ikke nævnt), og hvad Claude læser dårligt.
- Kilde til fakta: UI-tjek 14. december 2026, linje 1.2.2 (plusmenuen). Kontraktens § 7 i `content/sandbox-world/files/standardkontrakt-3pl.md`.

---

# Lektion 1.5: Fortæl Claude, hvordan den skal svare

- id: claude-1-5
- Modul: 1 · Forstå Claude
- Niveau: 1
- Læringsmål (én sætning): Du har skrevet egne instruktioner, som gælder i alle nye samtaler.
- Måltype: Betjening + skrivning
- Hjælp: Vist
- Kæde: Gør den til din
- Rytme: Video → Klik selv → Tekstfelt → Quiz
- Abonnement: Alle. TJEK
- Status: Feltet hedder Instruktioner og ligger under Indstillinger › Din Claude (set i optagelsen fra 12. december på en Max-konto, med teksten "fx hold forklaringer korte og præcise"). Der er ikke set en Gem-knap. TJEK: om feltet gemmes automatisk, og om det findes på Free.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Du arbejder som {rolle} og skriver ofte til {modtagere}. Hvor tit forklarer du Claude det, {fornavn}? Her skriver du det én gang, så Claude ved det fra begyndelsen i alle nye samtaler.
- Fallback: Hvilken rettelse beder du Claude om igen og igen? Den er værd at gemme som en fast instruktion. Her skriver du det én gang, så Claude ved det fra begyndelsen i alle nye samtaler.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Du kan skrive en kort tekst, som Claude læser, før den svarer i hver ny samtale. Den kaldes dine instruktioner.

  Så slipper du for at forklare det samme hver gang: hvem du er, hvad du laver, og hvordan du vil have svarene. Skriver du tit "Gør det kortere", så begynd der. Feltet hedder Instruktioner og ligger under Indstillinger › Din Claude.

  Fortæl to ting:

  - **Hvem du er.** Din rolle, og hvem du typisk skriver til.
  - **Hvordan Claude skal svare.** Sprog, længde, tone og form.

  Det hører ikke hjemme her:

  - **Det, der kun gælder én opgave.** Regler for én kunde hører til i et projekt. Det kommer i "Saml arbejdet i et projekt".
  - **Navne og kundeoplysninger.** Instruktionerne følger med i alle samtaler.
  - **Lange regelsæt.** Fem til ti linjer er nok. Jo længere, jo mere drukner det vigtige.

  Sådan ser Kim Lunds instruktioner ud:

  > Jeg arbejder i kundeservice i et logistikfirma. Jeg skriver mest til erhvervskunder og til kolleger på lageret.
  > Svar på dansk.
  > Skriv kort og konkret, og brug du-form.
  > Brug punktform, når der er mere end tre ting.
  > Spørg, hvis du mangler noget vigtigt, før du skriver et langt svar.
  > Brug ikke udråbstegn.

  Prøv dem af i en ny samtale med et spørgsmål, du kender godt. Lyder svaret, som du bad om? Ellers så ret en linje ad gangen.
- Video, titel: Skriv det én gang
- Video, længde: 1:05
- Video, manuskript (videoen viser de samme trin som klik selv):
  1. Skærm: en samtale, hvor Kim igen skriver "Jeg arbejder i kundeservice i et logistikfirma, svar kort og på dansk". Speak: "Kim skriver det samme i starten af hver samtale: hvem Kim er, og hvordan svaret skal være. Det behøver Kim ikke."
  2. Skærm: samme samtale. Speak: "Du kan skrive det én gang i dine instruktioner. Claude læser dem, før den svarer i hver ny samtale."
  3. Skærm: Kim Lund nederst til venstre klikkes. Speak: "Åbn menuen under dit navn,"
  4. Skærm: Indstillinger klikkes. Speak: "og vælg Indstillinger."
  5. Skærm: fanen Din Claude klikkes. Speak: "Gå til Din Claude."
  6. Skærm: feltet Instruktioner lyser op. Speak: "Øverst ligger feltet Instruktioner. Skriv to ting: hvem du er, og hvordan Claude skal svare."
  7. Skærm: feltet klikkes, og Kims instruktioner skrives. Speak: "Kim skriver sin rolle og hvem Kim skriver til. Derefter sprog, længde, tone og form."
  8. Skærm: feltet med Kims instruktioner. Speak: "Fem til ti linjer er nok. Skriv ingen navne eller kundeoplysninger. Instruktionerne følger med i alle samtaler."
  9. Skærm: samme. Speak: "Regler, der kun gælder én kunde, hører til i et projekt. Det kommer senere i forløbet."
  10. Skærm: krydset klikkes. Speak: "Luk indstillingerne."
  11. Skærm: Ny klikkes. Speak: "Prøv dem af i en ny samtale."
  12. Skærm: Kim skriver "Skriv et svar til en kunde, der spørger om julefristen." Speak: "Kim spørger om julefristen."
  13. Skærm: svaret er kort, på dansk og i punktform. Speak: "Svaret er kort, på dansk og i punktform, uden at Kim har bedt om det."
  14. Skærm: slutkort. Speak: "Lyder svaret ikke, som du bad om, så ret en linje ad gangen. Nu prøver du selv."

## KLIK SELV
- Skærme: en samtale, menuen under Kim Lund, Indstillinger › Konto, Indstillinger › Din Claude med feltet Instruktioner, startsiden.
- Sammenhæng: Trin 1–4 finder feltet. Brugeren skriver sine instruktioner i den frie opgave og bagefter i sin egen Claude. Trin 5 og 6 viser, at de gælder nye samtaler.
- Miwas indledning: Først finder du stedet. Så skriver du dine instruktioner.
- Trin:
  1. instruktion: Åbn menuen under dit navn. | mål: Kim Lund | kvittering: Her ligger indstillingerne. | fejlklik: Plusknappen: Den hører til skrivefeltet. Dit navn står nederst til venstre. | hint: Kim Lund lyser op.
  2. instruktion: Åbn indstillingerne. | mål: Indstillinger | kvittering: Her styrer du, hvordan Claude arbejder for dig. | fejlklik: – | hint: Indstillinger lyser op.
  3. instruktion: Find det sted, der handler om dig og Claude. | mål: Din Claude | kvittering: Her ligger feltet Instruktioner. | fejlklik: Privatliv: Det handler om træning. Du leder efter fanen Din Claude. | hint: Din Claude lyser op.
  4. instruktion: Klik i feltet, hvor du fortæller Claude, hvem du er, og hvordan den skal svare. | mål: Instruktioner | kvittering: Her skriver du dine instruktioner. Her står Kims. Dine egne skriver du i opgaven bagefter. | fejlklik: – | hint: Feltet lyser op.
  5. instruktion: Luk indstillingerne. | mål: Krydset øverst til højre | kvittering: Claude læser dine instruktioner, før den svarer i hver ny samtale. | fejlklik: – | hint: Krydset lyser op.
  6. instruktion: Instruktionerne gælder nye samtaler. Start en ny samtale. | mål: Ny | kvittering: Stil et almindeligt spørgsmål, og se, om svaret lyder, som du bad om. | fejlklik: En gammel samtale: Instruktionerne gælder nye samtaler. Start en ny. | hint: Ny lyser op.
- Miwas afrunding: Dine instruktioner gælder nu i alle nye samtaler.
- Klikbar version: `mindforward-video/src/klik/claude-1-5.ts`. Video: `out/klik/claude-1-5.mp4`. Gem-trinnet er taget ud, fordi der ikke er set en Gem-knap.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Skriv dine egne instruktioner til Claude. Du arbejder som {rolle} og skriver mest til {modtagere}. Fortæl, hvem du er, og hvordan Claude skal svare. Højst ti linjer, og ingen navne eller kundeoplysninger.
- Opgave, egen opgave (fallback): Skriv dine egne instruktioner til Claude: hvem du er, hvem du typisk skriver til, og hvordan den skal svare. Højst ti linjer, og ingen navne eller kundeoplysninger.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Du er Kim Lund i kundeservice hos Nordlys Logistik. Skriv højst ti linjer om, hvordan Claude skal hjælpe dig med at svare erhvervskunder som Bølgegrøn Kaffe. Hold navne ude af selve instruktionerne. De skal gælde alle samtaler, ikke kun klagen.
- Opgave, rollevariant salg: Du skriver tilbud til indkøbere og følger op på dem for Nordlys. Giv Claude dine faste instruktioner på højst ti linjer.
- Opgave, rollevariant marketing: Du skriver nyhedsbreve og opslag til Nordlys' erhvervskunder. Hvad skal Claude vide om læserne og tonen? Brug højst ti linjer.
- Opgave, rollevariant økonomi: Du er controller hos Nordlys og skriver kommentarer til ledelsens månedsrapport. Formulér dine faste instruktioner på højst ti linjer.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): intet
- Kriterier:
  1. id: hvem | beskrivelse: Siger, hvem brugeren er: rolle eller branche, eller hvem de skriver til.
  2. id: hvordan | beskrivelse: Siger, hvordan Claude skal svare: mindst to af sprog, tone, længde og form.
  3. id: generelt | beskrivelse: Indeholder ikke navne, kundeoplysninger eller noget, der kun gælder én kunde eller opgave. | skal: ja
  4. id: kort | beskrivelse: Er højst ti linjer.
- Hint 1: Hvad forklarer du Claude igen og igen? Det er det, der skal stå.
- Hint 2: Skriv én linje om, hvem du er, og tre om, hvordan svarene skal være. Lad kundenavnene blive ude.
- Hint 3 (eksempel på god løsning): "Jeg arbejder i kundeservice i et logistikfirma og skriver mest til erhvervskunder. Svar på dansk. Skriv kort og venligt, uden fagord. Giv mig konklusionen først. Skriv, når du er i tvivl, i stedet for at gætte."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Svar altid godt. Jeg hedder Kim Lund. Husk, at Bølgegrøn Kaffe er utilfredse med leveringen i uge 49."

## Miwas afrunding
Det var de oplysninger, du selv valgte at give Claude. Næste gang ser du, hvad den ellers har samlet op om dig undervejs. Det er ikke altid rigtigt.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Feltets navn og placering (Indstillinger › Din Claude › Instruktioner), om det gemmes automatisk, og om Free har feltet.
- Kilde til fakta: Specifikationen, lektion 1.5 (prissiden: "User preferences"). UI-tjek 14. december 2026: Indstillinger ligger under navnet nederst til venstre, og Indstillinger har fanerne Din Claude, Privatliv og Funktioner. Feltet Instruktioner er set i optagelsen fra 12. december (Max-konto).

---

# Lektion 1.6: Bestem, hvad Claude husker

- id: claude-1-6
- Modul: 1 · Forstå Claude
- Niveau: 1
- Læringsmål (én sætning): Du kan se, rette og slette det, Claude har husket, og slå det fra for en enkelt samtale.
- Måltype: Betjening
- Hjælp: Støttet
- Kæde: Gør den til din
- Rytme: Video → Klik selv → Quiz
- Abonnement: Alle. Anthropics hjælpeside (set 15. december 2026) siger, at hukommelse er slået til på Free, Pro, Max og Ultra. Siden er kun set på en Max-konto.
- Status: Set 14. december 2026 i optagelsen fra 12. december: Indstillinger › Din Claude › Hukommelse med "Søg i og brug tidligere chats", "Generer hukommelse ud fra chats", "Inkluder følsomme emner i hukommelsen" og "Claudes hukommelse" med knappen Åbn ("Se, tilføj til, rediger eller slet det, der er i hukommelsen."). Plusmenuen har punktet Hukommelse (til og fra for den enkelte samtale). TJEK: hvordan siden inde i "Claudes hukommelse" ser ud, og hvordan man sletter én oplysning. Derfor viser video og klik selv kun vejen til Åbn. TJEK: hvordan det ser ud på en arbejdskonto.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Du hjalp en kollega med et tilbud i går, {fornavn}. I dag lyder dine kundesvar pludselig som salgsmails. Hvor ville du lede efter forklaringen? I "Fortæl Claude, hvordan den skal svare" skrev du selv dine instruktioner. Nu ser du det, Claude selv har skrevet ned om dig.
- Fallback: Du hjalp en kollega med et tilbud i går. I dag lyder dine kundesvar pludselig som salgsmails. Hvor ville du lede efter forklaringen? I "Fortæl Claude, hvordan den skal svare" skrev du selv dine instruktioner. Nu ser du det, Claude selv har skrevet ned om dig.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Claude noterer selv ting om dig og dit arbejde, mens I taler sammen, fx hvad du arbejder med, og hvordan du helst vil have svar. Det kaldes det, Claude husker.

  Det sparer dig for gentagelser. Men en enkelt samtale kan også give et skævt billede af dit arbejde.

  Skeln mellem to slags oplysninger:

  - **Dine instruktioner** har du selv skrevet.
  - **Det, Claude husker,** har den selv samlet op.

  Kim arbejder i kundeservice. Har Kim nævnt en kollega i salg et par gange, kan Claude tro, at Kim selv arbejder i salg. Står der "Arbejder i salg" på listen, forstår du, hvorfor svarene har skiftet tone.

  Fire ting, du kan gøre:

  - **Se, hvad den husker.** Gå til Indstillinger › Din Claude › Hukommelse, og åbn "Claudes hukommelse".
  - **Ret eller slet.** Er noget forkert eller forældet, så fjern det.
  - **Slå det fra for én samtale.** Tryk på plusknappen, og slå Hukommelse fra, før du sender første besked. Så får du et svar, der ikke er farvet af det, Claude ved om dig.
  - **Slå det helt fra.** Under Hukommelse kan du slå "Generer hukommelse ud fra chats" fra.

  Hvert projekt har sin egen hukommelse, som er adskilt fra resten. Det, Claude lærer i et kundeprojekt, bliver i projektet. Tjek derfor også, hvilket projekt du arbejder i.

  På en arbejdskonto kan en administrator have slået funktionen fra. Så ser du den ikke.

  Kig listen igennem en gang imellem, fx en gang om måneden. Det tager to minutter.
- Video, titel: Det, Claude husker
- Video, længde: 1:04
- Video, manuskript (videoen viser de samme trin som klik selv):
  1. Skærm: en samtale. Speak: "Claude noterer selv ting om dig, mens I taler sammen. Det kaldes det, Claude husker."
  2. Skærm: samme. Speak: "Dine instruktioner skriver du selv. Det, Claude husker, skriver den selv, og det er ikke altid rigtigt."
  3. Skærm: Kim Lund nederst til venstre klikkes. Speak: "Åbn menuen under dit navn,"
  4. Skærm: Indstillinger klikkes. Speak: "og vælg Indstillinger."
  5. Skærm: fanen Din Claude klikkes. Speak: "Gå til Din Claude."
  6. Skærm: "Generer hukommelse ud fra chats" lyser op. Speak: "Under Hukommelse styrer du det hele. Skal Claude slet ikke huske noget, slår du Generer hukommelse ud fra chats fra."
  7. Skærm: Åbn ved "Claudes hukommelse" klikkes. Speak: "Ved Claudes hukommelse trykker du på Åbn. Der kan du læse, rette og slette det, Claude har skrevet ned."
  8. Skærm: "Claudes hukommelse" lyser op. Speak: "Står der noget forkert, for eksempel at du arbejder i salg, så slet det. Ellers svarer Claude den forkerte."
  9. Skærm: krydset klikkes. Speak: "Luk indstillingerne."
  10. Skærm: Ny klikkes. Speak: "Vil du have et svar, der ikke er farvet af det, Claude ved om dig, så start en ny samtale."
  11. Skærm: plusknappen klikkes. Speak: "Tryk på plus,"
  12. Skærm: Hukommelse klikkes og slås fra. Speak: "og slå Hukommelse fra, før du sender første besked."
  13. Skærm: plusmenuen med Hukommelse slået fra. Speak: "Nu bruger samtalen ikke det, Claude husker, og den bliver ikke husket."
  14. Skærm: slutkort. Speak: "Hvert projekt har sin egen hukommelse. På en arbejdskonto kan en administrator have slået funktionen fra. Kig listen igennem en gang imellem. Nu prøver du selv."

## KLIK SELV
- Skærme: en samtale, menuen under Kim Lund, Indstillinger › Konto, Indstillinger › Din Claude med afsnittet Hukommelse, en ny samtale med plusmenuen og punktet Hukommelse. Siden inde i "Claudes hukommelse" er ikke set og vises ikke. Brugeren åbner sin egen bagefter.
- Hjælp: Støttet. Hint efter 2 fejlklik, ingen markering.
- Miwas indledning: Find stedet, hvor du ser, hvad Claude har noteret om dig, og start en samtale uden det. Bagefter sletter du det, der ikke passer, i din egen Claude.
- Trin:
  1. instruktion: Åbn indstillingerne. | mål: Kim Lund → Indstillinger | kvittering: Du er i indstillingerne. | fejlklik: Plusknappen: Den hører til skrivefeltet. | hint: Efter 2 fejlklik, ingen markering: Indstillingerne ligger under dit navn nederst til venstre.
  2. instruktion: Find det sted, hvor det, Claude husker, ligger. | mål: Din Claude | kvittering: Her ligger afsnittet Hukommelse. | fejlklik: Privatliv: Det handler om træning. Funktioner: Det handler om værktøjer. | hint: Efter 2 fejlklik, ingen markering: Det ligger på fanen, der handler om Claude og dig.
  3. instruktion: Find knappen, der åbner det, Claude har noteret om dig. | mål: Claudes hukommelse → Åbn | kvittering: Her åbner du Claudes hukommelse. Der kan du læse, rette og slette. Det gør du i din egen Claude bagefter. | fejlklik: Kontakten "Generer hukommelse ud fra chats": Den slår det hele fra. Du skal først se, hvad der står. | hint: Efter 2 fejlklik, ingen markering: Det ligger ved Claudes hukommelse.
  4. instruktion: Luk indstillingerne. | mål: Krydset øverst til højre | kvittering: – | fejlklik: – | hint: Efter 2 fejlklik, ingen markering: Krydset sidder øverst til højre.
  5. instruktion: Du vil have et svar, der ikke er farvet af det, Claude ved om dig. Start en ny samtale. | mål: Ny session | kvittering: En ny samtale. Du har ikke sendt noget endnu. | fejlklik: En gammel samtale: Hukommelsen slås fra, før du sender første besked i en ny samtale. | hint: Efter 2 fejlklik, ingen markering: Start en ny samtale øverst i sidemenuen.
  6. instruktion: Slå hukommelsen fra for denne samtale. | mål: Plusknappen → Hukommelse (fra) | kvittering: Slået fra. Denne samtale bruger ikke det, Claude husker, og bliver ikke husket. | fejlklik: Modelknappen: Her vælger du model. Valget ligger i plusmenuen. | hint: Efter 2 fejlklik, ingen markering: Det ligger samme sted som filerne.
- Miwas afrunding: Nu ved du, hvor du ser, hvad Claude husker, og hvordan du får et svar uden det. Åbn din egen "Claudes hukommelse", og slet det, der ikke passer.
- Klikbar version: `mindforward-video/src/klik/claude-1-6.ts`. Video: `out/klik/claude-1-6.mp4`. Trinnene inde i "Claudes hukommelse" er taget ud, fordi siden ikke er set.

## Miwas afrunding
Du har lige valgt, hvad Claude skal huske om dig. Om dine samtaler må bruges til træning, er et andet spørgsmål. Det ser du på næste gang.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnene "Din Claude", "Claudes hukommelse", "Generer hukommelse ud fra chats", punktet Hukommelse i plusmenuen, hvordan man sletter én oplysning, om Free har funktionen, og hvad en administrator kan slå fra.
- Kilde til fakta: UI-tjek 14. december 2026, linje 2.1.3 (optagelsen fra 12. december). Specifikationen, lektion 1.6 (Anthropics hjælpesider: slå fra i plusmenuen før første besked, hukommelse pr. projekt, administrator kan slå fra).

---

# Lektion 1.7: Hold dine data ude af træningen

- id: claude-1-7
- Modul: 1 · Forstå Claude
- Niveau: 1
- Læringsmål (én sætning): Du kan slå træning fra, starte en inkognito-chat og ved, hvad forskellen er på en privat konto og en arbejdskonto.
- Måltype: Betjening
- Hjælp: Selv
- Kæde: Gør den til din
- Rytme: Video → Klik selv → Quiz
- Abonnement: Alle
- Status: Set 14. december 2026 i optagelsen: Indstillinger › Privatliv › kontakten "Hjælp med at forbedre vores AI-modeller" (var slået til på en privat Max-konto). TJEK: om kontakten er slået til som standard på alle private konti. TJEK: hvordan siden ser ud på Team og Enterprise. TJEK: spøgelsesikonets placering. Lektionen skal læses af en jurist før udgivelse.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Du skal i gang med {opgave_1}, {fornavn}. Ved du, om din samtale må bruges til at træne Claude? I "Bestem, hvad Claude husker" valgte du, hvad Claude må huske om dig. Nu finder du den indstilling, der handler om træning. Denne gang klarer du klikkene uden hjælp.
- Fallback: Ved du, om det, du skriver i en samtale, må bruges til at træne Claude? I "Bestem, hvad Claude husker" valgte du, hvad Claude må huske om dig. Nu finder du den indstilling, der handler om træning. Denne gang klarer du klikkene uden hjælp.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Samtaler kan indgå i arbejdet med at gøre Claudes modeller bedre. Det kaldes træning. En indstilling bestemmer, om dine samtaler må bruges.

  Er den slået til, kan det, du skriver, blive brugt, når Anthropic træner nye modeller. At slå den fra siger ikke i sig selv noget om, hvem der har adgang til samtalen, eller hvor længe den gemmes.

  To ting styrer det:

  - **Indstillingen for træning.** Begynd med at tjekke, hvilken konto du bruger. På en privat konto bestemmer du selv. Gå til Indstillinger › Privatliv, og slå "Hjælp med at forbedre vores AI-modeller" fra. Tjek den, også selv om du aldrig har rørt den. På en arbejdskonto (Team og Enterprise) bestemmer virksomheden. Spørg it, hvis du er i tvivl.
  - **Inkognito-chat.** Start den med spøgelsesikonet. En inkognito-chat bliver ikke gemt i din liste over samtaler, bliver ikke husket og bliver ikke brugt til træning. Anthropic gemmer den i 30 dage som standard. Du kan ikke starte en inde i et projekt. På Team og Enterprise kommer inkognito-chats med, når virksomheden eksporterer sine data.

  Sådan vælger du:

  - **Arbejde, du vil kunne finde igen:** en almindelig samtale med træning slået fra, eller arbejdskontoen.
  - **Noget, der ikke skal ligge i din historik:** en inkognito-chat.
  - **Fortroligt materiale:** kun på arbejdskontoen, og kun hvis jeres regler tillader det.

  Ingen af delene giver dig lov til at dele noget, du ikke må dele. De styrer, hvad Anthropic gør med teksten. Hold CPR-numre, helbredsoplysninger og fortrolige kundedata ude, uanset hvad du har slået til og fra. Hvad du må sende, bestemmer jeres regler. Det står i Forstå AI-lektionerne om data og regler.
- Video, titel: Hold dine data ude af træningen
- Video, længde: 0:55
- Video, manuskript (videoen viser de samme trin som klik selv):
  1. Skærm: startsiden. Speak: "Én indstilling bestemmer, om dine samtaler må bruges til at gøre Claudes modeller bedre. Det kaldes træning."
  2. Skærm: samme. Speak: "Er den slået til, kan det, du skriver, blive brugt, når Anthropic træner nye modeller."
  3. Skærm: Kim Lund nederst til venstre klikkes. Speak: "Åbn menuen under dit navn,"
  4. Skærm: Indstillinger klikkes. Speak: "og vælg Indstillinger."
  5. Skærm: fanen Privatliv klikkes. Speak: "Gå til Privatliv."
  6. Skærm: "Hjælp med at forbedre vores AI-modeller" lyser op. Speak: "Under Præferencer står Hjælp med at forbedre vores AI-modeller. På en privat konto bestemmer du selv."
  7. Skærm: kontakten klikkes og slås fra. Speak: "Slå den fra. Tjek den, også selv om du aldrig har rørt den."
  8. Skærm: kontakten er slået fra. Speak: "På en arbejdskonto, altså Team og Enterprise, bestemmer virksomheden den indstilling."
  9. Skærm: krydset klikkes. Speak: "Luk indstillingerne."
  10. Skærm: spøgelset øverst til højre klikkes. Speak: "Skal en samtale slet ikke gemmes, så tryk på spøgelset øverst til højre."
  11. Skærm: en tom inkognito-chat. Speak: "En inkognito-chat bliver ikke gemt i listen, bliver ikke husket og bruges ikke til træning. Anthropic gemmer den i 30 dage."
  12. Skærm: slutkort. Speak: "Ingen af delene giver dig lov til at dele noget, du ikke må. Hvad du må sende, bestemmer jeres regler. Nu prøver du selv."

## KLIK SELV
- Skærme: brugerens egen Claude: menuen under navnet, Indstillinger › Privatliv med kontakten "Hjælp med at forbedre vores AI-modeller" (slået til), startsiden med spøgelsesikonet, en tom inkognito-chat.
- Hjælp: Selv. Ingen hints og ingen markering. Kvittering og feedback på fejlklik vises stadig.
- Variant: På en privat konto kan kontakten slås fra. På en arbejdskonto kan kontakten mangle eller være låst, og så springer brugeren trin 4 over. TJEK.
- Miwas indledning: Sørg for, at dine samtaler ikke bruges til træning, og start en samtale, der ikke bliver gemt. Er du på en arbejdskonto, bestemmer virksomheden indstillingen, og så springer du trin 4 over.
- Trin:
  1. instruktion: Åbn menuen under dit navn. | mål: Kim Lund | kvittering: – | fejlklik: Plusknappen: Den hører til skrivefeltet. | hint: ingen hints
  2. instruktion: Åbn indstillingerne. | mål: Indstillinger | kvittering: Du er i indstillingerne. | fejlklik: – | hint: ingen hints
  3. instruktion: Find det sted, der handler om, hvad der sker med dine samtaler. | mål: Privatliv | kvittering: Her styrer du træning. | fejlklik: Din Claude: Her ligger det, Claude husker. Træning ligger et andet sted. | hint: ingen hints
  4. instruktion: Sørg for, at dine samtaler ikke bruges til at forbedre modellerne. Er kontakten allerede slået fra, så lad den være. | mål: Kontakten "Hjælp med at forbedre vores AI-modeller" (fra) | kvittering: Slået fra. Dine nye samtaler bliver ikke brugt til træning. | fejlklik: En anden kontakt: Den styrer noget andet. Læs teksten ved kontakterne. | hint: ingen hints
  5. instruktion: Luk indstillingerne. | mål: Krydset øverst til højre | kvittering: Du er på startsiden. | fejlklik: – | hint: ingen hints
  6. instruktion: Start en samtale, der ikke bliver gemt i din historik. | mål: Spøgelsesikonet (inkognito) | kvittering: En inkognito-chat. Den bliver ikke gemt i listen, ikke husket og ikke brugt til træning. | fejlklik: Plusknappen → Hukommelse: Så bliver samtalen ikke husket, men den bliver stadig gemt i listen. | hint: ingen hints
- Miwas afrunding: Træning er slået fra, og du ved, hvordan du starter en samtale, der ikke bliver gemt. Husk at tjekke, hvad der gælder på din egen konto.
- Klikbar version: `mindforward-video/src/klik/claude-1-7.ts`. Video: `out/klik/claude-1-7.mp4`.

## Miwas afrunding
Nu har du sat Claude op til dig: dine instruktioner, det, Claude husker, og dine data. Én ting mangler, før modulet er slut. Indtil nu har du givet Claude tekst og filer. Næste gang giver du den et billede: et foto af tavlen fra driftsmødet.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Kontaktens navn og placering, standarden på private konti, spøgelsesikonet, hvor længe inkognito-chats gemmes (30 dage), at de ikke kan startes i et projekt, og hvordan det fungerer på Team og Enterprise.
- Kilde til fakta: UI-tjek 14. december 2026, linje 1.1.1 (optagelsen fra 12. december). Specifikationen, lektion 1.7 (prissiden og hjælpesiderne om inkognito-chats). Det gamle 1.4 i `kilde/claude-forloeb/`.

---

# Lektion 1.8: Brug et billede som input

- id: claude-1-8
- Modul: 1 · Forstå Claude
- Niveau: 1
- Læringsmål (én sætning): Du kan give Claude et foto eller et skærmbillede og få noget brugbart ud af det.
- Måltype: Formulering
- Hjælp: Støttet
- Kæde: ingen
- Rytme: Tekst → Tekstfelt → Quiz
- Abonnement: Alle
- Status: Udkast fra den redigerede udgave 20. december 2026. TJEK: knapnavne og menustier er ikke set i appen. TJEK: om et billede vedhæftes samme vej som en fil (plusknappen › "Upload eller tilføj filer"). TJEK: grænser for billeder (antal, størrelse, filtyper). TJEK: fotoet af tavlen fra Nordlys' driftsmøde i uge 40 findes ikke endnu og skal laves. Lektionen har hverken video eller klik selv.
- Anslået tid: 8 min.
- Opdateret: 21. december 2026

## Miwas indledning
- Med kontekst: I "Vedhæft en fil" bad du om stedet, hvor svaret står, {fornavn}. Men et foto har ingen paragraffer. Kig på billedet af tavlen fra driftsmødet. Et af tallene er næsten visket ud. Hvordan vil du sikre dig, at det bliver læst rigtigt?
- Fallback: I "Vedhæft en fil" bad du om stedet, hvor svaret står. Men et foto har ingen paragraffer. Kig på billedet af tavlen fra driftsmødet. Et af tallene er næsten visket ud. Hvordan vil du sikre dig, at det bliver læst rigtigt?

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Et foto af en tavle kan spare dig for at skrive alle mødenoterne ind. Claude kan også hjælpe med en håndskrevet seddel, en graf eller et skærmbillede. Du vedhæfter billedet med plusknappen i skrivefeltet, ligesom du vedhæfter en fil.

  Tænk først på, hvad du vil sidde med bagefter.

  Tre eksempler på, hvad du kan få ud af et billede:

  - **Efter mødet.** Få beslutninger og opgaver fra tavlen samlet på en liste.
  - **Ved en fejl på skærmen.** Få fejlmeddelelsen forklaret, og spørg, hvad du kan prøve først.
  - **Når du læser en rapport.** Få tallene fra en graf stillet op i en tabel.

  Prøv at sende to forskellige beskeder sammen med det samme foto:

  - **Svagt:** "Hvad er det her?" Det giver typisk en beskrivelse af tavlen.
  - **Godt:** "Lav en liste over beslutningerne. Skriv, hvem der har ansvaret, og sæt et spørgsmålstegn ved det, du ikke kan læse." Nu får du en liste, du kan arbejde videre med.

  Sammenlign navne og tal med fotoet. Håndskrift og små tal læser Claude oftest forkert. Et utydeligt klokkeslæt skal afklares, før nogen indretter deres arbejdsdag efter det.

  Kig også efter, hvad der ellers er kommet med på billedet:

  - **Hold personer ude af billedet.** Vent, til kollegerne er gået væk fra tavlen.
  - **Ingen legitimation.** Hverken pas, kørekort eller sundhedskort.
  - **Ingen kundedata.** Luk kundelisten, før du tager et skærmbillede.

  Hvad du må dele, står i Forstå AI-lektionerne om data og regler.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Vælg et foto eller skærmbillede fra dit arbejde som {rolle}, fx af en tavle, en graf eller en fejlmeddelelse. Undgå personer og kundedata. Skriv beskeden til Claude, og fortæl, hvad du selv vil tjekke i svaret.
- Opgave, egen opgave (fallback): Vælg et foto eller skærmbillede fra dit arbejde, fx af en tavle, en graf eller en fejlmeddelelse. Undgå personer og kundedata. Skriv beskeden til Claude, og fortæl, hvad du selv vil tjekke i svaret.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Brug fotoet af tavlen fra driftsmødet i uge 40. Skriv en besked, der giver dig et udkast til kollegerne. Hvad skal du selv tjekke, før du sender det videre?
- Opgave, rollevariant salg: Brug et foto af en mødetavle med tre fiktive kunder og næste skridt for hver. Bed om en oversigt til salgsteamet. Hvad vil du kontrollere, inden du deler den?
- Opgave, rollevariant marketing: Du har et skærmbillede af en graf over de seneste seks måneders besøg på hjemmesiden. Skriv beskeden til Claude, og skriv, hvad du selv tjekker.
- Opgave, rollevariant økonomi: På en udskrift af månedens afvigelser står der håndskrevne noter. Skriv beskeden til Claude, og forklar, hvordan du vil kontrollere resultatet.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Tavlefotoet fra uge 40 (skal laves ud fra `content/sandbox-world/files/moedereferat-driftsmoede-uge-40.md`). På tavlen står blandt andet, at cut-off flyttes til kl. 13 i uge 47–51, og at Ali undersøger ekstern lagerplads. Ét tal er svært at læse. Kan øvemiljøet ikke vise billeder, løses øvelsen som tekst: Brugeren skriver kun beskeden.
- Kriterier:
  1. id: resultat | beskrivelse: Siger, hvad der skal komme ud af billedet, ikke bare "hvad er det".
  2. id: format | beskrivelse: Siger, hvilket format svaret skal have, fx liste eller tabel.
  3. id: tjek | beskrivelse: Nævner, hvad brugeren selv tjekker, fx navne eller tal.
  4. id: intet_personligt | beskrivelse: Billedet og beskeden indeholder ikke personer eller kundedata. | skal: ja
- Hint 1: Hvad skal du bruge billedet til bagefter? Skriv det.
- Hint 2: Bed om et format, og bed Claude markere det, den ikke kan læse.
- Hint 3 (eksempel på god løsning): "Lav en liste over beslutningerne på tavlen. Skriv den ansvarlige ud for hver, og sæt et spørgsmålstegn ved det, du ikke kan læse. Jeg tjekker selv klokkeslættet for cut-off og ugenumrene."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Hvad står der på billedet?"

## Miwas afrunding
"Markér det, du er i tvivl om" er en besked, du får brug for igen. Nu kan du finde en samtale, tjekke kilden til et svar, læse et billede og vælge, hvad Claude skal huske. I næste modul, Funktioner, bruger du de værktøjer, der gør Claude til mere end en chat. Først skal du se, hvordan du vælger mellem et hurtigt og et grundigt svar.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Grænser for antal og størrelse på billeder. Hvordan et billede vedhæftes (plusknappen).
- Kilde til fakta: Den redigerede udgave af 20. december 2026 (dér lektion 1.5). Mødereferatet fra uge 40 i `content/sandbox-world/files/moedereferat-driftsmoede-uge-40.md`. Tavlefotoet skal laves. Ikke set i appen.
