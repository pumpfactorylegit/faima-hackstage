"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { SeasonRow } from "@/lib/demo";
import { appFont } from "@/lib/fonts";
import { fmt as compact, readScript, NumberRoll, useLiveDemo, useRace, type Script } from "@/components/app/DemoData";
import { Entrance } from "@/components/app/Entrance";
import { ShareCard } from "./ShareCard";
import type { OfferStatus } from "@/components/app/useOfferPlayback";
import { Award, Icon, Ribbons, Sound } from "./Artwork";
import s from "./Phone.module.css";

export interface ArtistPhoneProps {
  artistId: string;
  status: OfferStatus;
  onAccept: () => void;
  pressed: boolean;
}

/** Un singur flux pentru ecranul montat. Păstrăm ultima ofertă la pierderea rețelei. */
function useScript(status?: OfferStatus) {
  const [data, setData] = useState<Script | null>(null);
  const [offline, setOffline] = useState(false);
  const [sending, setSending] = useState(false);
  const action = useRef<AbortController | null>(null);
  const polling = useRef<AbortController | null>(null);

  useEffect(() => {
    let active = true;
    const poll = async () => {
      if (polling.current || action.current) return;
      const controller = new AbortController();
      polling.current = controller;
      const deadline = window.setTimeout(() => controller.abort(), 6500);
      try {
        const d = await readScript(controller.signal);
        if (active && !action.current && !controller.signal.aborted) {
          setData(d);
          setOffline(false);
        }
      } catch {
        if (active && !action.current && polling.current === controller) setOffline(true);
      } finally {
        window.clearTimeout(deadline);
        if (polling.current === controller) polling.current = null;
      }
    };
    void poll();
    const timer = window.setInterval(poll, 1000);
    document.addEventListener("visibilitychange", poll);
    window.addEventListener("online", poll);
    return () => {
      active = false;
      polling.current?.abort();
      polling.current = null;
      action.current?.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", poll);
      window.removeEventListener("online", poll);
    };
  }, [status]);

  // Pe telefonul fizic mergem la pasul exact, fără un „următorul” în plus
  // dacă prezentatorul a apăsat și el butonul.
  async function accept() {
    if (!data || offline || action.current || data.steps[data.current].id !== "oferta") return;
    const controller = new AbortController();
    action.current = controller;
    polling.current?.abort();
    polling.current = null;
    setSending(true);
    const deadline = window.setTimeout(() => controller.abort(), 5000);
    try {
      const current = await readScript(controller.signal);
      const next = current.current + 1;
      const canAccept = current.steps[current.current].id === "oferta" && current.steps[next]?.id === "accepta";
      const result = canAccept ? await readScript(controller.signal, {to:next}) : current;
      if (!controller.signal.aborted) setData(result);
    } catch {
      setOffline(true);
    } finally {
      clearTimeout(deadline);
      action.current = null;
      setSending(false);
    }
  }
  return { data, offline, sending, accept };
}

function Wait({ lost }: { lost: boolean }) {
  return <div className={s.loading} role="status"><Sound /><strong>{lost ? "Reconectare la FAIMA…" : "Se încarcă sezonul…"}</strong></div>;
}

function Cover({ artist, image, mode, lost, app }: { app: Script['artistApps'][string]; artist: SeasonRow; image?: string | null; mode: string; lost: boolean }) {
  const [failed, setFailed] = useState("");
  const initials = artist.name.split(" ").map(w => w[0]).join("").slice(0, 2);
  return (
    <header className={s.cover}>
      {image && failed !== image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} width={480} height={360} alt={artist.name + " · coperta clipului oficial"} referrerPolicy="no-referrer" onError={() => setFailed(image)} />
      ) : <div className={s.noImage} aria-hidden>{initials}</div>}
      <div className={s.brandLine}>
        <b>{app.headline}</b>
        <span className={s.sim}>{lost ? "Simulat · Reconectare" : "Simulat · " + app.source}</span>
      </div>
      <div className={s.identity}>
        <div className={s.name}>{artist.name}</div>
        {mode === "profile" && <div className={s.rankTag}><small>Locul</small><b>{artist.rank}</b></div>}
      </div>
    </header>
  );
}

