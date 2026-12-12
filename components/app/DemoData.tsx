"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { DemoStep, duel, seasonView, DEMO_BRAND_PROFILE } from "@/lib/demo";
import type { EPILOGUE } from "@/lib/epilogue";
import type { ArtistApp } from "@/lib/artistApp";
import type { BrandApp } from "@/lib/brandApp";

export type Script = {
  current: number;
  steps: DemoStep[];
  cast: Record<string, { name: string; thumbnail: string | null; video: string | null; viewsPerHour: number | null }>;
  season: ReturnType<typeof seasonView>;
  duel: ReturnType<typeof duel>;
  artistApps: Record<string,ArtistApp>;
  brand: string;
  brandProfile: typeof DEMO_BRAND_PROFILE;
  brandApp: BrandApp;
  epilogue: typeof EPILOGUE;
  label: string;
};

const url = "/api/demo/script";
export const fmt = (n: number) => n.toLocaleString("ro-RO");
export const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export async function readScript(signal: AbortSignal, body?: { to: number } | { reset: true }): Promise<Script> {
  const request: RequestInit = { cache: "no-store", signal };
  if (body) {
    request.method = "POST";
    request.body = JSON.stringify(body);
    request.headers = { "Content-Type": "application/json" };
  }
  const response = await fetch(url, request);
  if (!response.ok) throw new Error("Demo indisponibil");
  const data = (await response.json()) as Script;
  if (!data.steps?.[data.current] || !data.season?.rows?.length || !data.duel?.frames?.length ||
      !data.cast || !data.brandProfile || !data.artistApps || !data.brandApp?.ideas?.length || !data.epilogue?.next) throw new Error("Date incomplete");
  return data;
}

// Montajul pe același ecran folosește un singur instantaneu și un singur ceas.
export const LiveDemo = createContext<{ data: Script; frame: number; lost: boolean } | null>(null);
export const useLiveDemo = () => useContext(LiveDemo);

export function useRace(active: boolean, last: number) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const interval = 19600 / Math.max(1,last); // 22 s, cu 2,4 s pentru rezultatul final
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    function tick() {
      window.clearTimeout(timer);
      const elapsed = performance.now() - start;
      const frame = !active ? 0 : reduced.matches ? last : Math.min(last, Math.floor(elapsed / interval));
      setIndex(frame);
      if (active && frame < last) timer = window.setTimeout(tick, Math.max(10, (frame + 1) * interval - elapsed));
    }
    timer = window.setTimeout(tick, 0);
    reduced.addEventListener("change", tick);
    return () => { window.clearTimeout(timer); reduced.removeEventListener("change", tick); };
  }, [active, last]);
  return Math.min(last, index);
}

export function NumberRoll({ value, duration=750, from=0, suffix="", delay=0 }: { value:number; duration?:number; from?:number; suffix?:string; delay?:number }) {
  const [shown, set] = useState(from);
  const last = useRef(from);
  useEffect(()=>{
    const start = performance.now()+delay, old = last.current;
    let id: number;
    function tick(now:number) {
      const t = calm() ? 1 : Math.max(0, Math.min(1, (now-start)/duration));
      last.current = Math.round(old+(value-old)*(1-Math.pow(1-t,3)));
      set(last.current);
      if (t<1) id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  },[value,duration,delay]);
  return <span style={{fontVariantNumeric:"tabular-nums"}}>{fmt(shown)}{suffix}</span>;
}
