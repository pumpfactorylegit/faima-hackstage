"use client";

import { createContext, useContext, useEffect, useRef, useState, type CSSProperties } from "react";
import type { DemoStep } from "@/lib/demo";

import { appFont } from "@/lib/fonts";
import type { FaimaState, Launch, RadarEntry } from "@/lib/types";
import { fmt, NumberRoll, useLiveDemo, type Script } from "./DemoData";
import { Tag } from "./ui";
import { ArtistPhone } from "@/app/app/artist/Phone";
import { Handset, BrandScreen } from "./BrandPhone";
import { Narration, Opening, ProposalWall, BudgetStory, Daily, Year, Pilot } from "./Narrator";
import f from "./Handsets.module.css";
import { Entrance } from "./Entrance";
import { Mark } from "./StageArt";
import s from "./Show.module.css";

export interface DemoContext {
  script:Script;
  step:DemoStep;
  state:FaimaState;
  launch:Launch;
  ready:boolean;
  typing:string|null;
  pressed:string|null;
  next:()=>void;
  replay:(id:string)=>void;
}
const Context=createContext<DemoContext|null>(null);
export const DemoProvider=Context.Provider;
function useDemo() {
  const d=useContext(Context);
  if (!d) throw new Error("Lipsește DemoProvider");
  return d;
}

function identity(data:Script,id:string): CSSProperties {
  const { theme }=data.artistApps[id];
  return { "--artist":theme.primary, "--accent":theme.accent, "--surface":theme.surface,
    "--face":appFont(id).fontFamily, "--slant":id==="lia"?"italic":"normal" } as CSSProperties;
}
function Name({id}:{id:string}) {
  const { script }=useDemo();
  return <strong className={s.name} style={identity(script,id)}>{script.cast[id].name}</strong>;
}
function Photo({id}:{id:string}) {
  const {script}=useDemo();
  const person=script.cast[id];
  const [failed,setFailed]=useState("");
  return <span className={s.photo} style={identity(script,id)}>
    {person.thumbnail && person.thumbnail!==failed ?
      // eslint-disable-next-line @next/next/no-img-element
      <img src={person.thumbnail} width={480} height={360} alt={person.name+" · clip oficial"} referrerPolicy="no-referrer" onError={()=>setFailed(person.thumbnail??"")}/>
      : <b>{person.name.split(" ").map(w=>w[0]).join("")}</b>}
  </span>;
}

