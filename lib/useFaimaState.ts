"use client";
// Hook comun pentru ecrane: citește /api/state o dată pe secundă și trimite acțiuni.
import { useCallback, useEffect, useState } from "react";
import type { FaimaState } from "./types";

export function useFaimaState(intervalMs = 1000) {
  const [state, setState] = useState<FaimaState | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const r = await fetch("/api/state", { cache: "no-store" });
      setState((await r.json()) as FaimaState);
      setError(null);
    } catch {
      setError("Nu mă pot conecta la server.");
    }
  }, []);

  useEffect(() => {
    const first = setTimeout(refresh, 0); // asincron: fără setState sincron în efect
    const t = setInterval(refresh, intervalMs);
    return () => { clearTimeout(first); clearInterval(t); };
  }, [refresh, intervalMs]);

  const post = useCallback(
    async (url: string, body?: unknown) => {
      const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body ?? {}) });
      const data = await r.json();
      await refresh();
      return data;
    },
    [refresh],
  );

  return { state, error, post, refresh };
}
