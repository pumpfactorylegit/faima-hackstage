import { getState } from "@/lib/store";

// Fluxul live pentru scenă: ultimele evenimente ale lansării (contribuții, pitch-uri, brief-uri), cele mai noi primele.
// Calculat din state, nu stocat separat. Totul e simulat (fani și talente fictive).
type Item = { at: string; kind: "contributie" | "respinsa" | "pitch" | "brief"; text: string; flag: string };

export async function GET(req: Request) {
  const limit = Math.min(30, Number(new URL(req.url).searchParams.get("limit")) || 12);
  const s = getState();
  const l = s.launches[0];
  const name = (id: string) => s.talents.find((t) => t.id === id)?.name ?? id;
  const items: Item[] = [];
  for (const c of l.contributions) {
    const flag = c.direction === "RO_IT" ? "🇷🇴→🇮🇹" : c.direction === "IT_RO" ? "🇮🇹→🇷🇴" : "•";
    items.push(
      c.status === "acceptat"
        ? { at: c.createdAt, kind: "contributie", flag, text: `${c.fanName} a continuat materialul lui ${name(c.continuesTalentId)}${c.judge?.source === "ai" ? " (verificat de AI)" : ""}` }
        : { at: c.createdAt, kind: "respinsa", flag, text: `${c.fanName}: respinsă. ${c.judge?.reasonRo ?? c.reason}` },
    );
  }
  for (const p of l.pitches) items.push({ at: p.createdAt, kind: "pitch", flag: "✍️", text: `${name(p.talentId)} a trimis un pitch: „${p.idea.slice(0, 80)}”` });
  for (const b of Object.values(l.briefs ?? {})) items.push({ at: b.createdAt, kind: "brief", flag: b.lang === "it" ? "🇮🇹" : "🇷🇴", text: `${name(b.talentId)} a primit brief-ul în ${b.lang === "it" ? "italiană" : "română"}${b.source === "ai" ? " (AI)" : ""}` });
  items.sort((a, b) => b.at.localeCompare(a.at));
  return Response.json({ provenance: "simulat", items: items.slice(0, limit) });
}
