// Ideile din brief-ul scris de brand (01:30, cererea echipei pentru scenă): juriul scrie orice în câmpul de idee,
// iar FAIMA propune campanii din textul LOR, nu din lista presetată. Întâi AI-ul (cel mult ~8 s); dacă tace, reguli
// construite pe cuvintele din brief. Eticheta spune sincer care a răspuns: „AI live” sau „din brief · reguli”.
import { gemini } from "./ai";

export type Idea = { title: string; hook: string; format: string };
export type BriefIdeas = { list: Idea[]; source: "AI live" | "din brief · reguli" };

const STOP = new Set(
  ("vrem vreau dorim dorește dorim facem face fie fost este sunt suntem eram care căre ceea acest această aceste acești asta astea " +
    "pentru prin între despre după până fără către spre lângă sub peste într dintr printre cu din la de pe în și sau dar iar nici " +
    "mai foarte mult multă mulți multe toți toate tot toată fiecare orice ceva cineva noi voi ei ele lor nostru noastră noștri " +
    "brand brandul brandului campanie campania campanii artiști artiștii artistul fanii fani fan unui unei unor una unul doua două " +
    "trei patru care cum când unde ăsta asta aceasta acesta vara vară anul azi acum nou nouă noi noile noul să se îl îi le ne vă")
    .split(/\s+/),
);

/** Cuvintele care contează din brief, în ordinea în care apar (fără cuvinte de legătură). */
export function keywords(brief: string): string[] {
  const words = brief
    .toLowerCase()
    .replace(/[„”"'’.,;:!?()[\]{}…–—-]+/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 3 && !STOP.has(w) && !/^\d+$/.test(w));
  return [...new Set(words)].slice(0, 4);
}

const cap = (w: string) => w.charAt(0).toUpperCase() + w.slice(1);

/** 24 de idei din reguli, toate legate de cuvintele brief-ului (formulări care nu cer declinare). */
export function ruleIdeas(brief: string, brand: string): Idea[] {
  const k = keywords(brief);
  const a = k[0] ?? brand.toLowerCase();
  const b = k[1] ?? a;
  const c = k[2] ?? b;
  const A = cap(a), B = cap(b), C = cap(c);
  const short = brief.length > 70 ? brief.slice(0, 67).trimEnd() + "…" : brief;
  return [
    { title: `${A} în 15 secunde`, hook: `Artiștii pornesc de la „${short}”, fanii termină pe platforme.`, format: "Refren deschis · TikTok" },
    { title: `Duelul: ${a}`, hook: `Artiștii se întrec o săptămână pe tema „${a}”; câștigă engagement-ul real.`, format: "Duel · 7 zile" },
    { title: `${A}, varianta fanilor`, hook: `Fiecare artist dă tonul pentru „${a}”, fanii continuă.`, format: "Co-creație" },
    { title: `${B} pe scenă`, hook: `Câștigătorul duce „${b}” pe scena ${brand}.`, format: "Recompensă" },
    { title: `Refren: ${a} și ${b}`, hook: `Un refren scurt despre ${a} și ${b}, terminat de public.`, format: "Refren deschis" },
    { title: `${A} live`, hook: `Sesiuni live scurte pe tema „${a}”.`, format: "Live" },
    { title: `${B}, remix`, hook: `Fanii trimit ritmul pentru „${b}”, artiștii fac remixul.`, format: "Remix" },
    { title: `Harta: ${a}`, hook: `Fiecare continuare despre ${a} aprinde un oraș pe hartă.`, format: "Hartă live" },
    { title: `Echipe pe ${a}`, hook: "Fiecare artist își face echipa de fani pe aceeași temă.", format: "Echipe" },
    { title: `${C}, în 5 story-uri`, hook: `O zi cu ${brand}, prin ${c}, în 5 story-uri.`, format: "Stories" },
    { title: `Dansul: ${a}`, hook: `Un pas de dans pentru „${a}”, o mie de variante.`, format: "Challenge" },
    { title: `Sunetul: ${b}`, hook: `Sunetul campaniei despre ${b}, folosit de cei mai mulți creatori.`, format: "Sound" },
    { title: `Countdown: ${a}`, hook: `Un refren pe zi despre ${a}, până la lansare.`, format: "Serie" },
    { title: `${A} acustic`, hook: `Varianta acustică pentru „${a}”, filmată la apus.`, format: "Acustic · Shorts" },
    { title: `Prima strofă: ${b}`, hook: `Fanii aleg prima strofă despre ${b}.`, format: "Co-creație" },
    { title: `${A} în 3 limbi`, hook: "Fanii din alte țări continuă în limba lor.", format: "Internațional" },
    { title: `Ultimele 3 secunde: ${a}`, hook: "Publicul termină refrenul, artistul reacționează.", format: "Reacție" },
    { title: `Duet cu fanii: ${b}`, hook: `Cel mai bun duet pe tema „${b}” primește campania următoare.`, format: "Duet · Reels" },
    { title: `${C} backstage`, hook: `Ce se întâmplă înainte de show, pe tema „${c}”.`, format: "Stories" },
    { title: `Playlist: ${a}`, hook: `Câștigătorul intră în playlistul ${brand}.`, format: "Playlist" },
    { title: `Fanii pe scenă: ${a}`, hook: "Cei mai buni fani urcă pe scenă cu artistul.", format: "Recompensă" },
    { title: `Noul nume: ${b}`, hook: `Artistul nou al sezonului pe „${b}”, ales de engagement.`, format: "Titlu" },
    { title: `${A} × ${brand}`, hook: `O serie scurtă în care ${brand} și artiștii duc „${a}” mai departe.`, format: "Serie · Reels" },
    { title: `Gala începe cu ${a}`, hook: "Punctele din campanie duc spre Gala FAIMA.", format: "Sezon" },
  ];
}

/** Ideile pentru un brief nou: AI live (24 de idei, JSON), altfel reguli pe cuvintele brief-ului. */
export async function ideasFromBrief(brief: string, brand: string, artists: string[]): Promise<BriefIdeas> {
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
  return { list: ruleIdeas(brief, brand), source: "din brief · reguli" };
}
