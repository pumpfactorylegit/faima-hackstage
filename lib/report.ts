// Raportul lansării: doar cifre calculate din state și din Radarul real, fiecare cu etichetă, sursă și definiție.
// Nu inventăm audiențe. Ce e estimat spune explicit presupunerea.
import type { FaimaState, Launch, LaunchReport, ReportMetric } from "./types";
import { recommendNext } from "./logic";
import { launchMoney } from "./money";

const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : 0);

export function buildReport(launch: Launch, state: FaimaState): LaunchReport {
  const c = launch.contributions;
  const accepted = c.filter((x) => x.status === "acceptat");
  const cross = accepted.filter((x) => x.direction !== "local");
  const judged = c.filter((x) => x.judge);
  const judgedAi = judged.filter((x) => x.judge?.source === "ai");
  const rejectedByJudge = judged.filter((x) => x.judge && !x.judge.ok);
  const r = launch.relay;
  const approved = launch.requiredApprovals.filter((w) => launch.approvals[w] === launch.version).length;
  const sim = "state-ul demo-ului (fani fictivi și contribuții simulate)";

  const relay: ReportMetric[] = [
    { key: "ro_it", label: "Contribuții RO → IT", value: r.counts.RO_IT, unit: `/ ${r.thresholds.RO_IT}`, provenance: "simulat", source: sim, definition: "Fani din Italia care continuă materialul românesc, acceptate." },
    { key: "it_ro", label: "Contribuții IT → RO", value: r.counts.IT_RO, unit: `/ ${r.thresholds.IT_RO}`, provenance: "simulat", source: sim, definition: "Fani din România care continuă materialul italian, acceptate." },
    { key: "final", label: "Finalul comun", value: r.unlocked ? "deblocat" : "blocat", provenance: "simulat", source: sim, definition: "Se deblochează doar când ambele bare ating pragul. Pragurile nu se schimbă pe ascuns." },
    { key: "cross_share", label: "Contribuții încrucișate", value: pct(cross.length, accepted.length), unit: "%", provenance: "simulat", source: sim, definition: "Din contribuțiile acceptate, câte continuă materialul celeilalte țări." },
  ];

  const quality: ReportMetric[] = [
    { key: "received", label: "Contribuții primite", value: c.length, provenance: "simulat", source: sim, definition: "Toate trimiterile, acceptate și respinse." },
    { key: "acceptance", label: "Rata de acceptare", value: pct(accepted.length, c.length), unit: "%", provenance: "simulat", source: sim, definition: "Acceptate / primite. Respinse: link greșit, cont dublu sau în afara temei." },
    { key: "judged_ai", label: "Verificate de arbitrul AI", value: judgedAi.length, unit: `din ${judged.length}`, provenance: "simulat", source: "lib/arbiter.ts (Gemini; fără cheie, reguli)", definition: "Contribuții cu descriere, verificate pe temă de AI." },
    { key: "rejected_judge", label: "Respinse ca în afara temei", value: rejectedByJudge.length, provenance: "simulat", source: "lib/arbiter.ts", definition: "Spam, bani, deepfake sau fără legătură cu tema." },
    { key: "seconds", label: "Conținut nou creat de fani", value: accepted.length * 15, unit: "secunde", provenance: "estimat", source: "contribuții acceptate × 15 s", definition: "Presupunem 15 secunde pe continuare (formatul releului). Nu e o măsurătoare." },
  ];

  const budget: ReportMetric[] = [
    { key: "total", label: "Bugetul lansării", value: launch.total, unit: "€", provenance: "exemplu", source: "lib/logic.ts (computeBudget)", definition: `Onorarii de bază și producție, exemplu. Plafon: ${launch.cap} €.` },
    { key: "within_cap", label: "În plafon", value: launch.withinCap ? "da" : "nu", provenance: "exemplu", source: "lib/logic.ts", definition: "Totalul față de plafonul brandului." },
    { key: "approvals", label: "Aprobări pentru versiunea curentă", value: approved, unit: `din ${launch.requiredApprovals.length}`, provenance: "simulat", source: sim, definition: "Orice schimbare de condiții creează o versiune nouă și golește aprobările." },
  ];

  const rd = state.radar;
  const top = rd?.entries[0];
  const radar: ReportMetric[] = rd
    ? [
        { key: "channels", label: "Canale Global Records urmărite", value: rd.channels, provenance: "observat", source: rd.source, definition: rd.selection },
        { key: "readings", label: "Citiri ale Radarului", value: rd.readings, provenance: "observat", source: rd.source, definition: `De la ${rd.from} la ${rd.to}.` },
        ...(top
          ? [{ key: "top_pace", label: `Cel mai rapid ritm: ${top.artist}`, value: top.viewsPerHour, unit: "vizualizări / oră", provenance: "observat" as const, source: rd.source, definition: `${rd.limit}` }]
          : []),
      ]
    : [];

  const m = launchMoney(launch, state);
  const ex = "lib/logic.ts (bugetul lansării)";
  const money: ReportMetric[] = m.toNegotiate
    ? [{ key: "budget_tbd", label: "Bugetul", value: "de stabilit", provenance: "exemplu", source: "Bursa", definition: "Lansare nouă: bugetul se stabilește în negociere." }]
    : [
        { key: "brand_pays", label: "Brandul plătește", value: m.total, unit: "€", provenance: "exemplu", source: ex, definition: "Totalul lansării." },
        { key: "to_talents", label: "Către talente, prin contractele lor", value: m.toTalents, unit: "€", provenance: "exemplu", source: ex, definition: "Onorariile trec prin casa de discuri, manager sau agenție, fără nicio cotă în plus." },
        { key: "to_communities", label: "Recompense pentru comunități", value: m.toCommunities, unit: "€", provenance: "exemplu", source: ex, definition: "Recompensele comunităților și finalul comun. Fanii nu plătesc niciodată." },
        { key: "faima_fee", label: "Taxa FAIMA (venit brut)", value: m.faimaFee, unit: "€", provenance: "exemplu", source: ex, definition: "Venit brut, nu profit: din ea se plătesc coordonarea, verificarea, suportul și infrastructura." },
        ...(m.toRightsHolder ? [{ key: "to_rights", label: "Extinderea drepturilor", value: m.toRightsHolder, unit: "€", provenance: "exemplu" as const, source: ex, definition: "Reclamă plătită: către titularul drepturilor." }] : []),
      ];
  const rec = recommendNext(launch, state.talents);
  const highlights = cross
    .filter((x) => x.note)
    .slice(-3)
    .reverse()
    .map((x) => ({ fanName: x.fanName, direction: x.direction as "RO_IT" | "IT_RO", note: x.note!, judge: x.judge?.source ?? null }));

  return {
    launchId: launch.id,
    title: launch.title,
    version: launch.version,
    status: launch.status,
    generatedAt: new Date().toISOString(),
    relay,
    quality,
    budget,
    radar,
    money,
    next: { title: rec.title, hypothesis: rec.hypothesis, provenance: "simulat" },
    highlights,
  };
}
