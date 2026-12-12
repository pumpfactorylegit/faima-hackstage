import { getLaunch, getState, saveLaunch } from "@/lib/store";
import { respond, teamAccepted } from "@/lib/invites";
import { explainTeam } from "@/lib/ai";
import { feasibleTracks } from "@/lib/logic";

// Talentul răspunde la ofertă. „Talentul alege ce acceptă.” La refuz, echipa se reface (cu explicația AI) și oferta pleacă spre înlocuitor.
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const launch = getLaunch(id);
  if (!launch) return Response.json({ error: "Lansarea nu există." }, { status: 404 });
  const b = (await req.json().catch(() => ({}))) as { talentId?: string; answer?: string; version?: number };
  if (!b.talentId || (b.answer !== "accept" && b.answer !== "refuz")) {
    return Response.json({ error: "Trimite talentId și answer: accept sau refuz." }, { status: 400 });
  }
  // Răspunsul e pentru versiunea pe care a văzut-o artistul. Dacă oferta s-a schimbat între timp, se refuză.
  if (typeof b.version === "number" && b.version !== launch.version) {
    return Response.json({ error: `Oferta s-a schimbat: acum e versiunea ${launch.version}. Citește condițiile noi și răspunde din nou.`, version: launch.version }, { status: 409 });
  }
  const { talents } = getState();
  let out;
  try {
    out = respond(launch, talents, b.talentId, b.answer);
  } catch (e) {
    return Response.json({ error: e instanceof Error ? e.message : "Răspuns invalid." }, { status: 400 });
  }
  let next = out.launch;
  if (b.answer === "refuz") {
    const note = await explainTeam(next, talents, feasibleTracks(next, talents));
    next = { ...next, teamNote: note.text, teamNoteSource: note.source };
  }
  const saved = saveLaunch(next);
  return Response.json({ ...saved, replacedBy: out.replacedBy, teamAccepted: teamAccepted(saved) });
}
