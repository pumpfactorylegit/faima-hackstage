// State-ul ținut în memorie pe server (un singur proces, local, pe laptopul de demo).
// Radarul se citește din data/radar.real.json la fiecare cerere, ca să prindă datele noi.
// Lansările și ofertele se salvează în .faima-state.json (în afara zip-ului), ca o repornire a serverului
// în timpul nopții să nu șteargă contribuțiile reale ale juraților. Talentele, brandul, Radarul și sezonul vin mereu din cod.
import fs from "node:fs";
import path from "node:path";
import type { FaimaState, Launch, Radar } from "./types";
import { diffGlobal, diffLaunch, snap, type Draft, type FaimaEvent, type Snap } from "./events";
import { recordOf } from "./memory";
import { selectMontage } from "./montage";
import { initialState } from "./seed";
import { buildSeason } from "./season";

type G = typeof globalThis & { __faima?: FaimaState; __faimaEvents?: FaimaEvent[]; __faimaEventId?: number; __faimaSnap?: Snap; __faimaEpoch?: string };
const g = globalThis as G;

const STATE_FILE = path.join(process.cwd(), ".faima-state.json");

function loadSaved(): FaimaState | null {
  try {
    const saved = JSON.parse(fs.readFileSync(STATE_FILE, "utf8")) as Partial<FaimaState>;
    if (!Array.isArray(saved.launches) || !saved.launches.length || !Array.isArray(saved.offers)) return null;
    const base = initialState();
    return { ...base, launches: saved.launches, offers: saved.offers, club: Array.isArray(saved.club) ? saved.club : [], memory: Array.isArray(saved.memory) ? saved.memory : base.memory, brands: Array.isArray(saved.brands) && saved.brands.length ? saved.brands : base.brands, dayOffset: saved.dayOffset ?? 0, activeLaunchId: saved.activeLaunchId, updatedAt: saved.updatedAt ?? base.updatedAt };
  } catch {
    return null;
  }
}

/** Scrie lansările și ofertele pe disc. Pe un disc read-only (ex. Vercel) nu face nimic. */
export function persist(): void {
  const s = g.__faima;
  if (!s) return;
  try {
    fs.writeFileSync(STATE_FILE, JSON.stringify({ launches: s.launches, offers: s.offers, club: s.club ?? [], memory: s.memory ?? [], brands: s.brands, dayOffset: s.dayOffset ?? 0, activeLaunchId: s.activeLaunchId, updatedAt: s.updatedAt }));
  } catch {
    /* fără disc: state-ul rămâne doar în memorie */
  }
}

// ---------- Jurnalul de evenimente ----------
const MAX_EVENTS = 500;

function push(drafts: Draft[]): void {
  if (!drafts.length) return;
  const at = new Date().toISOString();
  const list = (g.__faimaEvents = g.__faimaEvents ?? []);
  for (const d of drafts) {
    g.__faimaEventId = (g.__faimaEventId ?? 0) + 1;
    list.push({ id: g.__faimaEventId, at, ...d });
  }
  if (list.length > MAX_EVENTS) list.splice(0, list.length - MAX_EVENTS);
}

/** Schimbările globale (Bursa, Club, ziua, lansarea activă) față de ultimul instantaneu. */
function emitGlobal(): void {
  const s = g.__faima;
  if (!s) return;
  const prev = g.__faimaSnap ?? snap(s);
  push(diffGlobal(prev, s));
  g.__faimaSnap = snap(s);
}

/** Evenimentele de la un anumit id încolo. epoch se schimbă la resetare: atunci aplicația o ia de la capăt. */
export function eventsSince(since: number, limit = 100): { epoch: string; lastId: number; events: FaimaEvent[] } {
  getState();
  const list = (g.__faimaEvents ?? []).filter((e) => e.id > since).slice(0, limit);
  return { epoch: g.__faimaEpoch ?? "0", lastId: g.__faimaEventId ?? 0, events: list };
}

/** Marchează o schimbare făcută direct pe state (ex. oferte) și o salvează. */
export function touch(): void {
  const s = getState();
  s.updatedAt = new Date().toISOString();
  emitGlobal();
  persist();
}

/** Titlul din sezon al unei oferte confirmate: pornește în România, apoi țara-țintă (nu pod din prima). */
export function offerSeasonTitle(title: string): string {
  return title
    .replace(/^Brief deschis:\s*(.+?), un brand de (.+?), caută o lansare(?: România ↔|: România, apoi) (.+)$/, "$1 (brand de $2, fictiv): pornește în România, apoi $3")
    .replace(/^Brief deschis:\s*un brand de (.+?) caută o lansare(?: România ↔|: România, apoi) (.+)$/, "Brand de $1 (fictiv): pornește în România, apoi $2");
}

