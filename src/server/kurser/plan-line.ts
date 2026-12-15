import "server-only";
import type { Locale } from "@/lib/i18n";

// The input is always the Danish lesson's plan note (the importer's wording); the output sentence is in the learner's
// language (English switch, Marco 2026-12-15). Every rule gives both texts: [Danish, English].
type Pair = readonly [da: string, en: string];

const FREE: Record<string, Pair> = {
  claude: ["Virker på en gratis Claude-konto – du skal ikke betale for at følge med.", "Works on a free Claude account. You don't have to pay to follow along."],
  chatgpt: ["Virker på en gratis ChatGPT-konto – du skal ikke betale for at følge med.", "Works on a free ChatGPT account. You don't have to pay to follow along."],
};

const LICENCE: Pair = ["Kræver en Microsoft 365 Copilot-licens fra din arbejdsplads. Spørg IT, hvis du er i tvivl.", "Requires a Microsoft 365 Copilot license from your workplace. Ask IT if you're not sure."];

/** One plain sentence about what the lesson needs, written from the catalogue's short plan note. */
const LINES: Record<string, Pair> = {
  "Ingen. Lektionen er uafhængig af værktøj.": ["Virker i alle AI-værktøjer, også gratisudgaverne – du skal ikke betale for at følge med.", "Works in every AI tool, including the free versions. You don't have to pay to follow along."],
  "Billeder kræver i nogle værktøjer et betalt abonnement: værktøj.": ["Virker i alle AI-værktøjer, men billeder kræver i nogle af dem et betalt abonnement.", "Works in every AI tool, but some of them need a paid plan for images."],

  "Free (flere modeller fra Pro)": ["Virker på en gratis Claude-konto. Med Pro får du flere modeller at vælge imellem.", "Works on a free Claude account. With Pro, you get more models to choose from."],
  "Free (ubegrænset fra Pro)": ["Virker på en gratis Claude-konto, men med et loft over brugen. Med Pro er der ikke noget loft.", "Works on a free Claude account, but with a usage cap. With Pro, there is no cap."],
  "Free for upload; Sheets og Data kræver betalt": ["Upload af filer virker på en gratis Claude-konto. Regneark og dataanalyse kræver et betalt abonnement.", "Uploading files works on a free Claude account. Spreadsheets and data analysis need a paid plan."],
  Pro: ["Kræver Claude Pro. Har du Free, kan du stadig se, hvordan det virker, men ikke prøve det selv.", "Requires Claude Pro. On Free, you can still see how it works, but you can't try it yourself."],
  "Pro for Research": ["Research kræver Claude Pro. Resten af lektionen virker på en gratis konto.", "Research requires Claude Pro. The rest of the lesson works on a free account."],
  "Pro. Styring af computeren kun Pro, Max og Ultra": ["Kræver Claude Pro. Styring af computeren findes kun på Pro, Max og Ultra.", "Requires Claude Pro. Computer control is only available on Pro, Max and Ultra."],
  "Team (tilvalg, tæller ikke i certifikatet)": ["Kræver en Team-konto. Lektionen er et tilvalg og tæller ikke med i dit certifikat.", "Requires a Team account. The lesson is optional and doesn't count toward your certificate."],
  "Deling i en virksomhed kræver Team": ["Virker på en gratis Claude-konto. Deling med kolleger kræver en Team-konto.", "Works on a free Claude account. Sharing with colleagues requires a Team account."],
  "Opsætning for hele virksomheden kræver Team eller Enterprise": ["Opsætning for hele virksomheden kræver Team eller Enterprise.", "Setting it up for the whole company requires Team or Enterprise."],

  "Gratis (gratis og Go har færre valg end de betalte abonnementer)": ["Virker på en gratis ChatGPT-konto, men du har færre valg end i de betalte abonnementer.", "Works on a free ChatGPT account, but you have fewer choices than on the paid plans."],
  "Gratis (med færre grundige researchopgaver end med et betalt abonnement)": ["Virker på en gratis ChatGPT-konto, men du kan lave færre grundige researchopgaver end med et betalt abonnement.", "Works on a free ChatGPT account, but you can run fewer in-depth research tasks than on a paid plan."],
  "Gratis (med lavere grænser for filer end med et betalt abonnement)": ["Virker på en gratis ChatGPT-konto, men med lavere grænser for filer end med et betalt abonnement.", "Works on a free ChatGPT account, but with lower file limits than on a paid plan."],
  "Gratis (med lavere grænser for filer og analyse end med et betalt abonnement)": ["Virker på en gratis ChatGPT-konto, men med lavere grænser for filer og analyse end med et betalt abonnement.", "Works on a free ChatGPT account, but with lower limits for files and analysis than on a paid plan."],
  "Gratis (med mindre hukommelse end med et betalt abonnement)": ["Virker på en gratis ChatGPT-konto, men ChatGPT husker mindre end med et betalt abonnement.", "Works on a free ChatGPT account, but ChatGPT remembers less than on a paid plan."],
  "Gratis for totrinsbekræftelse. Låste samtaler:": ["Totrinsbekræftelse virker på en gratis ChatGPT-konto.", "Two-step verification works on a free ChatGPT account."],
  "Gratis med begrænsninger": ["Virker på en gratis ChatGPT-konto, men med begrænsninger.", "Works on a free ChatGPT account, but with limits."],
  "Deling af samtaler: Gratis. Deling i et arbejdsområde og administratorstyring: Business.": ["Deling af samtaler virker på en gratis konto. Deling i et arbejdsområde kræver Business.", "Sharing chats works on a free account. Sharing in a workspace requires Business."],
  Plus: ["Kræver ChatGPT Plus. Har du gratisudgaven, kan du stadig se, hvordan det virker, men ikke prøve det selv.", "Requires ChatGPT Plus. On the free version, you can still see how it works, but you can't try it yourself."],
  "Plus (gratis og Go kan kun bruge funktionen begrænset i desktopappen)": ["Kræver ChatGPT Plus. På gratis og Go kan du kun bruge funktionen begrænset i desktopappen.", "Requires ChatGPT Plus. On Free and Go, you can only use the feature in a limited way in the desktop app."],
  "Plus. Slides kræver Pro og er tilvalg.": ["Kræver ChatGPT Plus. Præsentationer kræver Pro og er et tilvalg.", "Requires ChatGPT Plus. Presentations require Pro and are optional."],
  "Plus anbefales. Antal aktive opgaver ved tjek: 5 på Plus, 10 på Business, 15 på Pro. Gratis og Go: Opgaver, der starter på en hændelse i fx Gmail eller Slack, kræver Plus.": [
    "Plus anbefales. Opgaver, der starter af sig selv, når der sker noget i for eksempel Gmail eller Slack, kræver Plus.",
    "Plus is recommended. Tasks that start on their own when something happens in, for example, Gmail or Slack require Plus.",
  ],
  'Personlige skills er alment tilgængelige på Business, Enterprise og Edu. Prissiden viser "Skills beta" på gratisudgaven. Uafklaret for Plus.': [
    "Personlige skills findes på Business, Enterprise og Edu. På gratisudgaven er de stadig i beta.",
    "Personal skills are available on Business, Enterprise and Edu. On the free version, they are still in beta.",
  ],
  "Business, Enterprise eller Edu. Tilvalg, tæller ikke i certifikatet.": ["Kræver Business, Enterprise eller Edu. Lektionen er et tilvalg og tæller ikke med i dit certifikat.", "Requires Business, Enterprise or Edu. The lesson is optional and doesn't count toward your certificate."],

  Licens: LICENCE,
  "Licens.": LICENCE,
  "Microsoft 365 Copilot-licens": LICENCE,
  "Copilot Chat (ingen licens)": ["Virker i Copilot Chat med din arbejdskonto – du skal ikke have en licens.", "Works in Copilot Chat with your work account. You don't need a license."],
  "Copilot Chat. Modelvalg kræver licens.": ["Virker i Copilot Chat uden licens. Valg af model kræver en Microsoft 365 Copilot-licens.", "Works in Copilot Chat without a license. Choosing a model requires a Microsoft 365 Copilot license."],
  "Licens og IT": ["Kræver en Microsoft 365 Copilot-licens, og IT skal have slået funktionen til.", "Requires a Microsoft 365 Copilot license, and IT has to have turned the feature on."],
  "Licens og Teams": ["Kræver en Microsoft 365 Copilot-licens og Teams.", "Requires a Microsoft 365 Copilot license and Teams."],
  "Chat for simple agenter; licens for agenter med jeres data": ["Simple agenter kan du lave i Copilot Chat. Agenter, der bruger jeres egne data, kræver en licens.", "You can make simple agents in Copilot Chat. Agents that use your company's own data require a license."],
  "Microsoft 365 Copilot-licens for møder, mails og chats. Copilot Chat for filer, du selv lægger ind.": [
    "Filer, du selv lægger ind, virker i Copilot Chat. Møder, mails og chats kræver en Microsoft 365 Copilot-licens.",
    "Files you add yourself work in Copilot Chat. Meetings, emails and chats require a Microsoft 365 Copilot license.",
  ],
};

