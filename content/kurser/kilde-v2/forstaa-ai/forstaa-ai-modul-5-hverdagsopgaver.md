# Forstå AI · Modul 5: Hverdagsopgaver

*Mails og møder, som alle har.*

Ny udgave 15. december 2026 efter `lektionsskabelon.md`, formatreglerne og pensumkortet. Bygger på de korrekturlæste lektioner i `kilde/forstaa-ai/`. Modulet tæller med i niveau 2, og lektionerne er tekst uden video.

| Lektion | Måltype | Hjælp | Format | Rytme | Tid |
| --- | --- | --- | --- | --- | --- |
| 5.1 Skriv mails i den rigtige tone | Formulering | Vist | Tekst → Tekstfelt → Quiz | standard | 10 min. |
| 5.2 Lav et referat, der kan bruges | Formulering | Vist | Tekst → Tekstfelt → Quiz | standard | 10 min. |

---

# Lektion 5.1: Skriv mails i den rigtige tone

- id: forstaa-ai-5-1
- Modul: 5 · Hverdagsopgaver
- Niveau: 2
- Måltype: Formulering
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan få et mailudkast i rigtig tone og længde og tjekke navne, datoer og løfter, før det sendes.
- Rytme: standard
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-mail-01`, som er godkendt i den gamle form. Ingen TJEK.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Du skriver til {modtagere} hver dag, {fornavn}. Det er her, AI sparer dig mest tid, og her, en fejl hurtigst når ud af huset.
- Fallback: I mails sparer AI dig mest tid, og det er også her, en fejl hurtigst når ud af huset.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Et mailudkast fra AI er et første bud på en mail, som du selv tjekker og sender. Det sparer dig mest tid i de mails, du skriver hver dag.

  Det er til svar på henvendelser og til at rydde op i din egen tekst. Men en forkert dato eller et løfte, ingen har givet, kan ligge hos en kunde på få sekunder. Tre vaner gør forskellen.

  Gør tre ting, før du beder om udkastet:

  - **Giv AI mailen, du svarer på.** Så skal den ikke gætte, hvad der blev spurgt om. Fjern navne og kontaktoplysninger, hvis værktøjet ikke er godkendt til kundedata.
  - **Skriv tone og længde.** "Rolig og venlig, du-form, højst 100 ord." Uden det får du en lang og stiv mail.
  - **Skriv, hvad der ikke må stå.** "Lov ikke, at gebyret frafaldes."

  AI er også god til at rydde op i din egen tekst. Sig præcist, hvad du vil have:

  - **Form.** "Højst fem linjer." "Punktform med ét punkt pr. emne."
  - **Behold.** "Behold alle datoer, navne og spørgsmål."
  - **Intet nyt.** "Tilføj ikke noget, der ikke står i min tekst."

  Tjek tre ting, før du trykker send:

  - **Navne og titler.** AI blander dem sammen.
  - **Datoer og tidspunkter.** AI kan skrive "i næste uge kl. 10", når det skulle være "i morgen kl. 14".
  - **Løfter.** Rabatter, frister og erstatninger, ingen har besluttet.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Tænk på en mail, du skal svare på i dag. Beskriv den uden navne og kontaktoplysninger, og bed om et udkast til et svar til {modtagere} med tone, længde og det, der ikke må stå. Tjek udkastet for navne, datoer og løfter, og ret det med mindst én opfølgning.
- Opgave, egen opgave (fallback): Tænk på en mail, du skal svare på i dag. Beskriv den uden navne og kontaktoplysninger, og bed om et udkast til et svar med tone, længde og det, der ikke må stå. Tjek udkastet for navne, datoer og løfter, og ret det med mindst én opfølgning.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Svar på klagen fra Bølgegrøn Kaffe, som er vedhæftet. Bed om et udkast med tone, længde og det, der ikke må stå. Du ved: Næste levering er fredag kl. 7–10, og du må ikke love kompensation. Tjek udkastet, og ret det med mindst én opfølgning.
- Opgave, rollevariant salg: Svar Rasmus hos Fjordlys Møbler, som er utilfreds med returgebyret for 34 returer. Du ved: 8 skyldes transportskader, der er møde i morgen kl. 14, og du må ikke love, at gebyret frafaldes. Tjek udkastet, og ret det med mindst én opfølgning.
- Opgave, rollevariant marketing: Skriv mailen, der varsler kunderne om, at sidste frist for ordrer flyttes til kl. 13 i uge 47–51. Den skal følge toneguiden og være på højst otte linjer. Tjek udkastet, og ret det med mindst én opfølgning.
- Opgave, rollevariant økonomi: Svar Thomas hos Kragsø Vin, som mener, at september-fakturaen er for høj. Du ved: Sagen bliver undersøgt, og du må ikke love en kreditnota eller nævne et beløb. Tjek udkastet, og ret det med mindst én opfølgning.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Klagemailen fra Bølgegrøn Kaffe og mailtråden med Fjordlys Møbler fra Nordlys' indbakke, toneguiden og mødereferatet fra uge 40.
- Kriterier:
  1. id: tone_laengde | beskrivelse: Angiver tone og en længde.
  2. id: graense | beskrivelse: Angiver mindst én ting, mailen ikke må love eller indeholde.
  3. id: tjek_og_ret | beskrivelse: Retter udkastet med mindst én opfølgning efter at have tjekket navne, datoer eller løfter.
  4. id: brugbart | beskrivelse: Det sidste udkast kan sendes uden større omskrivning.
- Hint 1: Hvordan skal mailen lyde, hvor lang må den være, og hvad må du ikke love?
- Hint 2: Læs udkastet med tre briller: navne, datoer, løfter. Ret det første, du finder, med en opfølgning.
- Hint 3 (eksempel på god løsning): "Skriv et udkast til et svar på den vedhæftede klage. Modtageren er indkøbschef og utilfreds. Rolig og venlig tone, du-form, højst 100 ord. Beklag, forklar, at fragtpartneren er en dag forsinket, og sig, at næste levering kommer fredag kl. 7–10. Lov ikke kompensation." Derefter: "Udkastet skriver 'mandag'. Ret det til fredag kl. 7–10, og fjern sætningen om, at vi 'vil gøre det godt igen'. Det lyder som et løfte."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Svar på den her mail." Udkastet sendes uden tjek.

## Miwas afrunding
Tone, længde og grænser først, og tre tjek til sidst. Næste gang gør du det samme med et møde.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet om knapper. At AI kan læse indbakken direkte, er dækket i værktøjsforløbene.
- Kilde til fakta: `core-mail-01` i repoet. Tallene om Fjordlys Møbler (34 returer, 8 transportskader, møde kl. 14) og Kragsø Vin kommer derfra og fra `core-fact-01`.

---

# Lektion 5.2: Lav et referat, der kan bruges

- id: forstaa-ai-5-2
- Modul: 5 · Hverdagsopgaver
- Niveau: 2
- Måltype: Formulering
- Hjælp: Vist
- Kæde: ingen
- Læringsmål (én sætning): Du kan få AI til at lave et referat med beslutninger, opgaver med ansvarlig og frist og åbne spørgsmål ud fra rå noter og opdage, når referatet finder på noget.
- Rytme: standard
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-meeting-01`, som er godkendt i den gamle form. TJEK hos jurist: reglerne om at optage møder.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Et referat er kun noget værd, hvis alle ved, hvad de skal gøre bagefter, {fornavn}. AI laver det på et minut, og nogle gange lægger den ord i munden på folk.
- Fallback: Et referat er kun noget værd, hvis alle ved, hvad de skal gøre bagefter. AI laver det på et minut, og nogle gange lægger den ord i munden på folk.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Et referat er en kort oversigt over, hvad et møde besluttede, og hvem der gør hvad bagefter. AI kan lave det ud fra dine rå noter på et minut.

  Det skal sikre, at alle ved, hvad de skal gøre efter mødet. Giv AI dine rå noter, og bed om tre ting:

  - **Beslutninger.** Hvad blev besluttet?
  - **Opgaver.** Hvem gør hvad, og hvornår? Hver opgave skal have en ansvarlig og en frist.
  - **Åbne spørgsmål.** Hvad blev ikke afklaret?

  Tilføj én linje, der gør hele forskellen: "Skriv 'frist mangler' eller 'ansvarlig mangler' i stedet for at gætte."

  Uden den linje fylder AI hullerne ud. Tjek tre ting i referatet:

  - **Er det en beslutning?** "Ali undersøger muligheden" bliver let til "Det blev besluttet".
  - **Står fristen i noterne?** "Senest fredag" kan være noget, AI har fundet på.
  - **Har personen sagt det?** AI lægger gerne en konklusion i munden på den, der nævnte emnet.

  Hold referatet op mod noterne, før du sender det. Det tager to minutter, og det er dit navn, der står under.

  Vil du optage mødet, så sig det til alle på forhånd. Optag kun, hvis de siger ja, og jeres regler tillader det. En optagelse er persondata om alle, der taler.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Tag noterne fra et møde, du har været til for nylig, og fjern navne og fortrolige tal. Skriv rollerne i stedet. Bed om beslutninger, opgaver med ansvarlig og frist og åbne spørgsmål. Hold referatet op mod dine noter, og skriv til mig, om AI fandt på noget.
