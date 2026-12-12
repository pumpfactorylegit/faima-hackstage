import { getState } from "@/lib/store";
import { duoMemory, talentMemory } from "@/lib/memory";

// Memoria colaborărilor (România întâi): lansările încheiate, talentele și perechile care au mers cel mai bine. Simulat.
export async function GET() {
  const s = getState();
  const talents = talentMemory(s).filter((t) => t.launches > 0 || t.offers > 0).sort((a, b) => b.continuations - a.continuations);
  return Response.json({ provenance: "simulat", records: s.memory ?? [], talents, duos: duoMemory(s).slice(0, 8) });
}
