// Brandurile din beta (cererea omului, 23:20): FAIMA e o platformă, nu doar Coca-Cola.
// Fiecare brand are aplicația lui (personalizată de AI sau din reguli), ideile lui, bugetul lui și artiștii propuși.
// Beach, Please! e partener HACKSTAGE: lansează o campanie pentru un SPOT PE SCENA festivalului, pentru 4 artiști Global în creștere.
// NIBIRU (00:30, cererea organizatorilor: mai mulți sponsori și artiști): partener HACKSTAGE, stațiunea de entertainment de la
// Costinești; campania lui are alți 4 artiști din rosterul oficial. Campaniile rămân scenarii demonstrative (fără acord comercial).
import { getBrandApp, type BrandApp } from "./brandApp";
import { DEMO_BRAND_PROFILE } from "./demo";

export interface BrandDef {
  id: string;
  name: string;
  initials: string;
  color: string;
  ink: string;
  logo: string | null;
  role: string;
  market: string;
  /** Campania propusă implicit (ideea, bugetul, premiul, artiștii din roster). */
  defaults: { budget: number; prize: string; artistIds: string[] | "rising"; idea: { title: string; hook: string; format: string } };
  /** Aplicația brandului (din reguli): tonul, publicul, brief-ul și cele 24 de idei. Coca-Cola o are pe a ei (AI cu rezervă). */
  app?: { tagline: string; tone: string; audience: string; brief: string; surface: string; ideas: { title: string; hook: string; format: string }[] };
}

export const BRANDS: Record<string, BrandDef> = {
  "coca-cola": {
    id: "coca-cola", name: DEMO_BRAND_PROFILE.name, initials: "CC", color: DEMO_BRAND_PROFILE.color, ink: "#FFFFFF",
    logo: DEMO_BRAND_PROFILE.logo, role: DEMO_BRAND_PROFILE.role, market: DEMO_BRAND_PROFILE.market,
    defaults: { budget: 50000, prize: "contractul următor cu Coca-Cola", artistIds: ["mara", "vlad", "lia", "elia"], idea: { title: "Vara în 15 secunde", hook: "Artiștii încep refrenul, fanii îl termină.", format: "Refren deschis · TikTok" } },
  },
  "beach-please": {
    id: "beach-please", name: "Beach, Please!", initials: "BP", color: "#FF5A36", ink: "#FFFFFF",
    logo: "/demo/logos/beach-please.jpeg", role: "Partener HACKSTAGE 2026 · festival", market: "România",
    defaults: { budget: 20000, prize: "un spot pe scena Beach, Please!", artistIds: ["nicole-cherry", "roxen", "killa-fonic", "florian-rus"], idea: { title: "Spotul de pe scenă", hook: "Patru artiști în creștere, un singur spot pe scena festivalului.", format: "Duel · 7 zile" } },
  },
  nibiru: {
    id: "nibiru", name: "NIBIRU", initials: "NB", color: "#7B3FF2", ink: "#FFFFFF",
    logo: "/demo/logos/nibiru.svg", role: "Partener HACKSTAGE 2026 · stațiunea de entertainment de la Costinești", market: "România",
    defaults: { budget: 40000, prize: "o seară pe scena NIBIRU", artistIds: ["andrei-banuta", "erika-isac", "majii", "holy-molly"], idea: { title: "Seara NIBIRU", hook: "Patru artiști, o singură seară pe scena NIBIRU. Engagement-ul alege.", format: "Duel · 7 zile" } },
  },
};
export const DEFAULT_BRAND = "coca-cola";

