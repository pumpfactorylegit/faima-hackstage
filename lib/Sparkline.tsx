// Mini-curba vizualizărilor câștigate de la prima citire (date reale, observat). SVG simplu, fără librării.
export default function Sparkline({ series, width = 140, height = 32, color = "#7FD497" }: { series?: { t: string; v: number }[]; width?: number; height?: number; color?: string }) {
  if (!series || series.length < 2) return null;
  const t0 = new Date(series[0].t).getTime();
  const t1 = new Date(series[series.length - 1].t).getTime() || t0 + 1;
  const v0 = series[0].v;
  const max = Math.max(1, ...series.map((p) => p.v - v0));
  const pts = series.map((p) => {
    const x = ((new Date(p.t).getTime() - t0) / Math.max(1, t1 - t0)) * (width - 2) + 1;
    const y = height - 1 - ((p.v - v0) / max) * (height - 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`+${(series[series.length - 1].v - v0).toLocaleString("ro-RO")} vizualizări de la prima citire`} style={{ display: "block" }}>
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
