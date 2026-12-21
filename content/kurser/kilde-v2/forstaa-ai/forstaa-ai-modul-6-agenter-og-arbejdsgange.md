# Forstå AI · Modul 6: Agenter og arbejdsgange

*Vid, hvornår AI skal arbejde selv, og hvornår den ikke skal.*

Ny udgave 15. december 2026 efter `lektionsskabelon.md`, formatreglerne og pensumkortet. Bygger på de korrekturlæste lektioner i `kilde/forstaa-ai/` og den nye lektion 6.2 fra 14. december 2026. Modulet tæller med i niveau 3. Sprog, historie og øvelser er flettet ind fra den redigerede udgave af 21. december 2026; struktur, id'er, knapnavne, klik selv-trin og videomanuskripter er uændrede.

6.1, 6.3 og 6.4 er kæden "Agenter": Brugeren lærer, hvad en agent gør, i 6.1, vurderer en opgave til en agent i 6.3 og tegner sin egen arbejdsgang i 6.4. 6.2 om skills står alene mellem dem.

| Lektion | Måltype | Hjælp | Format | Rytme | Tid |
| --- | --- | --- | --- | --- | --- |
| 6.1 Forstå, hvad en agent gør | Dømmekraft | Vist | Video → Let øvelse → Quiz | kort | 9 min. |
| 6.2 Forstå, hvad en skill er | Dømmekraft | Vist | Tekst → Let øvelse → Quiz | kort | 7 min. |
| 6.3 Vurdér, om opgaven kræver en agent | Dømmekraft | Støttet | Tekst → Let øvelse → Quiz | kort | 9 min. |
| 6.4 Tegn din egen AI-arbejdsgang | Formulering | Selv | Tekst → Tekstfelt → Quiz | standard | 10 min. |

Bemærk: Modulet bør tages lige før agentmodulet i brugerens værktøjsforløb. Alle fire lektioner er nye og har ikke et godkendt kernemodul bag sig. Pensumkortet siger Tekst for 6.1, men også, at videoen slutter med en teaser, og kæden kræver en video i første lektion. 6.1 har derfor en video. TJEK hos Marco: video eller tekst i 6.1.

Afvigelser og spørgsmål:

1. Flettet 21. december 2026: Indledninger, opgavetekster, rollevarianter, hint 1 og 2 og afrundinger i 6.1–6.4 følger den redigerede udgave, og SE-teksterne i 6.2–6.4 har fået dens historie (Kim og Peter fra kundeservice). Kriterier, materiale, facit og hint 3 er uændrede. Ikke taget med: den redigerede udgaves SE-tekst til 6.1 (lektionen har video, så opsummeringen følger manuskriptet), dens forbehold i 6.2 om, at en skill "kan vælges eller hentes frem, afhængigt af værktøjet" (står fortsat som åbent punkt i noterne), dens eksempel i 6.4 med to kontrolpunkter (quizzen bygger på eksemplet med kontrolpunkt før trin 5), dens hint 3 i 6.4 (bruger skabelon, hvor lektionen nu bruger en skill) og dens afsluttende tilbageblik på "en kop …" fra modul 1.

---

# Lektion 6.1: Forstå, hvad en agent gør

