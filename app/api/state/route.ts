import { getState } from "@/lib/store";

export async function GET() {
  return Response.json(getState(), { headers: { "Cache-Control": "no-store" } });
}
