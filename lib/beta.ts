// MOTORUL BETA (A, 23:00). Fluxul real, pe telefoane: brandul → ideile → campania → oferta → accepturile → aprobările
// → duelul live cu fanii reali (prin QR) → câștigătorul → sezonul. Contractul: docs/BETA-API.md.
// Starea stă în memorie pe serverul laptopului A (globalThis), ca toate telefoanele din rețea să vadă același lucru.
import { getArtistApps, ruleApp } from "./artistApp";
import { getBrandApp } from "./brandApp";
import { BRANDS, brandAppFor, customBrandApp, DEFAULT_BRAND, newBrandDef, type BrandDef } from "./brands";
import { DEMO_CAST, DEMO_LABEL, duel as demoDuel, seasonView } from "./demo";
import fs from "node:fs";
import path from "node:path";
import { EPILOGUE } from "./epilogue";
import { getState } from "./store";
import { ideasFromBrief } from "./briefIdeas";

export type Phase = "inscriere" | "idei" | "campanie" | "oferta" | "aprobari" | "duel" | "incheiat";
export type Role = "brand" | "manager" | "partener" | "titular";
const ROLES: Role[] = ["brand", "manager", "partener", "titular"];
export const BETA_FORMULA = "Scor FAIMA = vizualizări pe TikTok, Instagram și YouTube ÷ 100 + 10 × continuările fanilor pe platforme + 20 × engagement %";

interface Season { rank: number; points: number; badges: string[]; contractsWon: number; streakDays: number }
interface FanPost { at: string; artistId: string; text: string; by: string; source?: "fan" | "simulat" }
interface Beta {
  rev: number;
  /** Artiștii din campania activă (aleși din rosterul real; implicit cei 4 din demo). */
  castIds: string[];
  /** Brandul activ (Coca-Cola implicit; Beach, Please! al doilea). */
  brandId: string;
  /** Campaniile încheiate pe platformă (pentru bani și panoul Global Records). */
  history: { brand: string; title: string; budget: number; fee: number; winner: string | null }[];
  /** Rezultatul fiecărui duel încheiat (pentru Gala FAIMA): câștigătorul, scorul, cel mai bun engagement și cele mai multe continuări. */
  duels?: { at: string; brand: string; title: string; winnerId: string; score: number; gap: number;
    rows: { id: string; name: string; score: number; engagement: number; continuations: number }[] }[];
  /** Brandurile noi înscrise în beta (aplicația creată automat). */
  customBrands: Record<string, BrandDef>;
  /** Wish-list-ul fiecărui brand: artiștii din roster pe care îi vrea (campania pornește cu ei). */
  wishlist: Record<string, string[]>;
  phase: Phase;
  joined: boolean;
  ideas: null | { brief: string; list: { title: string; hook: string; format: string }[]; source: "AI live" | "reguli" | "din brief · reguli" | "lista brandului · brief prea scurt"; custom?: boolean };
  campaign: null | {
    idea: { title: string; hook: string; format: string };
    budget: number; usage: "organic" | "paid"; track: "A" | "B"; version: number;
    approvals: Record<Role, boolean>; status: "draft" | "trimisa" | "confirmata" | "incheiata"; base?: number;
  };
  invites: Record<string, "none" | "trimisa" | "acceptata">;
  season: Record<string, Season>;
  duel: null | { startedAt: number; endsAt: number; status: "live" | "incheiat"; winner: null | { id: string; name: string } };
  fans: FanPost[];
  lastFanAt: Record<string, number>;
  /** Jurnalul de activitate (panoul Global Records): cine a făcut ce, când. Cele mai noi primele. */
  log: { at: string; who: string; text: string }[];
  /** Comenzile următoare (brandul revine la câștigător). Fiecare aduce o taxă FAIMA nouă (exemplu). */
  orders: { at: string; title: string; artistId: string; artist: string }[];
}

type G = typeof globalThis & { __faimaBeta?: Beta };
const g = globalThis as G;

type Who = { name: string; thumbnail: string | null; viewsPerHour: number | null };
const LEGACY: Record<string, string> = Object.fromEntries(Object.entries(DEMO_CAST).map(([id, c]) => [c.name, id]));
const slug = (name: string) => LEGACY[name] ?? name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
/** Rosterul real Global Records (Radarul: toți artiștii monitorizați). Cei 4 din demo au id-urile vechi (mara, vlad, lia, elia). */
function roster(): Record<string, Who> {
  const r = getState().radar;
  const list = r?.roster ?? r?.entries ?? [];
  const out: Record<string, Who> = {};
  for (const e of list) out[slug(e.artist)] = { name: e.artist, thumbnail: e.thumbnail ?? null, viewsPerHour: e.viewsPerHour ?? null };
  // Restul rosterului oficial Global Records (data/roster.global.json): intră chiar înainte să aibă ritm în Radar.
  for (const a of officialRoster()) out[slug(a.artist)] ??= { name: a.artist, thumbnail: a.thumbnail ?? null, viewsPerHour: null };
  for (const [id, c] of Object.entries(DEMO_CAST)) out[id] ??= { name: c.name, thumbnail: null, viewsPerHour: null };
  return out;
}
let official: { artist: string; thumbnail: string | null }[] | null = null;
function officialRoster() {
  if (official) return official;
  try {
    official = (JSON.parse(fs.readFileSync(path.join(process.cwd(), "data", "roster.global.json"), "utf8")).artists ?? []) as { artist: string; thumbnail: string | null }[];
  } catch { official = []; }
  return official;
}

/**
 * Gala FAIMA reală (02:30): fiecare trofeu are câștigătorul, 3 nominalizați și motivul, calculate din TOT sezonul
 * (toate duelurile, pe toate brandurile). Înainte de primul duel: doar „Artistul anului” (din sezon), restul „se decide”.
 * Ordinea = ordinea ceremoniei (ultimul e marele trofeu). Etichetă: simulat (engagement-ul e simulat).
 */
