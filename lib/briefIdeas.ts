// Ideile din brief-ul scris de brand (01:30, cererea echipei pentru scenă): juriul scrie orice în câmpul de idee,
// iar FAIMA propune campanii din textul LOR, nu din lista presetată. Întâi AI-ul (cel mult ~8 s); dacă tace, reguli
// construite pe cuvintele din brief. Eticheta spune sincer care a răspuns: „AI live” sau „din brief · reguli”.
import { gemini } from "./ai";

export type Idea = { title: string; hook: string; format: string };
export type BriefIdeas = { list: Idea[]; source: "AI live" | "din brief · reguli" | "lista brandului · brief prea scurt" };

// 02:55 (raportul lui Fable): tema = EXPRESIA din brief („prietenia la munte”, „băutură pentru gameri”), nu un cuvânt;
// fără verbe, fără nume de artiști, fără bani; comparația merge și fără diacritice; cuvinte de legătură și în engleză.
const fold = (w: string) => w.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const STOP = new Set(
  ("vrem vreau dorim doreste facem face fie fost este sunt suntem eram ceva cineva orice tot toata toate toti " +
    "care ca ce cum cand unde acest aceasta aceste acesti asta astea ala aia " +
    "pentru prin intre despre dupa pana fara catre spre langa sub peste intr dintr printre cu din la de pe in si sau dar iar nici " +
    "mai foarte mult multa multi multe putin putina " +
    "noi voi ei ele lor nostru noastra nostri noastre vostru meu mea tau ta sau sa se il ii le ne va o un unui unei unor una unul " +
    "brand brandul brandului campanie campania campanii campaniei idee ideea ceva " +
    "bani banii buget bugetul ieftin ieftina scump cost costuri euro lei bun buna bune buni frumos frumoasa tare cool nou noua mare super " +
    "we want wanna need something some for the a an and with our your to of in on at is are be make like really very about")
    .split(/\s+/),
);
/** Cuvinte de legătură care pot sta ÎN expresie (între două cuvinte cu sens). */
const JOIN = new Set("la de cu pentru din in pe si al ale a for of and with nostru noastra nostri noastre spre langa".split(" "));
const VERB = /(am|em|im|ez|ati|eti|iti|esc|eaza)$/;
// 03:45 (Fable, după raportul de la runda 3): cuvintele care numesc FORMATUL nu pot fi temă („un refren despre…” dădea „Refren: refren”).
const FORMAT = new Set(("refren refrenul refrene piesa piese cantec cantecul cantece melodie melodia clip clipul clipuri video videoclip " +
  "challenge provocare provocarea postare postarea postari serie seria duel duelul reclama reclame spot spotul continut tema teme " +
  "song track chorus").split(/\s+/));
// După „despre”, „cu tema”, „pe tema”, „about” urmează de obicei tema: expresia de acolo câștigă la egalitate.
const TOPIC = new Set("despre tema about".split(" "));
// „mare” e adjectiv („ceva mare”), dar după o prepoziție e substantiv („la mare”, „spre mare”).
const PREP = new Set("la spre pe langa de din".split(" "));
// Taste apăsate la întâmplare („asdf”, „qwer”, „aaaa”) sau cuvinte fără vocale: nu sunt temă.
const MASH = /(asdf|sdfg|dfgh|fghj|ghjk|hjkl|qwer|rtyu|tyui|yuio|uiop|zxcv|xcvb|cvbn|vbnm|(.)\2\2)/;
const isMash = (f: string) => MASH.test(f) || (f.length >= 3 && !/[aeiouy]/.test(f));

