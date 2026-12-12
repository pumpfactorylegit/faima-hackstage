// Jurnalul de evenimente al creierului: ce s-a întâmplat, în ordine, cu ora exactă.
// Detectat central (lib/store.ts compară starea de dinainte cu cea de după fiecare salvare), deci orice drum nou e acoperit.
// Aplicația îl citește cu GET /api/events?since=<id> și animă fiecare eveniment pe rând.
import type { FaimaState, Launch } from "./types";
import { moneySummary } from "./money";

export type EventKind =
  | "reset" | "oferta_trimisa" | "oferta_acceptata" | "oferta_refuzata" | "talent_inlocuit" | "echipa_a_acceptat"
  | "versiune_noua" | "aprobare" | "oferta_confirmata" | "lansare_incheiata" | "pitch_trimis" | "pitch_raspuns"
  | "contributie_acceptata" | "contributie_respinsa" | "contributii_simulate" | "final_deblocat" | "brief_scris"
  | "bursa_oferta_noua" | "bursa_stare" | "club_intrare" | "ziua_urmatoare" | "lansare_pornita" | "memorie_noua" | "montaj_final" | "brand_revine";

export interface FaimaEvent {
  id: number;
  at: string;
  kind: EventKind;
  /** Textul gata de afișat, în română. */
  text: string;
  launchId?: string;
  talentId?: string;
  data?: Record<string, unknown>;
}

export type Draft = Omit<FaimaEvent, "id" | "at">;

const OFFER_STATE: Record<string, string> = { cerere: "cerere", propunere: "propunere", confirmata: "lansare confirmată" };

/** Evenimentele unei lansări: diferența dintre versiunea de dinainte și cea de după. */
export function diffLaunch(prev: Launch | undefined, next: Launch, s: FaimaState): Draft[] {
  const name = (id?: string | null) => s.talents.find((t) => t.id === id)?.name ?? id ?? "—";
  const out: Draft[] = [];
  const L = { launchId: next.id };
  if (!prev) return out;

  for (const [id, inv] of Object.entries(next.invites ?? {})) {
    const old = prev.invites?.[id];
    if (inv.status === "trimisa" && (!old || old.status !== "trimisa" || old.sentAt !== inv.sentAt)) {
      out.push(inv.replaces
        ? { ...L, talentId: id, kind: "talent_inlocuit", text: `${name(id)} intră în locul lui ${name(inv.replaces)} și primește oferta.`, data: { replaces: inv.replaces } }
        : { ...L, talentId: id, kind: "oferta_trimisa", text: `Oferta pleacă spre ${name(id)}.` });
    }
    if (old && old.status === "trimisa" && inv.status === "acceptata") out.push({ ...L, talentId: id, kind: "oferta_acceptata", text: `${name(id)} acceptă oferta.` });
    if (old && old.status !== "refuzata" && inv.status === "refuzata") out.push({ ...L, talentId: id, kind: "oferta_refuzata", text: `${name(id)} refuză. Talentul alege ce acceptă.` });
  }
  if (next.version > prev.version) {
    const before = new Set(prev.team.map((t) => t.talentId));
    const added = next.team.filter((t) => t.talentId && !before.has(t.talentId)).map((t) => name(t.talentId));
    out.push({ ...L, kind: "versiune_noua", text: `Versiunea ${next.version}: ${added.length ? `intră ${added.join(", ")}; ` : ""}total ${next.total.toLocaleString("ro-RO")} €${next.withinCap ? "" : ", peste plafon"}. Aprobările se dau din nou.`, data: { version: next.version, total: next.total, withinCap: next.withinCap, added } });
  }
  const ids = next.team.map((t) => t.talentId).filter((x): x is string => Boolean(x));
  const allOk = (l: Launch) => ids.length > 0 && ids.every((id) => l.invites?.[id]?.status === "acceptata" && l.invites[id].version === l.version);
  if (allOk(next) && !allOk(prev)) out.push({ ...L, kind: "echipa_a_acceptat", text: `Toată echipa a acceptat oferta: ${ids.map(name).join(", ")}.` });

  for (const [who, v] of Object.entries(next.approvals)) {
    if (v === next.version && prev.approvals[who] !== next.version) out.push({ ...L, kind: "aprobare", text: `Aprobare pentru versiunea ${next.version}: ${who.replace("_", " ")}.`, data: { who } });
  }
  if (next.status === "confirmata" && prev.status !== "confirmata") out.push({ ...L, kind: "oferta_confirmata", text: `Oferta e confirmată, versiunea ${next.version}.` });
  if (next.status === "incheiata" && prev.status !== "incheiata") out.push({ ...L, kind: "lansare_incheiata", text: `${next.title}: lansarea se încheie. Raportul rămâne.` });

  for (const p of next.pitches) {
    const old = prev.pitches.find((x) => x.id === p.id);
    if (!old) out.push({ ...L, talentId: p.talentId, kind: "pitch_trimis", text: `${name(p.talentId)} trimite un pitch: „${p.idea.slice(0, 80)}”.` });
    else if (old.status !== p.status) out.push({ ...L, talentId: p.talentId, kind: "pitch_raspuns", text: `Pitch-ul lui ${name(p.talentId)}: ${p.status === "acceptat" ? "acceptat" : "cere modificări"}.` });
  }
  const fresh = next.contributions.slice(prev.contributions.length);
  const simulated = fresh.filter((c) => c.fanName.startsWith("fan_simulat_"));
  if (simulated.length) out.push({ ...L, kind: "contributii_simulate", text: `+${simulated.length} contribuții simulate (butonul de demo).`, data: { count: simulated.length } });
  for (const c of fresh.filter((x) => !x.fanName.startsWith("fan_simulat_"))) {
    const dir = c.direction === "RO_IT" ? "🇷🇴→🇮🇹" : c.direction === "IT_RO" ? "🇮🇹→🇷🇴" : "local";
    out.push(c.status === "acceptat"
      ? { ...L, kind: "contributie_acceptata", text: `${dir} ${c.fanName} continuă materialul lui ${name(c.continuesTalentId)}${c.judge?.source === "ai" ? " (verificat de AI)" : ""}.`, data: { direction: c.direction, fanName: c.fanName, note: c.note } }
      : { ...L, kind: "contributie_respinsa", text: `${c.fanName}: respinsă. ${c.judge?.reasonRo ?? c.reason}`, data: { fanName: c.fanName } });
  }
  if (next.relay.unlocked && !prev.relay.unlocked) out.push({ ...L, kind: "final_deblocat", text: "Ambele bare au ajuns la prag: finalul comun e deblocat." });
  if (next.montage && !prev.montage) {
    const fans = next.montage.contributionIds.map((id) => next.contributions.find((c) => c.id === id)?.fanName).filter(Boolean);
    out.push({ ...L, kind: "montaj_final", text: `Montajul final: ${fans.length} contribuții alese (${fans.slice(0, 4).join(", ")}${fans.length > 4 ? "…" : ""}).`, data: { contributionIds: next.montage.contributionIds } });
  }
  for (const [id, b] of Object.entries(next.briefs ?? {})) {
    const old = prev.briefs?.[id];
    if (!old || old.createdAt !== b.createdAt) out.push({ ...L, talentId: id, kind: "brief_scris", text: `${name(id)} primește brief-ul în ${b.lang === "it" ? "italiană" : "română"}${b.source === "ai" ? ", scris de AI" : ""}.`, data: { lang: b.lang, source: b.source } });
  }
  return out;
}

