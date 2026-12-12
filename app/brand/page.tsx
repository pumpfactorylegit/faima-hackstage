"use client";
// Consola brandului (funcțională, simplă). Laptopul B face versiunile de scenă frumoase.
import { useEffect, useState } from "react";
import { useFaimaState } from "@/lib/useFaimaState";
import Sparkline from "@/lib/Sparkline";
import { APPROVER_LABEL, SLOT_LABEL, fmt } from "@/lib/logic";
import type { Launch, LaunchReport, ReportMetric, Track } from "@/lib/types";

const box: React.CSSProperties = { border: "1px solid #ddd", borderRadius: 10, padding: 16, marginBottom: 16 };
const tag = (bg: string, fg: string): React.CSSProperties => ({ background: bg, color: fg, borderRadius: 6, padding: "2px 8px", fontSize: 12, fontWeight: 600 });

export default function BrandConsole() {
  const { state, error, post } = useFaimaState();
  const [feasible, setFeasible] = useState<Track[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [removed, setRemoved] = useState<string[]>([]);
  const [report, setReport] = useState<LaunchReport | null>(null);
  const [bursaMsg, setBursaMsg] = useState<string | null>(null);
  const [insight, setInsight] = useState<{ text: string; source: string } | null>(null);
  const radarTo = state?.radar?.to;
  // Insight-ul AI pe Radarul real: se cere din nou doar la o citire nouă (serverul îl ține în cache).
  useEffect(() => {
    if (!radarTo) return;
    fetch("/api/radar/insight", { cache: "no-store" }).then((r) => r.json()).then((d) => setInsight(d.text ? d : null)).catch(() => {});
  }, [radarTo]);
  const stamp = state?.updatedAt;
  // Raportul se reface când se schimbă state-ul (contribuții, aprobări, încheiere).
  useEffect(() => {
    if (!stamp) return;
    fetch("/api/launches/nova-1/report", { cache: "no-store" }).then((r) => r.json()).then(setReport).catch(() => {});
  }, [stamp]);
  if (error) return <main style={{ padding: 24 }}>{error}</main>;
  if (!state) return <main style={{ padding: 24 }}>Se încarcă…</main>;
  const launch = state.launches[0] as Launch;
  const name = (id: string | null) => state.talents.find((t) => t.id === id)?.name ?? "—";
  // Doar talentele scoase explicit (altfel și rezervele, ex. Marco, ar fi excluse și „Scoate Elia” n-ar mai găsi partener).
  const excluded = removed;

  async function change(body: object) {
    setBusy(true);
    const r = await post(`/api/launches/${launch.id}/team`, body);
    setFeasible(r.feasibleTracks ?? null);
    setBusy(false);
  }

  async function sendBriefs() {
    setBusy(true);
    for (const s of launch.team) if (s.talentId) await post(`/api/launches/${launch.id}/brief`, { talentId: s.talentId });
    setBusy(false);
  }

  return (
    <main style={{ maxWidth: 980, margin: "0 auto", padding: "24px 16px", fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ margin: "0 0 4px" }}>{launch.title}</h1>
      <p style={{ margin: "0 0 16px", color: "#666" }}>
        Brand fictiv Nova · România ↔ Italia · plafon {fmt(launch.cap)} € · versiunea {launch.version} · stare: <b>{launch.status}</b>{" "}
        <span style={tag("#fbe4e7", "#b01c30")}>simulat</span>
      </p>

      <section style={box}>
        <h2 style={{ marginTop: 0 }}>Echipa propusă</h2>
        <ul>
          {launch.team.map((s) => (
            <li key={s.slot} style={{ marginBottom: 6 }}>
              <b>{SLOT_LABEL[s.slot]}:</b> {name(s.talentId)} <span style={{ color: "#666" }}>({s.reason})</span>{" "}
              {s.talentId && (
                <button disabled={busy} onClick={() => { const next = [...excluded, s.talentId!]; setRemoved(next); change({ exclude: next }); }}>Scoate</button>
              )}
            </li>
          ))}
        </ul>
        <p style={{ background: "#f5f5f7", color: "#111", padding: 12, borderRadius: 8 }}>
          <span style={tag(launch.teamNoteSource === "ai" ? "#e3f3e6" : "#f5ecd6", launch.teamNoteSource === "ai" ? "#1e6b34" : "#7a5a0d")}>
            {launch.teamNoteSource === "ai" ? "AI live" : launch.teamNoteSource}
          </span>{" "}
          {launch.teamNote || "Schimbă o condiție ca să vezi propunerea refăcută."}
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button disabled={busy} onClick={() => { setRemoved([]); change({ exclude: [] }); }}>Echipa inițială</button>
          <button disabled={busy} onClick={() => change({ usage: launch.usage === "paid" ? "organic" : "paid", exclude: excluded })}>
            Utilizare: {launch.usage === "paid" ? "reclamă plătită 14 zile" : "organic"} (schimbă)
          </button>
          <button disabled={busy} onClick={() => change({ track: launch.track === "A" ? "B" : "A", exclude: excluded })}>
            Varianta piesei: {launch.track} (schimbă)
          </button>
        </div>
        {feasible && <p style={{ fontSize: 14 }}>Variante fezabile în plafon: {feasible.length ? feasible.join(", ") : "niciuna"}</p>}
      </section>

      <section style={box}>
        <h2 style={{ marginTop: 0 }}>Brief-urile echipei, în limba fiecăruia</h2>
        <button disabled={busy} onClick={sendBriefs}>Scrie brief-urile pentru versiunea {launch.version}</button>
        {launch.team.filter((s) => s.talentId).map((s) => {
          const b = launch.briefs?.[s.talentId!];
          const current = b && b.version === launch.version;
          return (
            <div key={s.slot} style={{ borderTop: "1px solid #eee", padding: "8px 0" }}>
              <b>{name(s.talentId)}</b> <span style={{ color: "#666" }}>({SLOT_LABEL[s.slot]})</span>{" "}
              {!b && <i style={{ color: "#888" }}>netrimis</i>}
              {b && (
                <>
                  <span style={tag(b.source === "ai" ? "#e3f3e6" : "#f5ecd6", b.source === "ai" ? "#1e6b34" : "#7a5a0d")}>
                    {b.source === "ai" ? "AI live" : b.source} · {b.lang === "it" ? "italiană" : "română"}
                  </span>{" "}
                  {!current && <i style={{ color: "#b01c30" }}>scris pentru versiunea {b.version}, trebuie refăcut</i>}
                  <div style={{ fontSize: 14, marginTop: 4 }}>{b.text}</div>
                  {b.lang === "it" && <div style={{ fontSize: 13, color: "#666", marginTop: 2 }}>În română: {b.summaryRo}</div>}
                </>
              )}
            </div>
          );
        })}
      </section>

      <section style={box}>
        <h2 style={{ marginTop: 0 }}>Bugetul <span style={tag("#fbe4e7", "#b01c30")}>exemplu</span></h2>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            {launch.budget.map((l) => (
              <tr key={l.key}><td style={{ padding: 4 }}>{l.label}</td><td style={{ textAlign: "right" }}>{fmt(l.amount)} €</td></tr>
            ))}
            <tr><td style={{ padding: 4 }}><b>Total</b></td><td style={{ textAlign: "right", color: launch.withinCap ? "inherit" : "#b01c30" }}><b>{fmt(launch.total)} €</b></td></tr>
          </tbody>
        </table>
      </section>

      <section style={box}>
        <h2 style={{ marginTop: 0 }}>Aprobări pentru versiunea {launch.version}</h2>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {launch.requiredApprovals.map((w) => (
            <button key={w} onClick={() => post(`/api/launches/${launch.id}/approve`, { who: w })} disabled={launch.approvals[w] === launch.version}>
              {launch.approvals[w] === launch.version ? "✓ " : ""}{APPROVER_LABEL[w]}
            </button>
          ))}
        </div>
        {launch.blockers.length > 0 ? (
          <ul style={{ color: "#b01c30" }}>{launch.blockers.map((b) => <li key={b}>{b}</li>)}</ul>
        ) : (
          <p style={{ color: "#1e6b34" }}>Oferta e confirmată pentru versiunea {launch.version}.</p>
        )}
      </section>

      <section style={box}>
        <h2 style={{ marginTop: 0 }}>Pitch-uri primite (live)</h2>
        {launch.pitches.length === 0 && <p style={{ color: "#666" }}>Niciun pitch încă. Deschide /artist pe telefon.</p>}
        {launch.pitches.map((p) => (
          <div key={p.id} style={{ borderTop: "1px solid #eee", padding: "8px 0" }}>
            <b>{name(p.talentId)}</b> (versiunea {p.version}): {p.idea} · <i>{p.status}</i>{" "}
            <button onClick={() => post(`/api/launches/${launch.id}/pitches/${p.id}`, { status: "acceptat" })}>Acceptă</button>{" "}
            <button onClick={() => post(`/api/launches/${launch.id}/pitches/${p.id}`, { status: "modificari" })}>Cere modificări</button>
          </div>
        ))}
      </section>

      <section style={box}>
        <h2 style={{ marginTop: 0 }}>Releul <span style={tag("#fbe4e7", "#b01c30")}>simulat</span></h2>
        {(["RO_IT", "IT_RO"] as const).map((d) => {
          const n = launch.relay.counts[d], max = launch.relay.thresholds[d];
          return (
            <div key={d} style={{ margin: "8px 0" }}>
              <div>{d === "RO_IT" ? "RO → IT" : "IT → RO"}: {n} / {max} contribuții acceptate</div>
              <div style={{ height: 10, background: "#eee", borderRadius: 5 }}>
                <div style={{ width: `${Math.min(100, (n / max) * 100)}%`, height: 10, background: "#d7263d", borderRadius: 5 }} />
              </div>
              <button onClick={() => post("/api/demo/boost", { launchId: launch.id, direction: d, count: 3 })}>+3 contribuții</button>
            </div>
          );
        })}
        <p><b>{launch.relay.unlocked ? "Finalul comun e deblocat." : "Finalul comun se deblochează când ambele bare ating pragul."}</b></p>
        {launch.contributions.length > 0 && (
          <div style={{ marginTop: 8 }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Ultimele contribuții ({launch.contributions.filter((c) => c.status === "acceptat").length} acceptate din {launch.contributions.length})</div>
            {[...launch.contributions].reverse().slice(0, 6).map((c) => (
              <div key={c.id} style={{ fontSize: 13, borderTop: "1px solid #eee", padding: "4px 0" }}>
                <b style={{ color: c.status === "acceptat" ? "#1e6b34" : "#b01c30" }}>{c.status === "acceptat" ? "✓" : "✗"}</b>{" "}
                {c.fanName} · {c.direction === "RO_IT" ? "RO → IT" : c.direction === "IT_RO" ? "IT → RO" : "local"} · continuă {name(c.continuesTalentId)}
                {c.judge && <span style={{ ...tag(c.judge.source === "ai" ? "#e3f3e6" : "#f5ecd6", c.judge.source === "ai" ? "#1e6b34" : "#7a5a0d"), marginLeft: 6 }}>{c.judge.source === "ai" ? "arbitru AI" : "reguli"}</span>}
                {c.note && <div style={{ color: "#666" }}>„{c.note}”</div>}
                <div style={{ color: "#888" }}>{c.judge?.reasonRo ?? c.reason}</div>
              </div>
            ))}
          </div>
        )}
        <p style={{ fontSize: 14 }}>
          Fanii intră de pe telefon pe <a href="/fan" target="_blank" style={{ textDecoration: "underline" }}>/fan</a> (aceeași rețea Wi-Fi).
          Ecranul cu adresa, pentru juriu: <a href="/fan/intra" target="_blank" style={{ textDecoration: "underline" }}>/fan/intra</a>.
        </p>
      </section>

      <section style={box}>
        <h2 style={{ marginTop: 0 }}>Radarul <span style={tag("#e3f3e6", "#1e6b34")}>observat</span></h2>
        {!state.radar && <p>Lipsește data/radar.real.json. Rulează pnpm radar.</p>}
        {state.radar && (
          <>
            <p style={{ fontSize: 14, color: "#666" }}>
              {state.radar.readings} citiri, de la {new Date(state.radar.from).toLocaleTimeString("ro-RO")} la {new Date(state.radar.to).toLocaleTimeString("ro-RO")}. {state.radar.selection}
            </p>
            <table style={{ width: "100%" }}>
              <tbody>
                {state.radar.entries.map((e) => (
                  <tr key={e.videoId}><td>{e.artist}</td><td style={{ color: "#666" }}>{e.title.slice(0, 40)}</td><td><Sparkline series={e.series} width={110} height={24} color="#1e9e4a" /></td><td style={{ textAlign: "right" }}>≈{fmt(e.viewsPerHour)} / oră</td></tr>
                ))}
              </tbody>
            </table>
            {insight && (
              <p style={{ background: "#f5f5f7", color: "#111", padding: 12, borderRadius: 8 }}>
                <span style={tag(insight.source === "ai" ? "#e3f3e6" : "#f5ecd6", insight.source === "ai" ? "#1e6b34" : "#7a5a0d")}>{insight.source === "ai" ? "AI live" : "reguli"}</span>{" "}
                <span style={tag("#e3f3e6", "#1e6b34")}>observat</span> {insight.text}
              </p>
            )}
            <p style={{ fontSize: 13, color: "#888" }}>{state.radar.limit}</p>
          </>
        )}
      </section>

      <section style={box}>
        <h2 style={{ marginTop: 0 }}>Bursa <span style={tag("#fbe4e7", "#b01c30")}>simulat</span></h2>
        <button onClick={() => post(`/api/launches/${launch.id}/finish`)}>Încheie lansarea: Radarul propune continuarea</button>
        {bursaMsg && <p style={{ color: "#b01c30", fontWeight: 600 }}>{bursaMsg}</p>}
        {state.offers.map((o) => (
          <div key={o.id} style={{ borderTop: "1px solid #eee", padding: "8px 0" }}>
            <b>{o.title}</b> · <i>{o.state === "cerere" ? "cerere finanțată" : o.state === "propunere" ? "propunere" : "lansare confirmată"}</i>
            <div style={{ color: "#666", fontSize: 14 }}>{o.hypothesis}</div>
            {o.team.length > 0 && <div style={{ fontSize: 13 }}>Echipa: {o.team.join(", ")}</div>}
            {o.state !== "confirmata" && (
              <button onClick={async () => { const r = await post(`/api/offers/${o.id}`); setBursaMsg(r?.error ?? null); }}>Mută la starea următoare</button>
            )}
          </div>
        ))}
      </section>

      <section style={box}>
        <h2 style={{ marginTop: 0 }}>Clubul (Ușa): {state.club?.length ?? 0} intrați azi <span style={tag("#fbe4e7", "#b01c30")}>simulat</span></h2>
        {(state.club ?? []).length === 0 && <p style={{ color: "#666" }}>Nimeni încă. Talentele și brandurile intră de pe telefon pe <a href="/club" target="_blank" style={{ textDecoration: "underline" }}>/club</a>.</p>}
        {[...(state.club ?? [])].reverse().slice(0, 6).map((m) => (
          <div key={m.id} style={{ borderTop: "1px solid #eee", padding: "6px 0", fontSize: 14 }}>
            <b>{m.name}</b> · {m.kind === "brand" ? `brand de ${m.role}` : m.role} · {m.country}{" "}
            <span style={tag(m.matchSource === "ai" ? "#e3f3e6" : "#f5ecd6", m.matchSource === "ai" ? "#1e6b34" : "#7a5a0d")}>{m.matchSource === "ai" ? "AI live" : "reguli"}</span>
            <div style={{ color: "#666" }}>→ {m.fits}</div>
          </div>
        ))}
      </section>

      <section style={box}>
        <h2 style={{ marginTop: 0 }}>Sezonul: ziua {state.season.day} din {state.season.total} <span style={tag("#fbe4e7", "#b01c30")}>simulat</span></h2>
        <p style={{ margin: "0 0 6px" }}><b>Azi:</b> {state.season.today.title}</p>
        <ul style={{ margin: 0 }}>
          {state.season.upcoming.map((u) => (
            <li key={`${u.day}-${u.title}`}>
              Ziua {u.day}: {u.title} <span style={{ color: u.note === "confirmată în Bursă" ? "#1e6b34" : "#666", fontWeight: u.note === "confirmată în Bursă" ? 600 : 400 }}>· {u.note}</span>
            </li>
          ))}
        </ul>
        <p style={{ fontSize: 13, color: "#666" }}>{state.season.anchors.map((a) => `${a.label}: ${a.note}`).join(" · ")}</p>
      </section>

      {report && (
        <section style={box}>
          <h2 style={{ marginTop: 0 }}>Raportul lansării</h2>
          <p style={{ fontSize: 13, color: "#666", marginTop: 0 }}>Fiecare cifră are eticheta și sursa (treci cu mouse-ul pe ea). „Raportul îți vinde lansarea următoare.”</p>
          {([["Releul", report.relay], ["Calitatea", report.quality], ["Bugetul", report.budget], ["Radarul real", report.radar]] as [string, ReportMetric[]][]).map(([h, ms]) => (
            <div key={h} style={{ marginBottom: 10 }}>
              <div style={{ fontWeight: 600 }}>{h}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 4 }}>
                {ms.map((m) => (
                  <div key={m.key} title={`${m.definition} Sursa: ${m.source}`} style={{ border: "1px solid #ddd", borderRadius: 8, padding: "6px 10px", minWidth: 150 }}>
                    <div style={{ fontSize: 12, color: "#888" }}>{m.label}</div>
                    <div style={{ fontSize: 20, fontWeight: 700 }}>{typeof m.value === "number" ? fmt(m.value) : m.value} <span style={{ fontSize: 12, fontWeight: 400 }}>{m.unit}</span></div>
                    <span style={tag(m.provenance === "observat" ? "#e3f3e6" : m.provenance === "estimat" ? "#e4ecfb" : "#fbe4e7", m.provenance === "observat" ? "#1e6b34" : m.provenance === "estimat" ? "#1f4fa3" : "#b01c30")}>{m.provenance}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <p><b>Ce urmează:</b> {report.next.title}. <span style={{ color: "#666" }}>{report.next.hypothesis}</span></p>
        </section>
      )}

      <button onClick={() => post("/api/reset")}>Resetează demo-ul</button>
    </main>
  );
}
