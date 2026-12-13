"use client";
import {useEffect,useState,type ReactNode} from "react";
import Image, {type StaticImageData} from "next/image";
import {Mark} from "@/components/app/StageArt";
import {intro} from "../trailer/season.json";
import * as photo from "./screens";
import "./deck.css";

// Complete these once the captain has published both destinations.
// The PDF also accepts ?repo=https://…&video=https://… at print time.
const links={repo:"", video:""};
const message="Scenariu demonstrativ · fără acord comercial atribuit";
const labels=["HACKSTAGE 2026","Problema","Cum funcționează","Platforma","Brief-ul","Asistentul FAIMA","Aprobările","Duelul","Bugetul","Gala FAIMA","Toată lumea câștigă","Sezonul","Global Records","Sursele datelor","Pilotul","Finala"];
const cash=(value:number)=>new Intl.NumberFormat("ro-RO").format(value)+" €";
const cashData=intro.money;
function Sheet({n,children,tone="red"}:{n:number;children:ReactNode;tone?:string}){
 return <section className="dfSheet" data-p={n} data-tone={tone} aria-label={labels[n-1]}>
 <header><div><Mark type="wave"/>FAIMA</div><span>{labels[n-1]}</span><span>{String(n).padStart(2,"0")} / {labels.length}</span></header>
 <div className="dfBody">{children}</div>
 <footer>{n===1?"HACKSTAGE 2026　 /　 Brand Partnerships":message}
 <span>{n===4?"Logo-uri folosite cu permisiunea organizatorilor":n===1?"Echipa MrPLENTY":"MrPLENTY　 /　 HACKSTAGE 2026"}</span></footer>
 </section>
}
function Screen({src,alt,rect}:{src:StaticImageData;alt:string;rect?:number[]}){
 const [x,y,w,h]=rect??[0,0,src.width,src.height];
 return <div className="dfStill" style={{aspectRatio:w+"/"+h}}><Image src={src} width={src.width} height={src.height} unoptimized loading="eager" alt={alt} style={{width:src.width/w*100+"%",height:"auto",left:-x/w*100+"%",top:-y/h*100+"%"}}/></div>;
}
function Stripe({gold=false}:{gold?:boolean}){
 return <div className="dfSound" aria-hidden>{Array.from({length:51},(_,i)=><i key={i} style={{height:32+Math.round((1-Math.abs(25-i)/26)*675*(.44+.56*Math.cos(i*.32)**2)),opacity:gold?.72:1}}/>)}</div>
}
function Chat(){
 return <div className="dfChat">{[["Brandul","Postezi pentru noi?"],["Artistul","Da."],["Brandul","Super. O punem și în reclamă."],["Managerul","Stai. Ce reclamă?"],["Juristul","Cine a aprobat asta?"]].map(([who,line],i)=><div key={i}><span>{who}</span><b>{line}</b></div>)}</div>
}
function Links(){
 const [urls,set]=useState(links);
 useEffect(()=>{
  const q=new URLSearchParams(location.search);
  const read=(k:keyof typeof links)=>{const u=q.get(k)||links[k];return /^https?:\/\/[^\s]+$/i.test(u)?u:""};
  const id=requestAnimationFrame(()=>set({repo:read("repo"),video:read("video")}));
  return ()=>cancelAnimationFrame(id);
 },[]);
 return <div className="dfLinks">{urls.repo&&<a href={urls.repo}>Codul proiectului ↗</a>}{urls.video&&<a href={urls.video}>Trailerul FAIMA ↗</a>}</div>
}
const team=[
 ["Brandul lansează provocarea.",photo.s02,[105,155,1230,575]],
 ["Artiștii acceptă participarea.",photo.s11,[0,350,800,600]],
 ["Artiștii intră în duel.",photo.s13,[410,136,620,492]],
 ["Câștigătorul ia următorul contract.",photo.s14,[42,167,1360,615]],
] as const;
function screens(){return [
<Sheet key={1} n={1}><Stripe/><div className="dfLead"><h1>FAIMA<span>.</span></h1>
<p>Un campionat anual între artiști, finanțat de branduri, cu finala la Gala FAIMA.</p>
<strong className="dfIdea">Brandurile plătesc. Artiștii se bat. Fanii decid. Gala încununează.</strong></div></Sheet>,
<Sheet key={2} n={2}><div className="dfSide"><div><h2>Artistul acceptă postarea.<br/><span>Cine aprobă reclama?</span></h2>
<p>Aprobările se pierd prin chaturi. Folosirea postării într-o reclamă cere un acord separat.</p></div><Chat/></div></Sheet>,
<Sheet key={3} n={3}><h2>De la provocare la următorul contract</h2><div className="dfSteps">{team.map(([line,src,rect],i)=>
 <div key={line}><Screen src={src} rect={[...rect]} alt={line}/><div><b>0{i+1}</b>{line}</div></div>)}</div><p>Duel și rezultate simulate.</p></Sheet>,
<Sheet key={4} n={4}><div className="dfHeading"><h2>Fiecare brand, <span>aplicația lui.</span></h2><p>Se creează în câteva secunde, cu culorile, fontul și stilul brandului. Fiecare dintre cei 36 de artiști Global Records are, la fel, aplicația lui.</p></div>
<Screen src={photo.s01} alt="Grila Alege brandul din Live Studio" rect={[28,65,1384,391]}/></Sheet>,
<Sheet key={5} n={5} tone="violet"><div className="dfSide"><div><h2>Un brief scris liber.<br/><span>24 de idei.</span></h2><p>Brandul scrie ce vrea să facă artiștii. FAIMA folosește regulile aplicației ca să propună 24 de idei și arată cum le-a generat.</p><strong>Din brief · reguli</strong></div>
<Screen src={photo.s23} alt="Trei propuneri pornind de la prietenia la munte" rect={[406,94,632,678]}/></div></Sheet>,
<Sheet key={6} n={6} tone="gold"><div className="dfSide"><div><h2>Buget depășit.<br/><span>Trei soluții.</span></h2>
<p>În exemplul Coca-Cola, drepturile pentru reclamă ridică totalul de la {cash(cashData.total)} la {cash(cashData.total+2000)}.</p>
<p>Brandul poate schimba înregistrarea, mări bugetul sau păstra doar postarea organică.</p></div>
<Screen src={photo.s07} alt="Soluțiile propuse de FAIMA pentru reclamă plătită" rect={[404,135,632,634]}/></div></Sheet>,
<Sheet key={7} n={7} tone="mint"><div className="dfSide"><div><h2>Patru roluri aprobă <span>aceeași versiune.</span></h2><p>Brandul, managerul, partenerul și titularul drepturilor aprobă condițiile. Dacă se schimbă condițiile, aprobările se reiau.</p><p>Acceptul artistului rămâne valabil pentru participare.</p></div>
<Screen src={photo.s12} alt="Campanie confirmată prin cele patru aprobări" rect={[404,172,632,564]}/></div></Sheet>,
<Sheet key={8} n={8}><div className="dfHeading"><h2>Ce decide <span>duelul?</span></h2><p>Contează vizualizările, continuările și rata de engagement.</p></div>
<strong className="dfFans">Fanii nu știu de FAIMA. Nu instalează nimic, nu se înscriu, nu plătesc. Engagement-ul lor obișnuit de pe TikTok, Instagram și YouTube decide duelul.</strong>
<div className="dfDouble"><Screen src={photo.s13} alt="Cursa Coca-Cola, patru artiști" rect={[406,222,628,459]}/><Screen src={photo.s25} alt="Duelul Essence, doi artiști" rect={[406,222,628,459]}/></div>
<p>Ritmul fiecărui artist este observat pe YouTube. Vizualizările sunt estimate, iar cursa este simulată.</p></Sheet>,
<Sheet key={9} n={9} tone="gold"><div className="dfSide"><div><h2>Creatorii primesc <span>{cashData.percents.toTalents*100}% din buget.</span></h2>
<p>Din {cash(cashData.total)}, creatorii primesc {cash(cashData.toTalents)}. Producția costă {cash(cashData.production)}, iar taxa brută FAIMA este de {cash(cashData.faimaGross)} ({cashData.percents.faimaGross*100}%).</p>
<p>Fanii plătesc {cash(cashData.fansPaid)}.</p><strong>Sume de exemplu. Partenerii stabilesc procentele.</strong></div>
<Screen src={photo.s15} alt="Împărțirea bugetului în aplicație" rect={[402,168,636,557]}/></div></Sheet>,
<Sheet key={10} n={10} tone="gold"><div className="dfHeading"><h2>Gala FAIMA acordă <span>5 trofee.</span></h2><p>Rezultatele campaniilor decid câștigătorii. Nu există vot.</p></div>
<div className="dfDouble"><Screen src={photo.s19} alt="Brandul anului"/><Screen src={photo.s20} alt="Artistul anului FAIMA"/></div><p>Sezon și trofee simulate.</p></Sheet>,
<Sheet key={11} n={11} tone="gold"><h2>Toată lumea <span>câștigă.</span></h2><div className="dfWin">{[
 ["Artiștii","Bani, contracte și trofee."],
 ["Brandurile","Engagement real. Revin la câștigători."],
 ["Platformele","Trafic în fiecare zi."],
 ["FAIMA","O taxă din fiecare campanie."],
 ].map(([who,what])=><div key={who}><b>{who}</b><p>{what}</p></div>)}</div><p className="dfNote">Fanii: 0 €, mereu.</p></Sheet>,
<Sheet key={12} n={12} tone="violet"><div className="dfSide"><div><h2>365 de zile <span>până la Gală.</span></h2><p>Dueluri în fiecare săptămână. Puncte tot anul. Trofeele se dau la Gala FAIMA.</p></div>
<div className="dfMoney"><b>De unde vin banii</b>{[
 ["Taxa din fiecare campanie","exemplu: 2%"],
 ["Abonamentul Club pentru brandurile care revin","propunere"],
 ["Partenerii și sponsorii Galei","propunere"],
 ["Rapoartele Radar pentru casele de discuri","propunere"],
 ].map(([what,tag])=><div key={what}><span>{what}</span><span className="dfTag">{tag}</span></div>)}</div></div></Sheet>,
<Sheet key={13} n={13} tone="mint"><div className="dfHeading"><h2>Un tool intern <span>pentru Global Records.</span></h2><p>Într-un singur panou intern, echipa vede toți artiștii, fiecare campanie și fiecare aprobare.</p></div>
<div className="dfDouble"><Screen src={photo.s21} alt="Radarul artiștilor" rect={[24,112,846,662]}/><Screen src={photo.s22} alt="Campaniile brandurilor" rect={[20,92,1400,800]}/></div>
<p>Radarul arată ritmul observat pe canalele oficiale YouTube.</p></Sheet>,
<Sheet key={14} n={14} tone="mint"><h2>De unde vin datele?</h2><table><tbody>{[
 ["Observat","Radar","Date publice de pe 36 de canale oficiale YouTube."],
 ["Reguli","Aprobări","Versiunile campaniei, aprobările și cele trei soluții."],
 ["Reguli","Idei și personalizare","Ideile pornesc de la brief. Regulile personalizează aplicațiile."],
 ["Estimat","Vizualizări","Proiecțiile din duel pornesc de la ritmul observat."],
 ["Simulat","Campionat","Duelul, engagementul, sezonul și trofeele."],
 ["Exemplu","Bugete","Toate sumele prezentate sunt exemple."],
 ].map(([label,title,text],i)=><tr key={title} data-kind={i}><td>{label}</td><th>{title}</th><td>{text}</td></tr>)}</tbody></table></Sheet>,
<Sheet key={15} n={15}><div className="dfPilot"><div>30<span> de zile</span></div><div><h2>Un brand testează <span>trei briefuri.</span></h2><p>Brandul trimite briefurile artiștilor unei case de discuri.</p><p>Măsurăm cât durează aprobarea și dacă brandul comandă din nou.</p></div></div></Sheet>,
<Sheet key={16} n={16} tone="gold"><div className="dfSide"><div><h2>Gala FAIMA.<br/>Toată lumea câștigă.</h2><h2><span>Cu ce brief începem?</span></h2><p>Echipa MrPLENTY e gata să construiască FAIMA împreună cu Global Records, începând cu pilotul de 30 de zile.</p><Links/></div>
<Screen src={photo.s26} alt="Finalul Galei" rect={[410,138,620,561]}/></div></Sheet>
]}
export default function Deck(){
 const [page,show]=useState(0);
 useEffect(()=>{
  const read=()=>{const p=Number(new URLSearchParams(location.search).get("p"));show(Number.isInteger(p)&&p>=1&&p<=labels.length?p:0)};
  const id=requestAnimationFrame(read);
  function keys(e:KeyboardEvent){
   const dir=e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:0;
   if(!dir||!page)return;e.preventDefault();
   const url=new URL(location.href);url.searchParams.set("p",String(Math.max(1,Math.min(labels.length,page+dir))));
   history.replaceState(null,"",url);read();
  }
  window.addEventListener("keydown",keys);window.addEventListener("popstate",read);
  return ()=>{cancelAnimationFrame(id);window.removeEventListener("keydown",keys);window.removeEventListener("popstate",read)}
 },[page]);
 return <main className="dfDeck" data-single={!!page}>{screens().map((sheet,i)=><div className="dfView" key={i} data-shown={!page||page===i+1}>{sheet}</div>)}</main>
}
