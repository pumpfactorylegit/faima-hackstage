"use client";
import { useEffect, useState } from "react";
import type { State } from "./session";
export function cue(s: State, scene: string) {
  if (location.pathname === "/beta/duel") return;
  void fetch("/beta/preview", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ rev: s.rev, brand: s.brand.id, scene }),
  }).catch(() => {});
}
export function useCue(s: State) {
  const [active, set] = useState<{ rev: number; scene: string; brand: string } | null>(null);
  const paused = !!s.duel && !s.duel.winner;
  useEffect(() => {
    if (paused) return;
    let disposed = false,
      reading = false;
    async function check() {
      if (document.hidden || reading) return;
      reading = true;
      try {
        const value = await fetch("/beta/preview", {
          cache: "no-store",
          signal: AbortSignal.timeout(3000),
        }).then((r) => r.json());
        if (!disposed && !value) set(null);
        if (!disposed && value)
          set((old) =>
            old?.rev === value.rev && old?.scene === value.scene && old?.brand === value.brand ? old : value,
          );
      } catch {
        /* Core state polling remains independent. */
      } finally {
        reading = false;
      }
    }
    void check();
    const t = setInterval(check, 520);
    return () => {
      disposed = true;
      clearInterval(t);
    };
  }, [paused]);
  return active?.rev === s.rev && active?.brand === s.brand.id ? active.scene : "off";
}
