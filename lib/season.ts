// Sezonul FAIMA: 365 de zile, în fiecare zi o lansare între țări. Calendarul de aici e un exemplu (simulat).
import type { Season, SeasonItem } from "./types";

export const SEASON_START = "2026-12-13"; // finala e pe 13 dec: azi = ziua 1, ca la prejurizare

const PLAN: Omit<SeasonItem, "provenance">[] = [
  { day: 1, title: "Nova: România ↔ Italia", note: "releul de azi" },
  { day: 2, title: "Lansarea pentru Spania, etapa 1 în România", note: "brief deschis în Bursă" },
  { day: 3, title: "Italia → România", note: "un creator italian intră în România" },
  { day: 5, title: "Republica Moldova, etapa 1 în România", note: "aceeași limbă, apoi internațional" },
  { day: 7, title: "Revanșa Nova", note: "propusă de Radar" },
  { day: 14, title: "Germania, etapa 1 în România", note: "diaspora ca punct de plecare" },
  { day: 30, title: "Cupa lunii", note: "câștigătorii releelor se întâlnesc" },
];

export function seasonDay(now = new Date()): number {
  const [y, m, d] = SEASON_START.split("-").map(Number);
  const start = new Date(y, m - 1, d).getTime();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.min(365, Math.max(1, Math.floor((today - start) / 86400000) + 1));
}

/** Ofertele confirmate în Bursă intră în sezon din ziua următoare, în ordinea confirmării (bucla ecosistemului). */
export function buildSeason(now = new Date(), confirmed: { title: string }[] = [], todayLaunch?: { title: string; note: string }): Season {
  const day = seasonDay(now);
  const fromBursa = confirmed.map((o, i) => ({ day: Math.min(365, day + 1 + i), title: o.title, note: "confirmată în Bursă" }));
  const taken = new Set(fromBursa.map((x) => x.day));
  const items = [...fromBursa, ...PLAN.filter((p) => !taken.has(p.day))]
    .sort((a, b) => a.day - b.day)
    .map((p) => ({ ...p, provenance: "simulat" as const }));
  const today = todayLaunch
    ? { day, title: todayLaunch.title, note: todayLaunch.note, provenance: "simulat" as const }
    : items.find((i) => i.day === day) ?? { day, title: "Lansarea zilei", note: "din Bursă", provenance: "simulat" as const };
  return {
    start: SEASON_START,
    day,
    total: 365,
    today,
    upcoming: items.filter((i) => i.day > day).slice(0, 4),
    anchors: [
      { label: "Beach, Please!", note: "5 zile pe an", days: 5 },
      { label: "NIBIRU", note: "74 de zile", days: 74 },
      { label: "FAIMA", note: "în fiecare zi", days: 365 },
      { label: "Gala FAIMA", note: "decembrie, în România (propunere)" },
    ],
  };
}
