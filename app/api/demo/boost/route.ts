import { getLaunch, getState, saveLaunch } from "@/lib/store";
import { addContribution } from "@/lib/logic";
import type { Direction } from "@/lib/types";

// Butonul de demo: adaugă contribuții simulate (fani fictivi), ca scena să nu depindă de sute de telefoane.
export async function POST(req: Request) {
  const { launchId, direction, count } = (await req.json().catch(() => ({}))) as { launchId?: string; direction?: Direction; count?: number };
  const launch = launchId ? getLaunch(launchId) : undefined;
  if (!launch || !direction) return Response.json({ error: "Lipsesc lansarea sau direcția." }, { status: 400 });
  const source = direction === "RO_IT" ? launch.team.find((t) => t.slot === "artist_ro") : launch.team.find((t) => t.slot === "partner_it");
  let next = launch;
  const n = Math.max(1, Math.min(count ?? 5, 50));
  for (let i = 0; i < n; i++) {
    const k = next.contributions.length + 1;
    next = addContribution(next, {
      fanName: `fan_simulat_${k}`,
      url: `https://www.youtube.com/shorts/simulat${k}`,
      direction,
      continuesTalentId: source?.talentId ?? "necunoscut",
      day: getState().season.day,
    });
  }
  return Response.json(saveLaunch(next));
}
