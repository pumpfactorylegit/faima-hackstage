"use client";
import { useEffect, useState } from "react";

/**
 * Citește un endpoint JSON la interval (raportul, fluxul live, insight-ul Radarului).
 * Dacă o cerere eșuează, păstrează ultima valoare bună, ca ecranul să nu se golească pe scenă.
 */
export function useJson<T>(url: string | null, intervalMs = 2000): T | null {
  const [data, setData] = useState<T | null>(null);

  useEffect(() => {
    if (!url) return;
    let alive = true;
    const load = async () => {
      try {
        const r = await fetch(url, { cache: "no-store" });
        if (alive && r.ok) setData((await r.json()) as T);
      } catch {}
    };
    const first = setTimeout(load, 0);
    const t = setInterval(load, intervalMs);
    return () => {
      alive = false;
      clearTimeout(first);
      clearInterval(t);
    };
  }, [url, intervalMs]);

  return data;
}
