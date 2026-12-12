"use client";
// Duelul (pasul 9 din /app/demo): cei 4 artiști se bat pe vizualizări, engagement și continuări.
// Se citește singur din GET /api/demo/script (`duel.frames`, `duel.feed`) și se joacă live: clasamentul se reordonează,
// cifrele cresc, fluxul arată cine a postat ce, coroana merge pe locul 1. Fiecare cifră are eticheta ei. Fără bani pe artiști.
// Folosire (Fable): în DemoLeft, `view === "duel" ? <DuelRace /> : …`  (import { DuelRace } from "@/lib/ui/DuelRace").
import { useEffect, useMemo, useState } from "react";
import { C, CountUp, Stamp, Tag } from "./index";

interface Row { id: string; name: string; views: number; engagement: number; continuations: number; score: number; rank: number }
interface Frame { at: string; eventIndex: number; rows: Row[] }
interface Event { at: string; artistId: string; name: string; thumbnail: string | null; text: string; label: "simulat" | "estimat" }
interface Duel { rows: { id: string; name: string; thumbnail: string | null; views48h: number | null; score: number }[]; winner: string | null; formula?: string; frames: Frame[]; feed: Event[] }

const STEP_MS = 1700;
const ROW_H = 92;
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function DuelRace({ stepMs = STEP_MS }: { stepMs?: number }) {
  const [duel, setDuel] = useState<Duel | null>(null);
  const [k, setK] = useState(-1);

  useEffect(() => {
    let alive = true;
    fetch("/api/demo/script", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => { if (alive && d?.duel) setDuel(d.duel as Duel); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!duel) return;
    const last = duel.frames.length - 1;
    if (reduced()) { const t = setTimeout(() => setK(last), 0); return () => clearTimeout(t); }
    let i = -1;
    const first = setTimeout(() => setK((i = 0)), 350);
    const timer = setInterval(() => { if (i >= 0 && i < last) setK(++i); }, stepMs);
    return () => { clearTimeout(first); clearInterval(timer); };
  }, [duel, stepMs]);

  const thumbs = useMemo(() => Object.fromEntries((duel?.rows ?? []).map((r) => [r.id, r.thumbnail])), [duel]);
  const max = useMemo(() => Math.max(1, ...(duel?.rows ?? []).map((r) => r.score ?? 0)), [duel]);

  if (!duel) return <p className="fa-note">Se încarcă duelul…</p>;
  const last = duel.frames.length - 1;
  const frame = k >= 0 ? duel.frames[k] : { at: "0:00", eventIndex: -1, rows: duel.frames[0].rows.map((r) => ({ ...r, views: 0, engagement: 0, continuations: 0, score: 0 })) };
  const done = k >= last;
  const feed = duel.feed.slice(0, k + 1).reverse();
  const winner = duel.frames[last].rows[0];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.55fr) minmax(0, 1fr)", gap: 28, width: "100%", alignItems: "start" }}>
      {/* Clasamentul */}
      <div>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 14 }}>
          <span className="fa-sub" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 9, height: 9, borderRadius: 99, background: done ? C.gold : C.red, boxShadow: done ? "none" : `0 0 0 4px ${C.redSoft}`, animation: done ? "none" : "faimaPulse 1s ease-in-out infinite" }} />
            {done ? "Duelul s-a încheiat" : "Campania e live"}
          </span>
          <span style={{ fontVariantNumeric: "tabular-nums", color: C.muted, fontWeight: 700 }}>
            ora {frame.at} din 48 <Tag kind="simulat" />
          </span>
        </div>
        <div style={{ position: "relative", height: ROW_H * 4 }}>
          {frame.rows.map((r) => {
            const lead = r.rank === 1 && k >= 0;
            return (
              <div key={r.id} style={{ position: "absolute", left: 0, right: 0, top: (r.rank - 1) * ROW_H, height: ROW_H - 10, transition: "top 700ms cubic-bezier(.2,.8,.2,1)", display: "grid", gridTemplateColumns: "34px 112px minmax(0,1fr)", alignItems: "center", gap: 14, padding: "0 14px", borderRadius: 14, background: lead ? C.goldSoft : C.panel, border: `1px solid ${lead ? C.gold : C.line}` }}>
                <span style={{ fontSize: 26, fontWeight: 800, color: lead ? C.gold : C.muted, textAlign: "center" }}>{lead ? "♛" : r.rank}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {thumbs[r.id] ? <img src={thumbs[r.id]!} alt={`${r.name}, imaginea oficială a clipului`} referrerPolicy="no-referrer" style={{ width: 112, height: 63, objectFit: "cover", borderRadius: 10 }} /> : <span />}
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10 }}>
                    <b style={{ fontSize: 20, color: C.ink, whiteSpace: "nowrap" }}>{r.name}</b>
                    <span style={{ fontSize: 22, fontWeight: 800, color: lead ? C.gold : C.ink }}>
                      <CountUp value={r.score} duration={900} /> <span style={{ fontSize: 13, color: C.muted, fontWeight: 600 }}>puncte FAIMA</span>
                      <Tag kind="simulat" />
                    </span>
                  </div>
                  <div style={{ height: 6, borderRadius: 99, background: C.line, margin: "7px 0 6px", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${(r.score / max) * 100}%`, background: lead ? C.gold : C.red, transition: "width 900ms cubic-bezier(.2,.8,.2,1)" }} />
                  </div>
                  <div style={{ fontSize: 12, color: C.muted, display: "flex", gap: 12, whiteSpace: "nowrap" }}>
                    <span>vizualizări <b style={{ color: C.ink }}><CountUp value={r.views} duration={900} /></b><Tag kind="estimat" /></span>
                    <span>engagement <b style={{ color: C.ink }}>{r.engagement.toLocaleString("ro-RO")}%</b><Tag kind="simulat" /></span>
                    <span>fani <b style={{ color: C.ink }}><CountUp value={r.continuations} duration={900} /></b><Tag kind="simulat" /></span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="fa-note" style={{ marginTop: 8 }}>
          <b style={{ color: C.ink }}>{duel.formula ?? "Scor FAIMA = vizualizări + engagement + continuările fanilor"}</b>. Fanii contează cel mai mult. Ritmul de pornire e <b style={{ color: C.green }}>observat</b> pe YouTube (canalele oficiale Global Records); vizualizările campaniei sunt estimate, restul e simulat.
        </p>
      </div>

      {/* Fluxul live */}
      <div>
        <span className="fa-sub">Fluxul live: cine a postat ce</span>
        <div style={{ marginTop: 12, display: "grid", gap: 10 }}>
          {done && (
            <div key="win" style={{ padding: "14px 16px", borderRadius: 14, border: `1.5px solid ${C.gold}`, background: C.goldSoft, animation: "faimaIn 500ms ease-out both" }}>
              <div style={{ fontSize: 13, color: C.gold, fontWeight: 800, letterSpacing: ".06em", textTransform: "uppercase" }}>Câștigătorul duelului</div>
              <b style={{ display: "block", fontSize: 26, color: C.ink, marginTop: 4, whiteSpace: "nowrap" }}>♛ {winner.name}</b>
              <div style={{ marginTop: 8 }}><Stamp tone="gold">Semnează contractul următor</Stamp></div>
              <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>în simulare · fără sumă atribuită artistului</div>
            </div>
          )}
          {feed.slice(0, done ? 4 : 5).map((e, i) => (
            <div key={`${e.at}-${e.artistId}`} style={{ display: "grid", gridTemplateColumns: "44px minmax(0,1fr)", gap: 10, alignItems: "center", padding: "9px 12px", borderRadius: 12, background: C.panel, border: `1px solid ${C.line}`, opacity: i === 0 ? 1 : 0.72, animation: i === 0 ? "faimaIn 450ms ease-out both" : undefined }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {e.thumbnail ? <img src={e.thumbnail} alt="" referrerPolicy="no-referrer" style={{ width: 44, height: 44, objectFit: "cover", borderRadius: 99 }} /> : <span />}
              <div style={{ fontSize: 14, lineHeight: 1.35, color: C.muted }}>
                <span style={{ fontVariantNumeric: "tabular-nums", color: C.faint, marginRight: 6 }}>{e.at}</span>
                <b style={{ color: C.ink }}>{e.name}</b> {e.text}
                <Tag kind={e.label} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`@keyframes faimaIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}@keyframes faimaPulse{50%{opacity:.35}}@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}`}</style>
    </div>
  );
}
