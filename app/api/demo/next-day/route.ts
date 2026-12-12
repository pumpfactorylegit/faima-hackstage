import { getState, saveLaunch, touch } from "@/lib/store";
import { brandOf, launchFromOffer, nextOffer } from "@/lib/nextday";
import { writeBrief, writeStageOneBrief } from "@/lib/ai";

// „Ziua următoare”: sezonul avansează o zi; prima ofertă confirmată devine lansarea zilei (etapa 1 pentru o cerere nouă),
// cu brief-urile scrise de AI. Nova se încheie. Ecranele de scenă citesc în continuare launches[0] (Nova).
export async function POST() {
  const s = getState();
  const offer = nextOffer(s);
  s.dayOffset = (s.dayOffset ?? 0) + 1;
  if (!offer) {
    touch();
    const fresh = getState();
    return Response.json({ day: fresh.season.day, launch: null, message: "Nicio ofertă confirmată în Bursă: ziua trece, fără lansare nouă." });
  }
  const launch = launchFromOffer(s, offer);
  // Brandul unei cereri noi intră în lista de branduri (fictiv).
  const nb = brandOf(offer);
  if (nb && !s.brands.some((x) => x.id === nb.id)) s.brands = [...s.brands, { ...nb, fictional: true }];
  const b = s.brands.find((x) => x.id === launch.brandId)!;
  const names = launch.team.map((t) => s.talents.find((x) => x.id === t.talentId)?.name ?? "").filter(Boolean);
  for (const slot of launch.team) {
    const talent = s.talents.find((t) => t.id === slot.talentId);
    if (!talent) continue;
    launch.briefs![talent.id] =
      launch.stage === 1
        ? await writeStageOneBrief(launch, talent, names, b.name, b.product)
        : await writeBrief(launch, talent, s.talents, b.name, b.product);
  }
  const nova = s.launches[0];
  if (nova.status !== "incheiata") saveLaunch({ ...nova, status: "incheiata" }); // prin store, ca să intre în jurnal
  s.launches = [...s.launches.filter((l) => l.id !== launch.id), launch];
  s.activeLaunchId = launch.id;
  touch();
  const fresh = getState();
  return Response.json({ day: fresh.season.day, launch, today: fresh.season.today });
}
