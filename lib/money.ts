// Motorul banilor, după FAIMA-Master („Banii”): unde merg banii unei lansări, venitul FAIMA și cum crește.
// Reguli din Master: taxa FAIMA e venit brut, nu profit; raportăm separat bugetele administrate, venitul FAIMA și marja;
// onorariile trec prin contractele talentelor (prin casa de discuri, manager sau agenție), fără nicio cotă în plus;
// fanii nu plătesc niciodată; prima ofertă e per lansare, abonamentul la Club vine când un brand revine.
// Fără calcule de evaluare. Toate sumele sunt exemple.
import type { FaimaState, Launch } from "./types";

export interface LaunchMoney {
  launchId: string;
  title: string;
  brand: string;
  status: Launch["status"];
  /** Ce plătește brandul. */
  total: number;
  /** Onorariile talentelor, împreună, prin contractele lor (casa de discuri, manager sau agenție). */
  toTalents: number;
  /** Extinderea drepturilor (reclamă plătită): către titularul drepturilor. */
  toRightsHolder: number;
  prize: number;
  /** Recompensele comunităților și finalul comun (fanii nu plătesc). */
  toCommunities: number;
  production: number;
  /** Taxa FAIMA pentru serviciu: venit brut, nu profit. */
  faimaFee: number;
  /** Bugetul administrat (tot ce nu e taxa FAIMA). */
  administered: number;
  /** true dacă bugetul e încă „de stabilit în negociere” (lansare nouă din Bursă). */
  toNegotiate: boolean;
  provenance: "exemplu";
}

const sum = (l: Launch, pred: (k: string) => boolean) => l.budget.filter((b) => pred(b.key)).reduce((a, b) => a + b.amount, 0);

export function launchMoney(l: Launch, s: FaimaState): LaunchMoney {
  const faimaFee = sum(l, (k) => k === "faima");
  const total = l.budget.length ? l.total : l.cap;
  return {
    launchId: l.id,
    title: l.title,
    brand: s.brands.find((b) => b.id === l.brandId)?.name ?? "brand fictiv",
    status: l.status,
    total,
    toTalents: sum(l, (k) => k.startsWith("onorariu_")),
    toRightsHolder: sum(l, (k) => k === "extensie_platita"),
    prize: sum(l, (k) => k === "premiu"),
    toCommunities: sum(l, (k) => k === "recompense"),
    production: sum(l, (k) => k === "productie"),
    faimaFee,
    administered: total - faimaFee,
    toNegotiate: l.budget.length === 0,
    provenance: "exemplu",
  };
}

/** O lansare contează la bani doar când e confirmată (sau a pornit / s-a încheiat după confirmare). */
const counts = (l: Launch) =>
  l.status === "confirmata" || l.status === "activa" || (l.status === "incheiata" && l.confirmedVersion === l.version);

export interface MoneySummary {
  provenance: "exemplu";
  launches: LaunchMoney[];
  totals: { confirmedLaunches: number; budgetToNegotiate: number; faimaGross: number; administered: number; toTalents: number; toCommunities: number; fansPaid: 0 };
  /** Brandurile care revin: abonamentul la Club se propune doar acum (Master). */
  returningBrands: { brand: string; launches: number; proposal: string }[];
  rules: string[];
}

export const MONEY_RULES = [
  "Taxa FAIMA e venit brut, nu profit: din ea se plătesc coordonarea, verificarea, suportul și infrastructura.",
  "Raportăm separat bugetele administrate, venitul FAIMA și marja.",
  "Onorariile trec prin contractele talentelor, fără nicio cotă în plus. Banii trec prin casa de discuri, manager sau agenție.",
  "Fanii nu plătesc niciodată.",
  "Prima ofertă e per lansare. Abonamentul la Club vine când un brand revine și are nevoie de lansări repetate.",
  "Nu facem calcule de evaluare înainte de primele lansări reale.",
];

export function moneySummary(s: FaimaState): MoneySummary {
  const launches = s.launches.map((l) => launchMoney(l, s));
  const confirmed = s.launches.filter(counts).map((l) => launchMoney(l, s));
  // În totaluri intră doar lansările cu buget stabilit; cele „de stabilit în negociere” se numără separat.
  const ok = confirmed.filter((m) => !m.toNegotiate);
  // Un brand „revine” când are a doua lansare confirmată sau o ofertă confirmată în Bursă după prima lansare.
  const byBrand = new Map<string, number>();
  for (const l of s.launches.filter(counts)) byBrand.set(l.brandId, (byBrand.get(l.brandId) ?? 0) + 1);
  for (const o of s.offers.filter((o) => o.state === "confirmata" && o.fromLaunchId)) {
    const from = s.launches.find((l) => l.id === o.fromLaunchId);
    const already = s.launches.some((l) => l.fromOfferId === o.id);
    if (from && !already) byBrand.set(from.brandId, (byBrand.get(from.brandId) ?? 0) + 1);
  }
  const returningBrands = [...byBrand.entries()]
    .filter(([, n]) => n >= 2)
    .map(([id, n]) => {
      const brand = s.brands.find((b) => b.id === id)?.name ?? "brand fictiv";
      return { brand, launches: n, proposal: `${brand} revine (${n} lansări): propunem abonamentul la Club, pentru lansări repetate. Prima ofertă a fost per lansare.` };
    });
  return {
    provenance: "exemplu",
    launches,
    totals: {
      confirmedLaunches: confirmed.length,
      budgetToNegotiate: confirmed.length - ok.length,
      faimaGross: ok.reduce((a, m) => a + m.faimaFee, 0),
      administered: ok.reduce((a, m) => a + m.administered, 0),
      toTalents: ok.reduce((a, m) => a + m.toTalents, 0),
      toCommunities: ok.reduce((a, m) => a + m.toCommunities, 0),
      fansPaid: 0,
    },
    returningBrands,
    rules: MONEY_RULES,
  };
}
