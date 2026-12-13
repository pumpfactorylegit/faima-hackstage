"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { appFont } from "@/lib/fonts";
import { Mark } from "@/components/app/StageArt";
import { useShow, type Talent, type State, type Campaign } from "./session";
import stadium from "./stadium.webp";
import venues from "./venues.webp";
import cola from "./cola.webp";
import mic from "./mic.webp";
import gala from "./gala.webp";
import { artistScene, lookup, lineup } from "./identity";
import atlas from "./atlas.webp";
import beach from "./beach.webp";
export { Mark, appFont };
export const tint = (key: string, color: string) => ({ [key]: color }) as CSSProperties;
export function Vinyl({ id, studio = false }: { id: string; studio?: boolean }) {
  const { s } = useShow();
  const a = lookup(s, id);
  return (
    <span aria-hidden className="vinyl" style={a ? theme(a.app.theme, a.app.font) : undefined}>
      <span>
        {studio ? (
          <Mark type="wave" />
        ) : (
          a?.name
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)
        )}
      </span>
    </span>
  );
}
export function Burst() {
  return (
    <span className="burst" aria-hidden>
      {Array.from({ length: 28 }, (_, i) => (
        <i
          key={i}
          style={
            {
              "--angle": i * 137.5 + "deg",
              "--len": 70 + (i % 5) * 30 + "px",
              animationDelay: (i % 6) * 0.045 + "s",
            } as CSSProperties
          }
        />
      ))}
    </span>
  );
}
const positions: Record<string, string> = {
  nibiru: "0% 0%",
  "banca-transilvania": "100% 0%",
  lidl: "0% 50%",
  emag: "100% 50%",
  "red-bull": "0% 100%",
  essence: "100% 100%",
};
export function Photo({ artist: a, lazy = false }: { artist: Pick<Talent, "name" | "id" | "thumbnail">; lazy?: boolean }) {
  const [status, finish] = useState(a.thumbnail?.startsWith("/_next/static/") ? "ready" : a.thumbnail ? "loading" : "fallback");
  const ready = status === "ready";
  const scene = artistScene(a.id);
  const position = scene === "elia" ? "0%" : scene === "lia" ? "100%" : "50%";
  return (
    <span className="still" data-artist={a.id} data-image={status} title={ready ? a.name : a.name + " · Vizual AI"} aria-hidden>
      {!ready && (
        <span
          className="backup"
          style={{
            backgroundImage: "url(" + (scene === "mara" ? stadium.src : venues.src) + ")",
            backgroundPosition: position + " center",
            backgroundSize: scene === "mara" ? "cover" : "300% auto",
          }}
        >
          <i>Vizual AI</i>
        </span>
      )}
      {a.thumbnail && status !== "fallback" && (
        <Image
          fill
          unoptimized
          alt=""
          src={a.thumbnail}
          decoding="async"
          loading={lazy ? "lazy" : "eager"}
          referrerPolicy="no-referrer"
          onLoad={() => finish("ready")}
          onError={() => finish("fallback")}
        />
      )}
    </span>
  );
}
export function BrandArt({ brand }: { brand?: Pick<State["brand"], "id" | "logo" | "color" | "initials"> }) {
  const { s } = useShow();
  const b = brand ?? s.brand;
  const pos = positions[b.id];
  if (pos)
    return (
      <div className="backdrop atlas" aria-hidden>
        <i style={{ backgroundImage: "url(" + atlas.src + ")", backgroundPosition: pos }} />
      </div>
    );
  if (b.id.startsWith("b-"))
    return (
      <div className="backdrop customArt" aria-hidden style={tint("--paint", b.color)}>
        <i />
        <i />
        <i />
        <Wave count={38} />
        <b>{b.initials}</b>
      </div>
    );
  return <Art scene={b.id === "beach-please" ? "beach" : "cola"} />;
}
export function Counts() {
  const {
    s: { duel: d },
  } = useShow();
  return <span className="counts">{n(d?.rows.reduce((sum, r) => sum + r.views, 0) ?? 0)} viz. estimate</span>;
}
export const n = (v: number) => v.toLocaleString("ro-RO");