function Stats({ artist }: { artist: SeasonRow }) {
  return <div className={s.stats}>
    <div><Icon name="star" /><b><NumberRoll value={artist.points}/></b><span>puncte</span></div>
    <div><Icon name="fire" /><b>{artist.streakDays}</b><span>zile la rând</span></div>
    <div><Icon name="sheet" /><b>{artist.contractsWon}</b><span>{artist.contractsWon === 1 ? "contract" : "contracte"}</span></div>
  </div>;
}

function Shelf({ data, final = false }: { data: Script; final?: boolean }) {
  const { total, day, trophies } = data.season;
  return <section className={s.shelf} data-final={final}>
    <div className={s.split}>
      <strong>{final ? "Ne vedem la Gala FAIMA" : "Gala FAIMA"}</strong>
      <span>{total > day ? (total - day) + " de zile" : "Astăzi"}</span>
    </div>
    <div className={s.awards}>
      {trophies.map((label, i) => <div key={label} title={label}>
        <Award index={i} />
        <span>{final ? label : label.split(" ")[0]}</span>
      </div>)}
    </div>
    {final && <p>Trofeele se acordă la finalul sezonului.</p>}
  </section>;
}

function Profile({ artist, data }: { artist: SeasonRow; data: Script }) {
  return <div className={s.profile}>
    <div className={s.split}><strong>Locul {artist.rank} în sezon</strong><span>Ziua {data.season.day} / {data.season.total}</span></div>
    <Stats artist={artist} />
    <div className={s.badge}>
      <Icon name="medal" />
      <div><b>{artist.badges.at(-1)}</b>
        <p>Insignă de sezon</p></div>
    </div>
    <Shelf data={data} />
  </div>;
}

function Invite({ data, artist, accepted, confirmed, onAccept, pressed, blocked, lost }: {
  data: Script; artist: SeasonRow; accepted: boolean; confirmed: boolean; onAccept: () => void; pressed: boolean; blocked: boolean; lost: boolean;
}) {
  const message = data.steps.find(step => step.id === "oferta")?.type?.text ?? "";
  const parts = message.split(/\.\s+/);
  const title = parts[0];
  const hook = parts[1] ?? "";
  const terms = parts.slice(2).join(". ").replace(/\.$/, "");
  const brand = data.brandProfile;
  return <div className={s.invite} style={{ "--sponsor": brand.color } as CSSProperties}>
    <div className={s.ticket}>
      <div className={s.storyLine}><b className={s.artistText}>{artist.name}</b><span className={s.sim}>{lost ? "Simulat · Reconectare" : "Simulat"}</span></div>
      <div className={s.ticketTop}><strong role="img" aria-label={brand.name} style={{maskImage:"url("+brand.logo+")"}}/><span>PROVOCARE</span></div>
      <h3>{title}</h3>
      <p>{hook}</p>
      <Sound />
    </div>
    <div className={s.terms}><Icon name="sheet" /><div><small>Condiții de utilizare</small><p>{terms}</p></div></div>
    {!accepted ? (
      <button className={s.accept} type="button" disabled={blocked} data-pressed={pressed} data-demo-press="Accept" onClick={onAccept}>
        <Icon name="check" /> Accept
      </button>
    ) : (
      <div key={confirmed ? "confirmed" : "accepted"} className={s.decision} role="status">
        <strong className={s.stamp}><Icon name="check" />{confirmed ? "Confirmată" : "ACCEPTAT"}</strong>
        <div className={s.reward}><Icon name={confirmed ? "wave" : "medal"} />
          <span>{confirmed ? "Campania e confirmată. Intri în duel." : "Insignă nouă · " + (artist.badges[1] ?? brand.name)}</span>
        </div>
      </div>
    )}
  </div>;
}