// Partenerii oficiali NIBIRU (lista reală, anunțată în presă în mai 2026),
// fără alcool și tutun (campaniile sunt pentru fani 16–30). Fiecare vine cu câți artiști vrea (2–6), din rosterul Global.
// Scenarii demonstrative (fără acord comercial atribuit), cerute de organizatori (Selly), cu logo-urile reale.
// Logo-urile reale (Wikimedia Commons, domeniu public / CC0, verificate de A la 01:10): public/demo/logos/. Permisiunea: organizatorii.
const LOGOS: Record<string, string> = { "banca-transilvania": "/demo/logos/banca-transilvania.svg", lidl: "/demo/logos/lidl.svg", emag: "/demo/logos/emag.svg", "red-bull": "/demo/logos/red-bull.svg", essence: "/demo/logos/essence.svg" };
const PARTNERS: { id: string; name: string; initials: string; color: string; surface: string; role: string; budget: number; prize: string;
  artistIds: string[]; tagline: string; tone: string; audience: string; brief: string; ideas: { title: string; hook: string; format: string }[] }[] = [
  { id: "banca-transilvania", name: "Banca Transilvania", initials: "BT", color: "#0057B8", surface: "#08142A", role: "Partener oficial NIBIRU · banca", budget: 60000,
    prize: "concertul BT Pay de pe scena NIBIRU", artistIds: ["inna", "carla-s-dreams", "the-motans", "alina-eremia", "antonia", "minelli"],
    tagline: "Plătești cu telefonul, fanii aleg scena.", tone: "prietenos, sigur, modern", audience: "tineri 18–30 din România, pe Instagram și TikTok",
    brief: "Vrem ca vara cu BT Pay să aibă refrenul ei, cântat de cei mai mari artiști Global.",
    ideas: [
      { title: "Refrenul BT Pay", hook: "Șase artiști, un refren despre vara fără cash. Fanii îl termină.", format: "Refren deschis · TikTok" },
      { title: "Tap & Sing", hook: "Un tap pe telefon, un vers de la fani.", format: "Challenge" },
      { title: "Vara fără portofel", hook: "O zi pe litoral doar cu telefonul, filmată de artiști.", format: "Serie · Reels" },
      { title: "Scena BT Pay", hook: "Cine strânge cel mai mult engagement deschide seara.", format: "Duel · 7 zile" },
    ] },
  { id: "lidl", name: "Lidl", initials: "LI", color: "#0050AA", surface: "#07152B", role: "Partener oficial NIBIRU · retail", budget: 45000,
    prize: "campania de vară Lidl", artistIds: ["olivia-addams", "cezar-guna", "dj-project", "domino", "randi"],
    tagline: "Vara are gust. Artiștii îi pun refrenul.", tone: "cald, de familie, cu umor", audience: "tineri și familii 16–35, pe TikTok, Instagram și YouTube",
    brief: "Vrem un refren de vară pentru picnicurile de pe plajă, continuat de fani.",
    ideas: [
      { title: "Picnicul de pe plajă", hook: "Cinci artiști, un picnic, un refren de vară.", format: "Refren deschis" },
      { title: "Coșul verii", hook: "Fiecare artist își face coșul de vară, fanii votează.", format: "Duel · 7 zile" },
      { title: "Rețeta refrenului", hook: "Un ingredient pe zi, un vers pe zi.", format: "Serie" },
      { title: "Vara la 0 km", hook: "Producători locali, artiști locali, fani din toată țara.", format: "Stories" },
    ] },
  { id: "emag", name: "eMAG", initials: "eM", color: "#E3001B", surface: "#1F0709", role: "Partener oficial NIBIRU · e-commerce", budget: 40000,
    prize: "campania de toamnă eMAG", artistIds: ["emaa", "stefania", "iraida", "eva-timush", "bianca-dragomir"],
    tagline: "Livrat azi: refrenul verii.", tone: "rapid, jucăuș, digital", audience: "tineri 16–30 care cumpără de pe telefon",
    brief: "Vrem cinci voci noi Global într-o cursă de o săptămână, cu fanii pe platforme.",
    ideas: [
      { title: "Livrat în 24 de ore", hook: "Un refren nou în fiecare zi, livrat fanilor.", format: "Serie · TikTok" },
      { title: "Unboxing de refren", hook: "Artiștii despachetează piesa, fanii o termină.", format: "Refren deschis" },
      { title: "Coșul fanilor", hook: "Fanii pun în coș versul preferat; câștigă cel mai ales.", format: "Duel · 7 zile" },
      { title: "Black Friday pe scenă", hook: "Cine strânge cel mai mult engagement primește scena.", format: "Duel" },
    ] },
  { id: "red-bull", name: "Red Bull", initials: "RB", color: "#DB0A40", surface: "#0E1430", role: "Partener oficial NIBIRU · energizant", budget: 30000,
    prize: "o sesiune de studio Red Bull", artistIds: ["adi", "andrei-ursu", "gran-error", "sickotoy", "vescan"], // DAYANA: fără clip nou de la 30 apr., ritm observat 0 → rămâne în roster
    tagline: "Cinci artiști. O noapte. Un beat.", tone: "intens, sportiv, de noapte", audience: "tineri 18–30, pe YouTube și TikTok",
    brief: "Vrem o cursă de o noapte între cinci artiști, cu fanii pe platforme.",
    ideas: [
      { title: "Noaptea de studio", hook: "Cinci artiști, o noapte, o piesă terminată de fani.", format: "Live · YouTube" },
      { title: "Beat Battle", hook: "Cine ține ritmul cel mai sus câștigă studioul.", format: "Duel · 7 zile" },
      { title: "Refrenul de 3 secunde", hook: "Publicul termină refrenul, artistul reacționează.", format: "Reacție" },
      { title: "Drumul spre scenă", hook: "Ziua unui artist, de la repetiție la concert.", format: "Stories" },
    ] },
  { id: "essence", name: "Essence", initials: "ES", color: "#EC4899", surface: "#220A17", role: "Partener oficial NIBIRU · cosmetice", budget: 20000,
    prize: "campania de vară Essence", artistIds: ["yuka", "bastien"],
    tagline: "Două voci. Un look. Fanii aleg.", tone: "jucăuș, colorat, fără filtre", audience: "tineri 16–25, pe TikTok și Instagram",
    brief: "Vrem un duel între două voci noi Global, cu fanii pe TikTok.",
    ideas: [
      { title: "Duelul de look", hook: "Doi artiști, un refren, două look-uri. Fanii aleg.", format: "Duel · 7 zile" },
      { title: "Get Ready With Me", hook: "Artistul se pregătește de scenă, fanii continuă refrenul.", format: "GRWM · TikTok" },
      { title: "Culoarea verii", hook: "Fiecare artist are culoarea lui; fanii o poartă.", format: "Challenge" },
      { title: "Refrenul fără filtre", hook: "Live, fără filtre, cu fanii.", format: "Live" },
    ] },
];
const GENERIC_IDEAS = (n: string) => [
  { title: `Duetul ${n}`, hook: "Cel mai bun duet cu fanii primește campania următoare.", format: "Duet · Reels" },
  { title: `Vara cu ${n}`, hook: "Momente de vară, filmate de artiști, continuate de fani.", format: "Serie · Reels" },
  { title: `${n} Live`, hook: "Sesiuni live scurte, cu refrenul campaniei.", format: "Live" },
  { title: `Sunetul ${n}`, hook: "Sunetul campaniei folosit de cei mai mulți creatori.", format: "Sound" },
  { title: `${n} pe scenă`, hook: "Câștigătorul urcă pe scena brandului.", format: "Recompensă" },
  { title: "Prima strofă", hook: "Fanii aleg prima strofă a piesei noi.", format: "Co-creație" },
  { title: "Dansul campaniei", hook: "Un pas de dans, o mie de variante.", format: "Challenge" },
  { title: "Harta fanilor", hook: "Fiecare continuare aprinde un oraș pe hartă.", format: "Hartă live" },
  { title: "Refrenul în 3 limbi", hook: "Fanii străini continuă în limba lor.", format: "Internațional" },
  { title: "Echipele de fani", hook: "Fiecare artist își face echipa.", format: "Echipe" },
  { title: "Soundcheck live", hook: "Repetiția dinaintea concertului, live.", format: "Live" },
  { title: "Playlistul campaniei", hook: "Câștigătorul intră în playlist.", format: "Playlist" },
  { title: "Backstage", hook: "Ce se întâmplă înainte de show, în 5 story-uri.", format: "Stories" },
  { title: "Ultimele 3 secunde", hook: "Publicul termină refrenul, artistul reacționează.", format: "Reacție" },
  { title: "Fanii pe scenă", hook: "Cei mai buni fani urcă pe scenă cu artistul.", format: "Recompensă" },
  { title: "Noul nume al verii", hook: "Artistul nou al sezonului, ales de engagement.", format: "Titlu" },
  { title: "Countdown", hook: "Un refren pe zi, până la lansare.", format: "Serie" },
  { title: "Remixul fanilor", hook: "Fanii trimit ritmul, artistul face remixul.", format: "Remix" },
  { title: "Varianta acustică", hook: "Refrenul, filmat acustic la apus.", format: "Acustic · Shorts" },
  { title: "Gala începe aici", hook: "Punctele din campanie duc spre Gala FAIMA.", format: "Sezon" },
];
for (const p of PARTNERS) {
  BRANDS[p.id] = {
    id: p.id, name: p.name, initials: p.initials, color: p.color, ink: "#FFFFFF", logo: LOGOS[p.id] ?? null, role: p.role, market: "România",
    defaults: { budget: p.budget, prize: p.prize, artistIds: p.artistIds, idea: p.ideas[0] },
  };
}


