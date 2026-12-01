import "server-only";

// Lessons and quiz for the six example courses on Kurser and the Dashboard (LAB_KURSER, Marco 2026-12-01: "få dem til
// at passe med de kurser der ligger i kurser"). Example content until real course data replaces LAB_KURSER. One module
// per course; the number of lessons matches the course card. Server-only: the right answers never reach the browser.

export interface DemoLesson { t: string; min: number; know: [string, string, string]; q: string; opts: [string, string, string]; a: 0 | 1 | 2 }
export interface DemoCourse { slug: string; module: string; lead: string; tryIt: string; lessons: DemoLesson[] }

export const DEMO_FORLOEB: DemoCourse[] = [
  {
    slug: "byg-en-app", module: "Fra idé til app", lead: "Byg din første app med Claude, helt uden at skrive kode selv.",
    tryIt: "Beskriv en lille app, du kunne bruge på jobbet, i fem linjer, og bed Claude om en plan for skærmene.",
    lessons: [
      { t: "Hvad kan Claude bygge?", min: 5, know: ["Claude kan skrive hele små apps ud fra en beskrivelse.", "Du styrer med almindeligt sprog, ikke kode.", "Små, afgrænsede apps lykkes oftest."], q: "Hvilken app lykkes oftest første gang?", opts: ["En lille app med ét klart formål", "En fuld kopi af et stort system", "En app uden beskrivelse"], a: 0 },
      { t: "Beskriv din idé", min: 5, know: ["Start med hvem appen er til, og hvad den skal løse.", "Skriv de vigtigste skærme som en liste.", "Jo mere konkret, jo bedre første udkast."], q: "Hvad skal stå først i din beskrivelse?", opts: ["Farverne", "Hvem appen er til, og hvad den løser", "Navnet på appen"], a: 1 },
      { t: "Det første udkast", min: 5, know: ["Bed om en simpel første version.", "Kør den og se, hvad der virker.", "Ret én ting ad gangen."], q: "Hvad gør du, når første udkast er klar?", opts: ["Kassere det", "Bede om alt på én gang", "Prøve det og rette én ting ad gangen"], a: 2 },
      { t: "Tilføj funktioner", min: 5, know: ["Byg videre i små skridt.", "Fortæl præcis, hvor den nye funktion skal sidde.", "Test efter hver ændring."], q: "Hvordan tilføjer du bedst en ny funktion?", opts: ["I et lille, præcist skridt", "Ved at starte forfra", "Uden at teste"], a: 0 },
      { t: "Ret fejl med Claude", min: 5, know: ["Kopiér fejlbeskeden ind til Claude.", "Fortæl, hvad du forventede skulle ske.", "Bed om en forklaring, ikke kun en rettelse."], q: "Hvad skal Claude have, når noget går galt?", opts: ["Kun ordet 'fejl'", "Fejlbeskeden og hvad du forventede", "Ingenting"], a: 1 },
      { t: "Gør den pæn", min: 5, know: ["Beskriv stilen med få ord, fx 'rolig og luftig'.", "Vis et eksempel, hvis du har et.", "Hold dig til få farver."], q: "Hvordan får du det udseende, du vil have?", opts: ["Skrive 'gør den flot'", "Bede om alle farver", "Beskrive stilen kort og vise et eksempel"], a: 2 },
      { t: "Data og sikkerhed", min: 5, know: ["Læg aldrig rigtige persondata i en testapp.", "Brug opdigtede eksempler.", "Spørg IT, før en app bruges på jobbet."], q: "Hvilke data hører hjemme i en testapp?", opts: ["Opdigtede eksempler", "Rigtige kunders CPR-numre", "Kollegers lønsedler"], a: 0 },
      { t: "Del din app", min: 5, know: ["Lad en kollega prøve appen.", "Saml feedback i en liste.", "Byg version 2 ud fra listen."], q: "Hvad gør du efter den første test med en kollega?", opts: ["Sletter appen", "Samler feedback og bygger version 2", "Ignorerer feedbacken"], a: 1 },
    ],
  },
  {
    slug: "ai-automation", module: "Din første automation", lead: "Lad AI tage de gentagne opgaver, så du får tid til det vigtige.",
    tryIt: "Skriv tre opgaver ned, du gør hver uge, og bed Claude om at foreslå, hvilken der er nemmest at automatisere.",
    lessons: [
      { t: "Hvad er en automation?", min: 8, know: ["En automation er en opgave, der kører af sig selv.", "Den starter, når noget bestemt sker.", "AI kan læse og skrive tekst undervejs."], q: "Hvornår starter en automation?", opts: ["Når noget bestemt sker", "Kun om natten", "Når du genstarter computeren"], a: 0 },
      { t: "Find den rigtige opgave", min: 8, know: ["Vælg en opgave, du gør ofte.", "Den skal følge de samme trin hver gang.", "Start med noget, der ikke er kritisk."], q: "Hvilken opgave er bedst at starte med?", opts: ["Den sjældneste", "En hyppig opgave med faste trin", "Den mest kritiske"], a: 1 },
      { t: "Tegn trinene", min: 8, know: ["Skriv hvert trin ned i rækkefølge.", "Marker hvor AI skal hjælpe.", "Find ud af, hvem der tjekker resultatet."], q: "Hvad gør du, før du bygger?", opts: ["Bygger direkte", "Spørger ingen", "Skriver trinene ned i rækkefølge"], a: 2 },
      { t: "Byg den første version", min: 9, know: ["Start med ét trin, der virker.", "Test med opdigtede data.", "Tilføj næste trin bagefter."], q: "Hvad tester du med?", opts: ["Opdigtede data", "Rigtige kundedata", "Ingenting"], a: 0 },
      { t: "Hold øje med resultatet", min: 8, know: ["Tjek de første resultater selv.", "Lad et menneske godkende vigtige ting.", "Skriv ned, når noget går galt."], q: "Hvem godkender vigtige resultater?", opts: ["Ingen", "Et menneske", "Automationen selv"], a: 1 },
      { t: "Gør den bedre", min: 9, know: ["Ret de fejl, du har skrevet ned.", "Mål hvor meget tid du sparer.", "Del erfaringen med teamet."], q: "Hvordan ved du, om automationen hjælper?", opts: ["Du gætter", "Du sletter den", "Du måler den sparede tid"], a: 2 },
    ],
  },
  {
    slug: "rediger-video", module: "Video med Claude Code", lead: "Klip og rediger video med AI som din hjælper.",
    tryIt: "Beskriv en kort video fra dit arbejde, og bed Claude om en klippeplan med tre scener.",
    lessons: [
      { t: "Kom i gang med Claude Code", min: 9, know: ["Claude Code arbejder med filer på din computer.", "Du giver opgaver med almindeligt sprog.", "Den viser, hvad den vil gøre, før den gør det."], q: "Hvordan giver du Claude Code en opgave?", opts: ["Med almindeligt sprog", "Kun med kode", "Ved at tegne"], a: 0 },
      { t: "Klip det kedelige væk", min: 9, know: ["Bed om at fjerne pauser og gentagelser.", "Angiv tidspunkter, hvis du kender dem.", "Se resultatet før du gemmer."], q: "Hvad gør du, før du gemmer?", opts: ["Gemmer med det samme", "Ser resultatet igennem", "Sletter originalen"], a: 1 },
      { t: "Undertekster", min: 9, know: ["AI kan lave undertekster ud fra lyden.", "Læs dem igennem for navne og fagord.", "Hold linjerne korte."], q: "Hvad skal du tjekke i automatiske undertekster?", opts: ["Ingenting", "Kun farven", "Navne og fagord"], a: 2 },
      { t: "Musik og lyd", min: 9, know: ["Brug kun musik, I har ret til.", "Hold musikken lavere end tale.", "Fjern støj i baggrunden."], q: "Hvilken musik må du bruge?", opts: ["Musik, I har ret til", "Alt fra radioen", "Enhver sang online"], a: 0 },
      { t: "Eksportér og del", min: 9, know: ["Vælg format efter hvor videoen skal vises.", "Kort til sociale medier, længere til intranet.", "Gem altid originalen."], q: "Hvad gemmer du altid?", opts: ["Kun den færdige fil", "Originalen", "Ingenting"], a: 1 },
    ],
  },
  {
    slug: "bedre-mails", module: "Mails med Claude", lead: "Svar hurtigere på mails og hold din egen tone.",
    tryIt: "Tag en mail, du skal svare på i dag, fjern navne og tal, og bed Claude om et udkast i din tone.",
    lessons: [
      { t: "Giv Claude din tone", min: 6, know: ["Vis to-tre af dine egne mails som eksempel.", "Fortæl hvem du skriver til.", "Bed om kort og venligt."], q: "Hvordan lærer Claude din tone?", opts: ["Ved at se eksempler på dine mails", "Af sig selv", "Ved at gætte"], a: 0 },
      { t: "Hurtige svar", min: 6, know: ["Beskriv svaret i én sætning.", "Lad Claude skrive udkastet.", "Ret og send selv."], q: "Hvem sender mailen?", opts: ["Claude", "Du selv, efter du har læst den", "Ingen"], a: 1 },
      { t: "Svære mails", min: 6, know: ["Bed om en rolig og saglig tone.", "Skriv fakta, ikke følelser.", "Sov på det, hvis du kan."], q: "Hvad skal en svær mail fokusere på?", opts: ["Følelser", "Lange undskyldninger", "Fakta i en rolig tone"], a: 2 },
      { t: "Opsummér lange tråde", min: 6, know: ["Indsæt tråden uden persondata.", "Bed om beslutninger og næste skridt.", "Tjek at intet vigtigt mangler."], q: "Hvad fjerner du, før du indsætter en tråd?", opts: ["Persondata", "Datoerne", "Ingenting"], a: 0 },
      { t: "Skabeloner", min: 6, know: ["Gem de prompts, der virker.", "Lav en skabelon til faste mails.", "Del dem med teamet."], q: "Hvad gør du med en prompt, der virker godt?", opts: ["Glemmer den", "Gemmer den som skabelon", "Sletter den"], a: 1 },
      { t: "Tjek før du sender", min: 5, know: ["Læs altid udkastet igennem.", "Tjek navne, datoer og tal.", "Fjern alt, du ikke ville sige selv."], q: "Hvad tjekker du altid?", opts: ["Kun stavning", "Ingenting", "Navne, datoer og tal"], a: 2 },
    ],
  },
  {
    slug: "analyser-data", module: "Data i almindeligt sprog", lead: "Stil spørgsmål til dine tal i almindeligt sprog.",
    tryIt: "Lav et lille regneark med opdigtede salgstal, og bed Claude om de tre vigtigste tendenser.",
    lessons: [
      { t: "Hvad kan Claude med tal?", min: 8, know: ["Claude kan læse regneark og finde mønstre.", "Den kan lave grafer og forklaringer.", "Den kan tage fejl, så tjek tallene."], q: "Hvad gør du med Claudes tal?", opts: ["Tjekker dem", "Stoler blindt på dem", "Sletter dem"], a: 0 },
      { t: "Gør dine data klar", min: 8, know: ["Én overskrift pr. kolonne.", "Ingen tomme rækker midt i.", "Fjern persondata først."], q: "Hvad fjerner du først?", opts: ["Overskrifterne", "Persondata", "Alle tal"], a: 1 },
      { t: "Stil gode spørgsmål", min: 8, know: ["Spørg om én ting ad gangen.", "Nævn kolonnens navn.", "Bed om svaret i en tabel."], q: "Hvordan stiller du et godt spørgsmål?", opts: ["Mange spørgsmål på én gang", "Uden at nævne kolonner", "Én ting ad gangen med kolonnens navn"], a: 2 },
      { t: "Lav en graf", min: 8, know: ["Fortæl hvad grafen skal vise.", "Vælg søjler til sammenligning.", "Vælg linjer til udvikling over tid."], q: "Hvad viser du med en linjegraf?", opts: ["Udvikling over tid", "En enkelt værdi", "Tekst"], a: 0 },
      { t: "Find afvigelser", min: 8, know: ["Bed om tal, der skiller sig ud.", "Spørg hvorfor de kan skille sig ud.", "Undersøg selv før du konkluderer."], q: "Hvad gør du, når Claude finder en afvigelse?", opts: ["Konkluderer med det samme", "Undersøger den selv", "Ignorerer den"], a: 1 },
      { t: "Forklar tallene", min: 7, know: ["Bed om en forklaring til din chef.", "Hold den på fem linjer.", "Nævn kilden til tallene."], q: "Hvad skal med i forklaringen?", opts: ["Alle rådata", "Ingen kilde", "Kilden til tallene"], a: 2 },
      { t: "Del dine fund", min: 8, know: ["Lav en kort opsummering.", "Vis én graf, ikke ti.", "Skriv hvad I skal gøre nu."], q: "Hvor mange grafer viser du?", opts: ["Få, helst én", "Så mange som muligt", "Ingen"], a: 0 },
    ],
  },
  {
    slug: "claude-projects", module: "Din egen assistent", lead: "Saml dine filer og instrukser ét sted i et Claude-projekt.",
    tryIt: "Skriv en kort instruks til en assistent, der hjælper dig med din mest gentagne opgave.",
    lessons: [
      { t: "Hvad er et projekt?", min: 8, know: ["Et projekt samler filer og instrukser.", "Alle samtaler i projektet kender dem.", "Du slipper for at forklare forfra."], q: "Hvad samler et projekt?", opts: ["Filer og instrukser", "Kun billeder", "Andres samtaler"], a: 0 },
      { t: "Skriv instruksen", min: 8, know: ["Fortæl hvem assistenten hjælper.", "Beskriv tonen og formatet.", "Skriv hvad den ikke må."], q: "Hvad skal stå i instruksen?", opts: ["Ingenting", "Hvem den hjælper, tone og grænser", "Kun dit navn"], a: 1 },
      { t: "Tilføj filer", min: 8, know: ["Læg skabeloner og guides ind.", "Undgå følsomme data.", "Hold filerne opdaterede."], q: "Hvilke filer undgår du?", opts: ["Skabeloner", "Guides", "Filer med følsomme data"], a: 2 },
      { t: "Brug den i hverdagen", min: 8, know: ["Start samtaler inde i projektet.", "Bed om udkast efter skabelonen.", "Ret instruksen, når noget mangler."], q: "Hvor starter du samtalen?", opts: ["Inde i projektet", "Et helt andet sted", "Ingen steder"], a: 0 },
      { t: "Del med teamet", min: 8, know: ["Del projektet med kolleger.", "Aftal hvem der retter instruksen.", "Saml forslag til forbedringer."], q: "Hvad aftaler I, når I deler?", opts: ["Ingenting", "Hvem der retter instruksen", "At slette det"], a: 1 },
    ],
  },
];

export const demoCourse = (slug: string) => DEMO_FORLOEB.find((c) => c.slug === slug);
