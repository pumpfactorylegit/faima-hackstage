"use client";
import type { Relay } from "@/lib/types";
import { RelayLane } from "./RelayLane";

/** Cele două benzi ale releului și finalul comun, care se deblochează când ambele ating pragul. */
export function RelayDeck({ relay }: { relay: Relay }) {
  const { counts, thresholds, unlocked } = relay;
  return (
    <div className="st-deck">
      <RelayLane direction="RO_IT" count={counts.RO_IT} threshold={thresholds.RO_IT} />
      <div className="st-key" data-open={unlocked}>
        <div className="st-key-closed">
          <span>
            <b>Finalul comun</b> se deblochează când ambele direcții ating pragul
          </span>
        </div>
        <div className="st-key-open" aria-hidden={!unlocked}>
          <span className="st-display">Finalul comun e deblocat</span>
          <span>ambele lumi au trecut podul</span>
        </div>
      </div>
      <RelayLane direction="IT_RO" count={counts.IT_RO} threshold={thresholds.IT_RO} flip />
    </div>
  );
}
