// Regulile explicite ale FAIMA: echipa, bugetul, versiunile, releul.
// Fără AI aici: AI-ul doar explică (lib/ai.ts). Calculele și blocajele sunt deterministe.
import type { BudgetLine, Contribution, Launch, Talent, TeamSlot, Usage, Track, Direction } from "./types";

const SLOTS: { slot: TeamSlot["slot"]; role: Talent["role"]; market: Talent["market"]; label: string }[] = [
  { slot: "artist_ro", role: "artist", market: "RO", label: "artistul din România" },
  { slot: "streamer_ro", role: "streamer", market: "RO", label: "streamerul din România" },
  { slot: "youtuber_ro", role: "youtuber", market: "RO", label: "youtuberul din România" },
  { slot: "partner_it", role: "creator", market: "IT", label: "partenerul din Italia" },
];

export const SLOT_LABEL: Record<TeamSlot["slot"], string> = Object.fromEntries(
  SLOTS.map((s) => [s.slot, s.label]),
) as Record<TeamSlot["slot"], string>;

/** Bugetul fix al lansării, în afară de onorarii (EUR, exemplu). */
const FIXED: BudgetLine[] = [
  { key: "premiu", label: "Premiul creativ", amount: 17500 },
  { key: "recompense", label: "Recompensele comunităților și finalul comun", amount: 6000 },
  { key: "productie", label: "Producția și adaptarea", amount: 1500 },
  { key: "faima", label: "Taxa FAIMA pentru serviciu", amount: 1000 },
];

/** Costul în plus pentru reclamă plătită 14 zile în RO și IT, pe fiecare variantă a piesei. */
export const PAID_EXTRA: Record<Track, number> = { A: 2000, B: 0 };

/** Propune echipa: pentru fiecare rol, primul talent disponibil care nu e exclus. Păstrează ce se poate păstra. */
/** fresh = true: echipa se alege de la zero (ex. „Echipa inițială”); altfel cei deja în echipă rămân, dacă se poate. */
export function proposeTeam(launch: Launch, talents: Talent[], exclude: string[], fresh = false): Launch {
  const previous = new Map(fresh ? [] : launch.team.map((t) => [t.slot, t.talentId]));
  const team: TeamSlot[] = SLOTS.map(({ slot, role, market, label }) => {
    const keep = previous.get(slot);
    const kept = keep ? talents.find((t) => t.id === keep) : undefined;
    if (kept && kept.available && !exclude.includes(kept.id)) {
      return { slot, talentId: kept.id, reason: `${kept.strengths[0]} (păstrat)` };
    }
    const pick = talents.find((t) => t.role === role && t.market === market && t.available && !exclude.includes(t.id));
    return pick
      ? { slot, talentId: pick.id, reason: `${pick.strengths[0]}` }
      : { slot, talentId: null, reason: `nu există un talent disponibil pentru ${label}` };
  });
  return { ...launch, team };
}

export function computeBudget(launch: Launch, talents: Talent[]): { budget: BudgetLine[]; total: number } {
  const lines: BudgetLine[] = [];
  for (const s of launch.team) {
    const t = talents.find((x) => x.id === s.talentId);
    if (t) lines.push({ key: `onorariu_${t.id}`, label: `${t.name}, ${SLOT_LABEL[s.slot]} (onorariu de bază)`, amount: t.fee });
  }
  lines.push(...FIXED);
  if (launch.usage === "paid") {
    const extra = PAID_EXTRA[launch.track];
    lines.push({
      key: "extensie_platita",
      label: `Extinderea drepturilor pentru reclamă plătită, varianta ${launch.track} a piesei`,
      amount: extra,
    });
  }
  const total = lines.reduce((a, l) => a + l.amount, 0);
  return { budget: lines, total };
}

