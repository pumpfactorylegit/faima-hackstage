"use client";
// Finalul demo-ului (pasul 12 din /app/demo): scopul aplicației e Gala FAIMA. De ce câștigă toată lumea și de unde intră banii.
// Cererea omului (17:55): platformele primesc engagement, artiștii primesc bani, banii din joc îi pun în competiție,
// iar la final e ego-ul: fiecare vrea trofeul acasă. Gala e o propunere; fără sume lângă artiști, fanii nu plătesc.
// Folosire (Fable): în DemoLeft, `view === "gala" ? <GalaFinal /> : …`  (import { GalaFinal } from "@/lib/ui/GalaFinal").
import { useEffect, useState } from "react";
import { C, Tag } from "./index";

const WINS = [
  { who: "Platformele", get: "primesc engagement", note: "fanii revin în fiecare zi" },
  { who: "Artiștii", get: "primesc bani", note: "din campaniile brandurilor" },
  { who: "Competiția", get: "banii sunt în joc", note: "așa că se bat între ei" },
  { who: "Ego-ul", get: "trofeul acasă", note: "fiecare vrea premiul" },
];

export function GalaFinal() {
  const [cast, setCast] = useState<{ name: string; thumbnail: string | null }[]>([]);
  useEffect(() => {
    let alive = true;
    fetch("/api/demo/script", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => { if (alive && d?.cast) setCast(Object.values(d.cast) as { name: string; thumbnail: string | null }[]); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  return (
    <div style={{ width: "100%", maxWidth: 980, margin: "0 auto", textAlign: "center" }}>
      <div style={{ fontSize: 13, letterSpacing: ".14em", textTransform: "uppercase", fontWeight: 800, color: C.gold }}>
        Scopul aplicației <Tag kind="exemplu" />
      </div>
      <h1 className="fa-h1" style={{ margin: "6px 0 2px", lineHeight: 0.95 }}>
        <span style={{ color: C.gold }}>🏆</span> Gala <span style={{ color: C.red }}>FAIMA</span>
      </h1>
      <p className="fa-lede" style={{ maxWidth: "none", margin: "0 auto 18px" }}>
        Sezonul se termină cu trofeul. <b>De aici câștigă toată lumea.</b>
      </p>

      <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 20 }}>
        {cast.map((c, i) => (
          <div key={c.name} style={{ animation: `galaIn 500ms ${150 + i * 120}ms ease-out both`, textAlign: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {c.thumbnail && <img src={c.thumbnail} alt={`${c.name}, imaginea oficială a clipului`} referrerPolicy="no-referrer" style={{ width: 120, height: 68, objectFit: "cover", borderRadius: 10, border: `1px solid ${C.line}` }} />}
            <div style={{ fontSize: 12, fontWeight: 700, color: C.muted, marginTop: 4 }}>{c.name}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 12 }}>
        {WINS.map((w, i) => (
          <div key={w.who} style={{ padding: "16px 14px", borderRadius: 14, textAlign: "left", background: i === 3 ? C.goldSoft : C.panel, border: `1px solid ${i === 3 ? C.gold : C.line}`, animation: `galaIn 500ms ${700 + i * 260}ms ease-out both` }}>
            <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: ".08em", textTransform: "uppercase", color: i === 3 ? C.gold : C.muted }}>{w.who}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.ink, margin: "4px 0 2px", lineHeight: 1.1 }}>{w.get}</div>
            <div style={{ fontSize: 13, color: C.muted }}>{w.note}</div>
          </div>
        ))}
      </div>

      <p style={{ marginTop: 18, fontSize: 16, color: C.muted, animation: "galaIn 500ms 1900ms ease-out both" }}>
        Brandurile plătesc campaniile, FAIMA încasează taxa, <b style={{ color: C.ink }}>fanii nu plătesc nimic</b>. Pilot: un brand, o casă de discuri, 3 briefuri în 30 de zile.{" "}
        <b style={{ color: C.red }}>Cu ce brief începem?</b>
      </p>
      <style>{`@keyframes galaIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion: reduce){[style*="galaIn"]{animation:none!important}}`}</style>
    </div>
  );
}
