"use client";
import { useState, useRef } from "react";
import { useShow } from "./session";
import { GalaControls } from "./gala";
import { Counts, Mark, Start, Time, phases } from "./ui";

const steps = [
  ["joined", "Brand înscris"],
  ["ideas", "Idei generate"],
  ["campaign", "Campanie creată"],
  ["sent", "Invitații trimise"],
  ["accepted", "Artiști confirmați"],
  ["approved", "Aprobări complete"],
  ["duel", "Duel live · 25 s"],
];
export default function Operator() {
  const { s, busy, act, notice } = useShow(),
    d = s.duel,
    c = s.campaign;
  const dialog = useRef<HTMLDialogElement>(null);
  const [confirm, ask] = useState("");
  const pos = d
    ? 6
    : c?.status === "confirmata"
      ? 5
      : s.phase === "aprobari"
        ? 4
        : c?.status === "trimisa"
          ? 3
          : c
            ? 2
            : s.ideas
              ? 1
              : s.brand.joined
                ? 0
                : -1;
  async function apply() {
    const ok =
      confirm === "reset"
        ? await act("reset")
        : confirm === "finish"
          ? await act("duel/finish")
          : confirm === "duel"
            ? (await act("auto", { to: "approved" })) && (await act("duel/start", { seconds: 25 }))
            : await act("auto", { to: confirm });
    if (ok) ask("");
  }
  return (
    <>
      <button className="quiet operatorButton" onClick={() => dialog.current?.showModal()}>
        <Mark type="wave" />
        Operator
      </button>
      <dialog ref={dialog} className="operator" onClose={() => ask("")}>
        <div className="pair">
          <h2>Operator</h2>
          <button className="quiet" onClick={() => dialog.current?.close()} aria-label="Închide">
            <Mark type="cross" />
          </button>
        </div>
        <div className="pair">
          <b>
            {s.brand.name} · {phases[s.phase]}
          </b>
          <Time />
        </div>
        <GalaControls />
        {notice && (
          <p role="alert" className="danger">
            {notice}
          </p>
        )}
        {confirm ? (
          <div className="box stack" role="alert">
            <h3>
              {confirm === "reset"
                ? "Ștergi sesiunea tuturor, inclusiv istoricul?"
                : confirm === "finish"
                  ? "Închei duelul acum?"
                  : "Avansezi la „" + steps.find((a) => a[0] === confirm)?.[1] + "”?"}
            </h3>
            {confirm !== "reset" && confirm !== "finish" && (
              <p>Pașii intermediari se completează automat pe toate dispozitivele.</p>
            )}
            <button className="cta" disabled={busy} onClick={apply}>
              Confirmă
            </button>
            <button className="quiet" onClick={() => ask("")}>
              Anulează
            </button>
          </div>
        ) : (
          <>
            {!d && (
              <>
                <small>Repetiție · Avansează la</small>
                <div className="steps">
                  {steps.map(([to, label], index) => (
                    <button disabled={busy || pos >= index} key={to} onClick={() => ask(to)}>
                      {pos >= index && <Mark type="check" />}
                      {label}
                    </button>
                  ))}
                </div>
                {c?.status === "confirmata" && <Start />}
              </>
            )}
            {d && (
              <>
                <Counts />
                {!d.winner && (
                  <>
                    <button className="quiet danger" onClick={() => ask("finish")}>
                      Încheie duelul
                    </button>
                  </>
                )}
              </>
            )}
            <button className="quiet danger" onClick={() => ask("reset")}>
              Resetează sesiunea
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
