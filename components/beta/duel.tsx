"use client";
import { Reading, Solutions, Price, budgetSummary } from "./assistant";
import { CampaignGrid } from "./campaigns";
import { Guide } from "./guide";
import { Spotlight } from "./spotlight";
import { Ceremony, GalaClosing } from "./gala";
import { lookup } from "./identity";
import { Photo } from "./ui";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import Link from "next/link";
import frame from "@/components/app/Handsets.module.css";
import { useShow, type State } from "./session";
import { useCue } from "./preview";
import { currentOrder, lineup } from "./identity";
import {
  Time,
  BrandArrival,
  simulatedHour,
  Board,
  Wave,
  Mark,
  Arrow,
  phases,
  euros,
  tint,
  events,
  Vinyl,
  theme,
  roles,
  roleKeys,
} from "./ui";
import { shares } from "./economics";
import Brand from "./brand";
import Artist from "./artist";

function Device({
  children,
  color,
  side,
  select,
}: {
  children: ReactNode;
  color: string;
  side: string;
  select: (id: string) => void;
}) {
  const screen = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = screen.current!;
    function fit() {
      const scale = el.clientWidth / 390;
      if (scale > 0) {
        el.style.setProperty("--scale", String(scale));
        el.style.setProperty("--depth", el.clientHeight / scale + "px");
      }
    }
    fit();
    const r = new ResizeObserver(fit);
    r.observe(el);
    return () => r.disconnect();
  }, []);
  function navigate(e: MouseEvent) {
    const path = (e.target as Element).closest("a")?.getAttribute("href");
    if (!path || !path.startsWith("/beta/")) return;
    if (path.startsWith("/beta/artist/")) {
      e.preventDefault();
      select(path.split("/").pop()!);
    }
    if (path === "/beta/brand" || path === "/beta/duel") e.preventDefault();
  }
  return (
    <div
      className={frame.device + " handset"}
      data-side={side}
      style={tint("--tint", color)}
      onClickCapture={navigate}
    >
      <div className={frame.glass + " handsetGlass"}>
        <div className={frame.system}>
          <b>{side === "brand" ? "Brand" : "Artist"}</b>
          <i />
          <svg viewBox="0 0 74 16" fill="currentColor" aria-hidden>
            <path d="M1 14v-3h3v3zm5 0V8h3v6zm5 0V5h3v9zm5 0V2h3v12zM24 5q10-8 20 0l-2 2q-8-6-16 0zm4 4q6-5 12 0l-2 2q-4-3-8 0zm4 3q2-2 4 0l-2 3Z" />
            <rect x="49" y="3" width="21" height="10" rx="3" stroke="currentColor" fill="none" />
            <rect x="51" y="5" width="17" height="6" rx="1" />
          </svg>
        </div>
        <div ref={screen} className="viewport">
          <div className="handsetScreen">{children}</div>
        </div>
        <div className={frame.homeLine} />
      </div>
    </div>
  );
}

function JuryIdeas({ ideas }: { ideas: NonNullable<State["ideas"]> }) {
  const { brief, list, source } = ideas;
  const more = list.length - 3;
  return (
    <section className="jurySlate">
      <header className="pitch">
        <small>{source}</small>
        <blockquote data-size={brief.length > 95 ? "long" : brief.length > 45 ? "medium" : "short"}>
          „{brief}”
        </blockquote>
      </header>
      <ol>
        {list.slice(0, 3).map((item, index) => (
          <li key={index}>
            <span>0{index + 1}</span>
            <div>
              <h2>{item.title}</h2>
              <p>{item.hook}</p>
            </div>
          </li>
        ))}
      </ol>
      {more > 0 && <footer><Mark type="wave" /> +{more} {more >= 20 ? "de " : ""}idei pe telefon</footer>}
    </section>
  );
}

