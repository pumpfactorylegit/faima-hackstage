"use client";
// Intro: începutul românesc lângă continuarea italiană. Totul e fictiv și marcat ca atare.
import { useStage } from "@/components/stage/StageData";
import type { FaimaState, Launch, TeamSlot } from "@/lib/types";
import { Tag } from "@/components/stage/Tag";
import "./intro.css";

// Înălțimile barelor din „clip”: un desen fix, nu un sunet real.
const WAVE = [34, 58, 82, 46, 96, 70, 52, 88, 64, 40, 76, 92, 56, 30, 68, 84, 48, 72];

function Wave({ open }: { open: "end" | "start" }) {
  const w = 12;
  const gap = 6;
  const total = WAVE.length * (w + gap) - gap;
  return (
    <svg className="in-wave" viewBox={`0 0 ${total} 100`} preserveAspectRatio="none" aria-hidden>
      {WAVE.map((h, i) => {
        const isOpen = open === "end" ? i >= WAVE.length - 4 : i < 4;
        return <rect key={i} x={i * (w + gap)} y={(100 - h) / 2} width={w} height={h} rx={3} data-open={isOpen} />;
      })}
    </svg>
  );
}

function Clip({ state, launch, slot, country, does, open }: { state: FaimaState; launch: Launch; slot: TeamSlot["slot"]; country: string; does: string; open: "end" | "start" }) {
  const id = launch.team.find((s) => s.slot === slot)?.talentId;
  const talent = state.talents.find((t) => t.id === id);
  return (
    <div className="st-card in-clip" data-market={talent?.market ?? (slot === "partner_it" ? "IT" : "RO")}>
      <span className="st-label">{country}</span>
      <h2 className="st-display">{talent?.name ?? "—"}</h2>
      <span className="in-role">{talent ? `${talent.role} · fictiv` : "lipsește"}</span>
      <Wave open={open} />
      <div className="in-time">
        <span>0:00</span>
        <span>0:15</span>
      </div>
      <p className="in-does">{does}</p>
      {talent?.strengths[0] && <p className="in-why">{talent.strengths[0][0].toUpperCase() + talent.strengths[0].slice(1)}.</p>}
    </div>
  );
}

export default function Intro() {
  const { state, error } = useStage();
  const launch = state?.launches[0];
  const brand = state?.brands.find((b) => b.id === launch?.brandId);

  return (
    <div className="in">
      <section className="in-left">
        <div className="in-meta">
          <span className="st-label">Un exemplu{brand ? ` · ${brand.name}, ${brand.product}` : ""}</span>
          <Tag kind="simulat" />
          <Tag kind="fictiv">brand fictiv</Tag>
        </div>
        <h1 className="st-display in-phrase">
          <span>Un brief.</span>
          <span>Mai multe lumi.</span>
          <span>Un final construit împreună.</span>
        </h1>
        <p className="in-lede">
          Brandul finanțează. <b>Un talent din România începe.</b> <b>Un partener din Italia continuă</b> și întoarce provocarea. Fanii din ambele lumi construiesc finalul.
        </p>
      </section>

      <section className="in-right">
        {state && launch ? (
          <>
            <Clip state={state} launch={launch} slot="artist_ro" country="România · începutul" does="Începe: 15 secunde cu final deschis." open="end" />
            <Clip state={state} launch={launch} slot="partner_it" country="Italia · continuarea" does="Continuă și întoarce provocarea spre România." open="start" />
          </>
        ) : (
          <p className="st-muted">{error ?? "Se încarcă…"}</p>
        )}
      </section>
    </div>
  );
}
