"use client";
// Gala FAIMA (propunere) și fraza de final a demo-ului.
import { useStage } from "@/components/stage/StageData";
import { Tag } from "@/components/stage/Tag";
import "./gala.css";

export default function GalaScreen() {
  const { state } = useStage();
  const season = state?.season;
  const gala = season?.anchors.find((a) => /gala/i.test(a.label));

  return (
    <div className="gl">
      <section className="gl-left">
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span className="st-label">Scenele · finalul sezonului</span>
          <Tag kind="propunere" />
        </div>
        <h1 className="st-display gl-title">
          Gala
          <br />
          FAIMA
        </h1>
        <p className="gl-where">{gala ? gala.note.replace(/\s*\(propunere\)/i, "") : "decembrie, în România"}</p>
        <p className="gl-note">
          Sezonul are {season?.total ?? 365} de zile. În fiecare zi, o lansare între țări. La final, toate drumurile duc în România.
        </p>
      </section>

      <section className="gl-right">
        <p className="gl-line">
          <b>Beach, Please!</b> aduce lumea în România 5 zile pe an.
        </p>
        <p className="gl-line">
          <b>NIBIRU</b>, 74 de zile.
        </p>
        <p className="st-display gl-every">
          FAIMA,
          <br />
          <span>în fiecare zi.</span>
        </p>
        <p className="gl-ask">Vrem să construim asta cu voi.</p>
      </section>
    </div>
  );
}
