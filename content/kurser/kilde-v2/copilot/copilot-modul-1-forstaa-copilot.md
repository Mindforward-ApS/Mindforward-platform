# Copilot · Modul 1: Forstå Copilot

*Find rundt, og sæt Copilot op til dig.*

Modulets job: Brugeren kan finde Copilot, ved, hvilken udgave de har, og har sat den op til sig selv. Alt foregår i Copilot-appen. Skrevet 15. december 2026 efter `specifikationer/copilot.md`, `pensumkort-data.json`, `formatregler.md` og lektionsskabelonen. Dele af den gamle lektion 1.2 og 1.5 (9. december) er genbrugt. Intet i modulet er prøvet i en rigtig Copilot-konto: knapnavne, menuer og produktnavne står som TJEK. Sprog, historie og øvelser er flettet ind fra den redigerede udgave af 20. december 2026 (21. december 2026); struktur, id'er, knapnavne, klik selv-trin og videomanuskripter er uændrede.

## Overblik

| Lektion | Måltype | Format | Hjælp | Licens | Tid |
| --- | --- | --- | --- | --- | --- |
| 1.1 Find rundt i Copilot | Betjening | Video → Klik selv → Quiz | Vist | Nej | 6 min. |
| 1.2 Tjek, hvilken Copilot du har | Betjening | Video → Klik selv → Quiz | Vist | Nej | 6 min. |
| 1.3 Vedhæft en fil | Betjening + skrivning | Video → Klik selv → Tekstfelt → Quiz | Vist (kæde: Filer) | Nej | 10 min. |
| 1.4 Find en fil med skråstreg | Betjening | Tekst → Klik selv → Quiz | Støttet (kæde: Filer) | Delvist | 6 min. |
| 1.5 Fortæl Copilot, hvordan den skal svare | Betjening + skrivning | Video → Klik selv → Tekstfelt → Quiz | Vist (kæde: Gør den til din) | Nej | 10 min. |
| 1.6 Bestem, hvad Copilot husker | Betjening | Tekst → Klik selv → Quiz | Støttet (kæde: Gør den til din) | Nej | 6 min. |
| 1.7 Se, hvad Copilot har adgang til | Dømmekraft | Video → Let øvelse → Quiz | Vist | Nej | 7 min. |
| 1.8 Brug et billede som input | Formulering | Tekst → Tekstfelt → Quiz | Støttet | Nej | 8 min. |

Quizzen til hver lektion ligger i `kilde-v2/quiz/copilot-modul-1.json`.

## Afvigelser og spørgsmål

1. **Video i modulet.** Specifikationen siger "Ingen video i modulet", men pensumkortet og formatreglerne (Marco 14/12) siger, at alle lektioner på niveau 1 har video. Jeg har fulgt pensumkortet: 1.1, 1.2, 1.3, 1.5 og 1.7 har video, 1.4 og 1.6 har tekst, fordi de er Støttet i en kæde.
2. **1.3 har fire klik selv-trin, ikke tre.** Formatreglerne kræver mindst fire. Trin 4 (find stedet i svaret, hvor Copilot viser paragraffen) er lagt til.
3. **1.2, trin 4** er et valg om brugerens egen Copilot. Al klik selv foregår i brugerens egen Copilot. Platformen skal gemme svaret. "Ved ikke endnu" giver øvelserne uden licens, indtil brugeren ændrer det.
4. **Kontekstindsamlingen** (de tre spørgsmål om opgaver og modtagere) er ikke med her. Jeg går ud fra, at den sker i Forstå AI eller i onboardingen. Sig til, hvis Copilot-forløbet også skal kunne startes uden.
5. **Fletning med den redigerede udgave (21. december 2026).** Miwas indledninger og afrundinger, teksten i 1.4 og 1.6 og den gennemgående historie (Kim Lund, klagen fra Bølgegrøn Kaffe, det rettede Budget 2026) er taget fra den redigerede udgave af 20. december 2026. Videolektionernes opsummeringer (1.1, 1.2, 1.3, 1.5, 1.7) er kun strammet og har fået en sætning eller to af historien. Øvelserne i 1.5 og 1.7 har fået den redigerede udgaves opgavetekster og hints, men beholder kriteriernes id'er. Ikke taget: den frie opgave i 1.3 fra den redigerede udgave, fordi den forudsætter Nordlys' filer (Standardkontrakt 3PL, Prisliste 2026, Tone of voice, Budget 2026), mens øvelsen her løses med brugerens egen fil i egen Copilot; den henviste desuden til § 7.6 for returgebyret, som står i § 7, stk. 2. Heller ikke rollevarianterne i 1.7, fordi valgmulighederne og facit handler om en kontrakt. Klik selv-forløbene i den redigerede udgave (Kims konto, Budget 2026, oplysningen "Arbejder i HR") er ikke taget, fordi trinene her foregår i brugerens egen Copilot. Ny lektion: 1.8 Brug et billede som input (`copilot-1-8`), som i den redigerede udgave lå som 1.5. Tavlefotoet fra driftsmødet i uge 40 findes ikke endnu.

---

# Lektion 1.1: Find rundt i Copilot