const BEACH_IDEAS: { title: string; hook: string; format: string }[] = [
  { title: "Spotul de pe scenă", hook: "Patru artiști în creștere, un singur spot pe scena festivalului.", format: "Duel · 7 zile" },
  { title: "Refrenul de pe plajă", hook: "Cine aduce cei mai mulți fani pe plajă.", format: "Refren deschis" },
  { title: "Primul pe line-up", hook: "Fanii votează cine deschide ziua.", format: "Vot" },
  { title: "Apusul de la Costinești", hook: "Varianta acustică, filmată la apus.", format: "Acustic · Shorts" },
  { title: "Bilet pentru fani", hook: "Cele mai bune continuări primesc invitații.", format: "Recompensă" },
  { title: "Countdown la festival", hook: "Un refren pe zi, până la prima zi de festival.", format: "Serie" },
  { title: "Duetul de festival", hook: "Un artist nou, un duet cu fanii.", format: "Duet · Reels" },
  { title: "Scena mică, publicul mare", hook: "Cine umple scena mică urcă pe cea mare.", format: "Duel" },
  { title: "Vara pe repeat", hook: "Refrenul pe care îl cântă tot campingul.", format: "UGC" },
  { title: "Cortul de la miezul nopții", hook: "Sesiuni live, la miezul nopții, în cort.", format: "Live" },
  { title: "Harta festivalului", hook: "Fiecare continuare aprinde un oraș.", format: "Hartă live" },
  { title: "Remixul de pe plajă", hook: "Fanii trimit ritmul, artistul face remixul.", format: "Remix" },
  { title: "Fanii pe scenă", hook: "Cei mai buni fani urcă pe scenă cu artistul.", format: "Recompensă" },
  { title: "Prima strofă", hook: "Fanii aleg prima strofă a piesei noi.", format: "Co-creație" },
  { title: "Dansul festivalului", hook: "Un pas de dans, o mie de variante.", format: "Challenge" },
  { title: "Backstage pass", hook: "Artistul arată ziua lui de festival în 5 story-uri.", format: "Stories" },
  { title: "Refrenul în 3 limbi", hook: "Fanii străini continuă în limba lor.", format: "Internațional" },
  { title: "Sunetul verii", hook: "Cel mai folosit sunet al săptămânii câștigă.", format: "Sound" },
  { title: "Echipa de plajă", hook: "Fiecare artist își face echipa de fani.", format: "Echipe" },
  { title: "Ultimele 3 secunde", hook: "Publicul termină refrenul, artistul reacționează.", format: "Reacție" },
  { title: "Rookie of the Beach", hook: "Artistul nou al verii, ales de fani.", format: "Titlu" },
  { title: "Soundcheck live", hook: "Repetiția de dinaintea concertului, live pe telefon.", format: "Live" },
  { title: "Playlistul festivalului", hook: "Câștigătorul intră în playlistul oficial.", format: "Playlist" },
  { title: "Gala începe pe plajă", hook: "Punctele din festival duc direct la Gala FAIMA.", format: "Sezon" },
];