/** Recalculează bugetul și blocajele. Nu schimbă versiunea. */
export function recompute(launch: Launch, talents: Talent[]): Launch {
  const { budget, total } = computeBudget(launch, talents);
  const withinCap = total <= launch.cap;
  const blockers: string[] = [];
  for (const s of launch.team) if (!s.talentId) blockers.push(`Lipsește ${SLOT_LABEL[s.slot]}.`);
  if (!withinCap) blockers.push(`Totalul de ${fmt(total)} € depășește plafonul de ${fmt(launch.cap)} € cu ${fmt(total - launch.cap)} €.`);
  for (const who of launch.requiredApprovals) {
    if (launch.approvals[who] !== launch.version) blockers.push(`Lipsește aprobarea: ${APPROVER_LABEL[who] ?? who} (versiunea ${launch.version}).`);
  }
  // Acordul artiștilor și aprobările campaniei sunt două etape: după ce oferta a plecat spre artiști,
  // campania nu se confirmă până nu acceptă toți cei din echipă versiunea curentă.
  if (!launch.invites || !Object.keys(launch.invites).length) {
    if (launch.team.some((s) => s.talentId)) blockers.push("Oferta n-a plecat încă spre artiști: campania se confirmă după ce acceptă ei.");
  } else {
    const ids = launch.team.map((s) => s.talentId).filter((x): x is string => Boolean(x));
    const ok = ids.filter((id) => launch.invites?.[id]?.status === "acceptata" && launch.invites[id].version === launch.version);
    if (ok.length < ids.length) {
      const waiting = ids.filter((id) => !ok.includes(id)).map((id) => talents.find((t) => t.id === id)?.name ?? id);
      blockers.push(`Așteaptă acceptul artiștilor: ${ok.length} din ${ids.length} au acceptat. Așteptăm răspunsul lui ${waiting.join(", ")}.`);
    }
  }
  return { ...launch, budget, total, withinCap, blockers };
}

/** O schimbare importantă: versiune nouă, aprobări golite. */
export function materialChange(launch: Launch): Launch {
  const approvals = Object.fromEntries(launch.requiredApprovals.map((w) => [w, null]));
  return { ...launch, version: launch.version + 1, approvals, status: "negociere" };
}

export function changeTerms(
  launch: Launch,
  talents: Talent[],
  change: { exclude?: string[]; usage?: Usage; track?: Track },
): Launch {
  let next = launch;
  if (change.usage) next = { ...next, usage: change.usage };
  if (change.track) next = { ...next, track: change.track };
  // Lista de excluși trimisă explicit (chiar și goală) descrie echipa dorită: alegem de la zero.
  // Fără listă (ex. doar utilizarea sau varianta piesei), echipa curentă rămâne.
  // Cine a refuzat oferta rămâne în afara echipei, orice listă de excluși ar trimite ecranul.
  const refused = Object.values(launch.invites ?? {}).filter((i) => i.status === "refuzata").map((i) => i.talentId);
  const exclude = [...new Set([...(change.exclude ?? []), ...refused])];
  next = proposeTeam(next, talents, exclude, Array.isArray(change.exclude));
  next = materialChange(next);
  return recompute(next, talents);
}

/** Variantele fezabile la plafonul curent, pentru utilizarea cerută. */
export function feasibleTracks(launch: Launch, talents: Talent[]): Track[] {
  return (["A", "B"] as Track[]).filter((track) => {
    const { total } = computeBudget({ ...launch, track }, talents);
    return total <= launch.cap;
  });
}

export function approve(launch: Launch, talents: Talent[], who: string): Launch {
  if (!launch.requiredApprovals.includes(who)) return launch;
  const approvals = { ...launch.approvals, [who]: launch.version };
  return settle(recompute({ ...launch, approvals }, talents));
}

/** Campania se confirmă singură când nu mai are niciun blocaj (artiștii au acceptat și toate aprobările sunt pe versiunea curentă),
 *  oricare ar fi ultimul pas: o aprobare sau un accept. Ține minte versiunea confirmată (banii o numără doar pe ea). */
export function settle(launch: Launch): Launch {
  if (launch.status === "incheiata" || launch.status === "activa") return launch;
  if (launch.blockers.length === 0) return { ...launch, status: "confirmata", confirmedVersion: launch.version };
  return launch.status === "confirmata" ? { ...launch, status: "negociere" } : launch;
}

