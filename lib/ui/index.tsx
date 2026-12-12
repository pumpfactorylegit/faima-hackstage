"use client";
// Kitul de mișcare și design FAIMA (laptopul A), pentru aplicația /app. Specificația: docs/END-GOAL-FINAL.md.
// Folosire: import { Stamp, OfferFlight, CountUp, MoneySplit, VersionChip, DrawCurve, LiveBar, Tag, C } from "@/lib/ui";
// Previzualizare live: /ui-kit. Toate respectă „reduce motion” (vezi motion.module.css).
import { useEffect, useRef, useState } from "react";
import type { Launch, Talent } from "@/lib/types";
import m from "./motion.module.css";
export { ArtistThumb } from "./ArtistThumb";

/** Culorile FAIMA (aceleași ca pe scenă). */
export const C = { bg: "#121019", panel: "#1B1824", line: "#2E2A3A", ink: "#EEEBF4", muted: "#A49FB3", faint: "#5E586E", red: "#FF4D61", redSoft: "#3A1820", gold: "#E2B54A", goldSoft: "#33290F", green: "#7FD497", greenSoft: "#14301f" };

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------- Tag: eticheta fiecărei cifre ----------------
   <Tag kind="observat" /> */
export type TagKind = "observat" | "estimat" | "simulat" | "exemplu" | "AI live" | "reguli";
export function Tag({ kind }: { kind: TagKind }) {
  const color = kind === "observat" ? C.green : kind === "AI live" || kind === "estimat" ? C.gold : kind === "reguli" ? C.muted : C.red;
  return <span style={{ color, fontSize: 12, fontWeight: 700, marginLeft: 6, whiteSpace: "nowrap" }}>{kind}</span>;
}

/* ---------------- Stamp: ștampila ----------------
   <Stamp tone="ok">Acceptă</Stamp>   tone: ok | no | wait | gold
   Se re-joacă la fiecare `key` nou (ex. key={status}). */
export function Stamp({ children, tone = "ok", delay = 0 }: { children: React.ReactNode; tone?: "ok" | "no" | "wait" | "gold"; delay?: number }) {
  const color = tone === "ok" ? C.green : tone === "no" ? C.red : tone === "gold" ? C.gold : C.muted;
  return <span className={m.stamp} style={{ color, animationDelay: `${delay}ms` }}>{children}</span>;
}

/* ---------------- CountUp: cifra care se numără ----------------
   <CountUp value={52000} suffix=" €" />  Pornește din valoarea afișată (fără salturi). */
export function CountUp({ value, suffix = "", duration = 600 }: { value: number; suffix?: string; duration?: number }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const start = from.current;
    if (start === value) return;
    if (reduced()) { from.current = value; const t = setTimeout(() => setShown(value), 0); return () => clearTimeout(t); }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const e = 1 - Math.pow(1 - p, 3);
      const v = Math.round(start + (value - start) * e);
      setShown(v);
      if (p < 1) raf = requestAnimationFrame(tick);
      else from.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);
  return <span style={{ fontVariantNumeric: "tabular-nums" }}>{shown.toLocaleString("ro-RO")}{suffix}</span>;
}

/* ---------------- VersionChip: versiunea care se întoarce ----------------
   <VersionChip version={launch.version} /> */
export function VersionChip({ version }: { version: number }) {
  return (
    <span style={{ display: "inline-block", border: `1px solid ${C.line}`, borderRadius: 999, padding: "2px 10px", fontWeight: 700, fontSize: 13 }}>
      <span key={version} className={m.flip}>versiunea {version}</span>
    </span>
  );
}

/* ---------------- DrawCurve: curba care se desenează ----------------
   <DrawCurve series={entry.series} width={160} height={32} delay={80} /> */
