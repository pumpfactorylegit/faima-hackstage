// FAIMA v5.1: contractul comun de date dintre laptopul A (API, date) și laptopul B (ecrane).
// Se schimbă doar cu acord. Orice schimbare se notează în HANDOFF.md.

/** Proveniența unei cifre. Pe ecran, fiecare cifră își arată eticheta. */
export type Provenance = "observat" | "estimat" | "simulat";

export type Market = "RO" | "IT";
export type Role = "artist" | "streamer" | "youtuber" | "creator";
export type Usage = "organic" | "paid";
export type Track = "A" | "B";
export type Direction = "RO_IT" | "IT_RO";

export interface Talent {
  id: string;
  name: string;
  role: Role;
  market: Market;
  /** true = artist Global Records real (date publice reale). false = personaj fictiv, marcat pe ecran. */
  real: boolean;
  label?: string;
  channelId?: string;
  available: boolean;
  /** Onorariul de bază pentru lansare, EUR, exemplu. Nu e public: îl vede doar brandul care primește oferta. */
  fee: number;
  /** De ce se potrivește, scris scurt (folosit de propunerea de echipă). */
  strengths: string[];
}

export interface Brand {
  id: string;
  name: string;
  product: string;
  fictional: true;
}

export interface TeamSlot {
  slot: "artist_ro" | "streamer_ro" | "youtuber_ro" | "partner_it";
  talentId: string | null;
  reason: string;
}

export interface BudgetLine {
  key: string;
  label: string;
  amount: number;
}

export interface Pitch {
  id: string;
  talentId: string;
  idea: string;
  teaserUrl?: string;
  /** Versiunea ofertei la care se referă. */
  version: number;
  status: "trimis" | "acceptat" | "modificari";
  createdAt: string;
}

export interface Contribution {
  id: string;
  fanName: string; // fictiv
  url: string;
  direction: Direction | "local";
  /** Talentul al cărui material e continuat. */
  continuesTalentId: string;
  status: "acceptat" | "respins";
  /** Motivul, în limba fanului. */
  reason: string;
  /** Ziua din sezon în care a venit contribuția (pentru seria fanului). Opțional. */
  day?: number;
  /** Ce spune fanul că a făcut în clip (o propoziție). Opțional. */
  note?: string;
  /** Verdictul arbitrului (AI sau reguli), cu motivul în română pentru brand. Opțional. */
  judge?: { source: "ai" | "reguli"; ok: boolean; reasonRo: string };
  createdAt: string;
}

export interface Relay {
  thresholds: Record<Direction, number>;
  counts: Record<Direction | "local", number>;
  unlocked: boolean;
}

/** Brief-ul adaptat pentru un talent, în limba lui (A, 12 dec). Doar pe faptele lansării. */
export interface TalentBrief {
  talentId: string;
  lang: "ro" | "it";
  /** Brief-ul în limba talentului. */
  text: string;
  /** Rezumatul în română, ca brandul să vadă ce i s-a trimis partenerului. */
  summaryRo: string;
  source: "ai" | "exemplu pregătit";
  /** Versiunea ofertei pentru care a fost scris. */
  version: number;
  createdAt: string;
}

export type LaunchStatus = "propunere" | "negociere" | "confirmata" | "activa" | "incheiata";

/** Oferta către un talent: trimisă, apoi acceptată sau refuzată de el. */
export interface Invite {
  talentId: string;
  status: "trimisa" | "acceptata" | "refuzata";
  /** Versiunea ofertei la care se referă. */
  version: number;
  sentAt: string;
  respondedAt?: string;
  /** Pe cine înlocuiește (după un refuz). */
  replaces?: string;
}

