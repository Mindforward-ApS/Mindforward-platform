# ChatGPT · Modul 2: Tekst og tale

*Fra tom side til færdig tekst.*

Skrevet efter `mindforward-lektionsskabelon.md`, version 1. Udkast, 1. december 2026. Sproget er rettet efter Mindforward sprogguide 5. december 2026.

| Lektion | Rytme | Øvelsestype | Tid |
| --- | --- | --- | --- |
| 2.1 Skriv og ret lange tekster | standard | fri opgave | 10 min. |
| 2.2 Diktér i stedet for at skrive | prøv først | fri opgave + fri opgave | 10 min. |
| 2.3 Lav referat af en optagelse | dobbelt øvelse | hvad mangler + fri opgave | 10 min. |

Bemærk: 2.2 bør først udgives efter 11. december 2026, hvor OpenAI skifter stemmefunktion.

---

# Lektion 2.1: Skriv og ret lange tekster

- id: chatgpt-2-1
- Modul: 2 · Tekst og tale
- Niveau: 2
- Læringsmål (én sætning): Brugeren kan få et langt udkast og rette det ét afsnit ad gangen i stedet for at bede om en helt ny tekst.
- Rytme: standard
- Plankrav hos OpenAI: Gratis
- Status hos OpenAI: Canvas blev fjernet 28. maj 2026 og erstattet af skriveblokke i svaret, med fuldskærmseditor siden juni. Tjekket 20.–26. november 2026. Markering af tekst og versioner: TJEK.
- Anslået tid: 10 min.
- Opdateret: 5. december 2026

## Miwas indledning
- Med kontekst: Så er vi på niveau 2, {fornavn}. Lange tekster bliver sjældent gode i første forsøg. Nu skal du rette i dem i stedet for at bede om en ny.
- Fallback: Så er vi på niveau 2. Lange tekster bliver sjældent gode i første forsøg. Nu skal du rette i dem i stedet for at bede om en ny.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Beder du ChatGPT om en længere tekst, lægger den teksten i en skriveblok i svaret. Blokken kan åbnes i fuld skærm, så du kan læse og rette som i et dokument.

  Den vigtigste vane er at rette i teksten og ikke starte forfra. Beder du om "en ny version", får du en helt anden tekst, og det gode fra første udkast forsvinder.

  Gør sådan:

  1. Få et første udkast.
  2. Læs det, og find det ene sted, der halter mest.
  3. Bed om en ændring kun dér: "Gør andet afsnit kortere, og behold resten uændret."
  4. Gentag, til teksten er klar.

  To ting, der sparer tid:

  - **Stop efter tre rettelser.** Skal du rette mere end det, var bestillingen ikke god nok. Så er det hurtigere at begynde forfra med en bedre beskrivelse.
  - **Ret selv de små ting.** Du kan skrive direkte i blokken. Det er tit hurtigere at rette et ord end at forklare ChatGPT, hvilket ord der skal rettes.

  TJEK: om man kan markere et stykke tekst i blokken og bede om en ændring kun for det markerede, og om blokken gemmer tidligere versioner.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Du nævnte {opgave_1}. Vælg en længere tekst derfra, som du skal skrive snart. Få et udkast, og ret det mindst to gange, ét sted ad gangen. Fjern navne og tal, før du skriver.
- Opgave, egen opgave (fallback): Vælg en længere tekst, som du skal skrive snart. Få et udkast, og ret det mindst to gange, ét sted ad gangen. Fjern navne og tal, før du skriver.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim skal svare på klagen fra Bølgegrøn Kaffe. Få et udkast til svaret, og ret det mindst to gange, ét sted ad gangen, til det kan sendes.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Klagemailen fra Bølgegrøn Kaffe (fast fil i øvemiljøet). TJEK: om øvemiljøet viser lange svar som en blok, der kan rettes afsnit for afsnit.
- Kriterier:
  1. id: afgraenset_rettelse | beskrivelse: Beder om en ændring i en bestemt del af teksten i stedet for at bede om en helt ny tekst.
  2. id: flere_runder | beskrivelse: Retter teksten mindst to gange.
  3. id: bevar_resten | beskrivelse: Siger mindst én gang, hvad der skal blive, som det er.
  4. id: brugbart | beskrivelse: Den endelige tekst kan bruges uden større omskrivning.