const TOOL: Record<string, string> = { chatgpt: "ChatGPT", claude: "Claude", copilot: "Copilot" };

/** The plan notes in kilde-v2 (15 December 2026) are written for the editors ("Abonnement: Alle, med lavere grænser på
 *  Free", "Ifølge avisartikler …", "øvelseskopien"). Rules turn them into one plain sentence for the learner. Null = no
 *  rule matched. */
function v2Line(slug: string, p: string, noLicence: boolean): Pair | null {
  const tool = TOOL[slug];
  const s = p.replace(/^Abonnement:\s*/, "").trim();
  const needsApp = /Kræver (ChatGPT|Claude)-appen på computeren/.test(s);
  const app: Pair = needsApp ? [" Kræver appen på computeren.", " Requires the app on your computer."] : ["", ""];
  if (slug === "copilot") {
    if (/^Ukendt/.test(s)) return ["", ""];
    if (/^Ifølge avisartikler/.test(s)) return ["I nogle virksomheder kræver det en Copilot-licens. Spørg IT, hvis du er i tvivl.", "In some companies, it requires a Copilot license. Ask IT if you're not sure."];
    if (/^Delvist/.test(s)) return ["Noget af det kræver en Copilot-licens. Uden licens får du et alternativ.", "Some of it requires a Copilot license. Without one, you get an alternative."];
    if (/Copilot Chat (på arbejdskontoen|er nok|findes)|^Gælder arbejdskontoen|^Agent Builder findes/.test(s)) return ["Virker i Copilot Chat på din arbejdskonto. Du skal ikke have en licens.", "Works in Copilot Chat on your work account. You don't need a license."];
    if (/^Cowork afregnes/.test(s)) return ["Cowork afregnes efter forbrug.", "Cowork is billed by usage."];
    if (/tilkøbslicens|kræver licens/i.test(s))
      return noLicence ? ["Kræver en Copilot-licens. Uden licens får du et alternativ.", "Requires a Copilot license. Without one, you get an alternative."] : ["Kræver en Copilot-licens fra din arbejdsplads.", "Requires a Copilot license from your workplace."];
    return null;
  }
  if (!tool) return null;
  const all: Pair = [`Virker på alle ${tool}-abonnementer, også det gratis.`, `Works on every ${tool} plan, including the free one.`];
  if (/^(Alle|Alle abonnementer)\.?$/.test(s)) return all;
  if (/^Alle\. Kræver/.test(s)) return [all[0] + app[0], all[1] + app[1]];
  if (/^Alle\. Brugeren vælger selv/.test(s)) return ["Virker på alle abonnementer. Det, du bygger med, kan kræve et betalt abonnement.", "Works on every plan. What you build with may require a paid plan."];
  if (/^Alle(?: abonnementer)?,? (men|med)|^Alle for/.test(s))
    return [`Virker på alle ${tool}-abonnementer, men det gratis har færre valg og lavere grænser.${app[0]}`, `Works on every ${tool} plan, but the free one has fewer choices and lower limits.${app[1]}`];
  if (/^Alle abonnementer\. Planen/.test(s)) return all;
  if (/^Kræver (ChatGPT|Claude)-appen/.test(s)) return ["Kræver appen på computeren.", "Requires the app on your computer."];
  if (/^Plus anbefales/.test(s)) return ["Virker bedst med ChatGPT Plus eller et højere abonnement.", "Works best with ChatGPT Plus or a higher plan."];
  if (/^Plus/.test(s)) return ["Kræver ChatGPT Plus eller et højere abonnement.", "Requires ChatGPT Plus or a higher plan."];
  if (/^Business og Enterprise/.test(s)) return ["Kræver en arbejdskonto med ChatGPT Business eller Enterprise.", "Requires a work account with ChatGPT Business or Enterprise."];
  if (/^Betalt/.test(s)) return [`Kræver et betalt ${tool}-abonnement.${app[0]}`, `Requires a paid ${tool} plan.${app[1]}`];
  if (/^Team og Enterprise|^På Team og Enterprise/.test(s)) return ["Kræver en arbejdskonto med Claude Team eller Enterprise.", "Requires a work account with Claude Team or Enterprise."];
  if (/^Deling kræver Team/.test(s)) return ["Deling med kolleger kræver Claude Team eller Enterprise.", "Sharing with colleagues requires Claude Team or Enterprise."];
  if (/^Hvilket abonnement/.test(s)) return ["", ""];
  return null;
}

/** The plan line shown on a lesson. `plan` is the Danish lesson's note; the sentence comes out in `locale`. A note no
 *  rule knows is shown as it is in Danish, and left out in English (it would be Danish text in an English lesson). */
export function planLine(slug: string, plan: string, noLicence = false, locale: Locale = "da"): string {
  const p = plan.trim();
  if (!p) return "";
  const i = locale === "en" ? 1 : 0;
  if (p === "Free" || p === "Gratis") return FREE[slug]?.[i] ?? (i ? "" : p);
  const hit = LINES[p] ?? v2Line(slug, p, noLicence);
  if (hit) return hit[i];
  // English only: an editor's note that starts with "Alle." still means every plan (Danish keeps showing the note).
  if (i && TOOL[slug] && /^(Abonnement:\s*)?Alle\b/.test(p)) return `Works on every ${TOOL[slug]} plan, including the free one.`;
  return i ? "" : p;
}
