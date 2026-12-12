"use client";
import { useEffect, useReducer, useRef } from "react";
import type { Launch, TeamSlot } from "@/lib/types";

export type OfferStatus = "none" | "trimisa" | "acceptata" | "refuzata";
export interface OfferEvent {
  id: number;
  kind: string;
  text: string;
  talentId?: string;
  data?: { replaces?: string };
}
export interface Seat {
  slot: TeamSlot["slot"];
  talentId: string | null;
  replaces?: string;
}
export interface OfferView {
  seats: Seat[];
  status: Record<string, OfferStatus>;
  log: OfferEvent[];
}
type Action = { type: "sync"; launch: Launch } | { type: "event"; ev: OfferEvent };

const LOGGED = new Set(["oferta_trimisa", "oferta_acceptata", "oferta_refuzata", "talent_inlocuit", "echipa_a_acceptat", "versiune_noua", "aprobare", "oferta_confirmata"]);

/** Starea adevărată a ofertelor, așa cum e acum în API. */
export function offerTruth(launch: Launch): Pick<OfferView, "seats" | "status"> {
  const status: Record<string, OfferStatus> = {};
  const seats = launch.team.map((s) => {
    const invite = s.talentId ? launch.invites?.[s.talentId] : undefined;
    if (s.talentId) status[s.talentId] = invite?.status ?? "none";
    return { slot: s.slot, talentId: s.talentId, replaces: invite?.replaces };
  });
  return { seats, status };
}
const signature = (v: Pick<OfferView, "seats" | "status">) => v.seats.map((s) => `${s.slot}:${s.talentId}:${s.talentId ? (v.status[s.talentId] ?? "none") : "-"}`).join("|");

function reduce(view: OfferView, action: Action): OfferView {
  if (action.type === "sync") return { ...offerTruth(action.launch), log: view.log };
  const { ev } = action;
  const log = LOGGED.has(ev.kind) ? [ev, ...view.log].slice(0, 3) : view.log;
  const id = ev.talentId;
  if (ev.kind === "reset") return { seats: view.seats, status: {}, log: [] };
  if (!id) return { ...view, log };
  if (ev.kind === "oferta_trimisa") return { ...view, status: { ...view.status, [id]: "trimisa" }, log };
  if (ev.kind === "oferta_acceptata") return { ...view, status: { ...view.status, [id]: "acceptata" }, log };
  if (ev.kind === "oferta_refuzata") return { ...view, status: { ...view.status, [id]: "refuzata" }, log };
  if (ev.kind === "talent_inlocuit") {
    const old = ev.data?.replaces;
    return { seats: view.seats.map((s) => (s.talentId === old ? { ...s, talentId: id, replaces: old } : s)), status: { ...view.status, [id]: "trimisa" }, log };
  }
  return { ...view, log };
}

/**
 * Joacă ofertele pe rând. API-ul schimbă starea dintr-odată (patru oferte trimise în aceeași clipă),
 * așa că ecranul nu arată starea direct: ia evenimentele din GET /api/events?since= și le aplică
 * câte unul la `stepMs` (500 ms linia, 150 ms pauză). La intrarea pe ecran și după o resetare
 * pornește din starea curentă, fără să rejoace trecutul. Dacă pierde un eveniment, se aliniază
 * singur la starea reală după o scurtă liniște.
 */
export function useOfferPlayback(launch: Launch | undefined, stepMs = 650): OfferView | null {
  const [played, dispatch] = useReducer(reduce, { seats: [], status: {}, log: [] });
  const live = useRef({ launch, since: -1, epoch: "", queue: [] as OfferEvent[], idle: 0, truthAt: 0, polledFrom: 0 });
  const sig = launch ? signature(offerTruth(launch)) : "";

  useEffect(() => {
    live.current.launch = launch;
  }, [launch]);
  useEffect(() => {
    live.current.truthAt = Date.now();
  }, [sig]);

  useEffect(() => {
    let alive = true;
    const poll = async () => {
      const l = live.current;
      const started = Date.now();
      try {
        const r = await fetch(`/api/events?since=${Math.max(0, l.since)}&limit=100`, { cache: "no-store" });
        const d = (await r.json()) as { epoch: string; lastId: number; events: OfferEvent[] };
        if (!alive) return;
        if (l.since === -1 || d.epoch !== l.epoch) {
          l.epoch = d.epoch;
          l.since = d.lastId;
          l.queue = [];
          l.idle = 99;
        } else if (d.events.length) {
          l.queue.push(...d.events);
          l.since = d.lastId;
        }
        l.polledFrom = started;
      } catch {}
    };
    const step = () => {
      const l = live.current;
      const ev = l.queue.shift();
      if (ev) {
        l.idle = 0;
        dispatch({ type: "event", ev });
        return;
      }
      l.idle += 1;
      if (l.idle >= 2 && l.launch && l.polledFrom > l.truthAt) dispatch({ type: "sync", launch: l.launch });
    };
    const first = setTimeout(poll, 0);
    const p = setInterval(poll, 400);
    const s = setInterval(step, stepMs);
    return () => {
      alive = false;
      clearTimeout(first);
      clearInterval(p);
      clearInterval(s);
    };
  }, [stepMs]);

  if (!launch) return null;
  // Până la primul pas arătăm starea reală.
  return played.seats.length ? played : { ...offerTruth(launch), log: [] };
}
