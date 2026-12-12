// Aplicația personalizată a fiecărui artist (cererea omului, 18:40): AI-ul o creează pentru fiecare artist, cum o creează și pentru brand.
// Artiștii sunt creativi: fiecare are culorile, stilul și titlul lui, iar aplicația e ceva cu care se laudă pe social media
// (cardul de share, format story 9:16). Totul e PROPUNERE (AI live sau reguli), etichetat; fără citate atribuite artiștilor, fără sume.
import { gemini } from "./ai";

export interface ArtistApp {
  id: string;
  name: string;
  /** Culorile aplicației lui (telefonul și cardul de share). */
  theme: { primary: string; accent: string; surface: string; ink: string };
  /** Fontul aplicației lui (Google Fonts, liber). În cod: appFont(id) din @/lib/fonts. */
  font: string;
  /** Trei cuvinte despre stil (propunere, nu declarație a artistului). */
  vibe: string[];
  /** Titlul aplicației lui, sus pe telefon. */
  headline: string;
  /** Cum ar aborda provocarea „Vara în 15 secunde” (propunere de format, simulat). */
  challengeSpin: string;
  /** Cardul de share pentru Instagram/TikTok story: ce se poate lăuda. Fără sume. */
  shareCard: { title: string; line: string; hashtag: string };
  source: "AI live" | "reguli";
}

const FALLBACK: Record<string, Omit<ArtistApp, "id" | "name" | "source">> = {
  "Alex Velea": {
    font: "Bricolage Grotesque",
    theme: { primary: "#F5B83D", accent: "#5BC0F8", surface: "#141A24", ink: "#FFFFFF" },
    vibe: ["solar", "dansant", "de stadion"], headline: "Sezonul solar",
    challengeSpin: "refrenul pe ritm de vară, cu un duet cu fanii",
    shareCard: { title: "Locul 1 în sezonul FAIMA", line: "Duelul Coca-Cola: câștigat. Urmează Gala.", hashtag: "#FAIMA" },
  },
  AMI: {
    font: "Pacifico",
    theme: { primary: "#FF5FA2", accent: "#FFD1E6", surface: "#1E1020", ink: "#FFFFFF" },
    vibe: ["pop", "luminos", "direct"], headline: "Sezonul pop",
    challengeSpin: "varianta ei, cu un vers nou",
    shareCard: { title: "În cursa pentru trofeul FAIMA", line: "Am condus duelul Coca-Cola din prima oră.", hashtag: "#FAIMA" },
  },
  Zodier: {
    font: "Space Grotesk",
    theme: { primary: "#4D7CFF", accent: "#00E5C3", surface: "#0B1020", ink: "#FFFFFF" },
    vibe: ["urban", "live", "energic"], headline: "Sezonul live",
    challengeSpin: "un clip live din concert",
    shareCard: { title: "În cursa pentru trofeul FAIMA", line: "Clipul live care a ținut ritmul.", hashtag: "#FAIMA" },
  },
  "Irina Rimes": {
    font: "Playfair Display Italic",
    theme: { primary: "#9B6BFF", accent: "#7FE0D2", surface: "#140F22", ink: "#FFFFFF" },
    vibe: ["intim", "acustic", "poetic"], headline: "Sezonul acustic",
    challengeSpin: "refrenul acustic",
    shareCard: { title: "În cursa pentru trofeul FAIMA", line: "Varianta acustică a refrenului de vară.", hashtag: "#FAIMA" },
  },
};
const GENERIC = FALLBACK["Zodier"];

