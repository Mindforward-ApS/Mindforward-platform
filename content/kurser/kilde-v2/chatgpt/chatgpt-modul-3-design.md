# ChatGPT · Modul 3: Design

*Lav design, der ser professionelt ud og ligner jer.*

Skrevet efter `lektionsskabelon.md` (med afsnittet KLIK SELV), `specifikationer/chatgpt.md` og `pensumkort-data.json`. Udkast, 15. december 2026.

| Lektion | Måltype | Format | Hjælp | Kæde | Tid |
| --- | --- | --- | --- | --- | --- |
| 3.1 Skriv en bestilling, en designer kunne bruge | Formulering | Tekst → Tekstfelt → Quiz | Vist | Design | 8 min. |
| 3.2 Vis ChatGPT, hvad du mener | Formulering | Tekst → Tekstfelt → Quiz | Støttet | Design | 8 min. |
| 3.3 Få det til at ligne jer | Betjening | Tekst → Klik selv → Quiz | Vist | Jeres stil | 6 min. |
| 3.4 Lav billeder, der passer til jeres stil | Formulering | Tekst → Tekstfelt → Quiz | Støttet | Jeres stil | 8 min. |
| 3.5 Lav en præsentation, folk kan følge | Betjening + skrivning | Tekst → Klik selv → Tekstfelt → Quiz | Selv | Jeres stil | 10 min. |
| 3.6 Ret, til det er godt | Formulering | Tekst → Tekstfelt → Quiz | Selv | Design | 8 min. |
| 3.7 Lav en side, der kan klikkes | Tilsyn | Video → Klik selv → Quiz | Vist | ingen | 7 min. |

Modulets job: Brugeren lærer de vaner, der gør forskellen på et design, man kan se er lavet med AI, og et, man kan sende til en kunde. Brugeren er ikke designer. De skal kunne tre ting: bestille præcist, vise, hvad de mener, og se, hvad der er galt.

Samme opgave går igennem hele modulet: en one-pager og fem slides til nye kunder om Nordlys' lager, i Nordlys' CVI. Brugeren kan vælge sin egen opgave.

**Ny fil til hele modulet:** Nordlys Logistiks slidesæt med logo, farver og skrifttyper, og ét ældre one-pager, som Nordlys er glad for. Samme materiale som i Claude- og Copilot-forløbet. Indholdet til slides kan hentes fra `salgspraesentation-2026.md` og `prisliste-2026.csv`.

Quizzen til hver lektion ligger i `kilde-v2/quiz/chatgpt-modul-3.json`.

---

# Lektion 3.1: Skriv en bestilling, en designer kunne bruge

- id: chatgpt-3-1
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): Du kan skrive en designbestilling med fem dele: formål, modtager, budskab, format og udtryk.
- Rytme: standard
- Plankrav hos OpenAI: Alle abonnementer.
- Status hos OpenAI: Lektionen handler om at bestille og nævner ingen knapper. Ingen TJEK.
- Anslået tid: 8 min.
- Opdateret: 15. december 2026
- Måltype: Formulering
- Hjælp: Vist
- Kæde: Design

## Miwas indledning
- Med kontekst: Hej {fornavn}. Nu skal du lave noget, der skal ses, ikke kun læses. Det starter med bestillingen, og den tager dig cirka otte minutter at lære.
- Fallback: Nu skal du lave noget, der skal ses, ikke kun læses. Det starter med bestillingen, og den tager dig cirka otte minutter at lære.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): ChatGPT kan lave billeder, præsentationer, dokumenter og små sider. Det, du får, er et første udkast.

  Brug det, når du ellers ville starte på en tom side. Du sparer den første time, men du skal stadig rette.

  Det meste dårlige AI-design skyldes en bestilling på én linje. Så gætter ChatGPT, og gættet ligner alt andet. En god bestilling har fem dele:

  - **Formål:** Hvad skal modtageren gøre bagefter? Booke et møde, sige ja, ringe.
  - **Modtager:** Hvem ser det, og hvor? En indkøber på mobilen er ikke en direktør ved et møde.
  - **Budskab:** Den ene ting, de skal huske. Har du tre, har du ingen.
  - **Format:** A4, slide eller opslag, og hvor det skal bruges.
  - **Udtryk:** tre ord, fx roligt, præcist, nordisk. "Flot" siger ikke noget, for alle vil have det flot.

  Den del, der oftest mangler, er budskabet.

  Sådan ser forskellen ud:

  Svag: "Lav en flyer om vores lager."

  God: "Lav en one-pager på A4 til nye webshopkunder, som overvejer at flytte deres lager. De skal booke et møde med os bagefter. Budskab: Ordrer før kl. 14 bliver sendt samme dag. Det skal kunne sendes som pdf efter et første opkald. Udtryk: roligt, præcist, nordisk."

  Den gode bestilling er længere. Til gengæld skal du rette mindre bagefter.
- Teaser til næste lektion (vises sidst, 5–10 sek.): Et stillbillede af Nordlys' gamle one-pager ved siden af skrivefeltet med teksten "Næste gang: Vis ChatGPT, hvad du mener". Den viser, hvor man starter, ikke hvordan. TJEK: Formatet er Tekst; teaseren kan også vises som et kort klip, hvis lektionen får video.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint 1, hint 2, løsning (Vist)
- Opgave, egen opgave (med pladsholdere): Tænk på noget, du snart skal lave inden for {opgave_1}, og som {modtagere} skal se. Skriv en designbestilling med de fem dele. Du behøver ikke sende den endnu. Fjern navne og fortrolige tal.
- Opgave, egen opgave (fallback): Tænk på noget, du snart skal lave, som andre skal se: et opslag, en one-pager eller et par slides. Skriv en designbestilling med de fem dele. Du behøver ikke sende den endnu. Fjern navne og fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Nordlys vil vinde nye kunder som Bølgegrøn Kaffe, så de ikke ender med at klage. Kim skal lave en one-pager til nye kunder om Nordlys' lager. Skriv bestillingen med de fem dele.
- Opgave, rollevariant salg: Skriv bestillingen på en one-pager, du kan sende efter et første møde med en ny webshopkunde. Det skal få kunden til at bede om et tilbud.
- Opgave, rollevariant marketing: Skriv bestillingen på et LinkedIn-opslag om, at Nordlys har kølelager. Det skal få webshops med kaffe og vin til at kontakte jer.
- Opgave, rollevariant økonomi: Skriv bestillingen på én slide til ledelsesmødet om, hvordan lagerbelægningen udvikler sig frem mod jul. Ledelsen skal beslutte, om der skal lejes ekstra plads.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): `salgspraesentation-2026.md` og `lagerbelaegning-uge-40-52.csv` fra Nordlys' filer kan bruges til case og rollevarianter.
- Kriterier:
  1. id: formaal | beskrivelse: Siger, hvad modtageren skal gøre bagefter.
  2. id: modtager | beskrivelse: Siger, hvem der ser det, og hvor.
  3. id: budskab | beskrivelse: Har ét budskab, ikke en liste af emner.
  4. id: format_udtryk | beskrivelse: Siger format og udtryk med konkrete ord, ikke kun "flot" eller "professionelt".
