"use client";
import type { ReactNode } from "react";
import type { FaimaState, Launch, TeamSlot } from "@/lib/types";
import { CountUp } from "@/lib/ui";
import { Stamp, Tag, Version } from "./ui";
import type { OfferStatus, OfferView } from "./useOfferPlayback";

const ROLE: Record<TeamSlot["slot"], string> = {
  artist_ro: "artistul, începe cu un refren deschis",
  streamer_ro: "streamerul, îl transformă în provocare",
  youtuber_ro: "youtuberul, spune povestea",
  partner_it: "partenerul, continuă din Italia",
};
const STAMP: Record<Exclude<OfferStatus, "none">, { text: string; tone: "wait" | "ok" | "no" }> = {
  trimisa: { text: "Ofertă primită", tone: "wait" },
  acceptata: { text: "Acceptă", tone: "ok" },
  refuzata: { text: "Refuză", tone: "no" },
};

/**
 * Oferta care pleacă: brandul în stânga (sus, pe telefon), câte o linie spre fiecare artist și ștampila răspunsului.
 * Primește starea „jucată” din useOfferPlayback, deci cardurile se schimbă pe rând.
 * `children` (numărătoarea și butoanele) stau sub brand pe ecran lat și sub artiști pe telefon.
 */
export function OfferBoard({ state, launch, view, children }: { state: FaimaState; launch: Launch; view: OfferView; children?: ReactNode }) {
  const brand = state.brands.find((b) => b.id === launch.brandId);
  const name = (id?: string | null) => state.talents.find((t) => t.id === id)?.name ?? "—";

  return (
    <div className="fa-offer">
      <div className="fa-card fa-offer-brand">
        <span className="fa-sub">
          Brandul <Tag kind="fictiv" />
        </span>
        <strong>{brand?.name ?? "Brandul"}</strong>
        <span>
          <Version version={launch.version} />
        </span>
        <span className="fa-mono" style={{ color: launch.withinCap ? undefined : "var(--ruby)" }}>
          <CountUp value={launch.total} suffix=" €" /> <Tag kind="exemplu" />
        </span>
      </div>

      <ol className="fa-offer-rows">
        {view.seats.map((seat) => {
          const status: OfferStatus = seat.talentId ? (view.status[seat.talentId] ?? "none") : "none";
          return (
            <li key={seat.slot} className="fa-offer-row" data-status={status}>
              <span className="fa-wire" aria-hidden>
                <i />
              </span>
              <div className="fa-seat">
                <span key={seat.talentId ?? "gol"} className="fa-seat-name" data-swap={!!seat.replaces}>
                  {seat.talentId ? name(seat.talentId) : "Lipsește"}
                </span>
                <span className="fa-seat-role">{seat.replaces ? `intră în locul lui ${name(seat.replaces)}` : ROLE[seat.slot]}</span>
                <span className="fa-seat-stamp">
                  {status === "none" ? (
                    <span className="fa-seat-wait">fără ofertă</span>
                  ) : (
                    <Stamp key={`${seat.talentId}-${status}`} tone={STAMP[status].tone}>
                      {STAMP[status].text}
                    </Stamp>
                  )}
                </span>
              </div>
            </li>
          );
        })}
      </ol>

      {children && <div className="fa-offer-aside">{children}</div>}
    </div>
  );
}
