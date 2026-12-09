# Mindforward: indhold til platformen

Til Marco, fra Nicholas. Samlet 8. december 2026.

Pakken indeholder udkast til alle lektioner i ChatGPT-forløbet og Forstå AI og strukturerne for Claude og Copilot. Lektionerne er skrevet i felterne fra lektionsskabelonen og kan læses ind i platformen. Claude og Copilot er kun strukturer; lektionerne er ikke skrevet.

## De fire forløb

| Forløb | Moduler | Lektioner | Skrevet | Status |
| --- | --- | --- | --- | --- |
| Forstå AI | 6 | 17 | 17 | Første udkast. Ikke læst af Nicholas endnu |
| ChatGPT | 7 | 24 | 24 | Udkast, sproget rettet |
| Claude | 8 | 30 | 0 | Struktur godkendt af Nicholas |
| Copilot | 8 | 28 | 0 | Udkast |
| **I alt** | **29** | **99** | **41** | ca. 16 timer |

Forstå AI er fælles for alle. De tre værktøjsforløb vælger man ét af.

**Rollen tilpasser lektionerne.** Der er ikke egne forløb for salg, marketing og økonomi. Brugeren skriver sin rolle, når de kommer ind, og lektionerne tilpasser sig på to måder: Miwas tekster bruger `{rolle}` og brugerens egne opgaver, og hver øvelse i Forstå AI har et eksempel for salg, marketing og økonomi.

Intet i pakken er lagt i repoet. Den er lavet ud fra `Mindforward-ApS/platform`, commit `4923595`.

## Hvad der ligger her

| Fil | Indhold | Status |
| --- | --- | --- |
| `lektionsskabelon.md` | Nicholas' skabelon, version 1: blokke, rytmer, øvelsestyper, Miwas tekster og feltnavne. Tilføjet 8. december: "Sådan bedømmer Miwa" og feltet `skal` | Gældende. Bedømmelsesreglerne er et forslag |
| `chatgpt-forloeb/` (7 filer) | 7 moduler og 24 lektioner, alle felter udfyldt | Udkast. Sproget er rettet efter sprogguiden |
| `claude-forloeb/struktur.md` | 8 moduler og 30 lektioner: hvad man lærer, øvelse, abonnement og status pr. lektion | Godkendt af Nicholas. Ingen lektioner skrevet |
| `copilot-forloeb/struktur.md` | 8 moduler og 28 lektioner, samme opstilling | Udkast. Venter på Nicholas' godkendelse |
| `forstaa-ai/struktur.md` | 6 moduler og 17 lektioner, og hvilke kernemoduler i repoet de bygger på | Udkast. Venter på Nicholas' godkendelse |
| `forstaa-ai/` (6 modulfiler) | 17 lektioner, alle felter udfyldt, med rollevarianter | Første udkast, 8. december 2026 |
| `forstaa-ai/bedoemmelse-2-1.md` | Instruks til Miwas bedømmelse og et testsæt på 20 besvarelser med facit til Forstå AI 2.1 | Udkast. Ikke kørt |
| `rolleforloeb/struktur.md` | Idékatalog: 36 opgaver for salg, marketing og økonomi og en gennemgang af 11 rollekurser | Ikke egne forløb. Bruges som kilde til rollevarianter |

Præsentationen med overblikket ligger i Claude: https://claude.ai/artifact/QeY4GFHXFQub6gJru86bHW. Den viser hvert forløb modul for modul, og talenoterne har detaljerne.

Sprogguiden ligger som et dokument i Claude: https://claude.ai/artifact/Dscu5UKahn48PMRhVdFC5S. Nicholas kan dele det eller hente det som Markdown fra dokumentets menu.

Disse ældre filer er forældede og skal ikke bruges: `10-chatgpt-forloeb-spec.md`, `00-LAES-MIG-kvalitetssikring.md` og `mindforward-pensumkort.html`. De har de gamle titler og nævner quiz, modulopgaver og "Brug det i dit job", som alle er udgået.

## Det er besluttet

- **Alle forløb har samme skelet:** korte modulnavne og lektioner på ca. 10 minutter efter lektionsskabelonen. De tre værktøjsforløb har fire niveauer.
- **Alle moduler er med ved lancering,** også Claude Design og Claude Code.
- **Generelt stof ligger i Forstå AI,** ikke i værktøjsforløbene. Kun `core-prompt-01` ligger før et værktøjsforløb.
- **Forstå AI får stof om agenter:** hvad en agent gør, og hvornår det giver mening at bygge en. I udkastet er det to lektioner i modul 6, se `forstaa-ai/struktur.md`. Det afløser det ene modul på ca. 15 minutter, som står i Claude-strukturen.
- **Lektionerne skal tilpasse sig brugerens rolle,** i første omgang salg, marketing og økonomi. Der laves ikke egne rolleforløb.
- **Quiz efter hver lektion er udgået.** De lette øvelsestyper, som Miwa bedømmer, har overtaget.
- **Brugerens egen opgave er standard.** Sagen om Bølgegrøn Kaffe er alternativet.
- **Fire lektionstitler i ChatGPT-forløbet er nye:** Beskyt din konto (1.5), Skriv dine faste instruktioner (4.1), Lad ChatGPT sende dine mails (5.2) og Del dit arbejde med kolleger (7.3).