- Hint 1: Læs lige udkastet igennem. Hvor ville du selv rette først?
- Hint 2: Peg på stedet, og sig, hvad der skal ske: "Gør indledningen kortere." Skriv også "behold resten".
- Hint 3 (eksempel på god løsning): Første besked: "Skriv et svar til en fast kunde, der klager over en forsinket levering. Vi beklager, forklarer kort, hvad der gik galt, og tilbyder en løsning. Høflig tone, højst 200 ord." Anden: "Gør første afsnit kortere, og behold resten uændret." Tredje: "Afsnittet om løsningen er for vagt. Skriv, at vi leverer næste ordre uden fragt."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Skriv et svar på en klage." Derefter: "Lav en ny version." Derefter: "Prøv igen."

## Miwas afrunding
Du rettede i teksten i stedet for at satse på en helt ny. Næste gang skal du tale til ChatGPT i stedet for at skrive.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Skriveblokkens udseende og funktioner, fuldskærmseditoren. Arbejdsgangen med at rette ét sted ad gangen forælder ikke.
- Kilde til fakta: OpenAIs udgivelsesnoter om canvas og skriveblokke, tjekket 20.–26. november 2026.

---

# Lektion 2.2: Diktér i stedet for at skrive

- id: chatgpt-2-2
- Modul: 2 · Tekst og tale
- Niveau: 2
- Læringsmål (én sætning): Brugeren kan diktere en lang besked med al den baggrund, de ellers ville springe over, og få den gjort til en brugbar tekst.
- Rytme: prøv først
- Plankrav hos OpenAI: Gratis
- Status hos OpenAI: Live Dictation rulles ud til alle abonnementer fra 18. november 2026, uden den gamle grænse på ti minutter. Advanced og Standard Voice udgår 11. december 2026, og GPT-Live bliver standard. Tjekket 20.–26. november 2026. Skal tjekkes igen efter 11. december: TJEK.
- Anslået tid: 10 min.
- Opdateret: 5. december 2026

## Miwas indledning
- Med kontekst: De fleste skriver for kort til ChatGPT, fordi det er besværligt at taste. {fornavn}, vi starter med en øvelse, og forklaringen kommer bagefter.
- Fallback: De fleste skriver for kort til ChatGPT, fordi det er besværligt at taste. Vi starter med en øvelse, og forklaringen kommer bagefter.

## PRØV 1
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Tænk på en opgave inden for {opgave_2}, som er lidt indviklet at forklare. Skriv en prompt, som du plejer, og send den. Fjern navne og tal, før du skriver.
- Opgave, egen opgave (fallback): Tænk på en opgave fra dit arbejde, som er lidt indviklet at forklare. Skriv en prompt, som du plejer, og send den. Fjern navne og tal, før du skriver.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim skal holde et kort oplæg for teamet om, hvad der gik galt med Bølgegrøn Kaffe, og hvad der skal ændres. Skriv en prompt, som du plejer, og bed om et oplæg.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): intet
- Kriterier:
  1. id: sendt | beskrivelse: Har sendt en prompt om en konkret opgave.
  2. id: laest_svar | beskrivelse: Skriver én sætning om, hvad der mangler i svaret, eller hvad der er for generelt.
- Hint 1: Skriv bare, som du plejer. Der er ikke noget rigtigt svar i denne runde.
- Hint 2: Læs svaret. Passer det til din situation, eller kunne det være skrevet til hvem som helst?
- Hint 3 (eksempel på god løsning): "Lav et oplæg om, hvad vi kan lære af en kundeklage." Bagefter: "Svaret er generelt og nævner ikke noget af det, der faktisk skete hos os."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: En prompt uden nogen kommentar til svaret.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Du taler tre til fire gange hurtigere, end du skriver. Derfor får ChatGPT mere at vide, når du dikterer: baggrunden, forbeholdene og det, du er i tvivl om. Det er præcis det, der mangler i en kort prompt.

  Du kan bruge stemmen på to måder:

  - **Diktér.** Tryk på mikrofonen i skrivefeltet, og tal. Det, du siger, bliver til tekst, som du kan rette, før du sender. Brug det til lange beskeder.
  - **Tal sammen.** Du taler frem og tilbage med ChatGPT som i en telefonsamtale. Brug det til at tænke højt, øve en svær samtale eller få sparring på vej til et møde.

  Fortæl tre ting, når du dikterer:

  - **Hvad der er sket.** Tal, som du ville forklare det til en kollega. Det må gerne være rodet.
  - **Hvem det er til, og hvad du vil have ud af det.**
  - **Hvad du vil have tilbage.** "Gør det til et oplæg på fem minutter med tre pointer."

  Diktér ikke navne og fortrolige tal, bare fordi det går hurtigt. Reglerne er de samme, som når du skriver.

  Sidder du i et åbent kontor, kan du skrive på samme måde: langt, rodet og med det hele. Det er længden og baggrunden, der gør forskellen, ikke mikrofonen.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV 2
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Samme opgave igen. Diktér denne gang alt, hvad du ved om den, i mindst et halvt minut, og slut med, hvad du vil have tilbage. Kan du ikke tale lige nu, så skriv, som du ville tale. Fjern navne og tal først.
- Opgave, egen opgave (fallback): Samme opgave igen. Diktér denne gang alt, hvad du ved om den, i mindst et halvt minut, og slut med, hvad du vil have tilbage. Kan du ikke tale lige nu, så skriv, som du ville tale. Fjern navne og tal først.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Oplægget om Bølgegrøn Kaffe igen. Diktér alt, hvad Kim ved: hvad der gik galt, hvordan kunden reagerede, og hvad teamet skal gøre anderledes. Slut med, hvad du vil have tilbage.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): TJEK: om øvemiljøet har diktering. Har det ikke det, gennemføres øvelsen ved at skrive langt, og opgaveteksten skal rettes til.
- Kriterier:
  1. id: baggrund | beskrivelse: Giver væsentligt mere baggrund end i første forsøg: situation, modtager og mål.
  2. id: oensket_resultat | beskrivelse: Slutter med, hvad der skal komme tilbage, fx format eller længde.
  3. id: brugbart | beskrivelse: Svaret kan bruges uden større omskrivning.
  4. id: sammenligning | beskrivelse: Skriver én sætning om forskellen på de to svar.
