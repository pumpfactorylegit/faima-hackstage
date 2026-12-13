"use client";
import { cue } from "./preview";
import { useState, useRef } from "react";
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

function Share({ artist: a }: { artist: Talent }) {
  const { s } = useShow();
  const [error, warn] = useState(false);
  const [working, wait] = useState(false);
  const preview = useRef<HTMLDivElement>(null);
  const result = s.duel!;
  const won = result.winner?.id === a.id;
  const title = won ? "Contract nou" : "Gala FAIMA";
  const line = "Locul " + a.season.rank + " în sezon · " + n(a.season.points) + " pct.";
  const { hashtag: tag, title: cardTitle, line: cardLine } = a.app.shareCard;
  const caption =
    cardLine.includes("Coca-Cola") || cardTitle.startsWith("Locul 1") ? a.app.headline : cardLine;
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
      const { primary, surface } = a.app.theme;
      ctx.fillStyle = surface;
      ctx.fillRect(0, 0, 1080, 1920);
      const scene = artistScene(a.id);
      const slice = scene === "mara" ? image.naturalWidth : image.naturalWidth / 3;
      const center = ({ mara: 0.5, elia: 0.5, vlad: 1.5, lia: 2.5 }[scene] ?? 0.5) * slice;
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
      write(caption, 1530, "42px Arial");
      write(tag, 1650, "74px " + display, primary);
      write("Sezon simulat · Vizual AI", 1760, "38px Arial");
      write("Scenariu demonstrativ · fără acord comercial atribuit", 1820, "38px Arial");
      const blob = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject())),
      );
      const file = new File([blob], "FAIMA-" + a.id + ".png", { type: "image/png" });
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
      <div className="story" ref={preview}>
        <Art scene={a.id} />
        <small>{tag} · Vizual AI</small>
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
      <h3>Clasamentul sezonului</h3>
      <Board season focus={a.id} />
    </Reveal>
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
  const { s, busy, act } = useShow();
  const [open, show] = useState(scene === "story-" + a.id);
  const [card, share] = useState(scene === "card-" + a.id);
  const c = s.campaign,
    d = s.duel,
    season = a.season;
  const rank = d?.rows.find((r) => r.id === a.id)?.rank;
  const active = s.artists.some((x) => x.id === a.id) && !!c;
  if (active && d?.winner && card) return <Share artist={a} />;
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
          Accept <Mark type="check" />
        </button>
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
          <Logo />
          <span>
            Provocare nouă · {s.brand.name}
            <strong>{c.idea.title}</strong>
          </span>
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
        </div>
      )}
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
  const { s } = useShow();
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
          <Profile a={a} scene={scene} />
          {!lineup(s).some((x) => x.id === id) && (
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
