"use client";
// /app/brand: drumul managerului de campanie, în cinci pași, în ordinea poveștii „Cât valorează un «da»?”.
// Pasul curent stă în adresa paginii (#oferta), deci se poate deschide direct și rămâne la reîncărcare.
// Tastele ← → schimbă pasul.
import { useCallback, useEffect, useSyncExternalStore } from "react";
import { useApp } from "@/components/app/AppData";
import { ApprovalStep, BursaStep, MoneyStep, OfferStep, RightsStep, acceptedCount, approvedCount, type StepProps } from "@/components/app/BrandSteps";

const STEPS: { id: string; tab: string; View: (p: StepProps) => React.ReactNode }[] = [
  { id: "bursa", tab: "Bursa", View: BursaStep },
  { id: "drepturi", tab: "Drepturi", View: RightsStep },
  { id: "oferta", tab: "Oferta", View: OfferStep },
  { id: "aprobarea", tab: "Aprobarea", View: ApprovalStep },
  { id: "banii", tab: "Banii", View: MoneyStep },
];

function onHash(cb: () => void) {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
}
const readHash = () => window.location.hash.slice(1);

export default function BrandPage() {
  const { state, error } = useApp();
  const hash = useSyncExternalStore(onHash, readHash, () => "");
  const index = Math.max(0, STEPS.findIndex((s) => s.id === hash));
  const go = useCallback((i: number) => {
    const next = STEPS[Math.min(STEPS.length - 1, Math.max(0, i))];
    window.location.hash = next.id;
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index]);

  const launch = state?.launches[0];
  if (!state || !launch) return <p className="fa-empty">{error ?? "Se încarcă…"}</p>;

  const request = state.offers.find((o) => o.id === "cerere-1") ?? state.offers.find((o) => !o.fromLaunchId);
  const team = launch.team.filter((s) => s.talentId).length;
  const done: Record<string, boolean> = {
    bursa: !!request && request.state !== "cerere",
    drepturi: launch.usage === "paid" && launch.withinCap,
    oferta: team > 0 && acceptedCount(launch) === team,
    aprobarea: launch.status === "confirmata" && approvedCount(launch) === launch.requiredApprovals.length,
    banii: false,
  };
  const { View } = STEPS[index];

  return (
    <>
      <nav className="fa-steps" aria-label="Pașii campaniei">
        {STEPS.map((s, i) => (
          <button key={s.id} type="button" aria-current={i === index ? "step" : undefined} data-done={done[s.id]} onClick={() => go(i)}>
            <i aria-hidden />
            {s.tab}
          </button>
        ))}
      </nav>

      <View state={state} launch={launch} />

      <div className="fa-step-foot">
        <button type="button" className="fa-btn" disabled={index === 0} onClick={() => go(index - 1)}>
          ← Înapoi
        </button>
        {index < STEPS.length - 1 && (
          <button type="button" className="fa-btn" onClick={() => go(index + 1)}>
            {STEPS[index + 1].tab} →
          </button>
        )}
      </div>
    </>
  );
}
