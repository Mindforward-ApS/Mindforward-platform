// Rækkefølgen af modulerne på tværs af kurserne (Marco 2026-12-09): efter niveau. Inden for et niveau kommer
// værktøjets moduler før Forstå AI, så værktøjets "Kom godt i gang" altid er først, derefter Forstå AI modul 1–5.

type K = { slug: string; tool: string | null; modules: { nr: number; level: number }[] };

export function modulerIRaekkefoelge<T extends K>(kurser: T[]): { kursus: T; m: T["modules"][number] }[] {
  return kurser
    .flatMap((kursus) => kursus.modules.map((m) => ({ kursus, m })))
    .sort((a, b) => a.m.level - b.m.level || Number(a.kursus.tool === null) - Number(b.kursus.tool === null) || a.m.nr - b.m.nr);
}
