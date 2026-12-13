import { join, view } from "@/lib/beta";
import { publicOrigin } from "@/lib/betaOrigin";

// O comandă nouă poate schimba rev fără să schimbe duelul încheiat.
// Verificăm identitatea duelului înainte de reluarea nativă din motorul 0158.
export async function POST(req: Request) {
  const input = await req.json().catch(() => null);
  const origin = publicOrigin(req);
  const state = await view(origin);
  if (
    state.phase !== "incheiat" || !state.duel?.winner ||
    Date.parse(state.duel.startedAt) !== input?.startedAt || state.brand.id !== input?.brandId
  ) {
    return Response.json({ error: "Sesiunea s-a schimbat. Alege din nou brandul." }, { status: 400 });
  }
  join(state.brand.id);
  return Response.json(await view(origin), { headers: { "Cache-Control": "no-store" } });
}
