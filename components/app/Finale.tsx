"use client";

import { useState, type CSSProperties } from "react";
import { appFont } from "@/lib/fonts";
import { NumberRoll, type Script } from "./DemoData";
import { Mark } from "./StageArt";
import { Tag } from "./ui";
import s from "./Finale.module.css";

type Scene = {script:Script; ready:boolean; typing:string|null; pressed:string|null};

export function Ideas({script,ready,typing,pressed}:Scene) {
  const {ideas,ideasSource}=script.brandApp;
  const step=script.steps.find(x=>x.brandView==="ideas")!;
  const [detail,setDetail]=useState(0);
  const selected=ideas[detail];
  const complete=ready || typing===step.type?.text;
  const label=step.press?.label;
  return <section className={s.ideas} style={appFont("brand")} data-complete={complete} data-chosen={ready}>
    <header>
      <span className={s.avatar} role="img" aria-label={script.brand} style={{maskImage:"url("+script.brandProfile.logo+")"}}/>
      <div><b>{step.type?.field}</b><p>{complete?script.brandApp.brief:"Se scrie pe telefon…"}</p></div>
      <Tag kind={ideasSource}/>
    </header>
    <div className={s.wall}>
      {!complete && <div className={s.writing}>{step.type?.field}<strong>{typing}<i/></strong></div>}
      {complete && !ready && <div className={s.thinking} role="status">{ideasSource==="AI live"?"AI-ul gândește…":"Se pregătesc ideile…"}<i/><i/><i/></div>}
      {complete && ideas.map((idea,i)=>{
        const x=i%4, y=Math.floor(i/4);
        const style={"--x":(1.5-x)*98+"%","--y":(2.5-y)*100+"%","--delay":(.58+.03*i)+"s"} as CSSProperties;
        return <div key={idea.title} className={s.cell} style={style}>
          <button type="button" disabled={!ready}
            data-pressed={i===0&&pressed===label} aria-label={i===0?label:idea.title}
            aria-pressed={ready&&i===detail} title={idea.hook} onClick={()=>setDetail(i===detail?0:i)}>
            <strong>{idea.title}</strong><span>{idea.format}</span>
          </button>
        </div>;
      })}
    </div>
    <footer>
      {ready ? <div className={s.selection} key={detail}>
        <small className={s.credit}>vizual generat cu AI · simulare</small><div><small>{detail===0?"Campania aleasă":"Previzualizare"} · {selected.format}</small>
          <strong>{selected.title}</strong><p>{selected.hook}</p></div>
        {detail!==0&&<button type="button" onClick={()=>setDetail(0)}>← Campania aleasă</button>}
      </div> : <div className={s.counter}><b>{complete?<NumberRoll value={ideas.length} duration={1340}/>:0}</b> Idei de campanie</div>}
    </footer>
  </section>;
}

type EndProps = {script:Script};
export function Revenue({script}:EndProps) {
  const {streams}=script.epilogue.money;
  return <section className={s.revenue}>
    <div className={s.sources}>
      <div className={s.calendar}>
        <strong>În fiecare zi</strong>
        {["Lu","Ma","Mi","Jo","Vi","Sâ","Du"].map((day,i)=><span key={day} style={{animationDelay:i*170+"ms"}}>{day}</span>)}
      </div>
      {streams.map((row,i)=><div className={s.source} key={row.name} style={{animationDelay:i*130+"ms"}}>
        <div><strong>{row.name}</strong><p>{row.value}</p></div>
        <span className={s.badge} data-kind={row.label}>{row.label}</span>
      </div>)}
    </div>
  </section>;
}

export function Year({script}:EndProps) {
  const {anchors,rhythm}=script.epilogue.season;
  const total=script.season.total;
  return <section className={s.year}>
    <small className={s.credit}>vizual generat cu AI · simulare</small><div className={s.yearHero}><small className={s.kicker}>Sezonul FAIMA · <Tag kind="propunere"/></small>
      <h1><NumberRoll value={total} duration={1050}/> <em>zile</em></h1>
      <p>Din prima zi până la Gala FAIMA</p>
    </div>
    <div className={s.timeline}>
      {anchors.map((a,i)=>{
        const days=parseInt(a.value,10)||total;
        return <div key={a.name} className={s.track}>
          <div><strong>{a.name}</strong><span>{a.value}</span></div>
          <div className={s.bar}>
            <i style={{width:100*days/total+"%",animationDelay:i*.2+"s"}}/>
            {i===2 && <div className={s.weeks} aria-label="52 de dueluri propuse">{Array.from({length:Math.floor(total/7)},(_,j)=><i key={j} style={{animationDelay:420+j*25+"ms"}}/>)}</div>}
          </div>
        </div>;
      })}
    </div>
    <div className={s.rhythm}>{rhythm.map(r=><div key={r.name}><Tag kind={r.label}/><p>{r.name}</p></div>)}</div>
  </section>;
}

export function Next({script}:EndProps) {
  const {items,ask}=script.epilogue.next;
  return <section className={s.next}>
    <div className={s.kicker}><Mark type="wave"/> FAIMA <Tag kind="propunere"/></div>
    <div className={s.plan}>{items.map((item,i)=><div key={item.name} style={{animationDelay:i*135+"ms"}}>
        <strong>{item.name}</strong><p>{item.value}</p>
    </div>)}</div>
    <h1>{ask.split(" ").map((word,i)=><span key={word} style={{animationDelay:770+i*95+"ms"}}>{word} </span>)}</h1>
    <small>vizual generat cu AI · simulare</small>
  </section>;
}

export function Epilogue({script,view}:EndProps & {view:string}) {
  if(view==="epilog-bani")return <Revenue script={script}/>;
  if(view==="epilog-sezon")return <Year script={script}/>;
  return <Next script={script}/>;
}
