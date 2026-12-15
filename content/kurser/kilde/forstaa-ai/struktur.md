# Forstå AI: struktur og indhold pr. modul

Udkast til godkendelse, 8. december 2026. Alle 17 lektioner er skrevet som første udkast i den nye lektionsform, se `forstaa-ai-modul-1` til `-6`. Kolonnen "Status" i tabellerne nedenfor viser, hvad lektionen bygger på, ikke om den er skrevet.

Forstå AI er det fælles forløb, som alle tager, uanset om de bruger ChatGPT, Claude eller Copilot. Det nævner ikke knapper og menuer. Alt, der er fælles for værktøjerne, ligger her: hvad en sprogmodel er, prompts, faktatjek, data og regler, og hvornår en agent giver mening.

Forløbet har samme skelet som de tre værktøjsforløb: korte modulnavne, lektioner på ca. 10 minutter efter lektionsskabelonen og sproget fra Mindforward sprogguide.

## Overblik

| Niveau | Modul | Undertitel | Lektioner |
| --- | --- | --- | --- |
| 1 | 1 · Sprogmodeller | Forstå, hvad du taler med, og hvad den er god til. | 3 |
| 1 | 2 · Prompts | Få et godt svar første gang, og et bedre anden gang. | 3 |
| 1 | 3 · Faktatjek | Find fejlene, før andre gør. | 2 |
| 1 | 4 · Data og regler | Vid, hvad du må, og hvem der har ansvaret. | 4 |
| 1 | 5 · Hverdagsopgaver | Mails og møder, som alle har. | 2 |
| 3 | 6 · Agenter og arbejdsgange | Vid, hvornår AI skal arbejde selv, og hvornår den ikke skal. | 3 |

Forløbet er 6 moduler og 17 lektioner, ca. 2½ time.

**Lektionerne tilpasser sig brugerens rolle.** Miwas tekster bruger rollen og brugerens egne opgaver. Hver øvelse har desuden et eksempel for salg, marketing og økonomi, som vises i stedet for sagen om Bølgegrøn Kaffe, når brugeren har valgt en af de tre roller.

**Hvor stoffet kommer fra:** 9 lektioner bygger på de ni kernemoduler, der allerede ligger i repoet og er godkendt. 4 bygger på moduler, der er planlagt i `content/curriculum.md`, men ikke skrevet. 4 er nye.

## Holdt op mod de bedste kurser

Seks kurser er gennemgået 8. december 2026. For fem af dem er modullisten åbnet og læst.

| Kursus | Udbyder | Størrelse | Opbygning | Læst |
| --- | --- | --- | --- | --- |
| AI for Everyone | DeepLearning.AI på Coursera | 4,8 af 53.460; 7 timer | Hvad AI er, og hvad den ikke kan → AI-projekter → AI i virksomheden → AI og samfundet | Hele listen |
| Generative AI for Everyone | DeepLearning.AI på Coursera | 4,8 af 5.416; 6 timer | Hvordan det virker, prompts, hvad modellen ikke kan → projekter → arbejde og samfund, ansvarlig AI | Hele listen |
| Google AI Essentials | Google på Coursera | 5 moduler, under 5 timer | Introduktion → produktivitet → prompting → ansvarlig brug → hold dig opdateret | Kun modultitler |
| AI Fluency: Framework & Foundations | Anthropic | 12 lektioner, 3–4 timer, gratis | Fire evner: vælg, hvad AI skal lave; beskriv opgaven; vurdér svaret; tag ansvaret | Oversigt og afslutning |
| AI Literacy in the Workplace | BSI på Coursera | 3 moduler, 2 timer | AI på arbejdet → prompts → ansvarlig brug: etik, skævheder, data | Kun omtale |
| Elements of AI | Helsinki Universitet | Gratis, tekst og opgaver | Grundbegreber, hvad AI kan og ikke kan, samfund | Kun omtale |

### Fire mønstre, og hvad de betyder for os

