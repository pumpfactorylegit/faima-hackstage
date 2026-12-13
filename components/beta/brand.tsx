"use client";
import { GalaControls } from "./gala";
import { BrandPicker } from "./campaigns";
import { cue } from "./preview";
import { Reading, Solutions, Price, budgetSummary } from "./assistant";
import { useState, useRef } from "react";
import { shares } from "./economics";
import { currentOrder, lookup } from "./identity";
import { NewBrand, Wishlist } from "./roster";
import Link from "next/link";
import { type Campaign, useShow } from "./session";
import {
  Counts,
  Platforms,
  Acceptances,
  BrandArt,
  BrandArrival,
  simulatedHour,
  Burst,
  Wave,
  Top,
  Logo,
  Arrow,
  Mark,
  Reveal,
  theme,
  euros,
  Approvals,
  Start,
  TermsLine,
  Time,
  Board,
} from "./ui";

/** Fable, alfa: brandul vede live ce aduce fiecare artist, pe platforme (vizualizări estimate, engagement simulat). */
function Bring() {
  const { s } = useShow();
  const d = s.duel;
  if (!d) return null;
  const rows = d.rows.map((r) => ({ r, views: r.platforms.tiktok + r.platforms.instagram + r.platforms.youtube })).sort((x, y) => y.views - x.views);
  const top = Math.max(1, ...rows.map((x) => x.views));
  const fmt = (v: number) => new Intl.NumberFormat("ro-RO").format(v);
  return (
    <div className="bring">
      <small>Ce aduce fiecare artist · {d.winner ? "final" : "live"}</small>
      {rows.map(({ r, views }) => (
        <div key={r.id}>
          <div className="bringHead">
            <strong>{lookup(s, r.id)?.name ?? r.id}</strong>
            <b>{fmt(views)} <small>viz.</small></b>
          </div>
          <i style={{ width: Math.max(4, Math.round((views / top) * 100)) + "%" }} />
          <span>TikTok {fmt(r.platforms.tiktok)} · Instagram {fmt(r.platforms.instagram)} · YouTube {fmt(r.platforms.youtube)}</span>
          <span>{r.continuations === 1 ? "o continuare a fanilor" : fmt(r.continuations) + " continuări ale fanilor"} · {fmt(r.engagement)}% engagement</span>
        </div>
      ))}
      <small>Vizualizări estimate · engagement simulat</small>
    </div>
  );
}

function Brief({ back }: { back?: () => void }) {
  const { s, act, busy, readingBrief } = useShow();
  const app = s.brand.app;
  const input = useRef<HTMLTextAreaElement>(null);
  const [brief, write] = useState(s.ideas?.brief ?? app.brief);
  const custom = brief.trim().replace(/\s+/g, " ").toLowerCase() !== app.brief.trim().toLowerCase();
  const count = custom ? 24 : app.ideas.length;
  if (readingBrief)
    return (
      <Reveal key="pending">
        <Reading />
      </Reveal>
    );
  return (
    <Reveal>
      <div className="cover">
        <BrandArt />
        <div className="brandName">
          <Logo />
          {s.brand.id.startsWith("b-") && <strong>{s.brand.name}</strong>}
        </div>
        <small>Vizual AI</small>
      </div>
      <div className="inline accent">
        <Mark type="verified" /> Brand verificat · Personalizare · {app.source}
      </div>
      <h1>Care e ideea ta?</h1>
      <p>{app.tagline}</p>
      <p className="voice">Ton · {app.tone}</p>
      <small>Premiu · {s.brand.prize}</small>
      <div className="briefBox">
        <div className="pair">
          <label htmlFor="brandBrief">Brief-ul campaniei</label>
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              write(brief.trim() ? "" : app.brief);
              input.current?.focus();
            }}
          >
            {brief.trim() ? "Scrie alt brief" : "Revino la exemplu"}
          </button>
        </div>
        <textarea
          id="brandBrief"
          ref={input}
          placeholder="Ce vreți să facă artiștii?"
          disabled={busy}
          aria-label="Ideea campaniei"
          maxLength={300}
          rows={3}
          value={brief}
          onChange={(e) => write(e.target.value)}
        />
      </div>
      <button
        className="cta editAction"
        disabled={busy || !brief.trim()}
        onClick={async () => {
          if (await act("brand/ideas", { brief })) back?.();
        }}
      >
        Vezi {count}
        {count >= 20 ? " de" : ""} idei <Arrow />
      </button>
      <Wishlist />
      {back && (
        <button className="quiet" onClick={back}>
          Înapoi la idei
        </button>
      )}
    </Reveal>
  );
}

