"use client";
import { useCallback, useRef, useState, type CSSProperties } from "react";
import type { Direction } from "@/lib/types";
import { useSpring } from "./useSpring";

const NAMES: Record<Direction, [string, string]> = {
  RO_IT: ["România", "Italia"],
  IT_RO: ["Italia", "România"],
};

/**
 * O direcție a releului: numărul de contribuții acceptate și pragul ei.
 * Banda se umple dinspre țara care trimite. Numărul și banda se mișcă pe același arc.
 */
export function RelayLane({ direction, count, threshold, flip = false }: { direction: Direction; count: number; threshold: number; flip?: boolean }) {
  const fill = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  // Valoarea de la montare. După aceea arcul scrie direct în DOM, iar React nu mai atinge textul.
  const [first] = useState(count);
  const part = (v: number) => Math.min(1, Math.max(0, v / threshold));

  const paint = useCallback(
    (v: number) => {
      if (fill.current) fill.current.style.transform = `scaleX(${Math.min(1, Math.max(0, v / threshold))})`;
      if (num.current) num.current.textContent = String(Math.max(0, Math.round(v)));
    },
    [threshold],
  );
  useSpring(count, paint, { response: 0.6, damping: 1, precision: 0.01 });

  const [from, to] = NAMES[direction];
  return (
    <div className="st-lane" data-dir={direction} data-flip={flip} data-done={count >= threshold}>
      <div className="st-lane-head">
        <span className="st-lane-name">
          {from}
          <b>→</b>
          {to}
        </span>
        <span className="st-lane-count">
          <span ref={num} className="st-display">
            {first}
          </span>
          <span className="st-mono">/ {threshold}</span>
        </span>
      </div>
      <div className="st-lane-track" style={{ "--n": threshold } as CSSProperties}>
        <div ref={fill} className="st-lane-fill" style={{ transform: `scaleX(${part(first)})` }} />
        <div className="st-lane-planks" />
      </div>
    </div>
  );
}
