# Claude · Modul 5: Skills og plugins

*Byg jeres egne arbejdsgange.*

Skrevet efter `lektionsskabelon.md` (med afsnittet KLIK SELV fra 13. december), `specifikationer/claude.md` (14. december 2026), `pensumkort-data.json` og UI-tjekket af den danske Claude-app 14. december 2026. Udkast, 15. december 2026. Sprog, historie og øvelser er flettet ind fra den redigerede udgave af 20. december 2026 (21. december 2026); struktur, id'er, knapnavne, klik selv-trin og videomanuskripter er uændrede.

| Lektion | Måltype | Format | Hjælp | Kæde | Tid |
| --- | --- | --- | --- | --- | --- |
| 5.1 Gør din skill bedre med rigtige opgaver | Formulering | Tekst → Tekstfelt → Quiz | Selv | Skills | 9 min. |
| 5.2 Byg et plugin til teamet | Betjening + skrivning | Tekst → Klik selv → Tekstfelt → Quiz | Støttet | Plugins | 10 min. |
| 5.3 Hold det ved lige | Dømmekraft | Tekst → Let øvelse → Quiz | Selv | Plugins | 6 min. |

Bemærk:

- **Kæderne krydser moduler.** Skills: Byg din første skill → Brug en skill → Del en skill med kolleger → Gør din skill bedre med rigtige opgaver (5.1, sidste led). Plugins: Installer et plugin → Byg et plugin til teamet (5.2) → Hold det ved lige (5.3, sidste led).
- **Claude har ikke en agentbygger som Copilot.** Skills og plugins er Claudes måde at bygge selv på.
- **Set i den danske app 14. december 2026:** Siden **Plugins** har fanerne **Alle, Forbindelser** og **Skills** og knappen **Tilføj**. Under Tilføj står Upload plugin, Tilføj brugerdefineret forbindelse, **Opret et plugin**, **Opret med Claude** og Tilføj markedsplads. Et plugin har fanerne **Oversigt** og **Tilladelser**. I skrivefeltet kan man skrive **/skill-creator**. Deling på Team og Enterprise er ikke set.

## Afvigelser og spørgsmål

1. **Fletning med den redigerede udgave (21. december 2026).** Miwas indledninger og afrundinger, sproget i SE-teksterne og de frie opgaver i 5.1–5.3 er flettet ind fra den redigerede udgave af 20. december 2026, med historien om Peter og den gamle prisliste i januar 2027. Ikke taget: den redigerede udgaves videomanuskript og fem klik-trin til 5.2 (engelske knapnavne Add og Create with Claude; repoets seks trin og danske navne gælder), reglen om "fem opgaver i træk" i 5.1 (quizzen siger tre nye opgaver og én, skillen ikke skal bruges til), trinnet "2) Forklar årsagen" som materiale i 5.1 (Kims skill fra "Byg din første skill" har ikke det trin; rettelsen er lagt på trin 3), skillen til leveringsspørgsmål i 5.2 (repoet har FAQ-skillen) og de to rollevarianter i 5.3 med egen situation (toneguide fra 2025 og kontoplan), fordi alle varianter bruger den samme beskrivelse af skillen. Oplysningen om, at Prisliste 2027 trådte i kraft 1. januar, er udeladt, fordi øvemiljøet kun har et udkast (`prisliste-2027-udkast.csv`). Ingen nye lektioner.

---

# Lektion 5.1: Gør din skill bedre med rigtige opgaver

- id: claude-5-1
- Modul: 5 · Skills og plugins
- Niveau: 3
- Læringsmål (én sætning): Du kan teste en skill på nye eksempler, også et, den ikke skal bruges til, og rette det ene trin, der gik galt.
- Rytme: standard
- Plankrav (abonnement): TJEK
- Status: TJEK: hvilke abonnementer har skills. Skill-creator kan startes ved at skrive /skill-creator i skrivefeltet (set 14. december 2026). TJEK: om den findes for alle brugere.
- Anslået tid: 9 min.
- Opdateret: 15. december 2026
- Måltype: Formulering
- Hjælp: Selv
- Kæde: Skills

