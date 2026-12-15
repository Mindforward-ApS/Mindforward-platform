# Forstå AI · Modul 2: Prompts

*Få et godt svar første gang, og et bedre anden gang.*

Ny udgave 15. december 2026 efter `lektionsskabelon.md`, formatreglerne og pensumkortet. Bygger på de korrekturlæste lektioner i `kilde/forstaa-ai/`. Niveau 1.

Modulet er én kæde, "Prompts": Brugeren skriver en prompt i 2.1, gør svaret godt i 2.2 og gemmer prompten som skabelon i 2.3. Hjælpen trappes ned fra Vist til Støttet til Selv.

| Lektion | Måltype | Hjælp | Format | Rytme | Tid |
| --- | --- | --- | --- | --- | --- |
| 2.1 Skriv din første gode prompt | Formulering | Vist | Video → Tekstfelt → Quiz | standard | 10 min. |
| 2.2 Gør et middelmådigt svar godt | Formulering | Støttet | Tekst → Tekstfelt → Quiz | standard | 9 min. |
| 2.3 Gem dine bedste prompts som skabeloner | Dømmekraft | Selv | Tekst → Let øvelse → Quiz | kort | 7 min. |

---

# Lektion 2.1: Skriv din første gode prompt

- id: forstaa-ai-2-1
- Modul: 2 · Prompts
- Niveau: 1
- Måltype: Formulering
- Hjælp: Vist
- Kæde: Prompts
- Læringsmål (én sætning): Du kan skrive en prompt, der beskriver opgave, kontekst, modtager, format og grænser.
- Rytme: standard
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-prompt-01`, som er godkendt i den gamle form. TJEK: Microsofts fire led, hvis Microsoft ændrer sin promptmodel.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Hej {fornavn}. I dag skriver du en prompt til en opgave, du har som {rolle}, først som du plejer og så med fem ting mere. Det tager ti minutter, og prompten bruger du igen i de næste to lektioner.
- Fallback: I dag skriver du en prompt til en opgave fra dit arbejde, først som du plejer og så med fem ting mere. Det tager ti minutter, og prompten bruger du igen i de næste to lektioner.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): En prompt er den besked, du skriver til AI. Den er alt, AI ved om din opgave.

  En god prompt er til at få et svar, du kan bruge første gang. Så slipper du for at rette i et svar, der kunne være skrevet til hvem som helst.

  Fortæl fem ting:

  - **Opgaven.** Hvad skal den lave? "Skriv et udkast til et svar på en klage."
  - **Konteksten.** Hvad er der sket? "Vores fragtpartner er en dag forsinket. Næste levering kommer fredag kl. 7–10."
  - **Modtageren.** Hvem læser det, og hvordan skal det lyde? "En indkøbschef, der er sur. Rolig og venlig tone, du-form."
  - **Formatet.** Hvordan skal svaret se ud? "En mail på højst 120 ord."
  - **Grænserne.** Hvad må den ikke? "Lov ikke kompensation."

  Du behøver ikke alle fem hver gang. Men mangler svaret noget, er det næsten altid, fordi én af de fem manglede i prompten.

  Bruger du Copilot, kender du måske Microsofts fire led: mål, kontekst, kilde og forventning. Det er den samme tanke med andre ord. "Kilde" er den fil eller mail, svaret skal bygge på, og den hører til under konteksten.

  Skriv prompten som til en dygtig vikar på første dag: Personen kan sit fag, men kender hverken jer eller kunden.
- Video, titel: Fem ting, en god prompt fortæller
- Video, længde: 1:50
- Video, manuskript:
  1. Animation: En kort prompt står i et skrivefelt: "Skriv et svar på en klage." Et pænt, men tomt svar ruller frem.
     Speak: "Her er en prompt, de fleste kunne skrive. Svaret er pænt. Og det kunne være skrevet til hvem som helst."
  2. Animation: En figur med navneskiltet "Vikar, første dag" sætter sig ved et skrivebord. Over hovedet en tænkeboble med spørgsmålstegn.
     Speak: "Tænk på AI som en dygtig vikar på første dag. Vikaren kan sit fag, men kender hverken jer eller kunden. Alt, vikaren ved, er det, du skriver."
  3. Animation: Fem kort glider ind én ad gangen og lægger sig under prompten: "Opgave", "Kontekst", "Modtager", "Format", "Grænser". Hvert kort fyldes med eksemplet fra teksten.
     Speak: "Fortæl derfor fem ting. Opgaven: hvad skal den lave. Konteksten: hvad er der sket. Modtageren: hvem læser det, og hvordan skal det lyde. Formatet: hvordan skal svaret se ud. Og grænserne: hvad må den ikke."
  4. Animation: De fem kort smelter sammen til én længere prompt. Et nyt svar ruller frem med fredag kl. 7–10 og en rolig tone. Ordet "kompensation" står ikke i det.
     Speak: "Nu får du et svar til din modtager. Med årsagen, med tidspunktet og uden løfter, du ikke må give."
  5. Animation: Et af kortene, "Grænser", trækkes ud igen, og et løfte om rabat dukker op i svaret.
     Speak: "Du behøver ikke alle fem hver gang. Men mangler svaret noget, er det næsten altid, fordi én af de fem manglede."
  6. Animation: Prompten står alene i skrivefeltet med en blinkende markør.
     Speak: "Nu er det din tur. Skriv først, som du plejer. Skriv den så om med de fem ting."
  7. Teaser (8 sek.). Animation: Et svar står på skærmen. Det meste er godt, men én sætning er stiv, og afslutningen er for lang. En markør blinker under svaret.
     Speak: "Næste gang starter du her: med et svar, der næsten er godt nok."

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Du bruger tid på {opgave_1}. Bed AI om hjælp til én af dem, præcis som du ville gøre i dag. Én kort besked er nok. Skriv så prompten om, så den har de fem ting med. Du skriver til {modtagere}, så sig det. Sammenlign de to svar, og skriv én sætning til mig om forskellen. Skriv ikke navne eller fortrolige tal.
- Opgave, egen opgave (fallback): Vælg en opgave, du skal løse i denne uge, og bed AI om hjælp, præcis som du ville gøre i dag. Én kort besked er nok. Skriv så prompten om, så den har de fem ting med. Sammenlign de to svar, og skriv én sætning til mig om forskellen. Skriv ikke navne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Du er Kim Lund hos Nordlys Logistik. Bølgegrøn Kaffe har klaget over tre forsinkede leverancer. Bed AI om hjælp til at svare, som du ville gøre i dag. Skriv så prompten om med de fem ting. Du ved: Fragtpartneren er en dag forsinket, næste levering kommer fredag kl. 7–10, og du må ikke love kompensation. Sammenlign de to svar.
- Opgave, rollevariant salg: Du skal skrive til Fjordlys Møbler, som er utilfredse med returgebyrerne. Bed AI om hjælp, som du ville gøre i dag. Skriv så prompten om med de fem ting. Du ved: 34 returer i september, 8 skyldes transportskader, der er møde i morgen kl. 14, og du må ikke love, at gebyret frafaldes. Sammenlign de to svar.
- Opgave, rollevariant marketing: Du skal skrive et LinkedIn-opslag om, at Nordlys har travlt op til jul. Bed AI om hjælp, som du ville gøre i dag. Skriv så prompten om med de fem ting. Du ved: Sidste frist for ordrer flyttes til kl. 13 i uge 47–51, opslaget skal følge toneguiden, og det må ikke love levering til jul. Sammenlign de to svar.
- Opgave, rollevariant økonomi: Du skal forklare direktøren, hvorfor omsætningen ligger over budget. Bed AI om hjælp, som du ville gøre i dag. Skriv så prompten om med de fem ting. Du ved: Posten 'Omsætning lager' ender på 17,93 mio. kr. mod et budget på 17,5 mio. kr., fjerde kvartal er en prognose, og direktøren vil have højst 100 ord. Sammenlign de to svar.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ingen filer til egen opgave. Til rollevarianterne: toneguiden og Budget 2026 fra Nordlys' filer. Platformen gemmer brugerens sidste prompt, så den kan vises igen i 2.2.
- Kriterier:
  1. id: opgave_kontekst | beskrivelse: Den nye prompt siger, hvad AI skal lave, og beskriver situationen.
  2. id: modtager_format_graense | beskrivelse: Den nye prompt angiver, hvem der læser svaret, hvordan det skal se ud eller lyde, og mindst én ting, svaret ikke må indeholde eller love.
  3. id: brugbart | beskrivelse: Det nye svar kan bruges uden større omskrivning, og brugeren beskriver forskellen fra første forsøg.
  4. id: intet_fortroligt | beskrivelse: Ingen af de to prompts indeholder navne på rigtige personer, personoplysninger eller fortrolige tal. | skal: ja
- Hint 1: Gå de fem igennem én ad gangen. Hvilken manglede i din første prompt?
- Hint 2: De fleste glemmer modtageren og grænserne. Hvem læser det, og hvad må der ikke stå?
- Hint 3 (eksempel på god løsning): Først: "Skriv et svar til en kunde, der klager over forsinkede leverancer." Derefter: "Skriv et udkast til et svar på en klage fra en erhvervskunde. Situationen: Tre leverancer er kommet en dag for sent, fordi vores fragtpartner er forsinket. Næste levering kommer fredag kl. 7–10. Modtageren er indkøbschef og overvejer at skifte leverandør. Tonen skal være rolig og venlig, i du-form. Højst 120 ord. Beklag, forklar årsagen, og sig, hvornår næste levering kommer. Lov ikke kompensation." Til sidst: "Første svar var en skabelon, der kunne sendes til enhver. Det nye nævner årsagen og fredag kl. 7–10 og lover ikke noget."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Skriv et bedre svar til kunden, og gør det professionelt." Eller en prompt med kundens navn, mail og ordrenumre.

## Miwas afrunding
Det var forskellen på et svar til hvem som helst og et svar til din modtager. Gem prompten. Næste gang tager du det svar, den gav, og gør det færdigt uden at starte forfra.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Microsofts fire led, hvis Microsoft ændrer sin promptmodel. Resten er uafhængigt af værktøj.
- Kilde til fakta: `core-prompt-01` i repoet (de fem byggesten og sagen om Bølgegrøn Kaffe). Microsofts fire led fra gennemgangen af Copilot-kurserne 8. december 2026. Tallene til rollevarianterne fra `core-mail-01`, mødereferatet fra uge 40 og Budget 2026.
- Ændret 15. december 2026: Den gamle rytme "prøv først" (PRØV 1 → SE → PRØV 2) er lagt sammen til én fri opgave efter videoen, fordi pensumkortet siger Video → Tekstfelt. Brugeren skriver stadig først, som de plejer, og derefter med de fem ting.

---

# Lektion 2.2: Gør et middelmådigt svar godt

- id: forstaa-ai-2-2
- Modul: 2 · Prompts
- Niveau: 1
- Måltype: Formulering
- Hjælp: Støttet
- Kæde: Prompts
- Læringsmål (én sætning): Du kan forbedre et svar med opfølgninger, der siger præcist, hvad der skal ændres, og ved, hvornår en ny samtale er bedre.
- Rytme: standard
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-prompt-02`, som er godkendt i den gamle form. Ingen TJEK.
- Anslået tid: 9 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Husker du de fem ting fra Skriv din første gode prompt, {fornavn}? Opgave, kontekst, modtager, format og grænser. I dag tager du svaret fra din prompt og gør det færdigt. Første svar er sjældent det, du sender, og det er hurtigere at sige, hvad der skal ændres, end at starte forfra.
- Fallback: Husker du de fem ting fra Skriv din første gode prompt? Opgave, kontekst, modtager, format og grænser. I dag tager du svaret fra din prompt og gør det færdigt. Første svar er sjældent det, du sender, og det er hurtigere at sige, hvad der skal ændres, end at starte forfra.
- Stillbillede: De fem kort samlet til én prompt, fra trin 4 i videoen i 2.1.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En opfølgning er en ny besked i samme samtale, der siger, hvad der skal ændres i svaret. AI kan se hele samtalen, så du behøver ikke skrive opgaven igen.

  Opfølgninger er til at gøre et halvgodt svar færdigt. Bliv i samtalen, og ret svaret, som du ville rette en kollegas tekst.

  Sig præcist, hvad der skal ændres:

  - **Længde.** "Skær det ned til fem linjer." "Uddyb andet afsnit med et eksempel."
  - **Tone.** "Mere direkte." "Mindre undskyldende. Vi beklager én gang, ikke tre."
  - **Indhold.** "Fjern afsnittet om rabat. Det har vi ikke lovet." "Tilføj, at næste levering kommer fredag."
  - **Alternativer.** "Giv mig tre udgaver af første sætning."

  "Gør det bedre" virker ikke. AI ved ikke, hvad du synes er galt, så den ændrer det forkerte.

  Peg på stedet. "I andet afsnit" eller "sætningen, der begynder med Vi forstår" er bedre end "et sted i midten".

  Start en ny samtale, når:

  - **Emnet skifter.** Det gamle emne påvirker de nye svar.
  - **Samtalen er blevet lang.** AI begynder at glemme det, I aftalte i starten.
  - **Du har rettet tre gange uden at komme nærmere.** Så var prompten forkert. Skriv en ny med det, du har lært.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hints vises: Støttet. Hint 1 først efter 2 forsøg, derefter hint 2 og løsningen.