function readRadar(): Radar | null {
  try {
    const p = path.join(process.cwd(), "data", "radar.real.json");
    const r = JSON.parse(fs.readFileSync(p, "utf8")) as Radar;
    // Miniatura oficială a fiecărui videoclip (YouTube), pentru imaginea artistului în Radar.
    r.entries = r.entries.map((e) => ({ ...e, thumbnail: e.thumbnail ?? `https://i.ytimg.com/vi/${e.videoId}/hqdefault.jpg` }));
    if (r.roster) r.roster = r.roster.map((e) => ({ ...e, thumbnail: e.thumbnail ?? `https://i.ytimg.com/vi/${e.videoId}/hqdefault.jpg` }));
    return r;
  } catch {
    return null;
  }
}

export function getState(): FaimaState {
  if (!g.__faima) g.__faima = loadSaved() ?? initialState();
  g.__faima.radar = readRadar();
  // Ziua demo-ului: azi + câte zile a avansat („Ziua următoare”).
  const f = g.__faima;
  const now = new Date(Date.now() + (f.dayOffset ?? 0) * 86_400_000);
  // Lansarea zilei, dacă a pornit una nouă din Bursă (Nova rămâne launches[0] pentru ecranele de scenă).
  const active = f.activeLaunchId ? f.launches.find((l) => l.id === f.activeLaunchId) : undefined;
  const launched = new Set(f.launches.map((l) => l.fromOfferId).filter(Boolean));
  // Ofertele confirmate care încă n-au pornit devin zilele următoare.
  // „Brief deschis: X, un brand de Y, caută o lansare România ↔ Z” → „X (brand de Y, fictiv): pornește în România, apoi Z”.
  const confirmed = f.offers
    .filter((o) => o.state === "confirmata" && !launched.has(o.id))
    .map((o) => ({ title: offerSeasonTitle(o.title) }));
  f.season = buildSeason(now, confirmed, active && active.id !== "nova-1" ? { title: active.title, note: `lansarea zilei, etapa ${active.stage ?? 1}` } : undefined);
  return g.__faima;
}

/** Se schimbă la fiecare resetare a stării (de oriunde vine: /api/reset, /operator, demo). */
export function stateEpoch(): string {
  return g.__faimaEpoch ?? "0";
}

export function resetState(): FaimaState {
  g.__faima = initialState();
  g.__faimaEpoch = Date.now().toString(36);
  g.__faimaSnap = snap(g.__faima);
  g.__faimaEvents = []; // jurnalul pornește curat la fiecare resetare; id-urile continuă să crească
  push([{ kind: "reset", text: "Demo-ul pornește de la capăt." }]);
  persist();
  return getState();
}

export function getLaunch(id: string): Launch | undefined {
  return getState().launches.find((l) => l.id === id);
}

export function saveLaunch(input: Launch): Launch {
  let next = input;
  const s = getState();
  const prev = s.launches.find((l) => l.id === next.id);
  // Montajul final: la deblocarea finalului (pod) sau la încheierea unei lansări de etapa 1.
  const unlockedNow = next.relay.unlocked && !prev?.relay.unlocked;
  const endedStage1 = next.status === "incheiata" && prev?.status !== "incheiata" && (next.stage ?? 3) === 1;
  if ((unlockedNow || endedStage1) && !next.montage) {
    const ids = selectMontage(next);
    if (ids.length) next = { ...next, montage: { contributionIds: ids, at: new Date().toISOString() } };
  }
  push(diffLaunch(prev, next, s));
  // O lansare încheiată intră în memoria colaborărilor (o singură dată).
  if (next.status === "incheiata" && prev?.status !== "incheiata" && !(s.memory ?? []).some((r) => r.launchId === next.id)) {
    s.memory = [...(s.memory ?? []), recordOf(next, s)];
    push([{ launchId: next.id, kind: "memorie_noua", text: `${next.title} intră în memoria FAIMA: cine a acceptat, ce a mers, ce s-a continuat.` }]);
  }
  s.launches = s.launches.map((l) => (l.id === next.id ? next : l));
  emitGlobal();
  s.updatedAt = new Date().toISOString();
  persist();
  return next;
}

/** Ca după o repornire: uită state-ul din memorie și îl reîncarcă de pe disc. */
export function reloadFromDisk(): FaimaState {
  g.__faima = undefined;
  return getState();
}