## Miwas indledning
- Med kontekst: Din skill til {opgave_1} har klaret den første opgave, {fornavn}, og kollegerne har fået den. Hvordan går det, når den får en opgave, du aldrig havde tænkt på?
- Fallback: Peter fra kundeservice har prøvet Kims skill til klager på en ny sag. Svaret gennemgik lagerets rutiner, før kunden fik at vide, hvad der sker med leveringen. Hvor i skillen skal du lede, så du ikke skal rette det samme hver gang?

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En skill er sjældent god første gang. Den kan passe perfekt til den opgave, du byggede den ud fra, og stadig ramme ved siden af, når en anden kunde skriver.

  Test den, så du finder fejlene før kollegerne. Det tager ti minutter og sparer dig for mange rettelser bagefter.

  - **Test med tre nye opgaver.** Ikke den, du byggede den ud fra. Vælg tre, der ligner hverdagen: en kort, en lang og en svær, fx en klage, hvor kunden har misforstået aftalen.
  - **Test med én, den ikke skal bruges til.** En skill til klager skal ikke svare på en ros eller et prisspørgsmål. Går den i gang alligevel, mangler den en grænse.
  - **Ret det ene trin, ikke det hele.** Find det trin, der gik galt, skriv det mere præcist, og prøv den samme opgave igen. Retter du alt på én gang, ved du ikke, hvad der hjalp.

  Et eksempel på ét trin før og efter:

  - **Svagt:** "Beklag forsinkelsen."
  - **Rettet:** "Beklag forsinkelsen i én sætning. Nævn ordrenummeret og den nye leveringsdato fra ordren. Lov ikke kompensation."

  Testen viste, at skillen lovede en rabat. Det rettede trin siger, hvad der skal med, og hvad den ikke må. På samme måde bliver et spørgsmål fra en kollega som Peter til én konkret rettelse.

  Du kan også skrive **/skill-creator** i skrivefeltet og bede den hjælpe med at teste og rette din skill.

  Gem testopgaverne. Næste gang du ændrer noget, kan du hurtigt se, om du har løst ét problem og skabt et andet.

  En skill er klar til at blive delt, når den har klaret alle tre testopgaver og sagt fra over for den fjerde.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: ingen hints (Hjælp: Selv). Efter to forsøg kan brugeren se hint 3 som løsning.
- Opgave, egen opgave (med pladsholdere): Tag din skill, fx den til {opgave_1}. Skriv tre nye testopgaver, der er forskellige fra den, du byggede den ud fra. Gør én af dem svær. Tilføj en fjerde opgave, som din skill skal lade ligge. Kør dem i øvemiljøet. Ret så det ene trin, der gik galt, og skriv, hvad der nu skal stå, og hvorfor. Brug ikke rigtige kundenavne eller fortrolige tal i testopgaverne.
- Opgave, egen opgave (fallback): Tag din skill fra Byg din første skill. Skriv tre nye testopgaver, der er forskellige fra den, du byggede den ud fra. Gør én af dem svær. Tilføj en fjerde opgave, som din skill skal lade ligge. Kør dem i øvemiljøet. Ret så det ene trin, der gik galt, og skriv, hvad der nu skal stå, og hvorfor. Brug ikke rigtige kundenavne eller fortrolige tal i testopgaverne.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kims skill til klager blev bygget ud fra klagen fra Bølgegrøn Kaffe. Peter prøvede den på en ny klage, og svaret gennemgik lagerets rutiner, før kunden fik at vide, hvad der sker med leveringen. Test skillen på klager fra Fjordlys Møbler og Kragsø Vin og en tredje, svær klage, du selv finder på, og på en mail, den skal lade ligge. Ret det trin, der gav problemet, og begrund rettelsen.
- Opgave, rollevariant salg: Din skill til opfølgningsmails glemte at nævne næste skridt. Test den på tre nye møder: et godt, et dårligt og et, hvor kunden ikke har besluttet sig. Test også en mail, den ikke skal svare på, fx en faktura. Ret det trin, der gav fejlen.
- Opgave, rollevariant marketing: Din skill til LinkedIn-opslag skrev et opslag med fem hashtags og tre udråbstegn. Test den på tre nye emner og på et emne, den ikke skal skrive om, fx en intern sag. Ret det trin, der gav fejlen.
- Opgave, rollevariant økonomi: Din skill til budgetafvigelser forklarede en afvigelse med en årsag, den havde gættet. Test den på tre nye regneark og på et, den ikke skal bruges til, fx en lønoversigt. Ret det trin, der gav fejlen.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Brugerens skill fra Byg din første skill. Har brugeren ingen, bruges Kims skill til klager.
- Kriterier:
  1. id: nye_test | beskrivelse: Skriver tre testopgaver, der er forskellige fra den opgave, skillen blev bygget ud fra.
  2. id: forkert_brug | beskrivelse: Har mindst én opgave, skillen ikke skal bruges til.
  3. id: et_trin | beskrivelse: Retter ét bestemt trin og siger, hvad der gik galt, og hvorfor rettelsen hjælper.
