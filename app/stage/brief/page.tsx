"use client";
// Brief-ul Nova și echipa propusă. Când se schimbă o condiție (un talent scos, utilizarea, varianta piesei),
// API-ul reface propunerea: versiune nouă, aprobări golite, explicația scrisă de AI sau de reguli.
// Ecranul doar afișează explicația primită de la API. Taste: R = resetare.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useStage } from "@/components/stage/StageData";
import { APPROVER_LABEL, SLOT_LABEL, fmt } from "@/lib/logic";
import type { Launch, Track, Usage } from "@/lib/types";
import { Tag } from "@/components/stage/Tag";
import { useSpring } from "@/components/stage/useSpring";
import "./brief.css";

const STORE = "faima-brief-excluded";
const readExcluded = (): string[] => {
  try {
    return JSON.parse(sessionStorage.getItem(STORE) ?? "[]") as string[];
  } catch {
    return [];
  }
};

/**
 * Explicația din reguli repetă întâi fiecare rol din echipă, pe care ecranul îl arată deja pe rânduri.
 * Păstrăm doar partea de după ultimul rol: ce s-a blocat și ce trebuie decis. Explicația AI rămâne întreagă.
 */
function decisionPart(launch: Launch): string {
  if (launch.teamNoteSource === "ai") return launch.teamNote;
  const last = launch.teamNote.lastIndexOf(`${SLOT_LABEL.partner_it}:`);
  const cut = last === -1 ? -1 : launch.teamNote.indexOf(". ", last);
  return cut === -1 ? launch.teamNote : launch.teamNote.slice(cut + 2);
}

function Total({ launch }: { launch: Launch }) {
  const num = useRef<HTMLSpanElement>(null);
  const [first] = useState(launch.total);
  const paint = useCallback((v: number) => {
    if (num.current) num.current.textContent = `${fmt(Math.round(v / 100) * 100)} €`;
  }, []);
  useSpring(launch.total, paint, { response: 0.6, precision: 20 });
  const over = launch.total - launch.cap;
  return (
    <div className="bf-total" data-over={!launch.withinCap}>
      <span className="st-label">Totalul lansării · exemplu</span>
      <span ref={num} className="st-display">
        {fmt(first)} €
      </span>
      <p>{launch.withinCap ? `în plafonul de ${fmt(launch.cap)} €` : `peste plafonul de ${fmt(launch.cap)} € cu ${fmt(over)} €`}</p>
    </div>
  );
}