function Ideas({ choose }: { choose: (i: Campaign["idea"]) => void }) {
  const { s } = useShow();
  const [edit, toggle] = useState(false);
  const [query, filter] = useState("");
  if (!s.ideas) return <Brief />;
  if (edit) return <Brief back={() => toggle(false)} />;
  return (
    <Reveal>
      <div className="pair">
        <small>{s.ideas.source}</small>
        <button className="quiet" onClick={() => toggle(true)}>
          Modifică ideea
        </button>
      </div>
      {s.ideas.custom && <blockquote className="quoteBrief">„{s.ideas.brief}”</blockquote>}
      <h1>
        {s.ideas.list.length}
        {s.ideas.list.length >= 20 ? " de" : ""} idei {s.ideas.custom && !s.ideas.source.includes("prea scurt") ? "din brief-ul vostru" : "de campanie"}
      </h1>
      <input
        type="search"
        aria-label="Caută idei"
        placeholder="Caută după titlu sau format"
        value={query}
        onChange={(e) => filter(e.target.value)}
      />
      <Wishlist />
      <div className="ideas" data-custom={s.ideas.custom}>
        {s.ideas.list
          .filter((item) =>
            (item.title + " " + item.format).toLowerCase().includes(query.trim().toLowerCase()),
          )
          .map((idea, i) => (
            <button
              style={{ animationDelay: Math.min(i, 6) * 55 + "ms" }}
              aria-label={idea.title}
              key={idea.title + i}
              onClick={() => choose(idea)}
            >
              <i>{String(s.ideas!.list.indexOf(idea) + 1).padStart(2, "0")}</i>
              <small>{idea.format}</small>
              <strong>{idea.title}</strong>
              <p>{idea.hook}</p>
              <Arrow />
            </button>
          ))}
        <p className="noResults">Nicio idee găsită. Încearcă alt cuvânt.</p>
      </div>
    </Reveal>
  );
}

