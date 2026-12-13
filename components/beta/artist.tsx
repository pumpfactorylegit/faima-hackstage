"use client";
import { Photo } from "./ui";
import type { Award } from "./ceremony";
import { cue } from "./preview";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useShow, type Talent } from "./session";
import { lookup, artistScene, lineup, currentOrder } from "./identity";
import {
  Burst,
  Vinyl,
  Art,
  Top,
  Logo,
  Arrow,
  Mark,
  Reveal,
  theme,
  Board,
  Platforms,
  Time,
  simulatedHour,
  TermsLine,
  n,
  Wave,
  appFont,
} from "./ui";

function Share({ artist: a, award, back }: { artist: Talent; award?: Award; back: () => void }) {
  const { s } = useShow();
  const [error, warn] = useState(false);
  const [working, wait] = useState(false);
  const preview = useRef<HTMLDivElement>(null);
  const won = !!award || s.duel?.winner?.id === a.id;
  const title = award?.title ?? (won ? "Contract nou" : "Gala FAIMA");
  const line = award ? "Trofeu · Gala FAIMA" : "Locul " + a.season.rank + " în sezon · " + n(a.season.points) + " pct.";
  const { hashtag: tag, title: cardTitle, line: cardLine } = a.app.shareCard;
  const caption =
    award?.why ?? (cardLine.includes("Coca-Cola") || cardTitle.startsWith("Locul 1") ? a.app.headline : cardLine);
  async function share(save = false) {
    wait(true);
    warn(false);
    try {
      const image = preview.current!.querySelector("img")!;
      await Promise.all([image.decode(), document.fonts.ready]);
      const canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1920;
      const ctx = canvas.getContext("2d")!;
      const { primary, surface } = award ? { primary: "#ffda8b", surface: "#100d14" } : a.app.theme;
      ctx.fillStyle = surface;
      ctx.fillRect(0, 0, 1080, 1920);
      const scene = award ? "gala" : artistScene(a.id);
      const slice = award || scene === "mara" ? image.naturalWidth : image.naturalWidth / 3;
      const center = award ? image.naturalWidth * .76 : ({ mara: 0.5, elia: 0.5, vlad: 1.5, lia: 2.5 }[scene] ?? 0.5) * slice;
      const width = Math.min(slice, (image.naturalHeight * 1080) / 1550);
      ctx.drawImage(image, center - width / 2, 0, width, (width * 1550) / 1080, 0, 0, 1080, 1550);
      const grad = ctx.createLinearGradient(0, 0, 0, 1550);
      grad.addColorStop(0, surface);
      grad.addColorStop(0.35, "transparent");
      grad.addColorStop(1, surface);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1080, 1550);
      const write = (text: string, y: number, font: string, color = "white") => {
        ctx.fillStyle = color;
        ctx.font = font;
        ctx.fillText(text, 72, y, 936);
      };
      const display = getComputedStyle(preview.current!).getPropertyValue("--title");
      write("FAIMA", 176, "112px " + display);
      write(title.toUpperCase(), 1070, "136px " + display, primary);
      write(a.name, 1290, "136px " + appFont(a.app.font).fontFamily);
      write(line, 1430, "bold 58px Arial");
      if (award) {
        ctx.font = "42px Arial";
        let line = "", y = 1510;
        for (const word of caption.split(" ")) {
          if (ctx.measureText(line + word).width > 936) {
            write(line.trim(), y, ctx.font);
            line = ""; y += 52;
          }
          line += word + " ";
        }
        write(line.trim(), y, ctx.font);
      } else write(caption, 1530, "42px Arial");
      write(award ? "#GalaFAIMA" : tag, award ? 1700 : 1650, "74px " + display, primary);
      write("Sezon simulat · Vizual AI", 1760, "38px Arial");
      write("Scenariu demonstrativ · fără acord comercial atribuit", 1820, "38px Arial");
      const blob = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject())),
      );
      const file = new File([blob], "FAIMA-" + a.id + (award ? "-" + award.id : "") + ".png", { type: "image/png" });
      if (!save && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: "FAIMA · " + a.name + " · " + title });
      } else {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(file);
        link.download = file.name;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      }
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError")) warn(true);
    } finally {
      wait(false);
    }
  }
  return (
    <Reveal>
      <div className="story" data-trophy={!!award} ref={preview}>
        <Art scene={award ? "gala" : a.id} />
        <small>{award ? "#GalaFAIMA" : tag} · Vizual AI</small>
        <Mark type={won ? "crown" : "wave"} />
        <h1>{title}</h1>
        <h2>{a.name}</h2>
        <p>{line}</p>
        <p>{caption}</p>
        <small>Sezon simulat</small>
      </div>
      <button className="cta" disabled={working} onClick={() => share()}>
        {working ? "Se pregătește cardul…" : "Distribuie cardul"} <Arrow />
      </button>
      <button className="quiet" disabled={working} onClick={() => share(true)}>
        Salvează PNG · 1080 × 1920
      </button>
      {error && <p role="alert">Cardul nu s-a putut salva. Încearcă din nou.</p>}
      <button className="quiet" onClick={back}>Înapoi la sezon</button>
      <h3>Clasamentul sezonului</h3>
      <Board season focus={a.id} />
    </Reveal>
  );
}
/** Ce are de făcut artistul, pas cu pas (Fable, alfa): apare în ofertă, după acceptare și în duel.
 *  Totul vine din campania brandului: ideea, formatul, folosirea, înregistrarea, premiul. */