| Mønster i kurserne | Hos os |
| --- | --- |
| Alle begynder med, hvad AI er, og hvad den ikke kan. Ingen begynder med prompts | Modul 1 kommer før modul 2 |
| Anthropics fire evner er den bedste opskrift på, hvad en bruger skal kunne: vælge opgaven, beskrive den, vurdere svaret og tage ansvaret | Vores moduler følger samme rækkefølge: 1 (vælg), 2 (beskriv), 3 (vurdér), 4 (ansvar) |
| "Hvad AI ikke kan" og "hvilke opgaver egner sig" er faste lektioner hos både Ng og Anthropic | Manglede. Ny lektion 1.2 |
| Ansvarlig brug er et helt modul hos Google, BSI og Ng | Modul 4 har fire lektioner og er det største |

### Tre ting, kurserne gør, som vi ikke gør

- **De bruger en uge på AI og samfundet:** job, skævheder, udviklingslande. Vi har én lektion om ansvar og AI-forordningen. Resten hører ikke hjemme i et forløb om at bruge AI på arbejdet.
- **De forklarer teknikken bag:** maskinlæring, neurale net, finjustering. Vi forklarer kun det, der ændrer, hvordan man bruger værktøjet.
- **Google slutter med "hold dig opdateret".** Hos os er det Månedens nyheder, ikke en lektion.

### To ting, vi gør, som kurserne ikke gør

- **Dansk lov og dansk hverdag:** GDPR, AI-forordningens artikel 4 og virksomhedens egen AI-politik er egne lektioner. De to største kurser er amerikanske og har det ikke med.
- **Agenter som fælles stof.** Kun Ng har det med, og kun som frivilligt tillæg. Hos os er det et modul, fordi alle tre værktøjsforløb slutter med agenter.

## Modul 1 · Sprogmodeller (niveau 1)

*Forstå, hvad du taler med, og hvad den er god til.*

| # | Lektion | Det lærer man | Øvelse | Bygger på | Status |
| --- | --- | --- | --- | --- | --- |
| 1.1 | Forstå, hvad en sprogmodel gør | Modellen forudsiger tekst og slår ikke op i en database; fire svagheder: den finder på, regner forkert, har forældet viden og lyder sikker; forskellen på en model med og uden adgang til nettet og dine filer | Fri opgave: stil det samme spørgsmål to gange, og beskriv, hvad der ændrede sig | `core-llm-01` | Findes i gammel form |
| 1.2 | Vælg opgaver, AI er god til | Tre slags opgaver: dem, AI løser godt alene; dem, I løser sammen; dem, du skal løse selv. Hvad der afgør det: kan svaret tjekkes, hvad koster en fejl, og kræver det viden, AI ikke har | Vælg den bedste: tre opgaver fra en arbejdsuge, hvilken skal AI have | Ny | Ikke skrevet |
| 1.3 | Vælg det værktøj, der passer dig | ChatGPT, Claude og Copilot kan det samme i grundtræk; det, der afgør valget, er, hvad jeres virksomhed har godkendt, og hvor jeres filer ligger; hvorfor privat konto og arbejdskonto ikke er det samme | Vælg den bedste: tre kolleger, tre situationer, tre værktøjer | Ny | Ikke skrevet. TJEK ved hver udgivelse |

Lektion 1.3 sender brugeren videre til det rigtige værktøjsforløb.

## Modul 2 · Prompts (niveau 1)

*Få et godt svar første gang, og et bedre anden gang.*

| # | Lektion | Det lærer man | Øvelse | Bygger på | Status |
| --- | --- | --- | --- | --- | --- |
| 2.1 | Skriv din første gode prompt | Fem ting, en prompt skal have: opgave, kontekst, modtager, format og grænser. Microsofts fire led (mål, kontekst, kilde, forventning) vises som et andet navn for det samme | Fri opgave: skriv prompten til en opgave fra din egen uge | `core-prompt-01` | Findes i gammel form |
| 2.2 | Gør et middelmådigt svar godt | Ret svaret med en opfølgning i stedet for at starte forfra; bed om kortere, længere, en anden tone eller tre alternativer; hvornår en ny samtale er bedre end en lang | Fri opgave: gør et udkast bedre med to opfølgninger | `core-prompt-02` | Findes i gammel form |
| 2.3 | Gem dine bedste prompts som skabeloner | Gør en god prompt til en skabelon med pladsholdere; del den uden kundenavne og priser; hold et lille bibliotek ved lige | Ret prompten: en prompt med en konkret kundepris skal blive til en skabelon | `core-prompt-03` | Planlagt i repoet, ikke skrevet |

