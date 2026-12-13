// Motorul demo-ului „Cât valorează un «da»?” (discursul Astrei, docs/astra/01-DEMO-ACTUAL.txt), pentru modul demo din /app.
// Pașii, textul de pe ecran și acțiunea reală a fiecărui pas stau aici, în creier. Aplicația doar îi afișează:
//   GET  /api/demo/script          → { steps, current }   (pasul curent e pe server: brandul și telefonul artistului merg sincron)
//   POST /api/demo/script {to}     → face acțiunea pasului `to` (o singură dată) și îl face curent
//   POST /api/demo/script {reset}  → pregătește demo-ul de la zero (pasul 0)
import type { FaimaState } from "./types";

export type Pane = "brand" | "artist" | "both" | "label" | "fan";
export type BrandView = "intro" | "label" | "bursa" | "drepturi" | "oferta" | "aprobarea" | "duel" | "banii" | "final" | "gala" | "onboarding" | "ideas" | "epilog-bani" | "epilog-sezon" | "epilog-next";

export interface DemoStep {
  id: string;
  /** Momentul din discurs (mm:ss). */
  time: string;
  title: string;
  /** Textul de pe ecran: ce spune prezentatorul / ce citește juriul. */
  caption: string;
  /** Unde se uită juriul: brandul, artistul, amândouă, casa de discuri, fanul. */
  focus: Pane;
  /** Ce secțiune a brandului se vede. */
  brandView: BrandView;
  /** Al cui telefon se vede în dreapta (artistul). */
  artistId?: string;
  /** Ce face pasul în creier (pentru butonul „Următorul”). Lipsă = doar se arată. */
  action?: string;
  /** De ce e FAIMA cea mai bună aici: ce face ea și un tabel sau un grup de chat nu poate. O frază. */
  why?: string;
  /** „Ca un om”: ce se scrie pe ecran, literă cu literă, înainte de acțiune (~30 ms pe literă). */
  type?: { pane: "brand" | "artist"; field: string; text: string };
  /** „Ca un om”: ce buton se apasă vizibil (cursor + apăsare), după scriere, înainte de acțiunea din creier. */
  press?: { pane: "brand" | "artist"; label: string };
}

/**
 * Distribuția din /app/demo (decizia utilizatorului, BRAIN.md 17:20): artiștii Global reali, cu pozele oficiale ale clipurilor.
 * Protecții: nicio sumă pe un artist (doar totaluri agregate), niciun refuz sau replică negativă, „scenariu demonstrativ” pe ecran.
 * Cheia e talentul din creier (rolul lui în echipă); numele și poza sunt ce se afișează în demo.
 */
export const DEMO_CAST: Record<string, { name: string; role: string }> = {
  mara: { name: "Alex Velea", role: "artist" },
  vlad: { name: "Zodier", role: "creator" },
  lia: { name: "Irina Rimes", role: "artistă" },
  elia: { name: "AMI", role: "artistă" },
};
/** Brandul afișat în demo (cererea omului, 17:25). Sponsor oficial, cerut de organizatori (confirmat de om, 17:40). Fără logo, doar numele. */
export const DEMO_BRAND = "Coca-Cola";
/**
 * Profilul brandului în aplicația lui (cererea omului, 17:58): Coca-Cola intră în FAIMA și are aplicația ei, personalizată.
 * Avatar în culoarea brandului, cu numele în fontul FAIMA. FĂRĂ logo oficial (marcă înregistrată), până nu-l dau organizatorii.
 */
export const DEMO_BRAND_PROFILE = {
  name: DEMO_BRAND, initials: "CC", color: "#F40009", ink: "#FFFFFF",
  /** Logo-ul (Wikimedia Commons, domeniu public; folosit cu acordul organizatorilor, Coca-Cola e sponsor oficial). */
  logo: "/demo/coca-cola-logo.svg",
  role: "Sponsor oficial · HACKSTAGE 2026", market: "România",
  bio: "Brandul lansează provocări. Artiștii se bat. FAIMA ține evidența.",
  label: "exemplu" as const,
};
export const DEMO_LABEL = "Scenariu demonstrativ · Campanie, buget și răspunsuri simulate · Fără acord comercial atribuit · Nicio sumă atribuită unui artist";

