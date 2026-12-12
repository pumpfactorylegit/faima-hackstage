// AI-ul explică propunerea de echipă. Calculele și blocajele rămân în lib/logic.ts.
// Dacă nu există GEMINI_API_KEY sau apelul eșuează, explicația vine din reguli și e etichetată ca atare.
import type { Launch, Talent, TalentBrief, TeamSlot, Track } from "./types";
import { SLOT_LABEL, fmt } from "./logic";

// ---------- Starea AI-ului: comutator manual și siguranță automată ----------
// Pe scenă nu avem voie să așteptăm după o rețea moartă: după 2 eșecuri la rând, AI-ul stă 60 s pe pauză
// și totul merge instant pe reguli (etichetate „reguli” / „exemplu pregătit”). Operatorul îl poate opri și manual.

export interface AiStatus {
  configured: boolean;
  mode: "auto" | "off";
  pausedUntil: string | null;
  consecutiveFails: number;
  calls: number;
  okCalls: number;
  lastOkAt: string | null;
  lastFailAt: string | null;
  lastError: string | null;
}

type AiState = Omit<AiStatus, "configured" | "pausedUntil"> & { pausedUntilMs: number };
const gs = globalThis as typeof globalThis & { __faimaAi?: AiState };
function ai(): AiState {
  if (!gs.__faimaAi) {
    gs.__faimaAi = { mode: process.env.FAIMA_AI === "off" ? "off" : "auto", pausedUntilMs: 0, consecutiveFails: 0, calls: 0, okCalls: 0, lastOkAt: null, lastFailAt: null, lastError: null };
  }
  return gs.__faimaAi;
}

export function getAiStatus(): AiStatus {
  const a = ai();
  const { pausedUntilMs, ...rest } = a;
  return { configured: Boolean(process.env.GEMINI_API_KEY), ...rest, pausedUntil: pausedUntilMs > Date.now() ? new Date(pausedUntilMs).toISOString() : null };
}

export function setAiMode(mode: "auto" | "off"): AiStatus {
  const a = ai();
  a.mode = mode;
  if (mode === "auto") { a.pausedUntilMs = 0; a.consecutiveFails = 0; }
  return getAiStatus();
}

/** true dacă un apel AI are sens acum (cheie, comutator pornit, siguranța nu e declanșată). */
export function aiAvailable(): boolean {
  const a = ai();
  return Boolean(process.env.GEMINI_API_KEY) && a.mode === "auto" && Date.now() >= a.pausedUntilMs;
}

async function callOnce(prompt: string, opts: { temperature?: number; json?: boolean }): Promise<{ text: string | null; status?: number; error?: string }> {
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL || "gemini-3.5-flash-lite"}:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY ?? "")}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: opts.temperature ?? 0.2, ...(opts.json ? { responseMimeType: "application/json" } : {}) },
        }),
        signal: AbortSignal.timeout(6000),
      },
    );
    if (!res.ok) return { text: null, status: res.status, error: `HTTP ${res.status}` };
    const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
    const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("").trim();
    return text ? { text } : { text: null, error: "răspuns gol" };
  } catch (e) {
    return { text: null, error: e instanceof Error ? e.name : "eroare" };
  }
}

/** Un apel Gemini. Întoarce textul sau null (fără cheie, AI oprit, siguranță declanșată, eroare). La 503/429 mai încearcă o dată. */
export async function gemini(prompt: string, opts: { temperature?: number; json?: boolean } = {}): Promise<string | null> {
  if (!aiAvailable()) return null;
  const a = ai();
  a.calls++;
  let r = await callOnce(prompt, opts);
  if (!r.text && (r.status === 503 || r.status === 429)) {
    console.warn(`[gemini] ${r.error}, reîncerc`);
    await new Promise((ok) => setTimeout(ok, 500));
    r = await callOnce(prompt, opts);
  }
  if (r.text) {
    a.okCalls++;
    a.consecutiveFails = 0;
    a.lastOkAt = new Date().toISOString();
    return r.text;
  }
  a.consecutiveFails++;
  a.lastFailAt = new Date().toISOString();
  a.lastError = r.error ?? "eroare";
  console.warn(`[gemini] ${a.lastError}`);
  if (a.consecutiveFails >= 2) {
    a.pausedUntilMs = Date.now() + 60_000;
    console.warn("[gemini] siguranța: AI pe pauză 60 s, merg pe reguli");
  }
  return null;
}

