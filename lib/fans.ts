// Fanul care revine: seria de zile din sezonul de 365 de zile. Engagement-ul zilnic, ca logică măsurabilă.
// Pseudonimul ține locul contului (o contribuție acceptată pe cont, pe campanie). Totul e simulat (fani fictivi).
import type { FaimaState } from "./types";

export interface FanStats {
  name: string;
  /** Zilele din sezon în care a avut o contribuție acceptată. */
  days: number[];
  /** Zile la rând, până la ultima lui zi activă. */
  streak: number;
  /** Seria e vie dacă ultima zi activă e azi sau ieri. */
  alive: boolean;
  accepted: number;
  total: number;
  launches: number;
  lastDay: number | null;
  /** Lansări al căror final l-a ajutat să se deblocheze (avea o contribuție acceptată). „Fanii care au construit cele mai multe finaluri.” */
  finalsBuilt: number;
  /** Lansările în al căror montaj final a intrat. */
  inMontage: string[];
}

/** De ce revine fanul, în cuvintele din FAIMA-Master. */
export const FAN_WHY = [
  "Răspunzi talentului tău: varianta simplă, să-l continui pe el, e mereu deschisă.",
  "Poți fi ales în montajul final, pe care talentele îl publică.",
  "Deblochezi reacția comună: fără contribuția comunității, finalul nu vine.",
  "Nu plătești nimic și nu ai nevoie de cont FAIMA.",
];

export function fanStats(s: FaimaState, name: string): FanStats {
  const mine = s.launches.flatMap((l) => l.contributions.filter((c) => c.fanName === name).map((c) => ({ c, l: l.id })));
  const ok = mine.filter((x) => x.c.status === "acceptat");
  const days = [...new Set(ok.map((x) => x.c.day ?? 1))].sort((a, b) => a - b);
  let streak = 0;
  if (days.length) {
    streak = 1;
    for (let i = days.length - 1; i > 0 && days[i] - days[i - 1] === 1; i--) streak++;
  }
  const lastDay = days.length ? days[days.length - 1] : null;
  const okLaunches = new Set(ok.map((x) => x.l));
  const finalsBuilt = s.launches.filter((l) => okLaunches.has(l.id) && (l.relay.unlocked || ((l.stage ?? 3) === 1 && l.status === "incheiata"))).length;
  const inMontage = s.launches.filter((l) => l.montage?.contributionIds.some((id) => l.contributions.find((c) => c.id === id)?.fanName === name)).map((l) => l.title);
  return {
    name,
    days,
    streak,
    alive: lastDay !== null && s.season.day - lastDay <= 1,
    accepted: ok.length,
    total: mine.length,
    launches: okLaunches.size,
    lastDay,
    finalsBuilt,
    inMontage,
  };
}

/** Ce poate continua fanul azi: lansarea zilei și talentele ei. */
export function todayFor(s: FaimaState): { launchId: string; title: string; talents: string[]; stage: number } | null {
  const l = (s.activeLaunchId && s.launches.find((x) => x.id === s.activeLaunchId)) || s.launches.find((x) => x.status !== "incheiata");
  if (!l) return null;
  return { launchId: l.id, title: l.title, stage: l.stage ?? 3, talents: l.team.map((t) => s.talents.find((x) => x.id === t.talentId)?.name).filter((x): x is string => Boolean(x)) };
}

/** „Fanii care au construit cele mai multe finaluri” (Gala, FAIMA-Master): finaluri, apoi montaj, apoi seria. Nu e un clasament general. */
export function fanBoard(s: FaimaState, limit = 10): FanStats[] {
  const names = new Set(s.launches.flatMap((l) => l.contributions.map((c) => c.fanName)).filter((n) => !n.startsWith("fan_simulat_")));
  return [...names].map((n) => fanStats(s, n)).filter((f) => f.accepted > 0).sort((a, b) => b.finalsBuilt - a.finalsBuilt || b.inMontage.length - a.inMontage.length || b.streak - a.streak || b.accepted - a.accepted).slice(0, limit);
}
