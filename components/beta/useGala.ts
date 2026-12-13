"use client";
import { useEffect, useRef, useState } from "react";
import { type Cue, stageKey } from "./ceremony";
import type { State } from "./session";

export function useGala(s?: State) {
  const key = s && s.duel?.status !== "live" ? stageKey(s) : "";
  const [cursor, set] = useState<Cue>();
  const [pending, wait] = useState(false);
  const [failed, fail] = useState(false);
  const writing = useRef(false);
  const serial = cursor?.key === key ? cursor.serial : 0;
  const step = cursor?.key === key ? cursor.step : -1;
  useEffect(() => {
    if (!key) return;
    let disposed = false;
    let reading = false;
    async function read() {
      if (document.hidden || reading || writing.current) return;
      reading = true;
      try {
        const res = await fetch("/beta/gala", { cache: "no-store", signal: AbortSignal.timeout(3500) });
        if (!res.ok) return;
        const cue: Cue = await res.json();
        if (!disposed && !writing.current) set(old => old?.serial === cue.serial ? old : cue);
      } catch { /* The campaign keeps running when the stage is offline. */ }
      finally { reading = false; }
    }
    void read();
    const id = setInterval(read, 650);
    document.addEventListener("visibilitychange", read);
    window.addEventListener("online", read);
    return () => {
      disposed = true;
      clearInterval(id);
      document.removeEventListener("visibilitychange", read);
      window.removeEventListener("online", read);
    };
  }, [key, serial]);
  async function move(next: number) {
    if (!key || writing.current) return;
    writing.current = true;
    wait(true);
    fail(false);
    try {
      const res = await fetch("/beta/gala", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, serial, step: next }), signal: AbortSignal.timeout(5500),
      });
      if (!res.ok && res.status !== 409) throw new Error();
      const cue: Cue = await res.json();
      set(cue);
      fail(!res.ok && (cue.key !== key || cue.step !== next));
    } catch { fail(true); }
    finally { writing.current = false; wait(false); }
  }
  const index = Math.floor(step / 2);
  const current = s?.gala.awards[index];
  return { move, step, index, current, pending, failed, active: step >= 0, revealed: step % 2 === 1 };
}