// ---------- Brief-ul adaptat în limba talentului ----------

const ROLE_IT: Record<Talent["role"], string> = { artist: "artista", streamer: "streamer", youtuber: "youtuber", creator: "creator" };

const PRODUCT_IT: Record<string, string> = { "căști": "cuffie" };

/** Punctele forte ale partenerilor italieni, în italiană. Fără bani: nu punem prețuri pe oameni. */
const STRENGTHS_IT: Record<string, string[]> = {
  elia: ["serie video su Milano", "cerca una colonna sonora originale", "vuole un episodio su Bucarest"],
  marco: ["creator di Torino, pubblico più ampio"],
};

/** Punctele forte fără mențiuni de bani, în limba brief-ului. */
function strengthsFor(talent: Talent): string[] {
  if (talent.market === "IT" && STRENGTHS_IT[talent.id]) return STRENGTHS_IT[talent.id];
  return talent.strengths.map((x) => x.replace(/,?\s*onorariu[^,]*/gi, "").trim()).filter(Boolean);
}

/** Brief-ul italian nu are voie să conțină română, în afară de titlul lansării (nume propriu). */
function looksRomanian(text: string, title: string): boolean {
  const t = text.split(title).join(" ");
  if (/[ăâîșşțţ]/i.test(t)) return true;
  // cuvinte românești frecvente și articolul hotărât „-ul” (finalul, pragul, releul), rar în italiană
  return /\b(și|să|este|pentru|care|prag\w*|lansar\w*|releu\w*|\w{3,}ul)\b/i.test(t);
}

/** Ce face concret fiecare rol în releu. Doar artistul român deschide. */
const SLOT_TASK: Record<TeamSlot["slot"] | "candidat", string> = {
  artist_ro: "deschide releul: 15 secunde cu un final deschis, pe care îl continuă partenerul din Italia",
  streamer_ro: "NU deschide releul; transformă materialul de deschidere într-o provocare live pentru comunitatea lui",
  youtuber_ro: "NU deschide releul; filmează povestea din spatele materialului și o duce spre comunitatea lui",
  partner_it: "NU deschide releul; continuă din Italia materialul românesc și întoarce provocarea spre România",
  candidat: "nu e încă în echipa propusă; poate trimite un pitch",
};

const SLOT_IT: Record<TeamSlot["slot"], string> = {
  artist_ro: "artista romeno", streamer_ro: "streamer romeno", youtuber_ro: "youtuber romeno", partner_it: "partner in Italia",
};
const SLOT_TASK_IT: Record<TeamSlot["slot"] | "candidat", string> = {
  artist_ro: "apre la staffetta con 15 secondi e un finale aperto",
  streamer_ro: "NON apre la staffetta; trasforma il materiale di apertura in una sfida live",
  youtuber_ro: "NON apre la staffetta; racconta la storia dietro il materiale",
  partner_it: "NON apre la staffetta; continua dall'Italia il materiale arrivato dalla Romania e rilancia la sfida verso la Romania",
  candidat: "non è ancora nella squadra proposta; può inviare un pitch",
};

function briefFactsIt(launch: Launch, talent: Talent, talents: Talent[], brandName: string, product: string) {
  const slot = launch.team.find((s) => s.talentId === talent.id);
  const th = launch.relay.thresholds;
  return {
    brand: `${brandName} (brand fittizio)`,
    prodotto: product,
    campagna: launch.title,
    mercati: ["Romania", "Italia"],
    versione_offerta: launch.version,
    talento: { nome: talent.name, ruolo: ROLE_IT[talent.role], punti_di_forza: strengthsFor(talent) },
    ruolo_nella_squadra: slot ? SLOT_IT[slot.slot] : "candidato",
    cosa_fa_nella_staffetta: SLOT_TASK_IT[slot?.slot ?? "candidat"],
    partner: launch.team
      .filter((s) => s.talentId && s.talentId !== talent.id)
      .map((s) => ({ ruolo: SLOT_IT[s.slot], nome: talents.find((t) => t.id === s.talentId)?.name ?? null })),
    utilizzo: launch.usage === "paid" ? "pubblicità a pagamento per 14 giorni" : "organico",
    variante_del_brano: launch.track,
    staffetta:
      "L'artista romeno apre con 15 secondi e un finale aperto. Il partner italiano continua e rilancia la sfida. " +
      `I fan continuano il materiale dell'altra comunità. Due barre: RO→IT (soglia ${th.RO_IT}) e IT→RO (soglia ${th.IT_RO}). ` +
      "Quando entrambe raggiungono la soglia, si sblocca il finale comune.",
    regole: ["i fan non pagano mai", "ogni contributo ha il link del materiale continuato", "ogni cambio di condizioni crea una nuova versione dell'offerta"],
  };
}

