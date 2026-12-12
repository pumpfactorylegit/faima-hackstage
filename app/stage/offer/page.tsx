"use client";
// Brandul trimite oferta fiecărui artist, iar fiecare artist alege: acceptă sau refuză.
// Un refuz reface echipa (versiune nouă), iar oferta pleacă singură spre înlocuitor.
// Ecranul nu arată starea direct: o „joacă” eveniment cu eveniment, din GET /api/events,
// câte unul la 600 ms, ca fiecare ofertă să se vadă plecând pe rând.
// Taste: O = trimite oferta, X = un artist refuză (ceilalți acceptă), Y = toți cei rămași acceptă, R = resetare.
import { useCallback, useEffect, useReducer, useRef } from "react";
import { useStage } from "@/components/stage/StageData";
import { SLOT_LABEL, fmt } from "@/lib/logic";
import type { Launch, TeamSlot } from "@/lib/types";
import { Tag } from "@/components/stage/Tag";
import "./offer.css";

type Status = "none" | "trimisa" | "acceptata" | "refuzata";
interface Ev {
  id: number;
  kind: string;
  text: string;
  talentId?: string;
  data?: { replaces?: string };
}
interface Seat {
  slot: TeamSlot["slot"];
  talentId: string | null;
  replaces?: string;
}
interface View {
  seats: Seat[];
  status: Record<string, Status>;
  log: Ev[];
}
type Action = { type: "sync"; launch: Launch } | { type: "event"; ev: Ev };

const STEP_MS = 600;
const SHOWN = new Set(["oferta_trimisa", "oferta_acceptata", "oferta_refuzata", "talent_inlocuit", "echipa_a_acceptat", "versiune_noua", "oferta_confirmata"]);
const STAMP: Record<Status, string> = { none: "", trimisa: "Ofertă primită", acceptata: "Acceptă", refuzata: "Refuză" };

/** Starea adevărată a ofertelor, așa cum e acum în API. */
function truth(launch: Launch): Pick<View, "seats" | "status"> {
  const status: Record<string, Status> = {};
  const seats = launch.team.map((s) => {
    const invite = s.talentId ? launch.invites?.[s.talentId] : undefined;
    if (s.talentId) status[s.talentId] = invite?.status ?? "none";
    return { slot: s.slot, talentId: s.talentId, replaces: invite?.replaces };
  });
  return { seats, status };
}
const signature = (v: Pick<View, "seats" | "status">) => v.seats.map((s) => `${s.slot}:${s.talentId}:${s.talentId ? (v.status[s.talentId] ?? "none") : "-"}`).join("|");