function Briefing({
  selected,
  select,
  idea,
}: {
  selected: string;
  select: (id: string) => void;
  idea: number;
}) {
  const { s } = useShow(),
    c = s.campaign,
    group = lineup(s),
    count = group.filter((a) => a.invite === "acceptata").length;
  const votes = c ? Object.values(c.approvals).filter(Boolean).length : 0;
  const ready = c?.status === "confirmata";
  const casting = !!c && c.status !== "draft",
    right = casting && count < group.length;
  const ideas = s.ideas?.list;
  if (c?.overBudget)
    return (
      <section key="solutions" className="briefing resolving">
        <Solutions c={c} />
      </section>
    );
  if (!c && s.ideas?.custom) {
    const picked = s.ideas.list[idea];
    if (!picked) return <JuryIdeas key={s.ideas.brief} ideas={s.ideas} />;
    return (
      <section key={"selected-" + idea} className="juryChoice enter">
        <small>{picked.format}</small>
        <h1>{picked.title}</h1>
        <p>{picked.hook}</p>
        <div><Arrow /> Brandul alege bugetul</div>
      </section>
    );
  }
  const title = ready
    ? "Confirmată"
    : right
      ? count
        ? "Accept"
        : "Provocarea"
      : casting
        ? "Aprobări"
        : c
          ? euros(c.total)
          : ideas
            ? ideas[idea]
              ? "Bugetul"
              : ideas.length + (ideas.length >= 20 ? " de idei" : " idei")
            : s.brand.joined
              ? "Artiștii"
              : "Intră în FAIMA";
  const line = ready
    ? "Patru aprobări. Începe duelul."
    : right
      ? count + " din " + group.length + " artiști au acceptat."
      : casting
        ? votes + " din 4 aprobări"
        : c
          ? budgetSummary(c)
          : ideas
            ? (ideas[idea]?.title ?? s.brand.name + " alege o campanie.")
            : s.brand.joined
              ? group.length + " artiști. " + group.length + " aplicații."
              : s.brand.name + " își deschide aplicația.";
  const pointRight = right || (!ideas && s.brand.joined);
  return (
    <section className="briefing" key={c ? s.phase+"-"+c.status+"-"+c.version : s.brand.joined ? "ideas" : "join"}>
        <div key={title + line + c?.version} className="direction">
          <h1 className={ready || (c && !casting) ? "green" : ""}>{c && !casting ? <Price /> : title}</h1>
          <div className={frame.line}>
            {!pointRight && <i data-left="" />}
            {line}
            {pointRight && <i />}
          </div>
        </div>
      {!s.brand.joined ? (
        <div className="record">
          <Wave count={90} />
          <Vinyl studio id={selected} />
        </div>
      ) : ideas && !c ? (
        <div className="wall" key={"wall-" + s.ideas?.brief} data-count={ideas.length}>
          {ideas.map((a, i) => (
            <div
              key={i}
              data-chosen={i === idea}
              style={{ animationDelay: i * 0.025 + "s" }}
            >
              {a.title}
            </div>
          ))}
        </div>
      ) : c && !casting ? (
        <div className="costs enter">
          <small>Exemplu</small>
          <div className="pair">
            <span>Buget</span>
            <b>
              <Price field="budget" />
            </b>
          </div>
          <div className="pair">
            <span>Disponibil după costuri</span>
            <b className="green">{euros(c.budget - c.total)}</b>
          </div>
          <div className="pair">
            <span>Înregistrarea {c.track}</span>
            <b>{c.usage === "paid" ? "Reclamă plătită" : "Organic"}</b>
          </div>
        </div>
      ) : casting && !right ? (
        <div className="approverGrid">
          {roleKeys.map((k) => (
            <div key={k} data-ready={c.approvals[k]}>
              <Mark type={c.approvals[k] ? "verified" : "clock"} />
              {roles[k]}
            </div>
          ))}
        </div>
      ) : (
        <div className="lineup" data-count={group.length}>
          {group.map((a, i) => (
            <button
              aria-pressed={a.id === selected}
              key={a.id}
              onClick={() => select(a.id)}
              style={{ ...theme(a.app.theme, a.app.font), animationDelay: i * 0.085 + "s" }}
            >
              <Photo artist={a} />
              <strong>{a.name}</strong>
              {right ? (
                <span>
                  {a.invite === "acceptata" ? (
                    <>
                      <Mark type="check" /> Acceptat
                    </>
                  ) : (
                    "Invitat"
                  )}
                </span>
              ) : (
                <span>#{a.season.rank} în sezon</span>
              )}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

function Race() {
  const { s } = useShow(),
    d = s.duel!;
  const f = events(d)[0];
  return (
    <section className="race" key={d.winner ? "won" : "live"}>
      <div className="pair racehead">
        <div>
          <h1>{d.winner ? "Final" : "Duel"}</h1>
          <small>{simulatedHour(d.hour)} · simulat</small>
        </div>
        {!d.winner && <Time />}
      </div>
      <div className="countdown">
        <i
          style={{
            transform:
              "scaleX(" +
              (d.winner
                ? 1
                : Math.max(
                    0,
                    1 - (d.secondsLeft * 1000) / (Date.parse(d.endsAt) - Date.parse(d.startedAt)),
                  )) +
              ")",
          }}
        />
      </div>
      <div className="pair racekey">
        <small>Continuări · Engagement simulat</small>
        <small>Vizualizări estimate</small>
        <small>Scor</small>
      </div>
      <Board large />
      {f && (
        <div className="comment" key={f.at}>
          <small>
            {f.source}
          </small>
          <div>
            <b>{f.name}</b> {f.text}
          </div>
        </div>
      )}

    </section>
  );
}

const chapters = ["Duel", "Buget", "Contract", "Gala FAIMA", "Venituri", "Sezon", "Pilot"];
function Finale({ page }: { page: number }) {
  const { s } = useShow(),
    m = s.money,
    p = s.projection,
    order = currentOrder(s),
    ep = s.epilogue;
  return (
    <section className="encore enter">
      {page === 1 ? (
        <>
          <small>Unde merg banii · {m.label}</small>
          <h1>{euros(m.total)}</h1>
          <div className="costs">
            {shares(m).map(({ label, percent: rate, value }) => (
              <div className="pair" key={label}>
                <span>
                  {label} · {rate}%
                </span>
                <b>{euros(value)}</b>
              </div>
            ))}
            <div className="pair">
              <span>Plătit de fani</span>
              <b>{euros(m.fansPaid)}</b>
            </div>
          </div>
          <small>{m.note}</small>
        </>
      ) : page === 2 ? (
        <>
          <Mark type={order ? "verified" : "crown"} />
          <h1>{order ? "Comandă nouă" : "Contract nou"}</h1>
          <p>{order ? order.title : s.brand.prize}</p>
          <div className="signature">{order?.artist ?? s.duel?.winner?.name}</div>
        </>
      ) : page === 4 ? (
        <>
          <small>
            {ep.money.title} · {p.label}
          </small>
          <h1>{euros(p.faimaGrossYear)}</h1>
          <p>Brut FAIMA · {p.campaigns} campanii pe an</p>
          <div className="epList">
            {ep.money.streams.slice(1, 4).map((x) => (
              <div key={x.name}>
                {x.name}
                <small>{x.label}</small>
              </div>
            ))}
          </div>
          <p>În medie, {euros(Math.round(p.faimaGrossYear / 365))} pe zi.</p>
        </>
      ) : page === 5 ? (
        <>
          <small>Clasamentul sezonului · simulat</small>
          <h1 className="yr">{ep.season.title}</h1>
          <p>
            {ep.season.rhythm[0].name} · {ep.season.rhythm[0].label}
          </p>
          <Board large season />
        </>
      ) : (
        <>
          <small>{ep.next.title} · Global Records</small>
          <h1>{p.pilot.days} de zile</h1>
          <p>
            {p.pilot.briefs} briefuri · {euros(p.pilot.faimaGross)} brut FAIMA · exemplu
          </p>
          <div className="epList">
            {ep.next.items
              .filter((_, i) => i !== 1)
              .map((x) => (
                <div key={x.name}>
                  {x.name}
                  <small>{x.value}</small>
                </div>
              ))}
          </div>
          <p>{ep.next.ask}</p>
          <Link href="/beta/label">
            Deschide Global Records <Arrow />
          </Link>
        </>
      )}
    </section>
  );
}
function Broadcast({
  reading,
  selected,
  select,
  idea,
}: {
  selected: string;
  select: (id: string) => void;
  idea: number;
  reading: boolean;
}) {
  const { s } = useShow(),
    d = s.duel,
    order = currentOrder(s);
  const { ceremony } = useShow();
  const [manual, go] = useState<{ page: number; ordered: boolean }>();
  const waiting = !!d?.winner && !order && !manual;
  useEffect(() => {
    if (!waiting) return;
    const t = setTimeout(() => go({ page: 1, ordered: false }), 7500);
    return () => clearTimeout(t);
  }, [waiting]);
  const page = ceremony.active ? 3 : !d?.winner ? 0 : manual?.ordered === !!order ? manual.page : order ? 2 : 0;
  function change(next: number) {
    if (next === 3) { if (!ceremony.active) void ceremony.move(0); return; }
    if (ceremony.active) void ceremony.move(-1);
    go({ page: next, ordered: !!order });
  }
  return (
    <div className="core">
      <div className={frame.bridge}>
        <span>Brand</span>
        <i />
        <span className={frame.wordmark}>
          <Mark type="wave" />
          FAIMA
        </span>
        <i />
        <span>Artist</span>
      </div>
      {ceremony.active ? <Ceremony /> : reading ? (
        <Reading />
      ) : !d ? (
        <Briefing selected={selected} select={select} idea={idea} />
      ) : page === 0 ? (
        <Race />
      ) : (
        <Finale key={page} page={page} />
      )}
      {d?.winner ? (
        <nav className="chapters">
          {chapters.map((item, i) => (
            <button key={item} aria-pressed={i === page} onClick={() => change(i)}>
              {item}
            </button>
          ))}
        </nav>
      ) : (
        <div className="timeline">
          {Object.entries(phases).map(([id, label], i) => (
            <span key={id} data-active={id === s.phase} data-past={i < Object.keys(phases).indexOf(s.phase)}>
              {label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Duel() {
  const { s, readingBrief, ceremony } = useShow(),
    group = lineup(s),
    d = s.duel,
    winner = d?.winner,
    order = currentOrder(s);
  const cue = useCue(s);
  const reading = !s.campaign && (readingBrief || cue === "reading");
  const [open, show] = useState(false);
  const gallery = open && d?.status !== "live";
  const [manual, pick] = useState<{ id: string; cue: string; rev: number }>();
  const select = (id: string) => pick({ id, cue, rev: s.rev });
  const requested = cue.replace(/^(story|card)-/, "");
  const grand = ceremony.revealed && ceremony.current?.id === "artist" && !!ceremony.current.winner;
  const laureate = ceremony.revealed && ceremony.current?.id !== "brand" && ceremony.current?.winner;
  const active =
    (laureate ? lookup(s, laureate.id) : undefined) ??
    group.find((a) => a.id === (manual?.cue === cue && manual.rev === s.rev ? manual.id : requested)) ??
    group.find((a) => a.id === winner?.id) ??
    group[0];
  if(ceremony.active && !ceremony.current) return <GalaClosing/>;
  const idea = cue.startsWith("idea-") ? Number(cue.slice(5)) : -1;
  return (
    <div
      className="theatre"
      style={{
        ...tint("--signal", s.brand.color),
        ...tint("--artist", active.app.theme.primary),
        ...tint("--tone", d ? "#ffd37b" : s.phase === "aprobari" ? "#78eac2" : "#ff5962"),
      }}
    >
      {!ceremony.active && s.brand.joined && !s.ideas && !s.campaign && <BrandArrival />}
      <div className="rig" aria-hidden>
        <i />
        <i />
      </div>
      <header inert={grand} className="onair pair">
        <Link className="word" href="/beta">
          <Mark type="wave" /> FAIMA
        </Link>
        <span className="episode">
          {s.brand.name} <i /> {s.campaign?.idea.title ?? "Campionatul artiștilor"}
        </span>
        {!d && !gallery && <button className="galleryToggle gPre" disabled={ceremony.pending} onClick={() => ceremony.move(ceremony.active ? -1 : 0)}>
          {ceremony.active ? "Închide Gala" : "Gala FAIMA"}
        </button>}
        <button
          className="galleryToggle"
          disabled={d?.status === "live"}
          aria-expanded={gallery}
          onClick={() => show(!gallery)}
        >
          {gallery ? "Înapoi la scenă" : "Campanii"}
        </button>
        <Link href="/beta/label">
          Global Records <Arrow />
        </Link>
      </header>
      {gallery && <CampaignGrid onSelect={() => show(false)} />}
      <div className="trio" inert={grand} style={gallery ? { display: "none" } : undefined}>
        <Device side="brand" color={s.brand.color} select={select}>
          <Brand key={idea + "-" + s.phase} initial={idea} receiving={cue === "reading"} />
        </Device>
        <Broadcast
          reading={reading}
          key={d?.startedAt ?? "before"}
          selected={active.id}
          select={select}
          idea={idea}
        />
        <Device side="artist" color={active.app.theme.primary} select={select}>
          <Artist key={active.id + cue + s.phase} id={active.id} scene={cue} />
        </Device>
      </div>
      {!grand && <Guide gallery={gallery} openGallery={() => show(true)} />}
      <footer className="pair credits">
        <span>Scenariu demonstrativ · fără acord comercial atribuit · Vizual AI</span>
        {winner && !ceremony.active ? (
          <div className="platform">
            <b>
              {s.orders.length} {s.orders.length === 1 ? "comandă" : "comenzi"}
            </b>{" "}
            · {s.money.platform.campaigns} {s.money.platform.campaigns === 1 ? "campanie" : "campanii"} ·{" "}
            {euros(s.money.platform.faimaGross)} brut FAIMA · exemplu
          </div>
        ) : (
          <span>{ceremony.active ? "Gala FAIMA · Sezon simulat" : d ? "Continuări pe platforme · simulat" : "Global Records · Sezon simulat"}</span>
        )}
      </footer>
      {winner && !order && <Spotlight key={d.startedAt} />}
      {ceremony.revealed && ceremony.current?.winner && (
        <Spotlight key={"award-" + ceremony.current.id} gala />
      )}
    </div>
  );
}