## Modul 3 · Faktatjek (niveau 1)

*Find fejlene, før andre gør.*

| # | Lektion | Det lærer man | Øvelse | Bygger på | Status |
| --- | --- | --- | --- | --- | --- |
| 3.1 | Find fejlene i et AI-svar | Opfundne tal, kilder og løfter; tre vaner: tjek kilden, tjek tallet, og spørg "hvad ved du ikke?"; få AI til selv at markere, hvor den er usikker | Fri opgave: bed om et svar med kilder og markeret usikkerhed, og tjek én kilde | `core-fact-01` | Findes i gammel form |
| 3.2 | Tjek arbejdet, før du sender | En fast tjekliste, før noget forlader dig; få AI til at gennemgå sit eget udkast mod dine krav; hvornår du skal sige, at AI har været med | Hvad mangler: en gennemgang af et tilbud, der kun tjekker sproget | `core-quality-01` | Planlagt i repoet, ikke skrevet |

## Modul 4 · Data og regler (niveau 1)

*Vid, hvad du må, og hvem der har ansvaret.*

| # | Lektion | Det lærer man | Øvelse | Bygger på | Status |
| --- | --- | --- | --- | --- | --- |
| 4.1 | Vurdér, hvad du må indsætte | Grøn, gul og rød: offentligt, internt og persondata eller fortroligt; sådan fjerner du navne og numre, før du indsætter; brug det godkendte værktøj, ikke din private app | Ret prompten: en kundemail med navn, adresse og ordrenummer skal kunne bruges | `core-data-01` | Findes i gammel form |
| 4.2 | Find svaret i jeres AI-politik | Find svaret på "må jeg?" i en AI-politik; hvem du spørger, når den ikke svarer; hvorfor den findes | Fri opgave: stil et "må jeg?"-spørgsmål til Nordlys' AI-politik, og find afsnittet, der svarer | `core-policy-01` | Findes i gammel form |
| 4.3 | Kend dit ansvar efter AI-forordningen | Hvad artikel 4 handler om; hvor et menneske altid skal træffe beslutningen; hvornår AI-indhold skal mærkes | Vælg den bedste: tre anvendelser, kun én må køre uden et menneske | `core-aiact-01` | Findes i gammel form. Juridisk gennemgået i den gamle form |
| 4.4 | Brug AI-billeder uden at bryde ophavsretten | Skriv en billedprompt til internt brug; hvad du ikke må: genkendelige personer, andres varemærker, "i stil med" en nulevende kunstner | Hvad mangler: en billedprompt til en intern nyhedsmail | `core-image-01` | Planlagt i repoet, ikke skrevet. Skal til jurist |

Sprogreglen fra repoet gælder stadig i 4.3: aldrig "certificeringskrav", "påkrævet niveau" eller bøder.

## Modul 5 · Hverdagsopgaver (niveau 1)

*Mails og møder, som alle har.*

| # | Lektion | Det lærer man | Øvelse | Bygger på | Status |
| --- | --- | --- | --- | --- | --- |
| 5.1 | Skriv mails i den rigtige tone | Få et udkast i rigtig tone første gang; gør din egen tekst kortere og klarere; tjek altid navne, datoer og løfter | Fri opgave: svar på en reklamation, eller på en mail fra din egen indbakke uden persondata | `core-mail-01` | Findes i gammel form |
| 5.2 | Lav et referat, der kan bruges | Beslutninger, opgaver med ansvarlig og frist, åbne spørgsmål; fang referatet, der lægger ord i munden på folk; sig det, før du optager et møde | Fri opgave: lav referatet ud fra rå noter fra et driftsmøde | `core-meeting-01` | Findes i gammel form |

