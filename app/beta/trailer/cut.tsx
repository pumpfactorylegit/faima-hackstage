import type {ReactNode} from "react";
import {Screening,type State} from "@/components/beta/session";
import {Logo, Mark, Board, Approvals, euros, simulatedHour} from "@/components/beta/ui";
import Brand from "@/components/beta/brand";
import Artist from "@/components/beta/artist";
import {Spotlight} from "@/components/beta/spotlight";
import {Audience} from "./feed";
import season from "./season.json";
import {localCopy} from "./covers";
const raw=localCopy(season);

type Shot=Exclude<keyof typeof raw,"race">;
const pick=(key:Shot)=>({...raw.intro,...raw[key]} as unknown as State);
export const base=pick('intro');
const final=pick("final");
const brief=pick("ideas").ideas!;
const clamp=(x:number)=>Math.min(1,Math.max(0,x));
const rise=(x:number)=>1-(1-clamp(x))**4;
function slide(t:number,d=580){
 const u=rise(t/d);
 return {opacity:u,transform:'translateZ(0) translateY('+((1-u)*90)+'px)'};
}
function Pulse({t}:{t:number}){
 return <div className="tcPulse">{Array.from({length:111},(_,i)=>{
 const h=12+Math.pow(Math.cos(i*.13+t/670),4)*380+Math.sin(i*.75+t/200)*44;
 return <i key={i} style={{height:Math.max(8,h)*rise((t-i*6)/450),opacity:.49+.3*Math.sin(i/15+t/600)}}/>
 })}</div>
}
function Word(){return <div className="tcWord"><Mark type="wave"/>FAIMA</div>}
const messages=[
 [0,'Brandul','Postezi pentru noi?'],[1600,'Artistul','Da.'],[2600,'Brandul','Super. O punem și în reclamă.'],
 [4220,'Managerul','Stai. Ce reclamă?'],[5420,'Juristul','Cine a aprobat asta?']
] as const;
const acts=[
 {at:20500,shot:"intro",title:"Brandul scrie",line:"un brief.",detail:"Coca-Cola intră în FAIMA."},
 {at:24000,shot:"ideas",title:"24 de idei.",line:"Brandul alege.",detail:"Din brief · reguli"},
 {at:27000,shot:"over",title:"Peste buget?",line:"3 soluții.",detail:"Drepturi pentru reclamă · exemplu"},
 {at:30500,shot:"ok",title:"Înregistrarea B.",line:"În buget.",detail:"Drepturi incluse · exemplu"},
 {at:33000,shot:"invite",title:"Brandul trimite",line:"provocarea.",detail:"Direct pe telefonul artistului."},
 {at:35000,shot:"live-hand",title:"Artistul",line:"acceptă.",detail:"Artistul alege dacă intră în duel."},
 {at:37500,shot:"accept",title:"Participarea",line:"e confirmată.",detail:"Urmează aprobarea condițiilor."},
 {at:50500,shot:"final",title:"Câștigătorul ia",line:"noul contract.",detail:"Brandul comandă din nou."},
] as const;
function Product({t}:{t:number}){
 const a=acts.filter(x=>x.at<=t).at(-1)!;
 const dt=t-a.at, key=a.shot, s=pick(key==="live-hand"?"invite":key);
 const copy=brief.brief.slice(0,Math.floor(clamp((dt-200)/1660)*brief.brief.length));
 const hero=key==="over" || key==="ok";
 const color=key==="over"?"#ff5770":key==="ok"?"#70f3b3":t<33000?"#ff4660":"#ffda87";
 const artist=t>=33000;
 const end=acts.find(x=>x.at>a.at)?.at??53000;
 const fly=key==="ideas"||key==="live-hand"||key==="intro"?clamp((t-end+535)/535)**3:0;
 const sway=key==="live-hand"||key==="ok"?-1:1;
 const tilt=(1-fly)*sway*((1-rise(dt/760))*44+7-dt*.003);
 const camera="perspective(1750px) translate3d("+((1-rise(dt/640))*290-490*fly)+"px,"+(fly*(key==="live-hand"?-312:100))+"px,"+(fly*1490-105+dt*.019)+"px) rotateY("+tilt+"deg) rotateZ("+(-tilt*.38)+"deg)";
 const tap=clamp((dt-(key==="over"?2920:1950))/493);
 const data=key==="intro"?{...s,brand:{...s.brand,app:{...s.brand.app,brief:copy}}}:s;
 return <Screening s={data}><div className="tcProduct" data-shot={key} style={{color}}>
 <div className="tcHalo"/>
 <div className="tcCopy" style={slide(dt,400)}>
 <div className="tcLabel"><Mark type="wave"/> {a.detail}</div>
 <div className="tcBig">{a.title}<br/><em>{a.line}</em></div>
 {hero&&<div className="tcNumber">{key==="over"?"+"+euros(s.campaign!.total-s.campaign!.budget):euros(s.campaign!.total)}</div>}
 {key==="intro"&&<div className="tcQuote">„{copy}{dt<1940?<span style={{opacity:Math.sin(dt/120)>.2?1:.2}}>▏</span>:"”"}</div>}
 {key==="ideas"&&<div className="tcIdeas">{brief.list.slice(0,3).map((b,i)=><div key={i} style={slide(dt-150-i*320)}><b>0{i+1}</b>{b.title}</div>)}</div>}
 </div>
 <div className="tcPhone" style={{transform:camera}}>
 <div className="mxEdge"/>
 <div className="tcGlass" style={{"--shineX":(105-115*rise(dt/1380))+"%"} as React.CSSProperties}>
  {artist?<Artist key={key} id="mara" scene={key==="live-hand"?"story-mara":undefined}/>:<Brand key={key==="intro"?copy:key} initial={-1}/>}
 {(key==="live-hand"||key==="over")&&<i className="tcTouch" style={{top:key==="over"?367:710,opacity:Math.sin(tap*Math.PI),transform:"scale("+(tap*2+.4)+")"}}/>}
 </div></div>
 </div></Screening>
}
function content(t:number):ReactNode {
 if(t<39500||t>=50500&&t<53000)return <Product t={t}/>;
 if(t<42500){
 const s=pick("confirmed"), c=s.campaign!;
 const approvals={...c.approvals};
 Object.keys(approvals).forEach((role,i)=>{approvals[role as keyof typeof approvals]=t>=39700+i*465});
 return <Screening s={s}><div className="tcApprove" style={slide(t-39450)}><div className="tcLabel">4 roluri aprobă aceeași versiune · v{c.version}</div>
 <div className="tcBig">{t<41500?"4 aprobări.":"Confirmată."}</div><Approvals c={{...c,approvals}}/></div></Screening>
 }
 if(t<48000){
 const dt=t-42500, i=Math.floor(clamp(dt/4900)*raw.race.length),d=i===raw.race.length?pick('won').duel!:raw.race[i] as unknown as NonNullable<State["duel"]>;
 return <Screening s={{...pick('confirmed'),duel:d}}><div className="tcDuel" style={slide(dt+50)}>
 <div className="tcLabel">TikTok　 Instagram　 YouTube<span>{simulatedHour(d.hour)} · simulat</span></div>
 <div className="tcBig">DUEL<em>.</em></div><div className="tcMeter"><div style={{width:clamp(dt/4900)*100+'%'}}/></div>
 <div className="core"><Board large/></div>
 <div className="tcLegend">Continuări și engagement simulate　 /　 Vizualizări estimate</div>
 </div></Screening>
 }
 if(t<50500||t>=55500&&t<63000){
 const gala=t>=55500,idx=gala?Math.min(4,Math.floor((t-55500)/1100)):-1,dt=t-(gala?55500+idx*1100:48000);
 return <Screening s={gala?final:pick("won")} award={idx}><div className="theatre tcWinner" style={{transform:"scale("+(1+.105*(1-rise(dt/450)))+")"}}><Spotlight frozen gala={gala}/></div></Screening>;
 }
 return null;
}
const order=[2,11,21,0, ...[1,5,7,9,13,16,23,14,24,3,17,28,12,35,18,26,34,8,22,6,25,30,19,10,20,15,4,29,31,32,33,27]];
const decimal=(v:number)=>String(v).padStart(2,"0");
const randomAt=(i:number)=>Math.abs(Math.sin(i*17.7351+9.34)*3475.431)%1;

