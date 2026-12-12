import { getLaunch, saveLaunch } from "@/lib/store";

// Talentul trimite pitch-ul de pe telefon. Apare live pe ecranul brandului.
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const launch = getLaunch(id);
  if (!launch) return Response.json({ error: "Lansarea nu există." }, { status: 404 });
  const { talentId, idea, teaserUrl } = (await req.json().catch(() => ({}))) as { talentId?: string; idea?: string; teaserUrl?: string };
  if (!talentId || !idea?.trim()) return Response.json({ error: "Scrie ideea înainte să trimiți." }, { status: 400 });
  const pitch = {
    id: `p${launch.pitches.length + 1}`,
    talentId,
    idea: idea.trim().slice(0, 400),
    teaserUrl,
    version: launch.version,
    status: "trimis" as const,
    createdAt: new Date().toISOString(),
  };
  return Response.json(saveLaunch({ ...launch, pitches: [...launch.pitches, pitch] }));
}
