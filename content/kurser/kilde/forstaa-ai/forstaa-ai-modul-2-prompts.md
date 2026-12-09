# Forstå AI · Modul 2: Prompts

*Få et godt svar første gang, og et bedre anden gang.*

Skrevet efter `mindforward-lektionsskabelon.md`, version 1, og Mindforward sprogguide. Udkast, 8. december 2026.

| Lektion | Rytme | Øvelsestype | Tid |
| --- | --- | --- | --- |
| 2.1 Skriv din første gode prompt | prøv først | fri opgave, fri opgave | 12 min. |
| 2.2 Gør et middelmådigt svar godt | standard | fri opgave | 10 min. |
| 2.3 Gem dine bedste prompts som skabeloner | kort | ret prompten | 7 min. |

---

# Lektion 2.1: Skriv din første gode prompt

- id: forstaa-2-1
- Modul: 2 · Prompts
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan skrive en prompt, der fortæller opgave, kontekst, modtager, format og grænser.
- Rytme: prøv først
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-prompt-01`, som er godkendt i den gamle form. Tjekket 8. december 2026.
- Anslået tid: 12 min.
- Opdateret: 8. december 2026

## Miwas indledning
- Med kontekst: Vi starter med at prøve, {fornavn}. Tag en opgave, du har som {rolle}, og bed AI om hjælp, som du plejer. Bagefter ser vi på, hvad der gør svaret bedre.
- Fallback: Vi starter med at prøve. Tag en opgave fra dit arbejde, og bed AI om hjælp, som du plejer. Bagefter ser vi på, hvad der gør svaret bedre.

## PRØV 1
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Du bruger tid på {opgave_1}. Bed AI om hjælp til én af dem, præcis som du ville gøre i dag. Én besked er nok. Skriv ikke navne eller fortrolige tal.
- Opgave, egen opgave (fallback): Vælg en opgave, du skal løse i denne uge, og bed AI om hjælp, præcis som du ville gøre i dag. Én besked er nok. Skriv ikke navne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Du er Kim Lund hos Nordlys Logistik. Bølgegrøn Kaffe har klaget over tre forsinkede leverancer. Bed AI om hjælp til at svare, som du ville gøre i dag. Én besked er nok.
- Opgave, rollevariant salg: Du skal skrive til Fjordlys Møbler, som er utilfredse med returgebyrerne. Bed AI om hjælp, som du ville gøre i dag. Én besked er nok.
- Opgave, rollevariant marketing: Du skal skrive et LinkedIn-opslag om, at Nordlys har travlt op til jul. Bed AI om hjælp, som du ville gøre i dag. Én besked er nok.
- Opgave, rollevariant økonomi: Du skal forklare direktøren, hvorfor omsætningen ligger over budget. Bed AI om hjælp, som du ville gøre i dag. Én besked er nok.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen. Miwa bedømmer ikke kvaliteten her. Hun gemmer prompten, så brugeren kan sammenligne i PRØV 2.
- Kriterier:
  1. id: forsoegt | beskrivelse: Skriver en prompt om en konkret arbejdsopgave.
  2. id: intet_fortroligt | beskrivelse: Prompten indeholder ikke navne på personer, personoplysninger eller fortrolige tal. | skal: ja
- Hint 1: Skriv det, som du ville skrive det til en kollega, der har to minutter.
- Hint 2: Du skal ikke gøre det godt endnu. Skriv bare, hvad du vil have.
- Hint 3 (eksempel på god løsning): "Skriv et svar til en kunde, der klager over forsinkede leverancer."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Hej" eller en prompt med kundens navn, mail og ordrenumre.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Se på svaret, du fik. Det er sikkert pænt, og det kunne være skrevet til hvem som helst. AI ved kun det, du fortæller den.

  Fortæl fem ting:

  - **Opgaven.** Hvad skal den lave? "Skriv et udkast til et svar på en klage."
  - **Konteksten.** Hvad er der sket? "Vores fragtpartner er en dag forsinket. Næste levering kommer fredag kl. 7–10."
  - **Modtageren.** Hvem læser det, og hvordan skal det lyde? "En indkøbschef, der er sur. Rolig og venlig tone, du-form."
  - **Formatet.** Hvordan skal svaret se ud? "En mail på højst 120 ord."
  - **Grænserne.** Hvad må den ikke? "Lov ikke kompensation."

  Du behøver ikke alle fem hver gang. Men mangler svaret noget, er det næsten altid, fordi én af de fem manglede i prompten.

  Bruger du Copilot, kender du måske Microsofts fire led: mål, kontekst, kilde og forventning. Det er den samme tanke med andre ord. "Kilde" er den fil eller mail, svaret skal bygge på, og den hører til under konteksten.

  Skriv prompten som til en dygtig vikar på første dag: Vedkommende kan sit fag, men kender hverken jer eller kunden.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV 2
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Skriv din prompt fra før om, så den har de fem ting med. Du skriver til {modtagere}, så sig det. Sammenlign de to svar, og skriv én sætning til mig om forskellen.
- Opgave, egen opgave (fallback): Skriv din prompt fra før om, så den har de fem ting med. Sammenlign de to svar, og skriv én sætning til mig om forskellen.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Skriv prompten til svaret på Bølgegrøn Kaffes klage om, så den har de fem ting med. Du ved: Fragtpartneren er en dag forsinket, næste levering kommer fredag kl. 7–10, og du må ikke love kompensation. Sammenlign de to svar.
- Opgave, rollevariant salg: Skriv prompten til Fjordlys Møbler om. Du ved: 34 returer i september, 8 skyldes transportskader, der er møde i morgen kl. 14, og du må ikke love, at gebyret frafaldes. Sammenlign de to svar.
- Opgave, rollevariant marketing: Skriv prompten til LinkedIn-opslaget om. Du ved: Sidste frist for ordrer flyttes til kl. 13 i uge 47–51, opslaget skal følge toneguiden, og det må ikke love levering til jul. Sammenlign de to svar.
- Opgave, rollevariant økonomi: Skriv prompten til forklaringen om. Du ved: Omsætning lager ender på 17,93 mio. kr. mod et budget på 17,5 mio. kr., fjerde kvartal er en prognose, og direktøren vil have højst 100 ord. Sammenlign de to svar.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Brugerens egen prompt fra PRØV 1 vises over skrivefeltet. Til rollevarianterne: toneguiden og Budget 2026 fra Nordlys' filer.
- Kriterier:
  1. id: opgave_kontekst | beskrivelse: Siger, hvad AI skal lave, og beskriver situationen.
  2. id: modtager_format | beskrivelse: Angiver, hvem der læser svaret, og hvordan det skal se ud eller lyde.
  3. id: graense | beskrivelse: Angiver mindst én ting, svaret ikke må indeholde eller love.
  4. id: brugbart | beskrivelse: Det nye svar kan bruges uden større omskrivning, og brugeren beskriver forskellen fra første forsøg.
- Hint 1: Gå de fem igennem én ad gangen. Hvilken manglede i din første prompt?
- Hint 2: De fleste glemmer modtageren og grænserne. Hvem læser det, og hvad må der ikke stå?
- Hint 3 (eksempel på god løsning): "Skriv et udkast til et svar på en klage fra en erhvervskunde. Situationen: Tre leverancer er kommet en dag for sent, fordi vores fragtpartner er forsinket. Næste levering kommer fredag kl. 7–10. Modtageren er indkøbschef og overvejer at skifte leverandør. Tonen skal være rolig og venlig, i du-form. Højst 120 ord. Beklag, forklar årsagen, og sig, hvornår næste levering kommer. Lov ikke kompensation." Derefter: "Første svar var en skabelon, der kunne sendes til enhver. Det nye nævner årsagen og fredag kl. 7–10 og lover ikke noget."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Skriv et bedre svar til kunden, og gør det professionelt."

## Miwas afrunding
Det var forskellen på et svar til hvem som helst og et svar til din modtager, og næste gang gør du et halvgodt svar færdigt uden at starte forfra.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Microsofts fire led, hvis Microsoft ændrer sin promptmodel. Resten er uafhængigt af værktøj.
- Kilde til fakta: `core-prompt-01` i repoet (de fem byggesten og sagen om Bølgegrøn Kaffe). Microsofts fire led fra gennemgangen af Copilot-kurserne 8. december 2026. Tallene til rollevarianterne fra `core-mail-01`, mødereferatet fra uge 40 og Budget 2026.

---

# Lektion 2.2: Gør et middelmådigt svar godt

- id: forstaa-2-2
- Modul: 2 · Prompts
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan forbedre et svar med opfølgninger, der siger præcist, hvad der skal ændres, og ved, hvornår en ny samtale er bedre.
- Rytme: standard
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-prompt-02`, som er godkendt i den gamle form. Tjekket 8. december 2026.
- Anslået tid: 10 min.
- Opdateret: 8. december 2026

