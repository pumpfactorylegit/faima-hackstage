// Datele de pornire pentru demo. Tot ce e aici e FICTIV și marcat ca atare,
// în afară de Radar, care vine din date publice reale (data/radar.real.json).
import type { Brand, FaimaState, Launch, Talent } from "./types";
import { proposeTeam, recompute } from "./logic";
import { buildSeason } from "./season";
import { SEED_MEMORY } from "./memory";

export const brands: Brand[] = [
  { id: "nova", name: "Nova", product: "căști", fictional: true },
];

// Onorariile sunt exemple de buget, nu cotații ale unor persoane reale.
export const talents: Talent[] = [
  { id: "mara", name: "Mara", role: "artist", market: "RO", real: false, available: true, fee: 6000,
    strengths: ["are o piesă nouă cu un refren ușor de continuat", "caută o primă apariție în Italia"] },
  { id: "sonia", name: "Sonia", role: "artist", market: "RO", real: false, available: true, fee: 6000,
    strengths: ["are o versiune acustică gata de lansare"] },
  { id: "vlad", name: "Vlad", role: "streamer", market: "RO", real: false, available: true, fee: 6000,
    strengths: ["transformă un sunet într-o provocare de joc", "comunitate activă seara"] },
  { id: "tudor", name: "Tudor", role: "streamer", market: "RO", real: false, available: true, fee: 6000,
    strengths: ["format de reacții live"] },
  { id: "lia", name: "Lia", role: "youtuber", market: "RO", real: false, available: true, fee: 6000,
    strengths: ["filmează orașul ca personaj", "știe să dezvăluie sursa unui sunet"] },
  { id: "matei", name: "Matei", role: "youtuber", market: "RO", real: false, available: true, fee: 6000,
    strengths: ["shorts rapide, montaj pe ritm"] },
  { id: "elia", name: "Elia", role: "creator", market: "IT", real: false, available: true, fee: 6000,
    strengths: ["serie video despre Milano", "caută o coloană sonoră originală", "vrea un episod despre București"] },
  { id: "marco", name: "Marco", role: "creator", market: "IT", real: false, available: true, fee: 7000,
    strengths: ["creator din Torino, public mai mare, onorariu mai mare"] },
];

export const CAP = 50000;

export function initialLaunch(): Launch {
  const base: Launch = {
    id: "nova-1",
    brandId: "nova",
    title: "Nova: Dă mai departe energia",
    markets: ["RO", "IT"],
    cap: CAP,
    usage: "organic",
    track: "A",
    status: "propunere",
    stage: 3, // Nova e exemplul podului (etapa 3)
    target: "Italia",
    version: 1,
    team: [],
    teamNote: "",
    teamNoteSource: "reguli",
    requiredApprovals: ["brand", "manager_ro", "partener_it", "titular_drepturi"],
    approvals: { brand: null, manager_ro: null, partener_it: null, titular_drepturi: null },
    budget: [],
    total: 0,
    withinCap: true,
    blockers: [],
    pitches: [],
    contributions: [],
    relay: { thresholds: { RO_IT: 10, IT_RO: 10 }, counts: { RO_IT: 0, IT_RO: 0, local: 0 }, unlocked: false },
    provenance: "simulat",
  };
  const withTeam = proposeTeam(base, talents, []);
  return recompute(withTeam, talents);
}

export function initialState(): FaimaState {
  return {
    season: buildSeason(),
    brands,
    talents,
    launches: [initialLaunch()],
    offers: [
      {
        id: "cerere-1",
        fromLaunchId: null,
        title: "Brief deschis: un brand de băuturi caută o lansare în România",
        hypothesis: "Cerere finanțată, exemplu",
        team: [],
        cost: 40000,
        state: "cerere",
        provenance: "simulat",
      },
    ],
    radar: null,
    club: [],
    memory: [...SEED_MEMORY],
    updatedAt: new Date().toISOString(),
  };
}
