import { getState, touch } from "@/lib/store";
import { brandRequest, COUNTRY, fitFor, matchText, refreshProposals } from "@/lib/club";
import { BLOCKED } from "@/lib/arbiter";
import type { ClubCountry, ClubMember } from "@/lib/types";

// Ușa (Clubul): GET = membrii de azi; POST = un talent sau un brand intră și află unde se potrivește.
export async function GET() {
  return Response.json({ members: getState().club ?? [] });
}

export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as { kind?: string; name?: string; country?: string; role?: string; offer?: string };
  const kind = b.kind === "brand" ? "brand" : b.kind === "talent" ? "talent" : null;
  const country = (b.country && b.country in COUNTRY ? b.country : null) as ClubCountry | null;
  const name = (b.name ?? "").trim().slice(0, 40);
  const role = (b.role ?? "").trim().slice(0, 30);
  const offer = (b.offer ?? "").trim().slice(0, 200);
  if (!kind || !country || !name || !role || offer.length < 5) {
    return Response.json({ error: "Completează tipul, numele, țara, rolul și ce aduci (sau ce cauți)." }, { status: 400 });
  }
  if (BLOCKED.test(`${name} ${offer}`)) return Response.json({ error: "Profilul nu are legătură cu Clubul (fără bani, pariuri sau date personale)." }, { status: 400 });

  const fits = fitFor(kind, country, role);
  const match = await matchText({ kind, name, country, role, offer, fits });
  const s = getState();
  s.club = s.club ?? [];
  if (s.club.length >= 200) return Response.json({ error: "Clubul e plin pentru demo." }, { status: 400 });
  const member: ClubMember = {
    id: `m${s.club.length + 1}`,
    kind, name, country, role, offer, fits,
    match: match.text,
    matchSource: match.source,
    verified: false,
    provenance: "simulat",
    createdAt: new Date().toISOString(),
  };
  if (kind === "brand") {
    const o = brandRequest(s, member);
    s.offers = [...s.offers, o];
    member.offerId = o.id;
  }
  s.club = [...s.club, member];
  if (kind === "talent") refreshProposals(s); // un talent nou poate completa o propunere din Bursă
  touch();
  return Response.json({ member });
}