const NIBIRU_IDEAS: { title: string; hook: string; format: string }[] = [
  { title: "Seara NIBIRU", hook: "Patru artiști, o singură seară pe scena NIBIRU. Engagement-ul alege.", format: "Duel · 7 zile" },
  { title: "Refrenul stațiunii", hook: "Artiștii încep refrenul verii, fanii îl continuă pe platforme.", format: "Refren deschis" },
  { title: "Primul concert al sezonului", hook: "Fanii aleg cine deschide sezonul.", format: "Vot" },
  { title: "Răsăritul de la Costinești", hook: "Varianta acustică, filmată la răsărit.", format: "Acustic · Shorts" },
  { title: "O zi în NIBIRU", hook: "Artistul arată ziua lui în stațiune, în 5 story-uri.", format: "Stories" },
  { title: "Countdown la sezon", hook: "Un refren pe zi, până la deschidere.", format: "Serie" },
  { title: "Duetul de pe litoral", hook: "Cel mai bun duet cu fanii urcă pe scenă.", format: "Duet · Reels" },
  { title: "Scena mică, publicul mare", hook: "Cine umple scena mică urcă pe cea mare.", format: "Duel" },
  { title: "Vara pe repeat", hook: "Refrenul pe care îl cântă toată stațiunea.", format: "UGC" },
  { title: "Sesiunea de la miezul nopții", hook: "Live-uri scurte, la miezul nopții.", format: "Live" },
  { title: "Harta verii", hook: "Fiecare continuare aprinde un oraș pe hartă.", format: "Hartă live" },
  { title: "Remixul de pe plajă", hook: "Fanii trimit ritmul, artistul face remixul.", format: "Remix" },
  { title: "Fanii pe scenă", hook: "Cei mai buni fani urcă pe scenă cu artistul.", format: "Recompensă" },
  { title: "Prima strofă", hook: "Fanii aleg prima strofă a piesei noi.", format: "Co-creație" },
  { title: "Dansul verii", hook: "Un pas de dans, o mie de variante.", format: "Challenge" },
  { title: "Backstage NIBIRU", hook: "Ce se întâmplă înainte de concert, pe telefon.", format: "Stories" },
  { title: "Refrenul în 3 limbi", hook: "Turiștii străini continuă în limba lor.", format: "Internațional" },
  { title: "Sunetul sezonului", hook: "Cel mai folosit sunet al săptămânii câștigă.", format: "Sound" },
  { title: "Echipele de pe litoral", hook: "Fiecare artist își face echipa de fani.", format: "Echipe" },
  { title: "Ultimele 3 secunde", hook: "Publicul termină refrenul, artistul reacționează.", format: "Reacție" },
  { title: "Noul nume al verii", hook: "Artistul nou al sezonului, ales de engagement.", format: "Titlu" },
  { title: "Soundcheck live", hook: "Repetiția dinaintea concertului, live.", format: "Live" },
  { title: "Playlistul stațiunii", hook: "Câștigătorul intră în playlistul serilor.", format: "Playlist" },
  { title: "Gala începe pe litoral", hook: "Punctele din sezon duc direct la Gala FAIMA.", format: "Sezon" },
];

