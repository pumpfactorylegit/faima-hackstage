"use client";
// Ecosistemul: Ușa, Motorul, Creierul, Scenele. Sub fiecare strat apare starea lui din aplicație.
import { useStage } from "@/components/stage/StageData";
import { Tag, type TagKind } from "@/components/stage/Tag";
import "./loop.css";

export default function LoopScreen() {
  const { state } = useStage();
  const relay = state?.launches[0]?.relay;
  const joined = state?.club?.length ?? 0;
  const next = state?.season.upcoming[0];
  const confirmed = state?.offers.filter((o) => o.state === "confirmata").length ?? 0;

  const layers: { name: string; what: string; text: string; live: string; more?: string; tag: TagKind }[] = [
    {
      name: "Ușa",
      what: "Clubul",
      text: "Brandurile și talentele intră ca să ajungă unele la altele.",
      live: state ? `${state.talents.length} talente · ${state.brands.length} brand` : "…",
      more: joined ? `${joined} ${joined === 1 ? "intrat" : "intrați"} azi în Club, de pe telefon` : "Clubul e deschis: /club, de pe telefon",
      tag: "simulat",
    },
    {
      name: "Motorul",
      what: "Releul",
      text: "Un talent începe, un partener din altă țară continuă, iar fanii construiesc finalul.",
      live: relay ? `RO→IT ${relay.counts.RO_IT}/${relay.thresholds.RO_IT} · IT→RO ${relay.counts.IT_RO}/${relay.thresholds.IT_RO}` : "…",
      tag: "simulat",
    },
    {
      name: "Creierul",
      what: "Radarul · Bursa · AI-ul",
      text: "Radarul măsoară, Bursa ține ofertele, iar AI-ul reface propunerea când se schimbă o condiție.",
      live: state?.radar ? `${state.radar.entries.length} artiști în Radar · ${state.radar.readings} citiri` : "Radarul nu are încă date",
      more: state ? `${state.offers.length} ${state.offers.length === 1 ? "ofertă" : "oferte"} în Bursă, ${confirmed} ${confirmed === 1 ? "confirmată" : "confirmate"}` : undefined,
      tag: "observat",
    },
    {
      name: "Scenele",
      what: "Sezonul · Gala",
      text: "Un sezon de 365 de zile, revanșe și Gala din decembrie. Scenele grupului, doar ca propunere.",
      live: state ? `Ziua ${state.season.day} din ${state.season.total}` : "…",
      more: next ? `Ziua ${next.day}: ${next.title} (${next.note})` : undefined,
      tag: "propunere",
    },
  ];

  return (
    <div className="lp">
      <section>
        <div className="st-label">Ecosistemul</div>
        <h1 className="st-display lp-title">Patru straturi, o buclă</h1>
      </section>

      <section className="lp-layers">
        {layers.map((l, i) => (
          <div key={l.name} className="st-card lp-layer" data-n={i + 1}>
            <span className="st-label">Stratul {i + 1}</span>
            <h2 className="st-display">{l.name}</h2>
            <span className="lp-what">{l.what}</span>
            <p>{l.text}</p>
            <div className="lp-live">
              <b>{l.live}</b>
              {l.more && <span>{l.more}</span>}
              <Tag kind={l.tag} />
            </div>
          </div>
        ))}
      </section>

      <section className="lp-back">
        <span>↺</span>
        <i />
        <p>Raportul îți vinde lansarea următoare.</p>
        <i />
        <span>↺</span>
      </section>
    </div>
  );
}