- Hint 1: Forestil dig, at modtageren har set dit materiale i fem sekunder. Hvad skal de huske, og hvad skal de gøre?
- Hint 2: Skriv fem korte linjer med overskrifterne formål, modtager, budskab, format og udtryk. Udtrykket er tre ord.
- Hint 3 (eksempel på god løsning): "Lav en one-pager på A4 til nye webshopkunder, som overvejer at flytte deres lager. Formål: De skal booke et møde med os. Modtager: ejeren af en mindre webshop, som læser det på computeren efter et første opkald. Budskab: Ordrer før kl. 14 bliver sendt samme dag. Format: A4, sendes som pdf. Udtryk: roligt, præcist, nordisk."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Lav et flot og professionelt one-pager om vores lager, kapacitet, priser, levering og service."

## Miwas afrunding
Din bestilling har nu alt, ChatGPT skal bruge. Næste gang viser du den et eksempel, så den kan se, hvad du mener.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Kun listen over, hvad ChatGPT kan lave. De fem dele forælder ikke.
- Kilde til fakta: Specifikationen for ChatGPT-forløbet, 14. december 2026. Fakta om Nordlys fra `salgspraesentation-2026.md`.

---

# Lektion 3.2: Vis ChatGPT, hvad du mener

- id: chatgpt-3-2
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): Du kan bruge en referencefil og sige, hvad der skal efterlignes, og hvad der skal skiftes ud.
- Rytme: standard
- Plankrav hos OpenAI: Plus. Øvelsen kan tages på alle abonnementer, fordi brugeren skriver beskeden, der følger med referencen.
- Status hos OpenAI: Referencefiler er beskrevet på OpenAIs hjælpeside om dokumenter, regneark og præsentationer i Work, set 14. december 2026. TJEK: om en reference også virker i almindelig chat på Free og Go.
- Anslået tid: 8 min.
- Opdateret: 15. december 2026
- Måltype: Formulering
- Hjælp: Støttet
- Kæde: Design

## Miwas indledning
- Med kontekst: Husker du "Skriv en bestilling, en designer kunne bruge", {fornavn}? Din bestilling er klar. Nu giver du den et eksempel med, så ChatGPT ikke skal gætte stilen. Det tager cirka otte minutter.
- Fallback: Husker du "Skriv en bestilling, en designer kunne bruge"? Din bestilling er klar. Nu giver du den et eksempel med, så ChatGPT ikke skal gætte stilen. Det tager cirka otte minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Kræver Plus. Er du på Free, kan du stadig tage øvelsen.

  En reference er en fil, du viser ChatGPT som eksempel. Det kan være en one-pager, en slide eller et dokument.

  Brug den, når du har en bestemt stil i hovedet. Det er svært at beskrive en stil med ord og let at vise den.

  Uden reference bliver resultatet pænt, men det kunne være fra hvem som helst. Med reference ligner det noget, I har lavet.

  Sådan bruger du en reference:

  - **Brug noget, I selv har lavet og er glade for.** Et gammelt one-pager, et slidesæt, et nyhedsbrev.
  - **Sig, hvad den skal beholde.** Opsætning, farver, tone, rækkefølge.
  - **Sig, hvad den skal skifte ud.** Som regel indholdet.

  Et godt eksempel:

  "Behold overskrifter, tabelopsætning og tone fra det her one-pager, og fyld det med indholdet fra mine noter."

  Siger du kun "lav noget i den her stil", gætter ChatGPT på, hvad stilen er. Måske kopierer den den gamle tekst med.

  Brug ikke andres design som reference, heller ikke en konkurrents. Reglerne står i Forstå AI-lektionen "Brug AI-billeder uden at bryde ophavsretten".
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint efter 2 forsøg (Støttet)
- Opgave, egen opgave (med pladsholdere): Tag bestillingen fra sidst, eller en ny opgave inden for {opgave_1}. Vælg en fil, I selv har lavet og er glade for. Skriv den besked, der følger med filen: Sig, hvilken fil det er, hvad ChatGPT skal beholde, og hvad den skal skifte ud. Fjern navne og fortrolige tal.
- Opgave, egen opgave (fallback): Tag bestillingen fra sidst, eller en ny opgave fra dit arbejde. Vælg en fil, I selv har lavet og er glade for. Skriv den besked, der følger med filen: Sig, hvilken fil det er, hvad ChatGPT skal beholde, og hvad den skal skifte ud. Fjern navne og fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim skal lave det nye one-pager til kunder som Bølgegrøn Kaffe. Nordlys' gamle one-pager er vedhæftet som reference. Skriv beskeden, der følger med.
- Opgave, rollevariant salg: Du skal lave et tilbud til Fjordlys Møbler. Brug Nordlys' standardkontrakt som reference for opsætningen. Skriv beskeden, der følger med.
- Opgave, rollevariant marketing: Du skal lave december-udgaven af nyhedsbrevet. Brug oktober-kladden som reference. Skriv beskeden, der følger med.
- Opgave, rollevariant økonomi: Du skal lave en ny side til budgetopfølgningen. Brug sidste kvartals side i Budget 2026 som reference. Skriv beskeden, der følger med.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ny fil: Nordlys' gamle one-pager. Til rollevarianterne: `standardkontrakt-3pl.md`, `nyhedsbrev-oktober-kladde.md` og Budget 2026 (`budget.json`).
- Kriterier:
  1. id: bestemt_fil | beskrivelse: Peger på en bestemt fil som reference.
  2. id: behold | beskrivelse: Siger, hvad der skal beholdes, fx opsætning, farver eller tone.
  3. id: skift | beskrivelse: Siger, hvad der skal skiftes ud, fx indholdet.
  4. id: eget_materiale | beskrivelse: Bruger eget materiale som reference, ikke andres design. | skal: ja