function galaAwards(s: Beta) {
  const all = roster();
  const who = (id: string) => ({ id, name: all[id]?.name ?? id, thumbnail: all[id]?.thumbnail ?? null });
  const duels = s.duels ?? [];
  const best = <T,>(items: T[], val: (x: T) => number) => [...items].sort((a, b) => val(b) - val(a));
  const flat = duels.flatMap((d) => d.rows.map((r) => ({ ...r, brand: d.brand })));
  const perArtist = (val: (r: (typeof flat)[number]) => number) => {
    const m = new Map<string, { id: string; v: number; brand: string }>();
    for (const r of flat) { const v = val(r); if (!m.has(r.id) || v > m.get(r.id)!.v) m.set(r.id, { id: r.id, v, brand: r.brand }); }
    return best([...m.values()], (x) => x.v);
  };
  const fmt1 = (n: number) => n.toLocaleString("ro-RO", { maximumFractionDigits: 1 });
  const awards: { id: string; title: string; winner: ReturnType<typeof who> | null; nominees: (ReturnType<typeof who> & { why: string })[]; why: string; label: "simulat" }[] = [];
  const pending = (id: string, title: string) => awards.push({ id, title, winner: null, nominees: [], why: "se decide după primul duel", label: "simulat" });

  if (duels.length) {
    const eng = perArtist((r) => r.engagement).slice(0, 3);
    awards.push({ id: "engagement", title: "Engagementul anului", winner: who(eng[0].id), why: `${fmt1(eng[0].v)}% engagement, cel mai mare din sezon (${eng[0].brand})`, label: "simulat",
      nominees: eng.map((x) => ({ ...who(x.id), why: `${fmt1(x.v)}% · ${x.brand}` })) });
    const com = perArtist((r) => r.continuations).slice(0, 3);
    awards.push({ id: "comunitate", title: "Comunitatea anului", winner: who(com[0].id), why: `${com[0].v.toLocaleString("ro-RO")} de continuări ale fanilor pe platforme (${com[0].brand})`, label: "simulat",
      nominees: com.map((x) => ({ ...who(x.id), why: `${x.v.toLocaleString("ro-RO")} continuări · ${x.brand}` })) });
    // Un artist o singură dată între nominalizați (duelul lui cel mai bun), chiar dacă brandul lui a rulat de două ori în sezon.
    const ds = best(duels, (d) => d.score).filter((d, i, list) => list.findIndex((x) => x.winnerId === d.winnerId) === i).slice(0, 3);
    awards.push({ id: "duel", title: "Duelul anului", winner: who(ds[0].winnerId), why: `${ds[0].brand} · „${ds[0].title}”: ${ds[0].score.toLocaleString("ro-RO")} de puncte`, label: "simulat",
      nominees: ds.map((d) => ({ ...who(d.winnerId), why: `${d.brand} · ${d.score.toLocaleString("ro-RO")} pct.` })) });
  } else { pending("engagement", "Engagementul anului"); pending("comunitate", "Comunitatea anului"); pending("duel", "Duelul anului"); }

  // Brandul anului: cele mai multe campanii; la egalitate, bugetul total mai mare.
  const brands = new Map<string, { n: number; budget: number }>();
  for (const h of s.history) { const x = brands.get(h.brand) ?? { n: 0, budget: 0 }; brands.set(h.brand, { n: x.n + 1, budget: x.budget + h.budget }); }
  const bs = best([...brands.entries()].map(([name, x]) => [name, x.n, x.budget] as const), (x) => x[1] * 1e9 + x[2]).slice(0, 3);
  awards.push(bs.length
    ? { id: "brand", title: "Brandul anului", winner: { id: bs[0][0], name: bs[0][0], thumbnail: null }, why: `${bs[0][1]} ${bs[0][1] === 1 ? "campanie" : "campanii"} cu artiștii Global în sezon`, label: "simulat",
        nominees: bs.map(([name, n]) => ({ id: name, name, thumbnail: null, why: `${n} ${n === 1 ? "campanie" : "campanii"}` })) }
    : { id: "brand", title: "Brandul anului", winner: null, nominees: [], why: "se decide după prima campanie", label: "simulat" });

  const top = Object.entries(s.season).sort((x, y) => y[1].points - x[1].points).slice(0, 3);
  awards.push({ id: "artist", title: "Artistul anului FAIMA", winner: top[0] ? who(top[0][0]) : null, label: "simulat",
    why: top[0] ? `${top[0][1].points.toLocaleString("ro-RO")} de puncte în sezon, ${top[0][1].contractsWon} ${top[0][1].contractsWon === 1 ? "contract câștigat" : "contracte câștigate"}` : "",
    nominees: top.map(([id, x]) => ({ ...who(id), why: `${x.points.toLocaleString("ro-RO")} pct. · ${x.contractsWon} ${x.contractsWon === 1 ? "contract" : "contracte"}` })) });
  return awards;
}

/** Campaniile de pe platformă, pe toate brandurile (Coca-Cola, Beach, Please!, NIBIRU și brandurile noi): fiecare cu artiștii ei. */
function campaignsView(s: Beta) {
  const all = roster();
  return [...Object.values(BRANDS), ...Object.values(s.customBrands)].map((d) => {
    const active = d.id === s.brandId;
    const ids = active && s.campaign ? s.castIds : s.wishlist[d.id]?.length ? s.wishlist[d.id] : d.defaults.artistIds === "rising" ? rising() : d.defaults.artistIds;
    const done = s.history.filter((h) => h.brand === d.name);
    const status = active && s.campaign && s.campaign.status !== "incheiata" ? (s.duel?.status === "live" ? "duel live" : "activă") : done.length ? "încheiată" : "pregătită";
    return {
      brandId: d.id, brand: d.name, initials: d.initials, color: d.color, logo: d.logo, role: d.role, prize: d.defaults.prize,
      title: active && s.campaign ? s.campaign.idea.title : done[0]?.title ?? d.defaults.idea.title,
      budget: active && s.campaign ? s.campaign.budget : d.defaults.budget,
      artists: ids.filter((id) => all[id]).map((id) => ({ id, name: all[id].name, thumbnail: all[id].thumbnail })),
      status, active, winner: done[0]?.winner ?? null, label: "exemplu",
    };
  });
}
const DEFAULT_CAST = Object.keys(DEMO_CAST);
const brandOf = (s: Beta): BrandDef => BRANDS[s.brandId] ?? s.customBrands?.[s.brandId] ?? BRANDS[DEFAULT_BRAND];
const appFor = async (s: Beta) => (s.customBrands?.[s.brandId] ? customBrandApp(s.customBrands[s.brandId]) : brandAppFor(s.brandId));
/** Cei 4 artiști „în creștere” pentru Beach, Please!: ritmul observat cel mai mic din roster, în afara celor 4 din demo. */
function rising(): string[] {
  return Object.entries(roster()).filter(([id]) => !DEFAULT_CAST.includes(id)).sort((x, y) => (x[1].viewsPerHour ?? 0) - (y[1].viewsPerHour ?? 0)).slice(0, 4).map(([id]) => id);
}
function castFor(ids: string[]): Record<string, Who> {
  const all = roster();
  return Object.fromEntries(ids.filter((id) => all[id]).map((id) => [id, all[id]]));
}
function cast() { return castFor(b().castIds); }