export const DEMO_STEPS: DemoStep[] = [
  // Textele Astrei (pachetul 12, 17:42), adaptate la 12 pași cu duelul. Maximum 2 rânduri: caption = mesajul, why = valoarea.
  // 19:15 (cererea omului): povestea începe cu ARTIȘTII (fiecare își primește aplicația AI), apoi intră Coca-Cola, apoi campania.
  { id: "intrebarea", time: "00:00", title: "Coca-Cola intră în FAIMA", focus: "both", brandView: "onboarding", artistId: "mara",
    caption: "Brand mare, verificat și aprobat. AI-ul îi creează aplicația personalizată.", why: "Fiecare brand primește aplicația lui, gata să lanseze provocări către artiști." },
  { id: "casa-de-discuri", time: "00:12", title: "Artiștii sunt deja în FAIMA", focus: "both", brandView: "label", artistId: "mara",
    caption: "Fiecare artist Global are pe telefon aplicația lui, creată de AI: culorile, fontul, stilul.", why: "Ritmul lor real de pe YouTube îi pune din prima în cursa sezonului." },
  // 19:20 (cererea omului): Coca-Cola scrie ideea, AI-ul îi propune zeci de campanii, Coca-Cola o alege pe a ei.
  { id: "ideile", type: { pane: "brand", field: "Ideea Coca-Cola", text: "Vara asta vrem ca artiștii să înceapă un refren, iar fanii să-l termine." }, press: { pane: "brand", label: "Alege „Vara în 15 secunde”" }, time: "00:24", title: "AI-ul îi dă zeci de idei", focus: "brand", brandView: "ideas",
    caption: "Coca-Cola scrie ideea. AI-ul propune 24 de campanii, iar Coca-Cola o alege pe „Vara în 15 secunde”.", why: "Brandul decide; AI-ul îi multiplică ideile, iar FAIMA le duce la artiști." },
  { id: "organic", type: { pane: "brand", field: "Bugetul campaniei", text: "50.000 €" }, press: { pane: "brand", label: "Aprobă postarea organică" }, time: "00:40", title: "Coca-Cola își trece bugetul", focus: "brand", brandView: "drepturi", action: "Brandul aprobă postarea organică",
    caption: "Coca-Cola își trece bugetul pe telefon: 50.000 €. „Vara în 15 secunde”, postare organică, aprobată.", why: "Aprobarea rămâne legată de această versiune." },
  { id: "platit", type: { pane: "brand", field: "Ce mai cere brandul", text: "Și 14 zile de reclamă plătită." }, press: { pane: "brand", label: "Reclamă plătită, 14 zile" }, time: "00:52", title: "Două cuvinte în plus", focus: "brand", brandView: "drepturi", action: "Reclamă plătită, 14 zile",
    caption: "Reclamă plătită, 14 zile. Cu A: 52.000 €. Aprobarea se anulează.", why: "Cu A, depășirea de 2.000 € blochează lansarea." },
  { id: "inregistrarea-b", press: { pane: "brand", label: "Înregistrarea B" }, time: "01:02", title: "Schimbăm înregistrarea", focus: "brand", brandView: "drepturi", action: "Alege înregistrarea B",
    caption: "Cu B, drepturile sunt incluse. Revenim la 50.000 €.", why: "Versiunea nouă cere aprobări noi." },
  { id: "oferta", type: { pane: "brand", field: "Provocarea pentru artiști", text: "Vara în 15 secunde. Publicul încheie ultimele 3. Postare + 14 zile de reclamă plătită · Înregistrarea B." }, press: { pane: "brand", label: "Trimite oferta și provocarea" }, time: "01:12", title: "Provocarea ajunge la artiști", focus: "both", brandView: "oferta", artistId: "mara", action: "Trimite oferta și provocarea",
    caption: "Coca-Cola trimite „Vara în 15 secunde” celor 4 artiști.", why: "Artistul vede provocarea și condițiile împreună." },
  { id: "accepta", press: { pane: "artist", label: "Accept" }, time: "01:24", title: "Alex Velea se înscrie", focus: "both", brandView: "oferta", artistId: "mara", action: "Artiștii acceptă",
    caption: "Alex Velea acceptă primul. Apoi Zodier, Irina Rimes, AMI. Campania are încă 0 aprobări.", why: "Participarea și lansarea se aprobă separat." },
  { id: "aprobarea", press: { pane: "brand", label: "Aprobă campania" }, time: "01:34", title: "Cine dă undă verde?", focus: "brand", brandView: "aprobarea", action: "Aprobă campania",
    caption: "Toate cele 4 roluri aprobă aceeași versiune. Campania e confirmată.", why: "Managerul vede când poate porni campania." },
  { id: "duelul", time: "01:44", title: "Duelul: cine aduce mai mult?", focus: "both", brandView: "duel", artistId: "mara",
    caption: "Campania e live. Cei 4 se bat pe vizualizări, engagement și continuări.", why: "Câștigătorul duelului primește contractul următor." },
  { id: "banii", time: "02:06", title: "Unde merg banii?", focus: "brand", brandView: "banii",
    caption: "50.000 € în total. Taxa brută FAIMA e 1.000 € (2%).", why: "Onorariile trec prin contractele existente. Fanii nu plătesc." },
  { id: "revine", press: { pane: "brand", label: "Comandă lansarea următoare" }, time: "02:18", title: "Câștigătorul semnează. Banii revin.", focus: "brand", brandView: "banii", action: "Raportul propune lansarea următoare",
    caption: "Coca-Cola comandă lansarea următoare cu câștigătorul duelului.", why: "Taxa primei campanii · 1.000 € brut (2%). A doua comandă, în simulare." },
  { id: "gala", time: "02:30", title: "Gala FAIMA: toată lumea câștigă", focus: "both", brandView: "gala",
    caption: "Platformele primesc engagement, artiștii primesc bani, iar banii din joc îi pun să se bată.", why: "La final, fiecare vrea trofeul acasă. De aici intră banii. Cu ce brief începem?" },
  // 19:30 (cererea omului): EPILOGUL, după Gala, tot cu „Următorul”: restul ideii pentru juriu (la întrebări, după cele 3 minute).
  { id: "bani-zilnic", time: "02:50", title: "De unde vin banii, în fiecare zi", focus: "brand", brandView: "epilog-bani",
    caption: "Taxa din fiecare campanie, abonamentul Club pentru brandurile care revin, Gala la final.", why: "Fiecare provocare plătită de un brand aduce venit. Fanii nu plătesc niciodată." },
  { id: "sezonul", time: "03:05", title: "365 de zile până la Gală", focus: "both", brandView: "epilog-sezon",
    caption: "Beach, Please! aduce lumea 5 zile pe an. NIBIRU, 74. FAIMA, în fiecare zi.", why: "Dueluri în fiecare săptămână, puncte tot anul, trofeele la Gala FAIMA." },
  { id: "urmeaza", time: "03:20", title: "Ce urmează", focus: "both", brandView: "epilog-next",
    caption: "Un pilot de 30 de zile cu un brand și o casă de discuri. Apoi Italia și Spania.", why: "Măsurăm timpul până la aprobare și a doua comandă. Cu ce brief începem?" },
];

