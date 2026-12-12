"use client";
import { createContext, useContext, type ReactNode } from "react";
import { useFaimaState } from "@/lib/useFaimaState";

type StageData = ReturnType<typeof useFaimaState>;

const StageDataContext = createContext<StageData | null>(null);

/**
 * O singură citire live a stării pentru toate ecranele de scenă.
 * Starea rămâne în memorie când schimbi ecranul, deci următorul ecran apare direct cu date,
 * fără „Se încarcă…” pe proiector.
 */
export function StageDataProvider({ children }: { children: ReactNode }) {
  const data = useFaimaState(800);
  return <StageDataContext.Provider value={data}>{children}</StageDataContext.Provider>;
}

export function useStage(): StageData {
  const data = useContext(StageDataContext);
  if (!data) throw new Error("useStage se folosește doar în ecranele din app/stage.");
  return data;
}
