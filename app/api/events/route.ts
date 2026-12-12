import { eventsSince } from "@/lib/store";

// Jurnalul de evenimente, pentru animațiile aplicației: GET /api/events?since=<ultimul id văzut>&limit=100.
// Răspunde cu { epoch, lastId, events }. Dacă epoch s-a schimbat (resetare), aplicația o ia de la capăt.
export async function GET(req: Request) {
  const u = new URL(req.url);
  const since = Number(u.searchParams.get("since")) || 0;
  const limit = Math.min(200, Number(u.searchParams.get("limit")) || 100);
  return Response.json(eventsSince(since, limit));
}
