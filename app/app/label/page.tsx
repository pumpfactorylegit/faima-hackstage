"use client";
// /app/label — ce vede casa de discuri (Global Records). Partea laptopului A din aplicație.
// Doar conținut: antetul și navigarea vin din scheletul aplicației (app/app/layout.tsx, al lui Fable).
// Artiștii Global reali apar doar aici, în Radar, pe date publice (observat), fără prețuri și fără oferte pe ei.
import { useEffect, useState } from "react";
import { useFaimaState } from "@/lib/useFaimaState";
import { body, display } from "@/lib/fonts";
import { ArtistThumb, CountUp, DrawCurve } from "@/lib/ui";

const C = { bg: "#121019", panel: "#1B1824", line: "#2E2A3A", ink: "#EEEBF4", muted: "#A49FB3", faint: "#5E586E", red: "#FF4D61", gold: "#E2B54A", green: "#7FD497" };
const fmt = (n: number) => n.toLocaleString("ro-RO");

type Money = {
  launches: { launchId: string; title: string; status: string; total: number; toTalents: number; faimaFee: number; toCommunities: number; toNegotiate: boolean }[];
  totals: { confirmedLaunches: number; faimaGross: number; toTalents: number; administered: number; fansPaid: number; budgetToNegotiate: number };
  returningBrands: { brand: string; launches: number; proposal: string }[];
  rules: string[];
};
type Memory = { duos: { names: string; together: number; quality: number; continuations: number }[] };

function Label({ k }: { k: "observat" | "simulat" | "exemplu" | "AI live" | "reguli" }) {
  const color = k === "observat" ? C.green : k === "AI live" ? C.gold : k === "reguli" ? C.muted : C.red;
  return <span style={{ color, fontSize: 12, fontWeight: 700, marginLeft: 8 }}>{k}</span>;
}

function Section({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <section style={{ background: C.panel, borderRadius: 18, padding: "18px 20px" }}>
      <h2 className={display.className} style={{ fontSize: 26, lineHeight: 1, margin: 0, fontWeight: 400 }}>{title}</h2>
      {sub && <p style={{ color: C.muted, margin: "6px 0 0", lineHeight: 1.4 }}>{sub}</p>}
      <div style={{ marginTop: 14 }}>{children}</div>
    </section>
  );
}

