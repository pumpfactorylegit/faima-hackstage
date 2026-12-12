"use client";
// Bursa: o ofertă trece prin trei stări, fără sărituri: cerere finanțată → propunere → lansare confirmată.
// Regula din BRAIN.md (12 dec, 15:45): o lansare nouă pornește în România, apoi merge internațional, iar podul vine în etapa 3.
// De aceea cererile noi nu sunt desenate ca pod. Fără prețuri pe oameni.
// Taste de demo: F = încheie lansarea (Radarul propune), N = mută propunerea la starea următoare, R = resetare.
import { useCallback, useEffect } from "react";
import { useStage } from "@/components/stage/StageData";
import { fmt } from "@/lib/logic";
import type { Offer, OfferState } from "@/lib/types";
import { Tag } from "@/components/stage/Tag";
import "./bursa.css";

const COLUMNS: { state: OfferState; title: string; empty: string }[] = [
  { state: "cerere", title: "Cerere finanțată", empty: "Un brand vine cu un buget și o temă." },
  { state: "propunere", title: "Propunere", empty: "Aici ajung echipa propusă din Club și continuarea propusă de Radar." },
  { state: "confirmata", title: "Lansare confirmată", empty: "O propunere ajunge aici doar după ce o acceptă toate părțile. Apoi devine o zi din sezon." },
];
const NEXT_LABEL: Record<OfferState, string | null> = { cerere: "Fă propunerea", propunere: "Confirmă lansarea", confirmata: null };

const origin = (o: Offer) => (o.fromLaunchId ? "propusă de Radar" : o.id.startsWith("cerere-club") ? "cerere venită din Club" : "cerere de la un brand");

export default function BursaScreen() {
  const { state, error, post } = useStage();
  const launch = state?.launches[0];
  const launchId = launch?.id;
  const offers = state?.offers;
  // Oferta pe care o mută tasta N: mai întâi cea venită de la Radar, apoi prima neconfirmată.
  const movable = offers?.find((o) => o.fromLaunchId && o.state !== "confirmata") ?? offers?.find((o) => o.state !== "confirmata");
  const movableId = movable?.id;

  const finish = useCallback(() => {
    if (launchId) post(`/api/launches/${launchId}/finish`);
  }, [launchId, post]);
  const advance = useCallback((oid: string) => post(`/api/offers/${oid}`), [post]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === "f") finish();
      if (k === "n" && movableId) advance(movableId);
      if (k === "r") post("/api/reset");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [finish, advance, movableId, post]);

  if (!state || !launch || !offers) return <div className="bs-empty">{error ?? "Se încarcă…"}</div>;
  const proposed = offers.some((o) => o.fromLaunchId === launch.id);

  return (
    <div className="bs">
      <section className="bs-head">
        <div>
          <div className="bs-kicker">
            <span className="st-label">Creierul · Radarul propune, Bursa ține starea</span>
            <Tag kind="simulat" />
          </div>
          <h1 className="st-display bs-title">Bursa</h1>
        </div>
        <div className="bs-actions">
          <button type="button" className="st-btn" data-tone={proposed ? undefined : "ruby"} onClick={finish}>
            {proposed ? "Radarul reface propunerea" : "Încheie lansarea: Radarul propune continuarea"}
          </button>
          <p className="bs-path">
            O lansare nouă: <b>România</b> → <b>internațional</b> → <b>pod</b>
          </p>
        </div>
      </section>

      <section className="bs-cols">
        {COLUMNS.map((col, i) => {
          // În față stă oferta venită de la Radar, apoi cea mai nouă. Restul apar pe scurt, dedesubt.
          const list = offers
            .map((o, at) => ({ o, at }))
            .filter(({ o }) => o.state === col.state)
            .sort((a, b) => Number(!!b.o.fromLaunchId) - Number(!!a.o.fromLaunchId) || b.at - a.at)
            .map(({ o }) => o);
          const [first, ...rest] = list;
          return (
            <div key={col.state} className="bs-col" data-state={col.state}>
              <div className="bs-col-head">
                <b>{i + 1}</b>
                <h2>{col.title}</h2>
                {list.length > 1 && <span className="bs-col-count">{list.length}</span>}
              </div>
              {!first && <p className="bs-col-empty">{col.empty}</p>}
              {first && <OfferCard key={`${first.id}-${first.state}`} offer={first} onAdvance={advance} />}
              {rest.slice(0, 2).map((o) => (
                <div key={o.id} className="bs-mini">
                  <span className="bs-from" data-radar={!!o.fromLaunchId}>
                    {origin(o)}
                  </span>
                  <span className="bs-mini-title">{o.title}</span>
                </div>
              ))}
              {rest.length > 2 && <p className="bs-more">și încă {rest.length - 2}</p>}
            </div>
          );
        })}
      </section>
    </div>
  );
}

function OfferCard({ offer, onAdvance }: { offer: Offer; onAdvance: (oid: string) => void }) {
  const next = NEXT_LABEL[offer.state];
  return (
    <div className="st-card bs-offer" data-state={offer.state}>
      <div className="bs-offer-top">
        <span className="bs-from" data-radar={!!offer.fromLaunchId}>
          {origin(offer)}
        </span>
        <Tag kind={offer.provenance} />
      </div>
      <h3>{offer.title}</h3>
      {offer.team.length > 0 && (
        <div className="bs-team">
          {offer.team.map((entry) => {
            // „Lucia (youtuber, ES, din Club, pentru etapa 2)” → numele, apoi detaliile.
            const [, name = entry, details = ""] = entry.match(/^([^(]+?)\s*\((.*)\)$/) ?? [];
            return (
              <span key={entry} data-later={/etapa 2/.test(details)}>
                {name}
                {details && <small>{details}</small>}
              </span>
            );
          })}
        </div>
      )}
      <div className="bs-why" data-team={offer.team.length > 0}>
        <span className="st-label">{offer.team.length > 0 ? "De ce echipa asta" : "Cererea"}</span>
        <p>{offer.hypothesis}</p>
      </div>
      <div className="bs-offer-foot">
        {offer.cost > 0 ? (
          <span className="bs-cost">
            {fmt(offer.cost)} €<small>bugetul lansării, exemplu</small>
          </span>
        ) : (
          <span className="bs-cost">
            <small>bugetul se stabilește în negociere</small>
          </span>
        )}
        {next && (
          <button type="button" className="st-btn" data-size="small" onClick={() => onAdvance(offer.id)}>
            {next} →
          </button>
        )}
      </div>
    </div>
  );
}
