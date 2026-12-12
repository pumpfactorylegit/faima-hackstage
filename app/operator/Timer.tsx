"use client";
// Cronometrul repetițiilor: 4:00, momentul curent din scenariul demo-ului (docs/CONCEPT.md) și ultimele repetiții (pe telefonul operatorului).
import { useEffect, useState } from "react";

const LIMIT = 240;
const SEGMENTS: [number, string][] = [
  [0, "Intro: începutul românesc lângă continuarea italiană"],
  [25, "Brief-ul Nova, AI-ul propune echipa, scoatem un talent"],
  [65, "Pitch-ul de pe telefon, managerul îl acceptă"],
  [100, "Releul: contribuția încrucișată, barele, finalul deblocat"],
  [145, "Rezultatele cu surse și bugetul"],
  [170, "Radarul pe date reale"],
  [195, "Radarul propune, Bursa arată propunerea"],
  [220, "Ecosistemul, Gala, „Vrem să construim asta cu voi.”"],
];
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function Timer() {
  const [start, setStart] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [laps, setLaps] = useState<number[]>(() => {
    if (typeof window === "undefined") return [];
    try { return JSON.parse(localStorage.getItem("faima.laps") ?? "[]") as number[]; } catch { return []; }
  });

  useEffect(() => {
    if (start === null) return;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [start]);

  const elapsed = start === null ? 0 : Math.max(0, (now - start) / 1000);
  const seg = [...SEGMENTS].reverse().find(([at]) => elapsed >= at) ?? SEGMENTS[0];
  const nextSeg = SEGMENTS.find(([at]) => at > elapsed);
  const color = elapsed > LIMIT ? "#c8102e" : elapsed > 210 ? "#d49a00" : "#1e9e4a";

  function stop() {
    if (start === null) return;
    const next = [Math.round(elapsed), ...laps].slice(0, 10);
    setLaps(next);
    localStorage.setItem("faima.laps", JSON.stringify(next));
    setStart(null);
  }

  return (
    <div style={{ border: "1px solid #ccc", borderRadius: 10, padding: 10, margin: "0 0 12px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <b style={{ fontSize: 30, color, fontVariantNumeric: "tabular-nums" }}>{mmss(elapsed)}</b>
        <span style={{ color: "#888" }}>/ 4:00</span>
        {start === null ? (
          <button onClick={() => { setStart(Date.now()); setNow(Date.now()); }} style={{ marginLeft: "auto", fontSize: 16 }}>▶ Start repetiție</button>
        ) : (
          <button onClick={stop} style={{ marginLeft: "auto", fontSize: 16 }}>■ Stop</button>
        )}
      </div>
      {start !== null && (
        <div style={{ fontSize: 14, marginTop: 4 }}>
          <b>Acum:</b> {seg[1]}
          {nextSeg && <div style={{ color: "#888" }}>la {mmss(nextSeg[0])}: {nextSeg[1]}</div>}
        </div>
      )}
      {laps.length > 0 && (
        <div style={{ fontSize: 12, color: "#888", marginTop: 4 }}>
          Repetiții ({laps.length}/10): {laps.map((l, i) => <span key={i} style={{ color: l > LIMIT ? "#c8102e" : "inherit", marginRight: 6 }}>{mmss(l)}</span>)}
        </div>
      )}
    </div>
  );
}
