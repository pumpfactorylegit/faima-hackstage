import { getState, touch } from "@/lib/store";
import { nextOfferState } from "@/lib/logic";
import { clubTeam } from "@/lib/club";

// Mută o ofertă la starea următoare: cerere → propunere → lansare confirmată. Fără sărituri.
// O cerere trece în „propunere” cu echipa pe etape (România întâi; partenerul din țara-țintă e pentru etapa 2).
export async function POST(_req: Request, ctx: { params: Promise<{ oid: string }> }) {
  const { oid } = await ctx.params;
  const state = getState();
  const offer = state.offers.find((o) => o.id === oid);
  if (!offer) return Response.json({ error: "Oferta nu există." }, { status: 404 });
  const next = nextOfferState(offer.state);
  if (!next) return Response.json({ error: "Oferta e deja confirmată." }, { status: 400 });
  // Cererile (fără lansare de origine) își compun echipa pe etape. Partenerul local nu e obligatoriu (decizia din BRAIN.md).
  // Echipa se propune la trecerea în „propunere”. La confirmare rămâne cea văzută de manager (nu se recalculează în tăcere).
  if (offer.fromLaunchId === null && (next === "propunere" || offer.team.length === 0)) {
    const t = clubTeam(state, offer);
    offer.team = t.team;
    offer.hypothesis = t.hypothesis;
  }
  offer.state = next;
  touch();
  return Response.json(offer);
}