function fresh(): Beta {
  const all = roster();
  const start = seasonView(castFor(DEFAULT_CAST), 0).rows;
  // Sezonul pe tot rosterul: cei 4 din demo pornesc din punctele lor; ceilalți după ritmul observat (simulat, fără bani).
  const others = Object.entries(all).filter(([id]) => !DEFAULT_CAST.includes(id)).sort((x, y) => (y[1].viewsPerHour ?? 0) - (x[1].viewsPerHour ?? 0));
  const season: Record<string, Season> = {};
  for (const r of start) season[r.id] = { rank: 0, points: r.points, badges: [...r.badges], contractsWon: r.contractsWon, streakDays: r.streakDays };
  others.forEach(([id], i) => { season[id] = { rank: 0, points: Math.max(300, 960 - i * 40), badges: [], contractsWon: 0, streakDays: Math.max(1, 6 - (i % 6)) }; });
  const s: Beta = {
    rev: 1, castIds: [...DEFAULT_CAST], brandId: DEFAULT_BRAND, history: [], customBrands: {}, wishlist: {}, phase: "inscriere", joined: false, ideas: null, campaign: null,
    invites: Object.fromEntries(DEFAULT_CAST.map((id) => [id, "none"])),
    season, duel: null, fans: [], lastFanAt: {}, log: [], orders: [],
  };
  rerank(s);
  return s;
}

// Starea beta se salvează în .faima-beta.json (în afara zip-ului): un restart al serverului în timpul prezentării nu pierde nimic.
const BETA_FILE = path.join(process.cwd(), ".faima-beta.json");
function load(): Beta {
  try {
    const saved = JSON.parse(fs.readFileSync(BETA_FILE, "utf8")) as Beta;
    if (saved && typeof saved.rev === "number" && saved.season) { const f = fresh(); return { ...f, ...saved, castIds: saved.castIds ?? f.castIds, brandId: saved.brandId ?? f.brandId, history: saved.history ?? [], customBrands: saved.customBrands ?? {}, wishlist: saved.wishlist ?? {}, season: { ...f.season, ...saved.season }, lastFanAt: {} }; }
  } catch { /* fără fișier: pornim de la zero */ }
  return fresh();
}
function b(): Beta { return (g.__faimaBeta ??= load()); }
function bump(s: Beta) {
  s.rev += 1;
  persist(s);
}
function persist(s:Beta) {
  try { fs.writeFileSync(BETA_FILE, JSON.stringify({ ...s, lastFanAt: {} })); } catch { /* scrierea pe disc e o plasă de siguranță, nu blochează */ }
}
function note(s: Beta, who: string, text: string) { s.log.unshift({ at: new Date().toISOString(), who, text }); s.log = s.log.slice(0, 80); }
function rerank(s: Beta) {
  Object.entries(s.season).sort((x, y) => y[1].points - x[1].points).forEach(([, v], i) => { v.rank = i + 1; });
}

export class BetaError extends Error {}
const fail = (m: string): never => { throw new BetaError(m); };

/** Prețul: organic = costul de bază; plătit cu înregistrarea A = +4% (la 50.000 €: 52.000 €, peste plafon); plătit cu B = baza (drepturile incluse).
 *  Baza (`base`) e costul campaniei la creare; bugetul (`budget`) e plafonul brandului și poate crește („mărește bugetul”). */
function base(c: NonNullable<Beta["campaign"]>) { return c.base ?? c.budget; }
function total(c: NonNullable<Beta["campaign"]>) { return c.usage === "paid" && c.track === "A" ? base(c) + Math.round(base(c) * 0.04) : base(c); }

/** Peste buget nu înseamnă „nu” (ideea evaluatorului): FAIMA propune soluții, fiecare aplicabilă dintr-o apăsare (`campaign/solve {id}`). */
function solutions(c: NonNullable<Beta["campaign"]>) {
  const t = total(c);
  if (t <= c.budget) return [];
  const over = t - c.budget;
  return [
    { id: "track-b", title: "Înregistrarea B", detail: "Păstrați reclama plătită; drepturile pentru B sunt incluse în preț.", total: base(c), delta: base(c) - t, keeps: "reclama plătită", recommended: true },
    { id: "raise", title: `Măriți bugetul cu ${fmt(over)} €`, detail: `Păstrați înregistrarea A și reclama plătită; bugetul devine ${fmt(t)} €.`, total: t, delta: 0, keeps: "înregistrarea A și reclama plătită", recommended: false },
    { id: "organic", title: "Postare organică", detail: "Fără reclamă plătită; înregistrarea A rămâne, în buget.", total: base(c), delta: base(c) - t, keeps: "înregistrarea A", recommended: false },
  ];
}
/**
 * ÎMPĂRȚIREA BANILOR: O SINGURĂ SETARE (omul, 00:35): procentele sunt EXEMPLU și se stabilesc după, cu partenerii.
 * Se schimbă doar aici și se actualizează peste tot (telefoane, proiector, panoul Global Records, testele de sume).
 */
export const MONEY_SPLIT = { toTalents: 0.95, toCommunities: 0, prize: 0, production: 0.03, faimaGross: 0.02 };
export const MONEY_NOTE = "Exemplu: procentele se stabilesc cu partenerii.";
function split(budget: number) {
  const m = MONEY_SPLIT;
  const amount = (share: number) => Math.round(budget * share * 100) / 100;
  return { total: budget, toTalents: amount(m.toTalents), toCommunities: amount(m.toCommunities), prize: amount(m.prize), production: amount(m.production), faimaGross: amount(m.faimaGross) };
}

