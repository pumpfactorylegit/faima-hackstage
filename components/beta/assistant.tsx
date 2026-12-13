"use client";
import { useLayoutEffect, useRef } from "react";
import { useShow, type Campaign } from "./session";
import { euros, Mark, Arrow, Wave } from "./ui";

export function Reading() {
  return (
    <div className="readingBrief enter" role="status">
      <div aria-hidden>
        <Wave count={35} />
        <Mark type="wave" />
      </div>
      <strong>FAIMA citește brief-ul…</strong>
    </div>
  );
}

export function Price({ field = "total" }: { field?: "budget" | "total" }) {
  const { s, previous } = useShow();
  const node = useRef<HTMLSpanElement>(null);
  const value = s.campaign?.[field] ?? 0;
  const from = previous?.[field] ?? value;
  useLayoutEffect(() => {
    const el = node.current;
    if (!el || value === from || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    let request = 0;
    const render = (now: number) => {
      const step = Math.max(0, Math.min(1, (now - start) / 650));
      el.textContent = euros(Math.round(value + (from - value) * (1 - step) ** 3));
      if (step < 1) request = requestAnimationFrame(render);
    };
    render(start);
    return () => {
      cancelAnimationFrame(request);
      el.textContent = euros(value);
    };
  }, [from, value]);
  return (
    <span className="settle" ref={node} aria-label={euros(value)}>
      {euros(value)}
    </span>
  );
}

export function budgetSummary(c: Campaign) {
  if (c.usage === "organic") return "Postare organică · înregistrarea " + c.track + ".";
  return c.track === "A"
    ? "Reclamă plătită · înregistrarea A. Drepturile sunt acoperite de noul buget."
    : "Reclamă plătită · înregistrarea B include drepturile.";
}

export function Solutions({ c }: { c: Campaign }) {
  const { busy, act } = useShow();
  return (
    <section className="proposals" aria-label="Soluții FAIMA">
      <div className="offerSummary" data-wide={c.total >= 100000}>
        <div>
          <small>Buget · exemplu</small>
          <strong>{euros(c.budget)}</strong>
        </div>
        <div>
          <small>Cost cu reclamă plătită</small>
          <strong className="currentTotal">{euros(c.total)}</strong>
        </div>
      </div>
      <div className="rights">
        <span>Reclama plătită cu înregistrarea A cere drepturi în plus:</span>
        <strong className="extraCost">+{euros(c.total - c.budget)}</strong>
      </div>
      <h2>
        <Mark type="wave" />
        FAIMA vă propune {c.solutions.length} soluții
      </h2>
      <div className="options">
        {c.solutions.map((item, i) => {
          const words = item.detail.split("; ");
          const detail = (
            words.find((part) => !part.toLowerCase().includes(item.keeps.toLowerCase())) ?? item.detail
          )
            .replace(/^./, (ch) => ch.toUpperCase())
            .replace(/[^.!?]$/, (last) => last + ".");
          return (
            <button
              key={item.id}
              data-option={item.id}
              data-best={item.recommended}
              disabled={busy}
              onClick={() => act("campaign/solve", { id: item.id })}
              style={{ animationDelay: i * 85 + "ms" }}
            >
              <span className="optionHead">
                <small>
                  {item.recommended ? (
                    <>
                      <Mark type="verified" /> Recomandată
                    </>
                  ) : (
                    "Opțiunea 0" + (i + 1)
                  )}
                </small>
                <b>{euros(item.total)}</b>
              </span>
              <strong>{item.title}</strong>
              <span className="optionText">{detail}</span>
              <span className="keep">Păstrați {item.keeps}</span>
              <span className="chooseArrow">
                <Arrow />
              </span>
            </button>
          );
        })}
      </div>
      {c.status !== "draft" && <p>Fiecare soluție creează o versiune nouă și reia aprobările.</p>}
    </section>
  );
}