type Duel = NonNullable<State["duel"]>;
export const events = (d: Duel) => d.feed.filter((e) => e.by === "pe platforme" && /^\d+:\d{2}$/.test(e.at));
export function Platforms({ rows }: { rows: Duel["rows"] }) {
  return (
    <div className="networks">
      {(["tiktok", "instagram", "youtube"] as const).map((id, i) => (
        <div key={id}>
          <svg aria-hidden viewBox="0 0 24 24" fill="currentColor">
            {i === 0 ? (
              <path d="M14 2h3c0 3 2 5 5 5v4a10 10 0 0 1-5-1.6v6.2a7 7 0 1 1-8-7v4a3 3 0 1 0 4 3V2Z" />
            ) : i === 1 ? (
              <g fill="none" stroke="currentColor" strokeWidth="2.4">
                <rect x="2.7" y="2.7" width="18.6" height="18.6" rx="5" />
                <circle cx="12" cy="12" r="4.3" />
                <circle cx="17.5" cy="6.6" r=".4" />
              </g>
            ) : (
              <path fillRule="evenodd" d="M5 4Q1 4 1 9v6q0 5 4 5h14q4 0 4-5V9q0-5-4-5ZM10 8v8l7-4Z" />
            )}
          </svg>
          <span>{["TikTok", "Instagram", "YouTube"][i]}</span>
          <b>{n(rows.reduce((sum, r) => sum + r.platforms[id], 0))}</b>
        </div>
      ))}
    </div>
  );
}
export function Acceptances() {
  const { s, act, busy } = useShow();
  return (
    <div className="signers">
      {s.artists.map((a) => (
        <div key={a.id}>
          <Link href={"/beta/artist/" + a.id}>
            <div className="tile">
              <Photo artist={a} />
            </div>
            {a.name}
          </Link>
          {a.invite === "acceptata" ? (
            <span>
              <Mark type="verified" /> Acceptat
            </span>
          ) : (
            <button
              aria-label={"Acceptă pentru " + a.name}
              disabled={busy || a.invite !== "trimisa"}
              onClick={() => act("artist/accept", { artistId: a.id })}
            >
              Acceptă
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
export const euros = (v: number) => n(v) + " €";
export const phases = {
  inscriere: "Înscriere",
  idei: "Idei",
  campanie: "Condiții",
  oferta: "Invitații",
  aprobari: "Aprobări",
  duel: "Duel live",
  incheiat: "Final",
};
export const roles = {
  brand: "Brand",
  manager: "Manager",
  partener: "Partener",
  titular: "Titularul drepturilor",
};
export const roleKeys = Object.keys(roles) as (keyof typeof roles)[];
export function theme(t: Talent["app"]["theme"], id: string) {
  return {
    "--main": t.primary,
    "--second": t.accent,
    "--surface": t.surface,
    "--ink": t.ink,
    "--personal": appFont(id).fontFamily,
  } as CSSProperties;
}
export function Art({ scene }: { scene: string }) {
  scene = ["beach", "cola", "gala"].includes(scene) ? scene : artistScene(scene);
  const source =
    scene === "beach"
      ? beach
      : scene === "cola"
        ? cola
        : scene === "gala"
          ? gala
          : scene === "mara"
            ? stadium
            : venues;
  return (
    <div aria-hidden className={"backdrop sc-" + scene}>
      <Image
        alt=""
        src={source}
        unoptimized
        className="scene"
        fill
        loading="eager"
      />
      {scene === "mara" && <Image src={mic} alt="" unoptimized className="mic" loading="eager" />}
    </div>
  );
}
export function Top({ title, extra }: { title: string; extra?: ReactNode }) {
  return (
    <>
      <header className="top">
        <Link href="/beta" aria-label="FAIMA · Start" className="word">
          <Mark type="wave" />
          FAIMA
        </Link>
        <div className="mode">{title}</div>
        <div className="spacer" />
        {extra}
      </header>
      <div className="disclosure">Scenariu demonstrativ · fără acord comercial atribuit</div>
    </>
  );
}
export function Logo({
  brand,
}: {
  brand?: Pick<State["brand"], "id" | "name" | "logo" | "color" | "initials">;
}) {
  const { s } = useShow();
  const b = brand ?? s.brand;
  const logo = b.logo ?? (b.id === "nibiru" || b.id === "essence" ? "/demo/logos/" + b.id + ".svg" : null);
  if (logo && b.id !== "coca-cola")
    return (
      <span className="brandLogo" data-id={b.id}>
        <Image alt={b.name} src={logo} unoptimized fill priority />
      </span>
    );
  if (!logo)
    return (
      <span className="bp" role="img" aria-label={b.name} style={{ background: b.color }}>
        {b.initials}
      </span>
    );
  return <span aria-label={b.name} role="img" className="coke" style={{ maskImage: "url(" + logo + ")" }} />;
}
export function BrandArrival() {
  const { s } = useShow();
  const [visible, show] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => show(false), 2000);
    return () => clearTimeout(timer);
  }, []);
  if (!visible) return null;
  return (
    <div className="arrival" role="status" style={tint("--paint", s.brand.color)}>
      <BrandArt />
      <div className="arrivalTitle">
        <Logo />
        <strong>{s.brand.name} intră în FAIMA</strong>
        <Wave count={35} />
      </div>
      <span>Scenariu demonstrativ · fără acord comercial atribuit · Vizual AI</span>
    </div>
  );
}

export function Arrow() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}
export function QR({ to, id }: { to: keyof State["urls"]; id?: string }) {
  return (
    <Image
      alt={"QR · " + to}
      src={id ? "/beta/qr/" + id : "/api/beta/qr?for=" + to}
      className="qr"
      unoptimized
      width={360}
      height={360}
      priority
    />
  );
}
export function Wave({ count = 42 }: { count?: number }) {
  return (
    <span className="wave" aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <i
          key={i}
          style={{
            height: 14 + Math.abs(Math.sin(i * 9.34) * Math.cos(i * 0.24)) * 86 + "%",
            animationDelay: -i * 0.147 + "s",
          }}
        />
      ))}
    </span>
  );
}
export function simulatedHour(hour: string) {
  const [hours, minutes] = hour.split(":").map(Number);
  return hours === 0 ? "Minutul " + minutes + " din 48 h"
    : "Ora " + hours + (minutes ? " și " + minutes + " min" : "") + " din 48";
}