Filer, regneark og rapporter er ikke med her. De ligger i værktøjsforløbene, hvor de kan øves i det rigtige værktøj.

## Modul 6 · Agenter og arbejdsgange (niveau 3)

*Vid, hvornår AI skal arbejde selv, og hvornår den ikke skal.*

| # | Lektion | Det lærer man | Øvelse | Bygger på | Status |
| --- | --- | --- | --- | --- | --- |
| 6.1 | Forstå, hvad en agent gør | Forskellen på chat, egen assistent, planlagt opgave og agent; en agent planlægger selv, bruger værktøjer og handler i flere trin; hvad der kan gå galt, og hvem der har ansvaret | Vælg den bedste: fire opgaver, fire måder at løse dem på | Ny (`core-agent-01`) | Ikke skrevet |
| 6.2 | Vurdér, om opgaven kræver en agent | Tre spørgsmål: har opgaven flere trin, kan resultatet tjekkes, og hvad koster en fejl. Hvornår du ikke skal bygge en agent. Grænser og steder, hvor et menneske skal godkende | Hvad mangler: en agent, der må sende mails til kunder uden grænser | Ny (`core-agent-01`) | Ikke skrevet |
| 6.3 | Tegn din egen AI-arbejdsgang | Del en opgave, du selv gentager, op i trin; vælg det rette greb til hvert trin: prompt, skabelon, assistent, planlagt opgave, agent eller ingen AI; sæt et kontrolpunkt | Fri opgave: beskriv din egen arbejdsgang uden person- og kundedata | `core-workflow-01` | Planlagt i repoet, ikke skrevet |

Modul 6 afløser det ene modul om agenter på ca. 15 minutter, som stod i Claude-strukturen. Det er nu to lektioner (6.1 og 6.2). Repoets planlagte `feat-agent-01` dækker samme stof og bør lægges sammen med dem.

## Det er ikke med

| Emne | Hvor det går hen | Hvorfor |
| --- | --- | --- |
| Knapper, menuer, abonnementer og licenser | Værktøjsforløbene | Forskelligt fra værktøj til værktøj |
| Filer, regneark, rapporter, research | Værktøjsforløbene | Skal øves i det rigtige værktøj |
| Hukommelse, projekter, forbindelser, planlagte opgaver | Værktøjsforløbene | Samme begreb, forskellig knap |
| AI og samfundet, job, teknikken bag | Ikke med | Ændrer ikke, hvordan man bruger AI på arbejdet |
| Egne forløb for salg, marketing og økonomi | Ikke med | Rollen tilpasser lektionerne i stedet. Se `rolleforloeb/struktur.md` |

## Åbne spørgsmål

1. **Skal de ni godkendte kernemoduler skrives om til den nye lektionsform?** De har quiz, find fejlen-trin og vurderingsopgaver, der skal bestås. Lektionsskabelonen har ingen af delene. Indholdet kan genbruges, men formen er en anden, og `core-aiact-01` er juridisk gennemgået i den gamle form.
2. **Hvad sker der med de opgaver, der skal bestås?** I repoet kan man ikke bestå `core-data-01` uden at svare rigtigt på spørgsmålene om CPR og kundelister. Lektionsskabelonen har kun kriterier, Miwa bedømmer. Det skal afgøres, før modul 4 skrives.
3. **Er Forstå AI et krav, før man går i gang med et værktøjsforløb?** I pakken står, at kun `core-prompt-01` ligger før. Med 17 lektioner er hele forløbet for langt som adgangskrav.
4. **Skal modul 6 ligge på niveau 3 eller 4?** Værktøjsforløbenes agentmoduler ligger på niveau 4. Modul 6 bør tages lige før dem.

## Forbehold

- To af de seks kurser er læst med hele modullisten. For Google er kun modultitlerne læst, for Anthropic oversigten og afslutningen. BSI og Elements of AI er kun læst gennem omtaler.
- Flere af kursussiderne er hentet som gemte kopier fra oktober til december 2026.
- De ni kernemoduler er læst i `content/curriculum.md`, ikke åbnet trin for trin.
- Titlerne følger sprogguiden, men er ikke læst højt og godkendt endnu.