export function DrawCurve({ series, width = 160, height = 32, color = C.green, delay = 0 }: { series?: { t: string; v: number }[]; width?: number; height?: number; color?: string; delay?: number }) {
  if (!series || series.length < 2) return null;
  const t0 = new Date(series[0].t).getTime();
  const t1 = new Date(series[series.length - 1].t).getTime() || t0 + 1;
  const v0 = series[0].v;
  const max = Math.max(1, ...series.map((p) => p.v - v0));
  const pts = series.map((p) => `${(((new Date(p.t).getTime() - t0) / Math.max(1, t1 - t0)) * (width - 2) + 1).toFixed(1)},${(height - 1 - ((p.v - v0) / max) * (height - 2)).toFixed(1)}`).join(" ");
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden style={{ display: "block" }}>
      <polyline points={pts} pathLength={1000} className={m.draw} style={{ ["--delay" as string]: `${delay}ms` }} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

/* ---------------- LiveBar: bara cu prag ----------------
   <LiveBar label="RO → IT" value={7} max={10} color={C.red} />  La prag: puls auriu. */
export function LiveBar({ label, value, max, color = C.red }: { label: React.ReactNode; value: number; max: number; color?: string }) {
  const pct = Math.min(100, (value / Math.max(1, max)) * 100);
  const full = pct >= 100;
  return (
    <div style={{ margin: "10px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 600 }}><span>{label}</span><span><CountUp value={value} /> / {max}</span></div>
      <div key={full ? "full" : "fill"} className={full ? m.pulse : undefined} style={{ height: 12, background: C.line, borderRadius: 6, marginTop: 6 }}>
        <div className={m.grow} style={{ width: `${pct}%`, height: 12, borderRadius: 6, background: full ? C.green : color }} />
      </div>
    </div>
  );
}

/* ---------------- MoneySplit: totalul care se desface ----------------
   <MoneySplit total={50000} parts={[{label:"Talente, prin contracte", amount:24000, color:C.gold}, ...]} /> */
export function MoneySplit({ total, parts }: { total: number; parts: { label: string; amount: number; color: string; note?: string }[] }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { const t = setTimeout(() => setOpen(true), 60); return () => clearTimeout(t); }, []);
  return (
    <div>
      <div style={{ display: "flex", height: 18, borderRadius: 9, overflow: "hidden", background: C.line, gap: open ? 2 : 0 }}>
        {parts.map((p) => (
          <div key={p.label} className={m.grow} title={`${p.label}: ${p.amount.toLocaleString("ro-RO")} €`} style={{ flexBasis: open ? `${(p.amount / Math.max(1, total)) * 100}%` : `${100 / parts.length}%`, background: p.color }} />
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 10, marginTop: 12 }}>
        {parts.map((p) => (
          <div key={p.label}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: C.muted, fontSize: 12 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: p.color }} />{p.label}</div>
            <div style={{ fontWeight: 800, fontSize: 20 }}><CountUp value={open ? p.amount : 0} suffix=" €" /></div>
            {p.note && <div style={{ color: C.faint, fontSize: 11 }}>{p.note}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- OfferFlight: oferta care zboară spre fiecare artist ----------------
   <OfferFlight launch={launch} talents={state.talents} brand="Nova" />
   Adevărul vine din starea creierului (launch.invites, launch.team). Când se schimbă mai multe deodată
   (ex. „trimite oferta” către 4), le joacă pe rând, decalat cu 650 ms. Refuzul: tremură, numele se taie, înlocuitorul intră. */
type Row = { id: string; name: string; role: string; status: "idle" | "trimisa" | "acceptata" | "refuzata"; replaces?: string };
const ROLE: Record<string, string> = { artist_ro: "artist", streamer_ro: "streamer", youtuber_ro: "youtuber", partner_it: "partener" };

export function OfferFlight({ launch, talents, brand }: { launch: Launch; talents: Talent[]; brand: string }) {
  const name = (id?: string | null) => talents.find((t) => t.id === id)?.name ?? "—";
  const inTeam = launch.team.filter((s) => s.talentId).map((s) => ({ id: s.talentId!, role: ROLE[s.slot] ?? s.slot }));
  const refused = Object.values(launch.invites ?? {}).filter((i) => i.status === "refuzata" && !inTeam.some((x) => x.id === i.talentId));
  const rows: Row[] = [
    ...inTeam.map((x) => {
      const inv = launch.invites?.[x.id];
      return { id: x.id, name: name(x.id), role: x.role, status: (inv && inv.version === launch.version ? inv.status : inv?.status === "acceptata" ? "acceptata" : inv ? inv.status : "idle") as Row["status"], replaces: inv?.replaces };
    }),
    ...refused.map((i) => ({ id: i.talentId, name: name(i.talentId), role: "a refuzat", status: "refuzata" as const })),
  ];

  // Decalajul: schimbările venite în același moment se joacă pe rând.
  const prev = useRef<Record<string, string>>({});
  const [delays, setDelays] = useState<Record<string, number>>({});
  const sig = rows.map((r) => `${r.id}:${r.status}`).join("|");
  useEffect(() => {
    const changed = rows.filter((r) => prev.current[r.id] !== r.status && r.status !== "idle");
    const d: Record<string, number> = {};
    changed.forEach((r, i) => { d[r.id] = i * 650; });
    prev.current = Object.fromEntries(rows.map((r) => [r.id, r.status]));
    const t = setTimeout(() => setDelays(d), 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sig]);

  const accepted = rows.filter((r) => r.status === "acceptata" && inTeam.some((x) => x.id === r.id)).length;
  const ROW_H = 76, GAP = 12, TOP = 8;
  const height = Math.max(1, rows.length) * (ROW_H + GAP) + TOP;
  const all = accepted === inTeam.length && inTeam.length > 0;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(140px, 200px) 1fr minmax(220px, 340px)", alignItems: "start", gap: 0, color: C.ink }}>
      {/* Brandul */}
      <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 16, padding: 16, marginTop: height / 2 - 60 }}>
        <div style={{ color: C.muted, fontSize: 12 }}>Brandul</div>
        <div style={{ fontWeight: 800, fontSize: 22 }}>{brand}</div>
        <div style={{ marginTop: 6 }}><VersionChip version={launch.version} /></div>
        <div style={{ marginTop: 8, fontWeight: 700 }}><CountUp value={launch.total} suffix=" €" /> <Tag kind="exemplu" /></div>
      </div>
      {/* Liniile */}
      <svg width="100%" height={height} viewBox={`0 0 200 ${height}`} preserveAspectRatio="none" aria-hidden>
        {rows.map((r, i) => {
          if (r.status === "idle") return null;
          const y = TOP + i * (ROW_H + GAP) + ROW_H / 2;
          const color = r.status === "acceptata" ? C.green : r.status === "refuzata" ? C.red : C.gold;
          return (
            <path key={`${r.id}-${r.status === "refuzata" ? "x" : "line"}`} d={`M0 ${height / 2} C 90 ${height / 2}, 110 ${y}, 200 ${y}`} pathLength={1000}
              className={m.draw} style={{ ["--dur" as string]: "500ms", ["--delay" as string]: `${delays[r.id] ?? 0}ms` }}
              fill="none" stroke={color} strokeWidth={2} strokeDasharray={r.status === "refuzata" ? "6 6" : undefined} vectorEffect="non-scaling-stroke" opacity={r.status === "refuzata" ? 0.5 : 1} />
          );
        })}
      </svg>
      {/* Artiștii */}
      <div style={{ display: "grid", gap: GAP, paddingTop: TOP }}>
        {rows.map((r) => (
          <div key={`${r.id}-${r.status === "refuzata" ? "ref" : "row"}`}
            className={r.status === "refuzata" ? m.shake : r.replaces ? m.enter : undefined}
            style={{ height: ROW_H, boxSizing: "border-box", background: C.panel, border: `1px solid ${r.status === "acceptata" ? C.green : r.status === "refuzata" ? C.redSoft : C.line}`, borderRadius: 14, padding: "10px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, opacity: r.status === "refuzata" ? 0.7 : 1, animationDelay: `${delays[r.id] ?? 0}ms` }}>
            <div style={{ minWidth: 0 }}>
              <div className={r.status === "refuzata" ? m.strike : undefined} style={{ fontWeight: 800, fontSize: 18, display: "inline-block" }}>{r.name}</div>
              <div style={{ color: C.muted, fontSize: 12 }}>{r.replaces ? `intră în locul lui ${name(r.replaces)}` : r.role}</div>
            </div>
            <span key={r.status}>
              {r.status === "trimisa" && <Stamp tone="wait" delay={(delays[r.id] ?? 0) + 450}>Ofertă primită</Stamp>}
              {r.status === "acceptata" && <Stamp tone="ok" delay={delays[r.id] ?? 0}>Acceptă</Stamp>}
              {r.status === "refuzata" && <Stamp tone="no" delay={delays[r.id] ?? 0}>Refuză</Stamp>}
            </span>
          </div>
        ))}
        <div style={{ marginTop: 4, fontWeight: 700, color: all ? C.green : C.muted }}>
          {all ? <Stamp tone="ok">Toată echipa a acceptat</Stamp> : `${accepted} din ${inTeam.length} au acceptat`}
        </div>
      </div>
    </div>
  );
}