function reduce(view: View, action: Action): View {
  if (action.type === "sync") return { ...truth(action.launch), log: view.log };
  const { ev } = action;
  const log = SHOWN.has(ev.kind) ? [ev, ...view.log].slice(0, 3) : view.log;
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

export default function OfferScreen() {
  const { state, error, post } = useStage();
  const launch = state?.launches[0];
  const [played, dispatch] = useReducer(reduce, { seats: [], status: {}, log: [] });
  // Ce se întâmplă între randări: coada de evenimente și momentele ultimelor citiri.
  const live = useRef({ launch, since: -1, epoch: "", queue: [] as Ev[], idle: 0, truthAt: 0, polledFrom: 0 });
  const sig = launch ? signature(truth(launch)) : "";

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
        const d = (await r.json()) as { epoch: string; lastId: number; events: Ev[] };
        if (!alive) return;
        if (l.since === -1 || d.epoch !== l.epoch) {
          // Prima citire sau demo resetat: pornim de la starea curentă, fără să rejucăm trecutul.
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
      // Coada e goală de ceva vreme și am citit evenimentele de după ultima schimbare: aliniem ecranul la starea reală.
      if (l.idle >= 2 && l.launch && l.polledFrom > l.truthAt) dispatch({ type: "sync", launch: l.launch });
    };
    const first = setTimeout(poll, 0);
    const p = setInterval(poll, 400);
    const s = setInterval(step, STEP_MS);
    return () => {
      alive = false;
      clearTimeout(first);
      clearInterval(p);
      clearInterval(s);
    };
  }, []);

  const respondUrl = launch ? `/api/launches/${launch.id}/respond` : "";
  const pending = useCallback(() => {
    const l = live.current.launch;
    return l ? l.team.map((s) => s.talentId).filter((id): id is string => !!id && l.invites?.[id]?.status === "trimisa") : [];
  }, []);
  const send = useCallback(() => {
    if (launch) post(`/api/launches/${launch.id}/invite`);
  }, [launch, post]);
  const acceptAll = useCallback(async () => {
    for (const talentId of pending()) await post(respondUrl, { talentId, answer: "accept" });
  }, [pending, post, respondUrl]);
  // Refuză un talent din România (streamerul, dacă mai are oferta deschisă). Ceilalți acceptă întâi,
  // ca acceptul lor să rămână valabil pe versiunea nouă.
  const refuseOne = useCallback(async () => {
    const l = live.current.launch;
    const open = pending();
    if (!l || open.length === 0) return;
    const order: TeamSlot["slot"][] = ["streamer_ro", "youtuber_ro", "artist_ro", "partner_it"];
    const refuser = order.map((slot) => l.team.find((s) => s.slot === slot)?.talentId).find((id) => !!id && open.includes(id));
    if (!refuser) return;
    for (const talentId of open) if (talentId !== refuser) await post(respondUrl, { talentId, answer: "accept" });
    await post(respondUrl, { talentId: refuser, answer: "refuz" });
  }, [pending, post, respondUrl]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === "o") send();
      if (k === "y") acceptAll();
      if (k === "x") refuseOne();
      if (k === "r") post("/api/reset");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [send, acceptAll, refuseOne, post]);

  if (!state || !launch) return <div className="of-empty">{error ?? "Se încarcă…"}</div>;

  // Până la primul pas, arătăm starea reală (la intrarea pe ecran nu rejucăm nimic).
  const view: View = played.seats.length ? played : { ...truth(launch), log: [] };
  const brand = state.brands.find((b) => b.id === launch.brandId);
  const accepted = view.seats.filter((s) => s.talentId && view.status[s.talentId] === "acceptata").length;
  const sent = view.seats.some((s) => s.talentId && (view.status[s.talentId] ?? "none") !== "none");
  const all = accepted === view.seats.length && accepted > 0;
  const name = (id?: string | null) => state.talents.find((t) => t.id === id)?.name ?? "—";

  return (
    <div className="of">
      <section className="of-head">
        <div>
          <div className="of-kicker">
            <span className="st-label">Ușa · brandul trimite oferta, talentul alege</span>
            <Tag kind={launch.provenance} />
          </div>
          <h1 className="st-display of-title">Oferta</h1>
        </div>
        <div className="of-score" data-all={all}>
          <span className="st-display">
            {accepted}
            <small>din {view.seats.length}</small>
          </span>
          <p>{all ? "toată echipa a acceptat" : sent ? "au acceptat oferta" : "oferta nu a plecat încă"}</p>
        </div>
      </section>

      <section className="of-main">
        <div className="st-card of-brand">
          <span className="st-label">Brandul · fictiv</span>
          <h2 className="st-display">{brand?.name ?? "Brandul"}</h2>
          <p className="of-brand-title">{launch.title}</p>
          <dl>
            <div>
              <dt>Versiunea ofertei</dt>
              <dd>{launch.version}</dd>
            </div>
            <div data-over={!launch.withinCap}>
              <dt>Total · exemplu</dt>
              <dd>{fmt(launch.total)} €</dd>
            </div>
          </dl>
          <button type="button" className="st-btn" data-tone={sent ? undefined : "ruby"} onClick={send}>
            {sent ? "Oferta a plecat" : "Trimite oferta echipei"}
          </button>
        </div>

        <div className="of-seats">
          {view.seats.map((seat) => {
            const talent = state.talents.find((t) => t.id === seat.talentId);
            const status: Status = seat.talentId ? (view.status[seat.talentId] ?? "none") : "none";
            return (
              <div key={seat.slot} className="st-card of-seat" data-status={status}>
                <span className="st-label">{SLOT_LABEL[seat.slot]}</span>
                <h3 key={seat.talentId ?? "gol"} className="st-display" data-swap={!!seat.replaces}>
                  {talent?.name ?? "Lipsește"}
                </h3>
                <p className="of-seat-why">{seat.replaces ? `Intră în locul lui ${name(seat.replaces)}.` : (talent?.strengths[0] ?? "")}</p>
                <div className="of-stamp-box">
                  {status === "none" ? (
                    <span className="of-wait">nicio ofertă încă</span>
                  ) : (
                    <span key={`${seat.talentId}-${status}`} className="st-display of-stamp" data-status={status}>
                      {STAMP[status]}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="of-log">
        <span className="st-label">Ce s-a întâmplat</span>
        {view.log.length === 0 ? (
          <p className="st-muted">Talentul alege ce acceptă. Dacă refuză, echipa se reface și oferta pleacă spre înlocuitor.</p>
        ) : (
          <ol>
            {view.log.map((ev, i) => (
              <li key={ev.id} data-new={i === 0}>
                {ev.text}
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
