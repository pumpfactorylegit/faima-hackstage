import { getState } from "@/lib/store";
import { FAN_WHY, fanBoard, fanStats, todayFor } from "@/lib/fans";

// Fanul care revine zilnic. GET /api/fans?name=<pseudonim> → seria lui și ce poate continua azi.
// Fără nume → topul celor mai fideli fani. Simulat (fani fictivi).
export async function GET(req: Request) {
  const s = getState();
  const name = new URL(req.url).searchParams.get("name");
  const today = todayFor(s);
  if (name) return Response.json({ provenance: "simulat", day: s.season.day, fan: fanStats(s, name), today, why: FAN_WHY });
  return Response.json({ provenance: "simulat", day: s.season.day, board: fanBoard(s), boardTitle: "Fanii care au construit cele mai multe finaluri", today, why: FAN_WHY });
}