- id: forstaa-ai-6-1
- Modul: 6 · Agenter og arbejdsgange
- Niveau: 3
- Måltype: Dømmekraft
- Hjælp: Vist
- Kæde: Agenter
- Læringsmål (én sætning): Du kan forklare forskellen på en chat, en egen assistent, en planlagt opgave og en agent og vælge den rigtige til en opgave.
- Rytme: kort
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Ny lektion (`core-agent-01`). TJEK: hvad de fire trin hedder i de tre værktøjsforløb. TJEK hos Marco: video, selvom pensumkortet siger Tekst.
- Anslået tid: 9 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Det er mandag morgen, {fornavn}. På dit bord ligger en liste over forsinkede ordrer. Hvad må AI gøre, mens du er på vej på arbejde? Alle taler om agenter, men de fleste mener fire forskellige ting med ordet. Her får du styr på dem, så du kan vælge den rigtige til dit arbejde som {rolle}.
- Fallback: Det er mandag morgen. På dit bord ligger en liste over forsinkede ordrer. Hvad ville du sige, hvis alle kunderne på listen allerede havde fået en mail fra dig? Alle taler om agenter, men de fleste mener fire forskellige ting med ordet. Her får du styr på dem, så du kan vælge den rigtige.
## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): En agent er AI, der får et mål og selv lægger en plan, bruger værktøjer og arbejder i flere trin, til opgaven er løst. Den handler, den skriver ikke bare.

  En agent er til opgaver med flere trin, hvor du ikke vil sidde med hele vejen. Men den er det øverste trin på en stige, og de fleste opgaver kan løses længere nede.

  - **Chat.** Du spørger, AI svarer, og du gør selv resten. God til udkast, idéer og spørgsmål.
  - **Egen assistent.** En chat med faste instruktioner og filer, du har lagt ind én gang. God til den opgave, du løser på samme måde hver uge.
  - **Planlagt opgave.** En prompt, der kører af sig selv på et fast tidspunkt. God til den ugentlige oversigt, fx forsinkede ordrer hver mandag morgen.
  - **Agent.** Du giver et mål. AI lægger selv en plan, bruger værktøjer som mail, filer og nettet og arbejder i flere trin, til opgaven er løst.

  En agent er anderledes på tre måder:

  - **Den planlægger selv.** Du siger hvad, ikke hvordan.
  - **Den handler.** Den kan sende, gemme, flytte og bestille, ikke kun skrive.
  - **Den fortsætter.** Den arbejder videre uden at vente på dig efter hvert trin.

  Det er også derfor, den kan gøre skade. En chat, der tager fejl, giver et dårligt udkast. En agent, der tager fejl, har sendt mailen.

  Ansvaret flytter ikke over til agenten. Det er dig, der satte den i gang, og dig, der står med resultatet.

  Vælg det laveste trin, der løser opgaven.
- Video, titel: Fire trin på stigen
- Video, længde: 1:50
- Video, manuskript:
  1. Animation: En stige med fire trin. Nederst står "Chat". En taleboble med et spørgsmål og en med et svar.
     Speak: "Indtil nu har du skrevet en prompt og fået et svar. Det er en chat. Du spørger, AI svarer, og du gør selv resten. Men der er tre trin mere."
  2. Animation: Andet trin lyser op: "Egen assistent". En mappe med instruktioner og filer lægges fast ved siden af chatten.
     Speak: "Næste trin er en egen assistent. En chat med faste instruktioner og filer, du har lagt ind én gang. God til den opgave, du løser på samme måde hver uge."
  3. Animation: Tredje trin lyser op: "Planlagt opgave". Et ur slår mandag kl. 7, og en oversigt lander i en indbakke.
     Speak: "Så kommer den planlagte opgave. En prompt, der kører af sig selv på et fast tidspunkt. Fx en oversigt hver mandag morgen."
  4. Animation: Øverste trin lyser op: "Agent". Et mål sættes som et flag. En figur tegner selv en rute med flere stop: mail, mappe, globus.
     Speak: "Øverst står agenten. Du giver den et mål. Den lægger selv en plan, bruger værktøjer som mail, filer og nettet og arbejder i flere trin, til opgaven er løst."
  5. Animation: To scener side om side. Til venstre en chat med et dårligt udkast, der krølles sammen. Til højre en agent, hvor en mail allerede flyver ud ad døren.
     Speak: "Det er også derfor, den kan gøre skade. En chat, der tager fejl, giver et dårligt udkast. En agent, der tager fejl, har sendt mailen."
  6. Animation: En snor går fra agenten tilbage til den person, der satte den i gang.
     Speak: "Og ansvaret flytter ikke over til agenten. Det er dig, der satte den i gang."
  7. Animation: En pil peger på det laveste trin, der passer til opgaven.
     Speak: "Derfor er reglen kort: Vælg det laveste trin, der løser opgaven. Nu skal du prøve."
  8. Teaser (8 sek.). Animation: En opgave på et kort står ved foden af stigen og kigger op mod det øverste trin. Et spørgsmålstegn hænger over den.
     Speak: "Senere i modulet starter du her: med en opgave, nogen gerne vil give en agent."

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Her er én opgave og tre måder at løse den på: Kim Lund vil have en oversigt over forsinkede ordrer hver mandag kl. 7, og kun Kim skal have den. Vælg den bedste af de tre løsninger, og begrund dit valg i én sætning. Skriv så, hvilket trin på stigen der passer til {opgave_1}.
- Opgave, egen opgave (fallback): Her er én opgave og tre måder at løse den på: Kim Lund vil have en oversigt over forsinkede ordrer hver mandag kl. 7, og kun Kim skal have den. Vælg den bedste af de tre løsninger, og begrund dit valg i én sætning. Skriv så én opgave fra dit eget arbejde, og hvilket trin på stigen der passer til den.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Som Kim Lund hos Nordlys vil du hver mandag kl. 7 have en oversigt over forsinkede ordrer til kunder som Bølgegrøn Kaffe. Du vil selv vurdere, hvem du skal kontakte. Vælg den bedste af de tre løsninger, og forklar dit valg i én sætning.
- Opgave, rollevariant salg: Hver fredag vil du have en liste over kunder, du ikke har talt med i 30 dage. A: en agent, der selv skriver til dem. B: en planlagt opgave, der sender listen til dig. C: du spørger i chatten, når du husker det. Vælg A, B eller C, og begrund dit valg i én sætning.
- Opgave, rollevariant marketing: Den første i hver måned vil du have tallene for sidste måneds opslag samlet. A: en agent, der også udgiver næste måneds opslag. B: en planlagt opgave, der sender oversigten til dig. C: du spørger i chatten, når du husker det. Vælg A, B eller C, og begrund dit valg i én sætning.
- Opgave, rollevariant økonomi: Hver mandag vil du have en liste over fakturaer, der er forfaldet. A: en agent, der selv sender rykkere. B: en planlagt opgave, der sender listen til dig. C: du spørger i chatten, når du husker det. Vælg A, B eller C, og begrund dit valg i én sætning.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): A: En agent, der hver mandag finder forsinkede ordrer og selv skriver til kunderne. B: En planlagt opgave, der hver mandag kl. 7 sender oversigten til Kim. C: Kim åbner en chat hver mandag og skriver prompten igen.
- Kriterier:
  1. id: valg | beskrivelse: Vælger den planlagte opgave, der sender resultatet til brugeren selv.
  2. id: begrundelse | beskrivelse: Begrunder med, at opgaven gentager sig på et fast tidspunkt, og at intet sendes til andre, uden at et menneske har set det.
  3. id: egen_opgave | beskrivelse: Placerer en egen opgave på et af de fire trin. (Gælder kun varianten med egen opgave.)