// Letters are independent planes. Two clipped slices drift apart at a cut.
function Impact({age,text,size,exit=0}:{age:number;text:string;size:number;exit?:number}){
 return <div className="mxImpact" style={{fontSize:size}}>
 {Array.from(text).map((letter,i)=>{
  const u=rise((age-Math.min(i*13,126))/245),v=1-u;
  return <span key={i} style={{opacity:u,transform:'translate3d('+v*(i%2?34:-34)+'px,'+v*80+'px,'+v*490+'px) rotateX('+v*68+'deg)'}}>
  {exit===0?(letter===" "?"\u00a0":letter):[0,1].map(k=><span key={k} style={{position:k?"absolute":"relative",inset:0,display:"inline-block",clipPath:k?"polygon(0 60%,100% 38%,100% 100%,0 100%)":"polygon(0 0,100% 0,100% 39%,0 61%)",transform:"translate("+(k?-1:1)*exit*125+"px,"+(k?1:-1)*exit*randomAt(i)*200+"px)"}}>{letter===" "?"\u00a0":letter}</span>)}
  </span>
 })}
 </div>
}
function Sparks({age,n=110}:{age:number;n?:number}){
 return <div className="mxSparks">{Array.from({length:n},(_,i)=>{
 const f=randomAt(i),progress=clamp(age/(1300+2300*f)),angle=i*2.399963;
 const r=(.4+randomAt(i+10))*1060*(1-(1-progress)**3),x=Math.cos(angle)*r,y=Math.sin(angle)*r*.58+360*progress**2;
 return <i key={i} style={{opacity:Math.sin(progress**.45*Math.PI)*(.5+f*.48),transform:"translate3d("+x+"px,"+y+"px,"+(330*f)+"px) rotate("+angle+"rad) scaleX("+(1+(1-progress)**7*12)+")",width:2+f*7,height:2+f*3}}/>
 })}</div>
}
// A three-dimensional array of 68 polished struts. Perspective projection
// and depth sorting turn the crown teeth into a helical FAIMA trophy.
function Gold({t}:{t:number}){
 const m=rise((t-800)/2220),spin=t*.0016, lines=Array.from({length:68},(_,i)=>{
 const a=i/68*Math.PI*2+spin, top=210+155*Math.cos((a-spin)*5);
 const points=Array.from({length:16},(_,j)=>{
 const u=j/15,theta=a+m*u*3.85,r=(1-m)*(260+62*u)+m*(120-78*Math.sin(u*Math.PI)+75*u);
 const z=r*Math.cos(theta), k=1300/(1300-z);
 return {x:480+k*r*Math.sin(theta),y:460+k*((1-m)*(178-u*top)+m*(305-u*(565+74*Math.cos(a-spin)))+z*.22),z};
 });
 return {d:points.map(({x,y},j)=>(j?"L":"M")+x.toFixed(2)+" "+y.toFixed(2)).join(" "),z:points[8].z,i,light:Math.cos(a*4+t/260)};
 }).sort((a,b)=>a.z-b.z);
 return <svg className="mxGold" viewBox="0 0 960 920" aria-hidden>
 <defs><linearGradient id="au" x1="0" x2="0.35" y1="0" y2="1">
 {["#fffbd8","#e7992e","#844112","#ffdc78","#ffffde","#f19926","#732e09","#fbb649"].map((v,i)=><stop key={i} offset={i/7} stopColor={v}/>)}
 </linearGradient></defs>
 {lines.map(l=><g key={l.i} opacity={.69+.27*l.light}><path d={l.d} stroke="#401600" strokeWidth="17" fill="none"/><path d={l.d} stroke="url(#au)" strokeWidth="14" strokeLinecap="round" fill="none"/><path d={l.d} stroke="#fffacc" strokeWidth={2+l.light*1.6} fill="none"/></g>)}
 <ellipse cx="480" cy={630+141*m} rx={271-142*m} ry={62-36*m} fill="none" stroke="url(#au)" strokeWidth="33"/>
 </svg>
}
function Headliner({t}:{t:number}){
 const k=t<11000?Math.floor((t-8000)/750):4+Math.floor((t-11000)/250);
 const a=base.roster[order[k]],age=(t-8000)%(k<4?750:250);
 const title=a.name.toLocaleUpperCase("ro");
 return <div className="mxStar" style={{backgroundImage:"url("+a.thumbnail+")"}}>
 <div className="mxCredit"><Mark type="wave"/> GLOBAL RECORDS <span>{decimal(k+1)} / 36</span></div>
 <div className="mxName" style={{fontSize:Math.min(265,2200/title.length),transform:"translateX("+(1-rise(age/158))*-110+"px)"}}>{title}</div>
 <div className="mxDash" style={{width:100*(k+1)/36+"%"}}/>
 </div>
}
function BrandHit({t}:{t:number}){
 const idx=[1,2,3,4,5,6,7,0][Math.min(7,Math.floor((t-21000)/500))],b=base.brands[idx],age=(t-21000)%500;
 const zoom=idx===0?1+14*clamp((t-24700)/300)**4:1;
 return <div className="mxBrand" data-slot={idx} style={{background:b.color}}>
 <div className="mxLogo" style={{transform:"perspective(1600px) rotateY("+(-25*(1-rise(age/205)))+"deg) scale("+(zoom*(.86+.25*rise(age/360)))+")"}}><Logo brand={b}/></div>
 <div className="mxCaption">{b.name}</div></div>
}
function Podium({age}:{age:number}){
 const result=pick("won").duel!.rows;
 return <div className="mxPodium"><div className="mxPodiumTitle"><Impact age={age-300} text="DE PE 4 PE 1." size={162}/></div>
 <div className="mxRanks">{result.slice(0,3).map((r,i)=>{
 const f=rise((age-215-i*70)/920),side=[0,-1,1][i],w=550,h=460-85*i;
 const place=i;
 return <div key={r.id} style={{width:w+(1-f)*720,height:173+(h-173)*f,flexDirection:f<.48?"row":"column",alignItems:"center",transform:"translate3d("+(side*(w+12)*f)+"px,"+((place-2)*190*(1-f))+"px,"+(i===0?80:0)+"px)"}}>
 {i===0&&f>.55&&<Mark type="crown"/>}<span>{Math.round(place)+1}</span><b>{r.name}</b><strong>{r.score.toLocaleString("ro-RO")} pct.</strong></div>
 })}</div><Sparks age={age}/></div>
}
function Master({t}:{t:number}):ReactNode{
 if(t<5500){
  const k=t<1520?0:t<2190?1:t<3510?2:t<4420?3:4;
  const [at,role,line]=messages[k];
  const age=t-[480,1520,2190,3510,4420][k];
  return <div className="mxVoid" data-at={at}>{age>=0&&<div className="mxMsg" key={role} style={{opacity:rise(age/130),transform:"perspective(1450px) translateZ("+(-185*(1-rise(age/310))+age*.033)+"px)"}}><span>{role}</span><b>{line}</b></div>}</div>
 }
 if(t<9000)return <div className="mxIssue"><div style={slide(t-5460)}>Aprobările se pierd prin chaturi.</div><b style={slide(t-6070)}>Artistul a acceptat postarea.<br/>Reclama cere un acord separat.</b></div>;
 if(t<13500)return <><Pulse t={t-9000}/><div className="mxLock" style={{transform:"scale("+(1+.23*(1-rise((t-9000)/320)))+")"}}><Word/><div style={slide(t-9110)}>Campionatul anual al artiștilor<br/>finanțat de branduri, cu finala la Gala FAIMA.</div></div></>;
 if(t<20500)return <Headliner t={t<16500?t-5500:11000+(t-16500)*2}/>;
 if(t<22000)return <><div className="tcWall">{base.roster.map((a,i)=><div key={a.id} style={{opacity:rise((t-20500-i*8)/260),background:"center / cover url("+a.thumbnail+")"}}/>)}</div><div className="mxTitle"><Impact age={t-20400} text="36 DE ARTIȘTI" size={215} exit={clamp((t-21820)/180)}/><b>GLOBAL RECORDS</b></div></>;
 if(t<26000)return <BrandHit t={t-1000}/>;
 if(t<28000)return <div className="mxTitle"><Impact age={t-25940} text="8 BRANDURI" size={242} exit={clamp((t-27800)/200)}/><b>Aplicația funcționează acum pe telefoane.</b></div>;
 if(t<43500){
 const timings=[[28000,20500],[30500,24000],[33000,27000],[36000,30500],[38000,33000],[39500,35000],[42000,37500],[43500,39500]];
 const pos=timings.findIndex(x=>x[0]>t)-1;
 const [start,a]=timings[pos], [end,b]=timings[pos+1];
 return <Product t={a+(t-start)/(end-start)*(b-a)}/>;
 }
 if(t<46500)return content(t-4000);
 if(t<48000)return <div className="mxTitle"><Impact text="DUEL" age={t-46460} size={485} exit={clamp((t-47700)/300)}/><b>TikTok　　 Instagram　　 YouTube</b></div>;
 if(t<50000){
 const progress=(t-48000)/2000;
 return <div className="mxRace" style={{transform:"perspective(1700px) rotateY("+(-14*(1-rise(progress*3)))+"deg) scale("+(.93+.068*progress**5)+")"}}>{content(42515+progress*3980)}</div>;
 }
 if(t<59500)return <Audience ms={t-50000} from={raw.race[44].rows} to={raw.race[53].rows}/>;
 if(t<61500){
 const dt=t-59500,left=Math.pow(1-clamp(dt/2000),2);
 return <div className="mxFinish" style={{transform:"scale("+(1+dt*.000045)+")"}}><b>AMI　1.797　 /　 ALEX VELEA　1.652</b>
 <div>00<span>:</span>00<span>.{decimal(Math.floor(left*99))}</span></div>
 <strong>ULTIMA SECUNDĂ</strong></div>;
 }
 if(t<62200)return <Audience ms={t-50000} from={raw.race[44].rows} to={raw.race[53].rows} finish={pick("won").duel!.rows}/>;
 if(t<63500)return <Podium age={t-62200}/>;
 if(t<65500)return <>{content(48000+t-63500)}<Sparks age={t-63500}/></>;
 if(t<67500)return <Product t={50500+t-65500}/>;
 if(t<70500)return <div className="mxCash"><div>Din fiecare campanie · exemplu de {euros(final.money.total)}</div>
 <b>FAIMA încasează {final.money.percents.faimaGross*100}% brut.</b>
 <div className="mxMoney">{[["Creatori",final.money.toTalents],["Producție",final.money.production],["FAIMA",final.money.faimaGross]].map(([label,n],i)=><div key={label} style={slide(t-67500-i*130)}>{label}<strong>{euros(Number(n))}</strong></div>)}</div>
 <div>Venitul se repetă când brandul comandă din nou.</div></div>;
 if(t<73000)return <div className="mxForge"><div><div className="mxYear">{Math.round(1+364*rise((t-70500)/1770))} zile</div><b>GALA FAIMA</b><div>5 trofee · sezon simulat</div></div><Gold t={(t-70500)*1.2}/><Sparks age={t-70500}/></div>;
 if(t<79500){
 const dt=t-73000, i=Math.min(4,Math.floor(dt/875));
 return <>{content(55500+i*1100+Math.min(1040,dt-i*875))}<Sparks age={dt-i*875} n={i===4?180:45}/></>;
 }
 if(t<83000)return <div className="mxPayoff"><div>Toată lumea câștigă.</div>{[["Platformele","primesc interacțiuni."],["Artiștii","câștigă contracte."],["Brandurile","ajung la fani."],["Fanii","participă gratuit."]].map(([who,what],i)=><div key={who} style={slide(t-79500-120*i,365)}><b>{who}</b>{what}</div>)}</div>;
 if(t<85500)return <div className="mxPilot"><Impact age={t-82940} size={200} text="PILOT DE 30 DE ZILE"/><b>Un brand. Trei briefuri. Măsurăm timpul de aprobare.</b></div>;
 if(t<88000)return <div className="mxClose"><b>Instrumentul intern global pentru Global Records</b>{["Orice brand,","orice artist,","aceeași platformă."].map((x,i)=><Impact key={x} age={t-85500-i*325} text={x} size={173}/>)}</div>;
 return <div className="mxVoid"><div className="mxQuestion" style={{opacity:rise((t-88040)/420)}}>Cu ce brief începem?</div></div>
}
export function Cut({t}:{t:number}){
 const hits=[9000,13500,20500,22000,26000,28000,33000,36000,43500,46500,48000,50000,58200,61500,63500,70500,73000,76500,79500,83000,85500];
 const flash=Math.max(...hits.map(h=>t>=h?1-rise((t-h)/320):0));
 return <Screening s={base}><div className="tcFrame master" data-gold={t>=61500} data-dark={t<5500||t>=88000}>
 <Master t={t}/>
 {t>=5500&&t<88000&&<><div className="mxGrain" style={{backgroundPosition:Math.floor(t/65)*23+"px "+Math.floor(t/65)*19+"px"}}/>
 <div className="mxFlash" style={{opacity:flash*.45}}/>
 <div className="tcLegal">Scenariu demonstrativ · fără acord comercial atribuit<span>{t>=46500&&t<79500?"Sezon simulat":"FAIMA"}　 /　 Vizual AI</span></div></>}
 </div></Screening>
}