function Todo({ a, compact }: { a: Talent; compact?: boolean }) {
  const { s } = useShow();
  const c = s.campaign;
  if (!c) return null;
  const d = s.duel;
  const accepted = a.invite === "acceptata";
  const signed = Object.values(c.approvals).filter(Boolean).length;
  const live = !!d && !d.winner;
  const over = !!d?.winner;
  const status = !accepted
    ? "Oferta e la tine. Vezi ce ai de făcut și acceptă."
    : live
      ? "Duelul e live. Postează și cheamă-ți fanii."
      : c.status === "confirmata"
        ? "Campanie confirmată. Filmează acum: duelul pornește când dă brandul startul."
        : "Ai acceptat. Aprobări: " + signed + " din 4. Între timp, pregătește clipul.";
  const steps = [
    { done: accepted, now: !accepted, title: "Accepți provocarea", text: s.brand.name + " · „" + c.idea.title + "”" },
    { done: live || over, now: accepted && !d, title: "Filmezi clipul", text: c.idea.hook + " Propunere pentru tine: " + a.app.challengeSpin + "." },
    { done: over, now: live, title: "Postezi pe TikTok, Instagram și YouTube", text: c.idea.format + ". " + (c.usage === "paid" ? "Brandul folosește clipul și în reclamă plătită" : "Postare organică, fără reclamă plătită") + " · înregistrarea " + c.track + "." },
    { done: over, now: live, title: "Îți chemi fanii să continue", text: "Duelul ține 48 de ore. Contează vizualizările, continuările fanilor și engagement-ul." },
    { done: false, now: over, title: "Dacă ieși primul", text: s.brand.prize.charAt(0).toUpperCase() + s.brand.prize.slice(1) + " și puncte în sezon, spre Gala FAIMA." },
  ];
  return (
    <div className="todo enter" data-compact={!!compact}>
      <small>Ce ai de făcut</small>
      <p className="todoNow">{status}</p>
      <ol>
        {steps.map((x, i) => (compact && !x.now ? null : (
          <li key={x.title} data-done={x.done} data-now={x.now}>
            <b>{x.done ? "✓" : i + 1}</b>
            <div><strong>{x.title}</strong><span>{x.text}</span></div>
          </li>
        )))}
      </ol>
    </div>
  );
}
function Cover({ artist: a }: { artist: Talent }) {
  const [state, set] = useState<"loading" | "ready" | "fallback">(a.thumbnail ? "loading" : "fallback");
  return (
    <div className="portrait album" data-artist={a.id} data-cover={state}>
      {state !== "ready" && (
        <>
          <Vinyl id={a.id} />
          <Art scene={a.id} />
        </>
      )}
      {a.thumbnail && state !== "fallback" && (
        <div className="official">
          <Image
            alt={a.name + " · clip oficial YouTube"}
            src={a.thumbnail}
            unoptimized
            fill
            decoding="async"
            loading="eager"
            referrerPolicy="no-referrer"
            onLoad={() => set("ready")}
            onError={() => set("fallback")}
          />
        </div>
      )}
      <small>{a.app.headline}</small>
      <span className="albumSource">{a.app.source}</span>
      <h1>{a.name}</h1>
      <small>
        {a.app.vibe.join(" · ")} · {state === "ready" ? "Clip oficial YouTube" : "Vizual AI"}
      </small>
    </div>
  );
}
function Profile({ a, scene }: { a: Talent; scene?: string }) {
  const { s, busy, act, ceremony } = useShow();
  const [selected, select] = useState("");
  const [open, show] = useState(scene === "story-" + a.id);
  const [card, share] = useState(scene === "card-" + a.id);
  const c = s.campaign,
    d = s.duel,
    season = a.season;
  const rank = d?.rows.find((r) => r.id === a.id)?.rank;
  const active = s.artists.some((x) => x.id === a.id) && !!c;
  const medals = s.gala.awards.filter(t => t.id !== "brand" && t.winner?.id === a.id);
  const picked = medals.find(t => t.id === selected);
  const live = ceremony.revealed && ceremony.current?.id !== "brand" && ceremony.current?.winner?.id === a.id ? ceremony.current : undefined;
  // Fable, alfa: când brandul trimite oferta, telefonul artistului vibrează și o deschide singur, fără nicio atingere.
  const invite = useRef(a.invite);
  useEffect(() => {
    const arrived = invite.current !== "trimisa" && a.invite === "trimisa" && !!c;
    invite.current = a.invite;
    if (!arrived) return;
    try { navigator.vibrate?.([140, 70, 140]); } catch { /* fără vibrație pe acest telefon */ }
    requestAnimationFrame(() => { show(true); cue(s, "story-" + a.id); });
  }, [a.invite, a.id, c, s]);
  if (picked) return <Share artist={a} award={picked} back={() => select("")} />;
  if (live) return <Reveal>
    <div className="gReceived" role="status">
      <Art scene="gala" /><Burst />
      <small>Gala FAIMA · Sezon simulat</small>
      <Photo artist={a} />
      <h1>{live.title}</h1>
      <h2>{a.name}</h2><p>{live.why}</p>
    </div>
    <button className="cta" onClick={() => select(live.id)}>Vezi cardul trofeului <Arrow /></button>
  </Reveal>;
  if (active && d?.winner && card) return <Share artist={a} back={() => {share(false); cue(s, "off");}} />;
  const trophies = !ceremony.active && !!s.duel?.winner && s.orders.length > 0 && medals.length > 0 && (
    <div className="gCollection">
      <small>Trofeele tale · Gala FAIMA · Simulat</small>
      {medals.map(t => <button key={t.id} onClick={() => select(t.id)}><Mark type="crown" />{t.title}<Arrow /></button>)}
    </div>
  );
  if (active && d)
    return (
      <Reveal>
        <div className="pair">
          <Time />
          <Logo />
        </div>
        {d.winner?.id === a.id && (
          <div className="won enter">
            <Burst />
            <Mark type="crown" />
            <strong>{s.brand.prize}</strong>
            {currentOrder(s) && <p>Campania următoare e comandată.</p>}
          </div>
        )}
        <h1>
          {d.winner
            ? d.winner.id === a.id
              ? "Contract nou!"
              : "Locul " + rank + " în duel"
            : "Ești pe locul " + rank}
        </h1>
        <p>
          {a.name} ·{" "}
          {d.winner
            ? "+" + [500, 200, 120, 80, 60, 40][rank! - 1] + " pct. în sezonul simulat"
            : "Duelul " + s.brand.name}
        </p>
        {d.winner && trophies}
        {!d.winner && <Todo a={a} compact />}
        <small>Continuări pe platforme · simulat</small>
        <Board focus={a.id} />
        {d.winner ? (
          <button
            className="cta"
            onClick={() => {
              share(true);
              cue(s, "card-" + a.id);
            }}
          >
            Vezi cardul de share <Arrow />
          </button>
        ) : (
          <>
            <small>{simulatedHour(d.hour)} · Vizualizările tale estimate</small>
            <Platforms rows={d.rows.filter((r) => r.id === a.id)} />
            <small>Engagement simulat</small>
          </>
        )}
      </Reveal>
    );
  if (c && a.invite === "trimisa" && open)
    return (
      <Reveal>
        <div className="story invite">
          <Art scene={a.id} />
          <Logo />
          <small>{s.brand.name} · Vizual AI</small>
          <h1>{c.idea.title}</h1>
          <p>{c.idea.hook}</p>
          <p className="prize">
            <Mark type="crown" />
            {s.brand.prize}
          </p>
          <Wave />
          <small>Propunere · {a.app.source}</small>
          <strong>{a.app.challengeSpin}</strong>
          <TermsLine c={c} />
        </div>
        <button className="cta" disabled={busy} onClick={() => act("artist/accept", { artistId: a.id })}>
          Accept participarea <Mark type="check" />
        </button>
        <Todo a={a} />
        <button
          className="quiet"
          onClick={() => {
            show(false);
            cue(s, "off");
          }}
        >
          Înapoi la sezon
        </button>
      </Reveal>
    );
  return (
    <Reveal>
      <Cover key={a.thumbnail ?? a.id} artist={a} />
      {c && a.invite === "trimisa" ? (
        <button
          className="notification enter"
          style={{
            background:
              "linear-gradient(110deg," +
              s.brand.color +
              ", color-mix(in srgb," +
              s.brand.color +
              " 58%, #180314))",
          }}
          onClick={() => {
            show(true);
            cue(s, "story-" + a.id);
          }}
        >
          {s.brand.id==="banca-transilvania" ? (
            <span className="btNotice"><b>{s.brand.name}</b><strong>Provocare nouă</strong></span>
          ) : <><Logo />
          <span>
            Provocare nouă · {s.brand.name}
            <strong>{c.idea.title}</strong>
          </span></>}
          <Arrow />
        </button>
      ) : (
        <div className={a.invite === "acceptata" ? "box accepted" : "box"}>
          {a.invite === "acceptata" && <Burst />}
          <h3 className="inline">
            <Mark type={a.invite === "acceptata" ? "verified" : "clock"} />
            {a.invite === "acceptata"
              ? "Ai acceptat provocarea"
              : c && !active
                ? "În afara campaniei"
                : "În așteptarea provocării"}
          </h3>
          {c && a.invite === "acceptata" && (
            <>
              <TermsLine c={c} />
              <p>
                {c.status === "confirmata"
                  ? "Campanie confirmată. Urmează duelul."
                  : "Așteptăm confirmarea campaniei."}
              </p>
            </>
          )}
          {a.invite !== "acceptata" && !(c && !active) && <p>Când un brand îți trimite o provocare, apare aici pe loc.</p>}
        </div>
      )}
      {c && a.invite === "acceptata" && <Todo a={a} />}
      <div className="pair">
        <small>Sezon simulat</small>
        <small>{a.viewsPerHour == null ? "În monitorizare" : n(a.viewsPerHour) + " viz./h · observat"}</small>
      </div>
      <div className="stats">
        {[
          [season.rank, "Loc în sezon"],
          [season.points, "Puncte"],
          [season.contractsWon, "Contracte"],
        ].map(([value, label]) => (
          <div key={label}>
            <b>{n(Number(value))}</b>
            {label}
          </div>
        ))}
      </div>
      {a.invite === "acceptata" && (
        <Link className="quiet" href="/beta/brand">
          Înapoi la brand <Arrow />
        </Link>
      )}
      {trophies}
      <details>
        <summary>Schimbă artistul</summary>
        {lineup(s).map((other) => (
          <Link className="quiet" href={"/beta/artist/" + other.id} key={other.id}>
            {other.name}
            <Arrow />
          </Link>
        ))}
      </details>
    </Reveal>
  );
}
export default function Artist({ id, scene }: { id: string; scene?: string }) {
  const { s, ceremony } = useShow();
  const a = lookup(s, id);
  return (
    <main
      className="phone talent"
      data-font={a?.app.font}
      style={a ? theme(a.app.theme, a.app.font) : undefined}
    >
      <Top title="Artist" />
      {a ? (
        <>
          <Profile key={ceremony.active ? ceremony.index : "season"} a={a} scene={scene} />
          {!ceremony.active && !lineup(s).some((x) => x.id === id) && (
            <Link className="cta" href={"/beta/artist/" + lineup(s)[0].id}>
              Vezi artiștii activi <Arrow />
            </Link>
          )}
        </>
      ) : (
        <Reveal>
          <h1>Artist necunoscut</h1>
          <Link className="cta" href="/beta">
            Alege un ecran
          </Link>
        </Reveal>
      )}
    </main>
  );
}
