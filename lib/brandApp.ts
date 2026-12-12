// Aplicația personalizată a brandului (cererea omului, 18:18): un brand mare se înscrie, FAIMA îl verifică și îl aprobă,
// iar AI-ul îi creează aplicația: culorile, tonul, publicul, provocările propuse. Pasul 1 din /app/demo o arată cum se asamblează.
// AI live cu Gemini când merge; altfel din reguli (etichetat „reguli”). Se generează o dată, la pregătirea demo-ului, și se ține în memorie.
import { gemini } from "./ai";
import { DEMO_BRAND_PROFILE } from "./demo";

export interface BrandApp {
  brand: string;
  /** Pașii înscrierii, în ordine, pentru animație: înscris → verificat → aprobat → AI creează aplicația. */
  onboarding: { label: string; done: boolean }[];
  theme: { primary: string; ink: string; surface: string; accent: string };
  /** Fontul aplicației brandului (Google Fonts, liber; nu fontul oficial al mărcii). În cod: appFont("brand") din @/lib/fonts. */
  font: string;
  tagline: string;
  tone: string;
  audience: string;
  /** Provocări propuse de AI pentru artiști. Prima e cea din demo. */
  challenges: { title: string; hook: string }[];
  /** Ideea scrisă de brand și zecile de campanii pe care AI-ul i le propune (pasul „ideile”). Prima e cea aleasă în demo. */
  brief: string;
  ideas: { title: string; hook: string; format: string }[];
  /** De unde vin ideile: „reguli” (lista pregătită) până când AI-ul le generează live. Se afișează lângă idei. */
  ideasSource: "AI live" | "reguli";
  /** Ce secțiuni are aplicația brandului (pentru meniul ei). */
  sections: string[];
  source: "AI live" | "reguli";
}

const FALLBACK: Omit<BrandApp, "source"> = {
  brand: DEMO_BRAND_PROFILE.name,
  onboarding: [
    { label: `${DEMO_BRAND_PROFILE.name} s-a înscris`, done: true },
    { label: "Brand verificat", done: true },
    { label: "Aprobat de FAIMA", done: true },
    { label: "AI-ul îi creează aplicația", done: true },
  ],
  theme: { primary: DEMO_BRAND_PROFILE.color, ink: "#FFFFFF", surface: "#1A0B0D", accent: "#FFD23F" },
  font: "Plus Jakarta Sans",
  tagline: "Momente de vară, împărțite cu fanii.",
  tone: "cald, energic, de vară, pentru toată lumea",
  audience: "tineri 16–30 din România, pe TikTok, Instagram și YouTube",
  challenges: [
    { title: "Vara în 15 secunde", hook: "Artiștii încep refrenul, fanii îl termină." },
    { title: "Refrenul de la mare", hook: "Cine aduce cel mai mult engagement într-o săptămână." },
    { title: "Duetul cu fanii", hook: "Cel mai bun duet primește scena." },
  ],
  ideasSource: "reguli",
  brief: "Vara asta vrem ca artiștii să înceapă un refren, iar fanii să-l termine.",
  ideas: [
    { title: "Vara în 15 secunde", hook: "Artiștii încep refrenul, fanii îl termină.", format: "Refren deschis · TikTok" },
    { title: "Refrenul de la mare", hook: "Cine aduce cel mai mult engagement într-o săptămână.", format: "Duel · 7 zile" },
    { title: "Duetul cu fanii", hook: "Cel mai bun duet primește scena.", format: "Duet · Reels" },
    { title: "Prima înghițitură", hook: "Primul acord al piesei, pe sunetul dozei.", format: "Sound · Shorts" },
    { title: "Vara în 3 orașe", hook: "București, Cluj, Constanța: fiecare oraș își face strofa.", format: "Releu pe orașe" },
    { title: "Refrenul la stadion", hook: "Cel mai mare cor de fani câștigă.", format: "Cor live" },
    { title: "Dansul verii", hook: "Un pas de dans, o mie de variante.", format: "Challenge de dans" },
    { title: "Strofa ta", hook: "Fanii scriu un vers, artistul îl cântă.", format: "Co-creație" },
    { title: "Acustic la apus", hook: "Varianta unplugged a refrenului, filmată la apus.", format: "Acustic · YouTube" },
    { title: "Remixul fanilor", hook: "Fanii trimit ritmul, artistul face remixul.", format: "Remix" },
    { title: "Bătălia refrenelor", hook: "Doi artiști, același refren, fanii votează.", format: "Duel 1 la 1" },
    { title: "Karaoke de vară", hook: "Fanii cântă peste instrumental.", format: "Karaoke · TikTok" },
    { title: "Momentul de 15 secunde", hook: "Cel mai bun moment al verii, în 15 secunde.", format: "UGC" },
    { title: "Turneul pe plajă", hook: "Patru plaje, patru artiști, un refren.", format: "Releu live" },
    { title: "Refrenul pe limba ta", hook: "Fiecare artist îl cântă în stilul lui.", format: "Variații" },
    { title: "Fanii pe scenă", hook: "Cei mai buni fani urcă pe scenă la Gală.", format: "Recompensă" },
    { title: "Primul vers e al tău", hook: "Fanii aleg primul vers al piesei noi.", format: "Vot" },
    { title: "Vara la volum maxim", hook: "Cea mai mare continuare câștigă.", format: "Continuări" },
    { title: "Story de vară", hook: "Artiștii postează o zi de vară în 5 story-uri.", format: "Stories" },
    { title: "Refrenul surpriză", hook: "Artistul apare neanunțat în videoclipul unui fan.", format: "Surpriză" },
    { title: "Echipa de vară", hook: "Fiecare artist își face echipa de fani.", format: "Echipe" },
    { title: "Ultimele 3 secunde", hook: "Publicul încheie refrenul, artistul reacționează.", format: "Reacție" },
    { title: "Harta verii", hook: "Fiecare continuare aprinde un oraș pe hartă.", format: "Hartă live" },
    { title: "Gala începe acum", hook: "Punctele din vară duc direct la Gala FAIMA.", format: "Sezon" },
  ],
  sections: ["Campaniile mele", "Provocări", "Artiști", "Duel live", "Banii", "Rapoarte"],
};