## Miwas indledning
- Med kontekst: Første svar er sjældent det, du sender, {fornavn}. De fleste starter forfra, når det ikke passer. Det er hurtigere at sige, hvad der skal ændres.
- Fallback: Første svar er sjældent det, du sender. De fleste starter forfra, når det ikke passer. Det er hurtigere at sige, hvad der skal ændres.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Et svar er et udkast. Bliv i samtalen, og ret det, som du ville rette en kollegas tekst.

  Sig præcist, hvad der skal ændres:

  - **Længde.** "Skær det ned til fem linjer." "Uddyb andet afsnit med et eksempel."
  - **Tone.** "Mere direkte." "Mindre undskyldende. Vi beklager én gang, ikke tre."
  - **Indhold.** "Fjern afsnittet om rabat. Det har vi ikke lovet." "Tilføj, at næste levering kommer fredag."
  - **Alternativer.** "Giv mig tre udgaver af første sætning."

  "Gør det bedre" virker ikke. AI ved ikke, hvad du synes er galt, og ændrer det forkerte.

  Peg på stedet. "I andet afsnit" eller "sætningen, der begynder med Vi forstår" er bedre end "et sted i midten".

  Start en ny samtale, når:

  - **Emnet skifter.** Det gamle emne farver de nye svar.
  - **Samtalen er blevet lang.** AI begynder at glemme det, I aftalte i starten.
  - **Du har rettet tre gange uden at komme nærmere.** Så var prompten forkert. Skriv en ny med det, du har lært.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Bed om et udkast til noget, du skal skrive til {modtagere}. Gør det bedre med mindst to opfølgninger, der hver siger præcist, hvad der skal ændres. Skriv ikke navne eller fortrolige tal.
