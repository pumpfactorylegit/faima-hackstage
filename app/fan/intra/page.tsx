"use client";
// Ecranul de intrare pentru public și juriu: adresa la care intră telefoanele (aceeași rețea Wi-Fi / hotspot),
// plus barele live. Se poate pune pe proiector sau pe laptopul de lângă juriu.
import { useEffect, useState } from "react";
import { useFaimaState } from "@/lib/useFaimaState";
import { body, display } from "@/lib/fonts";

export default function FanJoin() {
  const { state } = useFaimaState(1000);
  const [link, setLink] = useState<{ urls: string[]; local: string } | null>(null);
  useEffect(() => {
    fetch("/api/fan-link", { cache: "no-store" }).then((r) => r.json()).then(setLink).catch(() => setLink(null));
  }, []);
  const main = link?.urls[0] ?? link?.local ?? "…";
  const r = state?.launches[0]?.relay;

  return (
    <main className={body.className} style={{ minHeight: "100vh", background: "#121019", color: "#EEEBF4", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 40, textAlign: "center" }}>
      <p style={{ fontSize: 28, color: "#A49FB3", margin: 0 }}>Continuă materialul celeilalte țări · Continua il materiale dell&apos;altro paese</p>
      <p style={{ fontSize: 24, color: "#A49FB3", margin: "36px 0 8px" }}>Pe telefon, în aceeași rețea Wi-Fi, deschide:</p>
      <div className={display.className} style={{ fontSize: "clamp(48px, 7.5vw, 140px)", lineHeight: 1, letterSpacing: 1, color: "#FF4D61", padding: "10px 0" }}>
        {main.replace(/^http:\/\//, "")}
      </div>
      {link && link.urls.length > 1 && <p style={{ color: "#6a6a78", fontSize: 18 }}>sau: {link.urls.slice(1).map((u) => u.replace(/^http:\/\//, "")).join(" · ")}</p>}
      {r && (
        <div style={{ display: "flex", gap: 48, marginTop: 48, fontSize: 36, fontWeight: 700 }}>
          <span>🇷🇴 → 🇮🇹 {r.counts.RO_IT} / {r.thresholds.RO_IT}</span>
          <span>🇮🇹 → 🇷🇴 {r.counts.IT_RO} / {r.thresholds.IT_RO}</span>
        </div>
      )}
      {r?.unlocked && <p style={{ fontSize: 40, color: "#7FD497", fontWeight: 800 }}>Finalul comun e deblocat!</p>}
      <p style={{ color: "#6a6a78", fontSize: 18, marginTop: 40 }}>Fanii nu plătesc niciodată · brand și fani fictivi · simulat</p>
    </main>
  );
}