/** Instantaneul global, ca să detectăm schimbările din Bursă, Club, zi și lansarea activă. */
export type Snap = { offers: Record<string, string>; club: number; day: number; active?: string; returning: string[] };
export function snap(s: FaimaState): Snap {
  return { offers: Object.fromEntries(s.offers.map((o) => [o.id, o.state])), club: (s.club ?? []).length, day: s.dayOffset ?? 0, active: s.activeLaunchId, returning: moneySummary(s).returningBrands.map((r) => r.brand) };
}

export function diffGlobal(prev: Snap, s: FaimaState): Draft[] {
  const out: Draft[] = [];
  for (const m of (s.club ?? []).slice(prev.club)) out.push({ kind: "club_intrare", text: `${m.name} intră în Club (${m.kind === "brand" ? `brand de ${m.role}` : m.role}, ${m.country}) → ${m.fits}.`, data: { memberId: m.id, kind: m.kind, country: m.country } });
  for (const o of s.offers) {
    const was = prev.offers[o.id];
    if (!was) out.push({ kind: "bursa_oferta_noua", text: `Bursa, ${OFFER_STATE[o.state]} nouă: ${o.title.replace(/^Brief deschis:\s*/, "")}.`, data: { offerId: o.id, state: o.state } });
    else if (was !== o.state) out.push({ kind: "bursa_stare", text: `Bursa: ${o.title.replace(/^Brief deschis:\s*/, "")} trece în ${OFFER_STATE[o.state]}.`, data: { offerId: o.id, state: o.state } });
  }
  for (const r of moneySummary(s).returningBrands) {
    if (!(prev.returning ?? []).includes(r.brand)) out.push({ kind: "brand_revine", text: r.proposal, data: { brand: r.brand, launches: r.launches } });
  }
  if ((s.dayOffset ?? 0) > prev.day) out.push({ kind: "ziua_urmatoare", text: `Ziua ${s.season.day} din 365.`, data: { day: s.season.day } });
  if (s.activeLaunchId && s.activeLaunchId !== prev.active) {
    const l = s.launches.find((x) => x.id === s.activeLaunchId);
    if (l) out.push({ launchId: l.id, kind: "lansare_pornita", text: `Azi pornește: ${l.title}.`, data: { stage: l.stage } });
  }
  return out;
}