- Hint 1: Hvilket trin på stigen er nok til at løse netop denne opgave? Vælg det laveste.
- Hint 2: Opgaven kommer igen hver uge, men oversigten skal kun til Kim. Ingen har bedt AI skrive til kunderne.
- Hint 3 (eksempel på god løsning): "B. Opgaven er den samme hver mandag, så den kan planlægges, og oversigten går kun til Kim. A skriver til kunder, uden at nogen har set det. C virker, men bliver glemt. Hos mig er det ugentlige statusmøde en planlagt opgave, og kundesvar bliver i chatten."
- Facit (kun lette typer): B i alle fire udgaver. A sender eller udgiver noget til andre uden godkendelse. C er en chat, hvor en planlagt opgave er nok.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "A, for agenter er det nyeste."

## Miwas afrunding
Det laveste trin, der løser opgaven. Listen er til dig. Nogle af kunderne skal nok have en mail, og Peter fra kundeservice har tilbudt at hjælpe. Hvordan får I samme fremgangsmåde, når I sidder med hver jeres sag? Næste gang lærer du et greb at kende, der hjælper med det: en skill. Derefter ser du, hvornår en opgave faktisk kræver en agent.
## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvad de fire trin hedder i hvert værktøj. Lektionen og videoen bruger med vilje ingen produktnavne.
- Kilde til fakta: Beskrivelsen af `feat-agent-01` i `content/curriculum.md` (chat, assistent, automation og agent) og de tre værktøjsforløbs agentmoduler.

---

# Lektion 6.2: Forstå, hvad en skill er