- Hint 1: Hvad er det ved den gamle fil, du gerne vil have igen? Og hvad må ikke komme med?
- Hint 2: Skriv to sætninger. Den første begynder med "Behold". Den anden begynder med "Skift ud".
- Hint 3 (eksempel på god løsning): "Det vedhæftede one-pager er vores fra 2025, og vi er glade for det. Behold opsætningen med overskrift øverst, de tre kolonner og tabellen nederst, og behold farverne og tonen. Skift indholdet ud med teksten fra mine noter om lageret. Brug ikke den gamle tekst."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Lav noget i samme stil som den brochure fra en konkurrent, jeg har fundet på nettet."

## Miwas afrunding
Nu ved ChatGPT, hvad den skal beholde, og hvad den skal skifte ud. Næste gang i den her kæde, i "Ret, til det er godt", lærer du at sige, hvad der er galt med udkastet.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Plankravet og om referencer kun virker i Work. Vanen med at sige "behold" og "skift ud" forælder ikke.
- Kilde til fakta: OpenAIs hjælpeside om dokumenter, regneark og præsentationer i Work, set 14. december 2026 (via specifikationen).

---

# Lektion 3.3: Få det til at ligne jer

- id: chatgpt-3-3
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): Du kan gemme virksomhedens fil som skabelon og bygge nyt i den, så CVI'en følger med hver gang.
- Rytme: kort
- Plankrav hos OpenAI: Plus. TJEK. Klik selv foregår i øvelseskopien, så Free kan tage lektionen.
- Status hos OpenAI: Template Creator, Bibliotek og @Documents, @Spreadsheets og @Presentations set 14. december 2026 (via specifikationen). TJEK: om skabeloner kan deles med hele arbejdsområdet. TJEK: Template Creators navn i en konto med dansk sprog.
- Anslået tid: 6 min.
- Opdateret: 15. december 2026
- Måltype: Betjening
- Hjælp: Vist
- Kæde: Jeres stil

## Miwas indledning
- Med kontekst: {fornavn}, du skal ikke forklare jeres logo og farver hver gang. Nu gemmer du dem én gang, så de følger med. Det tager cirka seks minutter.
- Fallback: Du skal ikke forklare jeres logo og farver hver gang. Nu gemmer du dem én gang, så de følger med. Det tager cirka seks minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Kræver Plus. Er du på Free, klikker du dig igennem i øvelseskopien.

  En skabelon er en fil, ChatGPT bruger som fast form, når den laver nye filer. CVI er jeres visuelle identitet: logo, farver og skrifttyper.

  Brug en skabelon, så alt, I laver, ligner jer, uden at I skal forklare det hver gang. Skal du bare lave én ting i en bestemt stil, er en reference nok.

  Forskellen:

  - **En reference** er til én opgave. Du viser den, og så er den brugt.
  - **En skabelon** gemmer du og bruger igen og igen.

  Sådan gør du:

  - **Find skabelonerne under Bibliotek.** Her åbner du Template Creator og gemmer jeres fil.
  - **Start nyt i skabelonen.** I skrivefeltet skriver du @Presentations, @Documents eller @Spreadsheets og vælger jeres skabelon.
  - **Lad en, der kender jeres CVI, vælge filen.** Ellers gemmer du en gammel udgave med det forkerte logo.

  Skabeloner, du laver på web, og skabeloner, du gemmer på computeren, er adskilte. Lav dem ét sted.

  Tjek tre ting hver gang, før du deler:

  - **Logoet** er det rigtige og ikke tegnet om.
  - **Farverne** passer.
  - **Skrifttypen** er jeres.
- Teaser til næste lektion (vises sidst, 5–10 sek.): Den nye præsentation i Nordlys' skabelon med et tomt billedfelt og teksten "Næste gang: Lav billeder, der passer til jeres stil". Den viser, hvor man starter, ikke hvordan.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: sidemenu med Bibliotek, Bibliotek med Template Creator, filvælger med Nordlys' filer, gemt skabelon, skrivefelt med @-menuen (@Documents, @Spreadsheets, @Presentations).
- Hjælp: Vist. Markering og hints fra start.
- Miwas indledning: Du gemmer Nordlys' slidesæt som skabelon og starter en ny præsentation i den. Jeg giver dig én ting ad gangen.
- Trin:
  1. instruktion: Skabelonerne ligger samme sted som jeres filer. Åbn Bibliotek. | mål: Bibliotek | kvittering: Her ligger dine filer, billeder og skabeloner. | fejlklik: Plugins: Det er forbindelser til andre programmer. Du leder efter Bibliotek. | hint: Bibliotek lyser op
  2. instruktion: Åbn det sted, hvor du laver en ny skabelon. | mål: Template Creator | kvittering: Her gemmer du en fil som fast form. | fejlklik: En fil i listen: Den åbner bare filen. Du skal lave en skabelon. | hint: Template Creator lyser op
  3. instruktion: Vælg den fil, der har Nordlys' logo, farver og skrifttyper. | mål: Nordlys slidesæt | kvittering: Det er den fil, CVI'en skal hentes fra. | fejlklik: Salgspræsentation 2026: Den har indholdet, men ikke CVI'en. Vælg slidesættet. | hint: Nordlys slidesæt lyser op
  4. instruktion: Gem skabelonen. | mål: Gem | kvittering: Gemt. Nu kan du bruge den igen og igen. | fejlklik: Luk: Så bliver skabelonen ikke gemt. | hint: Gem lyser op
  5. instruktion: Start en ny præsentation i skabelonen. Brug @ i skrivefeltet. | mål: @Presentations → Nordlys slidesæt | kvittering: Den nye præsentation bruger nu jeres logo, farver og skrifttyper. | fejlklik: @Documents: Det er til dokumenter. Du skal lave en præsentation. | hint: @Presentations lyser op
