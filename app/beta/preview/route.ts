// Short-lived staging cues. Never store raw keystrokes or copy campaign state here.
type Cue = { rev: number; brand: string; scene: string; at: number };
let last: Cue | null = null;
export async function GET() {
  return Response.json(
    last && Date.now() - last.at < (last.scene === "reading" ? 15000 : 120000) ? last : null,
    {
      headers: { "Cache-Control": "no-store" },
    },
  );
}
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (
    !body ||
    !Number.isInteger(body.rev) ||
    typeof body.brand !== "string" ||
    body.brand.length > 64 ||
    typeof body.scene !== "string" ||
    !/^(?:off|reading|idea-\d{1,2}|story-[a-z0-9-]{1,60}|card-[a-z0-9-]{1,60})$/.test(body.scene)
  )
    return new Response(null, { status: 400 });
  last = { rev: body.rev, brand: body.brand, scene: body.scene, at: Date.now() };
  return new Response(null, { status: 204 });
}