- id: forstaa-ai-6-2
- Modul: 6 · Agenter og arbejdsgange
- Niveau: 3
- Måltype: Dømmekraft
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan forklare, hvad en skill er, og vælge mellem faste instruktioner, en skill og en agent til en opgave.
- Rytme: kort
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Ny lektion fra 14. december 2026. TJEK: navnet "færdighed" i Copilot (oplyst af Nicholas, ikke set i en konto), og om AI selv finder en skill frem i alle tre værktøjer.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Hvis en kollega skulle overtage {opgave_1} i morgen, {fornavn}, hvad ville du så vise først? Hos Nordlys har Peter fra kundeservice set Kims færdige mail. Nu vil han vide, hvordan Kim nåede frem til den. Den måde kan du gemme, så AI gør det ens hver gang, og så dine kolleger kan bruge den.
- Fallback: Peter fra kundeservice skal overtage nogle af Kims klagesvar. Han har set den færdige mail. Nu vil han vide, hvordan Kim nåede frem til den. Den måde kan du gemme, så AI gør det ens hver gang, og så dine kolleger kan bruge den.
## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): I modul 2 gemte du en prompt som skabelon. Peter har også brug for at vide, hvad han skal undersøge, inden han skriver. Det er en skill til.

  En skill er en gemt arbejdsgang. Den fortæller AI, hvordan en bestemt slags opgave skal løses hos jer, trin for trin og med samme resultat hver gang.

  En skill er til de opgaver, du løser igen og igen, og som skal se ens ud, uanset hvem der løser dem. I ChatGPT og Claude hedder det en skill. I Copilot hedder det en færdighed. Det er det samme.

  En skill indeholder fire ting:

  - **Hvornår den skal bruges.** "Når jeg skal svare på en klage fra en erhvervskunde."
  - **Hvad den skal have.** "Kundens besked og ordrenummeret."
  - **Hvilke trin den skal tage.** "Beklag. Forklar årsagen kort. Sig, hvad vi gør nu."
  - **Hvordan resultatet skal se ud.** "Højst 150 ord, høflig tone, ingen fagord."

  Den ligner tre ting, du kender, men er ikke det samme:

  - **Faste instruktioner** gælder alt, du laver. En skill gælder én slags opgave.
  - **En skabelon** er en prompt, du selv finder frem og udfylder. En skill finder AI selv frem, når opgaven passer.
  - **En agent** handler selv i flere trin. En skill er opskriften. En agent kan bruge en skill, ligesom du kan.

  Lav en skill, når du har løst opgaven mindst tre gange på samme måde, og resultatet skal se ens ud hver gang.

  Skriv aldrig kundenavne eller andet fortroligt ind i en skill. Den kan blive delt.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: vælg den bedste
- Opgave, egen opgave (med pladsholdere): Hos Nordlys vil alle i kundeservice følge samme fremgangsmåde, når de svarer på klager. Her er tre måder at løse det på. Vælg den bedste, og skriv én sætning om hvorfor. Skriv så, om {opgave_1} egner sig til en skill, og hvorfor.
- Opgave, egen opgave (fallback): Hos Nordlys vil alle i kundeservice følge samme fremgangsmåde, når de svarer på klager. Her er tre måder at løse det på. Vælg den bedste, og skriv én sætning om hvorfor. Skriv så én opgave fra dit eget arbejde, der egner sig til en skill.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Alle i kundeservice hos Nordlys skal svare på klager som den fra Bølgegrøn Kaffe efter samme fremgangsmåde. Vælg den bedste af de tre løsninger, og skriv én sætning om hvorfor.
- Opgave, rollevariant salg: Alle sælgere skal skrive opfølgning efter et kundemøde i samme opstilling. A: Hver sælger skriver det ind i sine faste instruktioner. B: En skill, alle deler. C: En agent, der selv sender opfølgningen til kunden. Vælg A, B eller C, og begrund dit valg i én sætning.
- Opgave, rollevariant marketing: Alle opslag på LinkedIn skal følge toneguiden og have samme opbygning. A: Hver medarbejder skriver det ind i sine faste instruktioner. B: En skill, alle deler. C: En agent, der selv udgiver opslagene. Vælg A, B eller C, og begrund dit valg i én sætning.
- Opgave, rollevariant økonomi: Kommentarerne til månedsrapporten skal have samme opstilling hver måned. A: Du skriver det ind i dine faste instruktioner. B: En skill, afdelingen deler. C: En agent, der selv sender rapporten til direktøren. Vælg A, B eller C, og begrund dit valg i én sætning.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): A: Hver medarbejder skriver reglerne for klagesvar ind i sine faste instruktioner. B: Teamet laver én skill til klagesvar og deler den. C: En agent læser klagerne og svarer kunderne selv.
- Kriterier:
  1. id: valg | beskrivelse: Vælger den delte skill.
  2. id: begrundelse | beskrivelse: Begrunder med, at opgaven gentager sig og skal løses ens af flere, eller med, at faste instruktioner gælder alt, og at en agent handler uden et menneske.
  3. id: egen_opgave | beskrivelse: Nævner en opgave fra eget arbejde, der gentager sig og skal give samme resultat hver gang. (Gælder kun varianten med egen opgave.)
