"use client";
// Telecomanda demo-ului: butoanele în ordinea prezentării. Se deschide pe telefonul colegului sau într-o a doua fereastră.
// Ecranul mare (/stage/...) se actualizează singur în mai puțin de o secundă.
import { useEffect, useState } from "react";
import { useFaimaState } from "@/lib/useFaimaState";
import { fmt } from "@/lib/logic";
import type { Launch } from "@/lib/types";
import Timer from "./Timer";

type Step = { label: string; run: () => Promise<unknown> };
type Light = "verde" | "galben" | "roșu" | "gri";
type Health = {
  ai: { light: Light; mode: "auto" | "off"; pausedUntil: string | null; lastError: string | null; okCalls: number; calls: number };
  radar: { light: Light; minutesSince: number | null; readings: number };
  tracker: { light: Light; present: boolean; minutesSinceSave: number | null };
};
const DOT: Record<Light, string> = { verde: "#1e9e4a", galben: "#d49a00", roșu: "#c8102e", gri: "#999" };

export default function Operator() {
  const { state, post } = useFaimaState(1000);
  const [last, setLast] = useState<string>("");
  const [busy, setBusy] = useState(false);
  const [health, setHealth] = useState<Health | null>(null);
  // Starea demo-ului la 5 secunde: AI, Radarul real, tracker-ul.
  useEffect(() => {
    const load = () => fetch("/api/health", { cache: "no-store" }).then((r) => r.json()).then(setHealth).catch(() => setHealth(null));
    load();
    const t = setInterval(load, 5000);
    return () => clearInterval(t);
  }, []);
  const toggleAi = async () => {
    await fetch("/api/demo/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: health?.ai.mode === "off" ? "auto" : "off" }) });
    setHealth(await fetch("/api/health", { cache: "no-store" }).then((r) => r.json()));
  };
  if (!state) return <main style={{ padding: 16 }}>Se încarcă…</main>;
  const l = state.launches[0];
  const id = l.id;
  const approveAll = async () => {
    for (const w of l.requiredApprovals) await post(`/api/launches/${id}/approve`, { who: w });
  };
  const offer = state.offers.find((o) => o.fromLaunchId === id);

  const nameOf = (slot: string) => state.talents.find((t) => t.id === l.team.find((s) => s.slot === slot)?.talentId);
  const ro = nameOf("artist_ro"), it = nameOf("partner_it");
  // Un fan „live” (pseudonim nou de fiecare dată), cu descrierea verificată de arbitrul AI. Întoarce verdictul, ca operatorul să-l vadă.
  const fan = async (side: "ro" | "it", note: string) => {
    const r = (await post(`/api/launches/${id}/contributions`, {
      fanName: `fan-${side}-op${Date.now() % 100000}`,
      url: `https://www.tiktok.com/@faima.demo/video/${Date.now()}`,
      direction: side === "it" ? "RO_IT" : "IT_RO",
      continuesTalentId: (side === "it" ? ro : it)?.id ?? "necunoscut",
      note,
      lang: side,
    })) as Launch;
    const c = r.contributions?.at(-1);
    return c ? `${c.status === "acceptat" ? "✓ acceptată" : "✗ respinsă"} (${c.judge?.source === "ai" ? "arbitru AI" : "reguli"}): ${c.judge?.reasonRo ?? c.reason}` : "";
  };

  // Demo, în ordinea de pe scenă (docs/RUNBOOK-DEMO.md). Restul, separat, doar pentru întrebări.
  const demoList: { label: string; run: () => Promise<unknown> }[] = [
    {
      label: "★ Pregătește demo-ul (resetare + AI încălzit)",
      run: async () => {
        const r = (await post("/api/demo/prepare")) as { briefs?: { talent: string; source: string }[]; insight?: string };
        const ai = r.briefs?.filter((b) => b.source === "ai").length ?? 0;
        return `brief-uri AI: ${ai}/${r.briefs?.length ?? 0}, insight Radar: ${r.insight}`;
      },
    },
    { label: "Brandul trimite oferta fiecărui talent", run: () => post(`/api/launches/${id}/invite`) },
    {
      label: "Artiștii răspund: Vlad refuză → Tudor intră (rămâne în plafon)",
      run: async () => {
        const team = l.team.map((x) => x.talentId).filter((x): x is string => Boolean(x));
        for (const t of team.filter((x) => x !== "vlad")) await post(`/api/launches/${id}/respond`, { talentId: t, answer: "accept" });
        const r = (await post(`/api/launches/${id}/respond`, { talentId: "vlad", answer: "refuz" })) as { replacedBy?: string; total?: number };
        if (r.replacedBy) await post(`/api/launches/${id}/respond`, { talentId: r.replacedBy, answer: "accept" });
        return r.replacedBy ? `Vlad a refuzat, ${r.replacedBy} a acceptat; total ${r.total} €` : "răspunsuri trimise";
      },
    },
    { label: "Aprobă toate părțile", run: approveAll },
    { label: `Fan din Italia continuă materialul lui ${ro?.name ?? "artistului"} (arbitru AI)`, run: () => fan("it", `Ho ripreso il ritornello di ${ro?.name ?? "Mara"} e l'ho ballato in metro a Milano con i miei amici.`) },
    { label: `Fan din România continuă materialul lui ${it?.name ?? "partenerului"} (arbitru AI)`, run: () => fan("ro", `Am luat sunetul din Milano al lui ${it?.name ?? "Elia"} și l-am mixat cu un tramvai din București.`) },
    { label: "+5 contribuții România → Italia", run: () => post("/api/demo/boost", { launchId: id, direction: "RO_IT", count: 5 }) },
    { label: "+5 contribuții Italia → România", run: () => post("/api/demo/boost", { launchId: id, direction: "IT_RO", count: 5 }) },
    { label: "Încheie lansarea: Radarul propune", run: () => post(`/api/launches/${id}/finish`) },
    ...(offer && offer.state !== "confirmata" ? [{ label: "Confirmă oferta în Bursă", run: () => post(`/api/offers/${offer.id}`) }] : []),
  ];
  const questionList: { label: string; run: () => Promise<unknown> }[] = [
    { label: "Resetează demo-ul", run: () => post("/api/reset") },
    { label: "Toate talentele acceptă oferta", run: async () => { for (const s of l.team) if (s.talentId) await post(`/api/launches/${id}/respond`, { talentId: s.talentId, answer: "accept" }); } },
    {
      label: "Elia refuză → Marco (atenție: 51.000 €, peste plafon, oferta nu se mai confirmă)",
      run: async () => {
        const team = l.team.map((x) => x.talentId).filter((x): x is string => Boolean(x));
        for (const t of team.filter((x) => x !== "elia")) await post(`/api/launches/${id}/respond`, { talentId: t, answer: "accept" });
        const r = (await post(`/api/launches/${id}/respond`, { talentId: "elia", answer: "refuz" })) as { replacedBy?: string };
        if (r.replacedBy) await post(`/api/launches/${id}/respond`, { talentId: r.replacedBy, answer: "accept" });
        return r.replacedBy ? `Elia a refuzat, ${r.replacedBy} a acceptat` : "răspunsuri trimise";
      },
    },
    { label: "Scoate talentul italian (Elia)", run: () => post(`/api/launches/${id}/team`, { exclude: ["elia"] }) },
    { label: "Înapoi la echipa inițială", run: () => post(`/api/launches/${id}/team`, { exclude: [] }) },
    { label: "Brandul cere reclamă plătită (A)", run: () => post(`/api/launches/${id}/team`, { usage: "paid", track: "A" }) },
    { label: "Treci pe varianta B", run: () => post(`/api/launches/${id}/team`, { usage: "paid", track: "B" }) },
    { label: "AI: brief-urile echipei (RO + IT)", run: async () => { for (const s of l.team) if (s.talentId) await post(`/api/launches/${id}/brief`, { talentId: s.talentId }); return "Brief-urile sunt pe /artist și în /brand."; } },
    { label: "Clip în afara temei: arbitrul AI îl respinge", run: () => fan("ro", "Cumpără crypto acum, link în bio, câștigi bani rapid.") },
    {
      label: "Ușa: un brand intră în Club → cerere nouă în Bursă",
      run: async () => {
        const r = (await post("/api/club", { kind: "brand", name: `Sola ${Date.now() % 1000}`, country: "ES", role: "ochelari de soare", offer: "O lansare de vară cu creatori din București și Barcelona" })) as { member?: { fits: string; matchSource: string } };
        return r.member ? `${r.member.fits} (${r.member.matchSource === "ai" ? "AI" : "reguli"})` : "nu a mers";
      },
    },
    {
      label: "Bursa: cererea Spania trece în propunere (etapa 1: România)",
      run: async () => {
        const o = state.offers.find((x) => x.id === "cerere-1");
        if (!o || o.state !== "cerere") return "cererea Spania nu mai e în starea „cerere” (resetează)";
        const r = (await post("/api/offers/cerere-1")) as { hypothesis?: string };
        return r.hypothesis ?? "";
      },
    },
    {
      label: "Ușa: un talent din Spania intră în Club → propus pentru etapa 2",
      run: async () => {
        const r = (await post("/api/club", { kind: "talent", name: "Lucía", country: "ES", role: "youtuber", offer: "Vlog-uri despre mâncarea de stradă din Madrid" })) as { member?: { fits: string } };
        return r.member ? r.member.fits : "nu a mers";
      },
    },
    {
      label: "Bursa: confirmă cererea Spania → pornește mâine, în România",
      run: async () => {
        const r = (await post("/api/offers/cerere-1")) as { state?: string; error?: string };
        return r.error ?? (r.state === "confirmata" ? "confirmată, apare în sezon" : r.state ?? "");
      },
    },
    {
      label: "De mâine: treci la ziua următoare (oferta confirmată pornește)",
      run: async () => {
        const r = (await post("/api/demo/next-day")) as { day?: number; launch?: { title: string } | null; message?: string };
        return r.launch ? `Ziua ${r.day}: ${r.launch.title}` : `Ziua ${r.day}. ${r.message ?? ""}`;
      },
    },
  ];
  const steps: Step[] = demoList.map((s, i) => ({ ...s, label: `${i} · ${s.label}` }));
  const extra: Step[] = questionList.map((s) => ({ ...s, label: s.label }));

  async function go(s: Step) {
    setBusy(true);
    const out = await s.run();
    setLast(typeof out === "string" && out ? `${s.label} → ${out}` : s.label);
    setBusy(false);
  }

  return (
    <main style={{ maxWidth: 460, margin: "0 auto", padding: 16, fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ fontSize: 22, margin: "0 0 4px" }}>Telecomanda FAIMA</h1>
      <p style={{ margin: "0 0 12px", color: "#666", fontSize: 14 }}>
        v{l.version} · {l.status} · {fmt(l.total)} € {l.withinCap ? "" : "(peste plafon)"} · RO→IT {l.relay.counts.RO_IT}/{l.relay.thresholds.RO_IT} · IT→RO {l.relay.counts.IT_RO}/{l.relay.thresholds.IT_RO}
        {l.relay.unlocked ? " · final deblocat" : ""} · AI: {l.teamNoteSource}
      </p>
      <Timer />
      {health ? (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", fontSize: 13, margin: "0 0 12px" }}>
          <span><b style={{ color: DOT[health.ai.light] }}>●</b> AI {health.ai.mode === "off" ? "oprit (reguli)" : health.ai.pausedUntil ? "pe pauză 60 s (reguli)" : `live (${health.ai.okCalls}/${health.ai.calls})`}</span>
          <span><b style={{ color: DOT[health.radar.light] }}>●</b> Radar real: {health.radar.minutesSince ?? "—"} min · {health.radar.readings} citiri</span>
          {health.tracker.present && <span><b style={{ color: DOT[health.tracker.light] }}>●</b> tracker: {health.tracker.minutesSinceSave} min</span>}
          <button onClick={toggleAi} style={{ fontSize: 13 }}>{health.ai.mode === "off" ? "Pornește AI-ul" : "Oprește AI-ul (fără internet)"}</button>
        </div>
      ) : (
        <p style={{ fontSize: 13, color: "#c8102e" }}>● Serverul nu răspunde la /api/health</p>
      )}
      <div style={{ fontSize: 13, fontWeight: 700, margin: "4px 0 6px" }}>Demo, în ordine</div>
      <div style={{ display: "grid", gap: 10 }}>
        {steps.map((s) => (
          <button key={s.label} disabled={busy} onClick={() => go(s)} style={{ fontSize: 18, padding: "14px 12px", textAlign: "left", borderRadius: 10 }}>
            {s.label}
          </button>
        ))}
      </div>
      <details style={{ marginTop: 14 }}>
        <summary style={{ fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Pentru întrebări (nu în cele 4 minute)</summary>
        <div style={{ display: "grid", gap: 8, marginTop: 8 }}>
          {extra.map((s) => (
            <button key={s.label} disabled={busy} onClick={() => go(s)} style={{ fontSize: 15, padding: "10px 12px", textAlign: "left", borderRadius: 10 }}>
              {s.label}
            </button>
          ))}
        </div>
      </details>
      {last && <p style={{ fontSize: 14, color: "#1e6b34" }}>Făcut: {last}</p>}
      {l.blockers.length > 0 && <p style={{ fontSize: 13, color: "#b01c30" }}>{l.blockers[0]}</p>}
      <p style={{ fontSize: 13 }}>
        Ecrane: <a href="/despre" target="_blank" style={{ textDecoration: "underline" }}>Ce e FAIMA</a> · <a href="/fan/intra" target="_blank" style={{ textDecoration: "underline" }}>adresa pentru telefoane</a> · <a href="/brand" target="_blank" style={{ textDecoration: "underline" }}>consola</a>
      </p>
      <p style={{ fontSize: 12, color: "#888" }}>Brand, talente și fani fictivi. Radarul folosește date publice reale.</p>
    </main>
  );
}