function BrandSection({index,close}:{index:number;close:()=>void}) {
  const {script,launch}=useDemo();
  const app=script.brandApp;
  const [detail,setDetail]=useState(0);
  const [artist,setArtist]=useState<string|null>(null);
  const opener=useRef<HTMLButtonElement|null>(null);
  const backToList=()=>{
    setArtist(null);
    requestAnimationFrame(()=>opener.current?.focus({preventScroll:true}));
  };
  useEffect(()=>{
    function escape(event:KeyboardEvent) {
      if(event.key!=="Escape" || event.defaultPrevented) return;
      event.preventDefault();
      if(artist) backToList(); else close();
    }
    window.addEventListener("keydown",escape);
    return ()=>window.removeEventListener("keydown",escape);
  },[artist,close]);
  const campaign=app.challenges[0];
  const phase=(id:string)=>script.current>=script.steps.findIndex(step=>step.id===id);
  const completed=phase("banii");
  const accepted=phase("accepta");
  const approved=phase("aprobarea");
  const ids=Object.keys(script.cast);
  const numbers=script.duel.frames.at(-1)?.rows ?? [];
  const sum=(field:"views"|"continuations")=>numbers.reduce((n,r)=>n+r[field],0);
  const item=app.challenges[detail];
  return <>
  <aside inert={!!artist} className={s.drawer} aria-label={app.sections[index]}>
    <div className={s.between}>
      <h2>{app.sections[index]}</h2>
      <button type="button" onClick={close} aria-label="Închide secțiunea"><Mark type="cross"/></button>
    </div>
    {index===0 && <>
      <div className={s.brandCampaign}><small>Campanie · {script.brandProfile.market}</small><strong>{campaign.title}</strong><p>{campaign.hook}</p></div>
      <div className={s.smallData}>
        <div><small>Participare</small><b>{accepted?<NumberRoll value={ids.length} duration={1120}/>:0}/{ids.length}</b></div>
        <div><small>Aprobări</small><b>{approved?4:phase("organic")&&!phase("platit")?1:0}/4</b></div>
        <div><small>Stare · simulare</small><b>{completed?"Încheiată":approved?"Confirmată":phase("oferta")?"În curs":"Propunere"}</b></div>
      </div>
    </>}
    {index===1 && <>
      <div className={s.pick}>{app.challenges.map((challenge,i)=><button type="button" key={challenge.title} aria-pressed={detail===i} onClick={()=>setDetail(i)}>{challenge.title}</button>)}</div>
      <div className={s.brandCampaign} key={detail}><small>Propunere · {app.source}</small><strong>{item.title}</strong><p>{item.hook}</p></div>
      <p>{app.audience}</p>
    </>}
    {index===2 && <div className={s.roster}>{ids.map(id=><article key={id} style={identity(script,id)}>
      <Photo id={id}/><div><Name id={id}/><p>{script.artistApps[id].challengeSpin}</p></div>
      <button type="button" className={s.openArtist} aria-label={"Deschide profilul "+script.cast[id].name}
        onClick={event=>{opener.current=event.currentTarget;setArtist(id)}}><span aria-hidden>↗</span></button>
    </article>)}</div>}
    {index===3 && <>
      <div className={s.between}><p>{completed?"Clasament final":"În așteptarea duelului"}</p><Tag kind="simulat"/></div>
      <div className={s.roster}>{(completed?numbers.map(row=>row.id):ids).map((id,i)=><article key={id} style={identity(script,id)}>
        <Photo id={id}/><div><Name id={id}/><p>{completed?fmt(numbers[i].score)+" puncte":accepted?"Participare confirmată":"În așteptare"}</p></div>
      </article>)}</div>
      <p>{script.duel.formula}</p>
    </>}
    {index===4 && <>
      <div className={s.brandCampaign}><small>Plafon · exemplu</small><strong>{fmt(launch.cap)} €</strong><p>Participarea fanilor este gratuită.</p></div>
      <div className={s.smallData}>
        <div><small>Taxa brută FAIMA</small><b>{fmt(launch.budget.find(row=>row.key==="faima")?.amount??0)} €</b></div>
        <div><small>Premiul creativ</small><b>{fmt(launch.budget.find(row=>row.key==="premiu")?.amount??0)} €</b></div>
        <div><small>Plătit de fani</small><b>0 €</b></div>
      </div>
    </>}
    {index===5 && <>
      <div className={s.brandCampaign}><small>Raport · {campaign.title}</small><strong>{completed?"Rezultate la 48 h":"În pregătire"}</strong>
        <p>{completed?"Date agregate pentru toți artiștii.":"Rezultatele apar după încheierea duelului."}</p>
      </div>
      <div className={s.smallData}>
        <div><small>Vizualizări · estimat</small><b>{completed?fmt(sum("views")):"—"}</b></div>
        <div><small>Continuări · simulat</small><b>{completed?fmt(sum("continuations")):"—"}</b></div>
        <div><small>Participanți · simulat</small><b>{accepted?ids.length:"—"}</b></div>
      </div>
    </>}
  </aside>
  {artist && <ArtistProfile key={artist} selected={artist} ids={ids} select={setArtist} back={backToList} origin="Artiști"/>}
  </>;
}

function DrawCurve({entry}:{entry?:RadarEntry}) {
  const series=entry?.series;
  if (!series || series.length<2) return null;
  const t0=Date.parse(series[0].t), duration=Math.max(1,Date.parse(series[series.length-1].t)-t0);
  const gain=Math.max(1, series[series.length-1].v-series[0].v);
  const line=series.map(p=>((Date.parse(p.t)-t0)/duration*220).toFixed(1)+","+(54-(p.v-series[0].v)/gain*48).toFixed(1)).join(" ");
  return <svg viewBox="0 0 220 58" preserveAspectRatio="none" className={s.curve} aria-label="Ritmul observat al clipului" role="img">
    <polygon points={"0,58 "+line+" 220,58"} fill="currentColor" opacity=".1"/>
    <polyline points={line} pathLength={1} stroke="currentColor" strokeWidth={3} strokeLinejoin="round" fill="none"/>
  </svg>;
}