// ---------------- Acțiunile ----------------
export async function reset() { g.__faimaBeta = fresh(); persist(g.__faimaBeta); await Promise.all([getBrandApp(true), getArtistApps(cast(), true)]); }

export function join(brandId?: string) {
  const s = b();
  const id = brandId && (BRANDS[brandId] || s.customBrands[brandId]) ? brandId : s.brandId;
  // Același brand, după o campanie încheiată: pornește o campanie nouă (raportul lui Fable; nativ în motor, nu doar în interfață).
  if (id === s.brandId && s.joined && s.phase === "incheiat") {
    const ids = s.castIds;
    s.ideas = null; s.campaign = null; s.duel = null; s.fans = []; s.lastFanAt = {};
    s.invites = Object.fromEntries(ids.map((x) => [x, "none"]));
    note(s, brandOf(s).name, "pornește o campanie nouă pe aceeași platformă");
    s.phase = "idei";
    bump(s);
    return;
  }
  if (id !== s.brandId || !s.joined) {
    if (id !== s.brandId) { // alt brand intră: flux nou pentru el; sezonul, istoria și banii rămân
      s.brandId = id; s.ideas = null; s.campaign = null; s.duel = null; s.fans = [];
      // Fiecare brand pornește cu artiștii lui (wish-list-ul sau cei propuși implicit), nu cu cei ai Coca-Cola.
      const d = BRANDS[id] ?? s.customBrands[id], all = roster();
      const ids = (s.wishlist[id]?.length ? s.wishlist[id] : d.defaults.artistIds === "rising" ? rising() : d.defaults.artistIds).filter((x) => all[x]);
      s.castIds = ids.length >= 2 ? [...ids] : [...DEFAULT_CAST]; s.invites = Object.fromEntries(s.castIds.map((x) => [x, "none"]));
    }
    note(s, "FAIMA", `${(BRANDS[id] ?? s.customBrands[id]).name} a intrat în FAIMA cu aplicația personalizată`);
  }
  s.joined = true; s.phase = "idei";
  bump(s);
}

/** Orice brand nou se înscrie: FAIMA îl verifică, îl aprobă și îi creează automat aplicația personalizată. */
export function createBrand(name: string, color?: string) {
  const s = b();
  const n = String(name ?? "").replace(/\s+/g, " ").trim();
  if (n.length < 2 || n.length > 40) fail("Numele brandului are între 2 și 40 de caractere.");
  if (!clean(n)) fail("Numele brandului n-a trecut filtrul.");
  const d = newBrandDef(n, color);
  if (BRANDS[d.id] || Object.values(BRANDS).some((x) => x.name.toLowerCase() === n.toLowerCase())) { join(Object.values(BRANDS).find((x) => x.name.toLowerCase() === n.toLowerCase())?.id); return; }
  s.customBrands[d.id] = d;
  join(d.id);
}

/** Wish-list-ul brandului activ: 2–6 artiști din rosterul Global Records; campania următoare pornește cu ei. */
export function setWishlist(artistIds: string[]) {
  const s = b();
  if (!s.joined) fail("Brandul trebuie întâi să intre în FAIMA.");
  const all = roster();
  const ids = [...new Set((artistIds ?? []).map(String))];
  const unknown = ids.filter((id) => !all[id]);
  if (unknown.length) fail(`Artist necunoscut în roster: ${unknown.join(", ")}.`);
  if (ids.length < 2 || ids.length > 6) fail("Wish-list-ul are între 2 și 6 artiști.");
  s.wishlist[s.brandId] = ids;
  note(s, brandOf(s).name, `și-a făcut wish-list-ul: ${ids.map((id) => all[id].name).join(", ")}`);
  bump(s);
}

/** Câți artiști cere brief-ul (2–6), dacă spune un număr: „4 artiști”, „trei voci”, „cu doi artiști”. */
function askedArtists(brief: string): number | null {
  const f = brief.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const m = f.match(/(?:^|[^a-z0-9])([2-6]|doi|doua|trei|patru|cinci|sase)\s+(?:de\s+)?(?:artist|voci|nume|cantaret)/);
  if (!m) return null;
  return ({ doi: 2, doua: 2, trei: 3, patru: 4, cinci: 5, sase: 6 } as Record<string, number>)[m[1]] ?? Number(m[1]);
}

export async function ideas(brief: string) {
  const s = b();
  if (!s.joined) fail("Brandul trebuie întâi să intre în FAIMA.");
  const app = await appFor(s);
  const text = String(brief ?? "").replace(/\s+/g, " ").trim().slice(0, 300) || app.brief;
  if (!clean(text)) fail("Brief-ul n-a trecut filtrul.");
  // Brief-ul presetat → lista pregătită a brandului (ca în demo). Orice alt text → idei din textul scris (AI live sau reguli).
  const custom = text.toLowerCase() !== app.brief.trim().toLowerCase();
  const r = custom ? await ideasFromBrief(text, brandOf(s).name, Object.values(cast()).map((a) => a.name), { prize: brandOf(s).defaults.prize, exclude: Object.values(roster()).map((a) => a.name), fallback: app.ideas }) : { list: app.ideas, source: app.ideasSource };
  s.ideas = { brief: text, list: r.list, source: r.source, custom };
  // Fable 08:10: brief-ul poate cere un număr de artiști („vreau 4 artiști care…”). Îl respectăm în wish-list:
  // păstrăm alegerile brandului și completăm, la nevoie, cu artiștii cu cel mai mare ritm observat în Radar.
  const asked = custom && !s.campaign ? askedArtists(text) : null;
  if (asked) {
    const all = roster(), d = brandOf(s);
    const cur = (s.wishlist[s.brandId]?.length ? s.wishlist[s.brandId] : d.defaults.artistIds === "rising" ? rising() : d.defaults.artistIds).filter((x) => all[x]);
    if (cur.length !== asked) {
      const more = Object.entries(all).filter(([id]) => !cur.includes(id)).sort((x, y) => (y[1].viewsPerHour ?? 0) - (x[1].viewsPerHour ?? 0)).map(([id]) => id);
      s.wishlist[s.brandId] = [...cur, ...more].slice(0, asked);
      note(s, "FAIMA", `a propus ${asked} artiști, cum cere brief-ul`);
    }
  }
  note(s, brandOf(s).name, custom ? `a scris un brief nou („${text.slice(0, 60)}${text.length > 60 ? "…" : ""}”) și a primit ${r.list.length} idei · ${r.source}` : `a primit ${r.list.length} idei de campanie · ${r.source}`);
  bump(s);
}

