// Pilot for ChatGPT 1.1 "Find rundt i ChatGPT" on the screens from the video project. Used until the video project
// has its own src/klik/chatgpt-1-1.ts (then that one wins, see ../index.ts).
import type { AppState, Msg } from "../apps/chatgpt/App";
import type { Lesson } from "../types";

const U1 = "Skriv et kort og venligt svar til en kunde, hvis levering er forsinket to dage.";
const A1 = "Hej\n\nTak for din tålmodighed. Din levering er desværre forsinket to dage, og vi forventer at levere den [dato].\n\nVi beklager ulejligheden.\n\nVenlig hilsen\nKim, Nordlys Logistik";
const CHAT: Partial<AppState> = {
  messages: [{ from: "user", text: U1 }, { from: "gpt", text: A1, card: true, suggestions: ["Tilføj den nye leveringsdato", "Gør beskeden endnu kortere"] }] satisfies Msg[],
  title: "Skriv forsinkelsesbesked til kunde",
  sideTitle: "Svar om forsinket levering",
};

const lesson: Lesson<AppState> = {
  id: "chatgpt-1-1",
  title: "Find rundt i ChatGPT",
  app: "chatgpt",
  base: {},
  end: { settings: "tilpasning" },
  steps: [
    { task: "Du er færdig med samtalen om leveringen. Start en ny samtale.", target: "ny", state: CHAT, done: "Sådan. En ny samtale til et nyt emne.", trap: { target: "aktuelChat", say: "Det er den samtale, du allerede er i. Find knappen, der starter en ny." }, hint: "Ny chat står øverst i menuen til venstre." },
    { task: "Find knappen, du bruger til at vedhæfte en fil.", target: "plus", state: {}, done: "Ja. Her vedhæfter du filer og billeder.", trap: { target: "mikrofon", say: "Det er diktering. Du leder efter et plus." }, hint: "Den sidder i venstre side af skrivefeltet." },
    { task: "Du skal finde en af dine gamle samtaler igen. Åbn søgningen.", target: "soeg", state: {}, done: "Godt. Søgningen leder i chats, projekter og filer på én gang.", trap: { target: "bibliotek", say: "Biblioteket viser billeder og filer. Søgningen er forstørrelsesglasset." }, hint: "Kig efter forstørrelsesglasset øverst i menuen." },
    { task: "Fastgør samtalen om leveringen. Klik på de tre prikker ved den.", target: "chatHandlinger", state: { ...CHAT, hoverChat: true }, hint: "Prikkerne står ude til højre på samtalens linje i menuen." },
    { task: "Klik på Fastgør.", target: "fastgoer", state: { ...CHAT, chatMenu: true }, done: "Nu ligger den under Fastgjorte.", trap: { target: "omdoeb", say: "Omdøb giver den et nyt navn. Du skal fastgøre den." }, hint: "Fastgør er det øverste punkt i menuen." },
    { task: "Find det sted, hvor dine skills ligger.", target: "plugins", state: { ...CHAT, pinned: true }, done: "Ja. Skills ligger under Plugins, på deres egen fane.", trap: { target: "bibliotek", say: "Biblioteket er dine filer og billeder. Skills ligger under Plugins." }, hint: "Det hedder Plugins i menuen til venstre." },
    { task: "Åbn indstillingerne. De ligger under dit navn. Klik på dit navn nederst til venstre.", target: "konto", state: { ...CHAT, pinned: true }, trap: { target: "mere", say: "Mere er flere værktøjer. Indstillingerne ligger under dit navn nederst." }, hint: "Dit navn, Kim Lund, står nederst til venstre." },
    { task: "Klik på Indstillinger.", target: "indstillinger", state: { ...CHAT, pinned: true, accountMenu: true }, done: "Godt. Her styrer du blandt andet, hvordan ChatGPT svarer, og hvad dine data må bruges til.", hint: "Indstillinger står midt i menuen." },
  ],
  aabn: {
    label: "Åbn ChatGPT",
    url: "https://chatgpt.com",
    tips: [
      "Fastgør de samtaler, du bruger tit. Så ligger de øverst i menuen.",
      "Giv vigtige samtaler et navn, der siger, hvad de handler om.",
      "Log ind med samme konto på telefon og computer, så følger samtalerne med.",
    ],
  },
};

export default lesson;
