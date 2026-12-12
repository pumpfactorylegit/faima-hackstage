"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { cue } from "./preview";
import { normalize } from "./identity";
import type { view } from "@/lib/beta";

export type State = Awaited<ReturnType<typeof view>>;
export type Talent = State["artists"][number];
export type Campaign = NonNullable<State["campaign"]>;
type Channel = {
  notice: string;
  s: State;
  busy: boolean;
  act: (path: string, body?: Record<string, unknown>) => Promise<boolean>;
};
const ChannelContext = createContext<Channel | null>(null);
export function useShow() {
  return useContext(ChannelContext)!;
}

async function request(path: string, body?: Record<string, unknown>): Promise<State> {
  const res = await fetch("/api/beta/" + path, {
    cache: "no-store",
    signal: AbortSignal.timeout(body ? 30000 : 12000),
    ...(body && {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  });
  const result = await res.json();
  if (!res.ok) throw new Refusal(result.error || "Încearcă din nou.");
  return normalize(result);
}
class Refusal extends Error {}

export function Session({ children }: { children: React.ReactNode }) {
  const [s, set] = useState<State>();
  const [epoch, advance] = useState(0);
  const lastRevision = useRef(0);
  function publish(data: State) {
    if (data.rev < lastRevision.current) advance((id) => id + 1);
    lastRevision.current = data.rev;
    set((old) =>
      old?.rev === data.rev &&
      old.duel?.status !== "live" &&
      old.phase === data.phase &&
      old.brand.id === data.brand.id &&
      old.duel?.startedAt === data.duel?.startedAt &&
      old.urls.brand === data.urls.brand
        ? old
        : data,
    );
  }
  const [offline, disconnect] = useState(false);
  const [error, warn] = useState("");
  const [busy, wait] = useState(false);
  const writing = useRef(false);
  const generation = useRef(0);
  useEffect(() => {
    let reading = false,
      disposed = false;
    const poll = async () => {
      if (reading || writing.current || document.hidden) return;
      reading = true;
      const token = generation.current;
      try {
        const data = await request("state");
        if (!disposed && token === generation.current) {
          disconnect(false);
          publish(data);
        }
      } catch {
        if (!disposed && token === generation.current) disconnect(true);
      } finally {
        reading = false;
      }
    };
    void poll();
    const timer = setInterval(poll, 1000);
    document.addEventListener("visibilitychange", poll);
    return () => {
      disposed = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", poll);
    };
  }, []);
  async function act(path: string, body = {}) {
    if (writing.current) return false;
    writing.current = true;
    generation.current++;
    wait(true);
    warn("");
    try {
      const data = await request(path, body);
      if (path === "reset") cue(data, "off");
      if (path === "reset" && lastRevision.current === 1) advance((id) => id + 1);
      publish(data);
      disconnect(false);
      return true;
    } catch (e) {
      warn(
        e instanceof Refusal
          ? e.message
          : "Acțiunea nu a fost confirmată. Verifică rețeaua și încearcă din nou.",
      );
      return false;
    } finally {
      writing.current = false;
      wait(false);
    }
  }
  return (
    <>
      {s ? (
        <ChannelContext.Provider
          value={{ s, busy, act, notice: offline ? "Conexiune întreruptă. Încercăm din nou…" : error }}
        >
          <div key={epoch + "-" + s.brand.id}>{children}</div>
        </ChannelContext.Provider>
      ) : (
        <div className="loading">
          FAIMA<small>Scenariu demonstrativ</small>
        </div>
      )}
      {busy && <div className="sending" role="status" aria-label="Se trimite" />}
      {(offline || error) && (
        <div role="alert" className="toast">
          {offline ? "Conexiune întreruptă. Încercăm din nou…" : error}
          {error && (
            <button onClick={() => warn("")} aria-label="Închide">
              ×
            </button>
          )}
        </div>
      )}
    </>
  );
}