type G = typeof globalThis & { __faimaBrandApp?: BrandApp; __faimaBrandAppPending?: Promise<BrandApp> };
const g = globalThis as G;

async function generate(): Promise<BrandApp> {
  const prompt = `Ești designerul de produs al FAIMA, aplicația în care brandurile lansează provocări plătite pentru artiștii unei case de discuri din România, iar artiștii se întrec pe vizualizări și engagement până la Gala FAIMA.
Brandul ${DEMO_BRAND_PROFILE.name} tocmai a fost aprobat. Creează-i aplicația personalizată, în română. Răspunde DOAR cu JSON:
{"tagline": "max 8 cuvinte", "tone": "max 10 cuvinte", "audience": "max 14 cuvinte", "challenges": [{"title": "max 5 cuvinte", "hook": "max 10 cuvinte"}, {"title": "...", "hook": "..."}]}
Fără logo, fără sloganuri oficiale ale brandului, fără sume de bani, fără nume de artiști.`;
  const text = await gemini(prompt, { temperature: 0.6, json: true });
  if (!text) return { ...FALLBACK, source: "reguli" };
  try {
    const j = JSON.parse(text) as { tagline?: string; tone?: string; audience?: string; challenges?: { title?: string; hook?: string }[] };
    const extra = (j.challenges ?? []).filter((c) => c.title && c.hook).slice(0, 2).map((c) => ({ title: String(c.title).slice(0, 40), hook: String(c.hook).slice(0, 80) }));
    return {
      ...FALLBACK,
      tagline: j.tagline ? String(j.tagline).slice(0, 60) : FALLBACK.tagline,
      tone: j.tone ? String(j.tone).slice(0, 80) : FALLBACK.tone,
      audience: j.audience ? String(j.audience).slice(0, 100) : FALLBACK.audience,
      // Prima provocare rămâne cea din demo, ca stânga și telefonul să spună același lucru.
      challenges: [FALLBACK.challenges[0], ...(extra.length ? extra : FALLBACK.challenges.slice(1))],
      source: "AI live",
    };
  } catch {
    return { ...FALLBACK, source: "reguli" };
  }
}

/** Aplicația brandului, din memorie. Prima dată (sau după `refresh`) o generează; dacă AI-ul tace, vine din reguli. Nu blochează niciodată mai mult de ~3 s. */
export async function getBrandApp(refresh = false): Promise<BrandApp> {
  if (g.__faimaBrandApp && !refresh) return g.__faimaBrandApp;
  g.__faimaBrandAppPending ??= generate().then((app) => { g.__faimaBrandApp = app; return app; }).finally(() => { g.__faimaBrandAppPending = undefined; });
  const timeout = new Promise<BrandApp>((ok) => setTimeout(() => ok(g.__faimaBrandApp ?? { ...FALLBACK, source: "reguli" }), 3000));
  return Promise.race([g.__faimaBrandAppPending, timeout]);
}
