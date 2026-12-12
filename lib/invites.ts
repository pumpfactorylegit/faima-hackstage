// Oferta către fiecare talent: „talentul alege ce acceptă” (FAIMA-Master, Ușa).
// Brandul trimite oferta; fiecare talent acceptă sau refuză. Un refuz reface echipa (lib/logic.ts) și trimite oferta înlocuitorului.
import type { Invite, Launch, Talent } from "./types";
import { changeTerms, recompute, settle } from "./logic";

const now = () => new Date().toISOString();

/** Trimite oferta către toți cei din echipă care n-au deja o ofertă pentru versiunea curentă. */
export function sendInvites(launch: Launch, talents?: Talent[]): Launch {
  const invites: Record<string, Invite> = { ...(launch.invites ?? {}) };
  for (const s of launch.team) {
    if (!s.talentId) continue;
    const cur = invites[s.talentId];
    if (cur && cur.version === launch.version && cur.status !== "refuzata") continue;
    invites[s.talentId] = { talentId: s.talentId, status: "trimisa", version: launch.version, sentAt: now() };
  }
  const next = { ...launch, invites };
  return talents ? recompute(next, talents) : next;
}

/** Răspunsul unui talent. La refuz: echipa se reface fără el, iar oferta pleacă spre înlocuitor. */
export function respond(launch: Launch, talents: Talent[], talentId: string, answer: "accept" | "refuz"): { launch: Launch; replacedBy: string | null } {
  const inv = launch.invites?.[talentId];
  if (!inv) throw new Error("Talentul nu are o ofertă de la acest brand.");
  if (answer === "accept") {
    // Acceptul e mereu pe versiunea curentă a ofertei (și după ce un alt talent a refuzat și oferta a trecut pe o versiune nouă).
    const next = { ...launch, invites: { ...launch.invites, [talentId]: { ...inv, status: "acceptata" as const, version: launch.version, respondedAt: now() } } };
    return { launch: settle(recompute(next, talents)), replacedBy: null };
  }
  const refused = Object.values(launch.invites ?? {}).filter((i) => i.status === "refuzata").map((i) => i.talentId);
  const slot = launch.team.find((s) => s.talentId === talentId)?.slot;
  let next: Launch = { ...launch, invites: { ...launch.invites, [talentId]: { ...inv, status: "refuzata", respondedAt: now() } } };
  next = changeTerms(next, talents, { exclude: [...refused, talentId] });
  const replacedBy = next.team.find((s) => s.slot === slot)?.talentId ?? null;
  // Cei care au acceptat deja rămân acceptați și pe versiunea nouă (oferta lor nu s-a schimbat); înlocuitorul primește oferta.
  const invites: Record<string, Invite> = { ...next.invites };
  for (const s of next.team) {
    if (!s.talentId) continue;
    const old = invites[s.talentId];
    if (old && old.status === "acceptata") invites[s.talentId] = { ...old, version: next.version };
    else if (s.talentId === replacedBy) invites[s.talentId] = { talentId: s.talentId, status: "trimisa", version: next.version, sentAt: now(), replaces: talentId };
  }
  // Blocajele se recalculează după transferul accepturilor, ca textul („3 din 4”) să fie la fel cu contorul.
  return { launch: recompute({ ...next, invites }, talents), replacedBy };
}

/** Toți cei din echipă au acceptat oferta versiunii curente. */
export function teamAccepted(launch: Launch): boolean {
  const ids = launch.team.map((s) => s.talentId).filter((x): x is string => Boolean(x));
  return ids.length > 0 && ids.every((id) => launch.invites?.[id]?.status === "acceptata" && launch.invites[id].version === launch.version);
}
