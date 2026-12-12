import { getLaunch, getState } from "@/lib/store";
import { suggestPitch } from "@/lib/ai";

// Ideea de pitch propusă de AI, în limba talentului. Nu se salvează: talentul o editează și o trimite el.
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const launch = getLaunch(id);
  if (!launch) return Response.json({ error: "Lansarea nu există." }, { status: 404 });
  const { talentId } = (await req.json().catch(() => ({}))) as { talentId?: string };
  const s = getState();
  const talent = s.talents.find((t) => t.id === talentId);
  if (!talent) return Response.json({ error: "Talentul nu există." }, { status: 400 });
  const brand = s.brands.find((b) => b.id === launch.brandId);
  return Response.json(await suggestPitch(launch, talent, s.talents, brand?.name ?? "Brandul", brand?.product ?? "produsul"));
}