type Post = (path: string, body?: unknown) => Promise<{ status: number; data: unknown }>;
const L = "/api/launches/nova-1";

/** Acțiunea reală a fiecărui pas. Idempotentă: dacă starea e deja acolo, nu face nimic. */
export async function runStep(id: string, s: FaimaState, post: Post): Promise<void> {
  const l = s.launches[0];
  const team = l.team.map((x) => x.talentId).filter((x): x is string => Boolean(x));
  switch (id) {
    case "bursa": {
      const o = s.offers.find((x) => x.id === "cerere-1");
      if (o?.state === "cerere") await post("/api/offers/cerere-1");
      return;
    }
    case "organic":
      if (l.approvals.brand !== l.version) await post(`${L}/approve`, { who: "brand", version: l.version });
      return;
    case "platit":
      if (!(l.usage === "paid" && l.track === "A")) await post(`${L}/team`, { usage: "paid", track: "A" });
      return;
    case "inregistrarea-b":
      if (l.track !== "B") await post(`${L}/team`, { usage: "paid", track: "B" });
      return;
    case "oferta":
      if (!Object.keys(l.invites ?? {}).length) await post(`${L}/invite`);
      return;
    case "refuz": {
      if (l.invites?.vlad?.status === "refuzata") return;
      for (const t of team.filter((x) => x !== "vlad")) if (l.invites?.[t]?.status !== "acceptata") await post(`${L}/respond`, { talentId: t, answer: "accept" });
      await post(`${L}/respond`, { talentId: "vlad", answer: "refuz" });
      return;
    }
    case "tudor":
      if (l.invites?.tudor && l.invites.tudor.status !== "acceptata") await post(`${L}/respond`, { talentId: "tudor", answer: "accept" });
      return;
    case "revine": {
      // Lansarea se încheie (confirmată, deci banii ei contează), Radarul propune continuarea în România, Bursa o confirmă.
      if (l.status === "confirmata") await post(`${L}/finish`);
      const fresh = (await post("/api/state-snapshot")).data as FaimaState | null;
      const offers = (fresh ?? s).offers;
      const next = offers.find((o) => o.fromLaunchId === l.id && o.state !== "confirmata");
      if (next) await post(`/api/offers/${next.id}`);
      return;
    }
    case "accepta":
      for (const t of team) if (l.invites?.[t] && l.invites[t].status !== "acceptata") await post(`${L}/respond`, { talentId: t, answer: "accept" });
      return;
    case "aprobarea":
      if (l.status !== "confirmata") for (const w of l.requiredApprovals) if (l.approvals[w] !== l.version) await post(`${L}/approve`, { who: w, version: l.version });
      return;
    default:
      return;
  }
}