## Det skal platformen kunne

### Datamodel

- **Felterne i skabelonen er brugt uændret** i alle 24 lektioner. Et script har tjekket, at hvert felt findes, at rytmen passer med blokkene, at hver øvelse har 2–4 kriterier, og at alle fallbacks er uden pladsholdere.
- **Ét afsnit findes ikke i skabelonen:** "Kontekstindsamling" i lektion 1.1, hvor Miwa stiller tre spørgsmål. Svarene fylder `{opgave_1}`, `{opgave_2}`, `{opgave_3}` og `{modtagere}`. Skriveeksemplet fra spørgsmål 3 har ingen pladsholder endnu.
- **Spørgsmålene skal kun stilles én gang pr. bruger,** også når brugeren tager flere forløb.
- **Lektioner med flere blokke** har nummererede afsnit: SE 1, PRØV 1, SE 2, PRØV 2. Det gælder 1.3, 2.2, 2.3, 3.2, 6.1 og 7.2.
- **Ét kriterie gælder kun den ene opgavevariant** i de lette øvelser. Det står i parentes efter kriteriet: "(Gælder kun varianten med egen opgave.)"
- **Lektion 7.2 er et tilvalg** og tæller ikke i certifikatet. Det skal kunne markeres.
- **Abonnement eller licens skal kunne vises ved titlen,** sammen med "Sidst tjekket".
- **Forstå AI har tre nye felter pr. øvelse:** "Opgave, rollevariant salg", "Opgave, rollevariant marketing" og "Opgave, rollevariant økonomi". De står ikke i skabelonen. Har brugeren en af de tre roller og vælger et eksempel i stedet for en egen opgave, vises rollevarianten i stedet for sagen om Bølgegrøn Kaffe. ChatGPT-lektionerne har ikke felterne endnu.
- **Forstå AI bruger "Plankrav" og "Status"** i stedet for "Plankrav hos OpenAI" og "Status hos OpenAI".
- **Kriterier kan være markeret `| skal: ja`** efter beskrivelsen. Feltet er nyt i skabelonen. Kriteriet `intet_personligt` i Forstå AI 4.1 afløser de spørgsmål om CPR-numre og kundelister, man skal svare rigtigt på i `core-data-01`.

### Miwa

Reglerne for, hvordan Miwa bedømmer, står i afsnittet "Sådan bedømmer Miwa" i `lektionsskabelon.md`. Kort fortalt:

- **Lette øvelser tjekkes mod facit i koden.** Miwa bedømmer kun begrundelsen.
- **Frie opgaver bedømmes ét kriterie ad gangen,** med et citat fra samtalen som bevis. Intet citat, intet ja. Svaret kommer som JSON.
- **Platformen regner udfaldet ud, ikke Miwa:** alle skal-kriterier opfyldt, og ved fire kriterier må ét af de øvrige mangle.
- **Skal-kriterier** er markeret `skal: ja` i lektionerne. Det gælder kun persondata og fortrolige oplysninger, i alt fire steder. Desuden gælder én fast regel i alle frie opgaver: ingen CPR-numre, helbredsoplysninger eller kontaktoplysninger på rigtige personer.
- **Efter to forsøg kan brugeren åbne hint 3 og gå videre.** Platformen gemmer, om øvelsen blev klaret selv, med hint eller med løsningen.
- **Er Miwa ikke sikker,** bedømmes kriteriet to gange mere, og flertallet bestemmer.
- **Hver fri opgave skal have et testsæt på mindst 20 besvarelser,** før den udgives. Det første ligger i `forstaa-ai/bedoemmelse-2-1.md`, med instruksen til Miwa og facit for alle 20. Det er ikke kørt gennem en model endnu, og det er det første, der bør prøves.

Tallene er et forslag. De kan justeres, når vi har testet.

### Øvemiljøet

Hver øvelse siger under "Materiale til øvelsen", hvad den kræver, og hvad der sker, hvis øvemiljøet ikke kan det. Samlet kræver ChatGPT-forløbet:

