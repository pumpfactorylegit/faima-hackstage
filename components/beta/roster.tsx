"use client";
import { useRef, useState } from "react";
import { useShow } from "./session";
import { lineup, matches } from "./identity";
import { Mark, Arrow, Photo, Wave, n } from "./ui";

export function NewBrand() {
  const { s, busy, notice, act } = useShow();
  const sheet = useRef<HTMLDialogElement>(null);
  const [name, write] = useState("");
  const clean = name.trim().replace(/\s+/g, " ");
  const initials = clean
    .split(/[\s,.!&-]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const duplicate = s.brands.some((b) => b.name.toLocaleLowerCase() === clean.toLocaleLowerCase());
  const locked = !!s.duel && !s.duel.winner;
  return (
    <>
      <button
        className="addBrand"
        disabled={busy || locked}
        onClick={() => {
          write("");
          sheet.current?.showModal();
        }}
      >
        <span aria-hidden>＋</span> Brand nou
      </button>
      <dialog className="sheet register" aria-label="Brand nou" ref={sheet}>
        <form
          className="stack"
          onSubmit={async (e) => {
            e.preventDefault();
            if (!locked && !duplicate && clean.length >= 2 && (await act("brand/create", { name: clean })))
              sheet.current?.close();
          }}
        >
          <div className="pair">
            <b>FAIMA · Brand nou</b>
            <button
              type="button"
              className="quiet"
              aria-label="Închide"
              onClick={() => sheet.current?.close()}
            >
              <Mark type="cross" />
            </button>
          </div>
          <div className="monogram">
            <Wave count={46} />
            <strong key={initials}>{initials || <Mark type="wave" />}</strong>
          </div>
          <h2>Cum se numește brandul?</h2>
          <input
            aria-label="Numele brandului"
            value={name}
            onChange={(e) => write(e.target.value)}
            autoComplete="organization"
            enterKeyHint="done"
            placeholder="Numele brandului"
            minLength={2}
            maxLength={40}
            required
          />
          {duplicate ? (
            <p className="danger">Brandul există deja. Îl poți selecta din Live Studio.</p>
          ) : (
            <p>FAIMA creează aplicația brandului și pregătește primele idei de campanie.</p>
          )}
          {s.brand.joined && !s.duel?.winner && (
            <p className="warn">
              Se înlocuiește campania în lucru pentru {s.brand.name}. Istoricul se păstrează.
            </p>
          )}
          {notice && (
            <p className="danger" role="alert">
              {notice}
            </p>
          )}
          <button type="submit" className="cta editAction" disabled={busy || locked || duplicate || clean.length < 2}>
            Creează aplicația <Arrow />
          </button>
        </form>
      </dialog>
    </>
  );
}

export function Wishlist() {
  const { s, act, busy, notice } = useShow();
  const sheet = useRef<HTMLDialogElement>(null);
  const [query, search] = useState("");
  const [ids, set] = useState<string[]>([]);
  const cast = lineup(s);
  const rows = s.roster.filter((a) => matches(a.name, query));
  if (s.campaign) return null;
  return (
    <>
      <button
        className="wishOpen"
        onClick={() => {
          search("");
          set(cast.map((a) => a.id));
          sheet.current?.showModal();
        }}
      >
        <span>
          {cast.map((a) => (
            <span className="tile" key={a.id}>
              <Photo artist={a} />
            </span>
          ))}
        </span>
        <b>Wish-list · {cast.length} artiști</b>
        <Arrow />
      </button>
      <dialog className="sheet picker" aria-label="Wish-list" ref={sheet}>
        <div className="pair">
          <small>Global Records · {s.roster.length} artiști</small>
          <button className="quiet" aria-label="Închide" onClick={() => sheet.current?.close()}>
            <Mark type="cross" />
          </button>
        </div>
        <h2>Alege 2–6 artiști</h2>
        <p>Primul selectat apare pe telefonul din dreapta.</p>
        <div className="pair">
          <b>{ids.length} din 6 selectați</b>
          <button className="quiet" onClick={() => set([])}>
            Deselectează tot
          </button>
        </div>
        <input
          type="search"
          aria-label="Caută în roster"
          value={query}
          placeholder="Caută un artist"
          onChange={(e) => search(e.target.value)}
        />
        <div className="catalog">
          {rows.map((a) => {
            const index = ids.indexOf(a.id);
            return (
              <button
                key={a.id}
                aria-pressed={index >= 0}
                disabled={busy || (ids.length >= 6 && index < 0)}
                onClick={() => set(index < 0 ? [...ids, a.id] : ids.filter((x) => x !== a.id))}
              >
                <span className="tile">
                  <Photo artist={a} lazy />
                </span>
                <span>
                  <b>{a.name}</b>
                  <small>
                    {a.viewsPerHour == null ? "În monitorizare" : n(a.viewsPerHour) + " viz./h · observat"}
                  </small>
                </span>
                <i>{index < 0 ? "＋" : index + 1}</i>
              </button>
            );
          })}
          {!rows.length && <p>Niciun artist găsit.</p>}
        </div>
        {notice && (
          <p role="alert" className="danger">
            {notice}
          </p>
        )}
        <button
          className="cta"
          disabled={busy || ids.length < 2 || ids.length > 6}
          onClick={async () => {
            if (await act("brand/wishlist", { artistIds: ids })) sheet.current?.close();
          }}
        >
          Salvează selecția <Mark type="check" />
        </button>
      </dialog>
    </>
  );
}