export default function LabelView() {
  const { state } = useFaimaState(3000);
  const [money, setMoney] = useState<Money | null>(null);
  const [memory, setMemory] = useState<Memory | null>(null);
  const [insight, setInsight] = useState<{ text: string; source: string } | null>(null);
  const stamp = state?.updatedAt;
  const radarTo = state?.radar?.to;

  useEffect(() => {
    if (!stamp) return;
    fetch("/api/money", { cache: "no-store" }).then((r) => r.json()).then(setMoney).catch(() => {});
    fetch("/api/memory", { cache: "no-store" }).then((r) => r.json()).then(setMemory).catch(() => {});
  }, [stamp]);
  useEffect(() => {
    if (!radarTo) return;
    fetch("/api/radar/insight", { cache: "no-store" }).then((r) => r.json()).then((d) => setInsight(d.text ? d : null)).catch(() => {});
  }, [radarTo]);

  const page: React.CSSProperties = { background: C.bg, color: C.ink, minHeight: "100%", padding: "20px 16px 40px", boxSizing: "border-box" };
  if (!state) return <main className={body.className} style={page}>…</main>;
  const r = state.radar;
  const max = Math.max(1, ...(r?.entries.map((e) => e.viewsPerHour) ?? [1]));
  const requests = state.offers;

  return (
    <main className={body.className} style={page}>
      <div style={{ maxWidth: 980, margin: "0 auto", display: "grid", gap: 16 }}>
        <header>
          <h1 className={display.className} style={{ fontSize: 44, lineHeight: 0.95, margin: 0, fontWeight: 400 }}>Casa de discuri</h1>
          <p style={{ color: C.muted, margin: "8px 0 0", maxWidth: 640, lineHeight: 1.45 }}>
            Ce vede Global Records azi: care artiști au ritm acum, pe date reale, și cum se transformă asta în cereri de la branduri. Managerul decide pe cine contactează.
          </p>
        </header>

        {/* 1. Artiștii cu ritm acum (date reale) */}
        <Section title="Artiștii cu ritm acum" sub={r ? `${r.readings} citiri din ${r.channels} canale Global Records, de la ${new Date(r.from).toLocaleTimeString("ro-RO", { hour: "2-digit", minute: "2-digit" })} la ${new Date(r.to).toLocaleTimeString("ro-RO", { hour: "2-digit", minute: "2-digit" })}. ${r.selection}` : "Radarul nu are încă citiri."}>
          {r?.entries.map((e, i) => (
            <div key={e.videoId} style={{ display: "grid", gridTemplateColumns: "28px auto minmax(0,1fr) auto", gap: 12, alignItems: "center", padding: "10px 0", borderTop: i ? `1px solid ${C.line}` : "none" }}>
              <span className={display.className} style={{ fontSize: 22, color: i === 0 ? C.gold : C.faint }}>{i + 1}</span>
              <ArtistThumb src={e.thumbnail} alt={`${e.artist}: ${e.title}`} width={88} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 700 }}>{e.artist}</div>
                <div style={{ color: C.muted, fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{e.title}</div>
                <div style={{ height: 6, background: C.line, borderRadius: 3, marginTop: 6, maxWidth: 360 }}>
                  <div style={{ width: `${(e.viewsPerHour / max) * 100}%`, height: 6, background: i === 0 ? C.gold : C.green, borderRadius: 3 }} />
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <DrawCurve series={e.series} width={96} height={24} color={C.green} delay={i * 80} />
                <div style={{ fontWeight: 700 }}>≈{fmt(e.viewsPerHour)}<span style={{ color: C.muted, fontWeight: 400, fontSize: 12 }}> /oră</span></div>
              </div>
            </div>
          ))}
          {r && <p style={{ color: C.muted, fontSize: 13, margin: "10px 0 0" }}>{r.limit} Imaginile: miniaturile oficiale ale videoclipurilor, de pe YouTube.<Label k="observat" /></p>}
          {insight && (
            <p style={{ margin: "12px 0 0", lineHeight: 1.5, borderLeft: `3px solid ${C.gold}`, paddingLeft: 12 }}>
              {insight.text}<Label k={insight.source === "ai" ? "AI live" : "reguli"} />
            </p>
          )}
        </Section>

        {/* 2. Banii trec prin casa de discuri */}
        <Section title="Banii trec prin casa de discuri" sub="Onorariile trec prin contractele talentelor (casa de discuri, manager sau agenție), fără nicio cotă în plus. Contractele existente rămân.">
          {money ? (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 10 }}>
                {[
                  ["Către talente, prin contracte", money.totals.toTalents, "€"],
                  ["Taxa FAIMA (venit brut)", money.totals.faimaGross, "€"],
                  ["Lansări confirmate", money.totals.confirmedLaunches, ""],
                  ["Plătit de fani", money.totals.fansPaid, "€"],
                ].map(([label, v, u]) => (
                  <div key={label as string} style={{ border: `1px solid ${C.line}`, borderRadius: 12, padding: 12 }}>
                    <div style={{ color: C.muted, fontSize: 12 }}>{label}</div>
                    <div className={display.className} style={{ fontSize: 28, lineHeight: 1.1 }}><CountUp value={v as number} /> <span style={{ fontSize: 14 }}>{u}</span></div>
                  </div>
                ))}
              </div>
              {money.totals.confirmedLaunches === 0 && <p style={{ color: C.muted, margin: "10px 0 0" }}>Nicio lansare confirmată încă. Exemplul Nova: din 50.000 €, 47.500 € merg la creatori, 1.500 € acoperă producția, iar 1.000 € (2%) e taxa FAIMA.</p>}
              {money.returningBrands.map((b) => (
                <p key={b.brand} style={{ margin: "10px 0 0", color: C.gold, fontWeight: 600 }}>{b.proposal}</p>
              ))}
              <p style={{ color: C.faint, fontSize: 12, margin: "10px 0 0" }}>Taxa FAIMA e venit brut, nu profit. Raportăm separat bugetele administrate, venitul FAIMA și marja.<Label k="exemplu" /></p>
            </>
          ) : "…"}
        </Section>

        {/* 3. Cererile de la branduri */}
        <Section title="Cererile de la branduri" sub="Cererea vine de la brand. FAIMA propune o echipă și spune de ce.">
          {requests.map((o) => (
            <div key={o.id} style={{ borderTop: `1px solid ${C.line}`, padding: "10px 0" }}>
              <div style={{ display: "flex", gap: 8, alignItems: "baseline", flexWrap: "wrap" }}>
                <span style={{ fontWeight: 700, color: o.state === "confirmata" ? C.green : o.state === "propunere" ? C.gold : C.muted }}>
                  {o.state === "cerere" ? "cerere" : o.state === "propunere" ? "propunere" : "lansare confirmată"}
                </span>
                <span>{o.title.replace(/^Brief deschis:\s*/, "")}</span>
                <span style={{ color: C.muted, fontSize: 13 }}>{o.cost ? `${fmt(o.cost)} €, exemplu` : "bugetul se stabilește în negociere"}</span>
              </div>
              {o.team.length > 0 && <div style={{ fontSize: 14, marginTop: 4 }}>Echipa: {o.team.filter((t) => !t.includes("etapa 2")).join(", ")}</div>}
              {o.state !== "cerere" && <div style={{ color: C.muted, fontSize: 13, marginTop: 4, lineHeight: 1.4 }}>{o.hypothesis}</div>}
            </div>
          ))}
          <Label k="simulat" />
        </Section>

        {/* 4. Memoria colaborărilor */}
        <Section title="Cine a mers bine împreună" sub="Memoria colaborărilor: lansările încheiate, cine a acceptat, ce s-a continuat. Pe ea se sprijină propunerile din Bursă.">
          {memory?.duos.slice(0, 4).map((d) => (
            <div key={d.names} style={{ display: "flex", justifyContent: "space-between", gap: 10, borderTop: `1px solid ${C.line}`, padding: "8px 0" }}>
              <b>{d.names}</b>
              <span style={{ color: C.muted }}>{d.together} campanii comune, {d.quality}% contribuții acceptate, {d.continuations} continuări</span>
            </div>
          )) ?? "…"}
          <p style={{ color: C.faint, fontSize: 12, margin: "8px 0 0" }}>Istoric fictiv, ca să arătăm mecanismul. Rata descrie campaniile, nu vânzări.<Label k="simulat" /></p>
        </Section>
      </div>
    </main>
  );
}
