"use client";
// /poveste — „Cât valorează un «da»?” (discursul Astrei, docs/astra/01-DISCURS.txt) ca demo ghidat, pas cu pas, pe date live.
// → / Spațiu: pasul următor (face acțiunea în creier și o animă). ←: înapoi. R: de la capăt (pregătește demo-ul).
// Folderul laptopului A. Plasa de siguranță pentru 20:00: merge singură, cu kitul de mișcare (lib/ui).
import { useCallback, useEffect, useRef, useState } from "react";
import { useFaimaState } from "@/lib/useFaimaState";
import { body, display } from "@/lib/fonts";
import { ArtistThumb, C, CountUp, DrawCurve, LiveBar, MoneySplit, OfferFlight, Stamp, Tag, VersionChip } from "@/lib/ui";
import type { FaimaState, LaunchReport } from "@/lib/types";

type Post = (url: string, body?: unknown) => Promise<unknown>;
type StepDef = { time: string; title: string; say: string; enter?: (s: FaimaState, post: Post) => Promise<void> };

const L = "/api/launches/nova-1";
const STEPS: StepDef[] = [
  { time: "00:00", title: "Cât valorează un «da»?", say: "„Da, puteți posta piesa mea.” Înseamnă asta că brandul o poate folosi și în reclamă plătită? FAIMA îi arată managerului cine a acceptat, ce drepturi cere brandul și dacă oferta încape în buget." },
  { time: "00:24", title: "Ce vede casa de discuri", say: "Începem în România. Global Records vede aici ritmul real al clipurilor din selecție, pe date publice YouTube. E un motiv să deschidă o conversație. De aici încolo, toate negocierile și personajele sunt fictive." },
  {
    time: "00:52", title: "De ce tocmai ei?", say: "Un brand de băuturi caută o echipă în România. FAIMA propune un artist și un creator disponibili și arată ce au făcut împreună. Sunt încă liberi să refuze.",
    enter: async (s, post) => { const o = s.offers.find((x) => x.id === "cerere-1"); if (o?.state === "cerere") await post("/api/offers/cerere-1"); },
  },
  {
    time: "01:25", title: "Un «da» la postare organică", say: "Nova vinde căști. Mara lasă un refren deschis, un streamer îl transformă în provocare. Bugetul e de 50.000 €. Brandul aprobă postarea organică.",
    enter: async (s, post) => { const l = s.launches[0]; if (l.approvals.brand !== l.version) await post(`${L}/approve`, { who: "brand", version: l.version }); },
  },
  {
    time: "01:40", title: "Brandul cere reclamă plătită", say: "Acum cere și 14 zile de reclamă plătită. Cu piesa A ajungem la 52.000 €. Uitați-vă la aprobare. A dispărut.",
    enter: async (s, post) => { const l = s.launches[0]; if (!(l.usage === "paid" && l.track === "A")) await post(`${L}/team`, { usage: "paid", track: "A" }); },
  },
  {
    time: "01:55", title: "Înregistrarea B", say: "Alegem înregistrarea B, cu utilizarea inclusă. Revenim la 50.000 €. Versiunea nouă își așteaptă aprobările.",
    enter: async (s, post) => { const l = s.launches[0]; if (l.track !== "B") await post(`${L}/team`, { usage: "paid", track: "B" }); },
  },
  {
    time: "02:05", title: "Oferta pleacă spre fiecare artist", say: "Trimitem oferta. Fiecare artist o primește și alege.",
    enter: async (s, post) => { if (!Object.keys(s.launches[0].invites ?? {}).length) await post(`${L}/invite`); },
  },
  {
    time: "02:20", title: "Un refuz care schimbă echipa", say: "Urmăriți-l pe Vlad. Refuză. Tudor e disponibil pentru același rol și primește invitația. Bugetul rămâne în plafon.",
    enter: async (s, post) => {
      const l = s.launches[0];
      if (l.invites?.vlad?.status === "refuzata") return;
      for (const t of l.team.map((x) => x.talentId).filter((x): x is string => Boolean(x) && x !== "vlad")) {
        if (l.invites?.[t]?.status !== "acceptata") await post(`${L}/respond`, { talentId: t, answer: "accept" });
      }
      const r = (await post(`${L}/respond`, { talentId: "vlad", answer: "refuz" })) as { replacedBy?: string };
      if (r?.replacedBy) await new Promise((ok) => setTimeout(ok, 1600)).then(() => post(`${L}/respond`, { talentId: r.replacedBy!, answer: "accept" }));
    },
  },
  {
    time: "02:38", title: "Artiștii au acceptat. Acum campania.", say: "Patru accepturi nu înseamnă încă o campanie. Acum aprobă brandul, managerul, partenerul și titularul drepturilor, pe versiunea curentă. Regulile calculează banii, AI-ul explică, oamenii decid.",
    enter: async (s, post) => { const l = s.launches[0]; if (l.status !== "confirmata") for (const w of l.requiredApprovals) if (l.approvals[w] !== l.version) await post(`${L}/approve`, { who: w, version: l.version }); },
  },
  { time: "02:55", title: "Unde merg banii", say: "Talentele își primesc onorariile prin contractele lor, prin casa de discuri, manager sau agenție, fără nicio cotă în plus. Taxa FAIMA e venit brut, nu profit. Fanii nu plătesc nimic." },
  { time: "03:10", title: "Fanii continuă materialul", say: "De pe telefon, fanii continuă materialul talentului lor. AI-ul verifică dacă e pe temă, iar bara crește pe loc. Când ambele bare ating pragul, se deblochează finalul comun." },
  { time: "03:30", title: "Ce vrem să demonstrăm", say: "Vrem să aflăm cu o casă de discuri, un brand și trei briefuri românești, în 30 de zile, cât timp câștigă un manager. Cu ce brief am putea începe împreună?" },
];

