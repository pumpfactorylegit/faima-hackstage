import { accept, approve, auto, BetaError, createBrand, createCampaign, finishDuel, fan, hideFan, ideas, join, nextOrder, reset, send, solve, setWishlist, simulateFans, startDuel, terms, view } from "@/lib/beta";
import { publicOrigin } from "@/lib/betaOrigin";

// POST /api/beta/<acțiune>: acțiunile beta (vezi docs/BETA-API.md). Răspunsul e mereu starea completă, sau { error } cu 400.
export async function POST(req: Request, ctx: { params: Promise<{ action: string[] }> }) {
  const action = (await ctx.params).action.join("/");
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const who = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "local";
  try {
    switch (action) {
      case "reset": await reset(); break;
      case "brand/join": join(body.brandId ? String(body.brandId) : undefined); break;
      case "brand/create": createBrand(String(body.name ?? ""), body.color ? String(body.color) : undefined); break;
      case "brand/wishlist": setWishlist(Array.isArray(body.artistIds) ? (body.artistIds as unknown[]).map(String) : []); break;
      case "brand/ideas": await ideas(String(body.brief ?? "")); break;
      case "campaign": createCampaign(String(body.ideaTitle ?? ""), Number(body.budget ?? 0), Array.isArray(body.artistIds) ? (body.artistIds as unknown[]).map(String) : undefined); break;
      case "campaign/terms": terms(String(body.usage ?? ""), String(body.track ?? "")); break;
      case "campaign/solve": solve(String(body.id ?? "")); break;
      case "campaign/send": send(); break;
      case "artist/accept": accept(String(body.artistId ?? "")); break;
      case "campaign/approve": approve(String(body.role ?? ""), body.version === undefined ? undefined : Number(body.version)); break;
      case "duel/start": startDuel(Number(body.seconds ?? 90)); break;
      case "fan": fan(String(body.artistId ?? ""), String(body.text ?? ""), String(body.by ?? ""), String(body.device ?? who)); break;
      case "fan/hide": hideFan(String(body.at ?? "")); break;
      case "fan/simulate": simulateFans(Number(body.count ?? 5)); break;
      case "auto": await auto(String(body.to ?? "")); break;
      case "duel/finish": finishDuel(); break;
      case "campaign/next": nextOrder(); break;
      default: return Response.json({ error: `Acțiune necunoscută: ${action}` }, { status: 404 });
    }
  } catch (e) {
    if (e instanceof BetaError) return Response.json({ error: e.message }, { status: 400 });
    throw e;
  }
  return Response.json(await view(publicOrigin(req)), { headers: { "Cache-Control": "no-store" } });
}
