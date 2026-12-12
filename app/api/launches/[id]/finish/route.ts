import { getLaunch, getState, saveLaunch } from "@/lib/store";
import { recommendNext } from "@/lib/logic";
import type { Offer } from "@/lib/types";

// Încheie lansarea: Radarul propune continuarea, iar Bursa o primește ca „propunere” (nu ca lansare confirmată).
export async function POST(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const launch = getLaunch(id);
  if (!launch) return Response.json({ error: "Lansarea nu există." }, { status: 404 });
  const state = getState();
  const rec = recommendNext(launch, state.talents);
  const offer: Offer = {
    id: `oferta-${state.offers.length + 1}`,
    fromLaunchId: launch.id,
    title: rec.title,
    hypothesis: rec.hypothesis,
    team: rec.team,
    cost: rec.cost,
    state: "propunere",
    provenance: "simulat",
  };
  state.offers = [...state.offers.filter((o) => o.fromLaunchId !== launch.id), offer];
  saveLaunch({ ...launch, status: "incheiata" });
  return Response.json(offer);
}