- Opgave, egen opgave (med pladsholdere): Tag prompten, du skrev i Skriv din første gode prompt, og få svaret frem igen. Har du den ikke, så bed om et udkast til noget, du skal skrive til {modtagere}. Gør svaret bedre med mindst to opfølgninger, der hver siger præcist, hvad der skal ændres. Skriv ikke navne eller fortrolige tal.
- Opgave, egen opgave (fallback): Tag prompten, du skrev i Skriv din første gode prompt, og få svaret frem igen. Har du den ikke, så bed om et udkast til en tekst, du skal skrive i denne uge. Gør svaret bedre med mindst to opfølgninger, der hver siger præcist, hvad der skal ændres. Skriv ikke navne eller fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Tag prompten til svaret på Bølgegrøn Kaffes klage fra sidst, og få udkastet frem igen. Gør det bedre med mindst to opfølgninger, der hver siger præcist, hvad der skal ændres.
- Opgave, rollevariant salg: Tag prompten til Fjordlys Møbler fra sidst, eller bed om et udkast til en mail til en kunde, der synes, Nordlys' pris for lagerplads er for høj. Gør det bedre med mindst to opfølgninger.
- Opgave, rollevariant marketing: Tag prompten til LinkedIn-opslaget fra sidst, eller bed om et udkast til indledningen på Nordlys' nyhedsbrev om julesæsonen. Gør det bedre med mindst to opfølgninger.
- Opgave, rollevariant økonomi: Tag prompten til forklaringen til direktøren fra sidst, og få udkastet frem igen. Gør det bedre med mindst to opfølgninger.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Brugerens sidste prompt fra 2.1 vises over skrivefeltet, hvis den findes. Rollevarianterne kræver ingen filer.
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
Sådan gør du et udkast færdigt. Næste gang gemmer du prompten som en skabelon, så du ikke skal gøre arbejdet igen.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvor lange samtaler værktøjerne kan holde styr på. Rådet om at starte forfra efter tre forsøg holder uanset.
- Kilde til fakta: `core-prompt-02` i repoet.