- Miwas afrunding: Skabelonen er gemt. Tjek logo, farver og skrifttype, før du deler noget fra den.

## Miwas afrunding
Nu ligner det, du laver, Nordlys fra start. Næste gang skal billederne også passe til jeres stil.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnet Template Creator, at den ligger under Bibliotek, @-navnene i skrivefeltet, plankravet og om web og computer stadig er adskilte. Forskellen på reference og skabelon og de tre ting at tjekke forælder ikke.
- Kilde til fakta: Specifikationen for ChatGPT-forløbet (set i ChatGPT 14. december 2026). Ny fil: Nordlys' slidesæt med CVI.

---

# Lektion 3.4: Lav billeder, der passer til jeres stil

- id: chatgpt-3-4
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): Du kan bestille billeder, der hænger sammen indbyrdes, og rette ét sted ad gangen.
- Rytme: standard
- Plankrav hos OpenAI: Alle abonnementer, med få billeder på Free. TJEK: det præcise antal på Free og Go.
- Status hos OpenAI: ChatGPT Images 2.5 kom 8. september 2026 med mere præcis redigering (OpenAIs udgivelsesnoter, set 14. december 2026).
- Anslået tid: 8 min.
- Opdateret: 15. december 2026
- Måltype: Formulering
- Hjælp: Støttet
- Kæde: Jeres stil

## Miwas indledning
- Med kontekst: Husker du "Få det til at ligne jer", {fornavn}? Skabelonen styrer logo, farver og skrifttyper. Nu skal billederne også passe ind. Det tager cirka otte minutter.
- Fallback: Husker du "Få det til at ligne jer"? Skabelonen styrer logo, farver og skrifttyper. Nu skal billederne også passe ind. Det tager cirka otte minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): ChatGPT kan lave billeder ud fra en beskrivelse og rette i dem bagefter. Det virker på alle abonnementer, men Free giver kun få billeder.

  Brug det til illustrationer i slides, opslag og interne materialer. Skal I bruge billeder af jeres egne folk eller jeres egne varer, så tag rigtige fotos.

  Beder du om tre billeder hver for sig, får du tre stilarter. Fire vaner får dem til at hænge sammen:

  - **Beskriv fire ting hver for sig:** motiv, stil, lys og format.
  - **Skriv én stilbeskrivelse,** og brug den ordret til alle billeder i samme materiale. Gem den, så du kan kopiere den.
  - **Ret ét sted ad gangen,** og sig, hvad der skal blive, som det er. "Gør himlen grå. Behold lastbilen og vinklen."
  - **Lad jeres logo være.** Sæt det på bagefter. ChatGPT tegner det om, og så er det ikke jeres logo længere.

  Et eksempel på en stilbeskrivelse:

  "Stil: rolige fotos med naturligt dagslys, lidt kølige farver, ingen tekst i billedet, meget luft omkring motivet. Format: 16:9 til slides."

  Brug den samme beskrivelse til lagerhallen, varebilen og pakkebordet. Så ser de ud, som om de er taget samme dag.

  Ophavsret og mærkning af AI-billeder står i Forstå AI-lektionen "Brug AI-billeder uden at bryde ophavsretten".
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: hint efter 2 forsøg (Støttet)
- Opgave, egen opgave (med pladsholdere): Tænk på et materiale inden for {opgave_1}, som skal have flere billeder. Skriv en stilbeskrivelse på tre linjer, og skriv så en bestilling på ét billede, der bruger den. Send bestillingen, og ret ét sted i billedet bagefter. Ingen rigtige personer, logoer eller varemærker.
- Opgave, egen opgave (fallback): Tænk på et materiale fra dit arbejde, som skal have flere billeder. Skriv en stilbeskrivelse på tre linjer, og skriv så en bestilling på ét billede, der bruger den. Send bestillingen, og ret ét sted i billedet bagefter. Ingen rigtige personer, logoer eller varemærker.
- Opgave, eksempel-case (Bølgegrøn Kaffe): Kim skal bruge tre billeder til det nye one-pager til kunder som Bølgegrøn Kaffe: lagerhallen, en varebil og pakkebordet. Skriv stilbeskrivelsen på tre linjer, og bestil det første billede.
- Opgave, rollevariant salg: Du skal bruge billeder til fem slides til et salgsmøde med en vinhandel. Skriv stilbeskrivelsen, og bestil billedet til forsiden: kølelageret.
- Opgave, rollevariant marketing: Du skal bruge en serie på tre opslag op til jul. Skriv stilbeskrivelsen, og bestil det første billede: pakker klar til afsendelse.
- Opgave, rollevariant økonomi: Du skal bruge ét billede til forsiden af kvartalsrapporten. Skriv en stilbeskrivelse, der kan bruges igen næste kvartal, og bestil billedet.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Intet. Øvemiljøet viser et færdigt billede som svar. TJEK: om øvemiljøet kan lave og rette billeder, eller kun vise et fast eksempel.
- Kriterier:
  1. id: genbrugelig_stil | beskrivelse: Stilbeskrivelsen er skrevet, så den kan bruges ordret til flere billeder.
  2. id: motiv_format | beskrivelse: Bestillingen siger motiv og format.
  3. id: ingen_personer_logoer | beskrivelse: Indeholder ikke rigtige personer, logoer eller andres varemærker. | skal: ja
- Hint 1: Hvad skal være ens på alle billederne, og hvad er forskelligt? Det, der er ens, er stilbeskrivelsen.
- Hint 2: Skriv stilbeskrivelsen som tre linjer: stil, lys og format. Skriv så motivet for sig i bestillingen.
- Hint 3 (eksempel på god løsning): "Stilbeskrivelse: Rolige fotos med naturligt dagslys og lidt kølige farver. Ingen tekst og ingen logoer i billedet, meget luft omkring motivet. Format 16:9 til slides. Bestilling: Brug stilbeskrivelsen. Motiv: en lys lagerhal med reoler med paller, set fra gangen. Ingen personer." Rettelse: "Gør reolerne lidt lavere. Behold lyset og vinklen."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Lav et flot billede af vores lager med vores logo på væggen og Kim foran."