// 00:55: aplicația personalizată pentru ORICE artist din rosterul Global (36): stilul se alege stabil după nume (reguli).
// Juriul poate alege orice brand pe scenă, deci fiecare artist are aplicația lui gata. AI-ul intern o va crea în alpha.
const STYLES: Omit<ArtistApp, "id" | "name" | "source" | "shareCard">[] = [
  { font: "Bricolage Grotesque", theme: { primary: "#F5B83D", accent: "#5BC0F8", surface: "#141A24", ink: "#FFFFFF" }, vibe: ["solar", "dansant", "de vară"], headline: "Sezonul solar", challengeSpin: "refrenul pe ritm de vară, cu un duet cu fanii" },
  { font: "Pacifico", theme: { primary: "#FF5FA2", accent: "#FFD1E6", surface: "#1E1020", ink: "#FFFFFF" }, vibe: ["pop", "luminos", "direct"], headline: "Sezonul pop", challengeSpin: "varianta pop, cu un vers nou pentru fani" },
  { font: "Space Grotesk", theme: { primary: "#4D7CFF", accent: "#00E5C3", surface: "#0B1020", ink: "#FFFFFF" }, vibe: ["urban", "live", "energic"], headline: "Sezonul live", challengeSpin: "un clip live din concert" },
  { font: "Playfair Display Italic", theme: { primary: "#9B6BFF", accent: "#7FE0D2", surface: "#140F22", ink: "#FFFFFF" }, vibe: ["intim", "acustic", "poetic"], headline: "Sezonul acustic", challengeSpin: "refrenul acustic, la apus" },
  { font: "Space Grotesk", theme: { primary: "#FF4D3D", accent: "#FFC857", surface: "#1A0C0A", ink: "#FFFFFF" }, vibe: ["rap", "brut", "de stradă"], headline: "Sezonul de stradă", challengeSpin: "un vers rapid, filmat pe stradă" },
  { font: "Bricolage Grotesque", theme: { primary: "#00D1B2", accent: "#B4FF6B", surface: "#06171A", ink: "#FFFFFF" }, vibe: ["electronic", "de club", "nocturn"], headline: "Sezonul de noapte", challengeSpin: "un drop de club, cu fanii la final" },
  { font: "Playfair Display Italic", theme: { primary: "#E8B4FF", accent: "#FFE3A3", surface: "#1A1222", ink: "#FFFFFF" }, vibe: ["soul", "cald", "vocal"], headline: "Sezonul vocal", challengeSpin: "o frază vocală, continuată de fani" },
  { font: "Pacifico", theme: { primary: "#FF8A3D", accent: "#6BE4FF", surface: "#1C1108", ink: "#FFFFFF" }, vibe: ["festival", "colorat", "jucăuș"], headline: "Sezonul de festival", challengeSpin: "un pas de dans pentru tot festivalul" },
];
/** Aplicația unui artist din reguli: cei 4 din demo au designul lor; ceilalți primesc un stil stabil după nume. */
export function ruleApp(id: string, name: string): ArtistApp {
  const known = FALLBACK[name];
  if (known) return { id, name, ...known, source: "reguli" };
  const st = STYLES[[...name].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7) % STYLES.length];
  return { id, name, ...st, shareCard: { title: "În cursa pentru trofeul FAIMA", line: `${st.headline}: ${name} în sezonul FAIMA.`, hashtag: "#FAIMA" }, source: "reguli" };
}

type G = typeof globalThis & { __faimaArtistApps?: Record<string, ArtistApp>; __faimaArtistAppsPending?: Promise<Record<string, ArtistApp>> };
const g = globalThis as G;

function fromRules(cast: Record<string, { name: string }>): Record<string, ArtistApp> {
  return Object.fromEntries(Object.entries(cast).map(([id, c]) => [id, { id, name: c.name, ...(FALLBACK[c.name] ?? GENERIC), source: "reguli" as const }]));
}

async function generate(cast: Record<string, { name: string }>): Promise<Record<string, ArtistApp>> {
  const base = fromRules(cast);
  const names = Object.values(cast).map((c) => c.name).join(", ");
  const prompt = `Ești designerul FAIMA, aplicația în care artiștii unei case de discuri din România se întrec pe provocări de brand, tot anul, până la Gala FAIMA.
Pentru fiecare artist (${names}) propune aplicația lui personalizată, în română: un titlu scurt al sezonului lui (max 3 cuvinte) și cum ar aborda provocarea „Vara în 15 secunde” (max 10 cuvinte, un format, nu un citat).
Răspunde DOAR cu JSON: {"<nume artist>": {"headline": "...", "challengeSpin": "..."}}. Fără citate puse în gura artiștilor, fără bani, fără informații personale.`;
  const text = await gemini(prompt, { temperature: 0.7, json: true });
  if (!text) return base;
  try {
    const j = JSON.parse(text) as Record<string, { headline?: string; challengeSpin?: string }>;
    let used = false;
    for (const app of Object.values(base)) {
      const a = j[app.name];
      if (a?.headline && a?.challengeSpin) {
        app.headline = String(a.headline).slice(0, 30);
        app.challengeSpin = String(a.challengeSpin).slice(0, 80);
        app.source = "AI live";
        used = true;
      }
    }
    return used ? base : fromRules(cast);
  } catch {
    return base;
  }
}

/** Aplicațiile artiștilor, din memorie. La `refresh` le creează din nou; dacă AI-ul tace, vin din reguli. Nu blochează mai mult de ~3 s. */
export async function getArtistApps(cast: Record<string, { name: string }>, refresh = false): Promise<Record<string, ArtistApp>> {
  if (g.__faimaArtistApps && !refresh) return g.__faimaArtistApps;
  g.__faimaArtistAppsPending ??= generate(cast).then((a) => { g.__faimaArtistApps = a; return a; }).finally(() => { g.__faimaArtistAppsPending = undefined; });
  const timeout = new Promise<Record<string, ArtistApp>>((ok) => setTimeout(() => ok(g.__faimaArtistApps ?? fromRules(cast)), 3000));
  return Promise.race([g.__faimaArtistAppsPending, timeout]);
}
