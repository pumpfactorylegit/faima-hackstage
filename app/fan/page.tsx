"use client";
// Telefonul fanului (Actul 2, schimbul). Fanul alege comunitatea, continuă materialul partenerului din cealaltă țară
// (sau varianta echipei lui), lipește linkul și vede live cum se mișcă cele două bare. Fanii nu plătesc niciodată.
import { useState } from "react";
import { useFaimaState } from "@/lib/useFaimaState";
import { body, display } from "@/lib/fonts";
import type { Direction, Launch } from "@/lib/types";

type Side = "ro" | "it";

const L = {
  ro: {
    pick: "Din ce comunitate ești?", brandNote: "Campanie a brandului Nova (fictiv) · simulat",
    name: "Pseudonimul tău", nameHint: "Nu folosi numele real. O contribuție pe cont, pe campanie.",
    what: "Ce continui?", cross: (n: string) => `Materialul lui ${n} din Italia`, crossHint: "umple bara Italia → România",
    local: (n: string) => `Varianta echipei mele (${n})`, localHint: "contează pentru echipă, nu umple bara",
    noPartner: "Echipa nu are încă un partener din Italia.",
    link: "Linkul clipului tău (YouTube, TikTok sau Instagram)", test: "N-am un clip acum: folosește un exemplu de test",
    note: "Ce ai făcut în clip? (o propoziție)", notePh: "Am luat sunetul din Milano și l-am mixat cu un tramvai din București…",
    sample: (n: string) => `Am luat refrenul lui ${n} și l-am cântat într-un tramvai din București, cu tot vagonul la refren.`,
    judged: "verificat de AI", rules: "verificat după reguli",
    send: "Trimite contribuția", sending: "AI-ul verifică clipul…", done: "Contribuția ta a fost acceptată.",
    rejected: "Contribuție respinsă", again: "Încearcă din nou", bars: "Releul, live",
    unlocked: "Finalul comun e deblocat! Ambele comunități au ajuns la prag.", locked: "Finalul comun se deblochează când ambele bare ating pragul.",
    you: "tu", change: "Schimbă comunitatea", free: "Fanii nu plătesc niciodată.",
  },
  it: {
    pick: "Di quale comunità sei?", brandNote: "Campagna del brand Nova (fittizio) · simulato",
    name: "Il tuo pseudonimo", nameHint: "Non usare il nome vero. Un contributo per account, per campagna.",
    what: "Cosa continui?", cross: (n: string) => `Il materiale di ${n} dalla Romania`, crossHint: "riempie la barra Romania → Italia",
    local: (n: string) => `La versione della mia squadra (${n})`, localHint: "conta per la squadra, non riempie la barra",
    noPartner: "La squadra non ha ancora un talento rumeno.",
    link: "Il link del tuo clip (YouTube, TikTok o Instagram)", test: "Non ho un clip ora: usa un esempio di prova",
    note: "Cosa hai fatto nel clip? (una frase)", notePh: "Ho ripreso il ritornello e l'ho ballato in metro a Milano…",
    sample: (n: string) => `Ho ripreso il ritornello di ${n} e l'ho ballato in metro a Milano con i miei amici.`,
    judged: "verificato dall'AI", rules: "verificato con regole",
    send: "Invia il contributo", sending: "L'AI controlla il clip…", done: "Il tuo contributo è stato accettato.",
    rejected: "Contributo rifiutato", again: "Riprova", bars: "La staffetta, live",
    unlocked: "Il finale comune è sbloccato! Entrambe le comunità hanno raggiunto la soglia.", locked: "Il finale comune si sblocca quando entrambe le barre raggiungono la soglia.",
    you: "tu", change: "Cambia comunità", free: "I fan non pagano mai.",
  },
};

// Motivele vin de pe server (lib/logic.ts) în română; pe telefonul italian le traducem.
const REASON_IT: Record<string, string> = {
  "Acceptată: continuă materialul partenerului din cealaltă țară.": "Accettato: continua il materiale del partner dell'altro paese.",
  "Acceptată: continuă materialul propriei echipe.": "Accettato: continua il materiale della propria squadra.",
  "Linkul nu e de pe YouTube, TikTok sau Instagram.": "Il link non è di YouTube, TikTok o Instagram.",
  "Contul are deja o contribuție acceptată în această campanie.": "Questo account ha già un contributo accettato in questa campagna.",
  "Completează numele, linkul, direcția și materialul continuat.": "Compila pseudonimo, link, direzione e materiale continuato.",
};

const bg = "#121019", card = "#1B1824", muted = "#A49FB3", accent = "#FF4D61", green = "#7FD497";

function pseudo(side: Side) {
  return `fan-${side}-${Math.floor(1000 + Math.random() * 9000)}`;
}

