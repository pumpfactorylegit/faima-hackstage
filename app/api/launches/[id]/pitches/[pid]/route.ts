import { getLaunch, saveLaunch } from "@/lib/store";

// Managerul acceptă pitch-ul sau cere modificări.
export async function POST(req: Request, ctx: { params: Promise<{ id: string; pid: string }> }) {
  const { id, pid } = await ctx.params;
  const launch = getLaunch(id);
  if (!launch) return Response.json({ error: "Lansarea nu există." }, { status: 404 });
  const { status } = (await req.json().catch(() => ({}))) as { status?: "acceptat" | "modificari" };
  if (status !== "acceptat" && status !== "modificari") return Response.json({ error: "Status necunoscut." }, { status: 400 });
  const pitches = launch.pitches.map((p) => (p.id === pid ? { ...p, status } : p));
  return Response.json(saveLaunch({ ...launch, pitches }));
}
