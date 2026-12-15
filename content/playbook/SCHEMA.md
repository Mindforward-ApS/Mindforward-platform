# Playbook-indhold pr. branche og stilling (Marco 2026-12-12)

Brancher, stillinger og grundroller: `content/stillinger/brancher.json`.
Hver stilling har en `grundrolle` (fx `saelger`, `oekonomi`), så indhold kan genbruges på tværs af brancher.

Hver indholdsfil er et JSON-array af items i dette format (felter, der ikke passer til typen, udelades):

```json
{
  "id": "unik-kebab-id",
  "kind": "Prompt | Skill | Connector | GitHub | YouTube | Nyhed",
  "t": "Kort titel på dansk",
  "d": "Én sætning på dansk: hvad man får ud af det",
  "area": "Emne, fx Mails, Salg, Møder, Data",
  "grundroller": ["saelger"],          // tom = alle
  "brancher": ["engroshandel"],        // tom = alle brancher
  "stillinger": ["engroshandel--indkoeber"],  // valgfri, gør det ekstra målrettet
  "min": 5,                            // minutter (Prompt/Skill)
  "prompt": "...",                     // Prompt: hele prompten med [pladsholdere]
  "steps": ["...", "..."],             // Skill/Connector: 2-4 trin
  "tip": "...",                        // én praktisk sætning
  "url": "https://...",                // GitHub/YouTube/Nyhed: rigtig, tjekket adresse
  "meta": "fx 'Officielt repo fra Anthropic · 12k stjerner' eller 'YouTube · 14 min · engelsk' eller 'OpenAI · 3. dec. 2026'",
  "date": "2026-12-03",                // Nyhed
  "tools": ["chatgpt","claude","copilot"], // hvilke værktøjer det virker i (tom = alle)
  "perTool": { "chatgpt": { "steps": ["..."], "tip": "..." }, "claude": {...}, "copilot": {...} }, // Skill: trin i hvert værktøj
  "brug": { "chatgpt": "...", "claude": "...", "copilot": "..." } // Prompt: én linje om, hvor den bruges i værktøjet
}
```

Playbook tilpasser sig automatisk det værktøj, brugeren valgte i onboardingen: kun ting, der virker i værktøjet, vises,
og skills/prompts vises med trin og brug-linje for netop det værktøj.

Filer: prompts.json, skills.json, connectors.json, github.json, youtube.json, nyheder.json.

Regler:
- Alt på dansk (titler, beskrivelser, prompts). Links må være engelske.
- Aldrig persondata, kundedata, CPR eller fortrolige tal i prompts; skriv [pladsholdere] og et tip om at fjerne navne.
- Sundhed: aldrig patientoplysninger i AI; sig det i tip.
- Links skal være rigtige og tjekket (HTTP 200 / findes). Ingen opdigtede repos, videoer eller nyheder.
