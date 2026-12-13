"use client";
import { useEffect, useState } from "react";
import { Portrait } from "./gala";
import { lookup } from "./identity";
import { useShow } from "./session";
import { Art, Arrow, Burst, Logo, Mark, Photo } from "./ui";

// The chapter underneath stays mounted. Only the projector gets this cutaway.
export function Spotlight({ gala = false, frozen = false }: { frozen?: boolean; gala?: boolean }) {
  const { s, ceremony } = useShow();
  const [ended, end] = useState(false);
  const award = gala ? ceremony.current : undefined;
  const grand = award?.id === "artist";
  const artist = !gala && s.duel?.winner ? lookup(s, s.duel.winner.id) : undefined;
  const person = award?.winner ?? artist;
  const duration = gala ? 2700 : 4100;
  useEffect(() => {
    if (grand || frozen) return;
    const id = setTimeout(() => end(true), duration);
    return () => clearTimeout(id);
  }, [grand, duration, frozen]);
  if (!person || ended || (!gala && ceremony.active)) return null;
  const long = person.name.length > 14;
  return (
    <section className={"spotlightWin " + (gala ? "galaSpot" : "anthem")}
      data-grand={grand} data-brand-win={award?.id === "brand"}
      role="status" aria-label={award?.title ?? "Duel câștigat"}>
      {gala && <div className="spotTrophy"><Art scene="gala" /></div>}
      <div className="spotMast">
        <b><Mark type="wave" /> FAIMA</b>
        <span>{gala ? "Gala FAIMA" : "Finala duelului"} · Simulat</span>
      </div>
      <div className="spotBody">
        <div className="spotCopy">
          <div className="spotKicker">
            {gala ? <><Mark type="crown" /> {award?.title}</> : <><Logo /> <i /> Duel câștigat</>}
          </div>
          <strong data-long={long}>{person.name}</strong>
          <div className="spotReason">
            {!gala && <Mark type="crown" />}
            <span>{award?.why ?? s.brand.prize}</span>
          </div>
        </div>
        <div className="spotRecord">
          {award ? <Portrait person={person} award={award} /> : <Photo artist={person} />}
          <div className="spotBadge"><Mark type={gala ? "wave" : "crown"} /></div>
          <Burst />
        </div>
      </div>
      <div className="spotBottom">
        <small>Scenariu demonstrativ · fără acord comercial atribuit · Vizual AI</small>
        {grand && <button className="spotFinal" disabled={ceremony.pending}
          onClick={() => ceremony.move(s.gala.awards.length * 2)}>Finalul Galei <Arrow /></button>}
      </div>
    </section>
  );
}