- Hint 1: Hvad ville du fortælle en kollega, der skulle overtage opgaven fra dig?
- Hint 2: Sig, hvad der er sket, hvem der skal bruge det, og hvad du vil have ud af det. Slut med formatet.
- Hint 3 (eksempel på god løsning): "Okay, jeg skal holde et oplæg for mit team på fem minutter. En fast kunde klagede, fordi to leveringer kom for sent på en måned, og vi svarede først efter tre dage. Kunden var mest sur over, at ingen ringede. Vi har ikke nogen fast regel for, hvem der tager klager, når den ansvarlige er væk. Jeg vil gerne have teamet til at blive enige om en regel, uden at nogen føler sig hængt ud. Lav et oplæg med tre pointer og et spørgsmål til sidst, som vi kan diskutere." Bagefter: "Det andet svar handler om vores sag og kan bruges næsten direkte."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Lav et oplæg om en kundeklage til mit team."

## Miwas afrunding
Der kan du se, hvad en lang besked gør. Næste gang lytter ChatGPT til et helt møde og skriver referatet.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnene på stemmefunktionerne, hvor mikrofonen sidder, og hvad stemmesamtalen kan efter 11. december 2026 (video og skærmdeling kører videre på den gamle funktion, indtil den nye kan det). Teksten nævner med vilje ingen produktnavne.
- Kilde til fakta: OpenAIs udgivelsesnoter og hjælpecenter om diktering og stemme, tjekket 20.–26. november 2026. Tallet "tre til fire gange hurtigere" er en almindelig tommelfingerregel og ikke fra OpenAI; fjern det, hvis I vil have kilde på alt.

---

# Lektion 2.3: Lav referat af en optagelse

- id: chatgpt-2-3
- Modul: 2 · Tekst og tale
- Niveau: 2
- Læringsmål (én sætning): Brugeren kan få en optagelse eller rå mødenoter gjort til et referat med beslutninger, ansvarlige og frister, og tjekke det, før det sendes.
- Rytme: dobbelt øvelse
- Plankrav hos OpenAI: TJEK (hvilket abonnement upload af lyd kræver, er ikke tjekket)
- Status hos OpenAI: Upload af lyd kom 6. oktober 2026. Tjekket 20.–26. november 2026.
- Anslået tid: 10 min.
- Opdateret: 5. december 2026

