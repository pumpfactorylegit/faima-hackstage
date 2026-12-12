"use client";
// Telefonul talentului: brief-ul scris de AI în limba lui, cine i-a continuat materialul, ideea de pitch și pitch-ul.
// Pitch-ul apare live în consola brandului. Stilul FAIMA (Anton + Figtree, noaptea FAIMA), ca /fan și /club.
import { useEffect, useRef, useState } from "react";
import { Anton, Figtree } from "next/font/google";
import { useFaimaState } from "@/lib/useFaimaState";

const display = Anton({ weight: "400", subsets: ["latin", "latin-ext"] });
const body = Figtree({ weight: ["400", "600", "700"], subsets: ["latin", "latin-ext"] });
const C = { bg: "#121019", panel: "#1B1824", line: "#2E2A3A", ink: "#EEEBF4", muted: "#A49FB3", ro: "#FF4D61", roSoft: "#3A1820", it: "#E2B54A", ok: "#7FD497", okSoft: "#14301f" };

const T = {
  ro: { from: "Brief nou de la Nova, brand fictiv", you: "Ești", loading: "Se scrie brief-ul tău…", send: "Trimite pitch-ul", empty: "Scrie ideea înainte să trimiți.", sent: "Pitch trimis. Apare acum la brand.", yours: "Pitch-ul tău", version: "versiunea", ai: "scris de AI", ready: "exemplu pregătit", placeholder: "Ideea mea: încep cu sunetul unui tramvai, iar partenerul îl transformă…",
    fans: (n: number) => (n === 1 ? "1 fan din Italia ți-a continuat materialul" : `${n} fani din Italia ți-au continuat materialul`),
    own: (n: number) => `și ${n} din comunitatea ta`, ideaBtn: "Cere o idee de la AI", ideaBusy: "AI-ul se gândește…", ideaNote: "Sugestie AI: schimb-o cum vrei, apoi trimite.", none: "Încă nimeni nu ți-a continuat materialul. Fanii intră de pe telefon, pe /fan.", pitch: "Pitch-ul tău", status: { trimis: "trimis", acceptat: "acceptat", modificari: "cere modificări" } },
  it: { from: "Nuovo brief da Nova, brand fittizio", you: "Sei", loading: "Stiamo scrivendo il tuo brief…", send: "Invia il pitch", empty: "Scrivi l'idea prima di inviare.", sent: "Pitch inviato. Ora lo vede il brand.", yours: "Il tuo pitch", version: "versione", ai: "scritto dall'AI", ready: "esempio pronto", placeholder: "La mia idea: riprendo il suono del tram e lo porto a Milano…",
    fans: (n: number) => (n === 1 ? "1 fan dalla Romania ha continuato il tuo materiale" : `${n} fan dalla Romania hanno continuato il tuo materiale`),
    own: (n: number) => `e ${n} dalla tua comunità`, ideaBtn: "Chiedi un'idea all'AI", ideaBusy: "L'AI sta pensando…", ideaNote: "Suggerimento AI: cambialo come vuoi, poi invia.", none: "Nessuno ha ancora continuato il tuo materiale. I fan entrano dal telefono, su /fan.", pitch: "Il tuo pitch", status: { trimis: "inviato", acceptat: "accettato", modificari: "da modificare" } },
};

const field: React.CSSProperties = { width: "100%", fontSize: 16, padding: "10px 12px", borderRadius: 10, border: `1px solid ${C.line}`, background: "#0f0d15", color: C.ink, boxSizing: "border-box" };

