import { getState, resetState, saveLaunch, getLaunch } from "@/lib/store";
import { aiAvailable, getAiStatus, setAiMode, writeBrief } from "@/lib/ai";
import { radarInsight } from "@/lib/insight";
import type { Talent } from "@/lib/types";

// Pregătește demo-ul: resetare, apoi brief-urile echipei și insight-ul Radarului scrise dinainte (AI încălzit),
// ca pe scenă să apară instant. Cererile pleacă pe rând, cu pauză (Gemini are limită pe minut), iar ce iese
// pe șablon se reîncearcă o dată. Ce tot nu reușește rămâne pe rezervă, etichetat.
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function POST() {
  resetState();
  if (getAiStatus().mode === "auto") setAiMode("auto"); // golește o pauză rămasă de la erori vechi
  const s = getState();
  const launch = s.launches[0];
  const brand = s.brands.find((b) => b.id === launch.brandId);
  const team = launch.team.map((slot) => s.talents.find((t) => t.id === slot.talentId)).filter((t): t is Talent => Boolean(t));

  const write = async (talent: Talent) => {
    const b = await writeBrief(getLaunch(launch.id) ?? launch, talent, s.talents, brand?.name ?? "Brandul", brand?.product ?? "produsul");
    const fresh = getLaunch(launch.id) ?? launch;
    saveLaunch({ ...fresh, briefs: { ...(fresh.briefs ?? {}), [talent.id]: b } });
    return b.source;
  };

  for (const talent of team) {
    await write(talent);
    if (aiAvailable()) await wait(700); // pauza e doar pentru limita Gemini; fără AI, R e instant
  }
  // A doua trecere: doar ce a ieșit pe șablon, după o pauză mai lungă.
  const missed = team.filter((t) => getLaunch(launch.id)?.briefs?.[t.id]?.source !== "ai");
  if (missed.length && getAiStatus().mode === "auto") {
    await wait(2500);
    setAiMode("auto");
    for (const talent of missed) {
      if (!aiAvailable()) break;
      await write(talent);
      await wait(700);
    }
  }
  const insight = await radarInsight(getState().radar);
  const briefs = team.map((t) => ({ talent: t.name, lang: getLaunch(launch.id)?.briefs?.[t.id]?.lang ?? "", source: getLaunch(launch.id)?.briefs?.[t.id]?.source ?? "—" }));
  return Response.json({ ok: true, briefs, insight: insight?.source ?? "fără Radar", ai: getAiStatus() });
}
