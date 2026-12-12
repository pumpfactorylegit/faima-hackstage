import { view } from "@/lib/beta";
import { publicOrigin } from "@/lib/betaOrigin";

// GET /api/beta/state: starea completă a beta-ului (vezi docs/BETA-API.md). Ecranele o citesc la fiecare secundă.
export async function GET(req: Request) {
  return Response.json(await view(publicOrigin(req)), { headers: { "Cache-Control": "no-store" } });
}