- Hint 1: Hvilken af løsningerne gælder netop denne ene slags opgave og kan deles mellem kollegerne?
- Hint 2: Faste instruktioner påvirker alt, medarbejderen laver. Agenten går et skridt videre og svarer selv kunderne, uden at nogen har set svaret. Er det det, teamet har brug for?
- Hint 3 (eksempel på god løsning): "B. Klagesvar er én slags opgave, der skal løses ens af alle, og en skill kan deles. A blander klagereglerne ind i alt andet, og hver medarbejder får sin egen udgave. C sender svar, ingen har set. Hos mig egner den ugentlige leveringsstatus sig: samme trin og samme opstilling hver gang."
- Facit (kun lette typer): B i alle fire udgaver. A gælder alt, medarbejderen laver, og giver lige så mange udgaver, som der er medarbejdere. C handler over for andre uden godkendelse.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "C, for så sparer vi mest tid."

## Miwas afrunding
En skill er opskriften, og du bestemmer stadig, hvornår den bruges. Nu kan Peter få hjælp til klagesvaret. En kollega foreslår, at en agent også sender det. Næste gang ser du, hvad du skal vide, før du siger ja til det.
## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnene. Skill i ChatGPT og Claude, færdighed i Copilot på dansk (oplyst af Nicholas 14. december 2026, ikke set i en konto). Om AI selv finder en skill frem, eller brugeren skal vælge den, kan skifte fra værktøj til værktøj: TJEK.
- Kilde til fakta: ChatGPT-forløbets lektion "Gem en arbejdsgang som en skill" (de fire ting og reglen om tre gange), tjekket hos OpenAI i november 2026. Copilot-specifikationen bruger også "færdighed". I værktøjsforløbene hedder lektionerne "Byg din første skill" (ChatGPT 2.5 og Claude 2.4) og "Brug en færdighed" (Copilot 2.4).

---

# Lektion 6.3: Vurdér, om opgaven kræver en agent

- id: forstaa-ai-6-3
- Modul: 6 · Agenter og arbejdsgange
- Niveau: 3
- Måltype: Dømmekraft
- Hjælp: Støttet
- Kæde: Agenter
- Læringsmål (én sætning): Du kan vurdere, om en opgave egner sig til en agent, og sætte grænser og godkendelsespunkter, før den går i gang.
- Rytme: kort
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Ny lektion (`core-agent-01`), tilføjet efter Nicholas' ønske om stof om, hvornår det giver mening at bygge en agent. Ingen TJEK.
- Anslået tid: 9 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Husker du stigen fra Forstå, hvad en agent gør, {fornavn}? Chat, egen assistent, planlagt opgave og agent. Forestil dig, at du har sat en agent til {opgave_1}. Hvor langt må den komme, før du vil se, hvad den har lavet? Her får du tre spørgsmål, der afgør, om opgaven egner sig, og tre ting, en agent altid skal have med.
- Fallback: Husker du stigen fra Forstå, hvad en agent gør? Chat, egen assistent, planlagt opgave og agent. Forestil dig, at en agent har læst kundens klage og skrevet et svar. Må den også trykke på send? Her får du tre spørgsmål, der afgør, om en opgave egner sig til en agent, og tre ting, en agent altid skal have med.
- Stillbillede: Stigen med de fire trin fra trin 4 i videoen i 6.1.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En oversigt, der tager fem minutter at lave, er ingen hjælp, hvis du bruger et kvarter på at rette den. At vurdere en opgave til en agent er at afgøre, om agenten sparer dig mere tid, end det koster at holde øje med den. Og at sætte rammerne, før den går i gang.

  Stil tre spørgsmål:

  - **Har opgaven flere trin?** Find, sammenlign, skriv, gem. Er der kun ét trin, er en prompt nok.
  - **Kan du tjekke resultatet?** Du skal kunne se, hvad agenten gjorde, og om det er rigtigt.
  - **Hvad koster en fejl?** En forkert oversigt til dig selv koster fem minutter. En forkert mail til 200 kunder kan ikke kaldes tilbage.

  Lad være med at bygge en agent, når:

  - **Opgaven sker sjældent.** Det tager længere tid at sætte op, end det sparer.
  - **Den kræver dømmekraft hver gang.** Klager, forhandlinger og alt, der handler om mennesker. En agent kan samle oplysningerne, men afgørelsen bliver hos dig.
  - **Du ikke kan forklare trinnene.** Kan du ikke beskrive opgaven for en vikar, kan du ikke beskrive den for en agent.

  Giv altid agenten tre ting:

  - **Et mål og en slutning.** Hvad skal være færdigt, og hvornår stopper den?
  - **Grænser.** Hvad må den læse, og hvad må den ændre? Giv så lidt adgang som muligt: læseadgang før skriveadgang, én mappe før hele drevet.
  - **Et sted, hvor den spørger.** Alt, der sendes til andre, koster penge eller ikke kan fortrydes, skal forbi dig først.

  Start med, at agenten kun laver udkast. Prøv den på en sag, du selv har løst, og se, om den stoppede det rigtige sted. Giv den mere frihed, når du har set den arbejde.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: hvad mangler