function briefFacts(launch: Launch, talent: Talent, talents: Talent[], brandName: string, product: string) {
  const slot = launch.team.find((s) => s.talentId === talent.id);
  const partners = launch.team
    .filter((s) => s.talentId && s.talentId !== talent.id)
    .map((s) => ({ rol: SLOT_LABEL[s.slot], nume: talents.find((t) => t.id === s.talentId)?.name ?? null, piata: talents.find((t) => t.id === s.talentId)?.market }));
  return {
    brand: `${brandName} (brand fictiv)`,
    produs: product,
    lansare: launch.title,
    piete: launch.markets,
    versiunea_ofertei: launch.version,
    talent: { nume: talent.name, rol: talent.role, piata: talent.market, puncte_forte: strengthsFor(talent) },
    rol_in_echipa: slot ? SLOT_LABEL[slot.slot] : "candidat (nu e încă în echipa propusă)",
    ce_face_in_releu: SLOT_TASK[slot?.slot ?? "candidat"],
    parteneri: partners,
    utilizare: launch.usage === "paid" ? "reclamă plătită 14 zile" : "organic",
    varianta_piesei: launch.track,
    releul:
      "Artistul român începe cu 15 secunde și un final deschis. Partenerul din Italia continuă și întoarce provocarea. " +
      `Fanii continuă materialul celeilalte comunități. Două bare: RO→IT (prag ${launch.relay.thresholds.RO_IT}) și IT→RO (prag ${launch.relay.thresholds.IT_RO}). ` +
      "Când ambele ating pragul, se deblochează finalul comun.",
    reguli: ["fanii nu plătesc niciodată", "fiecare contribuție are linkul materialului continuat", "orice schimbare de condiții creează o versiune nouă a ofertei"],
  };
}

function templateBrief(launch: Launch, talent: Talent, talents: Talent[], brandName: string, product: string): { text: string; summaryRo: string } {
  const slot = launch.team.find((s) => s.talentId === talent.id);
  const ro = launch.team.filter((s) => s.slot !== "partner_it" && s.talentId).map((s) => talents.find((t) => t.id === s.talentId)?.name).filter(Boolean);
  const th = launch.relay.thresholds;
  const strength = strengthsFor(talent)[0] ?? "";
  if (talent.market === "IT") {
    const text =
      `Ciao ${talent.name}! ${brandName} (brand fittizio, ${product}) ti propone «${launch.title}», un ponte tra Romania e Italia. ` +
      `${ro.length ? `${ro.join(", ")} apr${ro.length > 1 ? "ono" : "e"} con 15 secondi e un finale aperto.` : "Il talento rumeno apre con 15 secondi e un finale aperto."} ` +
      `Tu continui la storia dal tuo punto di vista${strength ? ` (${strength})` : ""} e rilanci la sfida verso la Romania. ` +
      `I fan italiani continuano il materiale rumeno e viceversa: due barre, RO→IT (${th.RO_IT}) e IT→RO (${th.IT_RO}). ` +
      `Quando entrambe arrivano alla soglia si sblocca il finale comune. I fan non pagano mai. Versione dell'offerta: ${launch.version}.`;
    const summaryRo = `Brief în italiană pentru ${talent.name}: continuă povestea din Italia${strength ? ` (${strength})` : ""} și întoarce provocarea spre România; finalul comun se deblochează la ${th.RO_IT}/${th.IT_RO}.`;
    return { text, summaryRo };
  }
  const role = slot ? SLOT_LABEL[slot.slot] : talent.role;
  const text =
    `Salut, ${talent.name}! ${brandName} (brand fictiv, ${product}) îți propune „${launch.title}”, un pod România ↔ Italia. ` +
    (slot?.slot === "artist_ro"
      ? `Tu deschizi: 15 secunde cu un final deschis${strength ? ` (${strength})` : ""}. Partenerul din Italia continuă și întoarce provocarea. `
      : `Rolul tău: ${role}${strength ? `, ${strength}` : ""}. Duci mai departe materialul de deschidere spre comunitatea ta. `) +
    `Fanii continuă materialul celeilalte comunități: două bare, RO→IT (${th.RO_IT}) și IT→RO (${th.IT_RO}). Când ambele ating pragul, se deblochează finalul comun. ` +
    `Fanii nu plătesc niciodată. Versiunea ofertei: ${launch.version}.`;
  return { text, summaryRo: `Brief în română pentru ${talent.name} (${role}).` };
}

