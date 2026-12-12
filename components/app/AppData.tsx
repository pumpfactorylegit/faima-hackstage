"use client";
import { createContext, useContext, type ReactNode } from "react";
import { useFaimaState } from "@/lib/useFaimaState";

type AppData = ReturnType<typeof useFaimaState>;
const AppDataContext = createContext<AppData | null>(null);

/**
 * O singură citire live a stării pentru toată aplicația /app.
 * Starea rămâne în memorie când schimbi rolul sau pasul, deci ecranul următor apare direct cu date.
 */
export function AppDataProvider({ children }: { children: ReactNode }) {
  const data = useFaimaState(900);
  return <AppDataContext.Provider value={data}>{children}</AppDataContext.Provider>;
}

export function useApp(): AppData {
  const data = useContext(AppDataContext);
  if (!data) throw new Error("useApp se folosește doar în paginile din app/app.");
  return data;
}