- Hints vises: Støttet. Hint 1 først efter 2 forsøg, derefter hint 2 og løsningen.
- Opgave, egen opgave (med pladsholdere): Læs opgaven til agenten nedenfor. Skriv, hvad der mangler, før den må gå i gang. Vurdér derefter, om {opgave_1} egner sig til en agent, og svar på de tre spørgsmål. Gem dit svar: Du bruger opgaven igen i næste lektion.
- Opgave, egen opgave (fallback): Læs opgaven til agenten nedenfor. Skriv, hvad der mangler, før den må gå i gang. Vælg derefter én opgave fra dit eget arbejde, og svar på de tre spørgsmål: Har den flere trin, kan resultatet tjekkes, og hvad koster en fejl? Gem dit svar: Du bruger opgaven igen i næste lektion.
- Opgave, eksempel-case (Bølgegrøn Kaffe): En kollega hos Nordlys vil have en agent til at svare på alle klager, også den fra Bølgegrøn Kaffe. Læs opgaven nedenfor, og skriv, hvad der mangler, før agenten må gå i gang.
- Opgave, rollevariant salg: Opgaven til agenten er: "Gennemgå CRM hver uge, og send et tilbud med rabat til alle kunder, der ikke har bestilt i 60 dage." Skriv, hvad der mangler.
- Opgave, rollevariant marketing: Opgaven til agenten er: "Skriv og udgiv tre opslag om ugen på LinkedIn ud fra vores nyheder." Skriv, hvad der mangler.
- Opgave, rollevariant økonomi: Opgaven til agenten er: "Gennemgå alle forfaldne fakturaer, og send rykkere med gebyr til kunderne." Skriv, hvad der mangler.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Opgave, der vises: "Læs alle klager i indbakken, og svar kunderne. Du har adgang til mail, CRM og prislisten. Giv kompensation, hvis det er rimeligt."
- Kriterier:
  1. id: godkendelse | beskrivelse: Peger på, at intet må sendes til kunder, og at ingen kompensation må gives, uden at et menneske har godkendt det.
  2. id: graenser | beskrivelse: Peger på, at adgangen er for bred, eller at der ikke står, hvad agenten må ændre.
  3. id: slutning_eller_egnethed | beskrivelse: Peger på, at mål og slutning mangler, eller at klager kræver dømmekraft og ikke egner sig til en agent, der handler selv.
  4. id: egen_vurdering | beskrivelse: Svarer på de tre spørgsmål for en egen opgave. (Gælder kun varianten med egen opgave.)
- Hint 1: Hvilke af agentens handlinger kan du ikke fortryde?
- Hint 2: Den må sende mails og give kompensation uden at spørge. Hvem skal afgøre, om kompensation er "rimelig", og hvornår må et svar sendes til kunden?
- Hint 3 (eksempel på god løsning): "Der mangler et sted, hvor den spørger: Den må ikke sende svar eller give kompensation, før jeg har godkendt det. Adgangen er for bred: Den skal kun læse mail og prisliste, ikke ændre i CRM. 'Rimeligt' er en beslutning om penge, og den skal et menneske træffe. Agenten bør lave udkast og en liste, ikke svare selv. Min egen opgave: ugentlig leveringsstatus. Flere trin: ja. Kan tjekkes: ja, mod ordresystemet. Fejl: billig, den går kun til mig. Den egner sig."
- Facit (kun lette typer): Der mangler: godkendelse, før noget sendes eller loves; snævrere adgang (læse, ikke skrive); mål og slutning; og beslutningen om kompensation hører til hos et menneske. I rollevarianterne er det samme mønster: Agenten sender tilbud, opslag eller rykkere til andre uden godkendelse, og rabat og gebyr er beslutninger om penge.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Der mangler, at den skal skrive høfligt."