- Hint 1: Hvilke opgaver fik du i sidste uge, som ligner den første, men ikke er ens?
- Hint 2: Find det ene trin, der gav fejlen. Gør det mere præcist: en grænse, et forbud eller et eksempel.
- Hint 3 (eksempel på god løsning): "Test 1: klage over én forsinket palle fra en vinkunde. Test 2: klage over en forkert faktura. Test 3, den svære: en vred klage, hvor kunden har misforstået aftalen. Test 4, ikke til skillen: en kunde, der roser os. Resultat: I test 3 gennemgik svaret lagerets rutiner, før kunden fik at vide, hvad vi gør nu. Jeg retter kun trin 3. Det hed 'Skriv et svar, der starter med en undskyldning og siger, hvad vi gør nu.' Nu står der også: 'Forklar årsagen i højst to sætninger. Skriv ikke om vores interne rutiner.' Trinnet havde ingen grænse for forklaringen, så den fyldte det meste af svaret."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Jeg tester den med klagen fra Bølgegrøn Kaffe igen og skriver hele skillen om."

## Miwas afrunding
Din skill har klaret nye opgaver og sagt fra over for den forkerte. Det var sidste lektion i kæden om skills. Til hverdag bruger Peter også en FAQ-skill og en forbindelse til mail. Næste gang ser du, hvordan han kan få det hele på én gang.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Abonnementskravet for skills og om /skill-creator findes for alle. Selve testmåden er Mindforwards eget bud på god praksis og afhænger ikke af knapper.
- Kilde til fakta: `specifikationer/claude.md` 5.1; UI-tjek 14. december 2026 (`claude-3.2.4-skill-creator.png`: skill-creator kan oprette, ændre og forbedre skills og måle, hvor godt de virker).

---

# Lektion 5.2: Byg et plugin til teamet

- id: claude-5-2
- Modul: 5 · Skills og plugins
- Niveau: 3
- Læringsmål (én sætning): Du kan samle teamets skills og forbindelser i ét plugin med Opret med Claude og give forbindelserne mindst mulig adgang.
- Rytme: dobbelt øvelse
- Plankrav (abonnement): TJEK. Deling kræver Team eller Enterprise.
- Status: Plugins › Tilføj › Opret med Claude er set i den danske app 14. december 2026. Et plugin ligger på ens egen konto og kan på Team og Enterprise deles med bestemte personer eller hele organisationen (Anthropics dokumentation, set 14. december 2026). TJEK: abonnementskravet for at lave et plugin, og hvad knappen til at gemme hedder.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026
- Måltype: Betjening + skrivning
- Hjælp: Støttet
- Kæde: Plugins

## Miwas indledning
- Med kontekst: Tænk på den sidste kollega, du hjalp i gang, {fornavn}. Hvor mange vejledninger skulle der til, før alt var på plads? I Installer et plugin fik du en færdig pakke fra andre. Nu bygger du jeres egen.
- Fallback: Tænk på den sidste kollega, du hjalp i gang. Hvor mange vejledninger skulle der til, før alt var på plads? I Installer et plugin fik du en færdig pakke fra andre. Nu bygger du jeres egen.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Et plugin til teamet er en pakke, I selv laver, med de skills og forbindelser, teamet bruger i det daglige.

  Det er til, at en kollega som Peter får hele opsætningen med én installation i stedet for tre vejledninger. Tag det med, I er fælles om. Bruger kun du én skill, behøver du ikke et plugin.

  Du skal ikke skrive filer. Sådan gør du:

  - **Åbn Plugins,** og vælg **Tilføj**.
  - **Vælg Opret med Claude.** Der står også Opret et plugin, hvis du selv vil sætte det sammen.
  - **Beskriv, hvad det skal kunne:** hvem det er til, hvilke skills der skal med, og hvilke forbindelser de skal bruge.
  - **Giv det et navn, der siger, hvem det er til.** "Kundeservice Nordlys" fortæller en ny kollega, at det er den rigtige pakke. Det gør "Mit plugin" ikke.
  - **Gem.** Pluginet ligger på din egen konto.

  Giv forbindelserne mindst mulig adgang. Skal kundeservice kun læse mails, skal pluginet ikke kunne sende dem. Under fanen **Tilladelser** sætter du hvert værktøj til **Tillad altid, Kræver godkendelse, Spørg altid** eller **Blokeret**. Det lærer du mere om i "Bestem, hvad Claude må gøre uden at spørge".

  På Team og Enterprise kan du dele pluginet med bestemte personer eller hele organisationen. Du øver i øvelseskopien, så du kan tage lektionen på alle abonnementer.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: Sidemenuen med Plugins, Plugins-siden med fanerne Alle, Forbindelser og Skills, menuen Tilføj, samtalen "Opret med Claude" med tre færdige beskrivelser og tre navneforslag.