function ArtistProfile({selected,ids,select,back,origin}:{
  selected:string; ids:string[]; select:(id:string)=>void; back:()=>void; origin:"Radar"|"Artiști"
}) {
  const {script}=useDemo();
  const app=script.artistApps[selected];
  const panel=useRef<HTMLDivElement>(null);
  useEffect(()=>{panel.current?.focus({preventScroll:true})},[]);
  return <div ref={panel} tabIndex={-1} role="region" aria-label={"Profil "+app.name} className={s.artistApp} style={identity(script,selected)}>
      <Entrance app={app}/>
      <Photo id={selected}/>
      <div className={s.artistPanel}>
        <div className={s.between}><div className={s.inline}><Mark type="wave"/> {app.headline} <Tag kind={app.source}/></div>
          <button type="button" onClick={back}>← {origin}</button>
        </div>
        <div className={s.artistDetails}>
          <Name id={selected}/>
          <p>{app.vibe.join(" · ")}</p>
          <div className={s.artistSpin}><small>{origin==="Radar"?"Provocarea artistului":"Provocarea "+script.brand} · propunere</small>
            <b>{app.challengeSpin}</b></div>
          <div className={s.artistMetric}><b>{fmt(script.cast[selected].viewsPerHour??0)}</b> vizualizări pe oră <Tag kind="observat"/></div>
        </div>
        <div className={s.artistNav}>{ids.map(id=><button type="button" key={id} aria-pressed={id===selected} style={identity(script,id)}
          onClick={()=>select(id)}><Name id={id}/></button>)}</div>
      </div>
    </div>;
}

function Radar() {
  const {script,state:{radar}}=useDemo();
  const [selected,setSelected]=useState<string|null>(null);
  const opener=useRef<HTMLButtonElement|null>(null);
  function back(){
    setSelected(null);
    requestAnimationFrame(()=>opener.current?.focus({preventScroll:true}));
  }
  useEffect(()=>{
    if(!selected)return;
    const escape=(event:KeyboardEvent)=>{
      if(event.key==="Escape"&&!event.defaultPrevented){event.preventDefault();back()}
    };
    window.addEventListener("keydown",escape);
    return ()=>window.removeEventListener("keydown",escape);
  },[selected]);
  const ids=Object.keys(script.cast).sort((a,b)=>(script.cast[b].viewsPerHour??0)-(script.cast[a].viewsPerHour??0));
  return <section className={s.radar}>
    <div className={s.castHead}>
      <div className={s.cap}><span><Mark type="wave"/> Casa de discuri · Global Records</span></div>
      <div className={s.dataNote}><b>Radar <Tag kind="observat"/></b></div>
    </div>
    <div className={s.radarCards} inert={!!selected}>{ids.map((id,i)=>{
      const person=script.cast[id], entry=radar?.entries.find(row=>row.artist===person.name);
      const app=script.artistApps[id];
      return <article key={id} style={{...identity(script,id),animationDelay:i*340+"ms"}}>
        <Photo id={id}/>
        <Name id={id}/>
        <div className={s.vibe}><b>{app.headline}</b><p>{app.vibe.join(" · ")}</p></div>
        <div className={s.rate}>{person.viewsPerHour==null ? "—" : <NumberRoll value={person.viewsPerHour} duration={900} delay={i*340}/>}</div>
        <p>vizualizări pe oră</p>
        <DrawCurve entry={entry}/>
        <div className={s.origin}>Aplicație AI <Tag kind={app.source}/></div>
        <button type="button" className={s.openArtist} onClick={event=>{opener.current=event.currentTarget;setSelected(id)}} aria-label={"Deschide profilul "+person.name}><span aria-hidden>↗</span></button>
      </article>;
    })}</div>
    <div className={s.between}><p>YouTube · {radar?.readings} citiri · {radar?.channels} canale</p><p>{radar && [radar.from,radar.to].map(t=>new Date(t).toLocaleTimeString("ro-RO",{timeZone:"Europe/Bucharest", hour:"2-digit",minute:"2-digit"})).join(" — ")} · București</p></div>
    {selected && <ArtistProfile key={selected} selected={selected} ids={ids} select={setSelected} back={back} origin="Radar"/>}
  </section>;
}

