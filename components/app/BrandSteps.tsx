"use client";
// Pașii brandului din /app/brand, în ordinea poveștii „Cât valorează un «da»?”.
// Fiecare pas citește starea live și trimite acțiunile către API. Calculele rămân în API.
import { useCallback, useEffect, useState } from "react";
import { APPROVER_LABEL, SLOT_LABEL, fmt } from "@/lib/logic";
import type { FaimaState, Launch, LaunchReport, Offer, Track, Usage } from "@/lib/types";
import { CountUp } from "@/lib/ui";
import { useJson } from "@/components/stage/useJson";
import { useApp } from "./AppData";
import { OfferBoard } from "./OfferBoard";
import { Stamp, Tag, Version } from "./ui";
import { useOfferPlayback } from "./useOfferPlayback";

export interface StepProps {
  state: FaimaState;
  launch: Launch;
}

const pendingIds = (l: Launch) => l.team.map((s) => s.talentId).filter((id): id is string => !!id && l.invites?.[id]?.status === "trimisa");
export const acceptedCount = (l: Launch) => l.team.filter((s) => s.talentId && l.invites?.[s.talentId]?.status === "acceptata" && l.invites[s.talentId].version === l.version).length;
export const approvedCount = (l: Launch) => l.requiredApprovals.filter((w) => l.approvals[w] === l.version).length;

/** Din explicația pe reguli păstrăm doar partea cu decizia; explicația AI rămâne întreagă. */
function decisionPart(launch: Launch): string {
  if (launch.teamNoteSource === "ai") return launch.teamNote;
  const last = launch.teamNote.lastIndexOf(`${SLOT_LABEL.partner_it}:`);
  const cut = last === -1 ? -1 : launch.teamNote.indexOf(". ", last);
  return cut === -1 ? launch.teamNote : launch.teamNote.slice(cut + 2);
}

/** Aprobă versiunea pe care o vede omul. Dacă oferta s-a schimbat între timp, API-ul răspunde 409 și arătăm asta. */
function useApprove(launch: Launch) {
  const { refresh } = useApp();
  const [conflict, setConflict] = useState<string | null>(null);
  const approve = useCallback(
    async (who: string, version = launch.version) => {
      const r = await fetch(`/api/launches/${launch.id}/approve`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ who, version }) });
      if (r.status === 409) {
        const d = (await r.json().catch(() => ({}))) as { error?: string };
        setConflict(d.error ?? "Oferta s-a schimbat. Verifică echipa și costul, apoi aprobă din nou.");
      } else setConflict(null);
      await refresh();
      return r.ok;
    },
    [launch.id, launch.version, refresh],
  );
  return { approve, conflict };
}