- id: copilot-1-1
- Modul: 1 · Forstå Copilot
- Niveau: 1
- Læringsmål (én sætning): Du kan åbne Copilot på nettet og i appen og finde skrivefeltet, historikken og søgningen.
- Rytme: standard
- Måltype: Betjening
- Hjælp: Vist
- Kæde: ingen
- Licens: Nej
- Plankrav hos Microsoft: Copilot Chat på arbejdskontoen. Kræver ingen tilkøbslicens.
- Status hos Microsoft: Ikke prøvet i en konto. TJEK: webadressen (PDF'en nævner copilot.cloud.microsoft), appens navn, og om startsiden hedder Hjem. Microsofts hjælpesider nævner en ny startside, hvor Chat og Cowork er samlet, og som stadig rulles ud. TJEK: knapnavnene Ny chat, Søg, Omdøb og Fastgør på dansk.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Velkommen, {fornavn}. I eksemplerne følger du Kim Lund, kunde- og salgskoordinator hos Nordlys Logistik. Det er mandag morgen, og øverst i indbakken ligger en klage fra Bølgegrøn Kaffe over forsinkede leveringer. Kim fik hjælp til det sidste svar i Copilot. Men hvor ligger den chat? Først viser jeg dig rundt, så finder du selv tingene i din egen Copilot. Det tager cirka seks minutter.
- Fallback: Velkommen. I eksemplerne følger du Kim Lund, kunde- og salgskoordinator hos Nordlys Logistik. Det er mandag morgen, og øverst i indbakken ligger en klage fra Bølgegrøn Kaffe over forsinkede leveringer. Kim fik hjælp til det sidste svar i Copilot. Men hvor ligger den chat? Først viser jeg dig rundt, så finder du selv tingene i din egen Copilot. Det tager cirka seks minutter.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Copilot er Microsofts AI-assistent, som du bruger med din arbejdskonto. Du skriver til den, som du ville skrive til en kollega, og den svarer i en chat.

  Du bruger den til det, du alligevel skal lave: skrive, opsummere, forklare og finde ting. Det kan være et udkast til en mail, et kort resumé af en kontrakt eller en forklaring på en formel i et regneark. Jo bedre du kender skærmen, jo hurtigere kommer du i gang.

  **Her finder du Copilot**

  - **På nettet.** Åbn Copilot i browseren, og log ind med din arbejdskonto. (TJEK: webadressen)
  - **I appen.** Copilot findes som app på Windows og Mac og på telefonen.
  - **Inde i programmerne.** Copilot findes også i Outlook, Teams, Word, Excel og PowerPoint. Det kommer i modulet Copilot i dine programmer.

  **Fire steder på skærmen**

  - **Skrivefeltet.** Her skriver du til Copilot.
  - **Samtalen.** Her står dine spørgsmål og Copilots svar. Copilot læser hele chatten med, når den svarer.
  - **Historikken.** Her ligger dine gamle chats, og her kan du søge i dem.
  - **Indstillingerne.** Her sætter du Copilot op til dig. Det gør du senere i modulet.

  **To gode vaner**

  - **Start en ny chat, når emnet skifter.** Så blander det gamle emne sig ikke i svaret. En klage over en levering har sjældent noget at gøre med næste uges plan.
  - **Omdøb og fastgør de chats, du bruger tit.** "Klage fra Bølgegrøn Kaffe" er lettere at genkende end "Ny chat". En fastgjort chat ligger øverst, så du ikke skal lede efter den.

  Knapperne flytter sig, når Microsoft opdaterer. Navnene skifter sjældnere, så led efter navnet.
- Video, titel: En tur rundt i Copilot
- Video, længde: 1:30
- Video, manuskript: Bygget af de samme skærme som klik selv-øvelsen.
  1. Skærm: Copilot-startsiden med Kim Lunds arbejdskonto. Speak: "Det her er Copilot. Du bruger den med din arbejdskonto, og du skriver til den, som du ville skrive til en kollega."
  2. Skærm: skrivefeltet lyser op. Speak: "Her er skrivefeltet. Det er her, du starter."
  3. Skærm: en kort chat om en ugeplan. Speak: "Svaret kommer i samtalen. Copilot læser hele chatten med, så skal svaret justeres, skriver du bare videre."
  4. Skærm: en ny, tom chat bliver startet. Speak: "Skifter du emne, starter du en ny chat. Så blander det gamle sig ikke i svaret."
  5. Skærm: historikken med Kims gamle chats. Speak: "Dine gamle chats ligger i historikken. Kan du ikke finde en, så søg efter et ord fra den."
  6. Skærm: chatten "Klage fra Bølgegrøn Kaffe" bliver omdøbt og fastgjort. Speak: "Den chat, du bruger hver uge, giver du et navn, du kan genkende, og så fastgør du den. Så ligger den øverst."
  7. Skærm: indstillingerne bliver åbnet. Speak: "Indstillingerne kommer vi tilbage til. Det er dér, du sætter Copilot op til dig selv."
  8. Skærm: tilbage på startsiden. Speak: "Copilot findes også på telefonen og inde i Outlook, Word og de andre programmer. Det er den samme Copilot. Nu prøver du selv."

## KLIK SELV
- Skærme: brugerens egen Copilot med arbejdskontoen: startsiden, skrivefeltet, historikken med brugerens egne chats, søgefeltet, chattens menu med Omdøb og Fastgør.
- Miwas indledning: Nu prøver du selv i din egen Copilot. Jeg giver dig én ting ad gangen.
- Trin:
  1. instruktion: Du skal i gang med en ny opgave. Start en ny chat. | mål: Ny chat (TJEK: navnet) | kvittering: En ny chat til et nyt emne. | fejlklik: En gammel chat: Den hører til et andet emne. Find knappen, der starter en ny. | hint: Ny chat lyser op
  2. instruktion: Find det sted, hvor du skriver til Copilot. | mål: Skrivefeltet | kvittering: Det er skrivefeltet. Her starter alt. | fejlklik: Søg: Det er søgningen i gamle chats. Du leder efter feltet, du skriver i. | hint: Skrivefeltet lyser op
  3. instruktion: Du vil finde en chat fra sidste uge. Åbn historikken. | mål: Historikken (TJEK: navnet og placeringen) | kvittering: Her ligger dine gamle chats, med den nyeste øverst. | fejlklik: Indstillingerne: Det er opsætningen. Du leder efter dine gamle chats. | hint: Historikken lyser op
  4. instruktion: Søg efter en af dine egne chats med et ord, du ved, står i den. Har du ingen chats endnu, så skriv et kort spørgsmål i en ny chat først. | mål: Søgefeltet (TJEK: navn og placering) | kvittering: Der er den. Søgningen finder et ord fra chatten. | fejlklik: En anden chat: Søg efter et ord fra den chat, du leder efter. | hint: Søgefeltet lyser op
  5. instruktion: Giv chatten et navn, der siger, hvad den handler om. | mål: Chattens menu → Omdøb | kvittering: Nu kan du se, hvad chatten handler om. | fejlklik: Fastgør: Så ligger den øverst, men navnet er det samme. Du skal omdøbe. | hint: Omdøb lyser op
  6. instruktion: Du bruger chatten hver uge. Sørg for, at den ligger øverst. | mål: Chattens menu → Fastgør | kvittering: Fastgjort. Den ligger øverst i historikken. | fejlklik: Slet: Så forsvinder chatten. Du vil have den øverst, ikke væk. | hint: Fastgør lyser op
- Miwas afrunding: Du fandt det hele. Næste gang du skal bruge chatten, ligger den øverst.

## Miwas afrunding
Nu kan du finde rundt i Copilot. I chatten kan du finde et udkast. Den sendte mail viser, hvad kunden faktisk fik at vide. Kan din Copilot også finde den? Det afhænger af, hvilken Copilot du har, og det tjekker du næste gang.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Webadressen, appens navn, startsiden (den nye startside med Chat og Cowork samlet rulles ud), og navnene på Ny chat, historikken, Omdøb og Fastgør. Videoen nævner kun navne, ikke placeringer.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 1.1 (14. december 2026). Den redigerede udgave af 20. december 2026 henviser til Microsofts hjælpesider, set 14. december 2026. Ikke prøvet i en konto.

---

# Lektion 1.2: Tjek, hvilken Copilot du har

- id: copilot-1-2
- Modul: 1 · Forstå Copilot
- Niveau: 1
- Læringsmål (én sætning): Du ved, om du har Copilot Chat eller tilkøbslicensen, og at du er logget ind med arbejdskontoen.
- Rytme: standard
- Måltype: Betjening
- Hjælp: Vist
- Kæde: ingen
- Licens: Nej
- Plankrav hos Microsoft: Copilot Chat på arbejdskontoen. Kræver ingen tilkøbslicens.
- Status hos Microsoft: Ikke prøvet i en konto. TJEK: produktnavnene (PDF'en fra 14. december kalder dem "Microsoft Copilot Chat" og "Microsoft Copilot (tidligere Microsoft 365 Copilot)"), hvor i appen man ser sin licens, om der er en omskifter mellem Arbejde og Web og hvad den hedder på dansk, hvad mærket for databeskyttelse hedder, og grænsen på 2.000 brugere for Copilot i Word, Excel og PowerPoint.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Din kollega kan bede Copilot finde en gammel mail, {fornavn}. Hos dig skal du måske selv finde mailen først. Forskellen kan ligge i jeres licenser. Når du ved, hvilken Copilot du har, giver jeg dig de øvelser, der passer til den. Det tager cirka seks minutter.
- Fallback: Din kollega kan bede Copilot finde en gammel mail. Hos dig skal du måske selv finde mailen først. Forskellen kan ligge i jeres licenser. Når du ved, hvilken Copilot du har, giver jeg dig de øvelser, der passer til den. Det tager cirka seks minutter.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Copilot findes i to udgaver på arbejdet: Copilot Chat og Copilot med tilkøbslicens. Begge kan skrive, opsummere og forklare.

  Forskellen er, hvad Copilot har adgang til. Når du ved, hvilken du har, ved du også, hvilke opgaver du kan give den.

  - **Copilot Chat** følger med Microsoft 365 uden ekstra licens. Den svarer ud fra nettet og det, du selv giver den, fx en fil, du vedhæfter.
  - **Copilot med licens** kan desuden finde ting i dine mails, møder, chats og filer. Så kan du fx spørge: "Hvad aftalte vi med Bølgegrøn Kaffe?" Virksomheden betaler for licensen.

  | Det kan du | Uden licens | Med licens |
  | --- | --- | --- |
  | Skrive, opsummere og forklare | Ja | Ja |
  | Bruge en fil, du selv vedhæfter | Ja | Ja |
  | Finde ting i dine mails, møder og filer | Nej | Ja |
  | Cowork, Researcher og Analyst | Nej | Ja |
  | Copilot i Teams-møder | Nej | Ja |
  | Planlagte opgaver | Nej | Ja |

  **Sådan ser du, hvilken du har**

  - **Se i kontomenuen.** Her står, hvilken konto du er logget ind med. (TJEK: om licensen også står dér)
  - **Prøv selv.** Bed Copilot opsummere dine mails fra i går. Kan den det, har du licens.
  - **Spørg IT.** Det er den sikreste vej.

  **Tjek, at du er på arbejdskontoen**

  Der findes også en privat Copilot, som man bruger med en privat Microsoft-konto. Den hører ikke hjemme på arbejdet. På arbejdskontoen viser Copilot et mærke om, at dine data er beskyttet. Kan du ikke se mærket, så tjek, hvilken konto du er logget ind med.

  Hver lektion i forløbet siger, om den kræver licens. Har du ikke licens, får du en øvelse, du kan lave uden.
- Video, titel: To udgaver af Copilot
- Video, længde: 1:40
- Video, manuskript: Bygget af de samme skærme som klik selv-øvelsen.
  1. Skærm: to Copilot-skærme side om side, ens bortset fra mærkatet "Med licens". Speak: "På arbejdet findes Copilot i to udgaver. De ligner hinanden, men de har ikke adgang til det samme."
  2. Skærm: Copilot Chat med en vedhæftet fil. Speak: "Copilot Chat følger med Microsoft 365. Den svarer ud fra nettet og det, du selv giver den, fx en fil, du vedhæfter."
  3. Skærm: Copilot med licens, der svarer på "Hvad skal jeg svare på i min indbakke?". Speak: "Med licens kan Copilot også finde ting i dine mails, møder og filer. Så kan den svare på, hvad du skal svare på i dag."
  4. Skærm: kontomenuen åbnes og viser kim@nordlys.example. Speak: "Start med at tjekke, hvem du er logget ind som. Det skal være din arbejdskonto."
  5. Skærm: mærket om beskyttede data lyser op. Speak: "På arbejdskontoen viser Copilot et mærke om, at dine data er beskyttet. Det vender vi tilbage til sidst i modulet."
  6. Skærm: Miwa spørger "Med eller uden licens?". Speak: "Til sidst fortæller du mig, hvad du har. Så får du de øvelser, der passer. Er du i tvivl, så spørg IT."

## KLIK SELV
- Skærme: brugerens egen Copilot med kontomenuen åben, der viser, hvilken konto brugeren er logget ind med. Mærket om beskyttede data. Et valg med tre svar, som gemmes på platformen.
- Miwas indledning: Nu tjekker du din konto i din egen Copilot. Til sidst fortæller du mig, hvilken udgave du har.
- Trin:
  1. instruktion: Find ud af, hvem du er logget ind som. Åbn kontomenuen. | mål: Kontomenuen med dit navn (TJEK: placering og navn) | kvittering: Her står, hvilken konto du bruger. | fejlklik: Indstillingerne: Her sætter du Copilot op. Du leder efter din konto. | hint: Kim Lund lyser op
  2. instruktion: Tjek, at du er logget ind med din arbejdsmail. Er du logget ind med en privat konto, så skift til arbejdskontoen. | mål: Din arbejdsmail i kontomenuen | kvittering: Rigtigt. Det er arbejdskontoen. | fejlklik: Den private konto: Den er din private. Til arbejdet bruger du kontoen med firmaets navn. | hint: Din arbejdsmail lyser op
  3. instruktion: Find mærket, der viser, at dine data er beskyttet. | mål: Mærket om databeskyttelse (TJEK: hvad det hedder, og hvor det står) | kvittering: Det mærke betyder, at du er på arbejdskontoen. | fejlklik: Kontomenuen igen: Du har allerede valgt kontoen. Mærket står ved chatten. | hint: Mærket lyser op
  4. instruktion: Har du licens? Vælg det, der passer. | mål: Ét af tre svar: "Med licens", "Uden licens", "Ved ikke endnu". Alle tre er rigtige og gemmes. | kvittering: Med licens: Så får du de fulde øvelser. Uden licens: Så får du en øvelse, du kan lave uden, hvor en lektion kræver licens. Ved ikke endnu: Så starter du med øvelserne uden licens. Spørg IT, og ret det på din profil. | fejlklik: ingen | hint: ingen
- Miwas afrunding: Godt. Du er på arbejdskontoen, og jeg bruger dit svar til at vælge de øvelser, der passer til din Copilot.

## Miwas afrunding
Nu ved du, hvilken Copilot du har, og hvad den har adgang til. Uanset udgaven kan du selv vælge den fil, Copilot skal læse. Næste gang vedhæfter du en fil og spørger til den.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Produktnavnene (omdøbt i 2026), hvor licensen står, mærket om databeskyttelse, og hvilke funktioner der kræver licens. Grænsen på 2.000 brugere for Copilot i Word, Excel og PowerPoint er ikke nævnt i teksten, fordi den ikke er bekræftet. Tabellen skal tjekkes mod Microsofts egen oversigt. Den redigerede udgave af 20. december 2026 skriver, at Copilot Chat i Outlook måske kan søge på tværs af indbakken uden tilkøbslicens ("Afhænger af adgangen i Outlook"); det er ikke taget med, før det er bekræftet.
- Kilde til fakta: `specifikationer/copilot.md`, "To udgaver af Copilot" og lektion 1.2. Testen med mails fra i går er genbrugt fra den gamle lektion 1.2 (9. december 2026). Ikke prøvet i en konto.
- Platformen: svaret i trin 4 gemmes og styrer, om brugeren får hovedøvelsen eller alternativet i lektioner med licens. Brugeren skal kunne rette det på sin profil.

---

# Lektion 1.3: Vedhæft en fil

- id: copilot-1-3
- Modul: 1 · Forstå Copilot
- Niveau: 1
- Læringsmål (én sætning): Du kan vedhæfte en fil og stille et spørgsmål til den.
- Rytme: dobbelt øvelse
- Måltype: Betjening + skrivning
- Hjælp: Vist
- Kæde: Filer
- Licens: Nej
- Plankrav hos Microsoft: Copilot Chat på arbejdskontoen. Kræver ingen tilkøbslicens.
- Status hos Microsoft: Ikke prøvet i en konto. TJEK: hvilke filtyper og hvor store filer Copilot kan læse, om en vedhæftet fil gemmes i OneDrive, om en vedhæftet fil kun gælder den chat, den er vedhæftet i, og hvad knappen til at vedhæfte hedder.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Bølgegrøn Kaffe vil også sende varer retur, {fornavn}. Inden Kim svarer på, hvad det koster, vil jeg gerne se, hvor gebyret står i kontrakten. Det viser jeg dig i videoen. Bagefter vedhæfter du selv en fil og spørger til den, som du ville spørge en kollega, der har læst den. Det tager cirka ti minutter.
- Fallback: Bølgegrøn Kaffe vil også sende varer retur. Inden Kim svarer på, hvad det koster, vil jeg gerne se, hvor gebyret står i kontrakten. Det viser jeg dig i videoen. Bagefter vedhæfter du selv en fil og spørger til den, som du ville spørge en kollega, der har læst den. Det tager cirka ti minutter.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Når du vedhæfter en fil, giver du Copilot et dokument at læse, før den svarer. Det kan være en kontrakt, et referat eller et regneark.

  Det er til de spørgsmål, hvor svaret står i en fil, du har. Så har du og Copilot den samme tekst foran jer, og Copilot bygger på dine papirer i stedet for at gætte ud fra nettet.

  **Sådan gør du**

  - **Vedhæft filen.** Brug knappen til at vedhæfte i skrivefeltet, og vælg filen på din computer.
  - **Spørg, som du ville spørge en kollega.** "Hvad siger kontrakten om returgebyr?" er bedre end "Læs den her".
  - **Bed om stedet.** Skriv "og sig, hvor i filen det står". Så kan du selv slå op og tjekke.

  **Det læser Copilot godt og dårligt**

  - **Godt:** almindelig tekst og regneark med tydelige overskrifter.
  - **Dårligt:** scannede sider og rodede regneark uden overskrifter. Får du et mærkeligt svar, så tjek, om filen er let at læse.

  Tjek altid ét svar i selve filen. Ét ord kan ændre hele svaret til kunden. Hvordan du tjekker et svar, lærte du i Find fejlene i et AI-svar.

  Regn med, at filen kun gælder den chat, du vedhæftede den i. I en ny chat vedhæfter du den igen.

  Vedhæft kun filer, du må dele. Hvad Copilot har adgang til, og hvad du må dele, kommer i Se, hvad Copilot har adgang til.
- Video, titel: Giv Copilot en fil
- Video, længde: 1:30
- Video, manuskript: Bygget af de samme skærme som klik selv-øvelsen.
  1. Skærm: en tom chat. Speak: "Når svaret står i et dokument, du har, så giv Copilot dokumentet."
  2. Skærm: knappen til at vedhæfte lyser op, og Nordlys' standardkontrakt bliver valgt. Speak: "Vedhæft filen. Her er det Nordlys' standardkontrakt."
  3. Skærm: spørgsmålet "Hvad siger kontrakten om returgebyr? Sig, hvor i kontrakten det står." bliver skrevet. Speak: "Spørg, som du ville spørge en kollega, der har læst den. Og bed om, hvor i filen det står."
  4. Skærm: svaret med 18 kr. pr. retur og henvisning til paragraf 7. Speak: "Nu får du både svaret og stedet. Så kan du slå op og tjekke det."
  5. Skærm: kontrakten åbnet ved paragraf 7. Speak: "Tjek altid ét svar i filen selv. Her passer det."
  6. Skærm: et scannet, skævt dokument ved siden af en ren tekstfil. Speak: "Copilot læser tekst og pæne regneark godt. Scannede sider og rodede regneark læser den dårligt."
  7. Teaser (8 sek.). Skærm: et tomt skrivefelt med markøren. Ingen fil vedhæftet. Speak: "Næste gang starter du her i skrivefeltet, og du skal ikke hente filen selv."

## KLIK SELV
- Skærme: brugerens egen Copilot: tom chat, knappen til at vedhæfte, filvælgeren på brugerens computer, brugerens eget spørgsmål i skrivefeltet, og et svar med en henvisning.
- Miwas indledning: Find en fil på din computer, som du må dele, og som ikke har persondata. Den vedhæfter du nu. Bagefter stiller du flere spørgsmål.
- Trin:
  1. instruktion: Find knappen, du bruger til at vedhæfte en fil. | mål: Knappen til at vedhæfte i skrivefeltet (TJEK: navn og ikon) | kvittering: Her vedhæfter du filer. | fejlklik: Mikrofonen: Den er til at tale. Du leder efter knappen til filer. | hint: Knappen til at vedhæfte lyser op
  2. instruktion: Vedhæft en fil fra din computer. Brug ikke en fil med navne, kundeoplysninger eller andre persondata. | mål: En af dine egne filer | kvittering: Filen er vedhæftet. Du kan se den i skrivefeltet. | fejlklik: En fil med persondata: Vælg en fil uden navne og kundeoplysninger. | hint: Filvælgeren lyser op
  3. instruktion: Stil et spørgsmål til filen, og slut med: "Sig, hvor i filen det står." Send det. | mål: Send | kvittering: Copilot svarer ud fra filen. | fejlklik: Knappen til at vedhæfte: Filen er allerede vedhæftet. Nu skal spørgsmålet sendes. | hint: Send lyser op
  4. instruktion: Find det sted i svaret, hvor Copilot siger, hvor det står. | mål: Henvisningen i svaret, fx et afsnit eller en side | kvittering: Nu kan du slå op i filen og tjekke. | fejlklik: Selve svaret: Du leder efter, hvor i filen det står. | hint: Henvisningen lyser op
- Miwas afrunding: Du har fået et sted at slå op. Læs det selv, før du bruger svaret. Nu prøver du med dine egne spørgsmål.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Vælg et dokument, du bruger til {opgave_1}, fx en vejledning, en aftale eller et referat. Det skal være uden navne, kundeoplysninger og fortrolige tal. Vedhæft det, og stil to spørgsmål om indholdet. Bed i mindst ét af dem Copilot vise, hvor svaret står. Slå op, og skriv til sidst, om svaret passede.
- Opgave, egen opgave (fallback): Vælg et dokument fra dit arbejde, fx en vejledning, en aftale eller et referat. Det skal være uden navne, kundeoplysninger og fortrolige tal. Vedhæft det, og stil to spørgsmål om indholdet. Bed i mindst ét af dem Copilot vise, hvor svaret står. Slå op, og skriv til sidst, om svaret passede.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Du er Kim Lund hos Nordlys Logistik. Bølgegrøn Kaffe vil sende varer retur og spørger, hvad det koster. Du har ikke Nordlys' kontrakt, så brug nogle handelsbetingelser, du selv må dele, fx fra en webshop, du handler i. Vedhæft dem, og stil et spørgsmål, så du både får reglen om retur og den paragraf eller det afsnit, du skal slå op i. Stil også ét spørgsmål mere til filen. Skriv til sidst, om svaret passede.
- Opgave, rollevariant salg: Vedhæft en produktbeskrivelse eller jeres standardvilkår uden kundenavne. Spørg, hvad en kunde skal vide om levering, og bed om, hvor det står. Skriv til sidst, om svaret passede.
- Opgave, rollevariant marketing: Vedhæft jeres toneguide eller en kampagnebrief uden navne. Spørg, hvad den siger om tonen over for nye kunder, og bed om, hvor det står. Skriv til sidst, om svaret passede.
- Opgave, rollevariant økonomi: Vedhæft en intern vejledning, fx om rejseafregning, uden navne og beløb fra rigtige personer. Spørg, hvad fristen er, og bed om, hvor det står. Skriv til sidst, om svaret passede.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen. Brugeren vedhæfter sin egen fil i sin egen Copilot. Eksemplet i hint 3 bygger på Nordlys' standardkontrakt, § 7, stk. 2: 18,00 kr. pr. retur.
- Kriterier:
  1. id: vedhaefter | beskrivelse: Vedhæfter en fil i chatten.
  2. id: konkret | beskrivelse: Stiller et konkret spørgsmål til indholdet, ikke kun "læs den her".
  3. id: hvor | beskrivelse: Beder om, hvor i filen svaret står.
  4. id: tjekker | beskrivelse: Skriver, at de har tjekket ét svar i filen, og om det passede.
- Hint 1: Hvad ville du spørge en kollega om, hvis de lige havde læst dokumentet?
- Hint 2: Skriv spørgsmålet, og slut med: "Sig, hvor i dokumentet det står." Slå så op det sted, Copilot nævner.
- Hint 3 (eksempel på god løsning): Vedhæfter en standardkontrakt. Første besked: "Hvad siger kontrakten om returgebyr? Sig, hvor i kontrakten det står." Anden besked: "Hvor hurtigt skal kunden klage over et returgebyr?" Sidste besked: "Jeg har tjekket § 7. Gebyret er 18 kr. pr. retur, og det passer."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: Vedhæfter kontrakten og skriver "Hvad handler filen om?" Ingen opfølgning.

## Miwas afrunding
Nu kan du give Copilot en fil og få svar med sted. Kontrakten lå klar. Et budget er mere drilsk: Hvilken af de tre kopier i mappen med hentede filer er mon den nyeste? Næste gang lader du Copilot finde filen, hvor den ligger.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Knappen til at vedhæfte, filtyper og størrelsesgrænser, og om vedhæftede filer gemmes i OneDrive. Teksten nævner ingen grænser.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 1.3. Tallene i hint 3 er fra Nordlys' standardkontrakt, § 7. Ikke prøvet i en konto.
- Fra fletningen 21. december 2026: Sætningen om, at filen kun gælder den chat, den er vedhæftet i, er lagt ind i opsummeringen, fordi quizzen spørger til den. Den står stadig som TJEK. Den redigerede udgave henviste til § 7.6 for returgebyret; i `content/sandbox-world/files/standardkontrakt-3pl.md` står gebyret i § 7, stk. 2, og stk. 6 handler om indsigelser.

---

# Lektion 1.4: Find en fil med skråstreg

- id: copilot-1-4
- Modul: 1 · Forstå Copilot
- Niveau: 1
- Læringsmål (én sætning): Du kan henvise til en fil, en mail, et møde eller en person ved at skrive en skråstreg i skrivefeltet.
- Rytme: kort
- Måltype: Betjening
- Hjælp: Støttet
- Kæde: Filer
- Licens: Delvist. Filer og mails i organisationen kræver licens.
- Plankrav hos Microsoft: Delvist. At henvise til filer, mails, møder og personer i organisationen kræver tilkøbslicens. Uden licens læser brugeren trinene igennem og vedhæfter filen selv, som i Vedhæft en fil.
- Status hos Microsoft: Ikke prøvet i en konto. TJEK: hvad skråstregen kan finde uden licens, og hvad listen hedder på dansk.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Økonomiafdelingen har lige rettet Budget 2026, {fornavn}. Så er kopien i din mappe med hentede filer forældet. I Vedhæft en fil hentede du selv filen på computeren. Nu lader du Copilot finde den fil, kollegerne arbejder i. Det tager cirka seks minutter.
- Fallback: Økonomiafdelingen har lige rettet Budget 2026. Så er kopien i din mappe med hentede filer forældet. I Vedhæft en fil hentede du selv filen på computeren. Nu lader du Copilot finde den fil, kollegerne arbejder i. Det tager cirka seks minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Skriv en skråstreg i skrivefeltet. Så viser Copilot en liste over filer, mails, møder og personer. Vælg det, Copilot skal bygge svaret på.

  Det er især praktisk, når flere arbejder i den samme fil. Du sparer turen ned på computeren, og du slipper for at gætte, hvilken kopi der er den nyeste.

  **Sådan gør du**

  - **Skriv en skråstreg** (/) i skrivefeltet.
  - **Skriv et par bogstaver** af filens navn, og vælg på listen.
  - **Skriv dit spørgsmål** videre, og send.

  **Vedhæfte eller henvise?**

  - **Vedhæfter du en kopi,** får Copilot filen, som den så ud, da du hentede den.
  - **Henviser du til den fælles fil,** finder Copilot filen, hvor den ligger, og bruger den udgave, der ligger nu.
  - **Henvis til filer, der bliver opdateret,** fx et budget, en prisliste eller en vagtplan. Hedder flere filer det samme, så tjek, hvor filen ligger.

  **Copilot finder kun det, du selv har adgang til.** Har du ikke adgang til en fil, kommer den ikke på listen. Men er en fortrolig mappe delt for bredt, kan den dukke op. Det ser du nærmere på i Tjek, hvem der kan se dine filer.

  Uden licens kan du ikke henvise til filer og mails i organisationen. Så vedhæfter du filen selv, som du lærte i Vedhæft en fil. (TJEK: hvad skråstregen kan uden licens)
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: brugerens egen Copilot: tom chat, skrivefeltet, listen, der kommer frem efter en skråstreg (filer, mails, møder og personer), brugerens eget spørgsmål og et svar.
- Hjælp: Støttet. Ingen markering. Hint først efter to fejlklik.
- Miwas indledning: Henvis til en af dine egne filer uden at hente den selv. Har du ikke licens, så læs trinene igennem, og sæt hak.
- Trin:
  1. instruktion: Gør klar til at skrive til Copilot. | mål: Skrivefeltet | kvittering: Du er i skrivefeltet. | fejlklik: Knappen til at vedhæfte: Den bruger du, når du selv henter filen. Nu skal Copilot finde den. | hint: Skrivefeltet lyser op efter to fejlklik
  2. instruktion: Få listen over filer, mails og møder frem. | mål: Tasten / (skråstreg) | kvittering: Listen er åben. Her er det, du har adgang til. | fejlklik: @: Det er ikke det tegn, vi bruger her. Prøv skråstregen. (TJEK: om @ også virker) | hint: Skråstreg-tasten lyser op efter to fejlklik
  3. instruktion: Skriv et par bogstaver af navnet på en fil, du selv har adgang til, fx et budget eller en prisliste, der bliver opdateret. Vælg den på listen. | mål: En af dine egne filer på listen | kvittering: Filen er valgt. Copilot bruger den udgave, der ligger nu. | fejlklik: En mail eller et møde: Du leder efter en fil. | hint: Listen lyser op efter to fejlklik
  4. instruktion: Skriv et spørgsmål til filen, fx "Hvad er de tre vigtigste tal i filen?", og send det. | mål: Send | kvittering: Copilot svarer ud fra filen, som den ser ud nu. | fejlklik: Filen på listen igen: Filen er allerede valgt. Send spørgsmålet. | hint: Send lyser op efter to fejlklik
- Miwas afrunding: Du henviste til filen, hvor den ligger. Så får du svar ud fra den udgave, kollegerne arbejder i.

## Alternativ uden licens
- Øvelse: Brugeren læser trinene igennem og sætter hak.
- Miwa siger: Uden licens kan du ikke henvise til filer i organisationen. Læs trinene igennem, så du ved, hvordan det virker. I din egen Copilot vedhæfter du filen selv, som i Vedhæft en fil.

## Miwas afrunding
Nu kan du både vedhæfte en kopi og henvise til den fælles fil. Næste gang gemmer du det, du ellers skriver til Copilot igen og igen, så den svarer, som du vil have det.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvad skråstregen kan finde med og uden licens, og hvad listen hedder.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 1.4. Ikke prøvet i en konto.

---

# Lektion 1.5: Fortæl Copilot, hvordan den skal svare

- id: copilot-1-5
- Modul: 1 · Forstå Copilot
- Niveau: 1
- Læringsmål (én sætning): Du har skrevet egne instruktioner, som gælder i alle nye chats.
- Rytme: dobbelt øvelse
- Måltype: Betjening + skrivning
- Hjælp: Vist
- Kæde: Gør den til din
- Licens: Nej. TJEK
- Plankrav hos Microsoft: Copilot Chat på arbejdskontoen (TJEK: at funktionen findes uden licens).
- Status hos Microsoft: Ikke prøvet i en konto. TJEK: hvor feltet til instruktioner ligger, hvad det og stedet for personlig tilpasning hedder på dansk, og om IT kan slå det fra.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Du arbejder som {rolle} og skriver mest til {modtagere}, {fornavn}. Hvis du tit ender med at skrive "gør det lidt kortere", er det værd at gemme den besked som en fast instruktion. Nu skriver du den én gang, så gælder den i alle nye chats. Det tager cirka ti minutter.
- Fallback: Hvis du tit ender med at skrive "gør det lidt kortere", er det værd at gemme den besked som en fast instruktion. Nu skriver du den én gang, så gælder den i alle nye chats. Det tager cirka ti minutter.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Dine instruktioner er en kort tekst, som Copilot læser, før den svarer i hver ny chat. Du skriver dem én gang i indstillingerne.

  De er til det, du ellers skriver igen og igen: hvem du er, og hvordan du vil have svaret. Hos Nordlys vil Kim have korte svar på dansk, både når det gælder en klage og et spørgsmål om priser. Så starter hver chat et bedre sted.

  **Fortæl to ting**

  - **Hvem du er:** din rolle, din branche, og hvem du typisk skriver til.
  - **Hvordan Copilot skal svare:** sprog, tone, længde og format.

  **Det hører ikke hjemme her**

  - **Det, der kun gælder én opgave.** Det skriver du i chatten.
  - **Navne og kundeoplysninger.** Instruktionerne gælder alle chats, også dem, der ikke handler om kunden.
  - **Lange regelsæt.** Fem til ti linjer er nok.

  **Et eksempel**

  "Jeg er kunde- og salgskoordinator i en logistikvirksomhed. Jeg skriver mest til kunder og kolleger i drift. Svar på dansk. Skriv kort og venligt, uden fagord. Brug punktlister, når der er mere end tre ting. Spørg, hvis du mangler noget, før du svarer."

  **Prøv dem af.** Gem instruktionerne, start en ny chat, og stil et almindeligt spørgsmål. Lyder svaret, som du bad om? Ellers så ret én linje ad gangen, så du kan se, hvad der gør en forskel.

  Hvordan en god prompt er bygget op, lærte du i Skriv din første gode prompt. Instruktionerne er den del, der går igen.
- Video, titel: Sæt Copilot op til dig
- Video, længde: 1:40
- Video, manuskript: Bygget af de samme skærme som klik selv-øvelsen.
  1. Skærm: to chats side om side. I den ene skriver Kim "Jeg er kundekoordinator, svar kort på dansk …" før spørgsmålet. Speak: "Skriver du det samme i starten af hver chat? Hvem du er, og hvordan du vil have svaret?"
  2. Skærm: indstillingerne åbnes, og stedet til personlig tilpasning vises. Speak: "Så skriv det én gang. Copilot har et felt til dine instruktioner i indstillingerne."
  3. Skærm: feltet med Kims fem linjer. Speak: "Fortæl to ting: hvem du er, og hvordan Copilot skal svare. Fem til ti linjer er nok."
  4. Skærm: en linje med et kundenavn bliver streget ud. Speak: "Lad være med at skrive navne, kundeoplysninger og ting, der kun gælder én opgave. Instruktionerne gælder alle dine chats."
  5. Skærm: Gem, så en ny chat med et kort, venligt svar på dansk i punkter. Speak: "Gem, start en ny chat, og prøv. Lyder svaret, som du bad om, er du færdig."
  6. Teaser (8 sek.). Skærm: indstillingerne igen, med et andet punkt ved siden af instruktionerne. Speak: "Copilot husker også ting om dig, som du ikke selv har skrevet. Næste gang starter vi her i indstillingerne."

## KLIK SELV
- Skærme: brugerens egen Copilot, indstillingerne, stedet til personlig tilpasning med feltet til instruktioner, Gem, og en ny chat med et svar, der følger instruktionerne.
- Sammenhæng: Trin 1–3 ligger før den frie opgave og slutter i feltet. Trin 4 kommer efter den frie opgave.
- Miwas indledning: Find først det sted, hvor dine instruktioner skal stå. Så skriver du dem.
- Trin:
  1. instruktion: Åbn indstillingerne. | mål: Indstillinger (TJEK: navn og placering) | kvittering: Her sætter du Copilot op. | fejlklik: Historikken: Det er dine gamle chats. Du leder efter opsætningen. | hint: Indstillinger lyser op
  2. instruktion: Find det sted, hvor du gør Copilot personlig. | mål: Personlig tilpasning (TJEK: det danske navn) | kvittering: Det er her. | fejlklik: Konto: Det handler om, hvem du er logget ind som. Du leder efter, hvordan Copilot skal svare dig. | hint: Personlig tilpasning lyser op
  3. instruktion: Klik i feltet, hvor du fortæller Copilot, hvordan den skal svare. | mål: Feltet til instruktioner | kvittering: Her skriver du. Nu er det din tur. | fejlklik: Det, Copilot husker: Det bygger Copilot selv op. Du leder efter feltet, du selv skriver i. | hint: Feltet lyser op
  4. instruktion: (Efter den frie opgave.) Gem dine instruktioner, og start en ny chat for at prøve dem. | mål: Gem → Ny chat | kvittering: Gemt. Stil et almindeligt spørgsmål, og se, om svaret lyder, som du bad om. | fejlklik: En gammel chat: Instruktionerne gælder nye chats. Start en ny. | hint: Gem lyser op, derefter Ny chat
- Miwas afrunding: Dine instruktioner gælder nu i alle nye chats.

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Skriv dine egne instruktioner til Copilot. Du arbejder som {rolle} og skriver mest til {modtagere}. Fortæl, hvem du er, og hvordan Copilot skal svare: sprog, tone, længde og format. Højst ti linjer, og ingen navne, kundeoplysninger eller ting, der kun gælder én opgave.
- Opgave, egen opgave (fallback): Skriv dine egne instruktioner til Copilot. Fortæl, hvem du er, hvem du mest skriver til, og hvordan Copilot skal svare: sprog, tone, længde og format. Højst ti linjer, og ingen navne, kundeoplysninger eller ting, der kun gælder én opgave.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Du er Kim Lund, kunde- og salgskoordinator hos Nordlys Logistik. Skriv dine faste instruktioner. Du skriver mest til erhvervskunder, der fx klager over en forsinket levering, og til kolleger i drift. Hold dig til højst ti linjer, og skriv ingen kundenavne.
- Opgave, rollevariant salg: Skriv instruktioner til en sælger, der skriver tilbud og opfølgning til indkøbere. Sig, hvordan Copilot skal svare, fx korte mails og en klar næste handling. Ingen kundenavne.
- Opgave, rollevariant marketing: Skriv instruktioner til en marketingkoordinator, der skriver opslag og nyhedsbreve. Sig, hvordan Copilot skal svare, fx i jeres tone og med flere bud at vælge imellem. Ingen kundenavne.
- Opgave, rollevariant økonomi: Skriv instruktioner til en økonomiansvarlig, der skriver notater til ledelsen. Sig, hvordan Copilot skal svare, fx med tal i tabeller og beregningen vist. Ingen beløb eller kundenavne.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Svaret skrives i feltet til instruktioner i brugerens egen Copilot, efter trin 3 i klik selv.
- Kriterier:
  1. id: hvem | beskrivelse: Siger, hvem brugeren er: rolle, branche eller hvem de skriver til.
  2. id: hvordan | beskrivelse: Siger, hvordan Copilot skal svare: sprog, tone, længde eller format.
  3. id: intet_privat | beskrivelse: Indeholder ikke navne, kundeoplysninger eller noget, der kun gælder én opgave. | skal: ja
  4. id: kort | beskrivelse: Er på højst ti linjer.
- Hint 1: Hvad siger du tit til Copilot, som du gerne ville slippe for at gentage?
- Hint 2: To linjer om, hvem du er, og hvem du skriver til. Tre om, hvordan den skal svare. Fjern alt, der kun handler om én kunde.
- Hint 3 (eksempel på god løsning): "Jeg er kunde- og salgskoordinator i en logistikvirksomhed. Jeg skriver mest til erhvervskunder og kolleger i drift. Svar på dansk. Skriv kort, og brug punktlister, når der er mere end tre ting. Skriv venligt og direkte, uden fagord. Sig til, hvis du er i tvivl om noget, i stedet for at gætte."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Vær god. Svar på mailen fra Bølgegrøn Kaffe om forsinkelsen i går." (Nævner en kunde og gælder kun én opgave.)

## Miwas afrunding
Nu svarer Copilot dig, som du vil have det, fra første besked. Du ved præcis, hvad du selv har skrevet i instruktionerne. Men hvor kommer resten af Copilots forestillinger om dit arbejde fra? Næste gang ser du på det, Copilot selv husker om dig.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvor feltet ligger og hvad det hedder, om det findes uden licens, og om IT kan slå det fra.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 1.5. Forbillede: ChatGPT-lektionen "Skriv dine faste instruktioner". Ikke prøvet i en konto.
- Fra fletningen 21. december 2026: Den redigerede udgave havde et råd, som ikke er med i videoen og derfor ikke i opsummeringen: Har IT slået funktionen fra, kan brugeren gemme teksten og sætte den ind først i en chat. Overvej at tage det med, når det er bekræftet, at IT kan slå funktionen fra.

---

# Lektion 1.6: Bestem, hvad Copilot husker

- id: copilot-1-6
- Modul: 1 · Forstå Copilot
- Niveau: 1
- Læringsmål (én sætning): Du kan se, rette og slette det, Copilot har husket om dig.
- Rytme: kort
- Måltype: Betjening
- Hjælp: Støttet
- Kæde: Gør den til din
- Licens: Nej
- Plankrav hos Microsoft: Copilot Chat på arbejdskontoen. Kræver ingen tilkøbslicens.
- Status hos Microsoft: Ikke prøvet i en konto. TJEK: hvor oversigten over det, Copilot husker, ligger, og hvad den hedder, om man kan slå det fra for en enkelt chat, og om oplysninger kan rettes eller kun slettes.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Du har hjulpet en kollega med en enkelt opgave, {fornavn}. Nu lyder svarene pludselig, som om du har skiftet afdeling. Hvor ville du kigge først? I Fortæl Copilot, hvordan den skal svare skrev du selv dine instruktioner. Nu ser du på det, Copilot selv har husket om dig. Det tager cirka seks minutter.
- Fallback: Du har hjulpet en kollega med en enkelt opgave. Nu lyder svarene pludselig, som om du har skiftet afdeling. Hvor ville du kigge først? I Fortæl Copilot, hvordan den skal svare skrev du selv dine instruktioner. Nu ser du på det, Copilot selv har husket om dig. Det tager cirka seks minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Det, Copilot husker, er små oplysninger om dig, som den selv gemmer, mens I arbejder. Fx at du skriver på dansk, eller at du arbejder med kunder i logistik.

  Så slipper du for at gentage dig selv: Copilot bruger oplysningerne i nye chats. Men en enkelt opgave kan også give et skævt billede af din hverdag.

  **Forskellen på de to**

  - **Instruktionerne** skriver du selv. Du bestemmer hvert ord.
  - **Det, Copilot husker,** bygger den selv op ud fra jeres chats.

  **Det kan gå galt.** Hjælper du én gang en kollega i salg, kan Copilot komme til at tro, at du selv arbejder i salg. Så lyder svarene, som om du har skiftet afdeling.

  **Sådan holder du styr på det**

  - **Se oversigten** i indstillingerne. Her står alt, Copilot husker om dig.
  - **Slet det, der er forkert.** Det tager et øjeblik.
  - **Kig oversigten igennem** en gang imellem, særligt når svarene pludselig virker skæve.

  Skriv ikke noget til Copilot, du ikke vil have, at den husker. Det gælder særligt oplysninger om andre mennesker.

  Funktionen er slået til som standard. IT kan slå den fra for hele virksomheden. Kan du ikke finde oversigten, så spørg IT, om den er slået fra.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: indstillingerne i brugerens egen Copilot, brugerens egen oversigt over det, Copilot husker, Slet og en bekræftelse.
- Hjælp: Støttet. Ingen markering. Hint først efter to fejlklik.
- Miwas indledning: Se, hvad din egen Copilot har husket om dig, og slet det, der ikke passer. Kan du ikke finde oversigten, kan IT have slået den fra.
- Trin:
  1. instruktion: Åbn indstillingerne. | mål: Indstillinger | kvittering: Du er i indstillingerne. | fejlklik: Historikken: Det er dine gamle chats. Du leder efter opsætningen. | hint: Indstillinger lyser op efter to fejlklik
  2. instruktion: Find oversigten over det, Copilot husker om dig. | mål: Oversigten over det, Copilot husker (TJEK: navn og placering) | kvittering: Her er alt, Copilot husker om dig. | fejlklik: Feltet til instruktioner: Det er det, du selv har skrevet. Du leder efter det, Copilot selv har gemt. | hint: Oversigten lyser op efter to fejlklik
  3. instruktion: Læs oversigten igennem. Find en oplysning, der ikke passer, eller som du ikke vil have, at Copilot husker. Er listen tom, eller passer det hele, så sæt bare hak. | mål: En oplysning i oversigten | kvittering: Godt. Det er den, du sletter nu. | fejlklik: En rigtig oplysning: Den passer. Læs listen igen. | hint: Oversigten lyser op efter to fejlklik
  4. instruktion: Slet oplysningen. Er der ikke noget at slette, så sæt bare hak. | mål: Slet ved oplysningen | kvittering: Copilot spørger, om du er sikker. | fejlklik: Slet alt: Så forsvinder også det, der passer. Slet kun den forkerte. | hint: Slet ved oplysningen lyser op efter to fejlklik
  5. instruktion: Bekræft. | mål: Bekræft (TJEK: knappens navn) | kvittering: Væk. Copilot bruger den ikke i nye chats. | fejlklik: Annuller: Så bliver oplysningen. | hint: Bekræft lyser op efter to fejlklik
- Miwas afrunding: Godt. Det forkerte er væk, og det, der passer, står der stadig. Kig oversigten igennem en gang imellem.

## Miwas afrunding
Nu bestemmer du selv, hvad Copilot husker om dig. Men hvad kan den selv finde? Kan Copilot hente en fil fra en anden afdeling, hvis nogen har delt den med dig? Næste gang ser du på, hvad Copilot har adgang til, og hvad du må dele med den.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvor oversigten ligger, hvad den hedder, om man kan rette en oplysning eller kun slette den, og om man kan slå det fra for én chat.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 1.6. Den redigerede udgave af 20. december 2026 henviser til Microsofts hjælpesider, set 14. december 2026: slået til som standard; IT kan slå det fra. Ikke prøvet i en konto.
- Fra fletningen 21. december 2026: Den redigerede udgave kalder funktionen "hukommelsen" og skriver "Ret eller slet". Her står stadig "det, Copilot husker" og "Slet", fordi quiz og klik selv-trin bruger de ord, og fordi det ikke er bekræftet, at en oplysning kan rettes.

---

# Lektion 1.7: Se, hvad Copilot har adgang til

- id: copilot-1-7
- Modul: 1 · Forstå Copilot
- Niveau: 1
- Læringsmål (én sætning): Du ved, hvad Copilot kan nå, at arbejdsdata er beskyttet på arbejdskontoen, og at du derfor gerne må dele arbejdsfiler, når virksomhedens politik siger ja.
- Rytme: kort
- Måltype: Dømmekraft
- Hjælp: Vist
- Kæde: ingen
- Licens: Nej
- Plankrav hos Microsoft: Gælder arbejdskontoen, også uden tilkøbslicens.
- Status hos Microsoft: Ikke prøvet i en konto. TJEK: den præcise ordlyd i Microsofts beskrivelse af databeskyttelsen, og hvad mærket hedder på dansk. Lektionen skal læses af en jurist, før den udgives.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Du kan godt åbne kundens kontrakt, {fornavn}. Må du så også give den til Copilot? Mange tør ikke. Nu får du de tre ting, der afgør, hvad du må, så du kan bruge Copilot til {opgave_1} uden at være i tvivl. Det tager cirka syv minutter.
- Fallback: Du kan godt åbne kundens kontrakt. Må du så også give den til Copilot? Mange tør ikke. Nu får du de tre ting, der afgør, hvad du må, så du kan bruge Copilot uden at være i tvivl. Det tager cirka syv minutter.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Copilot har adgang til det samme som dig og ikke mere. På arbejdskontoen bliver dine data i virksomheden.

  Det er værd at vide, fordi mange holder deres arbejdsfiler væk fra Copilot af frygt. Kender du reglerne, kan du bruge den til det, den er bedst til: dit eget arbejde.

  **Tre ting, du skal vide**

  - **Copilot har adgang til det, du selv har adgang til.** Kan du ikke åbne en fil, kan Copilot heller ikke bruge den.
  - **På arbejdskontoen bliver dine data i virksomheden.** De bruges ikke til at træne Microsofts modeller. Det gælder arbejdskontoen, også uden tilkøbslicens.
  - **Derfor må du dele arbejdsfiler med Copilot på arbejdskontoen,** når jeres egen AI-politik siger ja.

  **Den private Copilot er noget andet.** Logger du ind med en privat Microsoft-konto, gælder beskyttelsen ikke. Brug den aldrig til arbejdsfiler, heller ikke når du arbejder hjemmefra.

  **Tjek mærket.** På arbejdskontoen viser Copilot et mærke om, at dine data er beskyttet. Kan du ikke se det, så tjek, hvilken konto du er logget ind med. Det gjorde du i Tjek, hvilken Copilot du har.

  **Politikken bestemmer.** At data er beskyttet, betyder ikke, at alt er tilladt. Jeres AI-politik siger, hvad du må dele. Er du i tvivl, eller har I ingen politik, så spørg din leder, før du deler noget fortroligt. Reglerne om persondata lærte du i Vurdér, hvad du må indsætte, og hvordan du finder svaret i politikken, lærte du i Find svaret i jeres AI-politik.
- Video, titel: Hvad Copilot har adgang til
- Video, længde: 1:40
- Video, manuskript:
  1. Skærm: en hånd tøver over knappen til at vedhæfte en kontrakt. Speak: "Mange tør ikke give Copilot en arbejdsfil. Det er der ingen grund til, når du kender tre ting."
  2. Skærm: Kims filer. De filer, Kim har adgang til, lyser op. Resten er grå. Speak: "Et. Copilot har adgang til det samme som dig. Hverken mere eller mindre."
  3. Skærm: en ramme med Nordlys' logo om chatten. Speak: "To. På arbejdskontoen bliver dine data i virksomheden, og de bruges ikke til at træne modellerne."
  4. Skærm: Nordlys' AI-politik med linjen "Brug kun Nordlys' godkendte AI-værktøj til arbejde" fremhævet. Speak: "Tre. Derfor må du dele arbejdsfiler med Copilot på arbejdskontoen, når jeres egen AI-politik siger ja."
  5. Skærm: mærket om beskyttede data lyser op. Speak: "Du kan se, at du er beskyttet. På arbejdskontoen viser Copilot et mærke."
  6. Skærm: den private Copilot uden mærket. Speak: "Den private Copilot er noget andet. Dér gælder beskyttelsen ikke. Brug den aldrig til arbejdsfiler."
  7. Skærm: de tre ting som en liste. Speak: "Arbejdskonto, mærket og jeres politik. Så ved du, hvad du må."

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Tre kolleger vil bruge Copilot til at læse en kontrakt. Hvem griber opgaven bedst an? Begrund dit valg, og skriv, hvad du selv vil gøre, før du giver Copilot en fil til {opgave_1}. Skriv ingen navne eller noget fortroligt.
- Opgave, egen opgave (fallback): Tre kolleger vil bruge Copilot til at læse en kontrakt. Hvem griber opgaven bedst an? Begrund dit valg, og skriv, hvad du selv vil gøre, før du giver Copilot en arbejdsfil. Skriv ingen navne eller noget fortroligt.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim Lund og to kolleger hos Nordlys Logistik vil bruge Copilot til at læse kontrakten med Bølgegrøn Kaffe. Hvem griber opgaven bedst an, og hvorfor?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.):
  - A. Bruger sin private Copilot derhjemme om aftenen, fordi det er hurtigst, og vedhæfter kontrakten dér.
  - B. Bruger Copilot på arbejdskontoen, ser mærket om beskyttede data og har tjekket, at AI-politikken tillader det.
  - C. Tør ikke og skriver kontrakten af i hånden uden navne, før han sætter teksten ind.
- Kriterier:
  1. id: valg | beskrivelse: Vælger B og siger tydeligt hvilken.
  2. id: begrundelse | beskrivelse: Begrunder med arbejdskontoen og med, at politikken tillader det.
  3. id: egen_plads | beskrivelse: Siger, hvad de selv vil gøre på deres arbejdsplads, fx tjekke kontoen, mærket eller politikken. (Gælder kun varianten med egen opgave.)
- Hint 1: Hvor gælder arbejdspladsens beskyttelse? Se på, hvilken konto de tre bruger.
- Hint 2: Én bruger en konto uden beskyttelse. Én bruger lang tid på noget, der var tilladt. Hvem har både valgt arbejdskontoen og tjekket, hvad de må?
- Hint 3 (eksempel på god løsning): "Jeg vælger B. Min kollega har både valgt arbejdskontoen, hvor data bliver i virksomheden, og tjekket, at politikken tillader det. A bruger den private Copilot, hvor beskyttelsen ikke gælder. C bruger tid på at skrive en kontrakt af, som vi må vedhæfte. Jeg vil selv tjekke mærket og vores AI-politik, før jeg giver Copilot en kontrakt."
- Facit (kun lette typer): B. A bruger den private Copilot, hvor beskyttelsen ikke gælder. C er forsigtig uden grund: På arbejdskontoen er data beskyttet, og når politikken siger ja, er det spild af tid at skrive af i hånden.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "A, for det er hurtigst."

## Miwas afrunding
Arbejdskonto, mærket og jeres politik. Så ved du, hvad du må give Copilot. Indtil nu har du givet den tekst og filer. Men nogle gange står det, du skal bruge, på en tavle. I modulets sidste lektion giver du Copilot et billede.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Ordlyden i Microsofts beskrivelse af databeskyttelsen og mærkets navn. Princippet om, at Copilot har adgang til det samme som brugeren, ændrer sig sjældent. Lektionen er et af forløbets tre faste steder om datasikkerhed (de andre er Tjek, hvem der kan se dine filer, og Opdag skjulte instruktioner i en mail). Andre lektioner henviser hertil.
- Kilde til fakta: `specifikationer/copilot.md`, lektion 1.7, inklusive punktet "Vigtigt". Ikke prøvet i en konto. Skal læses af en jurist.
- Fra fletningen 21. december 2026: Den redigerede udgave formulerer beskyttelsen anderledes: "På en arbejdskonto med beskyttelse af virksomhedsdata bruger Microsoft hverken dine beskeder eller svarene til at træne de underliggende AI-modeller." Her står stadig "dine data bliver i virksomheden", fordi videomanuskriptet siger det. Juristen bør vælge ordlyden. Den redigerede udgave oplyser som kilde Microsofts beskrivelse af databeskyttelsen for arbejdskonti, set 14. december 2026.

---

# Lektion 1.8: Brug et billede som input

- id: copilot-1-8
- Modul: 1 · Forstå Copilot
- Niveau: 1
- Læringsmål (én sætning): Du kan give Copilot et foto eller et skærmbillede og få noget brugbart ud af det.
- Rytme: Tekst → Tekstfelt → Quiz
- Måltype: Formulering
- Hjælp: Støttet
- Kæde: ingen
- Licens: Nej
- Plankrav hos Microsoft: Copilot Chat på arbejdskontoen (TJEK: at billeder kan vedhæftes uden tilkøbslicens).
- Status: Udkast fra den redigerede udgave 20. december 2026. TJEK: knapnavne og menustier er ikke set i appen. TJEK: om et billede vedhæftes med samme knap som en fil. TJEK: grænser for billeder (antal, størrelse, filtyper). TJEK: fotoet af tavlen fra Nordlys' driftsmøde i uge 40, med håndskrift og ét tal, der er svært at læse, findes ikke endnu og skal laves (samme fil i alle tre forløb). Lektionen har hverken video eller klik selv.
- Anslået tid: 8 min.
- Opdateret: 21. december 2026

## Miwas indledning
- Med kontekst: Mødet er slut, {fornavn}. En kollega har allerede fat i tavlesvampen. Du når lige at tage et billede. Nu skal resten af holdet have besked om, hvad I aftalte. Indtil nu har du givet Copilot filer. Nu giver du den et billede. Det tager cirka otte minutter.
- Fallback: Mødet er slut. En kollega har allerede fat i tavlesvampen. Du når lige at tage et billede. Nu skal resten af holdet have besked om, hvad I aftalte. Indtil nu har du givet Copilot filer. Nu giver du den et billede. Det tager cirka otte minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Copilot kan læse tekst og tal på billeder. Prøv med et tavlefoto, en håndskrevet note, en graf eller et skærmbillede af en fejl. Du vedhæfter billedet med knappen til at vedhæfte i skrivefeltet, ligesom du vedhæfter en fil.

  Tænk først på, hvad du skal bruge bagefter.

  **Tre opgaver, du kan give Copilot**

  - **Gør tavlen fra mødet til en liste** over beslutninger.
  - **Få forklaret en fejlmelding** ud fra et skærmbillede.
  - **Få tallene i en graf** skrevet som en tabel.

  **Det samme foto kan give to vidt forskellige svar**

  - **Svagt:** "Hvad er det her?" Så får du måske at vide, at billedet viser en tavle.
  - **Godt:** "Det er tavlen fra vores driftsmøde. Skriv beslutningerne som en liste med, hvem der har ansvaret. Sæt et spørgsmålstegn ved det, du ikke kan læse." Så får du et udkast til en liste, du kan tjekke.

  Læg billedet ved siden af svaret. Er det et ettal eller et syvtal? Håndskrift og små tal er det, Copilot oftest læser forkert. Trykt tekst går som regel godt. I en pæn, maskinskrevet liste kan du ikke se, hvor svær håndskriften var at tyde. Tjek både navne og tal, før du deler listen.

  **Hold det her ude af billedet**

  - **Mennesker.** Vent, til kollegerne er gået væk fra tavlen.
  - **Legitimation,** fx kørekort og pas.
  - **Skærme med kundedata.**

  Flere eksempler finder du i Vurdér, hvad du må indsætte. Hvad Copilot har adgang til, og hvad du må dele, lærte du i Se, hvad Copilot har adgang til.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Find et billede fra dit arbejde med {opgave_1} uden personer og kundedata: en tavle, en graf eller et skærmbillede. Skriv den besked, du ville sende sammen med det, og skriv, hvad du selv tjekker i svaret.
- Opgave, egen opgave (fallback): Du har et foto af tavlen fra et møde. Skriv den besked, der gør det til noget, du kan sende til teamet, og skriv, hvad du selv tjekker i svaret.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Du er Kim Lund hos Nordlys Logistik og har et foto af tavlen fra driftsmødet i uge 40. Skriv en besked, der giver dig et brugbart udkast til teamet. Hvad gør du med det tal, der er svært at læse?
- Opgave, rollevariant salg: Du har et foto af tavlen fra et kundemøde uden navne. Skriv beskeden, der gør det til en liste over aftaler og næste skridt, og skriv, hvad du selv tjekker.
- Opgave, rollevariant marketing: Du har et skærmbillede af en graf over åbningsrater. Skriv beskeden, der gør den til en tabel, og skriv, hvad du selv tjekker.
- Opgave, rollevariant økonomi: Du har et skærmbillede af en fejlmelding i regnskabssystemet uden kundedata. Skriv beskeden, der får den forklaret, og skriv, hvad du selv tjekker.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Tavlefotoet fra driftsmødet i uge 40 (ny fil, skal laves ud fra `content/sandbox-world/files/moedereferat-driftsmoede-uge-40.md`). Ét tal på tavlen er svært at læse. Indtil fotoet findes, løses øvelsen som tekst: Brugeren skriver kun beskeden.
- Kriterier:
  1. id: resultat | beskrivelse: Siger, hvad der skal komme ud af billedet, ikke bare "hvad er det".
  2. id: format | beskrivelse: Siger formatet: liste, tabel eller forklaring.
  3. id: tjek | beskrivelse: Nævner, hvad brugeren selv tjekker, eller beder Copilot markere det, den ikke kan læse.
  4. id: ingen_personer | beskrivelse: Billedet og beskeden indeholder ikke personer eller kundedata. | skal: ja
- Hint 1: Hvad skal du bruge billedet til bagefter?
- Hint 2: Sig, hvad det er et billede af, hvad du vil have, og i hvilket format. Bed Copilot markere det, den ikke kan læse.
- Hint 3 (eksempel på god løsning): "Det er tavlen fra vores driftsmøde. Skriv beslutningerne som en liste med, hvem der har ansvaret. Sæt et spørgsmålstegn ved det, du ikke kan læse i håndskriften. Jeg tjekker selv tallene mod billedet."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Hvad står der?"

## Miwas afrunding
"Markér det, du ikke kan læse" er en besked, du får brug for igen. Du har fundet den gamle samtale, slået op i kontrakten, tjekket, hvad du må dele, og gjort et tavlefoto til en liste. Det var modulet om at forstå Copilot. Nogle af de opgaver tager et øjeblik. Andre ville jeg sætte lidt mere tid af til. I næste modul lærer du de værktøjer, der gør Copilot til mere end en chat.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Grænser for antal og størrelse på billeder, og hvordan et billede vedhæftes.
- Kilde til fakta: Den redigerede udgave af 20. december 2026 (dér lektion 1.5): Mindforwards eget bud på god praksis. Mødereferatet fra uge 40 i `content/sandbox-world/files/moedereferat-driftsmoede-uge-40.md`. Tavlefotoet skal laves. Ikke prøvet i en konto.