export function createCampaign(ideaTitle: string, budget: number, artistIds?: string[]) {
  const s = b();
  if (!s.joined) fail("Brandul trebuie întâi să intre în FAIMA.");
  const list = s.ideas?.list ?? [];
  const def = brandOf(s).defaults;
  const idea = list.find((i) => i.title === ideaTitle) ?? list[0] ?? def.idea;
  const amount = Math.round(Number(budget) || def.budget);
  if (amount < 10000 || amount > 1_000_000) fail("Bugetul trebuie să fie între 10.000 € și 1.000.000 €.");
  const all = roster();
  const wish = s.wishlist[s.brandId];
  const ids = artistIds && artistIds.length ? [...new Set(artistIds.map(String))] : wish && wish.length ? [...wish] : def.artistIds === "rising" ? rising() : [...def.artistIds];
  const unknown = ids.filter((id) => !all[id]);
  if (unknown.length) fail(`Artist necunoscut în roster: ${unknown.join(", ")}.`);
  if (ids.length < 2 || ids.length > 6) fail("Alege între 2 și 6 artiști din roster.");
  s.castIds = ids;
  s.invites = Object.fromEntries(ids.map((id) => [id, "none"]));
  s.campaign = { idea, budget: amount, base: amount, usage: "organic", track: "A", version: 1, approvals: { brand: false, manager: false, partener: false, titular: false }, status: "draft" };
  s.phase = "campanie";
  note(s, brandOf(s).name, `a creat campania „${idea.title}”, buget ${fmt(amount)} €, cu ${ids.map((id) => all[id].name).join(", ")}`);
  bump(s);
}

export function terms(usage: string, track: string) {
  const s = b();
  const c = s.campaign ?? fail("Nu există încă o campanie.");
  if (c.status === "confirmata" || c.status === "incheiata") fail("Campania e deja confirmată; condițiile nu se mai schimbă.");
  c.usage = usage === "paid" ? "paid" : "organic";
  c.track = track === "B" ? "B" : "A";
  c.version += 1;
  c.approvals = { brand: false, manager: false, partener: false, titular: false };
  note(s, brandOf(s).name, `a schimbat condițiile (${c.usage === "paid" ? "reclamă plătită" : "organic"}, înregistrarea ${c.track}): ${fmt(total(c))} €, versiunea ${c.version}, aprobările de la zero`);
  bump(s);
}

/** Aplică o soluție pentru o campanie peste buget: track-b | raise | organic. Versiune nouă, aprobările de la zero. */
export function solve(id: string) {
  const s = b();
  const c = s.campaign ?? fail("Nu există încă o campanie.");
  if (c.status === "confirmata" || c.status === "incheiata") fail("Campania e deja confirmată; condițiile nu se mai schimbă.");
  const sol = solutions(c).find((x) => x.id === id) ?? fail("Soluția nu se aplică: campania e deja în buget.");
  if (id === "track-b") c.track = "B";
  else if (id === "organic") c.usage = "organic";
  else if (id === "raise") { c.base = base(c); c.budget = total(c); }
  c.version += 1;
  c.approvals = { brand: false, manager: false, partener: false, titular: false };
  note(s, brandOf(s).name, `a ales soluția FAIMA „${sol.title}”: ${fmt(total(c))} € din ${fmt(c.budget)} €, versiunea ${c.version}`);
  bump(s);
}

export function send() {
  const s = b();
  const c = s.campaign ?? fail("Nu există încă o campanie.");
  if (total(c) > c.budget) fail(`Totalul ${fmt(total(c))} € depășește bugetul de ${fmt(c.budget)} €. Alegeți una dintre soluții: înregistrarea B, bugetul +${fmt(total(c) - c.budget)} € sau postare organică.`);
  for (const id of Object.keys(s.invites)) if (s.invites[id] === "none") s.invites[id] = "trimisa";
  c.status = "trimisa";
  s.phase = "oferta";
  note(s, brandOf(s).name, `a trimis provocarea „${c.idea.title}” celor ${s.castIds.length} artiști`);
  bump(s);
}

export function accept(artistId: string) {
  const s = b();
  if (!(artistId in s.invites)) fail("Artist necunoscut.");
  if (s.invites[artistId] === "none") fail("Provocarea n-a ajuns încă la acest artist.");
  if (s.invites[artistId] !== "acceptata") {
    s.invites[artistId] = "acceptata";
    const badge = `Provocarea ${brandOf(s).name} acceptată`;
    if (!s.season[artistId].badges.includes(badge)) s.season[artistId].badges.push(badge);
    note(s, roster()[artistId]?.name ?? artistId, "a acceptat provocarea de pe telefon");
  }
  if (Object.values(s.invites).every((v) => v === "acceptata") && s.phase === "oferta") s.phase = "aprobari";
  bump(s);
}

export function approve(role: string, version?: number) {
  const s = b();
  const c = s.campaign ?? fail("Nu există încă o campanie.");
  if (version !== undefined && Number.isFinite(version) && version !== c.version) fail(`Condițiile s-au schimbat între timp (acum e versiunea ${c.version}). Verifică din nou și aprobă versiunea nouă.`);
  if (!ROLES.includes(role as Role)) fail("Rol necunoscut.");
  if (c.status === "draft") fail("Provocarea n-a plecat încă spre artiști.");
  if (total(c) > c.budget) fail("Versiunea curentă e peste buget; nu poate fi aprobată.");
  if (!c.approvals[role as Role]) note(s, ({ brand: "Brandul", manager: "Managerul", partener: "Partenerul", titular: "Titularul drepturilor" } as Record<Role, string>)[role as Role], `a aprobat versiunea ${c.version}`);
  c.approvals[role as Role] = true;
  if (ROLES.every((r) => c.approvals[r]) && Object.values(s.invites).every((v) => v === "acceptata")) c.status = "confirmata";
  bump(s);
}