export function Approvals({ launch, onApprove, disabled, labels }: { launch: Launch; onApprove: (who: string) => void; disabled?: boolean; labels?: Record<string, string> }) {
  const n = launch.requiredApprovals.length;
  return (
    <div className="fa-approvals">
      {launch.requiredApprovals.map((who, i) => {
        const on = launch.approvals[who] === launch.version;
        return (
          <button key={who} type="button" className="fa-appr" data-on={on} disabled={disabled && !on} style={{ ["--rev" as string]: n - 1 - i }} onClick={() => !on && onApprove(who)}>
            <span className="fa-check" aria-hidden>
              ✓
            </span>
            <span>{labels?.[who] ?? APPROVER_LABEL[who] ?? who}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ───────── 1. Bursa: de ce tocmai ei ───────── */
export function BursaStep({ state }: StepProps) {
  const { post } = useApp();
  const offer: Offer | undefined = state.offers.find((o) => o.id === "cerere-1") ?? state.offers.find((o) => !o.fromLaunchId);
  if (!offer) return <p className="fa-empty">Nicio cerere în Bursă acum.</p>;
  const stages: { id: Offer["state"]; label: string }[] = [
    { id: "cerere", label: "Cerere" },
    { id: "propunere", label: "Propunere" },
    { id: "confirmata", label: "Lansare confirmată" },
  ];
  const at = stages.findIndex((s) => s.id === offer.state);

  return (
    <div className="fa-step">
      <header className="fa-step-head">
        <div className="fa-step-kicker">
          Bursa, un brand caută o echipă în România <Tag kind="simulat" />
        </div>
        <h1 className="fa-h1">De ce tocmai ei?</h1>
        <p className="fa-lede">FAIMA caută un artist și un creator disponibili, apoi arată ce au făcut împreună. Managerul are un motiv să-i sune. Ei sunt încă liberi să refuze.</p>
      </header>

      <div className="fa-cols">
        <div className="fa-card fa-stack">
          <div className="fa-path" aria-label="Starea ofertei">
            {stages.map((s, i) => (
              <span key={s.id} style={{ display: "contents" }}>
                {i > 0 && <i />}
                <span data-on={i <= at}>{s.label}</span>
              </span>
            ))}
          </div>
          <h2 className="fa-h2">{offer.title}</h2>
          <p className="fa-note">
            {offer.cost > 0 ? (
              <>
                <span className="fa-mono">{fmt(offer.cost)} €</span>, bugetul lansării <Tag kind="exemplu" />
              </>
            ) : (
              "Bugetul se stabilește în negociere."
            )}
          </p>
          {offer.state === "cerere" && (
            <button type="button" className="fa-btn" data-tone="primary" onClick={() => post(`/api/offers/${offer.id}`)}>
              Fă propunerea
            </button>
          )}
          {offer.state === "propunere" && (
            <button type="button" className="fa-btn" onClick={() => post(`/api/offers/${offer.id}`)}>
              Confirmă lansarea
            </button>
          )}
          {offer.state === "confirmata" && <p className="fa-note">Lansarea e confirmată și intră în sezon.</p>}
        </div>

        <div className="fa-stack">
          {offer.team.length > 0 ? (
            <>
              <div className="fa-chips">
                {offer.team.map((entry) => {
                  const [, name = entry, details = ""] = entry.match(/^([^(]+?)\s*\((.*)\)$/) ?? [];
                  return (
                    <span key={entry} className="fa-chip" data-later={/etapa 2/.test(details)}>
                      {name}
                      {details && <small>{details}</small>}
                    </span>
                  );
                })}
              </div>
              <div key={offer.hypothesis} className="fa-why">
                <span className="fa-sub">
                  De ce echipa asta <Tag kind={offer.provenance} />
                </span>
                <p>{offer.hypothesis}</p>
              </div>
            </>
          ) : (
            <p className="fa-note">Echipa propusă și motivul apar aici după „Fă propunerea”.</p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ───────── 2. Drepturile: cei 2.000 de euro ───────── */
export function RightsStep({ state, launch }: StepProps) {
  const { post } = useApp();
  const { approve, conflict } = useApprove(launch);
  const [feasible, setFeasible] = useState<Track[] | null>(null);
  const [busy, setBusy] = useState(false);
  const brand = state.brands.find((b) => b.id === launch.brandId);

  const change = async (body: { usage?: Usage; track?: Track }) => {
    setBusy(true);
    try {
      const r = (await post(`/api/launches/${launch.id}/team`, body)) as { feasibleTracks?: Track[] };
      setFeasible(r.feasibleTracks ?? null);
    } finally {
      setBusy(false);
    }
  };
  const over = launch.total - launch.cap;

  return (
    <div className="fa-step">
      <header className="fa-step-head">
        <div className="fa-step-kicker">
          Brief, {brand?.name ?? "brandul"} vinde {brand?.product ?? "un produs"} <Tag kind="fictiv">brand fictiv</Tag>
        </div>
        <h1 className="fa-h1">Cei 2.000 de euro</h1>
        <p className="fa-lede">
          Brandul a aprobat postarea organică. Acum cere și 14 zile de reclamă plătită. <b>Un „da” pentru una nu e un „da” pentru cealaltă.</b>
        </p>
      </header>

      <div className="fa-cols" data-even="true">
        <div className="fa-card fa-stack">
          <span className="fa-sub">Cum folosește brandul piesa</span>
          <div className="fa-seg">
            <button type="button" className="fa-btn" data-on={launch.usage === "organic"} disabled={busy} onClick={() => launch.usage !== "organic" && change({ usage: "organic" })}>
              Organic
            </button>
            <button type="button" className="fa-btn" data-on={launch.usage === "paid"} disabled={busy} onClick={() => launch.usage !== "paid" && change({ usage: "paid" })}>
              Reclamă plătită, 14 zile
            </button>
          </div>
          <span className="fa-sub">Înregistrarea piesei</span>
          <div className="fa-seg">
            {(["A", "B"] as Track[]).map((t) => (
              <button key={t} type="button" className="fa-btn" data-on={launch.track === t} disabled={busy} onClick={() => launch.track !== t && change({ track: t })}>
                Înregistrarea {t}
              </button>
            ))}
          </div>
          <p className="fa-note">Înregistrarea B are reclama plătită inclusă în onorariu. La A, extinderea drepturilor costă în plus.</p>
          {launch.teamNote && (
            <div key={launch.version} className="fa-why">
              <span className="fa-sub">
                Ce s-a schimbat <Tag kind={launch.teamNoteSource === "ai" ? "AI live" : launch.teamNoteSource} />
              </span>
              <p>{decisionPart(launch)}</p>
              {feasible && launch.version > 1 && <p className="fa-note">Încape în plafon: {feasible.length ? feasible.map((t) => `înregistrarea ${t}`).join(", ") : "nicio variantă"}.</p>}
            </div>
          )}
        </div>

        <div className="fa-card fa-stack">
          <div className="fa-figure" data-over={!launch.withinCap}>
            <span className="fa-sub">Totalul lansării</span>
            <span className="fa-figure-num">
              <CountUp value={launch.total} suffix=" €" />
            </span>
            <span className="fa-figure-line">
              {launch.withinCap ? `în plafonul de ${fmt(launch.cap)} €` : `peste plafonul de ${fmt(launch.cap)} € cu ${fmt(over)} €`} <Tag kind="exemplu" />
            </span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 12px" }}>
            <Version version={launch.version} />
            <span className="fa-sub">
              aprobări: {approvedCount(launch)} din {launch.requiredApprovals.length}
            </span>
          </div>
          <Approvals launch={launch} onApprove={approve} />
          {conflict && <p className="fa-alert">{conflict}</p>}
          <p className="fa-note">O aprobare ține de o versiune. Când oferta se schimbă, aprobările se dau din nou.</p>
        </div>
      </div>
    </div>
  );
}

/* ───────── 3. Oferta: un refuz schimbă echipa ───────── */
export function OfferStep({ state, launch }: StepProps) {
  const { post } = useApp();
  const view = useOfferPlayback(launch);
  const respondUrl = `/api/launches/${launch.id}/respond`;
  const open = pendingIds(launch);
  const sentAny = Object.keys(launch.invites ?? {}).length > 0;
  const name = (id?: string | null) => state.talents.find((t) => t.id === id)?.name ?? "—";
  const lone = open.length === 1 ? open[0] : null;

  const acceptAll = async () => {
    for (const talentId of open) await post(respondUrl, { talentId, answer: "accept" });
  };
  // Un talent din România refuză (streamerul, dacă mai are oferta deschisă). Ceilalți acceptă întâi.
  const answers = async () => {
    const order = ["streamer_ro", "youtuber_ro", "artist_ro", "partner_it"] as const;
    const refuser = order.map((slot) => launch.team.find((s) => s.slot === slot)?.talentId).find((id) => !!id && open.includes(id));
    if (!refuser) return;
    for (const talentId of open) if (talentId !== refuser) await post(respondUrl, { talentId, answer: "accept" });
    await post(respondUrl, { talentId: refuser, answer: "refuz" });
  };

  if (!view) return null;
  const accepted = view.seats.filter((s) => s.talentId && view.status[s.talentId] === "acceptata").length;
  const all = accepted === view.seats.length && accepted > 0;

  return (
    <div className="fa-step">
      <header className="fa-step-head">
        <div className="fa-step-kicker">
          Oferta, talentul alege ce acceptă <Tag kind="simulat" />
        </div>
        <h1 className="fa-h1">Un refuz schimbă echipa</h1>
        <p className="fa-lede">Brandul trimite oferta fiecărui artist. Fiecare răspunde separat, iar un refuz reface echipa.</p>
      </header>

      <OfferBoard state={state} launch={launch} view={view}>
        <div className="fa-offer-count" data-all={all}>
          <b>
            {accepted} din {view.seats.length}
          </b>
          <span>{all ? "toată echipa a acceptat" : sentAny ? "au acceptat oferta" : "oferta nu a plecat încă"}</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {!sentAny && (
            <button type="button" className="fa-btn" data-tone="primary" onClick={() => post(`/api/launches/${launch.id}/invite`)}>
              Trimite oferta
            </button>
          )}
          {sentAny && open.length > 1 && (
            <>
              <button type="button" className="fa-btn" data-tone="primary" onClick={answers}>
                Simulează răspunsurile
              </button>
              <button type="button" className="fa-btn" onClick={acceptAll}>
                Toți acceptă
              </button>
            </>
          )}
          {lone && (
            <button type="button" className="fa-btn" data-tone="primary" onClick={acceptAll}>
              Simulează acceptul lui {name(lone)}
            </button>
          )}
          {sentAny && open.length === 0 && !all && (
            <button type="button" className="fa-btn" onClick={() => post(`/api/launches/${launch.id}/invite`)}>
              Trimite din nou oferta
            </button>
          )}
        </div>
        {view.log.length === 0 ? (
          <p className="fa-note">Răspunsul real vine de pe telefonul artistului, din pagina Artist. Aici îl simulăm.</p>
        ) : (
          <ol className="fa-log">
            {view.log.map((ev, i) => (
              <li key={ev.id} data-new={i === 0}>
                {ev.text}
              </li>
            ))}
          </ol>
        )}
      </OfferBoard>
    </div>
  );
}

/* ───────── 4. Aprobarea: ce primește brandul ───────── */
export function ApprovalStep({ state, launch }: StepProps) {
  const { approve, conflict } = useApprove(launch);
  const [busy, setBusy] = useState(false);
  const total = launch.team.filter((s) => s.talentId).length;
  const accepted = acceptedCount(launch);
  const teamOk = accepted === total && total > 0;
  const approved = approvedCount(launch);
  const confirmed = launch.status === "confirmata" && approved === launch.requiredApprovals.length;
  const waiting = launch.blockers.find((b) => b.startsWith("Așteaptă acceptul"));
  const name = (id?: string | null) => state.talents.find((t) => t.id === id)?.name ?? "—";

  // Aprobările cad pe rând, ca să se vadă fiecare.
  const approveAll = async () => {
    setBusy(true);
    const version = launch.version;
    try {
      for (const who of launch.requiredApprovals) {
        if (launch.approvals[who] === version) continue;
        const ok = await approve(who, version);
        if (!ok) break;
        await new Promise((r) => setTimeout(r, 320));
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fa-step">
      <header className="fa-step-head">
        <div className="fa-step-kicker">
          Aprobarea, în două etape <Tag kind="simulat" />
        </div>
        <h1 className="fa-h1">Ce primește brandul</h1>
        <p className="fa-lede">Patru accepturi nu înseamnă că putem lansa. Întâi acceptă artiștii. Apoi părțile aprobă campania, pe versiunea pe care au văzut-o.</p>
      </header>

      <div className="fa-cols" data-even="true">
        <div className="fa-stack">
          <div className="fa-stages">
            <div className="fa-stage" data-done={teamOk}>
              <i className="fa-stage-dot" />
              <div>
                <b>Artiștii acceptă</b>
                <span>fiecare răspunde la oferta lui</span>
              </div>
              <span className="fa-stage-count">
                {accepted} din {total}
              </span>
            </div>
            <div className="fa-stage" data-done={confirmed}>
              <i className="fa-stage-dot" />
              <div>
                <b>Campania se aprobă</b>
                <span>pe versiunea {launch.version}</span>
              </div>
              <span className="fa-stage-count">
                {approved} din {launch.requiredApprovals.length}
              </span>
            </div>
          </div>
          <Approvals launch={launch} onApprove={approve} disabled={!teamOk || busy} />
          {!teamOk && <p className="fa-alert">{waiting ?? "Așteaptă acceptul artiștilor."}</p>}
          {conflict && <p className="fa-alert">{conflict}</p>}
          {teamOk && !confirmed && (
            <button type="button" className="fa-btn" data-tone="primary" disabled={busy} onClick={approveAll}>
              Simulează aprobările
            </button>
          )}
        </div>

        <div className="fa-card fa-stack">
          <span className="fa-sub">Pe ce s-a dat acordul</span>
          <div className="fa-chips">
            {launch.team.map((s) => (
              <span key={s.slot} className="fa-chip" style={{ animation: "none" }}>
                {name(s.talentId)}
              </span>
            ))}
          </div>
          <div className="fa-figure" data-over={!launch.withinCap}>
            <span className="fa-figure-num">
              <CountUp value={launch.total} suffix=" €" />
            </span>
            <span className="fa-figure-line">
              {launch.withinCap ? `în plafonul de ${fmt(launch.cap)} €` : `peste plafon cu ${fmt(launch.total - launch.cap)} €`} <Tag kind="exemplu" />
              <Version version={launch.version} />
            </span>
          </div>
          <div style={{ minHeight: 64, display: "flex", alignItems: "center" }}>
            {confirmed ? (
              <Stamp key={`ok-${launch.version}`} tone="ok" size="big">
                Confirmată, versiunea {launch.version}
              </Stamp>
            ) : (
              <p className="fa-note">Regulile calculează banii și verifică aprobările. AI-ul poate explica schimbarea. Oamenii iau decizia.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────── 5. Banii: unde merg ───────── */
interface MoneySummary {
  returningBrands: { brand: string; launches: number; proposal: string }[];
}

/** Totalul care se desface în bucăți. Sumele vin din bugetul lansării, etichetele din raport. Nicio sumă pe om. */
export function MoneyBreakdown({ launch, heading = "Brandul plătește" }: { launch: Launch; heading?: string }) {
  const report = useJson<LaunchReport & { money?: { key: string; label: string; definition: string }[] }>(`/api/launches/${launch.id}/report`, 4000);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 250);
    return () => clearTimeout(t);
  }, []);

  const sum = (pred: (k: string) => boolean) => launch.budget.filter((b) => pred(b.key)).reduce((a, b) => a + b.amount, 0);
  const meta = (key: string) => report?.money?.find((m) => m.key === key);
  const parts = [
    { key: "talents", color: "var(--gold)", amount: sum((k) => k.startsWith("onorariu_")), label: meta("to_talents")?.label ?? "Către talente, prin contractele lor", note: meta("to_talents")?.definition ?? "Onorariile trec prin casa de discuri, manager sau agenție." },
    { key: "communities", color: "var(--green)", amount: sum((k) => k === "recompense"), label: meta("to_communities")?.label ?? "Recompense pentru comunități", note: "" },
    { key: "prize", color: "var(--ink)", amount: sum((k) => k === "premiu"), label: "Premiul creativ", note: "" },
    { key: "production", color: "var(--muted)", amount: sum((k) => k === "productie"), label: "Producția și adaptarea", note: "" },
    { key: "rights", color: "#ff9aa6", amount: sum((k) => k === "extensie_platita"), label: "Extinderea drepturilor, către titular", note: "Doar la reclamă plătită cu înregistrarea A." },
    { key: "faima", color: "var(--ruby)", amount: sum((k) => k === "faima"), label: meta("faima_fee")?.label ?? "Taxa FAIMA (venit brut)", note: "" },
  ].filter((part) => part.amount > 0);

  return (
    <div className="fa-card fa-stack">
      <div className="fa-figure">
        <span className="fa-sub">
          {heading} <Tag kind="exemplu" />
        </span>
        <span className="fa-figure-num">
          <CountUp value={launch.total} suffix=" €" />
        </span>
      </div>
      <div className="fa-split" data-open={open} aria-hidden>
        {parts.map((part) => (
          <i key={part.key} style={open ? { flexGrow: part.amount, background: part.color } : undefined} />
        ))}
      </div>
      <div className="fa-money">
        {parts.map((part) => (
          <div key={part.key} className="fa-money-row">
            <i style={{ background: part.color }} />
            <b>{part.label}</b>
            <span className="fa-mono">
              <CountUp value={open ? part.amount : 0} suffix=" €" />
            </span>
            {part.note && <small>{part.note}</small>}
          </div>
        ))}
      </div>
    </div>
  );
}

export function MoneyStep({ launch }: StepProps) {
  const money = useJson<MoneySummary>("/api/money", 4000);
  const back = money?.returningBrands[0];

  return (
    <div className="fa-step">
      <header className="fa-step-head">
        <div className="fa-step-kicker">
          Banii, {launch.title} <Tag kind="exemplu">sume exemplu</Tag>
        </div>
        <h1 className="fa-h1">Unde merg banii</h1>
        <p className="fa-lede">Brandul plătește o singură sumă. Aici se vede în ce se desface.</p>
      </header>

      <div className="fa-cols">
        <MoneyBreakdown launch={launch} />

        <div className="fa-stack">
          <div className="fa-card fa-zero">
            <b>0 €</b>
            <span>
              plătesc fanii. Niciodată. <Tag kind="exemplu" />
            </span>
          </div>
          <div className="fa-card fa-stack">
            <span className="fa-sub">Ce e taxa FAIMA</span>
            <p className="fa-note" style={{ color: "var(--ink)", fontSize: "inherit" }}>
              Venit brut, nu profit. Din ea se plătesc coordonarea, verificarea, suportul și infrastructura. Onorariile trec prin contractele talentelor, fără nicio cotă în plus.
            </p>
          </div>
          {back && (
            <div className="fa-why">
              <span className="fa-sub">
                {back.brand} revine <Tag kind="simulat" />
              </span>
              <p>{back.proposal}</p>
            </div>
          )}
          <div className="fa-card fa-stack">
            <span className="fa-sub">
              Ce vrem să aflăm <Tag kind="propunere" />
            </span>
            <p style={{ margin: 0 }}>Un pilot de 30 de zile: o casă de discuri, un brand și trei briefuri românești. Măsurăm timpul până la o ofertă aprobată și dacă brandul comandă din nou.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