function Offer() {
  const {script,ready,step}=useDemo();
  const sent=step.id==="accepta"||ready;
  const accepted=step.id==="accepta"&&ready;
  const ids=Object.keys(script.cast);
  return <section className={s.offer}>
    <div className={s.delivery}>
      {sent && <svg className={s.routes} viewBox="0 0 800 78" preserveAspectRatio="none" aria-hidden>
        {ids.map((id,i)=>{
          const x=(i+.5)*812/ids.length-6;
          const from=400+(i-(ids.length-1)/2)*10;
          return <path key={id} d={`M${from} 0 C${from} 44 ${x} 23 ${x} 78`} fill="none"
            stroke={script.artistApps[id].theme.primary} strokeWidth="2.5" strokeLinecap="round" pathLength={1}/>;
        })}
      </svg>}
    </div>
    <div className={s.recipients}>{ids.map((id,i)=><article key={id} style={identity(script,id)}>
      <Photo id={id}/><Name id={id}/>
      {accepted?<b className={s.acceptSeal} style={{animationDelay:i*300+"ms"}}>ACCEPTĂ</b>:
        <span className={s.receipt} data-sent={sent}>{sent?"Ofertă primită":"În așteptare"}</span>}
    </article>)}</div>
    <div className={s.totals}><div>Participare <b data-on={accepted}>{accepted?<NumberRoll value={ids.length} duration={1120}/>:0}/{ids.length}</b></div>
      <span>·</span><div>Campanie <b>0/4</b></div></div>
  </section>;
}

const roleNames:Record<string,string>={brand:"Brandul",manager_ro:"Managerul",partener_it:"Partenerul",titular_drepturi:"Titularul drepturilor"};
function Approval() {
  const {ready,launch}=useDemo();
  const version=launch.version;
  return <section className={s.approval}>
    <div className={s.between}><h1>Aprobările campaniei</h1><span className={s.version}>v{version}</span></div>
    <div className={s.seals}>{launch.requiredApprovals.map((role,i)=><div key={role} data-lit={ready} style={{animationDelay:i*220+"ms"}}>
      <Mark type={ready?"verified":"clock"}/><b>{roleNames[role]??role}</b>
    </div>)}</div>
    <div className={s.sealResult}>{ready ? <b>CONFIRMATĂ · VERSIUNEA {version}</b> : <span>Se așteaptă aprobarea</span>}</div>
    <div className={s.totals}><div>Participare <b data-on>4/4</b></div><span>·</span><div>Campanie <b data-on={ready}>{ready?4:0}/4</b></div></div>
  </section>;
}

function Duel() {
  const {script}=useDemo();
  const live=useLiveDemo();
  const {frames,feed,formula}=script.duel;
  const k=live?.frame??0;
  const frame=frames[k];
  const event=feed[frame.eventIndex];
  const finished=k===frames.length-1;
  const leader=frame.rows[0];
  const rows=Object.keys(script.cast).map(id=>frame.rows.find(r=>r.id===id)!);
  return <section className={s.duel} data-won={finished}>
    <div className={f.faceoff} aria-hidden="true">
      {rows.map(r=><div key={r.id} style={identity(script,r.id)}><Photo id={r.id}/><Name id={r.id}/></div>)}
      <b>VS</b><strong>DUELUL A ÎNCEPUT</strong>
    </div>
    <div className={s.between}>
      <h1><i/>{finished?"Duel încheiat":"Duel live"} <span>· {script.brand}</span></h1>
      <span className={s.inline}>{frame.at} / 48 h <Tag kind="simulat"/></span>
    </div>
    <div className={s.scoreHint}><b>Puncte FAIMA</b><span>Vizualizări <Tag kind="estimat"/></span><span>Engagement și continuări <Tag kind="simulat"/></span></div>
    <div className={s.raceRows}>
      {rows.map(r=>{
        const prior=frames[Math.max(0,k-1)].rows.find(x=>x.id===r.id);
        const climbed=prior && prior.rank>r.rank;
        return <article key={r.id} style={{...identity(script,r.id), transform:"translateY("+(r.rank===1?0:22+(r.rank-2)*12)+"cqh)"}}
          data-rank={r.rank} data-id={r.id}>
          <div className={s.raceLine}>
            {climbed && <i key={k} className={s.flash}/>}
            <b className={s.place}>{finished&&r.rank===1?<Mark type="crown"/>:r.rank}</b>
            <Photo id={r.id}/>
            <div className={s.raceName}>
              <Name id={r.id}/>
              <p><NumberRoll value={r.views}/> viz. · {fmt(r.engagement)}% eng. · <NumberRoll value={r.continuations}/> continuări</p>
              <div><i style={{transform:"scaleX("+r.score/Math.max(1,leader.score)+")"}}/></div>
            </div>
            <div className={s.score}><NumberRoll value={r.score}/> <small>pt.</small></div>
          </div>
        </article>;
      })}
    </div>
    <div className={s.ticker} key={k}>
      {finished ? <><Mark type="crown"/><Name id={leader.id}/><span>semnează contractul următor</span></> :
        <><Tag kind={event.label}/><div><Name id={event.artistId}/> {event.text}</div></>}
    </div>
    <p className={s.formula}>{formula}</p>
  </section>;
}

