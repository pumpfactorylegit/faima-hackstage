// Montajul final: când ambele bare ating pragul, talentele publică reacția comună și montajul cu cele mai bune
// contribuții ale fanilor (FAIMA-Master). Aici le alegem: acceptate, verificate de AI, cu descriere, echilibrate pe direcții.
import type { Contribution, Launch } from "./types";

const MAX = 6;

function score(c: Contribution): number {
  return (c.judge?.source === "ai" && c.judge.ok ? 3 : 0) + (c.note ? 2 : 0) + (c.fanName.startsWith("fan_simulat_") ? 0 : 2);
}

export function selectMontage(launch: Launch): string[] {
  const ok = launch.contributions.filter((c) => c.status === "acceptat");
  const groups = ["RO_IT", "IT_RO", "local"].map((d) =>
    ok.filter((c) => c.direction === d).sort((a, b) => score(b) - score(a) || a.createdAt.localeCompare(b.createdAt)),
  );
  // Pe rând din fiecare direcție, ca ambele lumi să fie în montaj; un fan apare o singură dată.
  const out: Contribution[] = [];
  const seen = new Set<string>();
  for (let i = 0; out.length < MAX && groups.some((g) => i < g.length); i++) {
    for (const g of groups) {
      const c = g[i];
      if (c && !seen.has(c.fanName) && out.length < MAX) { out.push(c); seen.add(c.fanName); }
    }
  }
  // Selecția e echilibrată pe direcții; ordinea de afișare pune întâi contribuțiile cele mai bune (reale, verificate, cu descriere).
  return out.sort((a, b) => score(b) - score(a)).map((c) => c.id);
}
