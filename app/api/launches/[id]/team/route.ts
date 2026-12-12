import { getLaunch, getState, saveLaunch } from "@/lib/store";
import { changeTerms, feasibleTracks } from "@/lib/logic";
import { explainTeam } from "@/lib/ai";
import type { Track, Usage } from "@/lib/types";

// Reface propunerea când se schimbă o condiție: un talent scos, utilizarea, varianta piesei.
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const launch = getLaunch(id);
  if (!launch) return Response.json({ error: "Lansarea nu există." }, { status: 404 });
  const body = (await req.json().catch(() => ({}))) as { exclude?: string[]; usage?: Usage; track?: Track };
  const { talents } = getState();
  let next = changeTerms(launch, talents, body);
  const feasible = feasibleTracks(next, talents);
  const note = await explainTeam(next, talents, feasible);
  next = { ...next, teamNote: note.text, teamNoteSource: note.source };
  return Response.json({ launch: saveLaunch(next), feasibleTracks: feasible });
}