/**
 * Duelul (player vs player) pentru pasul „duelul”. Ordinea vine din ritmul OBSERVAT (vizualizări pe oră, YouTube public).
 * Vizualizările campaniei sunt ESTIMATE din ritm (48 h). Engagementul și continuările de la fani sunt SIMULATE. Fără bani pe artiști.
 */
export interface DuelRow { id: string; name: string; thumbnail: string | null; viewsPerHour: number | null; views48h: number | null; engagement: number; continuations: number; score: number; rank: number }
/** Scorul FAIMA al duelului: fanii contează cel mai mult (o continuare = 10 puncte). Simulat; formula stă pe ecran. */
export const DUEL_FORMULA = "Scor FAIMA = vizualizări ÷ 100 + 10 × continuările fanilor + 20 × engagement %";
const duelScore = (views: number, continuations: number, engagement: number) => Math.round(views / 100 + 10 * continuations + 20 * engagement);
export interface DuelFrame { at: string; eventIndex: number; rows: { id: string; name: string; views: number; engagement: number; continuations: number; score: number; rank: number }[] }
export interface DuelEvent { at: string; artistId: string; name: string; thumbnail: string | null; text: string; label: "simulat" | "estimat" }
export function duel(cast: Record<string, { name: string; thumbnail: string | null; viewsPerHour: number | null }>): { rows: DuelRow[]; winner: string | null; labels: Record<string, string>; formula: string; feed: DuelEvent[]; frames: DuelFrame[]; overtakes: string[] } {
  const rows = Object.entries(cast).map(([id, c], i) => {
    const vph = c.viewsPerHour ?? 0;
    return { id, name: c.name, thumbnail: c.thumbnail, viewsPerHour: c.viewsPerHour, views48h: c.viewsPerHour == null ? null : Math.round(vph * 48),
      engagement: Math.round((4.2 + ((vph % 97) / 97) * 3.1 + i * 0.3) * 10) / 10, continuations: Math.round(vph / 8) + 40, score: 0, rank: 0 };
  }).map((r) => ({ ...r, score: duelScore(r.views48h ?? 0, r.continuations, r.engagement) }))
    .sort((a, b) => b.score - a.score).map((r, i) => ({ ...r, rank: i + 1 }));
  // Cadrele clasamentului: cifrele fiecăruia (cumulat) la fiecare moment, ca clasamentul să se reordoneze live.
  // Ritmuri diferite: locul 2 explodează la început, locul 1 pornește încet și termină primul; ordinea finală = ritmul observat.
  const shape: Record<number, (t: number) => number> = {
    1: (t) => Math.pow(t, 1.7),
    2: (t) => Math.pow(t, 0.45),
    3: (t) => Math.pow(t, 0.9),
    4: (t) => Math.pow(t, 1.0),
  };
  const hours = (at: string) => { const [h, m] = at.split(":").map(Number); return h + m / 60; };
  const TIMES = ["0:05", "0:12", "0:20", "0:31", "1:10", "2:40", "6:00", "24:00", "48:00"];
  const frames: DuelFrame[] = TIMES.map((at, eventIndex) => {
    const t = Math.min(1, hours(at) / 48);
    const cur = rows.map((r) => {
      const f = (shape[r.rank] ?? ((x: number) => x))(t);
      const views = Math.round((r.views48h ?? 0) * f), engagement = Math.round(r.engagement * (0.6 + 0.4 * f) * 10) / 10, continuations = Math.round(r.continuations * f);
      return { id: r.id, name: r.name, views, engagement, continuations, score: duelScore(views, continuations, engagement), rank: 0 };
    }).sort((a, b) => b.score - a.score).map((r, k) => ({ ...r, rank: k + 1 }));
    return { at, eventIndex, rows: cur };
  });
  // Depășirile, calculate din cadre: „Alex Velea urcă pe locul 2”…
  const overtakes: string[] = [];
  const climbs: Record<number, { name: string; rank: number }[]> = {};
  for (let k = 1; k < frames.length; k++) {
    const prev = new Map(frames[k - 1].rows.map((r) => [r.id, r.rank]));
    for (const r of frames[k].rows) { const p0 = prev.get(r.id); if (p0 && r.rank < p0) { overtakes.push(`${frames[k].at}: ${r.name} urcă pe locul ${r.rank}`); (climbs[k] ??= []).push({ name: r.name, rank: r.rank }); } }
  }
  // Fluxul live: un eveniment pe cadru, scris din cifrele cadrului (simulat / estimat, fără bani).
  const fmt = (n: number) => n.toLocaleString("ro-RO");
  /** „12 continuări”, „64 de continuări” (româna pune „de” de la 20 în sus). */
  const de = (n: number, word: string) => `${fmt(n)} ${n % 100 >= 20 || (n >= 100 && n % 100 === 0) ? "de " : ""}${word}`;
  const row = (rank: number) => rows[rank - 1];
  const at = (k: number, rank: number) => frames[k].rows.find((x) => x.id === row(rank)?.id);
  const ev = (k: number, r: DuelRow | undefined, text: string, label: DuelEvent["label"] = "simulat"): DuelEvent[] =>
    r ? [{ at: TIMES[k], artistId: r.id, name: r.name, thumbnail: r.thumbnail, text, label }] : [];
  const lead = (k: number) => frames[k].rows[0];
  const climbText = (k: number, fallback: string) => climbs[k]?.[0] ? `urcă pe locul ${climbs[k][0].rank}` : fallback;
  const feed: DuelEvent[] = [
    ...ev(0, row(1), "a postat refrenul provocării"),
    ...ev(1, row(2), (at(1, 2)?.views ?? 0) > 0 ? `a postat varianta nouă, cu un vers nou, și conduce: ${de(at(1, 2)?.views ?? 0, "vizualizări")}` : "a postat varianta nouă, cu un vers nou, și trece în frunte", "estimat"),
    ...ev(2, row(3), "a răspuns cu un clip live din concert"),
    ...ev(3, row(4), "a postat refrenul, acustic"),
    ...ev(4, row(2), (at(4, 2)?.continuations ?? 0) > 0 ? `a primit ${de(at(4, 2)?.continuations ?? 0, "continuări")} de la fani` : "primește primele continuări de la fani"),
    ...ev(5, row(3), (at(5, 3)?.views ?? 0) > 0 ? `ține ritmul: ${de(at(5, 3)?.views ?? 0, "vizualizări")}` : "ține ritmul", "estimat"),
    ...ev(6, row(1), `${climbText(6, "intră în cursă")}: fanii încep să-i continue refrenul`, "simulat"),
    ...ev(7, row(1), `${climbText(7, "urcă")}: fanii i-au trimis ${de(at(7, 1)?.continuations ?? 0, "continuări")} după un duet și se apropie de ${lead(7).name}: ${fmt(at(7, 1)?.score ?? 0)} față de ${fmt(lead(7).score)} de puncte`, "simulat"),
    ...ev(8, row(1), `trece pe locul 1 cu ${fmt(row(1)?.score ?? 0)} de puncte FAIMA, cele mai multe continuări de la fani. Semnează contractul următor.`, "simulat"),
  ];
  return { rows, winner: rows[0]?.name ?? null, labels: { viewsPerHour: "observat", views48h: "estimat", engagement: "simulat", continuations: "simulat", score: "simulat" }, formula: DUEL_FORMULA, feed, frames, overtakes };
}