export async function writeBrief(
  launch: Launch,
  talent: Talent,
  talents: Talent[],
  brandName: string,
  product: string,
): Promise<TalentBrief> {
  const lang: TalentBrief["lang"] = talent.market === "IT" ? "it" : "ro";
  const base = { talentId: talent.id, lang, version: launch.version, createdAt: new Date().toISOString() };
  const prod = lang === "it" ? PRODUCT_IT[product] ?? product : product;
  const fallback = templateBrief(launch, talent, talents, brandName, prod);
  const facts = lang === "it" ? briefFactsIt(launch, talent, talents, brandName, prod) : briefFacts(launch, talent, talents, brandName, prod);
  const json = '{"text": "...", "summaryRo": "..."}';
  const prompt =
    lang === "it"
      ? `Sei il coordinatore di una campagna FAIMA. Scrivi il brief per ${talent.name} (${ROLE_IT[talent.role]} in Italia) ` +
        "SOLO IN ITALIANO, massimo 5 frasi brevi, dando del tu, adattato al suo stile (punti_di_forza). " +
        "Di' cosa fa concretamente nella staffetta (cosa_fa_nella_staffetta, rispettalo esattamente), con chi si collega e quando si sblocca il finale comune. " +
        "Il titolo della campagna resta com'è (nome proprio). Usa SOLO i fatti qui sotto. Non inventare cifre, somme, date, nomi, luoghi o promesse. Non parlare di soldi o compensi. Di' che il brand è fittizio. " +
        `Rispondi SOLO con JSON ${json}: "text" in italiano, "summaryRo" una frase in rumeno su cosa gli si chiede.\n` +
        JSON.stringify(facts)
      : `Ești coordonatorul unei campanii FAIMA. Scrie brief-ul pentru ${talent.name} (${talent.role} din România), ` +
        "în ROMÂNĂ, cu diacritice, în maximum 5 propoziții scurte, la persoana a doua, adaptat stilului lui (puncte_forte). " +
        "Spune ce face concret în releu (ce_face_in_releu, respectă-l exact), cu cine se leagă și când se deblochează finalul comun. " +
        "Folosește DOAR faptele de mai jos. Nu inventa cifre, sume, date, nume, locuri sau promisiuni. Nu menționa bani sau onorarii. Precizează că brandul e fictiv. " +
        `Răspunde DOAR cu JSON ${json}: "text" e brief-ul, "summaryRo" o propoziție: ce i se cere.\n` +
        JSON.stringify(facts);

  let why = "AI indisponibil (fără cheie, oprit sau pe pauză)";
  for (let attempt = 0; attempt < 3 && aiAvailable(); attempt++) {
    const t0 = Date.now();
    const raw = await gemini(prompt, { temperature: 0.3, json: true });
    if (!raw) {
      why = "apel eșuat";
      if (Date.now() - t0 < 3000) continue; // 503/429 vin repede: mai încercăm o dată
      break; // după un timeout nu mai ținem ecranul încă 8 secunde
    }
    let j: { text?: unknown; summaryRo?: unknown };
    try {
      j = JSON.parse(raw.replace(/^```(?:json)?\s*|\s*```$/g, ""));
    } catch {
      why = "JSON invalid"; continue;
    }
    const text = typeof j.text === "string" ? j.text.trim() : "";
    if (text.length < 40) { why = "text prea scurt"; continue; }
    if (lang === "it" && looksRomanian(text, launch.title)) { why = "nu e în italiană"; continue; }
    return {
      ...base,
      text,
      summaryRo: typeof j.summaryRo === "string" && j.summaryRo.trim() ? j.summaryRo.trim() : fallback.summaryRo,
      source: "ai",
    };
  }
  console.warn(`[brief] ${talent.id} v${launch.version}: șablon (${why})`);
  return { ...base, ...fallback, source: "exemplu pregătit" };
}