// Aceeași cadență ca în DuelRace. Folosim timpul scurs, inclusiv după suspendarea unei file.
function Race({ artist, data }: { artist: SeasonRow; data: Script }) {
  const { frames, feed } = data.duel;
  const last = frames.length - 1;
  const live = useLiveDemo();
  const local = useRace(!live,last);
  const index = live?.frame ?? local;
  const frame = frames[Math.min(index, last)];
  const current = frame.rows.find(r => r.id === artist.id);
  if (!current) return <Wait lost />;
  const finished = index >= last;
  const won = finished && current.rank === 1;
  const event = feed[frame.eventIndex];
  const voice = data.artistApps[event?.artistId ?? artist.id];
  const track = frames.map((f, j) => {
    const rank = f.rows.find(r => r.id === artist.id)?.rank ?? 4;
    return { x: 8 + (j / Math.max(1, last)) * 284, y: 7 + (rank - 1) * 12 };
  }).slice(0, index + 1);
  const end = track[track.length - 1];
  return <div className={s.race} data-won={won}>
    <div className={s.split}><strong>{finished ? "Duel încheiat" : "Duel în curs"}</strong><span>{frame.at ? frame.at + " / 48 h" : (index + 1) + " / " + frames.length}</span></div>
    <div className={s.raceHero}>
      <div className={s.position} key={current.rank}><span>Locul</span><b>{current.rank}</b></div>
      <div className={s.viewCount}>
        {won && <div className={s.crown}><Icon name="crown" />{artist.delta ? "+" + artist.delta + " puncte" : "Victorie"}</div>}
        <b><NumberRoll value={current.score}/></b>
        <span>puncte FAIMA · simulat</span>
      </div>
      {won && <Ribbons />}
    </div>
    <svg className={s.track} viewBox="0 0 300 52" role="img" aria-label={"Evoluția locului în duel, poziția " + current.rank}>
      {[7,19,31,43].map(y => <path key={y} d={"M8 " + y + " H292"} stroke="currentColor" opacity=".18" strokeDasharray="3 4" />)}
      <polyline points={track.map(p => p.x + "," + p.y).join(" ")} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <circle cx={end.x} cy={end.y} r="7" fill="currentColor" opacity=".3" /><circle cx={end.x} cy={end.y} r="4" fill="currentColor" />
    </svg>
    <div className={s.raceStats}>
      {current.engagement != null && <span><b>{compact(current.engagement)}%</b> interacțiuni</span>}
      {current.continuations != null && <span><b>{compact(current.continuations)}</b> continuări</span>}
    </div>
    <div className={s.event} key={frame.at}>
      {finished ? <><b>{won ? "Ai câștigat duelul" : "Rezultatul tău"}</b><p>Locul {artist.rank} în sezon · {compact(artist.points)} de puncte</p></> :
        <><b style={{...appFont(voice.id),color:voice.theme.primary,fontStyle:voice.id==="lia"?"italic":"normal"}}>{event?.name ?? artist.name}</b><p>{event?.text ?? "Duel în desfășurare"}</p></>}
    </div>
  </div>;
}

function Closing({ artist, data }: { artist: SeasonRow; data: Script }) {
  const winner = data.duel.frames.at(-1)?.rows.some(row => row.id === artist.id && row.rank === 1);
  return <div className={s.closing}>
    <div className={s.split}><strong>Locul {artist.rank} în sezon</strong>{artist.delta > 0 && <span>+{artist.delta} puncte</span>}</div>
    <Stats artist={artist} />
    {winner ? (
      <section className={s.contract}>
        <Ribbons /><Icon name="crown" />
        <strong className={s.stamp}>CONTRACT NOU</strong>
        <b>{data.brandProfile.name} · +1 contract</b>
        <p>{artist.badges[artist.badges.length - 1]}</p>
      </section>
    ) : <Shelf data={data} />}
  </div>;
}

