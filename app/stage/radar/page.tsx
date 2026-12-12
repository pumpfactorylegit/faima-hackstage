"use client";
// Radarul pe date reale: canalele oficiale Global Records, citite la 10 minute.
// Curba fiecărui rând arată vizualizările noi de la prima citire, pe aceeași scară, deci panta e ritmul.
// Singurul ecran în care apar nume reale. Fără onorarii, fără prețuri și fără oferte pe artiștii reali.
import { useStage } from "@/components/stage/StageData";
import { useJson } from "@/components/stage/useJson";
import { fmt } from "@/lib/logic";
import type { RadarEntry } from "@/lib/types";
import { Tag } from "@/components/stage/Tag";
import "./radar.css";

interface Insight {
  provenance: "observat";
  text: string;
  source: "ai" | "reguli";
}

const hhmm = (iso: string) => new Date(iso).toLocaleTimeString("ro-RO", { hour: "2-digit", minute: "2-digit" });
const W = 600;
const H = 44;

function Curve({ entry, from, to, maxGain, maxPace }: { entry: RadarEntry; from: string; to: string; maxGain: number; maxPace: number }) {
  const series = entry.series;
  // Date mai vechi, fără serie: o bară proporțională cu ritmul.
  if (!series || series.length < 2) {
    return (
      <div className="rd-track">
        <div className="rd-bar" style={{ width: `${maxPace > 0 ? (entry.viewsPerHour / maxPace) * 100 : 0}%` }} />
      </div>
    );
  }
  const t0 = Date.parse(from);
  const span = Math.max(1, Date.parse(to) - t0);
  const v0 = series[0].v;
  const pts = series.map((p) => [((Date.parse(p.t) - t0) / span) * W, H - 2 - (Math.max(0, p.v - v0) / Math.max(1, maxGain)) * (H - 6)] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const first = pts[0];
  const last = pts[pts.length - 1];
  return (
    <svg className="rd-curve" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={`${entry.artist}: +${fmt(series[series.length - 1].v - v0)} vizualizări de la prima citire`}>
      <path className="rd-curve-area" d={`${line} L${last[0].toFixed(1)} ${H} L${first[0].toFixed(1)} ${H} Z`} />
      <path className="rd-curve-line" d={line} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export default function RadarScreen() {
  const { state, error } = useStage();
  const insight = useJson<Insight>("/api/radar/insight", 15000);
  if (!state) return <div className="rd-empty">{error ?? "Se încarcă…"}</div>;
  const radar = state.radar;
  if (!radar) return <div className="rd-empty">Radarul nu are încă date.</div>;

  const entries = radar.entries.slice(0, 5);
  const gain = (e: RadarEntry) => (e.series && e.series.length > 1 ? e.series[e.series.length - 1].v - e.series[0].v : e.lastViews - e.firstViews);
  const maxGain = Math.max(1, ...entries.map(gain));
  const maxPace = Math.max(0, ...entries.map((e) => e.viewsPerHour));

  return (
    <div className="rd">
      <section className="rd-head">
        <div>
          <div className="st-label">Radarul · ce vede casa de discuri · date publice reale</div>
          <h1 className="st-display rd-title">Cine urcă acum</h1>
          <p className="rd-sub">
            Care artiști Global Records au ritm acum. Bursa transformă asta în cereri de la branduri.
          </p>
        </div>
        <div className="rd-when">
          <Tag kind="observat" />
          <span className="st-mono">
            {radar.readings} citiri · {hhmm(radar.from)}–{hhmm(radar.to)}
          </span>
        </div>
      </section>

      <section className="rd-rows">
        <div className="rd-cols">
          <span />
          <span>Artistul și clipul</span>
          <span>
            Vizualizări noi de la prima citire, {hhmm(radar.from)} → {hhmm(radar.to)}
          </span>
          <span>Vizualizări pe oră</span>
        </div>
        {entries.map((e, i) => (
          <div key={e.videoId} className="rd-row">
            <span className="rd-rank">{String(i + 1).padStart(2, "0")}</span>
            <div style={{ minWidth: 0 }}>
              <div className="rd-artist">{e.artist}</div>
              <div className="rd-clip">{e.title}</div>
            </div>
            <div className="rd-plot">
              <Curve entry={e} from={radar.from} to={radar.to} maxGain={maxGain} maxPace={maxPace} />
              <span className="rd-gain">+{fmt(gain(e))}</span>
            </div>
            <div className="rd-value">
              <span className="st-display">≈{fmt(e.viewsPerHour)}</span>
              <span className="st-mono">/ oră</span>
            </div>
          </div>
        ))}
      </section>

      <section className="rd-foot">
        <div className="st-card">
          <div className="rd-foot-head">
            <span className="st-label">Ce vede Radarul</span>
            {insight && <Tag kind={insight.source === "ai" ? "observat" : "fictiv"}>{insight.source === "ai" ? "AI, pe date observate" : "reguli, pe date observate"}</Tag>}
          </div>
          <p>{insight?.text ?? "Se citește…"}</p>
        </div>
        <div className="st-card">
          <span className="st-label">Selecția</span>
          <p>{radar.selection}</p>
        </div>
        <div className="st-card">
          <span className="st-label">Limita</span>
          <p>{radar.limit}</p>
        </div>
        <p className="rd-source">Sursa: {radar.source}.</p>
      </section>
    </div>
  );
}
