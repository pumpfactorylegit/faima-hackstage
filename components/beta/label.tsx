"use client";
import { Honors } from "./gala";
import { matches } from "./identity";
import { CampaignGrid } from "./campaigns";
import { Solutions, Price, budgetSummary } from "./assistant";
import { shares } from "./economics";
import Link from "next/link";
import { useState } from "react";
import { useShow } from "./session";
import {
  BrandArt,
  Logo,
  Counts,
  Board,
  Platforms,
  events,
  Acceptances,
  Top,
  Time,
  Mark,
  TermsLine,
  Start,
  Approvals,
  Arrow,
  phases,
  n,
  euros,
} from "./ui";
import type { RadarEntry } from "@/lib/types";

function Trend({ entry: e }: { entry: RadarEntry }) {
  const values = e.series?.map((x) => x.v) ?? [e.firstViews, e.lastViews];
  const low = Math.min(...values),
    range = Math.max(...values) - low || 1;
  const points = values
    .map((v, i) => [(i * 160) / Math.max(1, values.length - 1), 34 - (32 * (v - low)) / range].join(","))
    .join(" ");
  return (
    <svg
      className="trend"
      aria-label={"Vizualizări observate de la " + n(e.firstViews) + " la " + n(e.lastViews)}
      viewBox="0 0 160 36"
      preserveAspectRatio="none"
    >
      <polygon points={"0,36 " + points + " 160,36"} fill="currentColor" opacity=".1" />
      <polyline
        pathLength={350}
        points={points}
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}
function Campaign() {
  const { s } = useShow();
  const c = s.campaign;
  const votes = c ? Object.values(c.approvals).filter(Boolean).length : 0;
  return (
    <section className="panel">
      <div className="pair">
        <h2>Campanie</h2>
        <span className="status">
          <em />
          {phases[s.phase]}
        </span>
      </div>
      <div className="campaignArt">
        <BrandArt />
        <Logo />
        <small>Vizual AI</small>
      </div>
      <h3>
        {s.brand.name} · {c?.idea.title ?? "Campanie nouă"}
      </h3>
      {c ? (
        <>
          {c.overBudget ? (
            <Solutions c={c} />
          ) : (
            <>
              <p>{c.idea.hook}</p>
              <div className="labelCost" key={c.version}>
                <strong>
                  <Price /> · în buget
                </strong>
                <p>{budgetSummary(c)}</p>
              </div>
            </>
          )}
          <TermsLine c={c} />
          <div className="pair context">
            <b>
              {s.artists.filter((a) => a.invite === "acceptata").length} / {s.artists.length} acceptări
            </b>
            <b>{votes} / 4 aprobări</b>
          </div>
          {c.status === "trimisa" && <Acceptances />}
          {s.duel ? (
            <>
              <small>Ora {s.duel.hour} · Vizualizări estimate</small>
              <Platforms rows={s.duel.rows} />
              <small>Continuări pe platforme · simulat</small>
              <Board />
            </>
          ) : (
            c.status !== "draft" && <Approvals c={c} />
          )}

          {c.status === "confirmata" && !s.duel && <Start />}
        </>
      ) : (
        <p>Deschide aplicația brandului pentru a pregăti provocarea.</p>
      )}
      <Link className="quiet" href={s.duel ? "/beta/duel" : "/beta/brand"}>
        {s.duel ? "Vezi duelul" : "Deschide brandul"}
        <Arrow />
      </Link>
    </section>
  );
}
function Money() {
  const {
    s: { money: m, campaign: c, brand },
  } = useShow();
  const split = shares(m);
  return (
    <section className="panel allocation">
      <div className="pair">
        <h2>Buget</h2>
        <small>{m.label} · EUR</small>
      </div>
      <div className="pair">
        <h3>{euros(m.total)}</h3>
        {c && (
          <span>
            Cost <Price />
          </span>
        )}
      </div>
      <p>Repartizarea bugetului · {brand.name}</p>
      <p className="moneyNote">{m.note}</p>
      <div className="split">
        {split.map(({ key, value }) => (
          <i style={{ width: (100 * value) / m.total + "%" }} key={key} />
        ))}
      </div>
      {split.map(({ key, label, value, percent: rate }) => (
        <div key={key} className="pair sum piece">
          <span>
            {label} · {rate}%
          </span>
          <b>{euros(value)}</b>
        </div>
      ))}
      <div className="pair sum">
        <span>Plătit de fani</span>
        <b>{euros(m.fansPaid)}</b>
      </div>
    </section>
  );
}
function Radar() {
  const { s } = useShow(),
    r = s.radar;
  const [sort, order] = useState("rate");
  const [selected, inspect] = useState("");
  const [query, filter] = useState("");
  const rows = [...s.roster]
    .filter((x) => matches(x.name, query))
    .sort((a, b) =>
      sort === "rate" ? (b.viewsPerHour ?? 0) - (a.viewsPerHour ?? 0) : a.season.rank - b.season.rank,
    );
  const top = rows.find((x) => x.id === selected) ?? rows[0];
  const e = r?.entries.find((x) => x.artist === top?.name) ?? r?.roster.find((x) => x.artist === top?.name);
  const max = Math.max(1, ...s.roster.map((x) => x.viewsPerHour ?? 0));
  const stamp = (v: string) =>
    new Date(v).toLocaleString("ro-RO", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  return (
    <div className="stack">
      {r && (
        <section className="panel scope">
          <div className="pair">
            <span className="status">
              <em /> Radar · YouTube
            </span>
            <small>
              {r.channels} canale · {r.readings} citiri
            </small>
          </div>
          {!e && top && <h2>{top.name} · în monitorizare</h2>}
          {e && (
            <div key={e.artist} className="spotlight enter">
              <div>
                <h2>{e.artist}</h2>
                <a
                  href={"https://www.youtube.com/watch?v=" + encodeURIComponent(e.videoId)}
                  rel="noreferrer"
                  target="_blank"
                >
                  {e.title}
                  <Arrow />
                </a>
                <div className="pace">
                  {n(e.viewsPerHour)} <small>viz./oră · observat</small>
                </div>
              </div>
              <div className="chart">
                {e.series?.length ? (
                  <Trend entry={e} />
                ) : (
                  <div className="comparison">
                    {[e.firstViews, e.lastViews].map((v, i) => (
                      <div key={i}>
                        <small>{i ? "Ultima citire" : "Prima citire"}</small>
                        <i style={{ width: (100 * v) / Math.max(1, e.lastViews, e.firstViews) + "%" }} />
                      </div>
                    ))}
                  </div>
                )}
                <div className="pair">
                  <small>{n(e.firstViews)} viz.</small>
                  <small>{n(e.lastViews)} viz.</small>
                </div>
              </div>
            </div>
          )}
          <div className="pair">
            <small>
              {stamp(r.from)} – {stamp(r.to)}
            </small>
            {top && (
              <Link href={"/beta/artist/" + top.id} className="inline">
                Profil artist <Arrow />
              </Link>
            )}
          </div>
        </section>
      )}
      <section className="panel list">
        <div className="pair">
          <h2>Artiști · {rows.length}</h2>
          <input
            placeholder="Caută artist"
            aria-label="Caută artist"
            value={query}
            onChange={(e) => filter(e.target.value)}
          />
        </div>
        <div className="row">
          <small>Artist</small>
          <button onClick={() => order("season")} aria-pressed={sort === "season"}>
            Sezon simulat {sort === "season" ? "↑" : ""}
          </button>
          <button onClick={() => order("rate")} aria-pressed={sort === "rate"}>
            Viz./h observate {sort === "rate" ? "↓" : ""}
          </button>
        </div>
        {rows.map((x) => (
          <button
            key={x.id}
            className="row"
            aria-pressed={x.id === top?.id}
            onClick={() => {
              inspect(x.id);
              document.querySelector(".scope")?.scrollIntoView({ block: "nearest" });
            }}
          >
            <strong>
              {x.name}
              {x.inCampaign && s.campaign && <em title="În campanie" />}
            </strong>
            <span>
              #{x.season.rank} <small>{n(x.season.points)} pct.</small>
            </span>
            <b>
              <i style={{ width: (100 * (x.viewsPerHour ?? 0)) / max + "%" }} />
              {x.viewsPerHour == null ? <span className="watching">în monitorizare</span> : n(x.viewsPerHour)}
            </b>
          </button>
        ))}
        {!rows.length && <p>Nu am găsit artistul.</p>}
      </section>
    </div>
  );
}
function Journal() {
  const { s } = useShow();
  return (
    <section className="panel activity">
      <div className="pair">
        <h2>Activitate</h2>
        <small>Jurnal live</small>
      </div>
      {!s.activity.length && <p>Așteptăm prima campanie.</p>}
      {s.activity.map((a, i) => (
        <div key={a.at + a.text + i} className="log">
          <small>{new Date(a.at).toLocaleTimeString("ro-RO")}</small>
          <p>
            <b>{a.who}</b>{" "}
            {a.text.replace(/[, ]*buget [\d.\s]+€,/, "").replace(/: \+[\d.,\s]+€ brut FAIMA.*$/, "")}
          </p>
        </div>
      ))}
    </section>
  );
}
function History() {
  const { s } = useShow();
  return (
    <div className="stack">
      <section className="panel">
        <div className="pair">
          <h2>Istoric</h2>
          <small>Toate brandurile</small>
        </div>
        {!s.history.length && <p>Rezultatele apar după primul duel.</p>}
        {s.history.map((h, i) => (
          <div className="past" key={h.title + i}>
            <small>{h.brand}</small>
            <h3>{h.title}</h3>
            <span className="inline">
              <Mark type="crown" />
              {h.winner}
            </span>
          </div>
        ))}
      </section>
      <section className="panel">
        <div className="pair">
          <h2>Comenzi noi</h2>
          <small>{s.orders.length} în total</small>
        </div>
        {!s.orders.length && <p>Brandul poate comanda o nouă campanie cu artistul câștigător.</p>}
        {s.orders.map((o) => (
          <div key={o.at} className="past">
            <small>{new Date(o.at).toLocaleString("ro-RO")}</small>
            <h3>{o.title}</h3>
            <p>{o.artist}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
function Revenue() {
  const { s } = useShow(),
    p = s.projection,
    m = s.money.platform;
  return (
    <div className="stack">
      <section className="panel scope ledger">
        <small>
          Venit brut FAIMA · {shares(s.money).find((x) => x.key === "faimaGross")?.percent ?? 0}% · exemplu
        </small>
        <div className="pace">{euros(m.faimaGross)}</div>
        <p>
          {m.campaigns === 1 ? "1 campanie" : m.campaigns + " campanii"}
          {s.orders.length > 0 && (s.orders.length === 1 ? ", inclusiv o comandă nouă" : ", inclusiv " + s.orders.length + " comenzi noi")}
        </p>
        {s.history.map((h, i) => (
          <div key={i} className="pair sum">
            <span>
              {h.brand} · {h.title}
            </span>
            <b>{euros(h.fee)}</b>
          </div>
        ))}
      </section>
      <section className="panel">
        <div className="pair">
          <h2>Proiecție anuală</h2>
          <small>{p.label}</small>
        </div>
        <div className="pace">{euros(p.faimaGrossYear)}</div>
        <p>
          {p.campaigns} campanii × {euros(p.faimaFeePerCampaign)} brut FAIMA
        </p>
        <div className="weeks" aria-hidden>
          {Array.from({ length: p.campaigns }, (_, i) => (
            <i key={i} style={{ animationDelay: i * 12 + "ms" }} />
          ))}
        </div>
        <div className="pair sum">
          Buget per campanie<b>{euros(p.budgetPerCampaign)}</b>
        </div>
        <div className="pair sum">
          Administrat anual<b>{euros(p.administeredYear)}</b>
        </div>
        <div className="pair sum">
          Pilot · {p.pilot.days} zile · {p.pilot.briefs} briefuri<b>{euros(p.pilot.faimaGross)} brut</b>
        </div>
        <div className="pair sum">
          Plătit de fani<b>{euros(p.fansPaid)}</b>
        </div>
      </section>
    </div>
  );
}
export default function Label() {
  const { s } = useShow();
  const [tab, go] = useState(0);
  return (
    <main className="console label">
      <Top
        title="Global Records"
        extra={
          <>
            <Link href="/beta/duel" className="quiet">
              Proiecție <Arrow />
            </Link>
            <Time />
          </>
        }
      />
      <div className="headline pair">
        <h1>Global Records</h1>
        <nav>
          {["Radar", "Campanii", "Venituri", "Jurnal", "Gala FAIMA"].map((item, i) => (
            <button key={item} aria-pressed={i === tab} onClick={() => go(i)}>
              {item}
            </button>
          ))}
        </nav>
      </div>
      <section className="recordsBand" aria-label="Rezultatele sezonului simulat">
        <div><small>Artiști</small><strong>{s.roster.length}</strong></div>
        <div><small>Campanii încheiate</small><strong>{s.history.length}</strong></div>
        <div key={s.history.length}>
          <small>{s.history[0] ? "Ultimul câștigător · "+s.history[0].brand : "Rezultate"} · simulat</small>
          <strong><Mark type="crown"/>{s.history[0]?.winner ?? "Primul duel urmează"}</strong>
        </div>
      </section>
      {tab === 1 && <CampaignGrid onSelect={() => go(0)} />}
      <div key={tab} className="dashboard enter">
        {tab === 0 ? <Radar /> : tab === 1 ? <History /> : tab === 2 ? <Revenue /> : tab === 4 ? <Honors /> : <Journal />}
        <div className="stack">
          {tab === 2 ? <Money /> : tab === 4 ? <History /> : <Campaign />}
          {tab === 0 && <Journal />}
          {tab === 3 && s.duel && (
            <section className="panel">
              <h2>Pe platforme</h2>
              <Platforms rows={s.duel.rows} />
              <Counts />
              {events(s.duel).map((f, i) => (
                <div key={f.at + i}>
                  <small className={f.source === "simulat" ? "sim" : "real"}>
                    {f.at} · {f.source} · {f.name}
                  </small>
                  <p>{f.text}</p>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
