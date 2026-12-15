// Udfaldet af en øvelse i de nye kurser (Nicholas' lektionsskabelon, "Hvornår er øvelsen klaret"): alle skal-kriterier
// skal være opfyldt, og ved fire kriterier må ét af de øvrige mangle. Platformen regner det ud, ikke Sofia.
// Et "ja" tæller kun med et citat, der faktisk står i svaret ("intet citat, intet ja").

export interface Kriterie {
  id: string;
  must: boolean;
}

/** Et kriterium om noget, der IKKE må stå i svaret ("indeholder ikke navne"): fravær kan ikke citeres. */
export const omFravaer = (tekst: string) => /\b(ikke|ingen|uden)\b/i.test(tekst);
export interface Vurdering {
  id: string;
  met: boolean;
  quote: string | null;
}

const norm = (s: string) => s.toLowerCase().replace(/[“”"'«»]/g, "").replace(/\s+/g, " ").trim();

/** Ja kun med et citat, der står i svaret (uden hensyn til store bogstaver, anførselstegn og mellemrum).
 *  Undtagelse: et kriterium om fravær ("ikke …") kan være opfyldt uden citat. */
export function medBevis(v: Vurdering, svar: string, fravaer = false): boolean {
  if (!v.met) return false;
  if (!v.quote) return fravaer;
  const q = norm(v.quote);
  return q.length >= 3 && norm(svar).includes(q);
}

export function klaret(kriterier: Kriterie[], opfyldt: (id: string) => boolean): boolean {
  if (kriterier.some((k) => k.must && !opfyldt(k.id))) return false;
  const mangler = kriterier.filter((k) => !k.must && !opfyldt(k.id)).length;
  return kriterier.length >= 4 ? mangler <= 1 : mangler === 0;
}
