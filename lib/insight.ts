// Insight-ul Radarului: o observație scurtă pe datele reale (observat). AI-ul doar formulează; cifrele vin din radar.real.json.
// Se calculează o dată pe citire a Radarului (la ~10 minute), ca să nu chemăm Gemini la fiecare cerere.
import type { Radar } from "./types";
import { gemini } from "./ai";

export interface RadarInsight {
  text: string;
  source: "ai" | "reguli";
  provenance: "observat";
  basedOn: string; // radar.to + versiunea regulilor
  limit: string;
}

type G = typeof globalThis & { __faimaInsight?: RadarInsight };
const g = globalThis as G;

const isOfficial = (title: string) => /official/i.test(title);
const KEY_VERSION = "v5"; // schimbă-l când se schimbă regulile, ca să nu rămână în cache un text vechi
const fmt = (n: number) => n.toLocaleString("ro-RO");

function byRules(r: Radar): string {
  const [a, b] = r.entries;
  if (!a) return "Radarul nu are încă destule citiri.";
  const shorts = r.entries.filter((e) => !isOfficial(e.title)).length;
  return (
    `Cel mai rapid ritm observat: ${a.artist}, ≈${fmt(a.viewsPerHour)} vizualizări pe oră` +
    (b ? `, urmat de ${b.artist} (≈${fmt(b.viewsPerHour)} pe oră).` : ".") +
    ` În selecție sunt ${r.entries.length - shorts} videoclipuri oficiale și ${shorts} clipuri în alt format, din ${r.channels} canale.`
  );
}

export async function radarInsight(r: Radar | null): Promise<RadarInsight | null> {
  if (!r || !r.entries.length) return null;
  const key = `${r.to}|${KEY_VERSION}`;
  if (g.__faimaInsight && g.__faimaInsight.basedOn === key) return g.__faimaInsight;
  const base = { provenance: "observat" as const, basedOn: key, limit: r.limit };
  const facts = {
    sursa: r.source,
    interval: { de_la: r.from, pana_la: r.to, citiri: r.readings, canale: r.channels },
    selectie: r.selection,
    numar_videoclipuri_oficiale: r.entries.filter((e) => isOfficial(e.title)).length,
    numar_alt_format: r.entries.filter((e) => !isOfficial(e.title)).length,
    limita: r.limit,
    clipuri: r.entries.map((e) => ({ artist: e.artist, titlu: e.title.slice(0, 70), format: isOfficial(e.title) ? "videoclip oficial" : "alt format (clip scurt sau postare)", publicat: e.published.slice(0, 10), vizualizari_pe_ora: e.viewsPerHour })),
  };
  const prompt =
    "Ești Radarul FAIMA. Scrie în română 2 propoziții scurte despre ce arată datele de mai jos: cine are cel mai rapid ritm și ce se vede despre formate (videoclip oficial vs alt format; folosește numerele numar_videoclipuri_oficiale și numar_alt_format). " +
    "Folosește DOAR cifrele date. Pune „≈” doar în fața vizualizărilor pe oră, nu în fața numărului de clipuri. Nu inventa cauze, țări, audiențe sau bani. Nu recomanda onorarii și nu promite rezultate. Fără titluri, fără liste.\n" +
    JSON.stringify(facts);
  const text = await gemini(prompt, { temperature: 0.2 });
  const insight: RadarInsight = text && text.length > 30 ? { ...base, text, source: "ai" } : { ...base, text: byRules(r), source: "reguli" };
  // Doar textul AI rămâne în cache: varianta pe reguli e ieftină, iar la următoarea cerere AI-ul poate fi înapoi.
  if (insight.source === "ai") g.__faimaInsight = insight;
  return insight;
}