- Opgave, egen opgave (fallback): Tag noterne fra et møde, du har været til for nylig, og fjern navne og fortrolige tal. Skriv rollerne i stedet. Bed om beslutninger, opgaver med ansvarlig og frist og åbne spørgsmål. Hold referatet op mod dine noter, og skriv til mig, om AI fandt på noget.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Noterne fra Nordlys' driftsmøde i uge 40 er vedhæftet. Bed om beslutninger, opgaver med ansvarlig og frist og åbne spørgsmål. Hold referatet op mod noterne, og skriv, om AI fandt på noget.
- Opgave, rollevariant salg: Samme noter. Bed desuden om en liste over det, der skal siges til kunderne, og hvem der siger det. Hold referatet op mod noterne.
- Opgave, rollevariant marketing: Samme noter. Bed desuden om de punkter, der skal med i nyhedsbrevet til kunderne. Hold referatet op mod noterne.
- Opgave, rollevariant økonomi: Samme noter. Bed desuden om en liste over de beslutninger, der koster penge, og hvilke beløb der mangler. Hold referatet op mod noterne.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): `moedereferat-driftsmoede-uge-40.md` fra Nordlys' filer. Egen opgave: brugeren indsætter egne noter som tekst.
- Kriterier:
  1. id: tre_dele | beskrivelse: Beder om beslutninger, opgaver og åbne spørgsmål.
  2. id: ansvarlig_frist | beskrivelse: Kræver ansvarlig og frist for hver opgave og beder AI skrive, når noget mangler, i stedet for at gætte.
  3. id: eget_tjek | beskrivelse: Holder referatet op mod noterne og skriver, hvad der passede eller ikke passede.
- Hint 1: Hvilke tre dele skal referatet have, og hvad skal hver opgave indeholde?
- Hint 2: Bed AI skrive "frist mangler" i stedet for at gætte. Tjek bagefter hver beslutning og hver frist mod noterne.
- Hint 3 (eksempel på god løsning): "Lav et referat ud fra de vedhæftede noter. Del det op i beslutninger, opgaver og åbne spørgsmål. Hver opgave skal have en ansvarlig og en frist. Skriv 'frist mangler' eller 'ansvarlig mangler', hvis det ikke står i noterne. Tilføj ikke noget, der ikke står der." Derefter: "Referatet skriver, at det blev besluttet at leje ekstern lagerplads. I noterne står kun, at Ali undersøger det. Ret det til et åbent spørgsmål."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Opsummér mødet." Intet tjek.

## Miwas afrunding
Du fangede det, der ikke stod i noterne. Det sidste modul handler om, hvad der sker, når AI ikke bare svarer, men arbejder selv.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Værktøjerne får egne mødefunktioner med optagelse og udskrift. De er dækket i værktøjsforløbene. Reglerne om optagelse er ikke juridisk tjekket i den nye form: TJEK.
- Kilde til fakta: `core-meeting-01` i repoet og mødereferatet fra uge 40.
