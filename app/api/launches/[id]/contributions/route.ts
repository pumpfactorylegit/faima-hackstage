import { getLaunch, getState, saveLaunch } from "@/lib/store";
import { addContribution } from "@/lib/logic";
import { judgeContribution } from "@/lib/arbiter";
import type { Direction } from "@/lib/types";

// Contribuția unui fan: linkul, materialul continuat și (opțional) ce a făcut în clip.
// Cu `note`, arbitrul (AI sau reguli) decide dacă e pe temă. Linkul și „un cont, o contribuție” le verifică logica.
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const launch = getLaunch(id);
  if (!launch) return Response.json({ error: "Lansarea nu există." }, { status: 404 });
  const b = (await req.json().catch(() => ({}))) as {
    fanName?: string; url?: string; direction?: Direction | "local"; continuesTalentId?: string; note?: string; lang?: "ro" | "it";
  };
  if (!b.fanName || !b.url || !b.direction || !b.continuesTalentId) {
    return Response.json({ error: "Completează numele, linkul, direcția și materialul continuat." }, { status: 400 });
  }
  const input = { fanName: b.fanName, url: b.url, direction: b.direction, continuesTalentId: b.continuesTalentId, day: getState().season.day, ...(b.note ? { note: b.note.slice(0, 300) } : {}) };

  // Fără descriere sau dacă linkul / contul pică deja: decide doar logica, fără apel AI.
  const pre = addContribution(launch, input);
  if (!b.note || pre.contributions.at(-1)?.status !== "acceptat") return Response.json(saveLaunch(pre));

  const st = getState();
  const brand = st.brands.find((x) => x.id === launch.brandId);
  const verdict = await judgeContribution(launch, st.talents, { note: b.note, direction: b.direction, continuesTalentId: b.continuesTalentId }, b.lang === "it" ? "it" : "ro", brand ? { name: brand.name, product: brand.product } : undefined);
  // Relua lansarea după apelul AI: între timp au putut intra alți fani (contul se reverifică).
  const fresh = getLaunch(id) ?? launch;
  return Response.json(saveLaunch(addContribution(fresh, input, verdict)));
}