export function addContribution(
  launch: Launch,
  input: { fanName: string; url: string; direction: Direction | "local"; continuesTalentId: string; note?: string; day?: number },
  /** Verdictul arbitrului (lib/arbiter.ts). Fără el, decid doar regulile de mai jos. */
  verdict?: { ok: boolean; reason: string; judge: NonNullable<Contribution["judge"]> },
): Launch {
  const valid = /^https?:\/\/(www\.)?(youtube\.com|youtu\.be|tiktok\.com|instagram\.com)\//i.test(input.url);
  const duplicate = launch.contributions.some((c) => c.fanName === input.fanName && c.status === "acceptat");
  const offTopic = valid && !duplicate && verdict !== undefined && !verdict.ok;
  const status = valid && !duplicate && !offTopic ? "acceptat" : "respins";
  const reason = !valid
    ? "Linkul nu e de pe YouTube, TikTok sau Instagram."
    : duplicate
      ? "Contul are deja o contribuție acceptată în această campanie."
      : verdict
        ? verdict.reason
      : input.direction === "local"
        ? "Acceptată: continuă materialul propriei echipe."
        : "Acceptată: continuă materialul partenerului din cealaltă țară.";
  const c: Contribution = {
    id: `c${launch.contributions.length + 1}`,
    ...input,
    status,
    reason,
    ...(verdict && valid && !duplicate ? { judge: verdict.judge } : {}),
    createdAt: new Date().toISOString(),
  };
  const counts = { ...launch.relay.counts };
  if (status === "acceptat") counts[input.direction] += 1;
  const unlocked = counts.RO_IT >= launch.relay.thresholds.RO_IT && counts.IT_RO >= launch.relay.thresholds.IT_RO;
  return { ...launch, contributions: [...launch.contributions, c], relay: { ...launch.relay, counts, unlocked } };
}

export const APPROVER_LABEL: Record<string, string> = {
  brand: "brandul",
  manager_ro: "managerul din România",
  partener_it: "partenerul din Italia",
  titular_drepturi: "titularul drepturilor",
};

export function fmt(n: number): string {
  return n.toLocaleString("ro-RO");
}

/** Radarul: din rezultatele lansării propune continuarea. Determinist; AI-ul doar o poate formula. */
export function recommendNext(launch: Launch, talents: Talent[]): { title: string; hypothesis: string; team: string[]; cost: number } {
  // Planul pentru juriu (BRAIN.md): lansarea următoare a brandului e în România, cu echipa românească care a mers.
  // Podul cu altă țară rămâne pentru etapa de după.
  const ro = launch.relay.counts.RO_IT, it = launch.relay.counts.IT_RO;
  const roTeam = launch.team
    .map((s) => talents.find((t) => t.id === s.talentId))
    .filter((t): t is Talent => Boolean(t) && t!.market === "RO");
  const names = roTeam.map((t) => t.name);
  const mine = launch.contributions.filter((c) => c.status === "acceptat");
  const byTalent = (id: string) => mine.filter((c) => c.continuesTalentId === id).length;
  const lead = [...roTeam].sort((a, b) => byTalent(b.id) - byTalent(a.id))[0];
  const hypothesis =
    ro + it === 0
      ? launch.relay.counts.local > 0
        ? `Avem ${launch.relay.counts.local} contribuții locale. Așteptăm prima continuare între cele două direcții; recomandarea se face după releu.`
        : "Nu există încă contribuții. Recomandarea se face după releu."
      : `Din releu: ${mine.length} contribuții acceptate (RO→IT ${ro}, IT→RO ${it})${lead ? `; cel mai continuat material: ${lead.name} (${byTalent(lead.id)})` : ""}. ` +
        `Propunem următoarea lansare a brandului în România, cu aceeași echipă românească (${names.join(", ")}), pe o temă nouă. ` +
        "Podul cu altă țară rămâne pentru etapa de după. E o ipoteză de testat, nu o promisiune.";
  const brand = launch.title.split(":")[0];
  return {
    title: `${brand}, lansarea următoare în România: ${names.slice(0, 2).join(" și ")}, temă nouă`,
    hypothesis,
    team: names,
    cost: launch.cap,
  };
}

const NEXT_STATE: Record<"cerere" | "propunere" | "confirmata", "cerere" | "propunere" | "confirmata" | null> = {
  cerere: "propunere",
  propunere: "confirmata",
  confirmata: null,
};
export function nextOfferState(state: "cerere" | "propunere" | "confirmata") {
  return NEXT_STATE[state];
}