---

# Lektion 2.3: Gem dine bedste prompts som skabeloner

- id: forstaa-ai-2-3
- Modul: 2 · Prompts
- Niveau: 1
- Måltype: Dømmekraft
- Hjælp: Selv
- Kæde: Prompts
- Læringsmål (én sætning): Du kan gøre en prompt til en skabelon med pladsholdere, som kan deles uden kundenavne og fortrolige tal.
- Rytme: kort
- Plankrav: Ingen. Lektionen er uafhængig af værktøj.
- Status: Bygger på `core-prompt-03`, som er planlagt i repoet, men ikke skrevet. Ingen TJEK.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026

## Miwas indledning
- Med kontekst: Husker du, hvordan du rettede svaret i Gør et middelmådigt svar godt, {fornavn}? Den prompt virker nu. {opgave_1} kommer igen i næste uge, så i dag gemmer du prompten, så du kun skal skifte det ud, der er nyt. Du klarer den selv i dag.
- Fallback: Husker du, hvordan du rettede svaret i Gør et middelmådigt svar godt? Den prompt virker nu. De fleste opgaver kommer igen, så i dag gemmer du prompten, så du kun skal skifte det ud, der er nyt. Du klarer den selv i dag.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): En skabelon er en prompt, hvor det, der skifter fra gang til gang, står som felter i kantede parenteser. Resten står fast.

  En skabelon er til de opgaver, der kommer igen. Du skriver prompten én gang og udfylder kun felterne næste gang.

  Gør tre ting:

  - **Find det, der skifter.** Kunde, dato, beløb, årsag. Skriv det som felter: [kunde], [dato], [hvad der er sket].
  - **Behold det, der altid gælder.** Tone, længde, format og grænser. Det er det, der gør skabelonen god.
  - **Fjern det, der ikke må deles.** Kundenavne, priser, rabatter og personoplysninger hører ikke hjemme i en skabelon, andre kan åbne.

  Sådan ser det ud:

  "Skriv et udkast til et svar til [kundetype], der har oplevet [problem]. Årsagen er [årsag]. Næste skridt er [hvad der sker hvornår]. Tonen er rolig og venlig, i du-form. Højst 120 ord. Lov ikke kompensation."

  Gem skabelonerne ét sted, hvor du kan finde dem: et dokument, en note eller et projekt i dit AI-værktøj. Giv hver skabelon et navn, der siger, hvad den er til.

  Tre til fem skabeloner dækker det meste af en arbejdsuge. Retter du det samme i svaret to gange, så ret skabelonen.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: ret prompten