export function DemoSeasonBoard() {
  const {script}=useDemo();
  const season=script.season;
  return <section className={s.standings}>
    <div className={s.between}><b>Sezonul FAIMA</b><Tag kind="simulat"/></div>
    <div className={s.between}><span>Clasament</span><span>Puncte</span></div>
    <ol>{season.rows.map((r,i)=><li key={r.id} style={{...identity(script,r.id),animationDelay:i*85+"ms"}}>
      <b>{r.rank}</b><Photo id={r.id}/><Name id={r.id}/><strong><NumberRoll value={r.points}/></strong>
    </li>)}</ol>
    <div className={s.inline}><Mark type="crown"/> Gala FAIMA · {season.total-season.day} de zile</div>
  </section>;
}

function Money() {
  const {launch}=useDemo();
  const {budget}=launch;
  const rows=[
    ["Talente",budget.filter(b=>b.key.startsWith("onorariu_")).reduce((t,b)=>t+b.amount,0)],
    ...[["recompense","Comunități"],["premiu","Premiu"],["productie","Producție"],["faima","Taxa brută FAIMA"]].map(([key,title])=>[title,budget.find(b=>b.key===key)?.amount??0]),
  ] as [string,number][];
  const total=rows.reduce((total,row)=>total+row[1],0);
  return <section className={s.money}>
    <div className={s.between}><h1>Bugetul campaniei</h1><Tag kind="exemplu"/></div>
    <div className={s.moneyHero}><b><NumberRoll value={total} suffix=" €"/></b><div><b>0 €</b> plătesc fanii</div></div>
    <div className={s.budgetBar}>{rows.map(([name,value],i)=><i key={name} style={{flexGrow:value,animationDelay:i*115+"ms"}}/>)}</div>
    <div className={s.legend}>{rows.map(([name,value],i)=><div key={name} style={{animationDelay:i*115+"ms"}}>
      <small><i/>{name}</small><b><NumberRoll value={value} suffix=" €"/></b>
    </div>)}</div>
    <div className={s.between}><p>Onorariile trec prin contractele existente.</p><Tag kind="exemplu"/></div>
  </section>;
}

function Repeat() {
  const {script,launch,ready:sent}=useDemo();
  const fee=launch.budget.find(b=>b.key==="faima")?.amount??0;
  return <section className={s.repeat}>
    <div className={s.between}><h1>Comanda următoare</h1><Tag kind="exemplu"/></div>
    <p>Raport · {script.brand} revine la câștigătorul duelului.</p>
    <div className={s.fee}>+<NumberRoll value={fee} suffix=" €"/><span>brut FAIMA</span></div>
    <p>Taxa primei campanii. A doua comandă este simulată.</p>
    {sent && <div className={s.ticket}><Mark type="verified"/><b>Contract nou</b><span>{script.brand} × FAIMA</span><span>→</span></div>}
  </section>;
}

const wins=[["Platformele","Engagement"],["Artiștii","Bani și contracte"],["Competiția","Bani în joc"],["Prestigiul","Trofeul acasă"]];
function Gala() {
  const {script}=useDemo();
  return <section className={s.gala}>
    <div className={s.spots} aria-hidden><i/><i/></div>
    <div className={s.galaHero}>
      <div>
        <span className={s.inline}><Tag kind="propunere"/></span>
        
        <p>Gala FAIMA e finala sezonului: la sfârșitul anului, cei mai buni artiști primesc trofeele pe scenă, în fața brandurilor și a fanilor.</p>
      </div>
      <span className={s.artSource}>vizual generat cu AI · simulare</span>
    </div>
    <div className={s.finalists}>
      {script.season.rows.map((r,i)=><article key={r.id} style={{...identity(script,r.id),animationDelay:360+i*130+"ms"}}>
        <Photo id={r.id}/><Name id={r.id}/>
      </article>)}
    </div>
    <div className={s.wins}>{wins.map(([who,what],i)=><div key={who} style={{animationDelay:1050+i*140+"ms"}}><small>{who}</small><b>{what}</b></div>)}</div>
    <div className={s.coda}><span>Fanii nu plătesc nimic. <b>{script.epilogue.next.ask}</b></span></div>
  </section>;
}

