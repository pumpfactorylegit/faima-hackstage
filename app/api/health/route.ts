import fs from "node:fs";
import path from "node:path";
import { getState } from "@/lib/store";
import { getAiStatus } from "@/lib/ai";

// Starea demo-ului, dintr-o privire (pentru /operator, înainte de fiecare repetiție și când trec evaluatorii):
// AI-ul, prospețimea Radarului real, tracker-ul (doar pe laptopul A), serverul.
export async function GET() {
  const s = getState();
  const ai = getAiStatus();
  const minutesSince = (iso: string | null | undefined) => (iso ? Math.round((Date.now() - new Date(iso).getTime()) / 60000) : null);

  let tracker: { present: boolean; minutesSinceSave: number | null } = { present: false, minutesSinceSave: null };
  try {
    const f = path.join(process.cwd(), "..", "faima-tracker", "data", "snapshots.jsonl");
    tracker = { present: true, minutesSinceSave: Math.round((Date.now() - fs.statSync(f).mtimeMs) / 60000) };
  } catch {
    /* pe laptopul B nu există tracker-ul: Radarul vine din zip */
  }

  const radarAge = minutesSince(s.radar?.to);
  const aiOk = ai.configured && ai.mode === "auto" && !ai.pausedUntil;
  return Response.json({
    ok: true,
    at: new Date().toISOString(),
    uptimeMin: Math.round(process.uptime() / 60),
    ai: { ...ai, light: !ai.configured ? "gri" : aiOk ? "verde" : "galben" },
    radar: { readings: s.radar?.readings ?? 0, lastReading: s.radar?.to ?? null, minutesSince: radarAge, light: radarAge === null ? "roșu" : radarAge <= 30 ? "verde" : "galben" },
    tracker: { ...tracker, light: !tracker.present ? "gri" : (tracker.minutesSinceSave ?? 99) <= 20 ? "verde" : "roșu" },
    demo: {
      version: s.launches[0]?.version,
      status: s.launches[0]?.status,
      contributions: s.launches[0]?.contributions.length ?? 0,
      unlocked: s.launches[0]?.relay.unlocked ?? false,
    },
  });
}