| Krav | Bruges i |
| --- | --- |
| Faste Nordlys-filer: klagemail, kontrakt, leveringsdata, mødereferat, retningslinjer for klager | 2.1, 3.1, 3.2, 4.3, 6.3, 7.2 |
| Valg mellem hurtigt og grundigt svar, med tydeligt forskellige svar | 1.3 |
| Lange svar som en blok, der kan rettes afsnit for afsnit | 2.1 |
| Diktering, eller en besked om at skrive, som man taler | 2.2 |
| En lydfil med udskrift | 2.3 |
| Upload af brugerens egen fil | 3.1, 3.2 |
| Beregning på en fil og en graf | 3.2 |
| Søgning med kilder, der kan åbnes | 3.3 |
| Felt til faste instruktioner, som gælder i en ny samtale | 4.1 |
| Projekt med egne instruktioner og filer | 4.3 |
| Simuleret kalender og mail med et godkendelsestrin | 5.1, 5.2 |
| En agent, der arbejder i synlige trin og stopper og spørger | 6.2 |
| Et dokument eller en præsentation som resultat | 6.3 |
| En planlagt opgave, der kører og beder om godkendelse | 6.4 |
| Gem og kør en skill; opret og kør en agent | 7.1, 7.2 |

To større krav kommer fra de andre forløb:

- **Claude Design kræver et lærred ved siden af samtalen.** Uden det skal brugeren over i sin egen Claude i hele modul 3.
- **Halvdelen af Copilot-forløbet foregår i Word, Excel, Outlook og Teams.** Øvelserne skal enten laves som prompts på Nordlys' filer eller i brugerens egen Copilot.

Forstå AI kræver intet nyt i øvemiljøet ud over to ting: I lektion 1.1 må modellen ikke have adgang til Nordlys' filer, og i 4.4 løses øvelsen som tekst uden billeder. Alle Nordlys-filer, lektionerne bruger, findes i `content/sandbox-world/`.

## Det er ikke klar

- **Der står TJEK 57 steder i ChatGPT-filerne.** Fakta om ChatGPT er tjekket hos OpenAI 20.–26. november 2026, ikke siden.
- **Fire lektioner kan ikke udgives endnu:** 1.5 (kontosikkerhed), 5.2 (hvilket abonnement der kræves for at sende), 7.1 (skills på Plus) og 7.2 (agenter i arbejdsområdet).
- **Lektion 2.2 skal tjekkes igen efter 11. december 2026,** hvor OpenAI skifter stemmefunktion.
- **De to videomanuskripter** (1.2 og 6.1) og eksemplerne på gode besvarelser har ikke været igennem sprogrunden.
- **Forstå AI er et første udkast.** Nicholas har ikke læst lektionerne. Der står TJEK 12 steder, og 4.1, 4.3 og 4.4 skal til jurist i den nye form.
- **Ingen bruger har taget en lektion.** Vi ved ikke, om 10 minutter holder, eller hvor folk falder fra.
- **De 229 lektioner i `content/forloeb/forloeb.json` er ikke sat op mod de nye strukturer** for Claude og Copilot. For ChatGPT findes der en ældre oversigt, men den har de gamle titler.

## Det skal Marco tage stilling til

1. **Hvordan læses lektionerne ind?** De er Markdown med faste feltnavne. Skal de laves om til JSON som `forloeb.json`, eller kan indholdsmotoren læse Markdown?
2. **Hvad sker der med de ni kernemoduler og de 19 skrevne lektioner i repoet?** Den nye lektionsform afløser begge formater.
3. **Kan øvemiljøet vise et designlærred og de fire Office-programmer,** eller skal de øvelser foregå uden for platformen?
4. **Skal 1.5 lægges ind i 1.4** i ChatGPT- og Claude-forløbet? Den er tynd, og næsten alt i den er TJEK.
5. **Niveau 4 er på 11 lektioner i Claude-forløbet og 9 i Copilot-forløbet.** Skal det deles i to niveauer?
6. **Hvad sker der med de opgaver, der skal bestås, i kernemodulerne?** I repoet kan man ikke bestå `core-data-01` uden at svare rigtigt om CPR og kundelister, og `core-aiact-01` er juridisk gennemgået i den form. Lektionsskabelonen har kun kriterier, Miwa bedømmer.
7. **Kan marketing tilføjes som rolle?** Repoet har salg, HR, økonomi, kundeservice, ledelse og drift.
8. **Hvordan skal rollen tilpasse lektionerne?** Udkastet bruger faste rollevarianter, som er skrevet på forhånd for tre roller. Alternativet er, at Miwa selv tilpasser eksemplet til den rolle, brugeren har skrevet. Det dækker alle roller, men kan ikke tjekkes på forhånd. Og hvad sker der med de planlagte rollemoduler i `content/curriculum.md`, som tæller i certifikatet for niveau 2?

Efter reglen i repoets `CLAUDE.md` skal beslutningerne ind i `docs/00-beslutninger.md`, før noget lægges i `content/`.