## Miwas afrunding
Du har sat en grænse for, hvor langt agenten må gå. Næste gang tager du den opgave, du lige har vurderet, og tegner hele arbejdsgangen omkring den selv. Måske er der trin, du helst vil klare helt selv.
## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet om knapper. Hvordan man giver adgang og sætter godkendelser op, står i værktøjsforløbene.
- Kilde til fakta: Beskrivelsen af `feat-agent-01` og `feat-connect-01` i `content/curriculum.md` (flere trin, lav risiko, kan kontrolleres; mindst mulig adgang). De tre spørgsmål er vores egen formulering.
- Ændret 15. december 2026: Rytmen er "kort" (tekst og en let øvelse), fordi pensumkortet siger Tekst → Let øvelse. Øvelsen er den samme.

---

# Lektion 6.4: Tegn din egen AI-arbejdsgang

- id: forstaa-ai-6-4
- Modul: 6 · Agenter og arbejdsgange
- Niveau: 3
- Måltype: Formulering
- Hjælp: Selv
- Kæde: Agenter
- Læringsmål (én sætning): Du kan dele en opgave, du selv gentager, op i trin, vælge det rigtige greb til hvert trin og sætte et kontrolpunkt.
- Rytme: standard
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-workflow-01`, som er planlagt i repoet, men ikke skrevet. TJEK: at listen med de syv greb passer med navnene i de tre værktøjsforløb.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Husker du de tre spørgsmål fra Vurdér, om opgaven kræver en agent, {fornavn}? Flere trin, kan det tjekkes, og hvad koster en fejl. Sidste lektion i forløbet: Du tager {opgave_1}, eller den opgave, du vurderede sidst, og deler den op, så du kan se, hvor AI hjælper, og hvor du selv skal være med. Hvad sætter arbejdet i gang? En mail, et møde eller en fast dag i kalenderen? Du klarer den selv i dag.
- Fallback: Husker du de tre spørgsmål fra Vurdér, om opgaven kræver en agent? Flere trin, kan det tjekkes, og hvad koster en fejl. Sidste lektion i forløbet: Du tager den opgave, du vurderede sidst, eller en anden, du gentager hver uge, og deler den op, så du kan se, hvor AI hjælper, og hvor du selv skal være med. Tænk, at du skal vise en kollega, hvordan du kommer fra den første mail til et svar, du vil sende. Du klarer den selv i dag.
## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Du får en mail, finder en ordre, undersøger forsinkelsen, vælger et svar og sender det. Tilsammen er de små handlinger en arbejdsgang. En AI-arbejdsgang er en opgave, du har delt op i trin, med det rigtige greb til hvert trin. Nogle trin klarer AI, andre klarer du selv.

  De fleste opgaver består af flere trin, og AI er ikke lige god til dem alle. Del opgaven op, før du vælger værktøj.

  Gør tre ting:

  - **Skriv trinnene ned.** Fra opgaven lander hos dig, til den er afleveret. Fire til syv trin er nok.
  - **Vælg et greb til hvert trin.** Se listen nedenfor.
  - **Sæt et kontrolpunkt.** Hvor ser du resultatet, før det går videre?

  Du har mødt alle syv greb undervejs:

  - **Ingen AI.** Beslutninger, samtaler og alt, du ikke kan tjekke.
  - **Prompt.** Et udkast eller et svar, du skal bruge én gang.
  - **Skabelon.** En prompt, du bruger igen med nye oplysninger.
  - **Egen assistent.** Faste instruktioner og filer til en opgave, du løser ofte.
  - **Skill.** En gemt arbejdsgang, der giver samme resultat hver gang, og som kan deles.
  - **Planlagt opgave.** Det, der skal ske på et fast tidspunkt.
  - **Agent.** Flere trin i træk, med grænser og godkendelse.

  Et eksempel, ugens kundestatus: 1) Hent tallene: planlagt opgave. 2) Find afvigelser: prompt, der viser beregningen. 3) Vurdér, hvad der skal gøres: ingen AI. 4) Skriv statusmailen: skabelon. 5) Læs igennem og send: ingen AI. Kontrolpunktet ligger før trin 5.

  Start med ét trin. Når det virker tre uger i træk, tager du det næste.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hints vises: Selv. Ingen hints. Hint 1–3 nedenfor bruges kun til bedømmelse og testsæt.
- Opgave, egen opgave (med pladsholdere): Tag den opgave, du vurderede i sidste lektion, eller {opgave_1}. Skriv mindst fire trin ned. Vælg et greb til hvert trin, og lad mindst ét være uden AI. Sæt mindst ét kontrolpunkt: Hvor skal et menneske se resultatet, før det går videre? Bed AI udfordre din plan: Hvor er risikoen størst? Ret planen mindst én gang. Skriv ikke navne eller kundedata.
- Opgave, egen opgave (fallback): Tag den opgave, du vurderede i sidste lektion, eller en anden, du gentager hver uge. Skriv mindst fire trin ned. Vælg et greb til hvert trin, og lad mindst ét være uden AI. Sæt mindst ét kontrolpunkt: Hvor skal et menneske se resultatet, før det går videre? Bed AI udfordre din plan: Hvor er risikoen størst? Ret planen mindst én gang. Skriv ikke navne eller kundedata.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Du er Kim Lund hos Nordlys. Tegn arbejdsgangen fra det øjeblik, klagen fra Bølgegrøn Kaffe lander i indbakken, til kunden har fået svar. Skriv mindst fire trin. Vælg et greb til hvert trin, og lad mindst ét være uden AI. Sæt mindst ét kontrolpunkt. Bed AI udfordre planen, og ret den mindst én gang.
- Opgave, rollevariant salg: Tegn arbejdsgangen fra et kundemøde er slut, til CRM er opdateret, og opfølgningen er sendt. Skriv mindst fire trin. Vælg et greb til hvert trin, og lad mindst ét være uden AI. Sæt mindst ét kontrolpunkt. Bed AI udfordre planen, og ret den mindst én gang.
- Opgave, rollevariant marketing: Tegn arbejdsgangen for en uges opslag, fra idé til udgivelse. Skriv mindst fire trin. Vælg et greb til hvert trin, og lad mindst ét være uden AI. Sæt mindst ét kontrolpunkt. Bed AI udfordre planen, og ret den mindst én gang.
- Opgave, rollevariant økonomi: Tegn arbejdsgangen for månedsafslutningen, fra tallene er bogført, til rapporten ligger hos direktøren. Skriv mindst fire trin. Vælg et greb til hvert trin, og lad mindst ét være uden AI. Sæt mindst ét kontrolpunkt. Bed AI udfordre planen, og ret den mindst én gang.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen filer. Listen med de syv greb vises ved siden af skrivefeltet. Brugerens svar fra 6.3 vises over skrivefeltet, hvis det findes.
- Kriterier:
  1. id: trin | beskrivelse: Deler opgaven op i mindst fire trin.
  2. id: greb | beskrivelse: Vælger et greb til hvert trin, og mindst ét trin er uden AI.
  3. id: kontrolpunkt | beskrivelse: Sætter mindst ét sted, hvor et menneske ser resultatet, før det går videre.
  4. id: rettet | beskrivelse: Retter planen mindst én gang efter AI's indvendinger.
- Hint 1: Begynd med at skrive, hvad du gør i dag, i den rækkefølge, du gør det, uden at tænke på AI endnu.
- Hint 2: Hvor ville en fejl være dyrest? Dér skal kontrolpunktet ligge, og det trin skal du nok selv stå for.
- Hint 3 (eksempel på god løsning): "Opgave: svar på en kundeklage. 1) Læs klagen og find ordren: ingen AI. 2) Tjek, hvad der er sket: prompt med ordredata, uden kundens navn. 3) Beslut, om der skal gives kompensation: ingen AI, min leder beslutter. 4) Skriv svaret: skill til klagesvar. 5) Læs igennem og send: ingen AI. Kontrolpunkt før trin 5. Hvor er risikoen størst?" Derefter: "Du har ret i, at trin 2 kan give forkerte datoer. Jeg tilføjer, at jeg tjekker datoen mod ordresystemet, før jeg går til trin 3."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Jeg vil bruge en agent til det hele."

## Miwas afrunding
Det er din arbejdsgang, og du tegnede den selv. Nu ved du, hvor AI hører hjemme i den: Et godt gæt kan give dig en fin første sætning til en kunde, men leveringstiden skal du stadig finde i ordren. Fortsæt i forløbet for det værktøj, du bruger, og byg det første trin, du har valgt at få hjælp til.
## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet om knapper. Listen med greb skal passe med navnene i de tre værktøjsforløb.
- Kilde til fakta: Beskrivelsen af `core-workflow-01` i `content/curriculum.md`. Grebet "Skill" er tilføjet 14. december 2026 sammen med lektion 6.2. Repoet kræver, at brugerens tekst her er uden person- og kundedata og slettes efter 30 dage; det skal platformen stadig sørge for.