## Miwas indledning
- Med kontekst: Et referat er først noget værd, når der står, hvem der gør hvad og hvornår. {fornavn}, det er præcis det, du skal have ud af en optagelse eller dine egne noter.
- Fallback: Et referat er først noget værd, når der står, hvem der gør hvad og hvornår. Det er præcis det, du skal have ud af en optagelse eller dine egne noter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Du kan give ChatGPT en lydoptagelse af et møde. Den skriver, hvad der blev sagt, og kan gøre det til et referat. Har du ingen optagelse, virker det samme med dine egne rå noter.

  Bed om tre ting:

  - **Hvad der blev besluttet.**
  - **Hvem der gør hvad.**
  - **Hvornår det skal være gjort.**

  Beder du bare om "et referat", får du en genfortælling af mødet, og den er der ingen, der læser.

  Tjek tre ting, før du sender:

  - **Navne og tal.** Det er dem, der oftest bliver hørt forkert.
  - **Beslutninger.** Blev det besluttet, eller blev det kun foreslået? ChatGPT kan ikke altid høre forskel.
  - **Frister.** Står der en dato, som ingen sagde højt? Så har ChatGPT gættet.

  Spørg ind, når noget er uklart: "Hvor i optagelsen blev det besluttet?" Kan den ikke pege på stedet, skal det ud.

  Optag kun møder, hvor deltagerne ved det og har sagt ja. En optagelse af et kundemøde er fortroligt materiale og hører hjemme på arbejdskontoen. Det lærte du i lektionerne "Vælg den rigtige konto" og "Hold dine data ude af træningen".
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV 1
- Type: hvad mangler
- Opgave, egen opgave (med pladsholdere): En kollega har uploadet en mødeoptagelse og skrevet prompten herunder. Hvad mangler der, før referatet kan sendes til {modtagere}?
- Opgave, egen opgave (fallback): En kollega har uploadet en mødeoptagelse og skrevet prompten herunder. Hvad mangler der, før referatet kan sendes til deltagerne?
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim har uploadet optagelsen fra mødet med Bølgegrøn Kaffe og skrevet prompten herunder. Hvad mangler der?
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): "Lav et referat af det her møde."
- Kriterier:
  1. id: beslutninger_opgaver | beskrivelse: Nævner, at prompten skal bede om beslutninger og opgaver med ansvarlig og frist.
  2. id: modtager_format | beskrivelse: Nævner mindst én ting mere: hvem referatet er til, længde eller format.
- Hint 1: Hvad leder du selv efter først i et referat?
- Hint 2: Tænk på de tre ting fra teksten og på, hvem der skal læse referatet.
- Hint 3 (eksempel på god løsning): "Der mangler, at referatet skal vise beslutninger og opgaver med ansvarlig og frist. Der mangler også, hvem referatet er til, og at det skal være kort."
- Facit (kun lette typer): Prompten mangler: beslutninger, opgaver med ansvarlig og frist, modtager, og længde eller format. Det er også godt at bede ChatGPT markere det, den er i tvivl om.
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Den skal være mere høflig."

## PRØV 2
- Type: fri opgave
- Opgave, egen opgave (med pladsholdere): Find dine noter fra et møde for nylig, og sæt dem ind. Få dem gjort til et referat, du kan sende til {modtagere}, og spørg ind til mindst én beslutning eller frist. Fjern navne og tal først.
- Opgave, egen opgave (fallback): Find dine noter fra et møde for nylig, og sæt dem ind. Få dem gjort til et referat, du kan sende til deltagerne, og spørg ind til mindst én beslutning eller frist. Fjern navne og tal først.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Brug optagelsen fra kundemødet med Bølgegrøn Kaffe. Få den gjort til et referat, Kim kan sende til kunden og teamet, og spørg ind til mindst én beslutning eller frist.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Optagelse fra kundemødet med færdig udskrift (fast fil i øvemiljøet). TJEK: om øvemiljøet kan vise en lydfil med udskrift. Kan det ikke det, bruges udskriften som tekstfil.
- Kriterier:
  1. id: tre_ting | beskrivelse: Beder om beslutninger og opgaver med ansvarlig og frist.
  2. id: tjek | beskrivelse: Spørger ind til mindst én beslutning, et navn, et tal eller en frist i stedet for at tage første udkast for gode varer.
  3. id: brugbart | beskrivelse: Det endelige referat kan sendes uden større omskrivning.
- Hint 1: Start med, hvem referatet er til, og hvad der skal stå i det.
- Hint 2: Vælg én frist eller beslutning i udkastet, og spørg: "Hvor står det?"
- Hint 3 (eksempel på god løsning): Første besked: "Her er mine noter fra et kundemøde. Lav et referat til kunden og mit team: beslutninger først, derefter opgaver med ansvarlig og frist. Højst 150 ord. Markér det, du er i tvivl om." Anden besked: "Du skriver, at vi leverer en ny plan senest fredag. Hvor står det i noterne?" Tredje: "Det blev kun foreslået. Flyt det ned under åbne punkter."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Lav et referat af det her." Ingen opfølgning.

## Miwas afrunding
Du tjekkede, før du sendte, og det er hele pointen. I næste modul får du svar fra dine dokumenter, tal og kilder.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Plankrav og grænser for upload af lyd (længde, filtyper). Tjeklisten med navne, beslutninger og frister forælder ikke.
- Kilde til fakta: OpenAIs udgivelsesnoter om upload af lyd (6. oktober 2026), tjekket 20.–26. november 2026. Reglen om samtykke til optagelse er et generelt råd og ikke juridisk rådgivning.