- Miwas indledning: Peter i kundeservice hos Nordlys skal have samme opsætning som Kim. Byg ét plugin til ham og kollegerne med Kims skill til klager, FAQ-skillen og mailforbindelsen.
- Hjælp: hint efter 2 fejlklik, ingen markering
- Trin:
  1. instruktion: Åbn siden, hvor skills og forbindelser ligger. | mål: Plugins | kvittering: Her ligger plugins, skills og forbindelser samlet. | fejlklik: Projekter: Projekter samler filer til én opgave. Plugins samler værktøjer. | hint: Du var her, da du installerede et plugin.
  2. instruktion: Lav et nyt plugin. | mål: Tilføj | kvittering: Menuen er åben. | fejlklik: Fanen Skills: Den viser dine skills. Du skal lave noget nyt. | hint: Knappen hedder det samme som det, du vil gøre med noget nyt.
  3. instruktion: Vælg at lave det sammen med Claude. | mål: Opret med Claude | kvittering: Claude spørger, hvad pluginet skal kunne. | fejlklik: Upload plugin: Det er til et plugin, der allerede findes som fil. | hint: Vælg den mulighed, hvor Claude hjælper dig.
  4. instruktion: Vælg den beskrivelse, der giver det bedste plugin. | mål: "Et plugin til kundeservice hos Nordlys. Det skal have vores skill til svar på klager og vores FAQ-skill. Det skal kunne læse mails, ikke sende dem." | kvittering: Den siger, hvem det er til, hvad der skal med, og hvor grænsen går. | fejlklik: "Et plugin, der kan alt med mail, kalender og filer": Det giver mere adgang, end kundeservice skal bruge. | hint: Vælg den, der siger, hvem det er til, og hvad det ikke må.
  5. instruktion: Vælg pluginets navn. | mål: "Kundeservice Nordlys" | kvittering: Navnet siger, hvem det er til. | fejlklik: "Mit plugin": Om en måned ved ingen, hvad det er. | hint: Vælg det navn, en ny kollega kan forstå.
  6. instruktion: Gem pluginet. | mål: Gem | kvittering: Pluginet ligger nu på din konto. | fejlklik: Annuller: Så forsvinder det, du har lavet. | hint: Du er færdig og vil beholde det.
- Miwas afrunding: Pluginet er bygget med to skills og en forbindelse, der kun må læse. Det er stadig Peter selv, der sender sine svar.

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint efter 2 forsøg (Hjælp: Støttet)
- Opgave, egen opgave (med pladsholdere): Beskriv et plugin til dit team. Du er {rolle}. Skriv, hvem det er til, hvilke skills og forbindelser der skal med, og hvilken adgang hver forbindelse skal have: hvad den må, og hvad den ikke må. Skriv ikke navne på kunder eller kolleger.
- Opgave, egen opgave (fallback): Beskriv et plugin til dit team. Skriv, hvem det er til, hvilke skills og forbindelser der skal med, og hvilken adgang hver forbindelse skal have: hvad den må, og hvad den ikke må. Skriv ikke navne på kunder eller kolleger.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Klagerne fra Bølgegrøn Kaffe viste, at alle i kundeservice svarer forskelligt. Beskriv det plugin, kundeservice hos Nordlys skal have. Hvem skal bruge det? Hvilke skills og forbindelser skal det indeholde? Skriv den adgang, hver forbindelse skal have.
- Opgave, rollevariant salg: Beskriv et plugin til salgsteamet med de skills og forbindelser, I bruger til tilbud og til opfølgning efter et kundemøde. Hvilken adgang skal det have til kalenderen?
- Opgave, rollevariant marketing: Beskriv et plugin til marketing med de skills og forbindelser, I bruger til opslag og nyhedsbreve. Hvilke tilladelser er nødvendige, og hvilke er ikke?
- Opgave, rollevariant økonomi: Beskriv et plugin til økonomi med de skills og forbindelser, I bruger til månedsafslutningen, fx kommentarer til afvigelser. Hvilken adgang til budgettet har det brug for?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen filer.
- Kriterier:
  1. id: hvem | beskrivelse: Siger, hvem pluginet er til.
  2. id: indhold | beskrivelse: Nævner mindst to ting, pluginet skal indeholde, fx skills eller forbindelser.
  3. id: mindst_adgang | beskrivelse: Giver mindst mulig adgang i forbindelserne, fx kun læse, eller at det, der sender eller ændrer, skal spørge først.