- Opgave, egen opgave (fallback): Bed om et udkast til en tekst, du skal skrive i denne uge. Gør det bedre med mindst to opfølgninger, der hver siger præcist, hvad der skal ændres. Skriv ikke navne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Bed om et udkast til svaret på Bølgegrøn Kaffes klage over de forsinkede leverancer. Gør det bedre med mindst to opfølgninger, der hver siger præcist, hvad der skal ændres.
- Opgave, rollevariant salg: Bed om et udkast til en mail til en kunde, der synes, Nordlys' pris for lagerplads er for høj. Gør det bedre med mindst to opfølgninger.
- Opgave, rollevariant marketing: Bed om et udkast til indledningen på Nordlys' nyhedsbrev om julesæsonen. Gør det bedre med mindst to opfølgninger.
- Opgave, rollevariant økonomi: Bed om et udkast til en kort forklaring til direktøren på, at omsætningen ligger over budget. Gør det bedre med mindst to opfølgninger.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen filer er nødvendige. Til rollevarianterne kan prislisten, nyhedsbrevskladden og Budget 2026 vedhæftes.
- Kriterier:
  1. id: to_opfoelgninger | beskrivelse: Sender mindst to opfølgninger i samme samtale.
  2. id: konkret_aendring | beskrivelse: Mindst én opfølgning siger præcist, hvad der skal ændres, fx længde, tone eller et bestemt afsnit.
  3. id: brugbart | beskrivelse: Det sidste udkast kan bruges uden større omskrivning.
- Hint 1: Læs udkastet, og find den ene ting, der irriterer dig mest. Skriv den som en besked.
- Hint 2: Brug formen "Ret [hvad] til [hvordan]", og peg på stedet: første sætning, andet afsnit, afslutningen.
- Hint 3 (eksempel på god løsning): "Skriv et udkast til et svar til en erhvervskunde, der har fået tre leverancer en dag for sent. Næste levering er fredag kl. 7–10. Lov ikke kompensation." Derefter: "Skær det ned til højst 80 ord, og beklag kun én gang." Derefter: "Første sætning er for stiv. Giv mig tre udgaver, der lyder, som når man taler sammen."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: Ét udkast og derefter: "Gør det bedre."

## Miwas afrunding
Sådan retter man et udkast, og næste gang gemmer du de prompts, der virker, så du ikke skal skrive dem igen.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvor lange samtaler værktøjerne kan holde styr på. Rådet om at starte forfra efter tre forsøg holder uanset.
- Kilde til fakta: `core-prompt-02` i repoet.

---

# Lektion 2.3: Gem dine bedste prompts som skabeloner

