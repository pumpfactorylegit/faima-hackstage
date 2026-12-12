// „Ziua următoare”: ce face FAIMA de mâine. Sezonul avansează o zi, iar prima ofertă confirmată în Bursă
// (care n-a pornit încă) devine lansarea zilei. O cerere nouă pornește în etapa 1 (publicul din România);
// o continuare propusă de Radar după Nova rămâne pod (etapa 3). Nova se încheie, raportul ei rămâne.
import type { FaimaState, Launch, Offer, TeamSlot } from "./types";
import { targetCountry, COUNTRY } from "./club";

const SLOT_BY_ROLE: Record<string, TeamSlot["slot"]> = { artist: "artist_ro", streamer: "streamer_ro", youtuber: "youtuber_ro", creator: "youtuber_ro" };

/** Brandul cererii: „Brief deschis: Sola, un brand de ochelari, caută …” sau „… un brand de băuturi caută …”. */
export function brandOf(offer: Offer): { id: string; name: string; product: string } | null {
  const a = offer.title.match(/^Brief deschis:\s*(.+?), un brand de (.+?), caută/);
  if (a) return { id: `b-${offer.id}`, name: a[1], product: a[2] };
  const b = offer.title.match(/^Brief deschis:\s*un brand de (.+?) caută/);
  if (b) return { id: `b-${offer.id}`, name: `Brand de ${b[1]}`, product: b[1] };
  return null;
}

/** Prima ofertă confirmată care n-a pornit încă. */
export function nextOffer(state: FaimaState): Offer | undefined {
  const launched = new Set(state.launches.map((l) => l.fromOfferId).filter(Boolean));
  return state.offers.find((o) => o.state === "confirmata" && !launched.has(o.id));
}

/** Construiește lansarea zilei din ofertă. Nu atinge state-ul. */
export function launchFromOffer(state: FaimaState, offer: Offer): Launch {
  const nova = state.launches[0];
  const fromRadar = offer.fromLaunchId !== null;
  const brand = fromRadar ? state.brands.find((b) => b.id === nova.brandId) : brandOf(offer);
  const country = targetCountry(offer.title);
  const stage: 1 | 3 = 1; // planul pentru juriu: lansarea următoare pornește în România; podul e pentru după
  // Echipa: numele din offer.team („Sonia (artist, RO)”) → talente din roster; cei din Club rămân pentru etapa 2.
  const names = offer.team.filter((t) => !t.includes("din Club")).map((t) => t.split(" (")[0]);
  const team: TeamSlot[] = [];
  for (const n of names) {
    const t = state.talents.find((x) => x.name === n);
    if (!t) continue;
    const slot = t.market === "IT" ? "partner_it" : SLOT_BY_ROLE[t.role] ?? "youtuber_ro";
    if (team.some((s) => s.slot === slot)) continue;
    team.push({ slot, talentId: t.id, reason: t.strengths[0] ?? "" });
  }
  const required = stage === 1 ? ["brand", "manager_ro"] : nova.requiredApprovals;
  const target = country ? COUNTRY[country].ro : undefined;
  const title = fromRadar ? offer.title : `${brand?.name ?? "Brandul"}: etapa 1 în România${target ? `, apoi ${target}` : ""}`;
  return {
    id: `l-${offer.id}`,
    brandId: brand?.id ?? nova.brandId,
    title,
    markets: stage === 1 ? ["RO"] : nova.markets,
    cap: offer.cost,
    usage: "organic",
    track: "A",
    status: "activa",
    stage,
    target,
    fromOfferId: offer.id,
    version: 1,
    team,
    teamNote:
      stage === 1
        ? `Etapa 1: ${title}. Pornește cu publicul din România (${names.join(", ") || "echipa românească"}). ${target ? `În etapa 2 iese în ${target}; ` : ""}podul vine după.`
        : `Lansarea următoare a brandului, propusă de Radar: ${offer.hypothesis}`,
    teamNoteSource: "reguli",
    requiredApprovals: required,
    approvals: Object.fromEntries(required.map((w) => [w, 1])), // confirmată în Bursă = aprobată pentru versiunea 1
    budget: [],
    total: offer.cost,
    withinCap: true,
    blockers: [],
    pitches: [],
    contributions: [],
    relay: { thresholds: { RO_IT: 10, IT_RO: 10 }, counts: { RO_IT: 0, IT_RO: 0, local: 0 }, unlocked: false },
    briefs: {},
    provenance: "simulat",
  };
}
