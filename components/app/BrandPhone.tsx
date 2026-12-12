"use client";
import {useState,type CSSProperties,type ReactNode} from "react";
import {appFont} from "@/lib/fonts";
import {PAID_EXTRA} from "@/lib/logic";
import {fmt,useLiveDemo,type Script} from "./DemoData";
import type {DemoContext} from "./Demo";
import {Mark} from "./StageArt";
import f from "./Handsets.module.css";

export function Wordmark(){
  return <span className={f.wordmark}><svg viewBox="0 0 36 36" aria-hidden="true"><g transform="skewX(-11)" stroke="currentColor" strokeWidth="4.3" strokeLinecap="round"><path d="M7 16v9M14 8v22M21 4v27M28 10v12M35 9v6"/></g></svg>FAIMA<span>.</span></span>;
}

const symbols={
  home:"M3 10 12 3l9 7v11h-6v-7H9v7H3Z",
  grid:"M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z",
  music:"M4 10v5M8 5v14M12 2v20M16 7v10M20 9v6",
  account:"M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 1 1 16 0Z",
};
function Symbol({id}:{id:keyof typeof symbols}){
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={symbols[id]}/></svg>;
}

type Shell={practice?:boolean;side:"brand"|"artist";script:Script;muted:boolean;children:ReactNode;onMenu:()=>void;onHome:()=>void;onAction:()=>void};
export function Handset({practice,side,script,muted,children,onMenu,onHome,onAction}:Shell){
  const brand=side==="brand", person=script.artistApps.mara;
  const name=brand?script.brand:person.name;
  return <section className={f.device} data-side={side} data-rest={muted} aria-label={"Telefonul "+(brand?"Coca-Cola":"lui Alex Velea")}
    style={{"--tint":brand?script.brandApp.theme.primary:person.theme.primary,"--skin":brand?"#190d13":person.theme.surface} as CSSProperties}>
    <div className={f.glass}>
      <div className={f.system} aria-hidden="true"><time>9:41</time><i/>
        <svg viewBox="0 0 72 16" fill="currentColor"><path d="M0 11h3v4H0zM5 8h3v7H5zM10 5h3v10h-3zM15 2h3v13h-3Z"/><path d="M23 6q9-8 18 0M26 9q6-5 12 0M29 12q3-3 6 0" fill="none" stroke="currentColor" strokeWidth="2.2"/><circle cx="32" cy="14" r="1.4"/><rect x="46" y="2.5" width="23" height="11" rx="3" fill="none" stroke="currentColor"/><rect x="48" y="4.5" width="18" height="7" rx="1"/><path d="M70 6h2v4h-2Z"/></svg>
      </div>
      <header className={f.appHeading}><Wordmark/><div>personalizată de AI<br/>pentru <b style={appFont(brand?"brand":"mara")}>{name}</b></div></header>
      <div className={f.screen}>{children}</div>
      <nav inert={practice} className={f.dock} aria-label={"Navigare "+name}>
        <button type="button" onClick={onHome} aria-label={brand?(script.current===0?"Reia intrarea Coca-Cola":"Campaniile mele"):"Reia profilul Alex Velea"}><Symbol id="home"/>Acasă</button>
        <button type="button" onClick={onAction}><Symbol id="music"/>{brand?"Provocări":"Scenă"}</button>
        <button type="button" onClick={onMenu}><Symbol id={brand?"grid":"account"}/>{brand?"Meniu":"Profil"}</button>
      </nav>
      <div className={f.homeLine} aria-hidden="true"/>
    </div>
  </section>;
}
type Props={demo:DemoContext;menu:number|null;setMenu:(i:number|null)=>void};
export function BrandScreen({demo,menu,setMenu}:Props){
  const {script,step,ready,typing,pressed,launch,next}=demo;
  const {brandApp:app,brandProfile:profile}=script;
  const [picked,pick]=useState(0);
  const live=useLiveDemo();
  const id=step.id;
  const chosen=app.challenges[picked]??app.challenges[0];
  const creative=app.ideas[0];
  
  const press=step.press?.pane==="brand"?step.press.label:undefined;
  const active=step.type&&(!ready || id==="ideile");
  const field=active&&<div className={f.field}><small>{step.type?.field}</small><p>{ready?step.type?.text:typing}<i hidden={ready}/></p></div>;
  const fee=launch.budget.find(row=>row.key==="faima")?.amount??0;
  const logo=<div className={f.sponsor}><span role="img" aria-label={profile.name} style={{maskImage:"url("+profile.logo+")"}}/><b>{profile.name}<Mark type="verified"/></b><small>{app.source}</small></div>;
  let content:ReactNode;
  if(menu!==null){
    content=<div className={f.menu}>{logo}<h3>Meniu</h3>{app.sections.map((item,i)=><button type="button" key={item} aria-expanded={menu===i} onClick={()=>setMenu(menu===i?null:i)}>{item}<span>↗</span></button>)}</div>;
  }else if(id==="intrebarea"){
    content=<div className={f.start}>
      <div className={f.splash}>{logo}<div className={f.pitch}><p>{profile.role} · {profile.market}</p><h3>{app.tagline}</h3></div><small>vizual generat cu AI · simulare</small></div>
      <div className={f.discover}>
        <button type="button" onClick={()=>setMenu(1)}>Provocări <span>↗</span></button>
        <b>{chosen.title}</b><p>{chosen.hook}</p>
        <div>{app.challenges.map((idea,i)=><button key={idea.title} type="button" onClick={()=>pick(i)} aria-label={"Previzualizează "+idea.title} aria-pressed={i===picked}/>)}</div>
      </div>
      <div className={f.signUp} aria-hidden="true"><small>Cont de brand</small><h3>Înscriere</h3>
        {app.onboarding.map((o,i)=><p key={o.label} style={{animationDelay:i*280+120+"ms"}}><Mark type={o.done?"check":"clock"}/>{o.label}</p>)}
      </div>
    </div>;
  }else if(id==="casa-de-discuri"){
    content=<div className={f.stack}><h3>Artiști</h3><span>Global Records · Radar</span>
      <div className={f.list}>{Object.values(script.artistApps).map((person,i)=><button key={person.id} type="button" onClick={()=>setMenu(2)} style={{...appFont(person.id),color:person.theme.primary,animationDelay:i*100+"ms"}}><b>{person.name}</b><span>↗</span></button>)}</div></div>;
  }else if(id==="accepta"){
    const artist=script.artistApps.mara;
    content=<div className={f.stack}>
      <h3>Participare</h3>
      <div className={f.amount}><strong>{ready?4:0}/4</strong><p>{ready?"Au acceptat provocarea":"Ofertă trimisă"}</p></div>
      {ready&&<div className={f.brief} data-selected><small>Propunere · {artist.source}</small><h3 style={appFont(artist.id)}>{artist.name}</h3><p>{artist.challengeSpin}</p></div>}
    </div>;
  }else if(id==="ideile"){
    content=<div className={f.stack}>{field}<div className={f.brief} data-selected={ready}>
      <small>Bursa · {ready?"Campanie":"Propunere"} · {app.ideasSource}</small>
      <h3>{creative.title}</h3><p>{creative.hook}</p></div></div>;
  }else if(step.brandView==="drepturi"){
    const risk=id==="platit",ok=id==="inregistrarea-b",organic=id==="organic";
    const amount=launch.cap+(risk&&ready||ok&&!ready?PAID_EXTRA.A:0);
    content=<div className={f.stack} data-alarm={risk&&ready?"risk":ok&&ready?"ok":""}>
      <h3>{creative.title}</h3>
      <div className={f.amount}><small>Bugetul campaniei · exemplu</small>
        <strong>{organic&&!ready?<>{typing}<i/></>:fmt(amount)+" €"}</strong>
        <p>{risk&&ready?"+"+fmt(amount-launch.cap)+" € peste plafon":ok&&ready?"În plafon · drepturi incluse":"Înregistrarea "+(ok&&ready?"B":"A")}</p></div>
      {risk?field||<p>{step.type?.text}</p>:<p>{organic?"Postare organică":"Postare + 14 zile de reclamă plătită"}</p>}
      <b className={f.version}>v{ok&&ready?3:(risk&&ready)||(ok&&!ready)?2:1} · Aprobări {(organic&&ready)||(risk&&!ready)?1:0}/4</b>
    </div>;
  }else if(id==="oferta"){
    content=<div className={f.stack}><h3>Trimite provocarea</h3>{field||<p>{step.type?.text}</p>}<b>4 artiști · Global Records</b></div>;
  }else if(id==="aprobarea"){
    content=<div className={f.stack}><small>Versiunea {launch.version}</small><h3>{creative.title}</h3>
      <div className={f.amount}><strong>{ready?4:0}/4</strong><p>Aprobări</p></div><p>4 participări confirmate</p></div>;
  }else if(id==="duelul"){
    const frame=script.duel.frames[live?.frame??0];
    const total=frame.rows.reduce((sum,r)=>sum+r.continuations,0);
    const top=script.duel.frames.at(-1)!.rows.reduce((sum,r)=>sum+r.continuations,0);
    content=<div className={f.stack}><small>Duel · simulat</small><h3>{creative.title}</h3>
      <div className={f.amount}><strong><span>{frame.at}</span></strong><p>din 48 h</p></div><div className={f.fans}><b key={total}>{fmt(total)} continuări</b><div><i style={{transform:"scaleX("+total/Math.max(1,top)+")"}}/></div><p>Fanul trimite linkul cu finalul refrenului. Continuarea validată aduce puncte artistului.</p></div></div>;
  }else if(id==="banii"){
    const rows=script.duel.frames.at(-1)!.rows;
    content=<div className={f.stack}>
      <h3>Raport la 48 h</h3><p>{creative.title}</p>
      <div><small>Vizualizări · estimat</small><h4>{fmt(rows.reduce((n,r)=>n+r.views,0))}</h4></div>
      <div><small>Continuări · simulat</small><h4>{fmt(rows.reduce((n,r)=>n+r.continuations,0))}</h4></div>
      <b>Fanii participă gratuit.</b></div>;
  }else if(id==="revine"){
    content=<div className={f.stack}><small>Comandă nouă · exemplu</small>
      <h3>{creative.title}</h3><div className={f.amount}><strong>{fmt(fee)} €</strong><p>Taxa brută FAIMA</p></div>
      <p>Pentru prima campanie. A doua comandă este simulată.</p></div>;
  }else if(id==="bani-zilnic"){
    content=<div className={f.stack}><h3>Venituri FAIMA</h3>{script.epilogue.money.math.map(row=><div key={row.line}><small>{row.label}</small><h4>{row.value}</h4><p>{row.line}</p></div>)}</div>;
  }else if(id==="urmeaza"){
    const chapters=[["casa-de-discuri","Radarul artiștilor"],["ideile","Bursa de idei"],["organic","Buget și drepturi"],["oferta","Provocarea"],["duelul","Duelul live"],["banii","Raportul campaniei"],["gala","Gala FAIMA"]];
    content=<div className={f.chapters}><h3>Revezi în FAIMA</h3>
      {chapters.map(([key,title])=><button type="button" key={key} onClick={()=>demo.replay(key)}>{title}<span>↗</span></button>)}
    </div>;
  }else{
    content=<div className={f.stack}><small>Propunere</small><h3>{id==="gala"?"Gala FAIMA":"Sezonul FAIMA"}</h3>
      <div className={f.medal}><Mark type="crown"/></div>
      <p>{id==="sezonul"?script.epilogue.season.rhythm[0].name:"Brandul revine la artistul câștigător"}</p><b>{creative.title}</b></div>;
  }
  const done:Record<string,string>={ideile:"Campanie aleasă",organic:"Postare aprobată",platit:"Aprobare anulată","inregistrarea-b":"Aprobări noi",oferta:"Provocare trimisă",aprobarea:"Campanie confirmată",revine:"Comandă trimisă"};
  return <div className={f.brand} style={appFont("brand")} data-brand-step={id}>
    {menu===null&&id!=="intrebarea"&&logo}
    <div key={menu===null?id:"menu"} className={f.brandBody}>{content}</div>
    {menu===null&&press&&<button type="button" className={f.cta} data-demo-press={press} data-pressed={pressed===press}
      disabled={ready} aria-label={ready?done[id]:press} data-done={ready} data-alert={id==="platit"&&ready} onClick={next}>
      {ready?<><Mark type={id==="platit"?"cross":"check"}/>{done[id]}</>:press}</button>}
  </div>;
}