/** Configurația aplicației pentru brandurile pregătite (din reguli). */
const APPS: Record<string, NonNullable<BrandDef["app"]>> = {
  "beach-please": {
    tagline: "Scena e a voastră. Fanii aleg cine urcă.", tone: "de festival, cald, pe plajă, pentru toată lumea",
    audience: "tineri 16–30 care vin la festival, pe TikTok și Instagram", brief: "Vrem un artist nou pe scena festivalului, ales de fani.",
    surface: "#1E0F0A", ideas: [],
  },
  nibiru: {
    tagline: "Vara are o scenă nouă. Engagement-ul alege cine urcă.", tone: "de seară, energic, de litoral, pentru toată lumea",
    audience: "tineri 16–30 care vin pe litoral, pe TikTok, Instagram și YouTube", brief: "Vrem patru artiști Global care se întrec pentru o seară pe scena NIBIRU.",
    surface: "#120A24", ideas: NIBIRU_IDEAS,
  },
  ...Object.fromEntries(PARTNERS.map((p) => [p.id, { tagline: p.tagline, tone: p.tone, audience: p.audience, brief: p.brief, surface: p.surface, ideas: [...p.ideas, ...GENERIC_IDEAS(p.name)] }])),
};

/** Aplicația personalizată a brandului (aceeași formă ca BrandApp). Coca-Cola: AI cu rezervă pe reguli; celelalte: reguli. */
export async function brandAppFor(id: string): Promise<BrandApp> {
  if (id === "coca-cola") return getBrandApp();
  const d = BRANDS[id] ?? BRANDS[DEFAULT_BRAND];
  const a = APPS[d.id] ?? APPS["beach-please"];
  const list = a.ideas.length ? a.ideas : BEACH_IDEAS;
  return {
    brand: d.name,
    onboarding: [
      { label: `${d.name} s-a înscris`, done: true },
      { label: "Brand verificat", done: true },
      { label: "Aprobat de FAIMA", done: true },
      { label: "AI-ul îi creează aplicația", done: true },
    ],
    theme: { primary: d.color, ink: d.ink, surface: a.surface, accent: "#FFD23F" },
    font: "Plus Jakarta Sans",
    tagline: a.tagline,
    tone: a.tone,
    audience: a.audience,
    challenges: list.slice(0, 3).map(({ title, hook }) => ({ title, hook })),
    brief: a.brief,
    ideas: list,
    ideasSource: "reguli",
    sections: ["Campaniile mele", "Provocări", "Artiști", "Duel live", "Banii", "Rapoarte"],
    source: "reguli",
  };
}