- Hint 1: Hvad ville en ny kollega i dit team have brug for på første dag?
- Hint 2: Skriv, hvem det er til, og nævn to skills og én forbindelse. Se så på forbindelsen: Skal den kunne sende eller ændre noget, eller er det nok, at den kan læse?
- Hint 3 (eksempel på god løsning): "Et plugin til kundeservice hos Nordlys. Indhold: skill til svar på klager, skill til svar ud fra FAQ og forbindelse til mail. Mailforbindelsen må læse og lave kladder. Send er sat til Spørg altid. Kalenderen er ikke med, for kundeservice bruger den ikke."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Et plugin med alt, vi har, og fuld adgang til det hele. Så kan folk selv vælge."

## Miwas afrunding
Teamets arbejdsgange i én pakke, med så lidt adgang som muligt. Spol nu frem til årets første arbejdsdag. Hvem sørger for, at priserne i de nye tilbud følger med ind i det nye år? Næste gang sørger du for, at pluginet ikke bliver forældet.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Menuen Tilføj, navnene Opret med Claude og Opret et plugin, knappen til at gemme, og hvordan deling virker på Team og Enterprise.
- Kilde til fakta: `specifikationer/claude.md` 5.2 (Anthropics dokumentation om plugins, set 14. december 2026); UI-tjek 14. december 2026 (rapportens række 3.2.4 og `claude-3.2.3-plugin-tilladelser-desktop.jpg`).

---

# Lektion 5.3: Hold det ved lige

- id: claude-5-3
- Modul: 5 · Skills og plugins
- Niveau: 3
- Læringsmål (én sætning): Du kan se, hvad der mangler, for at en skill eller et plugin holdes opdateret, og har tre faste vaner for det.
- Rytme: kort
- Plankrav (abonnement): Alle
- Status: Lektionen nævner ingen knapper. Intet at tjekke i appen.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026
- Måltype: Dømmekraft
- Hjælp: Selv
- Kæde: Plugins

## Miwas indledning
- Med kontekst: Pluginet fra Byg et plugin til teamet virker i dag, {fornavn}. Forestil dig nu, at det er januar. Et tilbud er på vej ud til en kunde. Hvordan kan du se, hvilken prisliste beløbet kommer fra?
- Fallback: Pluginet fra Byg et plugin til teamet virker i dag. Forestil dig nu, at det er januar. Et tilbud er på vej ud til en kunde. Hvordan kan du se, hvilken prisliste beløbet kommer fra?

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En skill kan følge alle sine instruktioner og stadig give et forkert svar. Det sker fx, når den slår en pris op i en prisliste, der er udløbet.

  En skill bygger på jeres regler: priser, tone, frister og procedurer. Regler ændrer sig, men skillen gør ikke, før nogen retter den. Og en gammel pris ser lige så rigtig ud som en ny. Ofte får du først øje på forskellen, når du åbner kilden.

  Aftal derfor, hvem der holder jeres skills og plugins ved lige, og hvornår. Ellers bruger kollegerne en gammel udgave uden at vide det, og kunderne får forkerte priser.

  Tre vaner holder dem opdaterede:

  - **Én person ejer den.** Ejeren retter skillen og svarer på spørgsmål. Står der "alle", står der ingen.
  - **Den tjekkes, når reglerne ændres.** Skriv, hvilke prislister, aftaler og vejledninger skillen bygger på. Kommer der en ny prisliste, en ny toneguide eller nye frister, tjekker ejeren de skills, der bruger dem. Sæt også en fast dato, fx første mandag i hvert kvartal, og kør testopgaverne igen.
  - **Kollegerne ved, hvor de melder fejl.** Én kanal eller én person. Så bliver fejlene rettet ét sted i stedet for at gå i ring.

  Skriv ejer og dato for sidste tjek i beskrivelsen af skillen. Så kan alle se, om den er ny eller gammel.

  Ryd også op i det, ingen bruger længere. Spørg teamet, før I fjerner noget, andre kan være afhængige af.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: hvad mangler
