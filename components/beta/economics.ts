import type { State } from "./session";
type Money = State["money"];
export function shares(m: Money, total = m.total) {
  const fields = {
    toTalents: "Creatori",
    faimaGross: "FAIMA",
    production: "Producție",
    toCommunities: "Comunități",
    prize: "Premiu",
  };
  return (Object.keys(fields) as (keyof typeof fields)[])
    .filter((key) => m.percents[key] > 0)
    .map((key) => ({
      key,
      label: fields[key],
      percent: Math.round(m.percents[key] * 10000) / 100,
      value: total === m.total ? m[key] : Math.round(total * m.percents[key] * 100) / 100,
    }));
}
