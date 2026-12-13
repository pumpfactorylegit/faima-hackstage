"use client";
import {useEffect,useState,type ReactNode} from "react";
import Image, {type StaticImageData} from "next/image";
import {Mark} from "@/components/app/StageArt";
import {intro} from "../trailer/season.json";
import * as photo from "./screens";
import stars from "./stars";
import podium from "@/components/beta/gala.webp";
import festival from "@/components/beta/stadium.webp";
import send from "./send.jpg";
import ideas from "./ideas.jpg";
import live from "./live.jpg";
import engagement from "@/docs/prezentare/capturi/27-telefon-brand-engagement-live.jpg";
import offer from "@/docs/prezentare/capturi/28-telefon-artist-oferta-live.jpg";
import todo from "@/docs/prezentare/capturi/29-telefon-artist-ce-ai-de-facut.jpg";
import race from "@/docs/prezentare/capturi/30-telefon-artist-duel-pasi.jpg";
import studio from "./studio.jpg";
import demo from "./demo.jpg";
import "./deck.css";

// Complete these once the captain has published both destinations.
// The PDF also accepts ?repo=https://…&video=https://… at print time.
const links={repo:"", video:""};
const message="Scenariu demonstrativ · fără acord comercial atribuit";
const labels=["HACKSTAGE 2026","În fiecare zi","De la demo la produs","Problema","De la provocare la următorul contract","Platforma","Brief-ul","Asistentul FAIMA","Aprobările","Ce decide duelul?","Bugetul","Gala FAIMA","Toată lumea câștigă","Sezonul","Global Records","Sursele datelor","De ce câștigă","Pilotul","Finala"];
const cash=(value:number)=>new Intl.NumberFormat("ro-RO").format(value)+" €";
const cashData=intro.money;
const year = 52;
const rate = Math.round(cashData.percents.faimaGross * 100);
const creatorRate = Math.round(cashData.percents.toTalents * 100);
function Sheet({n,children,tone="red"}:{n:number;children:ReactNode;tone?:string}){
 return <section className="dfSheet" data-p={n} data-tone={tone} aria-label={labels[n-1]}>
 <header><div><Mark type="wave"/>FAIMA</div><span>{labels[n-1]}</span><span>{String(n).padStart(2,"0")} / {labels.length}</span></header>
 <div className="dfBody">{children}</div>
 <footer>{n===1?"HACKSTAGE 2026　 /　 Brand Partnerships":message}
 <span>{n===1?"Echipa MrPLENTY":"MrPLENTY　 /　 HACKSTAGE 2026"}</span></footer>
 </section>
}
function Screen({src,alt,rect}:{src:StaticImageData;alt:string;rect?:number[]}){
 const [x,y,w,h]=rect??[0,0,src.width,src.height];
 return <div className="dfStill" style={{aspectRatio:w+"/"+h}}><Image src={src} width={src.width} height={src.height} unoptimized loading="eager" alt={alt} style={{width:src.width/w*100+"%",height:"auto",left:-x/w*100+"%",top:-y/h*100+"%"}}/></div>;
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
const team = [
  ["Brandul trimite provocarea.", send, [0, 0, 400, 273]],
  ["Artistul acceptă pe telefon.", offer, [0, 110, 400, 645]],
  ["Filmează după indicațiile primite.", todo, [0, 0, 400, 561]],
  ["Postează și cheamă fanii în duel.", race, [0, 0, 400, 630]],
] as const;

const cycle = [
  ["Brandul plătește.", "Bugetul finanțează campania și include taxa FAIMA."],
  ["Artiștii se bat.", "Sunt plătiți să publice pe TikTok, Instagram și YouTube."],
  ["Fanii decid.", "Reacțiile lor schimbă clasamentul. Fanii nu plătesc nimic."],
  ["Câștigătorul semnează.", "Obține contractul următor și puncte pentru Gală."],
  ["Brandul comandă din nou.", "Un nou contract pentru artist. O nouă taxă pentru FAIMA."],
] as const;

function SeasonWheel(){
  return <div className="dfWheel" aria-hidden="true">
    <svg viewBox="0 0 700 700" fill="none">
      <circle cx="350" cy="350" r="220" stroke="#ffda8b" strokeOpacity=".25" strokeWidth="2"/>
      <circle cx="350" cy="350" r="202" stroke="#ffda8b" strokeOpacity=".54" strokeWidth="12" strokeDasharray="2 9.02"/>
      {cycle.map(([title], i) => <g key={title} transform={`rotate(${i * 72} 350 350)`}>
        <path d="M401 85 A270 270 0 0 1 578 205" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
        <path d="M556 202 L584 215 L585 184" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="350" cy="80" r="42" stroke="#ffda8b" strokeWidth="3" fill={i === 4 ? "#ffda8b" : "#1e1b19"}/>
      </g>)}
    </svg>
    {cycle.map(([title],i)=><b key={title} style={{transform:`rotate(${72*i}deg) translateY(-270px) rotate(${-72*i}deg)`}}>0{i+1}</b>)}
    <div><span>365</span>zile de competiție</div>
  </div>
}
const progress = [
  ["Brandul", "Doar Coca-Cola. Scenariu fix.", "8 branduri pregătite. Orice alt brand se poate înscrie pe loc."],
  ["Cine conduce", "Echipa urma 16 pași prestabiliți.", "Juriul alege brandul și dictează brief-ul."],
  ["Ideile", "Aceleași 24 de idei la fiecare rulare.", "24 de idei alese în funcție de tema și obiectivul brief-ului."],
  ["Artiștii", "4 artiști aleși dinainte.", "Artiștii Global Records au aplicații proprii. Dueluri cu 2–6 artiști."],
  ["Ecranele", "Un singur laptop.", "Două telefoane și un proiector, sincronizate."],
  ["Gala", "Un ecran de final.", "5 trofee. Campaniile decid nominalizații și câștigătorii."],
] as const;
function screens(){return [
<Sheet key={1} n={1}>
  <div className="dfStars">{stars.map((src,i)=>
    <Image key={i} src={src} width={280} height={180} unoptimized loading="eager" alt="" data-headliner={[1,5,16,27].includes(i)} />
  )}<span>Campionatul artiștilor Global Records</span></div>
  <div className="dfLead">
    <h1>FAIMA<span>.</span></h1>
    <p className="dfHook">Aduce bani <span>în fiecare zi.</span></p>
    <dl className="dfValue">
      <div><dt>Artiștii</dt><dd>Bani din campanii și contracte noi.</dd></div>
      <div><dt>Brandurile</dt><dd>Engagement zilnic, măsurat pe artist.</dd></div>
      <div><dt>Platformele</dt><dd>Clipuri noi, vizualizări și comentarii.</dd></div>
      <div><dt>Global Records</dt><dd>O taxă din fiecare campanie.</dd></div>
    </dl>
    <strong className="dfIdea">Brandurile plătesc. Artiștii se bat.<br/>Fanii decid. Gala încununează.</strong>
  </div>
</Sheet>,
<Sheet key={2} n={2} tone="gold">
  <h2>Ce aduce FAIMA <span>în fiecare zi?</span></h2>
  <div className="dfCycle">
    <SeasonWheel/>
    <ol>{cycle.map(([action, detail], i) =>
      <li key={action}><b>0{i+1}</b><div><strong>{action}</strong><p>{detail}</p></div></li>
    )}</ol>
  </div>
</Sheet>,
<Sheet key={3} n={3} tone="mint">
  <div className="dfProgressHeading">
    <h2>Aceeași idee. <span>Acum e un produs.</span></h2>
    <p>Aseară, un demo regizat pe Coca-Cola. Azi, juriul alege brandul și dictează brief-ul.</p>
  </div>
  <div className="dfThenNow">
    <div><Screen src={demo} alt="Scenariul inițial cu Coca-Cola, pasul 1 din 16"/></div>
    <div><Screen src={studio} alt="Branduri la alegere și butonul Brand nou" rect={[0,0,studio.width,studio.height*0.815]}/></div>
  </div>
  <div className="dfProgress">
    <div><span>Demo-ul de aseară</span><span>Produsul de azi</span></div>
    {progress.map(([label,then,now])=><div key={label}>
      <span><b>{label}</b>{then}</span><span>{now}</span>
    </div>)}
  </div>
  <p className="dfCaption">Demo-ul inițial a rămas neatins, la /app/demo.</p>
</Sheet>,
<Sheet key={4} n={4}><div className="dfSide"><div><h2>Artistul acceptă postarea.<br/><span>Cine aprobă reclama?</span></h2>
<p>Aprobările se pierd prin chaturi. Folosirea postării într-o reclamă cere un acord separat.</p></div><Chat/></div></Sheet>,
<Sheet key={5} n={5}>
  <h2>Oferta ajunge live. <span>Artistul știe ce are de făcut.</span></h2>
  <div className="dfSteps">{team.map(([line,src,rect],i)=>
    <div key={line}>
      <div className="dfPhoneFrame">
        <Screen src={src} rect={[...rect]} alt={line}/>
        {i === 0 && <Screen src={send} rect={[0,447,400,330]} alt="Brandul alege condițiile și apasă Trimite provocarea"/>}
      </div>
      <div className="dfStepLabel"><b>0{i+1}</b>{line}</div>
    </div>)}
  </div>
  <p className="dfCaption">Oferta se deschide automat pe telefonul artistului. Câștigătorul duelului primește contractul următor.</p>
</Sheet>,
<Sheet key={6} n={6}>
  <div className="dfHeading">
    <h2>Fiecare brand, <span>aplicația lui.</span></h2>
    <p>După înscriere, FAIMA creează în câteva secunde o aplicație cu fonturile, culorile și imaginile brandului. Fiecare artist are și el o aplicație personalizată.</p>
  </div>
  <Screen src={studio} alt="Live Studio confirmă intrarea Coca-Cola în FAIMA și afișează butonul pentru proiector."/>
</Sheet>,
<Sheet key={7} n={7} tone="violet"><div className="dfSide"><div><h2>Un brief scris liber.<br/><span>24 de idei.</span></h2><p>Brandul scrie ce își dorește. FAIMA identifică tema și obiectivul, apoi propune idei de campanie cu titlu, concept și format.</p><strong>Brandul vede toate cele 24 de idei pe telefon. Primele trei apar și pe proiector.</strong></div>
<Screen src={ideas} alt="Un refren pe care să-l cânte toată plaja. Pe proiector apar trei propuneri, pe telefon încă 21." rect={[0,28,ideas.width,ideas.height-28]}/></div></Sheet>,
<Sheet key={8} n={8} tone="gold"><div className="dfSide"><div><h2>Buget depășit.<br/><span>Trei soluții.</span></h2>
<p>În exemplul Coca-Cola, drepturile pentru reclamă ridică totalul de la {cash(cashData.total)} la {cash(cashData.total+2000)}.</p>
<p>Brandul poate schimba înregistrarea, mări bugetul sau păstra doar postarea organică.</p></div>
<Screen src={photo.s07} alt="Soluțiile propuse de FAIMA pentru reclamă plătită" rect={[404,135,632,634]}/></div></Sheet>,
<Sheet key={9} n={9} tone="mint"><div className="dfSide"><div><h2>Patru roluri aprobă <span>aceeași versiune.</span></h2><p>Brandul, managerul, partenerul și titularul drepturilor aprobă condițiile. Dacă se schimbă condițiile, aprobările se reiau.</p><p>Acceptul artistului rămâne valabil pentru participare.</p></div>
<Screen src={photo.s12} alt="Campanie confirmată prin cele patru aprobări" rect={[404,172,632,564]}/></div></Sheet>,
<Sheet key={10} n={10}>
  <h2>Brandul vede live <span>ce aduce fiecare artist.</span></h2>
  <div className="dfRace">
    <Screen src={engagement} rect={[0,0,400,694]} alt="Pe telefonul brandului, vizualizările pe platformă și clasamentul celor șase artiști"/>
    <div>
      <strong>Pe telefonul brandului</strong>
      <p>Vizualizările apar pe fiecare platformă. Pentru fiecare artist, brandul vede continuările fanilor, rata de engagement și punctele.</p>
      <strong>În duel</strong>
      <p>Fanii decid pe TikTok, Instagram și YouTube. Nu instalează nimic, nu se înscriu și nu plătesc.</p>
    </div>
    <div className="dfProjection">
      <Screen src={live} rect={[382,193,678,511]} alt="Proiectorul arată aceleași scoruri în duelul Refrenul BT Pay"/>
      <b>Același duel, pe proiector</b>
    </div>
  </div>
  <p className="dfCaption">Vizualizări estimate, engagement simulat. În pilot, aceleași cifre vin de pe platforme.</p>
</Sheet>,
<Sheet key={11} n={11} tone="gold">
  <div className="dfSide">
    <div className="dfBudget">
      <h2><span>{creatorRate}%</span><br/>din buget pentru creatori.</h2>
      <p>În exemplul de {cash(cashData.total)}, creatorii primesc {cash(cashData.toTalents)}. Producția costă {cash(cashData.production)} ({Math.round(cashData.percents.production*100)}%).</p>
      <p>Taxa brută FAIMA este de {rate}%, adică {cash(cashData.faimaGross)}. Fanii plătesc {cash(cashData.fansPaid)}.</p>
      <strong>Exemplu de buget. Partenerii stabilesc procentele.</strong>
    </div>
    <Screen src={photo.s15} alt="Bugetul din aplicație, cu sumele pentru creatori, FAIMA, producție și fani" rect={[402,168,636,557]}/>
  </div>
</Sheet>,
<Sheet key={12} n={12} tone="gold">
  <div className="dfHeading"><h2>Gala FAIMA acordă <span>5 trofee.</span></h2><p>Rezultatele campaniilor decid premiile anului. Trofeele nu se cumpără și nu se votează.</p></div>
  <div className="dfDouble"><Screen src={photo.s19} alt="Brandul anului"/><Screen src={photo.s20} alt="Artistul anului FAIMA"/></div>
  <p>După 365 de zile, artistul cu cele mai multe puncte devine Artistul anului FAIMA. Gala premiază și engagementul, comunitatea și duelul anului. Sezon și premii simulate.</p>
</Sheet>,
<Sheet key={13} n={13} tone="gold">
  <div className="dfReturns">
    <div><h2>Toată lumea <span>câștigă.</span></h2>
      <dl>{[
        ["Artiștii","Sunt plătiți pentru campanii și luptă pentru următorul contract și titlul anual."],
        ["Brandurile","Văd ce a atras publicul și pot comanda din nou cu artistul câștigător."],
        ["Platformele","TikTok, Instagram și YouTube primesc clipuri noi, vizualizări și comentarii."],
        ["Global Records","Încasează taxa FAIMA la fiecare campanie, inclusiv atunci când brandul revine."],
      ].map(([who,what])=><div key={who}><dt>{who}</dt><dd>{what}</dd></div>)}</dl>
    </div>
    <div className="dfAudience">
      <Image src={festival} alt="" unoptimized loading="eager"/>
      <div><b>0 €</b><strong>Fanii decid gratuit.</strong><p>Reacțiile lor obișnuite schimbă clasamentul, direct pe platforme.</p></div>
    </div>
  </div>
</Sheet>,
<Sheet key={14} n={14} tone="violet">
  <h2>Bani în 365 de zile <span>din 365.</span></h2>
  <div className="dfAnnual">
    <div className="dfTotal">
      <strong>Exemplu anual · o campanie pe săptămână</strong>
      <div>{year} campanii × {cash(cashData.total)}</div>
      <b>{cash(year * cashData.total)}</b>
      <p>Bugetul total al brandurilor într-un an. Din el, {creatorRate}% ajung la creatori, iar {rate}% reprezintă taxa brută FAIMA.</p>
    </div>
    <div className="dfRevenue">
      <strong>Taxa FAIMA în acest exemplu</strong>
      <b>{cash(year * cashData.faimaGross)} pe an</b>
      <p>La fiecare comandă, Global Records încasează taxa FAIMA. Campaniile pot rula în fiecare zi a sezonului.</p>
      <ul>{["Abonamentul lunar Club", "Rapoarte Radar pentru casele de discuri", "Sponsorizări la Gala FAIMA"].map(line=>
        <li key={line}>{line}<span>Propunere</span></li>)}</ul>
    </div>
  </div>
</Sheet>,
<Sheet key={15} n={15} tone="mint"><div className="dfHeading"><h2>Un tool intern <span>pentru Global Records.</span></h2><p>Dintr-un singur panou intern, echipa urmărește artiștii, campaniile și aprobările.</p></div>
<div className="dfDouble">
  <div className="dfPanel">
    <strong>Radar · YouTube</strong>
    <Screen src={photo.s21} alt="Ritmul observat pe canalul lui Alex Velea" rect={[60,276,804,252]}/>
    <Screen src={photo.s21} alt="Artiștii ordonați după vizualizările pe oră" rect={[60,649,804,221]}/>
  </div>
  <div className="dfPanel">
    <strong>Campaniile brandurilor</strong>
    <Screen src={photo.s22} alt="Campanii pregătite și campanii încheiate" rect={[52,228,1336,644]}/>
  </div>
</div>
<p>Radarul arată ritmul observat pe canalele oficiale YouTube. Sezonul competițional este simulat.</p></Sheet>,
<Sheet key={16} n={16} tone="mint"><h2>De unde vin datele?</h2><table><tbody>{[
 ["Observat","Radar","Date publice de pe canalele oficiale YouTube ale artiștilor."],
 ["Reguli","Aprobări","Versiunile campaniei, aprobările și cele trei soluții."],
 ["Reguli","Idei și personalizare","Ideile pornesc de la brief. Regulile personalizează aplicațiile."],
 ["Estimat","Vizualizări","Proiecțiile din duel pornesc de la ritmul observat."],
 ["Simulat","Campionat","Duelul, engagementul, sezonul și trofeele."],
 ["Exemplu","Bugete","Toate sumele prezentate sunt exemple."],
 ].map(([label,title,text],i)=><tr key={title} data-kind={i}><td>{label}</td><th>{title}</th><td>{text}</td></tr>)}</tbody></table></Sheet>,
<Sheet key={17} n={17} tone="gold">
  <Image className="dfTrophy" src={podium} alt="" unoptimized loading="eager"/>
  <div className="dfWhy">
    <h2>De ce <span>câștigă FAIMA.</span></h2>
    <dl>{[
      ["Impact","Artiștii sunt plătiți. Brandurile văd reacțiile publicului. Global Records încasează o taxă la fiecare comandă."],
      ["Funcționalitate","Cele două telefoane și proiectorul se sincronizează în timp real. Aplicația a trecut 111 teste automate."],
      ["Originalitate","Fiecare duel aduce puncte. Artiștii au 365 de zile să lupte pentru titlul de Artistul anului FAIMA."],
      ["Aplicabilitate","Global Records poate testa produsul cu artiștii și canalele sale, într-un pilot de 30 de zile."],
    ].map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
    <p>Gala FAIMA este vârful sezonului pentru artiști și sponsori.</p>
  </div>
</Sheet>,
<Sheet key={18} n={18}><div className="dfPilot"><div>30<span> de zile</span></div><div><h2>Un brand testează <span>trei briefuri.</span></h2><p>În pilotul propus, un brand lucrează cu artiștii Global Records și lansează trei provocări.</p><p>Măsurăm cât durează aprobarea și dacă brandul comandă din nou.</p></div></div></Sheet>,
<Sheet key={19} n={19} tone="gold"><div className="dfSide"><div><h2>Gala FAIMA.<br/>Toată lumea câștigă.</h2><h2><span>Cu ce brief începem?</span></h2><p>Echipa MrPLENTY propune un pilot de 30 de zile alături de Global Records.</p><Links/></div>
<Screen src={photo.s26} alt="Finalul Galei" rect={[410,138,620,561]}/></div></Sheet>
]}
function Trailer(){
 const [mp4,setMp4]=useState(true);
 return mp4
  ?<video src="/prezentare/FAIMA-trailer.mp4" autoPlay controls playsInline onError={()=>setMp4(false)}/>
  :<iframe src="/beta/trailer" title="Trailerul FAIMA" allow="autoplay"/>;
}
export default function Deck(){
 const [page,show]=useState(0);
 useEffect(()=>{
  const read=()=>{const raw=new URLSearchParams(location.search).get("p");const p=Number(raw);show(raw==="0"?-1:Number.isInteger(p)&&p>=1&&p<=labels.length?p:0)};
  const id=requestAnimationFrame(read);
  function keys(e:KeyboardEvent){
   const dir=e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:0;
   if(!dir||!page)return;e.preventDefault();
   const url=new URL(location.href);url.searchParams.set("p",String(page===-1?(dir>0?1:0):Math.max(0,Math.min(labels.length,page+dir))));
   history.replaceState(null,"",url);read();
  }
  window.addEventListener("keydown",keys);window.addEventListener("popstate",read);
  return ()=>{cancelAnimationFrame(id);window.removeEventListener("keydown",keys);window.removeEventListener("popstate",read)}
 },[page]);
 // ?p=0: prezentarea începe cu trailerul (MP4-ul din public/prezentare/), apoi → trece la slide-uri.
 if(page===-1)return <main className="dfTrailer"><Trailer/></main>;
 return <main className="dfDeck" data-single={!!page}>{screens().map((sheet,i)=><div className="dfView" key={i} data-shown={!page||page===i+1}>{sheet}</div>)}</main>
}
