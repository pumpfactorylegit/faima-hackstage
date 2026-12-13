import stadium from "@/components/beta/stadium.webp";
import venues from "@/components/beta/venues.webp";
import beach from "@/components/beta/beach.webp";
import type {State} from "@/components/beta/session";

const clamp=(v:number)=>Math.min(1,Math.max(0,v));
const ease=(v:number)=>{const f=clamp(v);return f*f*(3-2*f)};
const paths=["M12 21C9 18 2 14 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8c0 6-7 10-10 13Z","M4 17a9 9 0 1 1 7 4L3 22Z","M2 19Q3 10 13 9V3L23 12L13 20V14Q6 14 2 19Z"];
function Icon({n}:{n:number}){return <svg viewBox="0 0 24 24" fill="currentColor"><path d={paths[n]}/></svg>}
const gestures=[1460,2310,3010];
function Clip({n,t}:{n:number;t:number}){
 const song=n%3===1;
 return <div className="sfClip" data-song={song}>
 {song?<div className="sfVideo" style={{backgroundImage:"url("+stadium.src+")",transform:"scale("+(1.04+t*.000027)+")"}}/>:
 <div className="sfVideo" style={{backgroundImage:"url("+(n%3===0?beach:venues).src+")",backgroundSize:n%3===0?"cover":"360% auto",backgroundPosition:n%3===0?"center":"100% 50%"}}/>}
 <div className="sfText"><strong>{song?"♫ Alex Velea":n%3===0?"@apus":"@sunet"}</strong>
 <div>{song?"Vara cu prietenii":n%3===0?"Seară la mare":"Din studio"}</div><b>♫　Sunet original</b></div>
 <div className="sfActions">{gestures.map((at,i)=>{
 const elapsed=t-at,active=song&&elapsed>=0,hit=active?Math.sin(Math.PI*clamp(elapsed/370)):0;
 return <div key={i} style={{transform:"scale("+(1+.4*hit)+")",color:active?["#ff355e","#60f2d6","#fdcf62"][i]:"white"}}><Icon n={i}/><b>{[812,41,123][i]+Number(active)}</b>
 {hit>0&&<i style={{transform:"scale("+(1+elapsed/180)+")",opacity:hit}}/>}</div>
 })}</div>
 {song&&gestures.map((at,i)=>{
 const dt=t-at,u=clamp(dt/695);
 return u>0&&u<1?<div key={i} className="sfPop" style={{opacity:Math.sin(Math.PI*u)**.5,transform:"translateY("+(-78*u)+"px) scale("+(.65+.49*Math.sin(u*Math.PI))+")"}}>{i===1?<span className="sfNote">Super!</span>:<Icon n={i}/>}</div>:null;
 })}
 </div>
}
function Device({t,index}:{t:number;index:number}){
 const local=index===0&&t<4460?t:((t*(1.4+(index*37%12)*.15)+index*751)%4480);
 const swipe=ease((local-200)/485)+ease((local-3710)/525);
 return <div className="sfDevice"><div className="sfScreen">
 <div className="sfRail" style={{transform:"translate3d(0,"+(-swipe*100)+"%,0)"}}>
 {[0,1,2].map(n=><Clip key={n} n={n+(index%4)*3} t={local}/>)}</div>
 <div className="sfNotch"/><div className="sfNav">Urmărești　 <b>Pentru tine</b></div><i className="sfHome"/>
 </div></div>
}
type Rows=NonNullable<State["duel"]>["rows"];
export function Audience({ms,from,to,finish}:{ms:number;from:Rows;to:Rows;finish?:Rows}){
 const count=ms<4460?1:ms<6250?10:50;
 const beats=[1460,2310,3010,4470,4940,5420,5820,6250,6510,6770,7020,7220,7400,7560,7710,7850,7970];
 const index=beats.filter(at=>ms>=at).length-1;
 const last=index<0?0:ms-beats[index],pulse=index<0?0:Math.sin(Math.PI*clamp(last/365));
 const weights=[.039,.094,.19,.28,.34,.39,.45,.53,.58,.64,.69,.74,.78,.86,.92,.97,1];
 const fraction=index<0?0:(weights[index-1]??0)+(weights[index]-(weights[index-1]??0))*ease(last/130);
 const data=from.map(x=>{
  const target=to.find(row=>row.id===x.id)!.score;
  const f=x.id==="mara"?fraction:clamp((ms-3880)/4220);
  const final=finish?.find(row=>row.id===x.id)?.score??target;
  return {...x,score:Math.round(x.score+(target-x.score)*f+(final-target)*ease((ms-11500)/420))}
 }).sort((a,b)=>b.score-a.score);
 if(ms>=8200&&!finish)return <div className="sfZero"><div>Fanii plătesc</div><b style={{transform:"scale("+(1+.38*(1-ease((ms-8200)/240)))+")"}}>0 €</b></div>;
 return <div className="sfSplit">
 <div className="sfHalf" data-count={count}>
 {Array.from({length:count},(_,i)=><Device key={i} t={ms} index={i}/>)}
 </div>
 <div className="sfPanel">
 <div className="sfInfo"><b>FAIMA</b> Engagement simulat</div>
 <div className="sfTitle">{finish?<>Alex Velea<br/>trece în față.</>:ms<4000?<>Fanii nu știu<br/>de FAIMA.</>:ms<6200?<>Nu instalează<br/>nimic.</>:<>Ei decid<br/>duelul.</>}</div>
 <div className="sfBoard">{from.map(x=>{
 const rank=data.findIndex(r=>r.id===x.id),value=data[rank].score;
 const focus=x.id==="mara";
 return <div className="sfRow" key={x.id} data-focus={focus} style={{transform:"translateY("+rank*100+"%) scale("+(1+(focus?pulse*.045:0))+")",zIndex:focus?1:0}}>
 <div style={{width:100*value/data[0].score+"%"}}/><span>{rank+1}</span><b>{x.name}</b>
 {focus&&index>=0&&<i style={{opacity:Math.max(pulse,.22)}}><Icon n={index%3}/></i>}
 <strong>{value.toLocaleString("ro-RO")}</strong></div>
 })}</div>
 <div className="sfEnd">TikTok　　 Instagram　　 YouTube</div>
 </div></div>
}
