import { getLaunch, getState, saveLaunch } from "@/lib/store";
import { approve } from "@/lib/logic";

// Aprobă versiunea curentă a ofertei. O aprobare se referă mereu la o versiune anume.
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const launch = getLaunch(id);
  if (!launch) return Response.json({ error: "Lansarea nu există." }, { status: 404 });
  const { who, version } = (await req.json().catch(() => ({}))) as { who?: string; version?: number };
  if (!who) return Response.json({ error: "Lipsește cine aprobă." }, { status: 400 });
  // Aprobarea e pentru versiunea pe care a văzut-o omul. Dacă oferta s-a schimbat între timp, se refuză.
  if (typeof version === "number" && version !== launch.version) {
    return Response.json({ error: `Oferta s-a schimbat: acum e versiunea ${launch.version}. Verifică echipa și costul, apoi aprobă din nou.`, version: launch.version }, { status: 409 });
  }
  let next = approve(launch, getState().talents, who);
  // Când oferta devine confirmată, explicația veche („aprobările trebuie date din nou”) nu mai e adevărată.
  if (next.status === "confirmata" && launch.status !== "confirmata") {
    next = { ...next, teamNote: `Versiunea ${next.version} e confirmată: toate cele ${next.requiredApprovals.length} aprobări sunt date.`, teamNoteSource: "reguli" };
  }
  return Response.json(saveLaunch(next));
}