## Miwas afrunding
Din stilbeskrivelse kan du bruge igen til alle billeder i materialet. Næste gang samler du det hele i en præsentation, og der klarer du det selv.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Antallet af billeder på Free og Go, versionsnavnet ChatGPT Images 2.5, og hvor godt redigeringen holder resten af billedet. De fire vaner forælder ikke.
- Kilde til fakta: OpenAIs udgivelsesnoter, set 14. december 2026 (via specifikationen).

---

# Lektion 3.5: Lav en præsentation, folk kan følge

- id: chatgpt-3-5
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): Du kan få en præsentation, hvor hver slide har ét budskab, og godkender dispositionen, før der bliver lavet slides.
- Rytme: dobbelt øvelse
- Plankrav hos OpenAI: Plus. Klik selv foregår i øvelseskopien, så Free kan tage lektionen.
- Status hos OpenAI: Work og @Presentations set 14. december 2026 (via specifikationen). TJEK: hvilke filtyper præsentationen kan hentes som. TJEK: hvad vælgeren mellem Chat og Work hedder i en konto med dansk sprog.
- Anslået tid: 10 min.
- Opdateret: 15. december 2026
- Måltype: Betjening + skrivning
- Hjælp: Selv
- Kæde: Jeres stil

## Miwas indledning
- Med kontekst: Husker du "Lav billeder, der passer til jeres stil", {fornavn}? Du har skabelonen og billederne. Nu bliver det til en præsentation, og den klarer du selv. Det tager cirka ti minutter.
- Fallback: Husker du "Lav billeder, der passer til jeres stil"? Du har skabelonen og billederne. Nu bliver det til en præsentation, og den klarer du selv. Det tager cirka ti minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Kræver Plus. Er du på Free, klikker du dig igennem i øvelseskopien.

  I Work kan ChatGPT bygge en præsentation som en fil, du kan rette i. Work er den måde at arbejde på, hvor ChatGPT løser en hel opgave. Du skifter til den med vælgeren ved skrivefeltet.

  Brug det til første udkast, når du har indholdet, men ikke slidesene. Skal du bare have tre punkter til et møde, er en almindelig chat nok.

  Tre vaner gør præsentationen til en, folk kan følge:

  - **Få dispositionen først.** Bed om én linje pr. slide, og ret den, før der bliver lavet noget. Det er meget lettere at flytte en linje end en færdig slide.
  - **Skriv ét budskab pr. slide som overskrift.** "Ordrer før kl. 14 bliver sendt samme dag", ikke "Levering". Læser man kun overskrifterne, skal man forstå hele præsentationen.
  - **Sig, hvad publikum skal gøre efter den sidste slide.** Booke et møde, sige ja, bede om et tilbud.

  Vælg @Presentations og jeres skabelon, så slidesene ligner jer.

  Tjek tal og navne mod kilden, før du viser noget. En pæn slide kan godt vise et forkert tal. Hold mindst ét tal op mod filen, som i lektionen "Analysér et regneark".

  Ret i resultatet ét sted ad gangen: "Slide tre har for meget tekst. Skær ned til tre punkter, og behold resten."
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## KLIK SELV
- Skærme: skrivefelt med vælgeren Chat/Work, vedhæft-menu med Nordlys' filer, @-menuen med @Presentations og Nordlys' skabelon, tre færdige bestillinger at vælge imellem.
- Hjælp: Selv. Ingen hints og ingen markering.
- Miwas indledning: Du bestiller en disposition til fem slides om Nordlys' lager. Gør det i den rækkefølge, du synes giver mening. Jeg siger kun til, hvis noget er forkert.
- Trin:
  1. instruktion: Skift til den måde at arbejde på, hvor ChatGPT laver en fil. | mål: Work | kvittering: Du er i Work. | fejlklik: Tænk: Det gør svaret grundigere, men giver dig ikke en fil. | hint: ingen hints
  2. instruktion: Vedhæft notatet med indholdet til præsentationen. | mål: Plusknappen → Salgspræsentation 2026 | kvittering: Notatet er vedhæftet. | fejlklik: Lønoversigt: Den hører ikke hjemme i en kundepræsentation. | hint: ingen hints
  3. instruktion: Vælg, at det skal være en præsentation i Nordlys' skabelon. | mål: @Presentations → Nordlys slidesæt | kvittering: Præsentationen bliver lavet i jeres skabelon. | fejlklik: @Documents: Det giver et dokument, ikke slides. | hint: ingen hints
  4. instruktion: Vælg den bestilling, der giver dig det rigtige første skridt, og send den. | mål: "Lav først en disposition med én linje pr. slide til fem slides. Hver linje er et budskab. Lav ingen slides, før jeg har godkendt den." | kvittering: Du får dispositionen først og kan rette den, før der bliver lavet slides. | fejlklik: "Lav fem flotte slides om vores lager": Så får du færdige slides uden at have set dispositionen. | hint: ingen hints