function Center() {
  const {step,script,ready,typing,pressed,launch}=useDemo();
  const view=step.brandView;
  const special = view === "duel" ? <Duel/> : view === "gala" ? <Gala/> : null;
  let scene=special;
  if(view==="onboarding")scene=<Opening script={script}/>;
  if(view==="label")scene=<Radar/>;
  if(view==="ideas")scene=<ProposalWall script={script} ready={ready} typing={typing} pressed={pressed}/>;
  if(view==="drepturi")scene=<BudgetStory id={step.id} ready={ready} cap={launch.cap}/>;
  if(view==="oferta")scene=<Offer/>;
  if(view==="aprobarea")scene=<Approval/>;
  if(step.id==="banii")scene=<Money/>;
  if(step.id==="revine")scene=<Repeat/>;
  if(step.id==="bani-zilnic")scene=<Daily script={script}/>;
  if(step.id==="sezonul")scene=<Year script={script}/>;
  if(step.id==="urmeaza")scene=<Pilot script={script}/>;
  return <Narration step={step} ready={ready} typing={typing}>
    <div key={step.id} className={s.left+" "+f.scene}>{scene}</div>
  </Narration>;
}

function Pair() {
  const demo=useDemo();
  const {step,script,pressed,next,ready}=demo;
  const live=useLiveDemo();
  const rank=step.id==="duelul"?script.duel.frames[live?.frame??0]?.rows.find(r=>r.id==="mara")?.rank:undefined;
  const current=script.steps[script.current].id;
  const status=current==="oferta"?"trimisa":current==="accepta"||current==="aprobarea"?"acceptata":"none";
  const [menu,setMenu]=useState<number|null>(null);
  const [profile,setProfile]=useState(false);
  const [intro,setIntro]=useState(0);
  const [artistReplay,setArtistReplay]=useState(0);
  const board=step.id==="banii" || step.id==="bani-zilnic" || (step.id==="revine"&&!ready);
  const muteBrand=["casa-de-discuri","accepta","duelul","gala","sezonul"].includes(step.id)||(step.id==="revine"&&ready);
  const muteArtist=["ideile","organic","platit","inregistrarea-b","aprobarea"].includes(step.id);
  const close=()=>{setMenu(null);setProfile(false)};
  const [previous,setPrevious]=useState(step.id);
  if(previous!==step.id){
    setPrevious(step.id);setMenu(null);setProfile(false);setArtistReplay(0);
  }
  useEffect(()=>{
    const key=(e:KeyboardEvent)=>{if(e.key==="Escape"&&!e.defaultPrevented&&!(menu!==null&&menu>=0))close()};
    window.addEventListener("keydown",key);
    return ()=>window.removeEventListener("keydown",key);
  },[menu]);
  return <div className={f.stage} data-phase={step.id} data-ready={ready} data-place={rank}>
    <Handset side="brand" script={script} muted={muteBrand} onMenu={()=>{setProfile(false);setMenu(menu===null?-1:null)}}
      onHome={()=>{close();if(step.id==="intrebarea")setIntro(n=>n+1);else setMenu(0)}} onAction={()=>{setProfile(false);setMenu(menu===1?null:1)}}>
      <BrandScreen key={intro} demo={demo} menu={menu} setMenu={setMenu}/>
    </Handset>
    <div className={f.middle}>
      <Center/>
      {menu!==null && menu>=0 && <div className={s.left+" "+f.overlay} style={{...appFont("brand"),"--brand":script.brandApp.theme.primary} as CSSProperties}>
        <BrandSection key={menu} index={menu} close={()=>setMenu(null)}/>
      </div>}
      {profile && <div className={s.left+" "+f.overlay}><ArtistProfile key={artistReplay} ids={["mara"]} selected="mara" select={()=>setArtistReplay(n=>n+1)} origin="Radar" back={()=>setProfile(false)}/></div>}
    </div>
    {board?<div className={f.board} data-board={step.id}><DemoSeasonBoard/></div>:
      <Handset side="artist" script={script} muted={muteArtist} onMenu={()=>{setMenu(null);setProfile(!profile)}}
        onHome={()=>{close();setArtistReplay(n=>n+1)}} onAction={()=>{setMenu(null);setProfile(!profile)}}>
        <ArtistPhone key={artistReplay} artistId="mara" status={status} onAccept={next} pressed={pressed==="Accept"}/>
      </Handset>}
  </div>;
}

export function Presentation(){return <Pair/>}