export default function BriefScreen() {
  const { state, error, post } = useStage();
  const launch = state?.launches[0];
  // Talentele scoase până acum. API-ul nu le ține minte, așa că le păstrăm aici (și la reîncărcarea paginii).
  const [excludedRaw, setExcluded] = useState<string[]>(() => (typeof window === "undefined" ? [] : readExcluded()));
  const [feasible, setFeasible] = useState<Track[] | null>(null);
  const [busy, setBusy] = useState(false);
  const fresh = launch?.version === 1;
  const excluded = useMemo(() => (fresh ? [] : excludedRaw), [fresh, excludedRaw]);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORE, JSON.stringify(excluded));
    } catch {}
  }, [excluded]);

  const change = useCallback(
    async (body: { exclude: string[]; usage?: Usage; track?: Track }) => {
      if (!launch) return;
      setBusy(true);
      setExcluded(body.exclude);
      try {
        const r = (await post(`/api/launches/${launch.id}/team`, body)) as { feasibleTracks?: Track[] };
        setFeasible(r.feasibleTracks ?? null);
      } finally {
        setBusy(false);
      }
    },
    [launch, post],
  );

  // Echipa inițială: cu lista de excluși goală, API-ul alege echipa de la zero.
  const restore = useCallback(() => {
    change({ exclude: [], usage: "organic", track: "A" });
  }, [change]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() === "r") post("/api/reset");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [post]);

  if (!state || !launch) return <div className="bf-empty">{error ?? "Se încarcă…"}</div>;

  const brand = state.brands.find((b) => b.id === launch.brandId);
  const approved = launch.requiredApprovals.filter((w) => launch.approvals[w] === launch.version).length;
  const hard = launch.blockers.filter((b) => !b.startsWith("Lipsește aprobarea"));
  const confirmed = launch.blockers.length === 0;

  return (
    <div className="bf">
      <section className="bf-head">
        <div>
          <div className="bf-kicker">
            <span className="st-label">Ușa · brief nou{brand ? ` de la ${brand.name}` : ""}</span>
            <Tag kind={launch.provenance} />
            <Tag kind="fictiv">brand fictiv</Tag>
          </div>
          <h1 className="st-display bf-title">Echipa propusă</h1>
        </div>
        <Total launch={launch} />
      </section>

      <section className="bf-main">
        <div className="st-card bf-terms">
          <div>
            <span className="st-label">Brief-ul · versiunea {launch.version}</span>
            <h2>{launch.title}</h2>
          </div>
          <div className="bf-term">
            <span className="st-label">Piețe și plafon</span>
            <b>România ↔ Italia · {fmt(launch.cap)} €</b>
          </div>
          <div className="bf-term">
            <span className="st-label">Utilizare</span>
            <div className="bf-seg">
              <button type="button" className="st-btn" data-on={launch.usage === "organic"} disabled={busy} onClick={() => launch.usage !== "organic" && change({ exclude: excluded, usage: "organic" })}>
                Organic
              </button>
              <button type="button" className="st-btn" data-on={launch.usage === "paid"} disabled={busy} onClick={() => launch.usage !== "paid" && change({ exclude: excluded, usage: "paid" })}>
                Reclamă plătită, 14 zile
              </button>
            </div>
          </div>
          <div className="bf-term">
            <span className="st-label">Varianta piesei</span>
            <div className="bf-seg">
              {(["A", "B"] as Track[]).map((t) => (
                <button key={t} type="button" className="st-btn" data-on={launch.track === t} disabled={busy} onClick={() => launch.track !== t && change({ exclude: excluded, track: t })}>
                  Varianta {t}
                </button>
              ))}
            </div>
          </div>
          <div className="bf-approvals">
            <span className="st-label">
              Aprobări pentru versiunea {launch.version} · {approved} din {launch.requiredApprovals.length}
            </span>
            <div className="bf-chips">
              {launch.requiredApprovals.map((w) => {
                const ok = launch.approvals[w] === launch.version;
                return (
                  <button key={w} type="button" className="st-btn" data-on={ok} onClick={() => !ok && post(`/api/launches/${launch.id}/approve`, { who: w })}>
                    {ok ? "✓ " : ""}
                    {APPROVER_LABEL[w] ?? w}
                  </button>
                );
              })}
            </div>
            <p className="bf-status" data-ok={confirmed}>
              {confirmed ? `Oferta e confirmată pentru versiunea ${launch.version}.` : (hard[0] ?? "Oferta așteaptă aprobările pentru această versiune.")}
            </p>
          </div>
        </div>

        <div className="bf-right">
          <div className="bf-team">
            {launch.team.map((s) => {
              const talent = state.talents.find((t) => t.id === s.talentId);
              const kept = s.reason.endsWith("(păstrat)");
              const isNew = !fresh && !!talent && !kept;
              return (
                <div key={`${s.slot}-${s.talentId}`} className="st-card bf-slot" data-missing={!talent} data-new={isNew}>
                  <span className="bf-slot-role">{SLOT_LABEL[s.slot]}</span>
                  <span className="bf-slot-name">
                    <span className="st-display">{talent?.name ?? "Lipsește"}</span>
                    {isNew && <Tag kind="simulat">nou</Tag>}
                    {!fresh && kept && <Tag kind="fictiv">păstrat</Tag>}
                  </span>
                  <span className="bf-slot-why">{s.reason.replace(/\s*\(păstrat\)$/, "")}</span>
                  {talent && (
                    <button type="button" className="st-btn" disabled={busy} onClick={() => change({ exclude: [...excluded, talent.id] })}>
                      Scoate
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <div className="st-card bf-note">
            <div className="bf-note-head">
              <span className="st-label">De ce această echipă</span>
              {launch.teamNote && <Tag kind={launch.teamNoteSource === "ai" ? "observat" : "fictiv"}>{launch.teamNoteSource === "ai" ? "AI live" : launch.teamNoteSource}</Tag>}
            </div>
            {launch.teamNote ? <p>{decisionPart(launch)}</p> : <p className="st-muted">Scoate un talent sau schimbă o condiție. Propunerea se reface pe loc și spune ce a păstrat, ce a schimbat și ce trebuie decis.</p>}
            <div className="bf-note-foot">
              <span>{feasible && !fresh ? `Variante ale piesei care încap în plafon: ${feasible.length ? feasible.join(", ") : "niciuna"}` : "Talentele sunt fictive. Fără prețuri pe oameni."}</span>
              {!fresh && (
                <button type="button" className="st-btn" data-size="small" disabled={busy} onClick={restore}>
                  Echipa inițială
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
