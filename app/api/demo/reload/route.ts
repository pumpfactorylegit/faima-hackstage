import { reloadFromDisk } from "@/lib/store";

// Simulează o repornire a serverului: state-ul se reîncarcă din .faima-state.json. Pentru verificare (pnpm check).
export async function POST() {
  return Response.json(reloadFromDisk());
}
