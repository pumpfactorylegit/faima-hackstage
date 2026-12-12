import { getState } from "@/lib/store";
import { radarInsight } from "@/lib/insight";

// Observația Radarului pe datele reale (observat), formulată de AI. Se reface doar la o citire nouă a Radarului.
export async function GET() {
  const insight = await radarInsight(getState().radar);
  if (!insight) return Response.json({ error: "Radarul nu are date." }, { status: 404 });
  return Response.json(insight);
}