/**
 * Sezonul FAIMA pentru aplicația artistului (cererea omului, 17:58): competiția e cheia. Artiștii adună puncte tot anul,
 * insigne, contracte câștigate, iar la final Gala FAIMA dă trofeele. Totul SIMULAT, se schimbă pe pași:
 * după duel, câștigătorul trece pe locul 1 al sezonului; după „revine”, are un contract în plus. FĂRĂ sume lângă artiști.
 */
export interface SeasonRow { id: string; name: string; thumbnail: string | null; rank: number; points: number; delta: number; badges: string[]; contractsWon: number; streakDays: number }
export function seasonView(
  cast: Record<string, { name: string; thumbnail: string | null; viewsPerHour: number | null }>,
  current: number,
): { day: number; total: number; gala: string; trophies: string[]; rows: SeasonRow[]; leader: string | null; label: "simulat" } {
  const at = (id: string) => DEMO_STEPS.findIndex((s) => s.id === id);
  const d = duel(cast);
  const start = d.frames[0]?.rows ?? []; // ordinea de la începutul duelului: cine conducea sezonul înainte
  const final = d.rows; // ordinea finală a duelului (ritmul observat)
  const BASE = [1240, 1170, 1050, 990];
  const BONUS = [500, 200, 120, 80];
  const accepted = current >= at("accepta");
  const duelDone = current >= at("duelul"); // la pasul duelului, telefonul arată cursa live din duel.frames, apoi victoria și noul loc în sezon
  const signed = current >= at("revine");
  const rows: SeasonRow[] = Object.entries(cast).map(([id, c]) => {
    const r0 = start.findIndex((x) => x.id === id);
    const rf = final.findIndex((x) => x.id === id);
    const delta = duelDone && rf >= 0 ? BONUS[rf] ?? 0 : 0;
    const badges = ["Seria de 7 zile"];
    if (accepted) badges.push(`Provocarea ${DEMO_BRAND} acceptată`);
    if (duelDone && rf === 0) badges.push(`Câștigătorul duelului ${DEMO_BRAND}`);
    return { id, name: c.name, thumbnail: c.thumbnail, rank: 0, points: (BASE[r0] ?? 900) + delta, delta,
      badges, contractsWon: 1 + (signed && rf === 0 ? 1 : 0), streakDays: 7 + (r0 >= 0 ? 3 - r0 : 0) };
  }).sort((a, b) => b.points - a.points).map((r, i) => ({ ...r, rank: i + 1 }));
  return {
    day: 1, total: 365, gala: "Gala FAIMA, la finalul sezonului (propunere)",
    trophies: ["Artistul anului FAIMA", "Duelul anului", "Engagementul anului", "Comunitatea anului"],
    rows, leader: rows[0]?.name ?? null, label: "simulat",
  };
}
