"use client";
// Rezultatul lansării, din raportul API-ului (GET /api/launches/[id]/report).
// Fiecare cifră își arată eticheta (observat, estimat, simulat, exemplu). Rezultatele rămân separate, fără un scor comun.
// Jos: montajul final (launch.montage, fanii aleși la deblocare) și ce urmează (report.next).
// Bugetul apare pe rânduri, fără prețuri pe oameni: talentele din România apar împreună.
import { useParams } from "next/navigation";
import { useStage } from "@/components/stage/StageData";
import { useJson } from "@/components/stage/useJson";
import { fmt } from "@/lib/logic";
import type { BudgetLine, Contribution, FaimaState, Launch, LaunchReport, ReportMetric } from "@/lib/types";
import { Tag } from "@/components/stage/Tag";
import "./result.css";

const TONES = ["#ff4d61", "#e2b54a", "#eeebf4", "#a49fb3", "#6f6a80", "#4a4558", "#7fd497"];

/** Grupează onorariile pe țări, ca să nu apară un preț pe fiecare om. */
function budgetRows(state: FaimaState, launch: Launch): BudgetLine[] {
  const fees = { RO: { n: 0, amount: 0 }, IT: { n: 0, amount: 0 } };
  const rest: BudgetLine[] = [];
  for (const line of launch.budget) {
    const talent = line.key.startsWith("onorariu_") ? state.talents.find((t) => t.id === line.key.slice("onorariu_".length)) : undefined;
    if (talent) {
      fees[talent.market].n += 1;
      fees[talent.market].amount += line.amount;
    } else rest.push(line);
  }
  const rows: BudgetLine[] = [];
  if (fees.RO.n) rows.push({ key: "ro", label: fees.RO.n === 1 ? "Talentul din România" : `${fees.RO.n} talente din România, împreună`, amount: fees.RO.amount });
  if (fees.IT.n) rows.push({ key: "it", label: "Partenerul din Italia", amount: fees.IT.amount });
  return [...rows, ...rest];
}

function Figure({ m, tone }: { m: ReportMetric; tone?: "ruby" | "gold" }) {
  const value = typeof m.value === "number" ? fmt(m.value) : m.value;
  return (
    <div className="rs-figure" data-tone={tone} data-word={typeof m.value === "string" && !/\d/.test(m.value)} title={m.definition}>
      <span className="st-display">
        {value}
        {m.unit && <small>{m.unit}</small>}
      </span>
      <span className="rs-figure-label">
        {m.label} <Tag kind={m.provenance} />
      </span>
    </div>
  );
}

export default function ResultScreen() {
  const { id } = useParams<{ id: string }>();
  const { state, error } = useStage();
  const launch = state?.launches.find((l) => l.id === id) ?? state?.launches[0];
  const report = useJson<LaunchReport>(launch ? `/api/launches/${launch.id}/report` : null, 1500);
  if (!state || !launch) return <div className="rs-empty">{error ?? "Se încarcă…"}</div>;

  const rows = budgetRows(state, launch);
  const prize = launch.budget.find((l) => l.key === "premiu")?.amount;
  const pick = (list: ReportMetric[] | undefined, keys: string[]) => keys.map((k) => list?.find((m) => m.key === k)).filter((m): m is ReportMetric => !!m);
  const relay = pick(report?.relay, ["ro_it", "it_ro", "final", "cross_share"]);
  const quality = pick(report?.quality, ["received", "acceptance", "judged_ai", "seconds"]);
  const montage = (launch.montage?.contributionIds ?? []).map((cid) => launch.contributions.find((c) => c.id === cid)).filter((c): c is Contribution => !!c);

  return (
    <div className="rs">
      <section className="rs-head">
        <div>
          <div className="rs-kicker">
            <span className="st-label">Raportul · {launch.title}</span>
            <Tag kind={launch.provenance} />
          </div>
          <h1 className="st-display rs-title">Rezultatul</h1>
        </div>
        <p className="rs-claim">
          Rezultate <b>separate</b>, fiecare cifră cu eticheta și sursa ei. Nu le adunăm într-un singur scor.
        </p>
      </section>

      <section className="rs-main">
        <div className="rs-results">
          <div className="st-card rs-result">
            <div className="rs-result-head">
              <span className="st-label">1 · Mobilizarea</span>
              <h2>Contribuții între comunități</h2>
            </div>
            <div className="rs-figures">
              {relay.map((m, i) => (
                <Figure key={m.key} m={m} tone={i === 0 ? "ruby" : i === 1 ? "gold" : undefined} />
              ))}
            </div>
            <p className="rs-source">Sursa: {relay[0]?.source ?? "contribuțiile acceptate în aplicație"}. O contribuție pe cont.</p>
          </div>

          <div className="st-card rs-result">
            <div className="rs-result-head">
              <span className="st-label">2 · Calitatea</span>
              <h2>Verificată de arbitru</h2>
            </div>
            <div className="rs-figures">
              {quality.map((m) => (
                <Figure key={m.key} m={m} />
              ))}
            </div>
            <p className="rs-source">{quality.find((m) => m.key === "seconds")?.definition ?? "Respinse: link greșit, cont dublu sau în afara temei."}</p>
          </div>

          <div className="st-card rs-result" data-kind="text">
            <div>
              <span className="st-label">3 · Montajul final</span>
              {montage.length > 0 ? (
                <p className="rs-fans">
                  {montage
                    .slice(0, 3)
                    .map((c) => c.fanName)
                    .join(", ")}
                  {montage.length > 3 ? ` și încă ${montage.length - 3}` : ""}
                </p>
              ) : (
                <p className="rs-text">Fanii din montaj se aleg când se deblochează finalul comun.</p>
              )}
              {montage.length > 0 && <p className="rs-source">Aleși la deblocare, fictivi.</p>}
            </div>
            <div>
              <span className="st-label">4 · Premiul creativ</span>
              <p className="rs-text">Juriul campaniei, pe trei criterii publice, 1–5.{prize ? ` ${fmt(prize)} €, exemplu.` : ""}</p>
            </div>
            <div data-next="true">
              <span className="st-label">Ce urmează</span>
              <p className="rs-text">
                <b>{report?.next.title ?? "Continuarea, propusă de Radar"}</b>
              </p>
              <p className="rs-source">Raportul îi vinde brandului lansarea următoare.</p>
            </div>
          </div>
        </div>

        <div className="st-card rs-budget">
          <div className="rs-budget-head">
            <span className="st-label">Unde merg banii</span>
            <Tag kind="exemplu">sume exemplu</Tag>
          </div>
          <div className="rs-stack" aria-hidden>
            {rows.map((r, i) => (
              <i key={r.key} style={{ flex: r.amount, background: TONES[i % TONES.length] }} />
            ))}
          </div>
          <div className="rs-lines">
            {rows.map((r, i) => (
              <div key={r.key} className="rs-line">
                <i style={{ background: TONES[i % TONES.length] }} />
                <span>{r.label}</span>
                <span className="st-mono">{fmt(r.amount)} €</span>
              </div>
            ))}
          </div>
          <div className="rs-total">
            <span>Total</span>
            <span className="st-display">{fmt(launch.total)} €</span>
          </div>
          <p className="rs-cap" data-over={!launch.withinCap}>
            {launch.withinCap ? `în plafonul de ${fmt(launch.cap)} €` : `peste plafonul de ${fmt(launch.cap)} € cu ${fmt(launch.total - launch.cap)} €`}
          </p>
        </div>
      </section>
    </div>
  );
}