export interface Launch {
  id: string;
  brandId: string;
  title: string;
  markets: Market[];
  cap: number;
  usage: Usage;
  track: Track;
  status: LaunchStatus;
  /** Orice schimbare importantă crește versiunea și golește aprobările. */
  version: number;
  team: TeamSlot[];
  /** Explicația propunerii de echipă (AI sau reguli). */
  teamNote: string;
  teamNoteSource: "ai" | "reguli" | "exemplu pregătit";
  requiredApprovals: string[];
  approvals: Record<string, number | null>; // cine -> versiunea aprobată
  budget: BudgetLine[];
  total: number;
  withinCap: boolean;
  blockers: string[];
  pitches: Pitch[];
  contributions: Contribution[];
  relay: Relay;
  /** Etapa lansării (decizia din BRAIN.md): 1 = publicul din România, 2 = internațional, 3 = podul. Nova e etapa 3. */
  stage?: 1 | 2 | 3;
  /** Țara-țintă pentru etapa 2 (ex. „Spania”). */
  target?: string;
  /** Oferta din Bursă din care a pornit lansarea. */
  fromOfferId?: string;
  /** Montajul final: contribuțiile fanilor alese când se deblochează finalul (FAIMA-Master: „poate fi ales în montajul final”). */
  montage?: { contributionIds: string[]; at: string };
  /** Versiunea pe care campania a fost confirmată (artiștii au acceptat + toate aprobările). Banii o numără doar pe ea. */
  confirmedVersion?: number;
  /** Oferta trimisă fiecărui talent din echipă și răspunsul lui („talentul alege ce acceptă”). Pe talent. */
  invites?: Record<string, Invite>;
  /** Brief-urile adaptate, pe talent. Opțional: apare după primul POST /brief. */
  briefs?: Record<string, TalentBrief>;
  provenance: Provenance;
}

export interface RadarEntry {
  artist: string;
  videoId: string;
  title: string;
  published: string;
  firstViews: number;
  lastViews: number;
  viewsPerHour: number;
  /** Miniatura oficială a videoclipului, de pe YouTube (imagine publică, încărcată direct de la YouTube). */
  thumbnail?: string;
  /** Vizualizările la fiecare citire (observat). Opțional: apare după `pnpm radar` cu scriptul nou. */
  series?: { t: string; v: number }[];
}

export interface Radar {
  provenance: "observat";
  source: string;
  from: string;
  to: string;
  readings: number;
  channels: number;
  selection: string;
  limit: string;
  entries: RadarEntry[];
  /** Rosterul complet (cel mai rapid clip al fiecărui artist monitorizat), pentru panoul Global Records. */
  roster?: RadarEntry[];
}

export type OfferState = "cerere" | "propunere" | "confirmata";

export interface Offer {
  id: string;
  fromLaunchId: string | null;
  title: string;
  hypothesis: string;
  team: string[];
  cost: number;
  state: OfferState;
  provenance: Provenance;
}

export interface SeasonItem {
  day: number; // ziua din sezon (1–365)
  title: string;
  note: string;
  provenance: Provenance;
}

export interface Season {
  /** Sezonul 1 pornește pe 12 dec 2026 (ziua 1). */
  start: string;
  day: number;
  total: 365;
  today: SeasonItem;
  upcoming: SeasonItem[];
  /** Ancorele reale ale anului, ca propunere: Beach, Please! 5 zile, NIBIRU 74 de zile, Gala în decembrie. */
  anchors: { label: string; note: string; /** zilele pe an, dacă are sens (Beach, Please! 5, NIBIRU 74, FAIMA 365) */ days?: number }[];
}

/** O cifră din raport. Fiecare cifră are eticheta, sursa și definiția (regula BRAIN §3). */
export interface ReportMetric {
  key: string;
  label: string;
  value: number | string;
  unit?: string;
  provenance: Provenance | "exemplu";
  source: string;
  definition: string;
}

/** Raportul lansării: GET /api/launches/[id]/report. „Raportul îți vinde lansarea următoare.” */
export interface LaunchReport {
  launchId: string;
  title: string;
  version: number;
  status: LaunchStatus;
  generatedAt: string;
  /** Releul: cele două bare și finalul comun. */
  relay: ReportMetric[];
  /** Calitatea contribuțiilor (arbitrul). */
  quality: ReportMetric[];
  /** Bugetul (exemplu) și aprobările. */
  budget: ReportMetric[];
  /** Date reale din Radar (observat). */
  radar: ReportMetric[];
  /** Unde merg banii (FAIMA-Master): talente prin contracte, comunități, taxa FAIMA (venit brut). Opțional. */
  money?: ReportMetric[];
  /** Ce urmează: propunerea Radarului pentru lansarea următoare (ipoteză, nu promisiune). */
  next: { title: string; hypothesis: string; provenance: "simulat" };
  /** Cele mai bune contribuții încrucișate acceptate (pseudonime, fictive). */
  highlights: { fanName: string; direction: Direction; note: string; judge: "ai" | "reguli" | null }[];
}

