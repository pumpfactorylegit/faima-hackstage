"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Top, Art, Photo, QR, Arrow, Wave, phases, Logo, Mark, Time, BrandArt, tint } from "@/components/beta/ui";
import { useShow } from "@/components/beta/session";
import { lineup } from "@/components/beta/identity";
import { NewBrand } from "@/components/beta/roster";
import Operator from "@/components/beta/operator";

// Sesiunea remontează pagina când se schimbă brandul. Căutăm rândul după actualizare.
function showDecision(selector: ".brandEntry" | ".replace.inline") {
  requestAnimationFrame(() => {
    const row = document.querySelector(".home " + selector);
    if (!row) return;
    row.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true });
    row.scrollIntoView({
      block: "nearest",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  });
}

export default function Home() {
  const { s, act, busy } = useShow();
  const artists = lineup(s);
  const [artist, setArtist] = useState("");
  const [pending, choose] = useState("");
  const a = artists.find((x) => x.id === artist) ?? artists[0];
  const b = s.brand;
  const target = s.brands.find((x) => x.id === pending);
  const live = !!s.duel && !s.duel.winner;
  // Brandurile create în dialog apar la capătul grilei, uneori sub ecran.
  useEffect(() => {
    if (b.joined && b.id.startsWith("b-") && s.phase === "idei") {
      const row = document.querySelector(".home .brandEntry");
      if (row && row.getBoundingClientRect().bottom > window.innerHeight) showDecision(".brandEntry");
    }
  }, [b.id, b.joined, s.phase]);

  async function joinBrand(brandId: string) {
    if (await act("brand/join", { brandId })) {
      choose("");
      showDecision(".brandEntry");
    }
  }
  return (
    <main className="console home" style={tint("--signal", b.color)}>
      <Top
        title="Live Studio"
        extra={
          <>
            <Link href="/app/demo" className="quiet demo">
              Demo arhivat <Arrow />
            </Link>
            <Operator />
          </>
        }
      />
      <div className="hub enter">
        <div className="juryHeading">
          <h1>{live ? "Duel în curs" : "Alege brandul"}</h1>
          <small className="status"><em />{phases[s.phase]} · {b.name}</small>
          <NewBrand />
        </div>
        <div className="juryGrid" role="group" aria-label="Branduri">
          {s.brands.map((x, index) => {
            const active = x.active && b.joined;
            return (
              <button
                key={x.id}
                className="juryBrand"
                data-id={x.id}
                aria-label={x.name}
                aria-pressed={active}
                style={{ ...tint("--brand", x.color), animationDelay: index * 42 + "ms" }}
                disabled={busy || live}
                onClick={() => {
                  if (active && !s.duel?.winner) {
                    choose("");
                    showDecision(".brandEntry");
                    return;
                  }
                  if (!x.active && s.campaign && !s.duel?.winner) {
                    choose(x.id);
                    showDecision(".replace.inline");
                    return;
                  }
                  void joinBrand(x.id);
                }}
              >
                <BrandArt brand={x} />
                <Logo brand={x} />
                <strong>{x.name}</strong>
                {active && <span className="chosen">
                  {s.duel?.winner ? "Campanie nouă" : <Mark type="check" />}
                </span>}
              </button>
            );
          })}
        </div>
        {target && !live ? (
          <div className="replace inline">
            <b id="replace-question">Înlocuiești campania în lucru cu {target.name}?</b>
            <button className="quiet" aria-describedby="replace-question" disabled={busy} onClick={() => {
              choose("");
              document.querySelector<HTMLButtonElement>(".home .juryBrand[aria-pressed=true]")?.focus();
            }}>
              Anulează
            </button>
            <button
              className="quiet accent"
              disabled={busy}
              onClick={() => void joinBrand(target.id)}
            >
              Schimbă brandul
            </button>
          </div>
        ) : b.joined && (
          <div className="brandEntry">
            <Wave count={15} />
            <p id="entry-confirmed" role="status">
              <strong>{b.name}</strong> a intrat în FAIMA
            </p>
            <Link href="/beta/duel" aria-describedby="entry-confirmed">
              Deschide proiectorul <Arrow />
            </Link>
          </div>
        )}
        <div className="passes">
          {(["brand", "duel", "artist"] as const).map((id, i) => {
            const href = id === "artist" ? "/beta/artist/" + a.id : "/beta/" + id;
            return (
              <div key={id} className={"pass " + id}>
                <Link
                  className="artlink"
                  href={href}
                  aria-label={["Deschide brandul", "Deschide scena FAIMA", "Deschide artistul"][i]}
                >
                  {i === 0 ? <BrandArt /> : i === 2 ? <Photo key={a.id} artist={a} /> : <Art scene="gala" />}
                  <div className="passhead">
                    <small>{["Brand", "Proiector", "Artist"][i]}</small>
                    <Arrow />
                  </div>

                  <div className="passname">
                    {i === 0 ? (
                      <>
                        <Logo />
                        {b.id.startsWith("b-") && <h2>{b.name}</h2>}
                      </>
                    ) : (
                      <h2>
                        {i === 2 ? (
                          a.name
                        ) : (
                          <>
                            <Mark type="wave" /> FAIMA
                          </>
                        )}
                      </h2>
                    )}
                  </div>
                </Link>
                {id === "duel" ? (
                  <Link className="stub mainstage" href={href}>
                    <div>
                      <small>{phases[s.phase]}</small>
                      <b>Deschide scena</b>
                    </div>
                    <Wave count={22} />
                    <Arrow />
                  </Link>
                ) : (
                  <div className="stub">
                    <div>
                      <small>Telefon · QR</small>
                      {i === 2 ? (
                        <select
                          aria-label="Alege artistul pentru QR"
                          value={a.id}
                          onChange={(e) => setArtist(e.target.value)}
                        >
                          {artists.map((x) => (
                            <option key={x.id} value={x.id}>
                              {x.name}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <Link href={href}>{b.joined ? "Campania mea" : "Creează campania"}</Link>
                      )}
                    </div>
                    <Link href={href}>
                      <QR to={id} id={i === 2 ? a.id : undefined} />
                    </Link>
                  </div>
                )}{" "}
              </div>
            );
          })}
        </div>
        <div className="desks">
          <Link href="/beta/label">
            <div>
              <small>Panou intern</small>
              <h2>Global Records</h2>
            </div>
            <span className="radarIcon" />
            <Arrow />
          </Link>
        </div>
        <div className="pair tools">
          <span className="inline">
            <Mark type="wave" />
            Wi-Fi comun · {new URL(s.urls.brand).host}
          </span>
          {s.duel && <Time />}
          <small>Vizualuri AI</small>
        </div>
      </div>
    </main>
  );
}
