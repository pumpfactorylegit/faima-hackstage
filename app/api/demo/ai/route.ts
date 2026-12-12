import { getAiStatus, setAiMode } from "@/lib/ai";

// Comutatorul AI pentru operator: { mode: "off" } trece totul pe reguli instant (ex. pică Wi-Fi-ul în sală), { mode: "auto" } îl repornește.
export async function GET() {
  return Response.json(getAiStatus());
}

export async function POST(req: Request) {
  const { mode } = (await req.json().catch(() => ({}))) as { mode?: string };
  if (mode !== "auto" && mode !== "off") return Response.json({ error: "mode trebuie să fie auto sau off." }, { status: 400 });
  return Response.json(setAiMode(mode));
}