/** Ușa (Clubul): cine a intrat azi, de pe telefon. Profil neverificat în demo, marcat „simulat”. */
export type ClubCountry = "RO" | "IT" | "ES" | "MD" | "DE";
export interface ClubMember {
  id: string;
  kind: "talent" | "brand";
  /** Pseudonim sau nume fictiv. */
  name: string;
  country: ClubCountry;
  /** Talent: rolul. Brand: ce vinde (ex. „băuturi”). */
  role: string;
  /** Talent: ce aduce. Brand: ce caută. */
  offer: string;
  /** Unde se potrivește în ecosistem (determinist) și explicația (AI sau reguli). */
  fits: string;
  match: string;
  matchSource: "ai" | "reguli";
  /** Pentru brand: cererea creată în Bursă. */
  offerId?: string;
  verified: false;
  provenance: "simulat";
  createdAt: string;
}

/** Memoria colaborărilor: o lansare încheiată, așa cum o ține minte Radarul. „Ce e greu de copiat.” */
export interface CollabRecord {
  launchId: string;
  title: string;
  brand: string;
  /** Ziua din sezon în care s-a încheiat (negativă = istoric dinainte de sezon, simulat). */
  day: number;
  stage: 1 | 2 | 3;
  /** Talentele din echipă și dacă au acceptat oferta. */
  team: { talentId: string; accepted: boolean }[];
  /** Cine a refuzat oferta (talentul alege ce acceptă). */
  refused: string[];
  contributions: { accepted: number; rejected: number; aiChecked: number };
  /** Contribuții acceptate care continuă materialul fiecărui talent. */
  byTalent: Record<string, number>;
  /** De câte versiuni a fost nevoie până la confirmare. */
  versions: number;
  provenance: "simulat";
}

export interface FaimaState {
  season: Season;
  brands: Brand[];
  talents: Talent[];
  launches: Launch[];
  offers: Offer[];
  radar: Radar | null;
  /** Câte zile a avansat demo-ul („Ziua următoare”). 0 = azi. */
  dayOffset?: number;
  /** Lansarea zilei. Lipsă = launches[0] (Nova). Ecranele de scenă citesc în continuare launches[0]. */
  activeLaunchId?: string;
  /** Ușa: membrii intrați în Club azi. Opțional (apare după primul POST /api/club). */
  club?: ClubMember[];
  /** Memoria colaborărilor (lansările încheiate). Opțional. */
  memory?: CollabRecord[];
  updatedAt: string;
}

/*
API (laptopul A). Toate răspund cu JSON.

GET  /api/state                                    -> FaimaState
POST /api/reset                                    -> FaimaState        (modul repetiție)
POST /api/launches/[id]/team      { exclude?: string[], usage?: Usage, track?: Track } -> Launch   (propunerea se reface)
POST /api/launches/[id]/pitches   { talentId, idea, teaserUrl? }       -> Launch
POST /api/launches/[id]/pitches/[pid]  { status: "acceptat" | "modificari" } -> Launch
POST /api/launches/[id]/approve   { who }                               -> Launch   (aprobă versiunea curentă)
POST /api/launches/[id]/contributions { fanName, url, direction, continuesTalentId, note?, lang? } -> Launch  (cu note: arbitrul AI)
POST /api/launches/[id]/finish                                          -> Offer    (Radarul propune, Bursa primește)
POST /api/launches/[id]/invite                                          -> Launch  (oferta pleacă spre fiecare talent din echipă)
POST /api/launches/[id]/respond   { talentId, answer: "accept"|"refuz" } -> Launch  (refuzul reface echipa și trimite oferta înlocuitorului)
GET  /api/fans[?name=]                                                  -> seria fanului / topul fanilor fideli (engagement zilnic)
GET  /api/memory                                                        -> { records, talents, duos }  (memoria colaborărilor, România)
POST /api/demo/next-day                                                -> { day, launch, state }  (ziua următoare: oferta confirmată pornește în etapa 1)
POST /api/club                    { kind, name, country, role, offer }  -> { member, state }  (Ușa; un brand creează o cerere în Bursă)
GET  /api/launches/[id]/report                                          -> LaunchReport (cifre etichetate: observat / estimat / simulat / exemplu)
POST /api/launches/[id]/brief     { talentId, refresh? }                -> { brief: TalentBrief, launch }  (IT pentru partenerul italian, RO pentru ceilalți)
POST /api/demo/boost              { launchId, direction, count }        -> Launch   (butoanele de demo)
*/