- Miwas afrunding: Dispositionen er på vej. Nu skal overskrifterne gøres til budskaber.

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: ingen hints (Selv). Hint 1–3 bruges kun i "Tag med" og ved gennemgang bagefter.
- Opgave, egen opgave (med pladsholdere): Vælg noget inden for {opgave_2}, som du snart skal vise til {modtagere}. Skriv en disposition på fem slides, hvor hver overskrift er en hel sætning med et budskab, og hvor den sidste slide siger, hvad publikum skal gøre. Fjern navne og fortrolige tal.
- Opgave, egen opgave (fallback): Vælg noget fra dit arbejde, som du snart skal vise til andre. Skriv en disposition på fem slides, hvor hver overskrift er en hel sætning med et budskab, og hvor den sidste slide siger, hvad publikum skal gøre. Fjern navne og fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): ChatGPT har lavet en disposition til fem slides om Nordlys' lager til nye kunder som Bølgegrøn Kaffe. Overskrifterne er Baggrund, Lager, Priser, Levering og Afslutning. Skriv dem om, så hver er et budskab. Brug tallene fra Nordlys' filer.
- Opgave, rollevariant salg: Skriv overskrifterne om til et salgsmøde med Kragsø Vin, der overvejer kølelager. Den sidste slide skal få dem til at bede om et tilbud.
- Opgave, rollevariant marketing: Skriv overskrifterne om til en kort præsentation for salgsteamet om julekampagnen. Den sidste slide skal sige, hvad sælgerne skal gøre i uge 47.
- Opgave, rollevariant økonomi: Skriv overskrifterne om til ledelsesmødet om lagerbelægningen frem mod jul. Den sidste slide skal bede ledelsen om en beslutning om ekstra plads.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Dispositionen med de fem overskrifter: Baggrund, Lager, Priser, Levering, Afslutning. Nordlys' filer: `salgspraesentation-2026.md`, `prisliste-2026.csv`, `lagerbelaegning-uge-40-52.csv`, `moedereferat-driftsmoede-uge-40.md`.
- Kriterier:
  1. id: budskab_pr_slide | beskrivelse: Hver overskrift er en hel sætning med et budskab.
  2. id: sidste_slide | beskrivelse: Den sidste slide siger, hvad publikum skal gøre.
  3. id: tal_fra_kilden | beskrivelse: Tallene stammer fra filerne eller fra brugerens egne kilder og er ikke opfundet.
- Hint 1: Læs kun overskrifterne højt. Forstår man, hvad du vil sige, uden at se resten?
- Hint 2: Skriv hver overskrift som en sætning med et udsagnsord og gerne et tal. Den sidste overskrift begynder med det, publikum skal gøre.
- Hint 3 (eksempel på god løsning): "1. Webshops vokser hurtigere end deres lager. 2. Vi har 6.500 m² lager, også med køl. 3. Lagerplads koster 32 kr. pr. palle pr. uge. 4. Ordrer før kl. 14 bliver sendt samme dag. 5. Book et møde, så sender vi et tilbud inden for to hverdage."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "1. Om os. 2. Vores lager. 3. Priser. 4. Levering. 5. Spørgsmål?"

## Miwas afrunding
Fem overskrifter, man kan forstå uden resten. Det er en præsentation, folk kan følge. Med den er kæden om jeres stil færdig.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnet Work, vælgeren ved skrivefeltet, @Presentations, plankravet og filtyperne. De tre vaner forælder ikke.
- Kilde til fakta: Specifikationen for ChatGPT-forløbet (14. december 2026). Bygger på den gamle lektion 6.3 "Få en færdig præsentation eller rapport". Tallene i hint 3 fra `salgspraesentation-2026.md`.
- Genbrug: Fra den gamle 6.3 er tankegangen bag "Hvem der skal se det", rettelsen ét sted ad gangen og tjek af tallene beholdt i teksten. Den gamle frie opgave (bestil en hel præsentation) er skiftet ud med specifikationens øvelse (skriv overskrifterne om), fordi klik selv nu dækker bestillingen.

---

# Lektion 3.6: Ret, til det er godt

- id: chatgpt-3-6
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): Du kan se, hvad der er galt med et design, og sige det, så ChatGPT kan rette det.
- Rytme: standard
- Plankrav hos OpenAI: Alle abonnementer.
- Status hos OpenAI: Lektionen handler om at vurdere og rette og nævner ingen knapper. Ingen TJEK.
- Anslået tid: 8 min.
- Opdateret: 15. december 2026
- Måltype: Formulering
- Hjælp: Selv
- Kæde: Design

## Miwas indledning
- Med kontekst: Husker du "Vis ChatGPT, hvad du mener", {fornavn}? Med bestilling og reference har du et godt udkast. Nu gør du det færdigt, og det klarer du selv. Det tager cirka otte minutter.
- Fallback: Husker du "Vis ChatGPT, hvad du mener"? Med bestilling og reference har du et godt udkast. Nu gør du det færdigt, og det klarer du selv. Det tager cirka otte minutter.

## SE
- Type: tekst
- Tekst eller opsummering (maks. 300 ord): Første udkast er sjældent godt. Forskellen ligger i rettelserne.

  Rettelserne tager dig fra "pænt nok" til noget, du vil sende til en kunde. Du behøver ikke være designer. Du skal kunne se, hvad der er galt, og sige det.

  Kig efter fem ting, i den rækkefølge:

  - **Kan jeg se budskabet på tre sekunder?**
  - **Er der for meget på siden?**
  - **Peger øjet det rigtige sted hen først?**
  - **Er der luft omkring tingene?**
  - **Ligner det os?**

  Sig, hvad der er galt, og hvorfor. "Gør det pænere" giver bare et nyt gæt.

  Svag: "Det ser rodet ud."

  God: "Der er tre ting, der kæmper om opmærksomheden. Gør overskriften størst, og flyt prislisten ned."

  Ret én ting ad gangen. Så kan du se, om rettelsen virkede, og ChatGPT laver ikke det om, der allerede var godt.

  To tricks, når du sidder fast:

  - **Bed om tre varianter,** når du ikke selv ved, hvad du vil have. Så kan du pege på den, der er tættest på.
  - **Bed ChatGPT holde udkastet op mod din bestilling** og sige, hvor det afviger. Så får du rettelserne serveret.
- Video, titel: ingen
- Video, længde: ingen
- Video, manuskript: ingen