export default function ArtistPhone() {
  const { state, post } = useFaimaState(2000);
  const [talentId, setTalentId] = useState("mara");
  const [idea, setIdea] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [thinking, setThinking] = useState(false);
  const [suggested, setSuggested] = useState(false);
  const asked = useRef<string | null>(null);

  const launch = state?.launches[0];
  const brief = launch?.briefs?.[talentId];
  const fresh = brief && launch && brief.version === launch.version ? brief : null;

  // Cere brief-ul o singură dată pe talent și versiune. O versiune nouă a ofertei înseamnă un brief nou.
  useEffect(() => {
    if (!launch || fresh) return;
    const key = `${talentId}:${launch.version}`;
    if (asked.current === key) return;
    asked.current = key;
    post(`/api/launches/${launch.id}/brief`, { talentId });
  }, [launch, fresh, talentId, post]);

  const page: React.CSSProperties = { minHeight: "100dvh", background: C.bg, color: C.ink, padding: "20px 16px 40px", maxWidth: 480, margin: "0 auto", width: "100%", boxSizing: "border-box" };
  if (!state || !launch) return <main className={body.className} style={page}>…</main>;
  const talent = state.talents.find((t) => t.id === talentId);
  const isIt = talent?.market === "IT";
  const t = T[isIt ? "it" : "ro"];
  const accent = isIt ? C.it : C.ro;
  const mine = launch.pitches.filter((p) => p.talentId === talentId);
  // Podul văzut de talent: cine i-a continuat materialul, din cealaltă țară și din comunitatea lui.
  const cont = launch.contributions.filter((c) => c.status === "acceptat" && c.continuesTalentId === talentId);
  const fromOther = cont.filter((c) => c.direction !== "local");
  const fromOwn = cont.length - fromOther.length;

  async function suggest() {
    setThinking(true);
    const r = await fetch(`/api/launches/${launch!.id}/pitch-idea`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ talentId }) })
      .then((x) => x.json())
      .catch(() => null);
    setThinking(false);
    if (r?.text) { setIdea(r.text); setSuggested(true); setMsg(null); }
  }

  async function send() {
    if (!idea.trim()) { setMsg(t.empty); return; }
    await post(`/api/launches/${launch!.id}/pitches`, { talentId, idea });
    setIdea("");
    setSuggested(false);
    setMsg(t.sent);
  }

  return (
    <main className={body.className} style={page}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ color: C.muted }}>{t.you}</span>
        <select value={talentId} onChange={(e) => { setTalentId(e.target.value); setMsg(null); setIdea(""); setSuggested(false); }} style={{ ...field, width: "auto", flex: 1 }} aria-label={t.you}>
          {state.talents.map((x) => <option key={x.id} value={x.id}>{x.market === "IT" ? "🇮🇹" : "🇷🇴"} {x.name}, {x.role}</option>)}
        </select>
      </div>

      <div style={{ color: C.muted, marginTop: 18 }}>{t.from}</div>
      <h1 className={display.className} style={{ fontSize: 34, lineHeight: 1, margin: "6px 0 14px", fontWeight: 400 }}>{launch.title}</h1>

      {/* Brief-ul, în limba talentului */}
      <section style={{ background: C.panel, borderLeft: `4px solid ${accent}`, borderRadius: 12, padding: 14 }}>
        {fresh ? (
          <>
            <div style={{ fontSize: 13, color: fresh.source === "ai" ? C.it : C.muted, fontWeight: 600 }}>
              {fresh.source === "ai" ? t.ai : t.ready}, {fresh.lang === "it" ? "in italiano" : "în română"}, {t.version} {fresh.version}
            </div>
            <p style={{ margin: "8px 0 0", lineHeight: 1.5, fontSize: 16 }}>{fresh.text}</p>
            {fresh.lang === "it" && <p style={{ margin: "10px 0 0", fontSize: 13, color: C.muted }}>În română: {fresh.summaryRo}</p>}
          </>
        ) : (
          <p style={{ margin: 0, color: C.muted }}>{t.loading}</p>
        )}
      </section>

      {/* Podul, văzut de talent */}
      <section style={{ background: cont.length ? C.okSoft : C.panel, borderRadius: 12, padding: 14, marginTop: 12 }}>
        {cont.length === 0 ? (
          <span style={{ color: C.muted, fontSize: 14 }}>{t.none}</span>
        ) : (
          <>
            <div style={{ fontWeight: 700, fontSize: 17, color: C.ok }}>{isIt ? "🇮🇹 → 🇷🇴" : "🇷🇴 → 🇮🇹"} {t.fans(fromOther.length)}</div>
            {fromOwn > 0 && <div style={{ fontSize: 13, color: C.muted }}>{t.own(fromOwn)}</div>}
            {fromOther.filter((c) => c.note).slice(-2).reverse().map((c) => (
              <div key={c.id} style={{ fontSize: 14, marginTop: 8, lineHeight: 1.4 }}>„{c.note}” <span style={{ color: C.muted }}>{c.fanName}</span></div>
            ))}
            <div style={{ fontSize: 11, marginTop: 8, color: C.ro }}>simulat, fani fictivi</div>
          </>
        )}
      </section>

      {/* Pitch-ul */}
      <section style={{ marginTop: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
          <div className={display.className} style={{ fontSize: 22 }}>{t.pitch}</div>
          <button onClick={suggest} disabled={thinking} style={{ background: "none", border: `1px solid ${C.it}`, color: C.it, borderRadius: 999, padding: "6px 12px", fontSize: 14, fontWeight: 600 }}>
            {thinking ? t.ideaBusy : t.ideaBtn}
          </button>
        </div>
        {suggested && <div style={{ fontSize: 12, color: C.it, marginTop: 6 }}>{t.ideaNote}</div>}
        <textarea
          value={idea}
          onChange={(e) => { setIdea(e.target.value); setMsg(null); setSuggested(false); }}
          placeholder={t.placeholder}
          rows={4}
          aria-label={t.pitch}
          style={{ ...field, marginTop: 8, resize: "vertical", lineHeight: 1.45 }}
        />
        <button onClick={send} style={{ width: "100%", fontSize: 18, fontWeight: 700, padding: 14, marginTop: 10, borderRadius: 12, border: "none", background: accent, color: isIt ? "#1b1407" : "#fff" }}>{t.send}</button>
        {msg && <p style={{ color: msg === t.sent ? C.ok : C.ro, marginBottom: 0 }}>{msg}</p>}
        {mine.map((p) => (
          <div key={p.id} style={{ fontSize: 14, color: C.muted, marginTop: 8 }}>
            {t.yours}, {t.version} {p.version}: <b style={{ color: p.status === "acceptat" ? C.ok : p.status === "modificari" ? C.it : C.ink }}>{t.status[p.status]}</b>
          </div>
        ))}
      </section>
      <a href="/app" style={{ display: "block", textAlign: "center", color: "#A49FB3", fontSize: 13, marginTop: 18, textDecoration: "underline" }}>Tot ecosistemul, în aplicația FAIMA</a>
    </main>
  );
}