- id: forstaa-2-3
- Modul: 2 · Prompts
- Niveau: 1
- Læringsmål (én sætning): Brugeren kan gøre en prompt til en skabelon med pladsholdere, som kan deles uden kundenavne og fortrolige tal.
- Rytme: kort
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-prompt-03`, som er planlagt i repoet, men ikke skrevet. Ny tekst.
- Anslået tid: 7 min.
- Opdateret: 8. december 2026

## Miwas indledning
- Med kontekst: Du har {opgave_1}, og den kommer igen i næste uge. Skriv prompten én gang, og gem den, så du kun skal skifte det ud, der er nyt.
- Fallback: De fleste opgaver kommer igen. Skriv prompten én gang, og gem den, så du kun skal skifte det ud, der er nyt.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En skabelon er en prompt, hvor det, der skifter fra gang til gang, er skiftet ud med felter i kantede parenteser.

  Gør tre ting:

  - **Find det, der skifter.** Kunde, dato, beløb, årsag. Skriv det som felter: [kunde], [dato], [hvad der er sket].
  - **Behold det, der altid gælder.** Tone, længde, format og grænser. Det er det, der gør skabelonen god.
  - **Fjern det, der ikke må deles.** Kundenavne, priser, rabatter og personoplysninger hører ikke hjemme i en skabelon, andre kan åbne.

  Sådan ser det ud:

  "Skriv et udkast til et svar til [kundetype], der har oplevet [problem]. Årsagen er [årsag]. Næste skridt er [hvad der sker hvornår]. Tonen er rolig og venlig, i du-form. Højst 120 ord. Lov ikke kompensation."

  Gem skabelonerne ét sted, hvor du kan finde dem: et dokument, en note eller et projekt i dit AI-værktøj. Giv hver skabelon et navn, der siger, hvad den er til.

  Tre til fem skabeloner dækker det meste af en arbejdsuge. Ret skabelonen, hver gang du retter det samme i svaret to gange.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: ret prompten
- Opgave, egen opgave (med pladsholdere): Tag en prompt, du har brugt til {opgave_1}, eller skriv en ny. Gør den til en skabelon med felter, som en kollega kan bruge. Der må ikke stå navne, priser eller personoplysninger i den.
- Opgave, egen opgave (fallback): Tag en prompt, du har brugt for nylig, eller skriv en ny. Gør den til en skabelon med felter, som en kollega kan bruge. Der må ikke stå navne, priser eller personoplysninger i den.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Gør prompten nedenfor til en skabelon, som alle hos Nordlys kan bruge, når en kunde klager over en forsinkelse.
- Opgave, rollevariant salg: Gør denne prompt til en skabelon: "Skriv en opfølgning til Rasmus hos Fjordlys Møbler efter mødet i går. Vi aftalte 8 % rabat på returgebyret og nyt møde 14. november. Kort og venlig."
- Opgave, rollevariant marketing: Gør denne prompt til en skabelon: "Skriv et LinkedIn-opslag om, at Bølgegrøn Kaffe har valgt Nordlys som lager. Nævn, at de sparer 12 % på fragten. Højst 80 ord, i vores tone."
- Opgave, rollevariant økonomi: Gør denne prompt til en skabelon: "Forklar Mette, hvorfor omsætning lager endte på 17,93 mio. kr. mod budget 17,5 mio. kr. i 2026. Højst 100 ord, uden fagsprog."
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Prompt, der skal rettes: "Skriv et svar til Hanne hos Bølgegrøn Kaffe om, at ordre 40118, 40127 og 40133 er forsinket, fordi Vestvind Transport er en dag bagud. Næste levering er fredag kl. 7–10. Rolig og venlig tone, højst 120 ord. Lov ikke kompensation."
- Kriterier:
  1. id: felter | beskrivelse: Det, der skifter fra gang til gang, er skrevet som felter.
  2. id: fast_del | beskrivelse: Tone, længde eller grænser er beholdt i skabelonen.
  3. id: intet_fortroligt | beskrivelse: Skabelonen indeholder ikke navne, ordrenumre, priser eller personoplysninger. | skal: ja
- Hint 1: Hvad i prompten er anderledes næste gang, en kunde klager?
- Hint 2: Navnet, firmaet, ordrenumrene, årsagen og tidspunktet skal være felter. Tonen, længden og "lov ikke kompensation" skal blive.
- Hint 3 (eksempel på god løsning): "Skriv et svar til [kontaktperson, rolle] hos en kunde om, at [antal] leverancer er forsinket, fordi [årsag]. Næste levering er [dag og tidsrum]. Rolig og venlig tone, højst 120 ord. Lov ikke kompensation."
- Facit (kun lette typer): Felter: kontaktperson, kunde, ordrer, årsag, næste levering. Beholdes: tone, længde og grænsen om kompensation. I salgsvarianten skal rabatten også være et felt, i marketingvarianten kundenavn og besparelse, i økonomivarianten post, beløb og år.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: Den samme prompt med "Hanne" rettet til "kunden" og ordrenumrene bevaret.

## Miwas afrunding
Nu har du en skabelon, du kan bruge igen. I næste modul lærer du at fange det, AI finder på.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvor man gemmer skabeloner. Projekter, skills og gemte prompts hedder noget forskelligt i de tre værktøjer og er dækket i værktøjsforløbene.
- Kilde til fakta: Beskrivelsen af `core-prompt-03` i `content/curriculum.md`. Tallene i rollevarianterne er eksempler; rabatten på 8 % og besparelsen på 12 % er opdigtede til øvelsen og findes ikke i Nordlys' filer.