export function startDuel(seconds: number) {
  const s = b();
  const c = s.campaign ?? fail("Nu există încă o campanie.");
  if (c.status !== "confirmata") fail("Duelul pornește doar după ce campania e confirmată (4 accepturi și 4 aprobări).");
  if (s.duel) fail("Duelul a pornit deja.");
  const secs = Math.max(20, Math.min(600, Math.round(Number(seconds) || 90)));
  const now = Date.now();
  s.duel = { startedAt: now, endsAt: now + secs * 1000, status: "live", winner: null };
  s.fans = []; s.lastFanAt = {};
  s.phase = "duel";
  note(s, "FAIMA", `duelul a început (${secs} s); TikTok, Instagram și YouTube`);
  bump(s);
}

// Filtrul pentru ce ajunge pe proiector (scriu juriul și publicul). Normalizează diacriticele, cifrele „leet” și literele repetate.
// Cuvinte întregi (scurte, ca să nu blocheze „sugestie”, „future”) și rădăcini (prefix, pentru forme flexionate).
const BAD_WORDS = ["pula","pule","muie","fut","futu","fute","futa","suge","sugi","sex","dick","cunt","shit","fuck","porn","nazi","cur","coaie"];
const BAD_STEMS = ["pizd","cacat","curv","bulangiu","poponar","tigan","jidan","handicapat","retardat","fuck","shit","bitch","nigg","whore","slut","asshole","hitler","porno","labagiu","muist","fuk","fck","fack"];
function clean(text: string): boolean {
  const n = " " + text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[0]/g, "o").replace(/[1!|]/g, "i").replace(/[3]/g, "e").replace(/[4@]/g, "a").replace(/[5$]/g, "s").replace(/[7]/g, "t")
    .replace(/[^a-z ]/g, " ").replace(/(.)\1+/g, "$1").replace(/\s+/g, " ") + " ";
  return !BAD_WORDS.some((w) => n.includes(" " + w + " ")) && !BAD_STEMS.some((w) => n.includes(" " + w));
}

/** Operatorul ascunde o continuare nepotrivită: dispare de pe ecran și nu mai contează la scor. */
export function hideFan(at: string) {
  const s = b();
  const before = s.fans.length;
  s.fans = s.fans.filter((x) => x.at !== at);
  if (s.fans.length === before) fail("Continuarea nu mai există.");
  bump(s);
}

export function fan(artistId: string, text: string, by: string, who: string) {
  const s = b();
  if (!s.duel || s.duel.status !== "live") fail("Duelul nu e live acum.");
  if (!s.castIds.includes(artistId)) fail("Alege unul dintre artiștii din duel.");
  const t = String(text ?? "").replace(/\s+/g, " ").trim();
  if (t.length < 3 || t.length > 140) fail("Continuarea are între 3 și 140 de caractere.");
  const name = String(by ?? "").replace(/\s+/g, " ").trim().slice(0, 24);
  if (!clean(t) || (name && !clean(name))) fail("Continuarea n-a trecut filtrul. Încearcă altfel: e pe ecranul mare.");
  const now = Date.now();
  if (now - (s.lastFanAt[who] ?? 0) < 3000) fail("Prea repede: mai încearcă peste 3 secunde.");
  s.lastFanAt[who] = now;
  s.fans.unshift({ at: new Date(now).toISOString(), artistId, text: t, by: name || "Fan" });
  bump(s);
}

export function finishDuel() {
  const s = b();
  const d = s.duel ?? fail("Duelul n-a pornit.");
  if (d.status === "incheiat") return;
  d.endsAt = Math.min(d.endsAt, Date.now()); // închiderea sare la rezultatul final al cursei (48 h)
  d.startedAt = Math.min(d.startedAt, d.endsAt - 1);
  const rowsAtEnd = (() => { const keep = d.endsAt; d.endsAt = d.startedAt + 1; const r = duelRows(s); d.endsAt = keep; return r; })();
  const rows = rowsAtEnd;
  const BONUS = [500, 200, 120, 80, 60, 40];
  rows.forEach((r, i) => { s.season[r.id].points += BONUS[i] ?? 0; });
  const w = rows[0];
  s.season[w.id].contractsWon += 1;
  const badge = `Câștigătorul duelului ${brandOf(s).name}`;
  if (!s.season[w.id].badges.includes(badge)) s.season[w.id].badges.push(badge);
  rerank(s);
  d.status = "incheiat";
  d.winner = { id: w.id, name: w.name };
  if (s.campaign) { s.campaign.status = "incheiata"; s.history.unshift({ brand: brandOf(s).name, title: s.campaign.idea.title, budget: s.campaign.budget, fee: split(s.campaign.budget).faimaGross, winner: w.name }); }
  (s.duels ??= []).unshift({ at: new Date().toISOString(), brand: brandOf(s).name, title: s.campaign?.idea.title ?? "", winnerId: w.id, score: w.score, gap: w.score - (rows[1]?.score ?? 0),
    rows: rows.map((r) => ({ id: r.id, name: r.name, score: r.score, engagement: r.engagement, continuations: r.continuations })) });
  s.phase = "incheiat";
  note(s, "FAIMA", `duelul s-a încheiat: ${w.name} câștigă (${w.score} puncte, ${w.continuations} continuări de la fani) și semnează contractul următor`);
  bump(s);
}

/** Câștigătorul semnează, banii revin: brandul comandă campania următoare cu câștigătorul duelului. */
export function nextOrder() {
  const s = b();
  const w = s.duel?.winner ?? fail("Comanda următoare vine după ce duelul are un câștigător.");
  if (s.orders.some(o => o.artistId === w.id && Date.parse(o.at) >= s.duel!.startedAt)) return;
  const title = `${s.campaign?.idea.title ?? "Campania"} · partea a doua`;
  s.orders.unshift({ at: new Date().toISOString(), title, artistId: w.id, artist: w.name });
  s.history.unshift({ brand: brandOf(s).name, title, budget: s.campaign?.budget ?? brandOf(s).defaults.budget, fee: split(s.campaign?.budget ?? brandOf(s).defaults.budget).faimaGross, winner: w.name });
  note(s, brandOf(s).name, `a comandat campania următoare cu ${w.name}: +${fmt(split(s.campaign?.budget ?? brandOf(s).defaults.budget).faimaGross)} € brut FAIMA (exemplu); la a treia comandă îi propunem abonamentul Club`);
  bump(s);
}