function Conditions({ c, edit, close }: { c: Campaign; edit: () => void; close: () => void }) {
  const { act, busy } = useShow();
  const draft = c.status === "draft";
  if (c.overBudget)
    return (
      <Reveal key="solutions">
        <small>
          Condiții · Versiunea {c.version} · {c.idea.title}
        </small>
        {!draft && <p>Acceptul artiștilor rămâne (participarea). Condițiile noi se aprobă din nou.</p>}
        <Solutions c={c} />
        {draft && (
          <button className="quiet" onClick={edit}>
            Modifică bugetul sau ideea
          </button>
        )}
      </Reveal>
    );
  return (
    <Reveal>
      <small>Condiții · Versiunea {c.version}</small>
      <h1>{c.idea.title}</h1>
      <p>{c.idea.hook}</p>
      <div className="box pricing aligned" key={c.version} data-wide={c.total >= 100000}>
        <Wave count={34} />
        <div className="pair">
          <small>Total · exemplu</small>
          <span>
            Buget <Price field="budget" />
          </span>
        </div>
        <div className="amount enter">
          <Price />
        </div>
        <p role="status">
          <span className="approvedTotal">
            <Mark type="check" /> În buget
          </span>{" "}
          {budgetSummary(c)}
        </p>
      </div>
      {!draft && <p>Acceptul artiștilor rămâne (participarea). Condițiile noi se aprobă din nou de cele patru roluri.</p>}
      <fieldset>
        <legend>Utilizare</legend>
        <div className="segments">
          {(["organic", "paid"] as const).map((usage) => (
            <button
              key={usage}
              disabled={busy || usage === c.usage}
              aria-pressed={usage === c.usage}
              onClick={() => act("campaign/terms", { usage, track: c.track })}
            >
              {usage === "paid" ? "Reclamă plătită" : "Organic"}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>Înregistrare</legend>
        <div className="segments">
          {["A", "B"].map((track) => (
            <button
              key={track}
              disabled={busy || track === c.track}
              aria-pressed={track === c.track}
              onClick={() => act("campaign/terms", { track, usage: c.usage })}
            >
              Varianta {track}
            </button>
          ))}
        </div>
      </fieldset>
      {draft ? (
        <>
          <button className="cta" disabled={busy} onClick={() => act("campaign/send")}>
            Trimite provocarea <Arrow />
          </button>
          <button className="quiet" onClick={edit}>
            Modifică bugetul sau ideea
          </button>
        </>
      ) : (
        <button className="cta" disabled={busy} onClick={close}>
          Înapoi la aprobări <Arrow />
        </button>
      )}
    </Reveal>
  );
}

function CampaignView({ c }: { c: Campaign }) {
  const { s, act, busy } = useShow();
  const order = currentOrder(s);
  const [edit, toggle] = useState(false);
  const accepted = s.artists.filter((a) => a.invite === "acceptata").length;
  if (s.duel)
    return (
      <Reveal>
        <div className="pair">
          <Time />
          <Counts />
        </div>
        {s.duel.winner ? (
          <div className="portrait result victory">
            <BrandArt />
            <Burst />
            <small>Premiu · {s.brand.prize}</small>
            <h1>{s.duel.winner.name}</h1>
          </div>
        ) : (
          <h1>{c.idea.title}</h1>
        )}
        {s.duel.winner &&
          (order ? (
            <div className="receipt enter">
              <Mark type="verified" />
              <span>
                Comandă confirmată<strong>{order.title}</strong>
              </span>
            </div>
          ) : (
            <button className="cta" disabled={busy} onClick={() => act("campaign/next")}>
              Comandă campania următoare <Arrow />
            </button>
          ))}
        {s.duel.winner && <GalaControls />}
        <small>{simulatedHour(s.duel.hour)} · Vizualizări estimate</small>
        <Platforms rows={s.duel.rows} />
        <small>Continuări pe platforme · simulat</small>
        <Board />
        <Bring />
        {s.duel.winner && <details className="scoreRule">
          <summary>Cum se calculează scorul?</summary>
          <p>{s.duel.formula}</p>
        </details>}
        <Link className="quiet" href="/beta/duel">
          Vezi proiecția <Arrow />
        </Link>
        {s.duel.winner && (
          <Link className="quiet" href="/beta">
            Schimbă brandul <Arrow />
          </Link>
        )}
      </Reveal>
    );
  const confirmed = c.status === "confirmata";
  if ((edit || c.overBudget) && !confirmed)
    return <Conditions c={c} edit={() => {}} close={() => toggle(false)} />;
  return (
    <Reveal>
      <small>{confirmed ? "Campanie confirmată" : "Provocare trimisă"}</small>
      <h1>{c.idea.title}</h1>
      <TermsLine c={c} />
      {confirmed ? (
        <Start />
      ) : (
        <button className="quiet" onClick={() => toggle(true)}>
          Modifică condițiile
        </button>
      )}
      <div className="pair">
        <h3>Artiști</h3>
        <span>
          {accepted} / {s.artists.length} acceptări
        </span>
      </div>
      <Acceptances />
      <div className="pair">
        <h3>Aprobări</h3>
        <small>Versiunea {c.version}</small>
      </div>
      {accepted < s.artists.length && (
        <p>
          După ce acceptă toți, poți aproba pe roluri. Atinge un nume pentru a deschide telefonul artistului.
        </p>
      )}

      {accepted > 0 && !confirmed && <p className="participation">Acceptul artiștilor rămâne (participarea). Condițiile noi se aprobă din nou.</p>}
      <Approvals c={c} />
    </Reveal>
  );
}

function Compose({ initial }: { initial?: number }) {
  const { s, busy, act } = useShow();
  const c = s.campaign;
  const [choice, choose] = useState<Campaign["idea"] | null>(s.ideas?.list[initial ?? -1] ?? null);
  const [entering, focusBudget] = useState(false);
  const [budget, amount] = useState(String(c?.budget ?? s.money.total));
  const [editing, edit] = useState(false);
  if (!s.brand.joined)
    return (
      <Reveal>
        <div className="cover intro">
          <BrandArt />
          <div className="pair">
            <Logo />
            <small>Vizual AI</small>
          </div>
          <div className="welcome">
            <small>{s.brand.role}</small>
            <h1>{s.brand.name} intră în FAIMA.</h1>
            <p>{s.brand.app.tagline}</p>
          </div>
        </div>
        <div className="prizeLine">
          <Mark type="crown" />
          <div>
            <small>Premiul duelului</small>
            <strong>{s.brand.prize}</strong>
          </div>
        </div>
        <button className="cta" disabled={busy} onClick={() => act("brand/join", { brandId: s.brand.id })}>
          Intră în FAIMA <Arrow />
        </button>
      </Reveal>
    );
  if (c && c.status !== "draft") return <CampaignView c={c} />;
  if (choice)
    return (
      <Reveal>
        <div className="cover">
          <BrandArt />
          <Logo />
          <small>{choice.format} · Vizual AI</small>
        </div>
        <h1>{choice.title}</h1>
        <p>{choice.hook}</p>
        <label htmlFor="budget">Bugetul campaniei · EUR · exemplu</label>
        <input
          id="budget"
          enterKeyHint="done"
          className="amount"
          inputMode="numeric"
          value={entering || !budget ? budget : euros(Number(budget))}
          onFocus={() => focusBudget(true)}
          onBlur={() => focusBudget(false)}
          maxLength={entering ? 9 : 15}
          onChange={(e) => amount(e.target.value.replace(/\D/g, ""))}
        />
        {Number(budget) >= 10000 && Number(budget) <= 1000000 ? (
          <div className="budgetPreview">
            {shares(s.money, +budget).map(({ key, label, percent, value }) => (
              <div key={key} className="pair">
                <span>
                  {label} · {percent}%
                </span>
                <strong>{euros(value)}</strong>
              </div>
            ))}
            <p className="moneyNote">{s.money.note}</p>
          </div>
        ) : (
          <p>Introdu un buget între 10.000 și 1.000.000 €.</p>
        )}
        {c && <p>Un buget nou readuce campania la postare organică și înregistrarea A.</p>}
        <button
          className="cta editAction"
          disabled={busy || Number(budget) < 10000 || Number(budget) > 1000000}
          onClick={async () => {
            if (await act("campaign", { ideaTitle: choice.title, budget: Number(budget) })) {
              choose(null);
              edit(false);
            }
          }}
        >
          Alege condițiile <Arrow />
        </button>
        <button
          className="quiet"
          onClick={() => {
            choose(null);
            cue(s, "off");
            edit(true);
          }}
        >
          Înapoi la idei
        </button>
      </Reveal>
    );
  if (c && !editing)
    return (
      <Conditions
        c={c}
        edit={() => {
          choose(c.idea);
          amount(String(c.budget));
        }}
        close={() => edit(false)}
      />
    );
  return (
    <Ideas
      key={s.ideas?.brief}
      choose={(idea) => {
        choose(idea);
        cue(s, "idea-" + s.ideas!.list.indexOf(idea));
      }}
    />
  );
}
export default function Brand({ initial, receiving = false }: { initial?: number; receiving?: boolean }) {
  const { s, ceremony } = useShow();
  return (
    <main
      className="phone sponsor"
      data-brand={s.brand.id}
      data-gala={ceremony.active}
      style={theme(s.brand.app.theme, s.brand.app.font)}
    >
      {!ceremony.active && initial === undefined && s.brand.joined && !s.ideas && !s.campaign && <BrandArrival />}
      <Top
        title="Brand"
        extra={
          <>
            <NewBrand />
            <BrandPicker />
          </>
        }
      />
      {s.brand.joined && (
        <div className="progress" aria-label="Progresul campaniei">
          {["Brief", "Idee", "Condiții", "Acord", "Duel"].map((item, i) => (
            <span
              key={item}
              data-on={
                i <= (s.duel ? 4 : s.campaign ? (s.campaign.status === "draft" ? 2 : 3) : s.ideas ? 1 : 0)
              }
            >
              {item}
            </span>
          ))}
        </div>
      )}
      {ceremony.active && <Reveal>
        <div className="portrait result victory"><BrandArt /><small>Gala FAIMA · Sezon simulat</small><h1>{s.brand.name}</h1></div>
        <GalaControls />
        <ol className="gRunning">
          {s.gala.awards.map((a,i) => {
            const done = i < ceremony.index || (i === ceremony.index && ceremony.revealed);
            return <li key={a.id} aria-current={i === ceremony.index ? "step" : undefined}>
              <Mark type={done && a.winner ? "crown" : "wave"} />
              <div>{a.title}{done && a.winner && <b>{a.winner.name}</b>}</div>
            </li>;
          })}
        </ol>
      </Reveal>}
      {receiving ? (
        <Reveal>
          <div className="cover intro">
            <BrandArt />
            <div className="pair">
              <Logo />
              <small>Vizual AI</small>
            </div>
            <div className="welcome">
              <Wave />
              <h1>Brief primit</h1>
            </div>
          </div>
        </Reveal>
      ) : (
        <Compose initial={initial} />
      )}
    </main>
  );
}