## PRØV
- Type: fri opgave
- Hjælp i øvelsen: ingen hints (Selv). Hint 1–3 bruges kun i "Tag med" og ved gennemgang bagefter.
- Opgave, egen opgave (med pladsholdere): Tag et udkast, ChatGPT har lavet til dig inden for {opgave_1}, eller den one-pager, der vises herunder. Gå de fem ting igennem. Skriv så rettelsen til ChatGPT: peg på et bestemt sted, sig, hvad der er galt, og hvorfor, og bed om én ændring. Fjern navne og fortrolige tal.
- Opgave, egen opgave (fallback): Tag et udkast, ChatGPT har lavet til dig, eller den one-pager, der vises herunder. Gå de fem ting igennem. Skriv så rettelsen til ChatGPT: peg på et bestemt sted, sig, hvad der er galt, og hvorfor, og bed om én ændring. Fjern navne og fortrolige tal.
- Opgave, eksempel-case (Bølgegrøn Kaffe): ChatGPT har lavet den one-pager til nye kunder, som skulle have fået Bølgegrøn Kaffe til at blive. Den har fire skrifttyper, ingen overskrift og logoet i tre størrelser. Find de to vigtigste ting at rette, og skriv rettelsen til ChatGPT.
- Opgave, rollevariant salg: Et tilbud til Fjordlys Møbler har prisen gemt nederst på side to. Skriv rettelsen.
- Opgave, rollevariant marketing: Et opslag om julefrister har fem farver og ingen dato i overskriften. Skriv rettelsen.
- Opgave, rollevariant økonomi: En slide om budgettet har tolv tal i samme størrelse og ingen konklusion. Skriv rettelsen.
- Materiale til øvelsen (svag prompt, tre valgmuligheder osv.): Ny fil: en one-pager med fire skrifttyper, ingen overskrift og logoet i tre størrelser. Facit til at bedømme valget af ting at rette: Der mangler en overskrift med budskabet (punkt 1), og der er for meget på siden, fordi skrifttyper og logoer kæmper om opmærksomheden (punkt 2 og 5).
- Kriterier:
  1. id: bestemt_sted | beskrivelse: Peger på et bestemt sted i udkastet.
  2. id: hvad_og_hvorfor | beskrivelse: Siger, hvad der er galt, og hvorfor.
  3. id: en_ad_gangen | beskrivelse: Beder om én ændring ad gangen.
- Hint 1: Start med den første af de fem ting. Kan du se budskabet på tre sekunder?
- Hint 2: Skriv rettelsen i to dele: hvad der er galt, og hvad ChatGPT skal gøre. Gem resten til næste rettelse.
- Hint 3 (eksempel på god løsning): "Siden har ingen overskrift, så man kan ikke se budskabet med det samme. Sæt en overskrift øverst: 'Ordrer før kl. 14 bliver sendt samme dag'. Gør den til det største på siden. Behold resten, som det er." Næste rettelse: "Brug kun én skrifttype, den fra skabelonen, og vis logoet én gang, øverst til venstre."
- Facit (kun lette typer): ikke relevant
- Testeksempel, god besvarelse: som hint 3
- Testeksempel, svag besvarelse: "Det ser rodet ud. Gør det pænere og mere professionelt."

## Miwas afrunding
Du sagde, hvad der var galt, og hvorfor. Det er den rettelse, der virker. Med den er kæden om design færdig.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Intet. Lektionen handler om tankegang.
- Kilde til fakta: Ingen produktfakta i lektionen. Specifikationens "Let øvelse (hvad mangler)" er lagt ind i den frie opgave, fordi pensumkortet kun har ét tekstfelt.

---

# Lektion 3.7: Lav en side, der kan klikkes

- id: chatgpt-3-7
- Modul: 3 · Design
- Niveau: 2
- Læringsmål (én sætning): Du kan gøre en idé til en lille side, man kan klikke rundt i og vise til andre.
- Rytme: kort
- Plankrav hos OpenAI: Plus, Pro, Business og Enterprise. På Enterprise skal en administrator slå det til. Klik selv foregår i øvelseskopien, så Free kan tage lektionen.
- Status hos OpenAI: Sites set på OpenAIs hjælpeside "Creating and using ChatGPT Sites", 14. december 2026 (via specifikationen). På Enterprise er offentlig udgivelse slået fra som standard. TJEK: hvad valgene for, hvem der må se siden, hedder. TJEK: navnet på den private forhåndsvisning i en konto med dansk sprog.
- Anslået tid: 7 min.
- Opdateret: 15. december 2026
- Måltype: Tilsyn
- Hjælp: Vist
- Kæde: ingen

## Miwas indledning
- Med kontekst: {fornavn}, nogle idéer forstår man først, når man kan klikke i dem. Nu får du ChatGPT til at bygge en lille side. Det tager cirka syv minutter.
- Fallback: Nogle idéer forstår man først, når man kan klikke i dem. Nu får du ChatGPT til at bygge en lille side. Det tager cirka syv minutter.

## SE
- Type: video
- Tekst eller opsummering (maks. 300 ord): Kræver Plus. På Enterprise skal en administrator slå det til. Er du på Free, klikker du dig igennem i øvelseskopien.

  Sites er en funktion, hvor ChatGPT bygger en lille hjemmeside eller et enkelt værktøj. Du beskriver den, ChatGPT bygger den, og du kan klikke rundt i den.

  Brug den til at vise en idé til kolleger, før nogen bygger den rigtigt, eller til et lille internt opslagsværk. Den erstatter ikke jeres rigtige hjemmeside.

  Sådan gør du:

  - **Start i Work.** Skriv "website" eller @Sites i skrivefeltet.
  - **Beskriv skærm for skærm,** hvad brugeren skal kunne. "Forsiden viser tre ydelser. Klik på en ydelse, så ser man prisen."
  - **Giv den jeres one-pager som reference,** så siden ligner jer.
  - **Se den privat først.** Klik rundt, og bed om én ændring ad gangen.
  - **Udgiv kun, når du ved, hvem der kan se den.** På Enterprise er offentlig udgivelse slået fra som standard.

  Læg aldrig persondata eller fortrolige tal på en side. Reglerne for deling står i "Del et svar eller en samtale".
