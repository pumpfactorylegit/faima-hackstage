"use client";
import type { Award } from "./ceremony";
import { useShow } from "./session";
import { Arrow, Art, Burst, Logo, Mark, Photo } from "./ui";

export function Portrait({ award, person }: { award: Award; person: NonNullable<Award["winner"]> }) {
  const { s } = useShow();
  const brand = award.id === "brand" && s.brands.find(b => b.name === person.name);
  return (
    <span className="gFace">
      {brand ? <Logo brand={brand} /> : <Photo artist={person} />}
    </span>
  );
}
export function GalaControls({ stage = false }: { stage?: boolean }) {
  const { s, ceremony: { active, move, current, step, index, revealed, pending, failed } } = useShow();
  if (s.duel?.status === "live") return null;
  const last = index === s.gala.awards.length - 1;
  const show = !!current?.winner && !revealed;
  const next = !active ? 0 : !current ? -1 : show ? step + 1 : (index + 1) * 2;
  const label = !active ? "Deschide Gala FAIMA" : !current ? "Închide Gala" : show ? "Dezvăluie câștigătorul" : last ? "Finalul Galei" : "Următorul trofeu";
  return (
    <div className="gDesk" data-stage={stage}>
      {!stage && active && (
        <div className="gCaption">
          <small>Gala FAIMA · {current ? (index + 1) + " / " + s.gala.awards.length : "Final"}</small>
          <strong>{current?.title ?? "Toată lumea câștigă"}</strong>
          {revealed && current?.winner && <span>{current.winner.name}</span>}
        </div>
      )}
      <div className="gButtons">
        {step > 0 && <button className="gBack" aria-label="Înapoi în Gală" disabled={pending}
          onClick={() => move(!revealed && !s.gala.awards[index-1]?.winner ? step - 2 : step - 1)}><Arrow /></button>}
        <button className="gNext" disabled={pending} onClick={() => move(next)}>
          {active ? <Arrow /> : <Mark type="crown" />}{label}
        </button>
        {!stage && active && current && <button className="gExit" aria-label="Închide Gala" disabled={pending} onClick={() => move(-1)}><Mark type="cross" /></button>}
      </div>
      {failed && <p role="alert">Verifică scena și încearcă din nou.</p>}
    </div>
  );
}
export function Ceremony() {
  const { s, ceremony: { current: award, index, step, revealed } } = useShow();
  const grand = award?.id === "artist";
  const nominees = award?.nominees.filter((person, i, list) =>
    award.id !== "duel" || list.findIndex(other => other.id === person.id) === i
  ) ?? [];
  const winner = revealed && award?.winner;
  return (
    <section className="gStage" data-grand={grand} data-award={award?.id ?? "final"} aria-live="polite">
      <div className="gLight" aria-hidden><Art scene="gala" /></div>
      <header><Mark type="wave" /> Gala FAIMA <span>Sezon simulat</span>
        <b>{award ? "0" + (index + 1) + " / 0" + s.gala.awards.length : "Final"}</b>
      </header>
      <div className="gRibbon" aria-hidden>{s.gala.awards.map((a,i) => <i key={a.id} data-lit={i <= index} />)}</div>
      <div className="gMoment" key={step}>
        {!award ? (
          <div className="gClose">
            <h1>Toată lumea<br />câștigă</h1>
            {s.gala.everyoneWins.map(x => <p key={x.who}><b>{x.who}</b> {x.get}</p>)}
            <strong>Cu ce brief începem?</strong>
          </div>
        ) : winner ? (
          <div className="gAward">
            <small><Mark type="crown" /> {award.title}</small>
            <div className="gDisc"><Portrait award={award} person={winner} /><Burst /></div>
            <h1 data-long={winner.name.length > 14}>{winner.name}</h1>
            <p>{award.why}</p>
          </div>
        ) : (
          <div className="gShortlist">
            <small>{!award.winner ? "În așteptare" : grand ? "Marele trofeu" : "Nominalizări"}</small>
            <h1>{award.title}</h1>
            {award.winner ? (
              <div className="gCast">{nominees.map((person,i) => (
                <div key={i}>
                  <Portrait award={award} person={person} />
                  <b>{person.name}</b>
                  {award.id === "duel" && <span>{person.why.split(" · ")[0]}</span>}
                </div>
              ))}</div>
            ) : <p>{award.why}</p>}
          </div>
        )}
      </div>
      <GalaControls stage />
    </section>
  );
}
export function Honors() {
  const { s } = useShow();
  return <section className="panel gHonors">
    <small>Palmaresul sezonului · simulat</small>
    <h2>Gala FAIMA</h2>
    {s.gala.awards.map(a => <div key={a.id} className="gHonor">
      {a.winner ? <Portrait person={a.winner} award={a} /> : <Mark type="crown" />}
      <div><small>{a.title}</small>{a.winner && <strong>{a.winner.name}</strong>}<p>{a.why}</p></div>
    </div>)}
    <GalaControls />
  </section>;
}

export function GalaClosing(){
  const {s}=useShow();
  return <section className="gFinalScene" aria-live="polite">
    <div className="gBackdrop"><Art scene="gala"/></div>
    <header><Mark type="wave"/> FAIMA <span>Gala FAIMA · Sezon simulat</span></header>
    <div className="gClose">
      <h1>Toată lumea câștigă.</h1>
      {s.gala.everyoneWins.map(x=><p key={x.who}><b>{x.who}</b>{x.get}.</p>)}
      <strong>Cu ce brief începem?</strong>
    </div>
    <footer><span>Scenariu demonstrativ · fără acord comercial atribuit · Vizual AI</span><GalaControls stage/></footer>
  </section>
}