export function Time() {
  const {
    s: { duel: d },
  } = useShow();
  if (!d) return <span className="status">În pregătire</span>;
  const t = d.secondsLeft;
  return d.winner ? (
    <span className="status">Final</span>
  ) : (
    <span className={"timer" + (t <= 10 ? " urgent" : "")}>
      <em />
      LIVE{" "}
      <b>
        {String(Math.floor(t / 60)).padStart(2, "0")}:{String(t % 60).padStart(2, "0")}
      </b>
    </span>
  );
}
export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    (ref.current?.closest(".handsetScreen") ?? window).scrollTo(0, 0);
  }, []);
  return (
    <section ref={ref} className="enter stack">
      {children}
    </section>
  );
}
export function Board({
  focus = "",
  season = false,
  large = false,
}: {
  focus?: string;
  season?: boolean;
  large?: boolean;
}) {
  const { s } = useShow();
  const d = s.duel;
  const items = season
    ? s.roster
        .slice(0, large ? 4 : s.roster.length)
        .map((x) => lookup(s, x.id)!)
        .filter(Boolean)
    : d
      ? d.rows.map((r) => lookup(s, r.id)!).filter(Boolean)
      : lineup(s);
  const total = items.length;
  if (!season && total === 2 && d)
    return (
      <div className={"versus" + (large ? " big" : "")} data-count={total}>
        {(!d.winner ? lineup(s) : items).map((a) => {
          const r = d.rows.find((row) => row.id === a.id)!;
          return (
            <div className="opponent" key={a.id} style={theme(a.app.theme, a.app.font)} data-rank={r.rank}>
              <Photo artist={a} />
              <b className="place" key={r.rank}>{r.rank === 1 ? <Mark type="crown" /> : "#2"}</b>
              <strong>{a.name}</strong>
              <b className="points" key={r.score}>
                {n(r.score)} <small>pct.</small>
              </b>
              <small>
                {n(r.continuations)} continuări · {n(r.engagement)}%
              </small>
              {large && (
                <div className="metrics">
                  <Platforms rows={[r]} />
                </div>
              )}
            </div>
          );
        })}
        <span>VS</span>
      </div>
    );
  const unit = large ? (season ? 44 : 52) / total + "cqh" : "70px";
  const max = season ? items[0]?.season.points : d?.rows[0].score;
  return (
    <div
      className={"board" + (large ? " big" : "")}
      data-count={total}
      style={{ "--lane": unit, height: "calc(" + total + " * var(--lane))" } as CSSProperties}
    >
      {items.map((a, i) => {
        const r = d?.rows.find((x) => x.id === a.id);
        const rank = season ? a.season.rank : (r?.rank ?? i + 1),
          score = season ? a.season.points : (r?.score ?? 0);
        const first = rank === 1 && (season || !!d);
        return (
          <div
            key={a.id}
            className={"lane" + (a.id === focus ? " mine" : "") + (first ? " champ" : "")}
            style={{ ...theme(a.app.theme, a.app.font), transform: "translateY(" + (rank - 1) * 100 + "%)" }}
          >
            <div className="track">
              <div className="trackFill" style={{ width: (100 * score) / Math.max(1, max ?? 1) + "%" }} />
              <b className="rank" key={rank}>
                {first ? <Mark type="crown" /> : !d && !season ? "–" : rank}
              </b>
              <div className="tile">
                <Photo artist={a} />
              </div>
              <div className="info">
                <strong>{a.name}</strong>
                <small>
                  {season ? (
                    a.season.contractsWon + " " + (a.season.contractsWon === 1 ? "contract" : "contracte")
                  ) : r ? (
                    <>
                      {n(r.continuations)} {r.continuations === 1 ? "continuare" : "continuări"} ·{" "}
                      {n(r.engagement)}%
                    </>
                  ) : a.invite === "acceptata" ? (
                    "A acceptat"
                  ) : (
                    "Așteaptă startul"
                  )}
                </small>
              </div>
              {large && r && !season && (
                <div className="metrics">
                  <Platforms rows={[r]} />
                </div>
              )}
              {large && !season && !d && <Wave count={22} />}
              <span className="score">
                <span key={score}>{r || season ? n(score) : "–"}</span>
                <small>pct.</small>
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
export function TermsLine({ c }: { c: Campaign }) {
  return (
    <p className="note">
      {c.usage === "paid" ? "Reclamă plătită" : "Postare organică"} · Înregistrarea {c.track}
    </p>
  );
}
export function Start() {
  const { act, busy } = useShow();
  const [seconds, duration] = useState(25);
  return (
    <div className="start pair">
      <select aria-label="Durata duelului" value={seconds} onChange={(e) => duration(+e.target.value)}>
        {[25, 30, 60, 90, 120, 180, 300].map((v) => (
          <option key={v} value={v}>
            {v} s
          </option>
        ))}
      </select>
      <button className="cta" disabled={busy} onClick={() => act("duel/start", { seconds })}>
        Pornește duelul <Arrow />
      </button>
    </div>
  );
}
export function Approvals({ c }: { c: Campaign }) {
  const { s, busy, act } = useShow();
  const ready = s.artists.every((a) => a.invite === "acceptata");
  return (
    <div className="approvals">
      {roleKeys.map((role) => (
        <button
          key={role}
          disabled={busy || !ready || c.approvals[role] || c.overBudget}
          onClick={() => act("campaign/approve", { role, version: c.version })}
        >
          {roles[role]}
          {c.approvals[role] ? (
            <b>
              <Mark type="check" /> Aprobat
            </b>
          ) : (
            <span>Aprobă</span>
          )}
        </button>
      ))}
    </div>
  );
}
