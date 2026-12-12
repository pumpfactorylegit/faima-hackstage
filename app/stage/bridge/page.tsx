"use client";
// Ecranul de scenă „Podul de azi”: România ↔ Italia, releul live, „Ziua X din 365”, Radarul real.
// Taste de demo: 1 = +3 contribuții RO→IT, 2 = +3 IT→RO, R = resetare. ← → schimbă ecranul.
import { useEffect } from "react";
import { useStage } from "@/components/stage/StageData";
import { fmt } from "@/lib/logic";
import type { Direction, FaimaState, Launch, TeamSlot } from "@/lib/types";
import { RelayDeck } from "@/components/stage/RelayDeck";
import { Tag } from "@/components/stage/Tag";
import "./bridge.css";

const ROLE: Record<TeamSlot["slot"], string> = {
  artist_ro: "artist",
  streamer_ro: "streamer",
  youtuber_ro: "youtuber",
  partner_it: "creator",
};

/** Rezervă pentru date vechi, fără `days`: citește zilele din notă („5 zile pe an”, „74 de zile”, „în fiecare zi”). */
function anchorDays(note: string, total: number): number | null {
  if (/fiecare zi/i.test(note)) return total;
  const m = note.match(/\d+/);
  return m ? Math.min(total, Number(m[0])) : null;
}

const hhmm = (iso: string) => new Date(iso).toLocaleTimeString("ro-RO", { hour: "2-digit", minute: "2-digit" });

function Pier({ state, launch, side, country, verb, slots }: { state: FaimaState; launch: Launch; side: "left" | "right"; country: string; verb: string; slots: TeamSlot["slot"][] }) {
  return (
    <div className="st-card br-pier" data-side={side}>
      <h2 className="st-display">{country}</h2>
      <p className="br-pier-verb">{verb}</p>
      <ul className="br-people">
        {slots.map((slot) => {
          const id = launch.team.find((s) => s.slot === slot)?.talentId;
          const talent = state.talents.find((t) => t.id === id);
          return (
            <li key={slot} data-missing={!talent}>
              {talent?.name ?? "lipsește"}
              <span>{ROLE[slot]}</span>
            </li>
          );
        })}
      </ul>
      <Tag kind="fictiv">{slots.length > 1 ? "talente fictive" : "partener local, fictiv"}</Tag>
    </div>
  );
}

export default function Bridge() {
  const { state, error, post } = useStage();
  const launch = state?.launches[0];
  const launchId = launch?.id;

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!launchId || e.metaKey || e.ctrlKey || e.altKey) return;
      const dir: Direction | null = e.key === "1" ? "RO_IT" : e.key === "2" ? "IT_RO" : null;
      if (dir) post("/api/demo/boost", { launchId, direction: dir, count: 3 });
      if (e.key.toLowerCase() === "r") post("/api/reset");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [launchId, post]);

  if (!state || !launch) return <div className="br-loading">{error ?? "Se încarcă…"}</div>;

  const { season, radar } = state;
  const anchors = season.anchors.map((a) => ({ ...a, days: a.days ?? anchorDays(a.note, season.total) }));
  const top = radar?.entries.slice(0, 4) ?? [];
  // Titlurile lungi („Brand de băuturi (fictiv): pornește în România, apoi Spania”) au nevoie de două rânduri,
  // deci atunci încap doar două zile.
  const long = season.upcoming.slice(0, 3).some((u) => u.title.length > 30);
  const upcoming = season.upcoming.slice(0, long ? 2 : 3);

  return (
    <div className="br">
      <section className="br-head">
        <div>
          <div className="st-label">Lansarea de azi · {season.today.title}</div>
          <h1 className="st-display br-title">Podul de azi</h1>
          <p className="br-sub">
            {launch.title}
            <span className="st-muted">· brand fictiv</span>
            <Tag kind={launch.provenance} />
            {error && <span className="br-offline">· {error}</span>}
          </p>
        </div>
        <div className="br-day">
          <div className="st-label">Sezonul 1</div>
          <div className="st-display br-day-num">
            Ziua {season.day}
            <small>din {season.total}</small>
          </div>
          <p className="st-muted">în fiecare zi, o lansare între țări</p>
        </div>
      </section>

      <section className="br-hero">
        <Pier state={state} launch={launch} side="left" country="România" verb="începe provocarea" slots={["artist_ro", "streamer_ro", "youtuber_ro"]} />
        <RelayDeck relay={launch.relay} />
        <Pier state={state} launch={launch} side="right" country="Italia" verb="continuă și întoarce provocarea" slots={["partner_it"]} />
      </section>

      <section className="br-foot">
        <div className="st-card">
          <div className="br-card-head">
            <span className="st-label">Zile pe an · ce urmează în sezon</span>
            <Tag kind="simulat">calendar simulat</Tag>
          </div>
          <div className="br-season">
            <div className="br-year">
              {anchors
                .filter((a) => a.days !== null)
                .map((a) => {
                  const full = a.days === season.total;
                  return (
                    <div key={a.label} className="br-year-row" data-full={full}>
                      <span className="br-year-name">{a.label}</span>
                      <div className="br-year-track">
                        <div className="br-year-bar" style={full ? undefined : { width: `${((a.days ?? 0) / season.total) * 100}%` }}>
                          {full && <span className="br-year-note">{a.note}</span>}
                          {full && <i className="br-year-today" style={{ left: `${((season.day - 0.5) / season.total) * 100}%` }} />}
                        </div>
                        {!full && <span className="br-year-note">{a.note}</span>}
                      </div>
                    </div>
                  );
                })}
              {anchors
                .filter((a) => a.days === null)
                .map((a) => (
                  <div key={a.label} className="br-year-extra">
                    <i />
                    <span>
                      <b>{a.label}</b> · {a.note}
                    </span>
                  </div>
                ))}
            </div>
            <ul className="br-next" data-long={long}>
              {upcoming.map((u) => (
                <li key={u.day}>
                  <span className="br-next-day">Ziua {u.day}</span>
                  <span className="br-next-title">{u.title}</span>
                  <span className="br-next-note">{u.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="st-card">
          <div className="br-card-head">
            <span className="st-label">Radarul · vizualizări pe oră</span>
            <Tag kind="observat" />
          </div>
          {radar ? (
            <>
              <div className="br-radar-rows">
                {top.map((e) => (
                  <div key={e.videoId} className="br-radar-row">
                    <span>{e.artist}</span>
                    <span className="st-mono">≈{fmt(e.viewsPerHour)}</span>
                  </div>
                ))}
              </div>
              <p className="br-radar-foot">
                Selecție: primii {top.length} artiști Global după ritm, din {radar.channels} canale. {radar.readings} citiri, {hhmm(radar.from)}–{hhmm(radar.to)}.
              </p>
            </>
          ) : (
            <p className="st-muted">Radarul nu are încă date.</p>
          )}
        </div>
      </section>
    </div>
  );
}
