"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useDuelScreen, usePhoneViewport } from "./device";
import { usePathname } from "next/navigation";
import { useGala } from "./useGala";
import { cue } from "./preview";

import type { view } from "@/lib/beta";

export type State = Awaited<ReturnType<typeof view>>;
export type Talent = State["artists"][number];
export type Campaign = NonNullable<State["campaign"]>;
type Channel = {
  ceremony: ReturnType<typeof useGala>;
  notice: string;
  s: State;
  busy: boolean;
  pending: string;
  previous?: Pick<Campaign, "total" | "budget">;
  readingBrief: boolean;
  act: (path: string, body?: Record<string, unknown>) => Promise<boolean>;
};
const ChannelContext = createContext<Channel | null>(null);
export function useShow() {
  return useContext(ChannelContext)!;
}

async function request(path: string, body?: Record<string, unknown>, controller = new AbortController()): Promise<State> {
  const timeout = window.setTimeout(() => controller.abort(), body ? 30000 : 12000);
  try {
    return await fetchState(path, body, controller.signal);
  } finally {
    window.clearTimeout(timeout);
  }
}

async function fetchState(path: string, body: Record<string, unknown> | undefined, signal: AbortSignal): Promise<State> {
  const res = await fetch(path === "replay" ? "/beta/replay" : "/api/beta/" + path, {
    cache: "no-store",
    signal,
    ...(body && {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  });
  const result = await res.json();
  if (!res.ok) {
    if (res.status === 400 && typeof result?.error === "string") throw new Refusal(result.error);
    throw new Refusal("Serviciul nu răspunde momentan. Încearcă din nou.");
  }
  if (!result?.brand?.app || !result.artists?.length || !result.money || !Number.isInteger(result.rev))
    throw new Error("state");
  return result;
}
class Refusal extends Error {}

export function Session({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path === "/beta/trailer" || path === "/beta/deck") return children;
  return <LiveSession>{children}</LiveSession>;
}

// Isolated, read-only season. No polling, server writes or wall-clock events.
export function Screening({s,award=-1,children}:{s:State;award?:number;children:React.ReactNode}){
  return <ChannelContext.Provider value={{
    s, busy:false, readingBrief:false, pending:"", notice:"", act:async()=>false,
    ceremony:{active:award>=0, revealed:award>=0, pending:false, failed:false,
      step:award*2+1, index:award, current:s.gala.awards[award], move:async()=>{}}
  }}>{children}</ChannelContext.Provider>;
}

function LiveSession({children}:{children:React.ReactNode}) {
  const [s, set] = useState<State>();
  usePhoneViewport();
  const ceremony = useGala(s);
  const path = usePathname();
  useDuelScreen(s?.duel?.status === "live");
  const [epoch, advance] = useState(0);
  const lastRevision = useRef(0);
  const lastState = useRef<State | null>(null);
  const [previous, remember] = useState<Channel["previous"]>();
  function publish(data: State) {
    if (data.rev < lastRevision.current) advance((id) => id + 1);
    if (lastRevision.current !== data.rev) {
      const before = lastState.current;
      if (before?.duel?.winner && !data.duel && data.brand.id === before.brand.id && data.brand.joined)
        advance((id) => id + 1);
      const c = before?.campaign;
      remember(
        before?.brand.id === data.brand.id &&
          c?.overBudget &&
          data.campaign &&
          !data.campaign.overBudget &&
          data.campaign.version === c.version + 1
          ? { total: c.total, budget: c.budget }
          : undefined,
      );
    }
    lastState.current = data;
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
  const [pending, wait] = useState("");
  const busy = !!pending;
  const message: Record<string, string> = {
    "brand/join": "Se deschide aplicația brandului…",
    "brand/create": "Se pregătește aplicația…",
    "campaign/solve": "Se aplică soluția…",
    "campaign/terms": "Se recalculează costul…",
    "campaign/send": "Se trimit invitațiile…",
    "campaign/next": "Se confirmă comanda…",
    "duel/start": "Se pregătește duelul…",
    "artist/accept": "Se confirmă participarea…",
    reset: "Se pregătește sesiunea…",
  };
  const [readingBrief, readBrief] = useState(false);
  const writing = useRef(false);
  const generation = useRef(0);
  useEffect(() => {
    let current: AbortController | undefined;
    let disposed = false;
    const poll = async () => {
      if (current || writing.current || document.hidden || disposed) return;
      const controller = new AbortController();
      current = controller;
      const token = generation.current;
      try {
        const data = await request("state", undefined, controller);
        if (!disposed && current === controller && token === generation.current) {
          disconnect(false);
          publish(data);
        }
      } catch {
        if (!disposed && current === controller && token === generation.current) disconnect(true);
      } finally {
        if (current === controller) current = undefined;
      }
    };
    // Never replay a POST. Replace only an old state read after a suspended tab resumes.
    const resume = () => {
      current?.abort();
      current = undefined;
      void poll();
    };
    void poll();
    const timer = setInterval(poll, 1000);
    document.addEventListener("visibilitychange", resume);
    window.addEventListener("focus", resume);
    window.addEventListener("online", resume);
    window.addEventListener("pageshow", resume);
    return () => {
      disposed = true;
      current?.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("focus", resume);
      window.removeEventListener("online", resume);
      window.removeEventListener("pageshow", resume);
    };
  }, []);
  async function act(path: string, body: Record<string, unknown> = {}) {
    if (writing.current) return false;
    writing.current = true;
    generation.current++;
    wait(path);
    const isBrief = path === "brand/ideas";
    if (isBrief && s) {
      readBrief(true);
      cue(s, "reading");
    }
    warn("");
    try {
      const data = path === "brand/join" && s?.duel?.winner && body.brandId === s.brand.id
        ? await request("replay", { ...body, startedAt: Date.parse(s.duel.startedAt) })
        : await request(path, body);
      if (path === "reset") {
        cue(data, "off");
        void fetch("/beta/gala", { method:"POST", headers:{"Content-Type":"application/json"},
          body:JSON.stringify({ reset:true, rev:data.rev, phase:data.phase }) }).catch(() => {});
      }
      if (path === "reset" && lastRevision.current === 1) advance((id) => id + 1);
      publish(data);
      disconnect(false);
      return true;
    } catch (e) {
      if (isBrief && s) cue(s, "off");
      warn(
        e instanceof Refusal
          ? e.message
          : "Acțiunea nu a fost confirmată. Verifică rețeaua și încearcă din nou.",
      );
      return false;
    } finally {
      writing.current = false;
      if (isBrief) readBrief(false);
      wait("");
    }
  }
  return (
    <>
      {s ? (
        <ChannelContext.Provider
          value={{
            s,
            busy,
            pending,
            previous,
            ceremony,
            readingBrief,
            act,
            notice: offline ? "Conexiune întreruptă. Încercăm din nou…" : error,
          }}
        >
          <div key={epoch + "-" + (path === "/beta/label" ? "records" : s.brand.id)}>{children}</div>
        </ChannelContext.Provider>
      ) : (
        <div className="loading" role="status">
          <div className="loadBars" aria-hidden>
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          FAIMA
          <span>{offline ? "Se reface conexiunea…" : "Se pregătește scena…"}</span>
          <small>Scenariu demonstrativ · fără acord comercial atribuit</small>
        </div>
      )}
      {busy && <div className="sending" role="status" aria-label="Se trimite" />}
      {busy && !readingBrief && (
        <div className="pendingSignal" role="status">
          <i />
          {message[pending] ?? "Se actualizează sesiunea…"}
        </div>
      )}
      {(offline || error) && s && (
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