function Panel({ children, wide }: { children: React.ReactNode; wide?: boolean }) {
  return <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 22, padding: "24px 28px", width: "100%", maxWidth: wide ? 1240 : 980, boxSizing: "border-box" }}>{children}</div>;
}

export default function Poveste() {
  const { state, post } = useFaimaState(700);
  const [i, setI] = useState(0);
  const [busy, setBusy] = useState(false);
  const [report, setReport] = useState<LaunchReport | null>(null);
  const [insight, setInsight] = useState<string | null>(null);
  const [link, setLink] = useState<string>("");
  const stateRef = useRef<FaimaState | null>(null);
  useEffect(() => { stateRef.current = state; }, [state]);

  const stamp = state?.updatedAt;
  useEffect(() => {
    if (!stamp) return;
    fetch(`${L}/report`, { cache: "no-store" }).then((r) => r.json()).then(setReport).catch(() => {});
  }, [stamp]);
  useEffect(() => {
    fetch("/api/radar/insight", { cache: "no-store" }).then((r) => r.json()).then((d) => setInsight(d.text ?? null)).catch(() => {});
    fetch("/api/fan-link", { cache: "no-store" }).then((r) => r.json()).then((d) => setLink((d.urls?.[0] ?? d.local ?? "").replace(/^http:\/\//, ""))).catch(() => {});
  }, []);

  const go = useCallback(async (next: number) => {
    if (busy || next < 0 || next >= STEPS.length) return;
    setI(next);
    const s = stateRef.current;
    const enter = STEPS[next].enter;
    if (enter && s && next > i) { setBusy(true); try { await enter(s, post); } finally { setBusy(false); } }
  }, [busy, i, post]);

  const restart = useCallback(async () => {
    setBusy(true);
    try { await post("/api/demo/prepare"); } finally { setBusy(false); setI(0); }
  }, [post]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); go(i + 1); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(i - 1); }
      if (e.key === "r" || e.key === "R") restart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, i, restart]);

  if (!state) return <main className={body.className} style={{ background: C.bg, color: C.ink, minHeight: "100vh" }} />;
  const l = state.launches[0];
  const step = STEPS[i];
  const money = report?.money ?? [];
  const val = (k: string) => Number(money.find((x) => x.key === k)?.value ?? 0);
  const total = val("brand_pays") || l.total;
  const offer = state.offers.find((o) => o.id === "cerere-1");

  return (
    <main className={body.className} style={{ background: C.bg, color: C.ink, minHeight: "100vh", display: "grid", gridTemplateRows: "auto 1fr auto", padding: "22px 34px", boxSizing: "border-box", gap: 18 }}>
      {/* Antetul poveștii */}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 24 }}>
        <div>
          <div style={{ color: C.muted, fontSize: 14 }}>FAIMA · {step.time}</div>
          <h1 key={i} className={display.className} style={{ fontSize: "clamp(36px, 4.4vw, 64px)", lineHeight: 0.95, margin: "4px 0 0", fontWeight: 400, animation: "none" }}>{step.title}</h1>
        </div>
        <div className={display.className} style={{ fontSize: 30, color: C.gold, whiteSpace: "nowrap" }}>Ziua {state.season.day} din 365</div>
      </header>

      {/* Scena pasului */}
      <section style={{ display: "grid", placeItems: "center", alignContent: "center", gap: 16 }}>
        {i === 0 && (
          <Panel>
            <div className={display.className} style={{ fontSize: "clamp(64px, 9vw, 140px)", lineHeight: 0.85 }}>FAIMA<span style={{ color: C.red }}>.</span></div>
            <p style={{ fontSize: 24, lineHeight: 1.35, margin: "16px 0 0", maxWidth: 820 }}>Un brief. Mai multe lumi. Un final construit împreună.</p>
            <p style={{ color: C.muted, fontSize: 18, margin: "10px 0 0" }}>Brandurile, artiștii și casa de discuri, pe același drum: de la „da” la o campanie aprobată.</p>
          </Panel>
        )}

        {i === 1 && (
          <Panel>
            {state.radar?.entries.map((e, k) => (
              <div key={e.videoId} style={{ display: "grid", gridTemplateColumns: "40px auto minmax(0,1fr) 200px 140px", alignItems: "center", gap: 14, padding: "8px 0", borderTop: k ? `1px solid ${C.line}` : "none" }}>
                <span className={display.className} style={{ fontSize: 28, color: k ? C.faint : C.gold }}>{k + 1}</span>
                <ArtistThumb src={e.thumbnail} alt={`${e.artist}: ${e.title}`} width={96} />
                <div><div style={{ fontWeight: 800, fontSize: 22 }}>{e.artist}</div><div style={{ color: C.muted, fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{e.title}</div></div>
                <DrawCurve series={e.series} width={200} height={40} delay={k * 120} />
                <div style={{ textAlign: "right", fontWeight: 800, fontSize: 22 }}>≈<CountUp value={e.viewsPerHour} /><span style={{ color: C.muted, fontSize: 13, fontWeight: 400 }}> /oră</span></div>
              </div>
            ))}
            <div style={{ color: C.muted, marginTop: 10 }}>{state.radar?.channels} canale Global Records, {state.radar?.readings} citiri. Managerul decide pe cine contactează.<Tag kind="observat" /></div>
            {insight && <p style={{ margin: "10px 0 0", borderLeft: `3px solid ${C.gold}`, paddingLeft: 12, lineHeight: 1.45 }}>{insight}</p>}
          </Panel>
        )}

        {i === 2 && offer && (
          <Panel>
            <div style={{ color: C.muted }}>Cererea: {offer.title.replace(/^Brief deschis:\s*/, "")} <Tag kind="simulat" /></div>
            <div style={{ display: "flex", gap: 14, margin: "16px 0", flexWrap: "wrap" }}>
              {offer.team.filter((t) => !t.includes("etapa 2")).map((t, k) => (
                <div key={t} style={{ border: `1px solid ${C.gold}`, borderRadius: 16, padding: "14px 18px", animation: `none`, opacity: 1 }}>
                  <div className={display.className} style={{ fontSize: 34 }}>{t.split(" (")[0]}</div>
                  <div style={{ color: C.muted }}>{k === 0 ? "artist" : "creator"}, liber</div>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 20, lineHeight: 1.45 }}><b style={{ color: C.gold }}>De ce echipa asta: </b>{offer.hypothesis.split(". Partenerul")[0].replace(/^Etapa 1: România, cu [^.]+\. /, "")}</div>
            <div style={{ marginTop: 12 }}><Stamp tone="gold">Propunere</Stamp></div>
          </Panel>
        )}

        {i >= 3 && i <= 5 && (
          <Panel>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
              <div>
                <div style={{ color: C.muted }}>Nova, brand fictiv · {l.usage === "paid" ? "reclamă plătită 14 zile" : "postare organică"} · înregistrarea {l.track}</div>
                <div className={display.className} style={{ fontSize: "clamp(72px, 10vw, 150px)", lineHeight: 1, color: l.withinCap ? C.ink : C.red }}><CountUp value={l.total} suffix=" €" /></div>
                <div style={{ marginTop: 6 }}><VersionChip version={l.version} /> <span style={{ color: l.withinCap ? C.green : C.red, fontWeight: 800, marginLeft: 8 }}>{l.withinCap ? "în plafon" : `peste plafonul de ${l.cap.toLocaleString("ro-RO")} €`}</span><Tag kind="exemplu" /></div>
              </div>
              <div style={{ minWidth: 260 }}>
                <div style={{ color: C.muted, marginBottom: 8 }}>Aprobările pentru versiunea {l.version}</div>
                {l.requiredApprovals.map((w) => (
                  <div key={`${w}-${l.version}`} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderTop: `1px solid ${C.line}` }}>
                    <span>{w === "brand" ? "Brandul" : w === "manager_ro" ? "Managerul" : w === "partener_it" ? "Partenerul" : "Titularul drepturilor"}</span>
                    {l.approvals[w] === l.version ? <Stamp tone="ok">Aprobat</Stamp> : <span style={{ color: C.faint }}>așteaptă</span>}
                  </div>
                ))}
              </div>
            </div>
          </Panel>
        )}

        {(i === 6 || i === 7 || i === 8) && (
          <Panel wide>
            <OfferFlight launch={l} talents={state.talents} brand="Nova" />
            <div style={{ marginTop: 14, display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
              {l.status === "confirmata"
                ? <Stamp tone="gold">Campania e confirmată, versiunea {l.version}</Stamp>
                : <span style={{ color: C.muted }}>{l.blockers[0] ?? ""}</span>}
              {i === 8 && l.status === "confirmata" && <span style={{ color: C.muted }}>Echipa, costul și versiunea pe care s-a dat acordul.</span>}
            </div>
          </Panel>
        )}

        {i === 9 && (
          <Panel>
            <div className={display.className} style={{ fontSize: 64, lineHeight: 1 }}><CountUp value={total} suffix=" €" /></div>
            <div style={{ color: C.muted, margin: "4px 0 16px" }}>Lansarea Nova, confirmată<Tag kind="exemplu" /></div>
            {money.length > 1 && (
              <MoneySplit total={total} parts={[
                { label: "Talente, prin contracte", amount: val("to_talents"), color: C.gold, note: "prin casa de discuri, manager sau agenție" },
                { label: "Comunitățile", amount: val("to_communities"), color: C.green, note: "fanii nu plătesc" },
                { label: "Taxa FAIMA", amount: val("faima_fee"), color: C.red, note: "venit brut, nu profit" },
                { label: "Premiu și producție", amount: Math.max(0, total - val("to_talents") - val("to_communities") - val("faima_fee")), color: C.faint },
              ]} />
            )}
          </Panel>
        )}

        {i === 10 && (
          <Panel>
            <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 24, alignItems: "center" }}>
              <div>
                <LiveBar label="Materialul românesc, continuat" value={l.relay.counts.RO_IT} max={l.relay.thresholds.RO_IT} color={C.red} />
                <LiveBar label="Materialul partenerului, continuat" value={l.relay.counts.IT_RO} max={l.relay.thresholds.IT_RO} color={C.gold} />
                {l.relay.unlocked && <div style={{ marginTop: 8 }}><Stamp tone="gold">Finalul comun e deblocat</Stamp></div>}
                <div style={{ marginTop: 6 }}><Tag kind="simulat" /></div>
              </div>
              <div style={{ textAlign: "center", border: `1px solid ${C.red}`, background: C.redSoft, borderRadius: 18, padding: "16px 22px" }}>
                <div style={{ color: C.muted }}>De pe telefon</div>
                <div className={display.className} style={{ fontSize: 34, color: C.red }}>{link || "…/fan"}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <button onClick={() => post("/api/demo/boost", { launchId: l.id, direction: "RO_IT", count: 3 })} style={{ background: "transparent", color: C.muted, border: `1px solid ${C.line}`, borderRadius: 10, padding: "6px 10px" }}>+3 (rezervă)</button>
              <button onClick={() => post("/api/demo/boost", { launchId: l.id, direction: "IT_RO", count: 3 })} style={{ background: "transparent", color: C.muted, border: `1px solid ${C.line}`, borderRadius: 10, padding: "6px 10px" }}>+3 (rezervă)</button>
            </div>
          </Panel>
        )}

        {i === 11 && (
          <Panel>
            <p className={display.className} style={{ fontSize: "clamp(34px, 4vw, 56px)", lineHeight: 1.1, margin: 0 }}>
              Beach, Please! aduce lumea în România 5 zile pe an. NIBIRU, 74 de zile. <span style={{ color: C.red }}>FAIMA, în fiecare zi.</span>
            </p>
            <p style={{ fontSize: 22, color: C.muted, margin: "18px 0 0" }}>Pilot de 30 de zile: o casă de discuri, un brand, trei briefuri românești. Vrem să construim asta cu voi.</p>
          </Panel>
        )}

        <p style={{ maxWidth: 980, margin: 0, fontSize: 19, lineHeight: 1.45, color: C.muted, textAlign: "center" }}>{step.say}</p>
      </section>

      {/* Navigarea */}
      <footer style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
        <div style={{ display: "flex", gap: 6 }}>
          {STEPS.map((s, k) => (
            <button key={s.title} aria-label={`Pasul ${k + 1}: ${s.title}`} onClick={() => go(k)} style={{ width: k === i ? 28 : 10, height: 10, borderRadius: 5, border: "none", background: k === i ? C.red : k < i ? C.muted : C.line, transition: "width .3s", cursor: "pointer", padding: 0 }} />
          ))}
        </div>
        <div style={{ color: C.faint, fontSize: 13 }}>{busy ? "…" : "→ pasul următor · ← înapoi · R de la capăt"} · brand, artiști și fani fictivi</div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={restart} disabled={busy} style={{ background: "transparent", color: C.muted, border: `1px solid ${C.line}`, borderRadius: 10, padding: "8px 12px" }}>De la capăt</button>
          <button onClick={() => go(i + 1)} disabled={busy || i === STEPS.length - 1} style={{ background: C.red, color: "#fff", border: "none", borderRadius: 10, padding: "8px 16px", fontWeight: 800 }}>Următorul →</button>
        </div>
      </footer>
    </main>
  );
}