type Note = { text: string; source: Launch["teamNoteSource"] };

function rulesNote(launch: Launch, talents: Talent[], feasible: Track[]): string {
  const parts: string[] = [];
  for (const s of launch.team) {
    const t = talents.find((x) => x.id === s.talentId);
    parts.push(t ? `${SLOT_LABEL[s.slot]}: ${t.name}, ${s.reason}.` : `${SLOT_LABEL[s.slot]}: ${s.reason}.`);
  }
  if (!launch.withinCap) {
    const other = feasible.filter((tr) => tr !== launch.track);
    parts.push(
      other.length
        ? `Varianta ${launch.track} depășește plafonul cu ${fmt(launch.total - launch.cap)} €. Varianta ${other[0]} a piesei încape în ${fmt(launch.cap)} €, dar cere din nou aprobările.`
        : launch.usage === "paid"
          ? `Nicio variantă nu încape în plafonul de ${fmt(launch.cap)} €. Trebuie renegociat bugetul sau revenit la utilizarea organică.`
          : `Nicio variantă nu încape în plafonul de ${fmt(launch.cap)} €. Trebuie renegociat bugetul sau ales alt talent.`,
    );
  }
  parts.push(`Versiunea ${launch.version}: toate aprobările trebuie date din nou.`);
  return parts.join(" ");
}

export async function explainTeam(launch: Launch, talents: Talent[], feasible: Track[]): Promise<Note> {
  const fallback = rulesNote(launch, talents, feasible);
  if (!aiAvailable()) return { text: fallback, source: "reguli" };
  const facts = {
    lansare: launch.title,
    piete: launch.markets,
    utilizare: launch.usage,
    varianta_piesei: launch.track,
    plafon: launch.cap,
    total: launch.total,
    in_plafon: launch.withinCap,
    variante_fezabile: feasible,
    echipa: launch.team.map((s) => ({ rol: SLOT_LABEL[s.slot], talent: talents.find((t) => t.id === s.talentId)?.name ?? null, motiv: s.reason })),
    blocaje: launch.blockers,
  };
  const prompt =
    "Ești asistentul unui manager de campanie. Explică în română, în maximum 4 propoziții scurte, propunerea de echipă și ce trebuie decis acum. " +
    "Folosește DOAR faptele de mai jos. Nu inventa cifre, nume sau aprobări. " +
    "Dacă totalul depășește plafonul și lista variante_fezabile NU e goală, recomandă explicit varianta fezabilă a piesei (ex.: „treceți pe varianta B”) și spune că aprobările trebuie date din nou. " +
    "Doar dacă variante_fezabile e goală, spune clar că nu există o variantă fezabilă și ce trebuie renegociat.\n" +
    JSON.stringify(facts);
  const text = await gemini(prompt);
  return text ? { text, source: "ai" } : { text: fallback, source: "reguli" };
}

// ---------- Ideea de pitch: AI-ul propune, talentul decide ----------

export async function suggestPitch(
  launch: Launch,
  talent: Talent,
  talents: Talent[],
  brandName: string,
  product: string,
): Promise<{ text: string; source: "ai" | "exemplu pregătit"; lang: "ro" | "it" }> {
  const lang: "ro" | "it" = talent.market === "IT" ? "it" : "ro";
  const prod = lang === "it" ? PRODUCT_IT[product] ?? product : product;
  const strength = strengthsFor(talent)[0] ?? "";
  const fallback =
    lang === "it"
      ? `Riprendo il finale aperto dalla Romania${strength ? ` con il mio stile (${strength})` : ""}: 15 secondi, poi rilancio la sfida ai fan rumeni.`
      : `Încep cu 15 secunde${strength ? ` în stilul meu (${strength})` : ""} și las un final deschis pe care îl continuă partenerul din Italia.`;
  const facts = lang === "it" ? briefFactsIt(launch, talent, talents, brandName, prod) : briefFacts(launch, talent, talents, brandName, prod);
  const prompt =
    lang === "it"
      ? "Proponi UNA idea di pitch per questo talento, SOLO IN ITALIANO, in prima persona, massimo 2 frasi (circa 30 parole): cosa fa concretamente nei suoi 15 secondi, nel suo stile (punti_di_forza), rispettando cosa_fa_nella_staffetta. " +
        "Usa solo i fatti sotto, niente soldi, niente persone reali, niente promesse di risultati. Solo il testo, senza virgolette.\n" + JSON.stringify(facts)
      : "Propune O idee de pitch pentru acest talent, în ROMÂNĂ, cu diacritice, la persoana întâi, maximum 2 propoziții (cam 30 de cuvinte): ce face concret în cele 15 secunde, în stilul lui (puncte_forte), respectând ce_face_in_releu. " +
        "Folosește doar faptele de mai jos, fără bani, fără persoane reale, fără promisiuni de rezultate. Doar textul, fără ghilimele.\n" + JSON.stringify(facts);
  const raw = await gemini(prompt, { temperature: 0.8 });
  const text = raw?.replace(/^["„“]+|["”“]+$/g, "").trim();
  if (text && text.length > 20 && text.length < 400 && !(lang === "it" && looksRomanian(text, launch.title))) return { text, source: "ai", lang };
  return { text: fallback, source: "exemplu pregătit", lang };
}