function Bar({ label, n, max, mine }: { label: string; n: number; max: number; mine: boolean }) {
  const pct = Math.min(100, (n / max) * 100);
  return (
    <div style={{ margin: "10px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15 }}>
        <span>{label}{mine && <b style={{ color: green }}> · ✓</b>}</span>
        <b>{n} / {max}</b>
      </div>
      <div style={{ height: 12, background: "#2a2a35", borderRadius: 6, marginTop: 4 }}>
        <div style={{ width: `${pct}%`, height: 12, background: pct >= 100 ? green : accent, borderRadius: 6, transition: "width .4s" }} />
      </div>
    </div>
  );
}

export default function FanPhone() {
  const { state, post } = useFaimaState(1500);
  // Comunitatea și pseudonimul rămân pe telefon (localStorage). Contribuția se citește mereu de pe server.
  // Prima randare arată „…” până vine starea, deci citirea din localStorage nu strică hidratarea.
  const [side, setSide] = useState<Side | null>(() => {
    if (typeof window === "undefined") return null;
    const s = localStorage.getItem("faima.fan.side");
    return s === "ro" || s === "it" ? s : null;
  });
  const [name, setName] = useState(() => (typeof window === "undefined" ? "" : localStorage.getItem("faima.fan.name") ?? ""));
  const [cross, setCross] = useState(true);
  const [url, setUrl] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [rejected, setRejected] = useState<string | null>(null);

  function choose(s: Side) {
    setSide(s);
    localStorage.setItem("faima.fan.side", s);
    const n = name && name.startsWith(`fan-${s}-`) ? name : pseudo(s);
    setName(n);
    localStorage.setItem("faima.fan.name", n);
    setRejected(null);
  }

  const page: React.CSSProperties = { minHeight: "100dvh", background: bg, color: "#f2f2f5", padding: "20px 16px 40px", maxWidth: 460, boxSizing: "border-box", margin: "0 auto", width: "100%" };
  if (!state) return <main className={body.className} style={page}>…</main>;
  const launch = state.launches[0] as Launch;
  const talentName = (slot: string) => state.talents.find((t) => t.id === launch.team.find((s) => s.slot === slot)?.talentId)?.name ?? null;
  const roName = talentName("artist_ro");
  const itName = talentName("partner_it");

  if (!side) {
    return (
      <main className={body.className} style={page}>
        <p style={{ color: muted, margin: 0, fontSize: 13 }}>FAIMA · Nova (brand fictiv / fittizio)</p>
        <h1 className={display.className} style={{ fontSize: 34, lineHeight: 1, fontWeight: 400, margin: "6px 0 20px" }}>{launch.title}</h1>
        <p style={{ fontSize: 18 }}>Din ce comunitate ești? · Di quale comunità sei?</p>
        <button onClick={() => choose("ro")} style={btn(accent)}>🇷🇴 România</button>
        <button onClick={() => choose("it")} style={btn("#2b8a5a")}>🇮🇹 Italia</button>
        <p style={{ color: muted, fontSize: 13, marginTop: 16 }}>Fanii nu plătesc niciodată · I fan non pagano mai</p>
      </main>
    );
  }

  const t = L[side];
  // Un fan din România care continuă materialul italian umple IT→RO; un fan din Italia care continuă materialul român umple RO→IT.
  const crossDir: Direction = side === "ro" ? "IT_RO" : "RO_IT";
  const otherName = side === "ro" ? itName : roName;
  const ownName = side === "ro" ? roName : itName;
  const canCross = Boolean(otherName);
  const useCross = cross && canCross;
  const mine = launch.contributions.filter((c) => c.fanName === name);
  const accepted = mine.find((c) => c.status === "acceptat");
  const r = launch.relay;
  const tr = (reason: string) => (side === "it" ? REASON_IT[reason] ?? reason : reason);

  async function send() {
    if (!url.trim()) return;
    setBusy(true);
    setRejected(null);
    // RO+încrucișat și IT+local continuă partenerul italian; RO+local și IT+încrucișat continuă artistul român.
    const continues = launch.team.find((s) => s.slot === (useCross === (side === "ro") ? "partner_it" : "artist_ro"))?.talentId ?? "";
    const res = (await post(`/api/launches/${launch.id}/contributions`, {
      fanName: name, url: url.trim(), direction: useCross ? crossDir : "local", continuesTalentId: continues, note: note.trim(), lang: side,
    })) as Launch | { error: string };
    setBusy(false);
    if ("error" in res) { setRejected(res.error); return; }
    const last = [...res.contributions].reverse().find((c) => c.fanName === name);
    if (last?.status === "respins") setRejected(last.reason);
    else { setUrl(""); setNote(""); }
  }

  return (
    <main className={body.className} style={page}>
      <p style={{ color: muted, margin: 0, fontSize: 13 }}>{t.brandNote}</p>
      <h1 className={display.className} style={{ fontSize: 32, lineHeight: 1, fontWeight: 400, margin: "6px 0 16px" }}>{launch.title}</h1>

      {!accepted && (
        <section style={{ background: card, borderRadius: 14, padding: 16 }}>
          <label style={{ fontSize: 14, color: muted }}>{t.name}</label>
          <input value={name} onChange={(e) => { setName(e.target.value); localStorage.setItem("faima.fan.name", e.target.value); }} style={input} />
          <p style={{ color: muted, fontSize: 12, margin: "4px 0 14px" }}>{t.nameHint}</p>

          <div style={{ fontSize: 14, color: muted, marginBottom: 6 }}>{t.what}</div>
          {canCross ? (
            <button onClick={() => setCross(true)} style={choice(useCross)}>
              <b>{t.cross(otherName!)}</b><br /><span style={{ fontSize: 13, color: muted }}>{t.crossHint}</span>
            </button>
          ) : (
            <p style={{ color: accent, fontSize: 14 }}>{t.noPartner}</p>
          )}
          {ownName && (
            <button onClick={() => setCross(false)} style={choice(!useCross)}>
              <b>{t.local(ownName)}</b><br /><span style={{ fontSize: 13, color: muted }}>{t.localHint}</span>
            </button>
          )}

          <label style={{ fontSize: 14, color: muted, display: "block", marginTop: 14 }}>{t.link}</label>
          <input value={url} onChange={(e) => { setUrl(e.target.value); setRejected(null); }} placeholder="https://www.tiktok.com/@…" inputMode="url" style={input} />
          <button onClick={() => { setUrl(`https://www.tiktok.com/@faima.demo/video/${Date.now()}${Math.floor(Math.random() * 10)}`); setNote(t.sample((useCross ? otherName : ownName) ?? "")); }} style={{ background: "none", border: "none", color: muted, textDecoration: "underline", padding: "6px 0", fontSize: 13 }}>
            {t.test}
          </button>
          <label style={{ fontSize: 14, color: muted, display: "block", marginTop: 8 }}>{t.note}</label>
          <textarea value={note} onChange={(e) => { setNote(e.target.value); setRejected(null); }} placeholder={t.notePh} rows={2} maxLength={300} style={{ ...input, resize: "vertical" }} />
          <button disabled={busy || !url.trim() || !note.trim() || !name.trim()} onClick={send} style={{ ...btn(accent), opacity: busy || !url.trim() || !note.trim() ? 0.5 : 1 }}>
            {busy ? t.sending : t.send}
          </button>
          {rejected && <p style={{ color: accent, fontSize: 14 }}><b>{t.rejected}:</b> {tr(rejected)}</p>}
        </section>
      )}

      {accepted && (
        <section style={{ background: "#12301f", border: `1px solid ${green}`, borderRadius: 14, padding: 16 }}>
          <b style={{ color: green, fontSize: 18 }}>✓ {t.done}</b>
          {accepted.judge && <span style={{ marginLeft: 8, fontSize: 12, background: "#1e4a30", color: "#bdf0cf", borderRadius: 6, padding: "2px 8px" }}>{accepted.judge.source === "ai" ? t.judged : t.rules}</span>}
          <p style={{ margin: "6px 0 0", fontSize: 14, color: "#cfe9d8" }}>{tr(accepted.reason)}</p>
        </section>
      )}

      <section style={{ background: card, borderRadius: 14, padding: 16, marginTop: 16 }}>
        <div style={{ fontSize: 14, color: muted }}>{t.bars} · <span style={{ color: accent }}>{side === "it" ? "simulato" : "simulat"}</span></div>
        <Bar label="🇷🇴 → 🇮🇹  RO → IT" n={r.counts.RO_IT} max={r.thresholds.RO_IT} mine={accepted?.direction === "RO_IT"} />
        <Bar label="🇮🇹 → 🇷🇴  IT → RO" n={r.counts.IT_RO} max={r.thresholds.IT_RO} mine={accepted?.direction === "IT_RO"} />
        <p style={{ margin: "10px 0 0", fontWeight: 600, color: r.unlocked ? green : "#f2f2f5" }}>{r.unlocked ? `🎉 ${t.unlocked}` : t.locked}</p>
      </section>

      <a href="/app" style={{ display: "block", textAlign: "center", color: "#A49FB3", fontSize: 13, marginTop: 18, textDecoration: "underline" }}>Tot ecosistemul, în aplicația FAIMA</a>
      <p style={{ color: muted, fontSize: 12, marginTop: 16 }}>
        {t.free} · <button onClick={() => { setSide(null); localStorage.removeItem("faima.fan.side"); }} style={{ background: "none", border: "none", color: muted, textDecoration: "underline", fontSize: 12, padding: 0 }}>{t.change}</button>
      </p>
    </main>
  );
}

const input: React.CSSProperties = { width: "100%", fontSize: 16, padding: "10px 12px", borderRadius: 10, border: "1px solid #33333f", background: "#0f0f15", color: "#f2f2f5", marginTop: 4, boxSizing: "border-box" };

function btn(color: string): React.CSSProperties {
  return { display: "block", width: "100%", fontSize: 18, fontWeight: 700, padding: 14, marginTop: 10, borderRadius: 12, border: "none", background: color, color: "#fff" };
}

function choice(active: boolean): React.CSSProperties {
  return { display: "block", width: "100%", textAlign: "left", fontSize: 15, padding: 12, marginTop: 8, borderRadius: 12, background: active ? "#2a1a20" : "#0f0f15", border: `2px solid ${active ? accent : "#33333f"}`, color: "#f2f2f5" };
}
