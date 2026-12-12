// Memoria colaborărilor: ce a mers, cu cine și cât de bine. „Ce e greu de copiat” din FAIMA-Master:
// relațiile și memoria colaborărilor, lansare de lansare. Radarul și Bursa aleg echipa următoare după ea.
// Pentru România întâi (decizia din BRAIN.md). Totul e simulat (talente fictive); fără prețuri pe oameni.
import type { CollabRecord, FaimaState, Launch, Talent } from "./types";

/** Istoricul de dinainte de sezon (fictiv, simulat), ca memoria să aibă din ce învăța din prima zi. */
export const SEED_MEMORY: CollabRecord[] = [
  { launchId: "istoric-1", title: "Vara la oraș (brand fictiv de răcoritoare)", brand: "Brand fictiv", day: -40, stage: 1,
    team: [{ talentId: "sonia", accepted: true }, { talentId: "tudor", accepted: true }, { talentId: "lia", accepted: true }],
    refused: [], contributions: { accepted: 34, rejected: 6, aiChecked: 31 }, byTalent: { sonia: 19, tudor: 9, lia: 6 }, versions: 2, provenance: "simulat" },
  { launchId: "istoric-2", title: "Seara de gaming (brand fictiv de periferice)", brand: "Brand fictiv", day: -25, stage: 1,
    team: [{ talentId: "vlad", accepted: true }, { talentId: "matei", accepted: true }, { talentId: "mara", accepted: true }],
    refused: ["tudor"], contributions: { accepted: 41, rejected: 9, aiChecked: 38 }, byTalent: { vlad: 21, matei: 12, mara: 8 }, versions: 3, provenance: "simulat" },
  { launchId: "istoric-3", title: "Acustic în București (brand fictiv de cafea)", brand: "Brand fictiv", day: -12, stage: 1,
    team: [{ talentId: "sonia", accepted: true }, { talentId: "tudor", accepted: true }],
    refused: [], contributions: { accepted: 28, rejected: 3, aiChecked: 27 }, byTalent: { sonia: 17, tudor: 11 }, versions: 1, provenance: "simulat" },
];

/** O lansare încheiată devine o amintire. */
export function recordOf(launch: Launch, s: FaimaState): CollabRecord {
  const team = launch.team.filter((t) => t.talentId).map((t) => ({ talentId: t.talentId!, accepted: launch.invites?.[t.talentId!]?.status === "acceptata" }));
  const refused = Object.values(launch.invites ?? {}).filter((i) => i.status === "refuzata").map((i) => i.talentId);
  const acc = launch.contributions.filter((c) => c.status === "acceptat");
  const byTalent: Record<string, number> = {};
  for (const c of acc) byTalent[c.continuesTalentId] = (byTalent[c.continuesTalentId] ?? 0) + 1;
  return {
    launchId: launch.id,
    title: launch.title,
    brand: s.brands.find((b) => b.id === launch.brandId)?.name ?? "brand fictiv",
    day: s.season.day,
    stage: launch.stage ?? 3,
    team,
    refused,
    contributions: { accepted: acc.length, rejected: launch.contributions.length - acc.length, aiChecked: launch.contributions.filter((c) => c.judge?.source === "ai").length },
    byTalent,
    versions: launch.version,
    provenance: "simulat",
  };
}

export interface TalentMemory {
  talentId: string;
  name: string;
  launches: number;
  /** Oferte acceptate din câte a primit. */
  acceptedOffers: number;
  offers: number;
  /** Contribuții acceptate care i-au continuat materialul. */
  continuations: number;
  /** Rata de acceptare a contribuțiilor din lansările lui. */
  quality: number;
}

export interface DuoMemory {
  a: string;
  b: string;
  names: string;
  together: number;
  continuations: number;
  quality: number;
}

const rate = (r: CollabRecord) => r.contributions.accepted / Math.max(1, r.contributions.accepted + r.contributions.rejected);

export function talentMemory(s: FaimaState): TalentMemory[] {
  const mem = s.memory ?? [];
  return s.talents.map((t) => {
    const mine = mem.filter((r) => r.team.some((x) => x.talentId === t.id) || r.refused.includes(t.id));
    const inTeam = mem.filter((r) => r.team.some((x) => x.talentId === t.id));
    const offers = mine.length;
    const acceptedOffers = mem.filter((r) => r.team.some((x) => x.talentId === t.id && x.accepted)).length;
    return {
      talentId: t.id,
      name: t.name,
      launches: inTeam.length,
      acceptedOffers,
      offers,
      continuations: inTeam.reduce((n, r) => n + (r.byTalent[t.id] ?? 0), 0),
      quality: inTeam.length ? Math.round((inTeam.reduce((n, r) => n + rate(r), 0) / inTeam.length) * 100) : 0,
    };
  });
}

export function duoMemory(s: FaimaState): DuoMemory[] {
  const mem = s.memory ?? [];
  const name = (id: string) => s.talents.find((t) => t.id === id)?.name ?? id;
  const pairs = new Map<string, { a: string; b: string; recs: CollabRecord[] }>();
  for (const r of mem) {
    const ids = r.team.map((x) => x.talentId).sort();
    for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
      const k = `${ids[i]}+${ids[j]}`;
      const p = pairs.get(k) ?? { a: ids[i], b: ids[j], recs: [] };
      p.recs.push(r);
      pairs.set(k, p);
    }
  }
  return [...pairs.values()]
    .map((p) => ({
      a: p.a,
      b: p.b,
      names: `${name(p.a)} și ${name(p.b)}`,
      together: p.recs.length,
      continuations: p.recs.reduce((n, r) => n + (r.byTalent[p.a] ?? 0) + (r.byTalent[p.b] ?? 0), 0),
      quality: Math.round((p.recs.reduce((n, r) => n + rate(r), 0) / p.recs.length) * 100),
    }))
    .sort((x, y) => y.together - x.together || y.quality - x.quality || y.continuations - x.continuations);
}

/**
 * Cea mai bună echipă românească liberă, după memorie: perechea artist + creator care a mers cel mai bine împreună.
 * Fără memorie pentru o pereche, cade pe talentele cu cele mai multe continuări. Întoarce și motivul, în cuvinte.
 */
export function bestRomanianTeam(s: FaimaState, busy: Set<string | null>): { artist?: Talent; creator?: Talent; reason: string } {
  const free = s.talents.filter((t) => t.market === "RO" && t.available && !busy.has(t.id));
  const artists = free.filter((t) => t.role === "artist");
  const creators = free.filter((t) => t.role !== "artist");
  const duos = duoMemory(s);
  for (const d of duos) {
    const ar = artists.find((t) => t.id === d.a || t.id === d.b);
    const cr = creators.find((t) => (t.id === d.a || t.id === d.b) && t.id !== ar?.id);
    if (ar && cr) return { artist: ar, creator: cr, reason: `${d.names} au lucrat împreună în ${d.together} lansări, cu ${d.quality}% contribuții acceptate și ${d.continuations} continuări ale materialului lor (memoria FAIMA, simulat).` };
  }
  const tm = new Map(talentMemory(s).map((x) => [x.talentId, x]));
  const byCont = (a: Talent, b: Talent) => (tm.get(b.id)?.continuations ?? 0) - (tm.get(a.id)?.continuations ?? 0);
  const artist = [...artists].sort(byCont)[0];
  const creator = [...creators].sort(byCont)[0];
  return { artist, creator, reason: "Nicio pereche liberă cu istoric comun; aleși după continuările din lansările anterioare." };
}