- Video, titel: Fra idé til en side, du kan klikke i
- Video, længde: 1:45
- Video, manuskript:
  1. skærm: skrivefeltet med vælgeren Chat/Work | speak: Kim har en idé. Nye kunder spørger om det samme hver gang: Hvad koster det, og hvornår bliver min ordre sendt? Hvad nu, hvis de kunne klikke sig frem til svaret?
  2. skærm: Work er valgt, @Sites står i skrivefeltet | speak: En lille side som den bygger ChatGPT med Sites. Kim starter i Work og skriver @Sites.
  3. skærm: beskrivelsen står i skrivefeltet, Nordlys' one-pager er vedhæftet | speak: Så beskriver han siden skærm for skærm. Forsiden viser tre ydelser. Klik på en, og man ser prisen og fristen. Han vedhæfter jeres one-pager, så siden ligner Nordlys.
  4. skærm: ChatGPT bygger, fremdrift vises | speak: Nu bygger ChatGPT. Det tager lidt tid. Kim følger med, men han behøver ikke gøre noget.
  5. skærm: den private forhåndsvisning med forsiden | speak: Siden er klar, og kun Kim kan se den. Han klikker rundt, præcis som en kunde ville gøre.
  6. skærm: Kim klikker på Lager og ser prisen | speak: Prisen for lagerplads står rigtigt. Men knappen til at booke et møde mangler.
  7. skærm: rettelsen står i skrivefeltet | speak: Han beder om én ændring: Tilføj en knap til at booke et møde nederst på hver side. Behold resten.
  8. skærm: den rettede side | speak: Knappen er der. Resten er uændret.
  9. skærm: valget af, hvem der må se siden | speak: Til sidst vælger han, hvem der må se den. Siden er til kollegerne, så den bliver i virksomheden. Står der fortrolige tal på en side, skal den slet ikke udgives.
  10. skærm: Nordlys-siden i fuld størrelse | speak: En idé, man kan klikke i, på et kvarter. Nu prøver du selv.

## KLIK SELV
- Skærme: skrivefelt med vælgeren Chat/Work, færdig beskrivelse i skrivefeltet, ChatGPT der bygger, privat forhåndsvisning, tre færdige ændringsønsker, valget af, hvem der må se siden.
- Hjælp: Vist. Markering og hints fra start.
- Miwas indledning: Du bygger den side, du lige så Kim bygge. Beskrivelsen står klar. Jeg giver dig én ting ad gangen.
- Trin:
  1. instruktion: Sites ligger i den måde at arbejde på, hvor ChatGPT løser en hel opgave. Skift til den. | mål: Work | kvittering: Du er i Work. | fejlklik: Tænk: Det gør svaret grundigere, men bygger ikke en side. | hint: Work lyser op
  2. instruktion: Beskrivelsen af siden står klar i skrivefeltet. Send den. | mål: Send | kvittering: ChatGPT bygger siden. Følg med, du behøver ikke gøre noget. | fejlklik: Plusknappen: One-pageren er allerede vedhæftet. Send beskrivelsen. | hint: Send lyser op
  3. instruktion: Siden er klar. Åbn den, så kun du kan se den. | mål: Privat forhåndsvisning | kvittering: Her kan du klikke rundt, uden at andre ser siden. | fejlklik: Del: Så viser du den til andre, før du har set den. | hint: Den private forhåndsvisning lyser op
  4. instruktion: Knappen til at booke et møde mangler. Vælg den rettelse, der giver dig den uden at lave resten om. | mål: "Tilføj en knap til at booke et møde nederst på hver side. Behold resten, som det er." | kvittering: Én ændring, og resten bliver, som det er. | fejlklik: "Gør siden bedre": Så gætter ChatGPT og laver måske det om, der var godt. | hint: Den rigtige rettelse lyser op
  5. instruktion: Siden er til kollegerne. Vælg, hvem der må se den. | mål: Kun personer i virksomheden | kvittering: Siden kan kun ses af jeres egne folk. | fejlklik: Alle med linket: Så kan alle, der får linket, se den. Siden er kun til kollegerne. | hint: Valget lyser op
- Miwas afrunding: Siden er bygget, rettet og delt med de rigtige. Husk: ingen persondata og ingen fortrolige tal på en side.

## Miwas afrunding
Nu kan du vise en idé, i stedet for at forklare den. Næste modul handler om at dele dit arbejde med kollegerne.

## Noter til vedligehold
- Hvad i lektionen kan blive forældet (funktioner, knapper, plankrav): Navnet Sites, @Sites, at man starter i Work, plankravet, administratorens rolle på Enterprise og navnene på valgene for, hvem der må se siden. TJEK: "Kun personer i virksomheden" er et pladsholdernavn.
- Kilde til fakta: OpenAIs hjælpeside "Creating and using ChatGPT Sites", set 14. december 2026 (via specifikationen).

---

# Tag med: Modul 3 · Design

Det her er ikke en lektion. Kopiér det, du kan bruge.

**Bestillingen i fem dele**
- Formål: Hvad skal modtageren gøre bagefter?
- Modtager: Hvem ser det, og hvor?
- Budskab: Den ene ting, de skal huske.
- Format: A4, slide eller opslag, og hvor det skal bruges.
- Udtryk: tre ord, fx roligt, præcist, nordisk.

**Skabelon til en bestilling**
> Lav [format] til [modtager], som [situation]. Formål: De skal [handling] bagefter. Budskab: [én sætning]. Udtryk: [tre ord].

**Når du viser en reference**
> Behold [opsætning, farver, tone] fra den vedhæftede fil. Skift indholdet ud med [mine noter]. Brug ikke den gamle tekst.

**Reference eller skabelon**
- Reference: til én opgave.
- Skabelon: gemmes og bruges igen. Tjek logo, farver og skrifttype, før du deler.

**Billeder, der hænger sammen**
> Stil: [stil], [lys], [farver]. Ingen tekst og ingen logoer i billedet. Format: [format].
- Brug stilbeskrivelsen ordret til alle billeder. Ret ét sted ad gangen. Sæt logoet på bagefter.

**Præsentationen**
> Lav først en disposition med én linje pr. slide til [antal] slides. Hver linje er et budskab. Lav ingen slides, før jeg har godkendt den.
- Overskriften er en hel sætning. Den sidste slide siger, hvad publikum skal gøre. Tjek tallene mod kilden.

**De fem ting, du kigger efter**
1. Kan jeg se budskabet på tre sekunder?
2. Er der for meget på siden?
3. Peger øjet det rigtige sted hen først?
4. Er der luft omkring tingene?
5. Ligner det os?

**En god rettelse**
> [Hvad der er galt], fordi [hvorfor]. [Én ændring]. Behold resten, som det er.

**En side, der kan klikkes**
- Beskriv skærm for skærm. Se den privat først. Udgiv kun, når du ved, hvem der kan se den. Ingen persondata og ingen fortrolige tal.