// ---------- Brief-ul pentru etapa 1: lansarea pornește cu publicul din România ----------

export async function writeStageOneBrief(
  launch: Launch,
  talent: Talent,
  teamNames: string[],
  brandName: string,
  product: string,
): Promise<TalentBrief> {
  const base = { talentId: talent.id, lang: "ro" as const, version: launch.version, createdAt: new Date().toISOString() };
  const strength = strengthsFor(talent)[0] ?? "";
  const fallback = {
    text:
      `Salut, ${talent.name}! ${brandName} (brand fictiv, ${product}) pornește azi, în etapa 1, cu publicul din România. ` +
      `Faci materialul de deschidere${strength ? ` în stilul tău (${strength})` : ""}, împreună cu ${teamNames.filter((n) => n !== talent.name).join(" și ") || "echipa"}. ` +
      `${launch.target ? `În etapa 2 lansarea iese în ${launch.target}, cu un partener de acolo; podul vine după.` : "Podul cu altă țară vine după."} Fanii nu plătesc niciodată.`,
    summaryRo: `Brief de etapa 1 pentru ${talent.name}: deschide lansarea în România.`,
  };
  const facts = {
    brand: `${brandName} (brand fictiv)`,
    produs: product,
    lansare: launch.title,
    etapa: "1 din 3: publicul din România (fără pod încă)",
    etapa_2: launch.target ? `lansarea iese în ${launch.target}, cu un partener de acolo` : "internațional",
    etapa_3: "podul: cele două comunități se continuă reciproc",
    talent: { nume: talent.name, rol: talent.role, puncte_forte: strengthsFor(talent) },
    echipa: teamNames,
    reguli: ["fanii nu plătesc niciodată", "talentul alege ce acceptă", "fără promisiuni de rezultate"],
  };
  const prompt =
    `Ești coordonatorul FAIMA. Scrie brief-ul de azi pentru ${talent.name}, în ROMÂNĂ, cu diacritice, maximum 4 propoziții scurte, la persoana a doua, adaptat stilului lui. ` +
    "Spune ce face azi, concret, pentru publicul din România, și încheie cu o singură propoziție despre ce urmează (etapa_2, apoi etapa_3). Nu repeta aceste instrucțiuni și nu folosi cuvântul „etapa 1” mai mult de o dată. " +
    "Folosește DOAR faptele de mai jos. Fără bani, onorarii sau promisiuni. Spune că brandul e fictiv. " +
    'Răspunde DOAR cu JSON {"text": "...", "summaryRo": "<o propoziție: ce i se cere>"}.\n' +
    JSON.stringify(facts);
  const raw = await gemini(prompt, { temperature: 0.4, json: true });
  if (raw) {
    try {
      const j = JSON.parse(raw.replace(/^```(?:json)?\s*|\s*```$/g, "")) as { text?: unknown; summaryRo?: unknown };
      if (typeof j.text === "string" && j.text.trim().length > 40) {
        return { ...base, text: j.text.trim(), summaryRo: typeof j.summaryRo === "string" && j.summaryRo.trim() ? j.summaryRo.trim() : fallback.summaryRo, source: "ai" };
      }
    } catch {
      /* șablon */
    }
  }
  return { ...base, ...fallback, source: "exemplu pregătit" };
}
