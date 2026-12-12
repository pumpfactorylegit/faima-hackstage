"use client";
import {useLayoutEffect,useRef,type ReactNode,type CSSProperties} from "react";
import {type DemoStep} from "@/lib/demo";
import {PAID_EXTRA} from "@/lib/logic";
import {type Script,fmt} from "./DemoData";
import {Wordmark} from "./BrandPhone";
import {Mark} from "./StageArt";
import {Tag} from "./ui";
import {Ideas,Revenue,Year,Next} from "./Finale";
import f from "./Handsets.module.css";

export {Ideas as ProposalWall, Revenue as Daily,Year,Next as Pilot};
const cues:Record<string,[string,string,number]>={
 intrebarea:["INTRĂ COCA-COLA","FAIMA îi creează aplicația, cu AI.",-1],
 "casa-de-discuri":["ARTIȘTII","Patru artiști. Patru aplicații.",1],
 ideile:["24 DE IDEI","Coca-Cola alege una.",-1],
 organic:["50.000 €","Bugetul. Postare aprobată.",-1],
 platit:["52.000 €","Reclamă plătită. Aprobarea cade.",-1],
 "inregistrarea-b":["50.000 €","Înregistrarea B. Se aprobă din nou.",-1],
 oferta:["PROVOCAREA","Pleacă spre 4 artiști.",1],
 accepta:["ACCEPT","Alex Velea intră primul.",1],
 aprobarea:["CONFIRMATĂ","4 din 4 aprobări.",-1],
 duelul:["DUEL","Fanii decid.",2],
 banii:["1.000 € FAIMA","0 € plătesc fanii.",0],
 revine:["CONTRACT NOU","Câștigătorul semnează.",1],
 gala:["GALA FAIMA","Finala anului. Trofeul. Toată lumea câștigă.",0],
 "bani-zilnic":["BANI ÎN FIECARE ZI","Din fiecare campanie.",0],
 sezonul:["365 DE ZILE","Un duel pe săptămână, până la Gală.",0],
 urmeaza:["PILOT: 30 DE ZILE","Cu ce brief începem?",0]
};
function Headline({title}:{title:string}){
 const ref=useRef<HTMLSpanElement>(null);
 useLayoutEffect(()=>{
   const el=ref.current,box=el?.parentElement;
   if(!el||!box)return;
   const fit=()=>{el.style.transform="scaleX("+Math.min(1,box.clientWidth/el.offsetWidth)+")"};
   fit();
   const observer=new ResizeObserver(fit);
   observer.observe(box);observer.observe(el);
   return ()=>observer.disconnect();
 },[title]);
 return <h1 className={f.headline}><span ref={ref}>{title}</span></h1>;
}

// Indicațiile sunt exclusiv vizuale.
export function Narration({step,children,ready,typing}:{step:DemoStep;children:ReactNode;ready:boolean;typing:string|null}){
 const [title,line,direction]=cues[step.id];
 const money=step.brandView==="drepturi"||step.id==="banii";
 const left=direction===-1||direction===2;
 const right=direction>0;
 const hero=step.id==="organic"&&!ready?(typing||"€"):title;
 const caption=step.id==="organic"&&!ready?"Bugetul campaniei":line;
 return <>
  <div className={f.bridge}><span>Pentru brand</span><i/><Wordmark/><i/><span>Pentru artist</span></div>
  <div className={f.cue} key={"cue-"+step.id}>
    <Headline title={hero}/>
    <div className={f.line}>{left&&<i data-left="" aria-hidden="true"/>}{caption}{right&&<i aria-hidden="true"/>}</div>
    {money&&<div className={f.source}><Tag kind="exemplu"/>{step.id==="banii"&&" brut"}</div>}
  </div>
  {children}
 </>;
}

export function Opening({script}:{script:Script}){
 return <div className={f.opening}>
   <div className={f.record} aria-hidden="true"><div><span style={{maskImage:"url("+script.brandProfile.logo+")"}}/></div></div>
   <div className={f.wave} aria-hidden="true">{Array.from({length:76},(_,i)=><i key={i} style={{height:10+Math.abs(Math.cos(i*.38)*Math.sin(i*.18))*86+"%",animationDelay:-i*.16+"s"} as CSSProperties}/>)}</div>
 </div>;
}

export function BudgetStory({id,ready,cap}:{id:string;ready:boolean;cap:number}){
 const risk=id==="platit"&&ready||id==="inregistrarea-b"&&!ready;
 const fixed=id==="inregistrarea-b"&&ready;
 const approved=id==="organic"&&ready||id==="platit"&&!ready;
 return <div className={f.rights} data-risk={risk} data-fixed={fixed}>
  <div><b>v{fixed?3:risk?2:1}</b><span>Înregistrarea {fixed?"B":"A"}</span><strong>{approved?1:0}/4 aprobări</strong></div>
  <div className={f.limit}><i key={String(ready)}/></div>
  <div><span>Plafon · {fmt(cap)} €</span><b>{risk?"+"+fmt(PAID_EXTRA.A)+" € peste plafon":fixed?"Drepturi incluse":"Postare organică"}</b></div>
  <strong key={String(ready)}><Mark type={risk?"cross":approved?"verified":"clock"}/>{risk?"Aprobare anulată":approved?"Brand aprobat":fixed?"Aprobări noi":"În așteptare"}</strong>
 </div>;
}
