"use client";
// /app/fan — fanul, în aplicație (laptopul A). Doar conținut: antetul și navigarea vin din scheletul lui Fable (app/app/layout.tsx).
// Fanul vine pentru conținutul talentului lui și rămâne pentru că poate debloca și intra în ce urmează (FAIMA-Master).
// Contribuția propriu-zisă se face pe /fan (telefonul), testat deja.
import { useEffect, useState } from "react";
import { useFaimaState } from "@/lib/useFaimaState";
import { body, display } from "@/lib/fonts";
import { C, LiveBar, Stamp, Tag } from "@/lib/ui";

type FanApi = { why: string[]; fan?: { streak: number; alive: boolean; finalsBuilt: number; inMontage: string[]; accepted: number }; board?: { name: string; finalsBuilt: number; streak: number }[] };

export default function FanView() {
  const { state } = useFaimaState(1500);
  const [link, setLink] = useState<string | null>(null);
  const [fan, setFan] = useState<FanApi | null>(null);
  const [me] = useState<string | null>(() => (typeof window === "undefined" ? null : localStorage.getItem("faima.fan.name")));
  const stamp = state?.updatedAt;

  useEffect(() => {
    fetch("/api/fan-link", { cache: "no-store" }).then((r) => r.json()).then((d) => setLink((d.urls?.[0] ?? d.local ?? "").replace(/^http:\/\//, ""))).catch(() => {});
  }, []);
  useEffect(() => {
    if (!stamp) return;
    fetch(`/api/fans${me ? `?name=${encodeURIComponent(me)}` : ""}`, { cache: "no-store" }).then((r) => r.json()).then(setFan).catch(() => {});
  }, [stamp, me]);

  const page: React.CSSProperties = { background: C.bg, color: C.ink, minHeight: "100%", padding: "20px 16px 40px", boxSizing: "border-box" };
  if (!state) return <main className={body.className} style={page}>…</main>;
  const l = state.launches[0];
  const r = l.relay;
  const name = (id: string | null) => state.talents.find((t) => t.id === id)?.name ?? "—";
  const content = l.team.filter((s) => s.talentId).map((s) => ({
    id: s.talentId!,
    who: name(s.talentId),
    what:
      s.slot === "artist_ro" ? "15 secunde cu un final deschis. Îl continui tu." :
      s.slot === "streamer_ro" ? "Sunetul devine o provocare live, seara." :
      s.slot === "youtuber_ro" ? "Povestea din spatele sunetului, filmată în oraș." :
      "Continuarea din cealaltă țară, care întoarce provocarea.",
  }));
  const montage = (l.montage?.contributionIds ?? []).map((id) => l.contributions.find((c) => c.id === id)).filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <main className={body.className} style={page}>
      <div style={{ maxWidth: 760, margin: "0 auto", display: "grid", gap: 16 }}>
        <header>
          <h1 className={display.className} style={{ fontSize: 44, lineHeight: 0.95, margin: 0, fontWeight: 400 }}>Fanul</h1>
          <p style={{ color: C.muted, margin: "8px 0 0", lineHeight: 1.45 }}>
            Vii pentru conținutul talentului tău. Rămâi pentru că poți debloca finalul și poți intra în montaj. Nu plătești nimic.
          </p>
        </header>

        {/* Conținutul de azi */}
        <section style={{ background: C.panel, borderRadius: 18, padding: 18 }}>
          <h2 className={display.className} style={{ fontSize: 26, margin: 0, fontWeight: 400 }}>Azi în FAIMA <Tag kind="simulat" /></h2>
          <p style={{ color: C.muted, margin: "6px 0 12px" }}>{l.title}, brand fictiv.</p>
          <div style={{ display: "grid", gap: 10 }}>
            {content.map((c) => {
              const continued = l.contributions.filter((x) => x.status === "acceptat" && x.continuesTalentId === c.id).length;
              return (
                <div key={c.id} style={{ border: `1px solid ${C.line}`, borderRadius: 14, padding: "12px 14px", display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 800, fontSize: 18 }}>{c.who}</div>
                    <div style={{ color: C.muted, fontSize: 14 }}>{c.what}</div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ fontWeight: 800 }}>{continued}</div>
                    <div style={{ color: C.faint, fontSize: 11 }}>continuări</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Contribuie */}
        <section style={{ background: C.redSoft, border: `1px solid ${C.red}`, borderRadius: 18, padding: 18 }}>
          <h2 className={display.className} style={{ fontSize: 26, margin: 0, fontWeight: 400 }}>Continuă materialul</h2>
          <p style={{ margin: "6px 0 12px", color: C.ink, lineHeight: 1.45 }}>Alegi ce continui, lipești linkul clipului și spui ce ai făcut. AI-ul verifică dacă e pe temă, iar bara crește pe loc.</p>
          <a href="/fan" style={{ display: "inline-block", background: C.red, color: "#fff", fontWeight: 800, borderRadius: 12, padding: "12px 18px", textDecoration: "none" }}>Contribuie de pe telefon</a>
          {link && <div style={{ color: C.muted, marginTop: 10, fontSize: 14 }}>Din aceeași rețea Wi-Fi: <b style={{ color: C.ink }}>{link}</b></div>}
        </section>

        {/* Barele */}
        <section style={{ background: C.panel, borderRadius: 18, padding: 18 }}>
          <h2 className={display.className} style={{ fontSize: 26, margin: 0, fontWeight: 400 }}>Finalul comun <Tag kind="simulat" /></h2>
          <LiveBar label="Materialul românesc, continuat" value={r.counts.RO_IT} max={r.thresholds.RO_IT} color={C.red} />
          <LiveBar label="Materialul partenerului, continuat" value={r.counts.IT_RO} max={r.thresholds.IT_RO} color={C.gold} />
          <div style={{ marginTop: 6 }}>
            {r.unlocked ? <Stamp tone="gold">Finalul comun e deblocat</Stamp> : <span style={{ color: C.muted }}>Se deblochează când ambele bare ating pragul.</span>}
          </div>
        </section>

        {/* Montajul */}
        {montage.length > 0 && (
          <section style={{ background: C.panel, borderRadius: 18, padding: 18 }}>
            <h2 className={display.className} style={{ fontSize: 26, margin: 0, fontWeight: 400 }}>În montajul final</h2>
            {montage.map((c) => (
              <div key={c.id} style={{ borderTop: `1px solid ${C.line}`, padding: "8px 0" }}>
                <b>{c.fanName}</b>{c.judge?.source === "ai" && <Tag kind="AI live" />}
                {c.note && <div style={{ color: C.muted, fontSize: 14 }}>„{c.note}”</div>}
              </div>
            ))}
          </section>
        )}

        {/* Tu și de ce revii */}
        <section style={{ background: C.panel, borderRadius: 18, padding: 18 }}>
          <h2 className={display.className} style={{ fontSize: 26, margin: 0, fontWeight: 400 }}>{me ? `${me}, de ce revii` : "De ce revii"}</h2>
          {fan?.fan && (
            <div style={{ display: "flex", gap: 18, margin: "10px 0", flexWrap: "wrap" }}>
              <div><div className={display.className} style={{ fontSize: 30 }}>{fan.fan.streak}</div><div style={{ color: C.muted, fontSize: 12 }}>zile la rând</div></div>
              <div><div className={display.className} style={{ fontSize: 30 }}>{fan.fan.finalsBuilt}</div><div style={{ color: C.muted, fontSize: 12 }}>finaluri construite</div></div>
              <div><div className={display.className} style={{ fontSize: 30 }}>{fan.fan.inMontage.length}</div><div style={{ color: C.muted, fontSize: 12 }}>montaje</div></div>
            </div>
          )}
          <ul style={{ margin: "8px 0 0", paddingLeft: 18, color: C.muted, lineHeight: 1.6 }}>
            {(fan?.why ?? []).map((w) => <li key={w}>{w}</li>)}
          </ul>
        </section>
      </div>
    </main>
  );
}