// ---------------- Planul B și repetițiile ----------------
/** Planul B (operatorul): duce fluxul direct într-o fază, dacă un telefon cedează în fața juriului. Folosește aceleași reguli. */
export async function auto(to: string) {
  const s = b();
  const order = ["joined", "ideas", "campaign", "sent", "accepted", "approved", "duel"];
  const target = order.indexOf(to);
  if (target < 0) fail(`Faza necunoscută: ${to}. Faze: ${order.join(", ")}.`);
  if (target >= 0 && !s.joined) join();
  if (target >= 1 && !s.ideas) await ideas("");
  if (target >= 2 && !s.campaign) createCampaign("", 0);
  if (target >= 3) { const c = s.campaign!; if (total(c) > c.budget) terms("paid", "B"); if (c.status === "draft") send(); }
  if (target >= 4) for (const id of Object.keys(s.invites)) if (s.invites[id] !== "acceptata") accept(id);
  if (target >= 5) for (const r of ROLES) if (!s.campaign!.approvals[r]) approve(r);
  if (target >= 6 && !s.duel) startDuel(25); // ca butonul din Operator (raportul lui Fable)
  note(s, "Operator", `planul B: fluxul dus direct la faza „${to}”`);
  bump(s);
}

const SIM_LINES = ["și vara asta e a noastră", "refrenul ăsta nu se mai oprește", "pe plajă, toată lumea cântă", "încă o dată, mai tare!", "vara în 15 secunde, eu termin în 3", "cu prietenii, la mare", "ultimele trei secunde sunt ale noastre", "din București până la Constanța"];
const SIM_NAMES = ["Ana", "Mihai", "Ioana", "Vlad", "Bianca", "Radu", "Elena", "Tudor"];
/** Fani SIMULAȚI, doar pentru repetiții și video. Sunt etichetați „simulat” și numărați separat de fanii reali. */
export function simulateFans(count: number) {
  const s = b();
  if (!s.duel || s.duel.status !== "live") fail("Duelul nu e live acum.");
  const n = Math.max(1, Math.min(50, Math.round(Number(count) || 5)));
  const ids = s.castIds;
  for (let i = 0; i < n; i++) {
    const k = (s.fans.length + i) % 97;
    s.fans.unshift({ at: new Date(Date.now() + i).toISOString(), artistId: ids[(k * 7 + i) % ids.length], text: SIM_LINES[k % SIM_LINES.length], by: SIM_NAMES[(k + i) % SIM_NAMES.length], source: "simulat" });
  }
  note(s, "Operator", `${n} continuări simulate adăugate (repetiție)`);
  bump(s);
}

/** Proiecția banilor (EXEMPLU, pentru panoul Global Records și epilog): campanii pe săptămână × taxa FAIMA. */
export function projection(perWeek = 1) {
  const budget = BRANDS[DEFAULT_BRAND].defaults.budget, fee = split(budget).faimaGross, weeks = 52;
  const campaigns = Math.round(perWeek * weeks);
  return {
    label: "exemplu", perWeek, campaigns, budgetPerCampaign: budget, faimaFeePerCampaign: fee,
    faimaGrossYear: campaigns * fee, administeredYear: campaigns * (budget - fee), fansPaid: 0,
    pilot: { days: 30, briefs: 3, faimaGross: 3 * fee },
    note: MONEY_NOTE,
  };
}

// ---------------- Duelul, calculat la fiecare citire ----------------
/** Progresul duelului (0–1) după timpul scurs. */
function duelProgress(s: Beta) {
  const d = s.duel!;
  return Math.max(0, Math.min(1, (Math.min(Date.now(), d.endsAt) - d.startedAt) / (d.endsAt - d.startedAt)));
}

/**
 * Duelul beta = CURSA DIN DEMO-UL CÂȘTIGĂTOR (decizia omului, 00:10): artiștii postează pe TikTok, Instagram și YouTube,
 * iar engagement-ul de pe platforme decide. Fanii NU folosesc aplicația noastră: ei se uită și continuă refrenul pe platforme.
 * Cadrele vin din duel() (ritmul observat → vizualizări estimate; engagement și continuări simulate), jucate pe durata duelului.
 */
function duelRows(s: Beta) {
  const c = cast();
  const frames = demoDuel(c).frames;
  const f = duelProgress(s);
  const k = Math.min(frames.length - 1, Math.floor(f * (frames.length - 1) + 1e-9));
  const frame = frames[k];
  return frame.rows.map((r) => {
    const a = c[r.id];
    // Împărțirea pe platforme (estimat): TikTok 55%, Instagram Reels 30%, YouTube Shorts 15%.
    const tiktok = Math.round(r.views * 0.55), instagram = Math.round(r.views * 0.3);
    const platforms = { tiktok, instagram, youtube: r.views - tiktok - instagram };
    const real = s.fans.filter((x) => x.artistId === r.id && x.source !== "simulat").length;

    return { id: r.id, name: r.name, thumbnail: a?.thumbnail ?? null, score: r.score, views: r.views, platforms,
      engagement: r.engagement, continuations: r.continuations, realFans: real, rank: 0 };
  }).sort((x, y) => y.score - x.score).map((r, i) => ({ ...r, rank: i + 1 }));
}

/** Fluxul live al duelului: ce s-a întâmplat pe platforme până acum (din cursa demo-ului), cele mai noi primele. */
function duelFeed(s: Beta) {
  const c = cast();
  const dd = demoDuel(c);
  const k = Math.min(dd.frames.length - 1, Math.floor(duelProgress(s) * (dd.frames.length - 1) + 1e-9));
  return dd.feed.filter(e => dd.frames.findIndex(frame => frame.at === e.at) <= k).reverse().map((e) => ({ at: e.at, artistId: e.artistId, name: e.name, text: e.text, by: "pe platforme", source: e.label }));
}

const fmt = (n: number) => n.toLocaleString("ro-RO");