/** Expresia-temă din brief (cu majusculele originale) sau null dacă nu rămâne nimic cu sens. */
export function themeOf(brief: string, exclude: string[] = []): string | null {
  const ex = new Set(exclude.flatMap((n) => fold(n).split(/\s+/)));
  const parts = brief.split(/[,.;:!?\n]+/);
  let bestPhrase: string[] = [], bestScore = 0;
  for (const part of parts) {
    const words = part.replace(/[„”"'’()[\]{}…–—-]+/g, " ").split(/\s+/).filter(Boolean);
    let cur: string[] = [], pendingJoin: string[] = [], afterTopic = false;
    const flush = () => { const score = cur.length + (afterTopic && cur.length ? 0.5 : 0); if (score > bestScore) { bestPhrase = cur; bestScore = score; } cur = []; pendingJoin = []; };
    for (let i = 0; i < words.length; i++) {
      const w = words[i], f = fold(w), prev = i ? fold(words[i - 1]) : "";
      const seaNoun = f === "mare" && PREP.has(prev);
      const isContent = (seaNoun || !STOP.has(f)) && !FORMAT.has(f) && !isMash(f) && !ex.has(f) && !/^\d+$/.test(f) && !(VERB.test(f) && f.length > 4 && !cur.length) && prev !== "sa" && (f.length > 1 || cur.length > 0);
      if (isContent) { cur.push(...pendingJoin, w); pendingJoin = []; if (cur.length >= 5) flush(); }
      else if (cur.length && JOIN.has(f)) pendingJoin.push(w);
      else { flush(); if (TOPIC.has(f)) afterTopic = true; }
    }
    flush();
    if (bestPhrase.length >= 2) break;
  }
  return bestPhrase.length ? bestPhrase.join(" ") : null;
}

/** Păstrat pentru compatibilitate: cuvintele care contează (din expresia-temă). */
export function keywords(brief: string): string[] {
  return (themeOf(brief) ?? "").split(/\s+/).filter(Boolean);
}

/** 24 de idei din reguli: tema în ~8 titluri, restul formate de campanie cu tema în cârlig. Premiul brandului, nu „scena” lui. */
export function ruleIdeas(brief: string, brand: string, opts: { prize?: string; exclude?: string[] } = {}): Idea[] | null {
  const theme = themeOf(brief, [...(opts.exclude ?? []), brand]);
  if (!theme) return null;
  const words = theme.split(/\s+/);
  // Titlul ține cel mult 4 cuvinte și nu se termină într-un cuvânt de legătură („drumul spre mare cu” → „drumul spre mare”).
  const short = words.slice(0, 4);
  while (short.length > 1 && JOIN.has(fold(short[short.length - 1]))) short.pop();
  const t = words.length > 4 ? short.join(" ") : theme;
  const T = t.charAt(0).toUpperCase() + t.slice(1);
  const prize = opts.prize ?? `campania următoare cu ${brand}`;
  return [
    { title: `${T} în 15 secunde`, hook: `Artiștii încep un refren despre ${theme}, fanii îl termină pe platforme.`, format: "Refren deschis · TikTok" },
    { title: `Duelul: ${t}`, hook: `O săptămână de duel pe tema „${theme}”; câștigă engagement-ul real și ${prize}.`, format: "Duel · 7 zile" },
    { title: `${T}, varianta fanilor`, hook: `Fiecare artist dă tonul pentru ${theme}, fanii continuă cu varianta lor.`, format: "Co-creație" },
    { title: `Refren: ${t}`, hook: `Un refren scurt despre ${theme}, terminat de public în ultimele 3 secunde.`, format: "Refren deschis" },
    { title: `${T} live`, hook: `Sesiuni live scurte, cu artiștii, despre ${theme}.`, format: "Live" },
    { title: `Harta: ${t}`, hook: `Fiecare continuare despre ${theme} aprinde un oraș pe hartă.`, format: "Hartă live" },
    { title: `${T} × ${brand}`, hook: `O serie scurtă în care ${brand} și artiștii duc „${theme}” mai departe.`, format: "Serie · Reels" },
    { title: `Countdown: ${t}`, hook: `Un refren pe zi despre ${theme}, până la lansare.`, format: "Serie" },
    { title: "Duet cu fanii", hook: `Cel mai bun duet pe tema „${theme}” primește ${prize}.`, format: "Duet · Reels" },
    { title: "Ultimele 3 secunde", hook: `Artistul cântă despre ${theme}, publicul termină refrenul.`, format: "Reacție" },
    { title: "Remixul fanilor", hook: `Fanii trimit ritmul pentru ${theme}, artiștii fac remixul.`, format: "Remix" },
    { title: "Prima strofă", hook: `Fanii aleg prima strofă a piesei despre ${theme}.`, format: "Co-creație" },
    { title: "Echipele de fani", hook: `Fiecare artist își face echipa pe tema „${theme}”.`, format: "Echipe" },
    { title: "Varianta acustică", hook: `Refrenul despre ${theme}, filmat acustic.`, format: "Acustic · Shorts" },
    { title: "Dansul campaniei", hook: `Un pas de dans pentru ${theme}, o mie de variante.`, format: "Challenge" },
    { title: "Sunetul campaniei", hook: `Sunetul despre ${theme}, folosit de cei mai mulți creatori.`, format: "Sound" },
    { title: "Backstage în 5 story-uri", hook: `O zi cu artiștii și ${brand}, pe tema „${theme}”.`, format: "Stories" },
    { title: "Refrenul în 3 limbi", hook: `Fanii din alte țări continuă în limba lor, pe tema „${theme}”.`, format: "Internațional" },
    { title: "Fanii aleg câștigătorul", hook: `Engagement-ul decide cine primește ${prize}.`, format: "Vot" },
    { title: "Noul nume al sezonului", hook: `Artistul nou al sezonului pe „${theme}”, ales de engagement.`, format: "Titlu" },
    { title: "Playlistul campaniei", hook: `Cele mai bune piese despre ${theme} intră în playlistul ${brand}.`, format: "Playlist" },
    { title: "Soundcheck live", hook: `Repetiția dinaintea lansării, live, cu tema „${theme}”.`, format: "Live" },
    { title: "Fanii în clip", hook: `Cele mai bune continuări despre ${theme} intră în clipul final.`, format: "Recompensă" },
    { title: "Gala începe aici", hook: "Punctele din campanie duc spre Gala FAIMA.", format: "Sezon" },
  ];
}

/** Ideile pentru un brief nou: AI live (24 de idei, JSON), altfel reguli pe cuvintele brief-ului. */
export async function ideasFromBrief(brief: string, brand: string, artists: string[], opts: { prize?: string; exclude?: string[]; fallback?: Idea[] } = {}): Promise<BriefIdeas> {
  const prompt = `Ești FAIMA, platforma în care brandurile lansează provocări pentru artiștii Global Records, iar fanii continuă pe TikTok, Instagram și YouTube.
Brandul ${brand} a scris brief-ul: „${brief}”. Artiștii propuși: ${artists.join(", ")}.
Propune 24 de idei de campanie, în română, legate STRICT de brief: titlu scurt (max 5 cuvinte), cârlig (max 14 cuvinte), format (ex. „Duel · 7 zile”, „Refren deschis · TikTok”).
Fără bani, fără citate puse în gura artiștilor, fără promisiuni de rezultate.
Răspunde DOAR cu JSON: {"ideas":[{"title":"...","hook":"...","format":"..."}]}`;
  const timeout = new Promise<null>((ok) => setTimeout(() => ok(null), 8000));
  const text = await Promise.race([gemini(prompt, { temperature: 0.8, json: true }).catch(() => null), timeout]);
  if (text) {
    try {
      const j = JSON.parse(text) as { ideas?: Idea[] };
      const list = (j.ideas ?? [])
        .filter((i) => i && i.title && i.hook)
        .map((i) => ({ title: String(i.title).slice(0, 40), hook: String(i.hook).slice(0, 120), format: String(i.format ?? "Duel · 7 zile").slice(0, 30) }));
      if (list.length >= 12) return { list: list.slice(0, 24), source: "AI live" };
    } catch {
      /* cade pe reguli */
    }
  }
  const rules = ruleIdeas(brief, brand, { prize: opts.prize, exclude: [...artists, ...(opts.exclude ?? [])] });
  if (rules) return { list: rules, source: "din brief · reguli" };
  // Brief fără nimic cu sens („vară” e ok; „ceva bun” nu): lista pregătită a brandului, spus sincer.
  return { list: opts.fallback ?? [], source: "lista brandului · brief prea scurt" };
}