- Hjælp i øvelsen: ingen hints (Hjælp: Selv). Efter to forsøg kan brugeren se hint 3 som løsning.
- Opgave, egen opgave (med pladsholdere): Læs beskrivelsen af skillen nedenfor. Skriv, hvad der mangler, for at den holdes opdateret. Skriv så, hvem der bør eje den skill eller skabelon, I bruger til {opgave_1} hos jer, og hvornår den skal tjekkes. Skriv roller, ikke navne.
- Opgave, egen opgave (fallback): Læs beskrivelsen af skillen nedenfor. Skriv, hvad der mangler, for at den holdes opdateret. Skriv så, hvem der bør eje den skill eller skabelon, I bruger mest hos jer, og hvornår den skal tjekkes. Skriv roller, ikke navne.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Bølgegrøn Kaffe har i januar 2027 fået et tilbud på ekstra lagerplads med 2026-priser. Tilbuddet blev lavet med skillen nedenfor. Hvad er gået galt? Skriv, hvad der mangler, hvem der bør gribe ind, og hvornår I skal tjekke fremover.
- Opgave, rollevariant salg: Læs beskrivelsen nedenfor. Skillen bruges af hele salgsteamet til tilbud. Skriv, hvad der mangler, og hvad det kan koste, hvis en sælger sender et tilbud med de gamle priser.
- Opgave, rollevariant marketing: Skillen nedenfor skriver nyhedsbreve ud fra prislisten og toneguiden. Toneguiden blev skrevet om i december. Skriv, hvad der mangler.
- Opgave, rollevariant økonomi: Skillen nedenfor laver fakturagrundlag ud fra prislisten. Skriv, hvad der mangler.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): "Skill: Tilbud til kunder. Bruges af: alle i salg og kundeservice. Bygger på: Prisliste 2026 og toneguiden. Lavet: februar 2026. Ejer: ingen. Sidst tjekket: ingen dato. I dag er det januar 2027."
- Kriterier:
  1. id: foraeldet | beskrivelse: Peger på, at prislisten er forældet, fordi det er 2027.
  2. id: ejer | beskrivelse: Peger på, at ingen ejer skillen.
  3. id: tjek | beskrivelse: Foreslår, hvornår eller hvordan skillen skal tjekkes fremover, fx når prislisten ændres eller på en fast dato.
- Hint 1: Se på datoerne. Hvad bygger skillen på, og er det stadig rigtigt i dag?
- Hint 2: Der mangler to ting: en, der har ansvaret, og et tidspunkt, hvor skillen bliver set efter.
- Hint 3 (eksempel på god løsning): "Den bygger på Prisliste 2026, men det er 2027, så priserne er forkerte. De tilbud, der er lavet siden årsskiftet, skal tjekkes. Ingen ejer skillen, så ingen har opdaget det. Der mangler en dato for sidste tjek. Salgschefen bør eje den og tjekke den, hver gang der kommer en ny prisliste, og i hvert fald hvert kvartal. Kollegerne skal vide, at fejl meldes til ham."
- Facit (kun lette typer): Der mangler: en opdateret prisliste (2027), en ejer, en dato for sidste tjek og en fast tid for næste tjek. Et godt svar nævner også, hvor kollegerne melder fejl. I marketingvarianten er det toneguiden, der er ændret.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Den skal bare opdateres."

## Miwas afrunding
En ejer, et tjek, når reglerne ændres, og ét sted at melde fejl. Så sniger en gammel pris sig ikke ind i et tilbud i januar. Det var sidste lektion i Skills og plugins. Næste modul handler om at lade Claude løse en hel opgave, og vi går tilbage til ugerne før jul.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet om knapper. Lektionen handler om vaner.
- Kilde til fakta: `specifikationer/claude.md` 5.3. Nordlys-filerne `prisliste-2026.csv` og `prisliste-2027-udkast.csv`. Den redigerede udgave nævner Jonas Bak som salgschef; øvelsen beder om roller, ikke navne.