type FaceProps = { data: Script; artistId: string; lost: boolean; pressed: boolean; onAccept: () => void; blocked?: boolean };

function Face({ data, artistId, lost, onAccept, pressed, blocked }: FaceProps) {
  const stage = data.steps[data.current].id;
  const accepted = stage === "accepta" || stage === "aprobarea";
  if (stage === "banii" || stage === "bani-zilnic") return null;
  const row = data.season.rows.find(item => item.id === artistId);
  if (!row) return <Wait lost />;
  const artist = { ...row, name: data.cast[artistId]?.name ?? row.name };
  const app=data.artistApps[artist.id];
  const theme = {"--primary":app.theme.primary,"--accent":app.theme.accent,"--surface":app.theme.surface,
    "--artist":appFont(artist.id).fontFamily,"--artist-style":artist.id==="lia"?"italic":"normal"} as CSSProperties;
  if (stage === "gala" || stage === "urmeaza") return <section className={s.phone} style={theme} data-step={stage} aria-label="Aplicația artistului, simulare">
    <ShareCard data={data} artist={artist} />
  </section>;
  const mode = stage === "duelul" ? "race" : stage === "revine" ? "closing" :
    ["oferta","accepta","aprobarea"].includes(stage) ? "invite" : "profile";
  return <section className={s.phone} style={theme} data-mode={mode} data-step={stage} aria-label="Aplicația artistului, simulare">
    {stage==="oferta"&&<div aria-hidden="true" className={s.inbox}>
      <Cover app={app} artist={artist} image={data.cast[artist.id]?.thumbnail ?? artist.thumbnail} mode="profile" lost={lost}/>
      <div className={s.body}><Profile artist={artist} data={data}/></div>
      <div className={s.notification}><b>FAIMA.</b><span>{data.brand} ți-a trimis o provocare</span></div>
    </div>}
    {mode === "profile" && <Entrance app={app} compact play={false}/>}
    {mode !== "invite" && <Cover app={app} artist={artist} image={data.cast[artist.id]?.thumbnail ?? artist.thumbnail} mode={mode} lost={lost} />}
    <div key={mode} className={s.body}>
      {mode === "profile" && <Profile artist={artist} data={data} />}
      {mode === "invite" && <Invite data={data} artist={artist} lost={lost} accepted={accepted} confirmed={stage === "aprobarea"} onAccept={onAccept} pressed={pressed} blocked={!!blocked || lost} />}
      {mode === "race" && <Race artist={artist} data={data} />}
      {mode === "closing" && <Closing key={stage} artist={artist} data={data} />}
    </div>
  </section>;
}

/** Pentru fereastra din dreapta. Accept rămâne sub controlul prezentatorului. */
export function ArtistPhone({ artistId, status, onAccept, pressed }: ArtistPhoneProps) {
  const live=useLiveDemo();
  if (live) return <Face data={live.data} artistId={artistId} lost={live.lost} onAccept={onAccept} pressed={pressed}/>;
  return <RemotePhone artistId={artistId} status={status} onAccept={onAccept} pressed={pressed}/>;
}

function RemotePhone({artistId,status,onAccept,pressed}:ArtistPhoneProps) {
  const {data,offline}=useScript(status);
  if (!data) return <Wait lost={offline}/>;
  return <Face data={data} artistId={artistId} lost={offline} onAccept={onAccept} pressed={pressed}/>;
}

/** Telefon independent. Același conținut, fără antetul consolei. */
export function ArtistDemo() {
  const { data, offline, sending, accept } = useScript();
  if (!data) return <div className={s.full}><Wait lost={offline} /></div>;
  return <div className={s.full}>
    <Face data={data} artistId="mara" lost={offline} onAccept={accept} pressed={sending} blocked={sending} />
  </div>;
}
