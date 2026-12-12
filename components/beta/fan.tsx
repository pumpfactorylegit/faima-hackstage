"use client";
import { useState } from "react";
import { useShow } from "./session";
import { lineup } from "./identity";
import { Counts, Burst, Vinyl, Art, Top, Arrow, Mark, Reveal, theme, Board, Time, Wave } from "./ui";

function device() {
  try {
    const key = "faima-fan";
    const id = localStorage.getItem(key) ?? crypto.getRandomValues(new Uint32Array(4)).join("-");
    localStorage.setItem(key, id);
    return id;
  } catch {
    return undefined;
  }
}

export default function Fan() {
  const { s, act, busy } = useShow();
  const [selected, pick] = useState("");
  const [text, write] = useState("");
  const [by, name] = useState("");
  const [sent, done] = useState("");
  const cast = lineup(s);
  const a = cast.find((a) => a.id === selected);
  const d = s.duel;
  const won = d?.winner;
  const count = text.trim().replace(/\s+/g, " ").length;
  return (
    <main className="phone public" style={a ? theme(a.app.theme, a.id) : undefined}>
      <Top title="Fan" extra={<Time />} />
      {won || sent ? (
        <Reveal key="result">
          <div className="portrait result">
            <Burst />
            <Art scene={won?.id ?? selected} />
            <small>{won ? "Câștigă duelul" : "Vers trimis · +10 puncte"}</small>
            <h1>{won?.name ?? a?.name}</h1>
            <small>Vizual AI</small>
          </div>
          {sent && <p className="box">„{sent}”</p>}
          <div className="pair">
            <h3>Scor FAIMA</h3>
            <Counts />
          </div>
          <Board focus={selected} />
          {!won && (
            <button
              className="cta"
              onClick={() => {
                done("");
                write("");
              }}
            >
              Mai scrie un vers <Arrow />
            </button>
          )}
        </Reveal>
      ) : !a ? (
        <Reveal key="choose">
          <div className="pair">
            <small>{s.brand.name}</small>
            <Wave count={18} />
          </div>
          <h1>
            Continuă <span>refrenul.</span>
          </h1>
          <p>
            Alege artistul. Versul tău îi aduce <b>10 puncte.</b>
          </p>
          <div className="artists">
            {cast.map((x, i) => (
              <button
                key={x.id}
                style={{ ...theme(x.app.theme, x.id), animationDelay: i * 65 + "ms" }}
                onClick={() => pick(x.id)}
              >
                <Art scene={x.id} />
                <Vinyl id={x.id} />
                <Arrow />
                <strong>{x.name}</strong>
                <small>{x.app.vibe[0]}</small>
              </button>
            ))}
          </div>
          <div className="pair">
            <b>Gratuit · Fără cont</b>
            <small>Vizualuri AI</small>
          </div>
          {!d && <p>Pregătește versul acum. Îl poți trimite la start.</p>}
        </Reveal>
      ) : (
        <Reveal key="write">
          <button className="pair choice" onClick={() => pick("")}>
            <span className="tile">
              <Art scene={a.id} />
            </span>
            <strong>{a.name}</strong>
            <span>Schimbă</span>
          </button>
          <small>{s.campaign?.idea.title ?? "Refren deschis"} · Vers propus</small>
          <h1>{s.brand.logo ? "Vara asta, tu și eu…" : "Pe scena de la mare…"}</h1>
          <div className="level" style={{ color: "var(--main)" }}>
            <Wave />
            <i style={{ width: 100 - count / 1.4 + "%" }} />
          </div>
          <textarea
            rows={3}
            maxLength={140}
            aria-label="Versul tău"
            placeholder="Scrie continuarea…"
            value={text}
            onChange={(e) => write(e.target.value)}
          />
          <div className="pair">
            <span>{count < 3 ? "Cel puțin 3 caractere" : "+10 puncte pentru " + a.name}</span>
            <small>{text.length} / 140</small>
          </div>
          <input
            maxLength={24}
            aria-label="Pseudonim"
            value={by}
            onChange={(e) => name(e.target.value)}
            placeholder="Pseudonim (opțional)"
          />
          <p>Versul și pseudonimul apar pe ecranul mare. Evită datele personale.</p>
          <button
            className="cta"
            disabled={busy || count < 3 || !d}
            onClick={async () => {
              if (await act("fan", { artistId: a.id, text, by, device: device() })) done(text.trim());
            }}
          >
            {d ? "Trimite" : "Așteptăm startul"} <Mark type={d ? "wave" : "clock"} />
          </button>
          <small>Gratuit · Fără cont</small>
        </Reveal>
      )}
    </main>
  );
}
