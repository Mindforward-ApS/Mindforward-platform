import "server-only";

const FREE: Record<string, string> = {
  claude: "Virker på en gratis Claude-konto – du skal ikke betale for at følge med.",
  chatgpt: "Virker på en gratis ChatGPT-konto – du skal ikke betale for at følge med.",
};

/** One plain sentence about what the lesson needs, written from the catalogue's short plan note. */
const LINES: Record<string, string> = {
  "Ingen. Lektionen er uafhængig af værktøj.": "Virker i alle AI-værktøjer, også gratisudgaverne – du skal ikke betale for at følge med.",
  "Billeder kræver i nogle værktøjer et betalt abonnement: værktøj.": "Virker i alle AI-værktøjer, men billeder kræver i nogle af dem et betalt abonnement.",

  "Free (flere modeller fra Pro)": "Virker på en gratis Claude-konto. Med Pro får du flere modeller at vælge imellem.",
  "Free (ubegrænset fra Pro)": "Virker på en gratis Claude-konto, men med et loft over brugen. Med Pro er der ikke noget loft.",
  "Free for upload; Sheets og Data kræver betalt": "Upload af filer virker på en gratis Claude-konto. Regneark og dataanalyse kræver et betalt abonnement.",
  Pro: "Kræver Claude Pro. Har du Free, kan du stadig se, hvordan det virker, men ikke prøve det selv.",
  "Pro for Research": "Research kræver Claude Pro. Resten af lektionen virker på en gratis konto.",
  "Pro. Styring af computeren kun Pro, Max og Ultra": "Kræver Claude Pro. Styring af computeren findes kun på Pro, Max og Ultra.",
  "Team (tilvalg, tæller ikke i certifikatet)": "Kræver en Team-konto. Lektionen er et tilvalg og tæller ikke med i dit certifikat.",
  "Deling i en virksomhed kræver Team": "Virker på en gratis Claude-konto. Deling med kolleger kræver en Team-konto.",
  "Opsætning for hele virksomheden kræver Team eller Enterprise": "Opsætning for hele virksomheden kræver Team eller Enterprise.",

  "Gratis (gratis og Go har færre valg end de betalte abonnementer)": "Virker på en gratis ChatGPT-konto, men du har færre valg end i de betalte abonnementer.",
  "Gratis (med færre grundige researchopgaver end med et betalt abonnement)": "Virker på en gratis ChatGPT-konto, men du kan lave færre grundige researchopgaver end med et betalt abonnement.",
  "Gratis (med lavere grænser for filer end med et betalt abonnement)": "Virker på en gratis ChatGPT-konto, men med lavere grænser for filer end med et betalt abonnement.",
  "Gratis (med lavere grænser for filer og analyse end med et betalt abonnement)": "Virker på en gratis ChatGPT-konto, men med lavere grænser for filer og analyse end med et betalt abonnement.",
  "Gratis (med mindre hukommelse end med et betalt abonnement)": "Virker på en gratis ChatGPT-konto, men ChatGPT husker mindre end med et betalt abonnement.",
  "Gratis for totrinsbekræftelse. Låste samtaler:": "Totrinsbekræftelse virker på en gratis ChatGPT-konto.",
  "Gratis med begrænsninger": "Virker på en gratis ChatGPT-konto, men med begrænsninger.",
  "Deling af samtaler: Gratis. Deling i et arbejdsområde og administratorstyring: Business.": "Deling af samtaler virker på en gratis konto. Deling i et arbejdsområde kræver Business.",
  Plus: "Kræver ChatGPT Plus. Har du gratisudgaven, kan du stadig se, hvordan det virker, men ikke prøve det selv.",
  "Plus (gratis og Go kan kun bruge funktionen begrænset i desktopappen)": "Kræver ChatGPT Plus. På gratis og Go kan du kun bruge funktionen begrænset i desktopappen.",
  "Plus. Slides kræver Pro og er tilvalg.": "Kræver ChatGPT Plus. Præsentationer kræver Pro og er et tilvalg.",
  "Plus anbefales. Antal aktive opgaver ved tjek: 5 på Plus, 10 på Business, 15 på Pro. Gratis og Go: Opgaver, der starter på en hændelse i fx Gmail eller Slack, kræver Plus.":
    "Plus anbefales. Opgaver, der starter af sig selv, når der sker noget i for eksempel Gmail eller Slack, kræver Plus.",
  'Personlige skills er alment tilgængelige på Business, Enterprise og Edu. Prissiden viser "Skills beta" på gratisudgaven. Uafklaret for Plus.':
    "Personlige skills findes på Business, Enterprise og Edu. På gratisudgaven er de stadig i beta.",
  "Business, Enterprise eller Edu. Tilvalg, tæller ikke i certifikatet.": "Kræver Business, Enterprise eller Edu. Lektionen er et tilvalg og tæller ikke med i dit certifikat.",

  Licens: "Kræver en Microsoft 365 Copilot-licens fra din arbejdsplads. Spørg IT, hvis du er i tvivl.",
  "Licens.": "Kræver en Microsoft 365 Copilot-licens fra din arbejdsplads. Spørg IT, hvis du er i tvivl.",
  "Microsoft 365 Copilot-licens": "Kræver en Microsoft 365 Copilot-licens fra din arbejdsplads. Spørg IT, hvis du er i tvivl.",
  "Copilot Chat (ingen licens)": "Virker i Copilot Chat med din arbejdskonto – du skal ikke have en licens.",
  "Copilot Chat. Modelvalg kræver licens.": "Virker i Copilot Chat uden licens. Valg af model kræver en Microsoft 365 Copilot-licens.",
  "Licens og IT": "Kræver en Microsoft 365 Copilot-licens, og IT skal have slået funktionen til.",
  "Licens og Teams": "Kræver en Microsoft 365 Copilot-licens og Teams.",
  "Chat for simple agenter; licens for agenter med jeres data": "Simple agenter kan du lave i Copilot Chat. Agenter, der bruger jeres egne data, kræver en licens.",
  "Microsoft 365 Copilot-licens for møder, mails og chats. Copilot Chat for filer, du selv lægger ind.":
    "Filer, du selv lægger ind, virker i Copilot Chat. Møder, mails og chats kræver en Microsoft 365 Copilot-licens.",
};

export function planLine(slug: string, plan: string): string {
  const p = plan.trim();
  if (!p) return "";
  if (p === "Free" || p === "Gratis") return FREE[slug] ?? p;
  return LINES[p] ?? p;
}