// ---------------- Branduri noi (orice brand se înscrie; aplicația i se creează automat, ca la Coca-Cola în demo) ----------------
const PALETTE = ["#2D6BFF", "#00A86B", "#8A3FFC", "#FF7A00", "#E0115F", "#0FB5AE", "#F5B700", "#6E56CF"];
export function newBrandDef(name: string, color?: string): BrandDef {
  const clean = name.replace(/\s+/g, " ").trim();
  const id = "b-" + clean.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const hash = [...clean].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);
  const initials = clean.split(/[\s,.!&-]+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("") || clean.slice(0, 2).toUpperCase();
  return {
    id, name: clean, initials, color: /^#[0-9a-fA-F]{6}$/.test(color ?? "") ? color! : PALETTE[hash % PALETTE.length], ink: "#FFFFFF",
    logo: null, role: "Brand nou · aprobat de FAIMA", market: "România",
    defaults: { budget: 30000, prize: `campania următoare cu ${clean}`, artistIds: ["mara", "vlad", "lia", "elia"],
      idea: { title: `Refrenul ${clean}`, hook: "Artiștii încep refrenul, fanii îl continuă pe platforme.", format: "Refren deschis" } },
  };
}

/** Aplicația personalizată pentru un brand nou: culoarea, numele și ideile lui (din reguli; AI-ul o poate înlocui). */
export function customBrandApp(d: BrandDef): BrandApp {
  const n = d.name;
  const ideas = [
    d.defaults.idea,
    { title: `Duelul ${n}`, hook: "Patru artiști, o săptămână, câștigă engagement-ul real.", format: "Duel · 7 zile" },
    { title: `Vara cu ${n}`, hook: "Momente de vară, filmate de artiști, continuate de fani.", format: "Serie · Reels" },
    { title: `Duetul ${n}`, hook: "Cel mai bun duet cu fanii primește campania următoare.", format: "Duet · TikTok" },
    { title: `${n} Live`, hook: "Sesiuni live scurte, cu refrenul campaniei.", format: "Live" },
    { title: `Sunetul ${n}`, hook: "Sunetul campaniei folosit de cei mai mulți creatori.", format: "Sound" },
    { title: `${n} pe scenă`, hook: "Câștigătorul urcă pe scena brandului.", format: "Recompensă" },
    { title: `Remixul ${n}`, hook: "Artiștii remixează refrenul în stilul lor.", format: "Remix" },
    { title: `Story ${n}`, hook: "O zi cu brandul, în 5 story-uri.", format: "Stories" },
    { title: `Ultimele 3 secunde`, hook: "Publicul termină refrenul pe platforme.", format: "Refren deschis" },
    { title: `Harta ${n}`, hook: "Fiecare oraș aprinde un punct pe hartă.", format: "Hartă live" },
    { title: `Gala ${n}`, hook: "Punctele din campanie duc spre Gala FAIMA.", format: "Sezon" },
    { title: `Provocarea ${n}`, hook: "O provocare simplă, pe care fanii o repetă în clipurile lor.", format: "Challenge" },
    { title: `${n} în 15 secunde`, hook: "Fiecare artist spune povestea brandului în 15 secunde.", format: "Short" },
    { title: `Culisele ${n}`, hook: "Culisele campaniei, filmate chiar de artiști.", format: "Behind the scenes" },
    { title: `Versul fanilor`, hook: "Fanii aleg versul care rămâne în campanie.", format: "Refren deschis" },
    { title: `${n} acasă`, hook: "Artiștii arată brandul în viața lor de zi cu zi.", format: "Vlog" },
    { title: `Topul ${n}`, hook: "Clasamentul săptămânii, actualizat zilnic pe platforme.", format: "Clasament" },
    { title: `Primul pas`, hook: "Fiecare artist arată unde a început.", format: "Poveste" },
    { title: `${n} Unplugged`, hook: "Variante acustice ale refrenului campaniei.", format: "Acustic" },
    { title: `Weekendul ${n}`, hook: "Două zile, un duel scurt, câștigă comunitatea.", format: "Duel · 2 zile" },
    { title: `Colaborarea ${n}`, hook: "Doi artiști, un singur clip, două comunități.", format: "Colaborare" },
    { title: `Reacțiile ${n}`, hook: "Artiștii reacționează la cele mai bune continuări ale fanilor.", format: "Reacții" },
    { title: `Finala ${n}`, hook: "Ultima zi: cei mai buni doi se întâlnesc în duel.", format: "Finală" },
  ];
  return {
    brand: n,
    onboarding: [
      { label: `${n} s-a înscris`, done: true },
      { label: "Brand verificat", done: true },
      { label: "Aprobat de FAIMA", done: true },
      { label: "AI-ul îi creează aplicația", done: true },
    ],
    theme: { primary: d.color, ink: d.ink, surface: "#111216", accent: "#FFD23F" },
    font: "Plus Jakarta Sans",
    tagline: `${n}, cu artiștii Global, în fiecare zi.`,
    tone: "direct, energic, pentru publicul tânăr",
    audience: "tineri 16–30 din România, pe TikTok, Instagram și YouTube",
    challenges: ideas.slice(0, 3).map(({ title, hook }) => ({ title, hook })),
    brief: `Vrem o campanie ${n} cu artiștii Global, continuată de fani pe platforme.`,
    ideas,
    ideasSource: "reguli",
    sections: ["Campaniile mele", "Provocări", "Artiști", "Duel live", "Banii", "Rapoarte"],
    source: "reguli",
  };
}
