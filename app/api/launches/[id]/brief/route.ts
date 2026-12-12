import { getLaunch, getState, saveLaunch } from "@/lib/store";
import { writeBrief } from "@/lib/ai";

// Brief-ul adaptat de AI în limba talentului: italiană pentru partenerul din Italia, română pentru ceilalți.
// Se scrie o dată pe versiunea ofertei. { refresh: true } îl rescrie.
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const launch = getLaunch(id);
  if (!launch) return Response.json({ error: "Lansarea nu există." }, { status: 404 });
  const body = (await req.json().catch(() => ({}))) as { talentId?: string; refresh?: boolean };
  const state = getState();
  const talent = state.talents.find((t) => t.id === body.talentId);
  if (!talent) return Response.json({ error: "Talentul nu există." }, { status: 400 });

  const cached = launch.briefs?.[talent.id];
  if (cached && cached.version === launch.version && !body.refresh) return Response.json({ brief: cached, launch });

  const brand = state.brands.find((b) => b.id === launch.brandId);
  const brief = await writeBrief(launch, talent, state.talents, brand?.name ?? "Brandul", brand?.product ?? "produsul");
  // Relua lansarea după apelul AI: între timp poate s-a schimbat (aprobări, contribuții).
  const fresh = getLaunch(id) ?? launch;
  const next = saveLaunch({ ...fresh, briefs: { ...(fresh.briefs ?? {}), [talent.id]: brief } });
  return Response.json({ brief, launch: next });
}
