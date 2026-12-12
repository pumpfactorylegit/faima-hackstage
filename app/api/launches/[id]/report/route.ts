import { getLaunch, getState } from "@/lib/store";
import { buildReport } from "@/lib/report";

// Raportul lansării, cu fiecare cifră etichetată (observat / estimat / simulat / exemplu). Pentru /stage/result (B) și /brand.
export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const launch = getLaunch(id);
  if (!launch) return Response.json({ error: "Lansarea nu există." }, { status: 404 });
  return Response.json(buildReport(launch, getState()));
}