// ---------------- Starea completă (GET) ----------------
export async function view(origin: string) {
  const s = b();
  if (s.duel?.status === "live" && Date.now() >= s.duel.endsAt) finishDuel();
  const c = cast();
  const [brandApp, artistApps] = await Promise.all([appFor(s), getArtistApps(c)]);
  const br = brandOf(s);
  const radar = getState().radar;
  const camp = s.campaign;
  const t = camp ? total(camp) : 0;
  return {
    rev: s.rev,
    phase: s.phase,
    label: DEMO_LABEL,
    urls: { fan: `${origin}/beta/fan`, brand: `${origin}/beta/brand`, artist: `${origin}/beta/artist/mara`, duel: `${origin}/beta/duel`, label: `${origin}/beta/label` },
    brand: { id: br.id, name: br.name, initials: br.initials, logo: br.logo, color: br.color, role: br.role, prize: br.defaults.prize, joined: s.joined, app: brandApp, wishlist: s.wishlist[br.id] ?? [] },
    brands: [...Object.values(BRANDS), ...Object.values(s.customBrands)].map((x) => ({ id: x.id, name: x.name, initials: x.initials, logo: x.logo, color: x.color, role: x.role, prize: x.defaults.prize, budget: x.defaults.budget, active: x.id === s.brandId })),
    campaigns: campaignsView(s),
    artists: Object.entries(c).map(([id, a]) => ({ id, name: a.name, thumbnail: a.thumbnail, viewsPerHour: a.viewsPerHour, app: artistApps[id] ?? ruleApp(id, a.name), season: s.season[id], invite: s.invites[id] })),
    ideas: s.ideas,
    campaign: camp && {
      idea: camp.idea, budget: camp.budget, usage: camp.usage, track: camp.track, total: t, overBudget: t > camp.budget,
      solutions: solutions(camp),
      note: t > camp.budget ? `Cu înregistrarea A depășiți plafonul cu ${fmt(t - camp.budget)} €. FAIMA vă propune ${solutions(camp).length} soluții.` : camp.usage === "paid" ? (camp.track === "B" ? "Înregistrarea B: drepturile pentru reclama plătită sunt incluse." : `Înregistrarea A și reclama plătită, în bugetul mărit la ${fmt(camp.budget)} €.`) : "Postare organică, în buget.",
      version: camp.version, approvals: camp.approvals, status: camp.status,
    },
    duel: s.duel && {
      status: s.duel.status, startedAt: new Date(s.duel.startedAt).toISOString(), endsAt: new Date(s.duel.endsAt).toISOString(),
      secondsLeft: Math.max(0, Math.ceil((s.duel.endsAt - Date.now()) / 1000)), formula: BETA_FORMULA,
      rows: duelRows(s),
      feed: [...s.fans.slice(0, 10).map((x) => ({ at: x.at, artistId: x.artistId, name: c[x.artistId]?.name ?? x.artistId, text: x.text, by: x.by, source: x.source ?? "fan" })), ...duelFeed(s)].slice(0, 30),
      hour: (() => { const fr = demoDuel(c).frames; return fr[Math.min(fr.length - 1, Math.floor(duelProgress(s) * (fr.length - 1) + 1e-9))].at; })(),
      fans: s.fans.filter((x) => x.source !== "simulat").length, simulatedFans: s.fans.filter((x) => x.source === "simulat").length, winner: s.duel.winner,
    },
    money: { ...split(camp?.budget ?? br.defaults.budget), fansPaid: 0, label: "exemplu", note: MONEY_NOTE, percents: MONEY_SPLIT, platform: { campaigns: s.history.length, faimaGross: s.history.reduce((a, h) => a + Math.round(100 * split(h.budget).faimaGross), 0) / 100 } },
    history: s.history.map(h => ({...h,fee:split(h.budget).faimaGross})),
    orders: s.orders,
    radar: radar ? { readings: radar.readings, channels: radar.channels, from: radar.from, to: radar.to, entries: radar.entries, roster: radar.roster ?? radar.entries } : null,
    roster: Object.entries(roster()).map(([id, a]) => ({ id, name: a.name, thumbnail: a.thumbnail, viewsPerHour: a.viewsPerHour, app: ruleApp(id, a.name), season: s.season[id] ?? null, inCampaign: s.castIds.includes(id) })).sort((x, y) => (x.season?.rank ?? 99) - (y.season?.rank ?? 99)),
    activity: s.log.slice(0, 40),
    projection: projection(1),
    // Finalul poveștii din demo-ul câștigător: Gala FAIMA (trofeele sezonului) și epilogul (banii zilnici, 365 de zile, ce urmează).
    gala: (() => {
      const top = Object.entries(s.season).sort((x, y) => y[1].points - x[1].points)[0];
      const all = roster();
      return {
        title: "Gala FAIMA", when: "la finalul sezonului (propunere)",
        what: "Finala sezonului: cei mai buni artiști ai anului primesc trofeele pe scenă, în fața brandurilor și a fanilor.",
        trophies: ["Artistul anului FAIMA", "Duelul anului", "Engagementul anului", "Comunitatea anului", "Brandul anului"],
        awards: galaAwards(s),
        leader: top ? { id: top[0], name: all[top[0]]?.name ?? top[0], points: top[1].points, thumbnail: all[top[0]]?.thumbnail ?? null } : null,
        everyoneWins: [
          { who: "Platformele", get: "primesc engagement zilnic" },
          { who: "Artiștii", get: "primesc bani, contracte și trofee" },
          { who: "Brandurile", get: "primesc engagement real și revin la câștigători" },
          { who: "Fanii", get: "urmăresc și continuă gratuit, pe platforme" },
        ],
        label: "simulat",
      };
    })(),
    epilogue: { ...EPILOGUE, money: {
      ...EPILOGUE.money,
      streams: EPILOGUE.money.streams.map((item, i) => i ? item : { ...item, value: `${fmt(projection().faimaFeePerCampaign)} € brut din ${fmt(projection().budgetPerCampaign)} €` }),
      math: EPILOGUE.money.math.map((item, i) => ({...item, value: i ? `${fmt(projection().faimaGrossYear)} € brut pe an` : `${fmt(projection().pilot.faimaGross)} € brut`})),
    } },
  };
}