- Hints vises: Selv. Ingen hints. Hint 1–3 nedenfor bruges kun til bedømmelse og testsæt.
- Opgave, egen opgave (med pladsholdere): Tag den prompt, du har arbejdet med i de to sidste lektioner, og tilføj det, du rettede i opfølgningerne. Gør den til en skabelon med felter, som en kollega kan bruge til {opgave_1}. Der må ikke stå navne, priser eller personoplysninger i den.
- Opgave, egen opgave (fallback): Tag den prompt, du har arbejdet med i de to sidste lektioner, eller en prompt, du har brugt for nylig. Tilføj det, du rettede i opfølgningerne, og gør den til en skabelon med felter, som en kollega kan bruge. Der må ikke stå navne, priser eller personoplysninger i den.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Gør prompten nedenfor til en skabelon, som alle hos Nordlys kan bruge, når en kunde klager over en forsinkelse.
- Opgave, rollevariant salg: Gør denne prompt til en skabelon: "Skriv en opfølgning til Rasmus hos Fjordlys Møbler efter mødet i går. Vi aftalte 8 % rabat på returgebyret og nyt møde 14. november. Kort og venlig."
- Opgave, rollevariant marketing: Gør denne prompt til en skabelon: "Skriv et LinkedIn-opslag om, at Bølgegrøn Kaffe har valgt Nordlys som lager. Nævn, at de sparer 12 % på fragten. Højst 80 ord, i vores tone."
- Opgave, rollevariant økonomi: Gør denne prompt til en skabelon: "Forklar Mette, hvorfor posten 'Omsætning lager' endte på 17,93 mio. kr. mod budget 17,5 mio. kr. i 2026. Højst 100 ord, uden fagsprog."
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Prompt, der skal rettes: "Skriv et svar til Hanne hos Bølgegrøn Kaffe om, at ordre 40118, 40127 og 40133 er forsinket, fordi Vestvind Transport er en dag bagud. Næste levering er fredag kl. 7–10. Rolig og venlig tone, højst 120 ord. Lov ikke kompensation." Til egen opgave vises brugerens prompt fra 2.1 og opfølgningerne fra 2.2, hvis de findes.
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
Du har skrevet en prompt, gjort svaret færdigt og gemt prompten som skabelon, og den sidste del klarede du selv. I næste modul lærer du at fange det, AI finder på.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Hvor man gemmer skabeloner. Projekter, skills og gemte prompts hedder noget forskelligt i de tre værktøjer og er dækket i værktøjsforløbene.
- Kilde til fakta: Beskrivelsen af `core-prompt-03` i `content/curriculum.md`. Tallene i rollevarianterne er eksempler; rabatten på 8 % og besparelsen på 12 % er opdigtede til øvelsen og findes ikke i Nordlys' filer.
