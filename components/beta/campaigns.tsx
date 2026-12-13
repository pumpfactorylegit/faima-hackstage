"use client";
import { useRef } from "react";
import { useShow } from "./session";
import { BrandArt, Logo, Photo, Mark, Arrow, tint } from "./ui";

function useSelection(onSelect: () => void) {
  const { s, busy, act } = useShow();
  async function choose(id: string) {
    if (s.brand.id === id && s.brand.joined && !s.duel?.winner) return onSelect();
    if (
      s.campaign &&
      !s.duel?.winner &&
      !window.confirm("Schimbi brandul? Campania în lucru va fi înlocuită.")
    )
      return;
    if (await act("brand/join", { brandId: id })) onSelect();
  }
  return { s, choose, disabled: busy || s.duel?.status === "live" };
}

export function BrandPicker() {
  const sheet = useRef<HTMLDialogElement>(null);
  const close = () => sheet.current?.close();
  const { s, choose, disabled } = useSelection(close);
  const { pending, notice } = useShow();
  return (
    <>
      <button
        className="currentBrand"
        aria-label="Alege brandul"
        aria-haspopup="dialog"
        disabled={disabled}
        onClick={() => sheet.current?.showModal()}
      >
        <Logo />
        <Arrow />
      </button>
      <dialog ref={sheet} className="sheet brandsSheet" aria-label="Alege brandul">
        <div className="pair">
          <h2>Alege brandul</h2>
          <button className="quiet" aria-label="Închide" onClick={close}>
            <Mark type="cross" />
          </button>
        </div>
        <div className="disclosure">Scenariu demonstrativ · fără acord comercial atribuit</div>
        <div className="brandMenu">
          {s.brands.map((b) => (
            <button
              key={b.id}
              disabled={disabled}
              aria-label={b.name}
              aria-pressed={b.active}
              onClick={() => choose(b.id)}
              style={tint("--paint", b.color)}
            >
              <BrandArt brand={b} />
              <Logo brand={b} />
              <strong>{b.name}</strong>
              {b.active && <Mark type="check" />}
            </button>
          ))}
        </div>
        {pending === "brand/join" ? (
          <div className="switchNotice" role="status">
            <i />
            Se deschide aplicația brandului…
          </div>
        ) : notice ? (
          <p role="alert">{notice}</p>
        ) : (
          <small>Vizual AI · Personalizare din reguli</small>
        )}
      </dialog>
    </>
  );
}
export function CampaignGrid({ onSelect }: { onSelect: () => void }) {
  const { s, choose, disabled } = useSelection(onSelect);
  return (
    <section className="gallery enter">
      <div className="pair">
        <h2>Campaniile de pe platformă</h2>
        <small>
          {s.campaigns.length} branduri · {s.roster.length} artiști · exemplu
        </small>
      </div>
      <div className="sleeves">
        {s.campaigns.map((c, i) => {
          const b = { ...c, id: c.brandId, name: c.brand };
          return (
            <button
              aria-label={c.brand + " · " + c.title}
              aria-pressed={c.active && s.brand.joined}
              key={c.brandId}
              disabled={disabled}
              className="sleeve"
              style={{ ...tint("--paint", c.color), animationDelay: i * 45 + "ms" }}
              onClick={() => choose(c.brandId)}
            >
              <div className="sleeveArt">
                <BrandArt brand={b} />
                <Logo brand={b} />
                <span className="campaignStatus">
                  <em />
                  {c.status}
                </span>
                <small>Vizual AI</small>
              </div>
              <div className="sleeveTitle">
                <strong>{c.brand}</strong>
                <Arrow />
              </div>
              <div className="sleeveText">{c.title}</div>
              <div className="castRow">
                <div>
                  {c.artists.map((a) => (
                    <Photo artist={a} key={a.id} />
                  ))}
                </div>
                {c.winner ? (
                  <b>
                    <Mark type="crown" />
                    {c.winner}
                  </b>
                ) : (
                  <b>{c.artists.length} artiști</b>
                )}
              </div>
              <div className="castNames">{c.artists.map((a) => a.name).join(" · ")}</div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
