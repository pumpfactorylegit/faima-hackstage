"use client";
// /ui-kit — previzualizarea kitului de mișcare FAIMA (lib/ui), pe date live. Pentru Fable: vezi fiecare piesă cum se mișcă.
// E și o plasă de siguranță: povestea „Cât valorează un «da»?” se poate arăta de aici, animat.
import { useEffect, useState } from "react";
import { useFaimaState } from "@/lib/useFaimaState";
import { body, display } from "@/lib/fonts";
import { C, CountUp, DrawCurve, LiveBar, MoneySplit, OfferFlight, Stamp, Tag, VersionChip } from "@/lib/ui";
import type { LaunchReport } from "@/lib/types";

const btn: React.CSSProperties = { background: "transparent", color: C.ink, border: `1px solid ${C.line}`, borderRadius: 10, padding: "8px 12px", fontWeight: 700, cursor: "pointer" };

function Block({ title, code, children }: { title: string; code: string; children: React.ReactNode }) {
  return (
    <section style={{ background: C.panel, borderRadius: 18, padding: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
        <h2 className={display.className} style={{ fontSize: 24, margin: 0, fontWeight: 400 }}>{title}</h2>
        <code style={{ color: C.faint, fontSize: 12 }}>{code}</code>
      </div>
      <div style={{ marginTop: 14 }}>{children}</div>
    </section>
  );
}

export default function UiKit() {
  const { state, post } = useFaimaState(800);
  const [report, setReport] = useState<LaunchReport | null>(null);
  const [msg, setMsg] = useState("");
  const stamp = state?.updatedAt;
  useEffect(() => {
    if (!stamp) return;
    fetch("/api/launches/nova-1/report", { cache: "no-store" }).then((r) => r.json()).then(setReport).catch(() => {});
  }, [stamp]);

  if (!state) return <main className={body.className} style={{ background: C.bg, color: C.ink, minHeight: "100vh", padding: 24 }}>…</main>;
  const l = state.launches[0];
  const L = `/api/launches/${l.id}`;
  const team = l.team.map((s) => s.talentId).filter((x): x is string => Boolean(x));
  const money = report?.money ?? [];
  const val = (k: string) => Number(money.find((x) => x.key === k)?.value ?? 0);
  const total = val("brand_pays") || l.total;

  async function vladRefuza() {
    for (const t of team.filter((x) => x !== "vlad")) await post(`${L}/respond`, { talentId: t, answer: "accept" });
    const r = (await post(`${L}/respond`, { talentId: "vlad", answer: "refuz" })) as { replacedBy?: string };
    setMsg(r.replacedBy ? `Vlad a refuzat. ${r.replacedBy} primește oferta.` : "");
  }
  async function totiAccepta() {
    for (const t of team) if (l.invites?.[t]?.status === "trimisa" || (l.invites?.[t] && l.invites[t].version !== l.version)) await post(`${L}/respond`, { talentId: t, answer: "accept" });
  }

  return (
    <main className={body.className} style={{ background: C.bg, color: C.ink, minHeight: "100vh", padding: "24px 20px 60px" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gap: 16 }}>
        <header>
          <h1 className={display.className} style={{ fontSize: 48, margin: 0, fontWeight: 400, lineHeight: 0.95 }}>Kitul de mișcare FAIMA</h1>
          <p style={{ color: C.muted, margin: "8px 0 0" }}>Piesele din <code>lib/ui</code>, pe date live. Fiecare buton declanșează mișcarea reală din creier.</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
            <button style={btn} onClick={() => { setMsg(""); post("/api/reset"); }}>Resetează</button>
            <button style={btn} onClick={() => post(`${L}/team`, { usage: "paid", track: "A" })}>Reclamă plătită, piesa A</button>
            <button style={btn} onClick={() => post(`${L}/team`, { usage: "paid", track: "B" })}>Înregistrarea B</button>
            <button style={btn} onClick={() => post(`${L}/invite`)}>Trimite oferta</button>
            <button style={btn} onClick={vladRefuza}>Vlad refuză</button>
            <button style={btn} onClick={totiAccepta}>Toți acceptă</button>
            <button style={btn} onClick={async () => { for (const w of l.requiredApprovals) await post(`${L}/approve`, { who: w, version: l.version }); }}>Aprobă campania</button>
            <button style={btn} onClick={() => post("/api/demo/boost", { launchId: l.id, direction: "RO_IT", count: 3 })}>+3 RO → IT</button>
            <button style={btn} onClick={() => post("/api/demo/boost", { launchId: l.id, direction: "IT_RO", count: 3 })}>+3 IT → RO</button>
          </div>
          {msg && <p style={{ color: C.gold, margin: "10px 0 0" }}>{msg}</p>}
        </header>

        <Block title="Oferta care zboară" code="<OfferFlight launch talents brand />">
          <OfferFlight launch={l} talents={state.talents} brand="Nova" />
          {l.blockers.length > 0 && <p style={{ color: C.muted, margin: "12px 0 0" }}>{l.blockers[0]}</p>}
          {l.status === "confirmata" && <div style={{ marginTop: 12 }}><Stamp tone="gold">Confirmată, versiunea {l.version}</Stamp></div>}
        </Block>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 16 }}>
          <Block title="Cifra și versiunea" code="<CountUp /> <VersionChip />">
            <div className={display.className} style={{ fontSize: 56, lineHeight: 1, color: l.withinCap ? C.ink : C.red }}><CountUp value={l.total} suffix=" €" /></div>
            <div style={{ marginTop: 8 }}><VersionChip version={l.version} /> <Tag kind="exemplu" /></div>
            <div style={{ marginTop: 8, color: l.withinCap ? C.green : C.red, fontWeight: 700 }}>{l.withinCap ? "în plafon" : "peste plafon"}</div>
          </Block>
          <Block title="Ștampilele" code='<Stamp tone="ok|no|wait|gold" />'>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
              <Stamp tone="wait">Ofertă primită</Stamp><Stamp tone="ok">Acceptă</Stamp><Stamp tone="no">Refuză</Stamp><Stamp tone="gold">Confirmată</Stamp>
            </div>
            <p style={{ color: C.muted, fontSize: 13 }}>Se re-joacă la fiecare <code>key</code> nou.</p>
          </Block>
        </div>

        <Block title="Unde merg banii" code="<MoneySplit total parts />">
          {money.length > 1 ? (
            <MoneySplit
              total={total}
              parts={[
                { label: "Talente, prin contracte", amount: val("to_talents"), color: C.gold, note: "prin casa de discuri, manager sau agenție" },
                { label: "Comunitățile", amount: val("to_communities"), color: C.green, note: "fanii nu plătesc" },
                { label: "Taxa FAIMA", amount: val("faima_fee"), color: C.red, note: "venit brut, nu profit" },
                { label: "Premiu și producție", amount: Math.max(0, total - val("to_talents") - val("to_communities") - val("faima_fee")), color: C.faint },
              ]}
            />
          ) : "…"}
          <div style={{ marginTop: 8 }}><Tag kind="exemplu" /></div>
        </Block>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 16 }}>
          <Block title="Curbele Radarului" code="<DrawCurve series delay />">
            {state.radar?.entries.map((e, i) => (
              <div key={e.videoId} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderTop: i ? `1px solid ${C.line}` : "none" }}>
                <b>{e.artist}</b><DrawCurve series={e.series} width={150} height={26} delay={i * 80} />
              </div>
            ))}
            <Tag kind="observat" />
          </Block>
          <Block title="Bara cu prag" code="<LiveBar label value max />">
            <LiveBar label="RO → IT" value={l.relay.counts.RO_IT} max={l.relay.thresholds.RO_IT} color={C.red} />
            <LiveBar label="IT → RO" value={l.relay.counts.IT_RO} max={l.relay.thresholds.IT_RO} color={C.gold} />
            {l.relay.unlocked && <Stamp tone="gold">Finalul comun e deblocat</Stamp>}
            <div><Tag kind="simulat" /></div>
          </Block>
        </div>
      </div>
    </main>
  );
}
