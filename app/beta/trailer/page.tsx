"use client";
import {useEffect,useState} from "react";
import {flushSync} from "react-dom";
import "./feed.css";
import beach from "@/components/beta/beach.webp";
import {base,Cut} from "./cut";
import {soundtrack} from "./audio";
import stadium from "@/components/beta/stadium.webp";
import venues from "@/components/beta/venues.webp";
import cola from "@/components/beta/cola.webp";
import mic from "@/components/beta/mic.webp";
import gala from "@/components/beta/gala.webp";
import "./film.css";

declare global{
 interface Window {__trailer?:{duration:number;ready:Promise<void>;seek:(ms:number)=>Promise<void>;audio:()=>Promise<Blob>}}
}
const paint=()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));
async function preload(){
 const sources=new Set([beach.src,stadium.src,venues.src,cola.src,mic.src,gala.src,...base.roster.map(x=>x.thumbnail),...base.brands.map(b=>b.logo||"/demo/logos/"+b.id+".svg")]);
 await Promise.all([...sources].map(async src=>{
  if(!src)return;
  const img=new Image();img.referrerPolicy="no-referrer";img.src=src;
  try {await Promise.race([img.decode(),new Promise((_,reject)=>setTimeout(reject,9500))])}
  catch {for(const a of base.roster)if(a.thumbnail===src)a.thumbnail=null}
 }));
 await document.fonts.ready;
}
export default function Trailer(){

 const [frame,setFrame]=useState({t:0});
 const [scale,resize]=useState(1);
 useEffect(()=>{
  const fit=()=>resize(Math.min(innerWidth/1920,innerHeight/1080));
  fit();window.addEventListener("resize",fit);
  const params=new URLSearchParams(location.search);
  const duration=90000;

  let active=true,playing=!params.has("t"),requested=false;
  let t=Number(params.get("t"))||0, id=0, origin=0,loaded=false;
  const draw=(value:number)=>{
   if(!active)return;
   t=Math.max(0,Math.min(duration,Number.isFinite(value)?value:0));
   flushSync(()=>setFrame({t}));
  };
  function tick(now:number){
   if(!active||!playing)return;
   draw(now-origin);
   if(t<duration)id=requestAnimationFrame(tick);
   else{playing=false;}
  }
  function play(){
   if(!loaded||!active)return;
   origin=performance.now()-t;id=requestAnimationFrame(tick);
  }
  function pause(){playing=false;cancelAnimationFrame(id)}
  const ready=preload().then(async()=>{
   if(!active)return;
   draw(t);await paint();loaded=true;
   if(playing&&!requested)play();
  });
  async function seek(ms:number){
   requested=true;pause();await ready;
   draw(ms);
   const imgs=[...document.querySelectorAll<HTMLImageElement>(".tcFrame img")];
   await Promise.all(imgs.map(x=>x.decode().catch(()=>{})));
   await document.fonts.ready;await paint();
  }
  function keys(e:KeyboardEvent){
   if(!["Space","ArrowLeft","ArrowRight"].includes(e.code))return;
   e.preventDefault();
   if(e.code==="Space"){
    if(playing)pause();
    else{if(t>=duration)t=0;requested=false;playing=true;play()}
   }else{draw(t+(e.code==="ArrowRight"?5000:-5000));origin=performance.now()-t}
  }
  window.__trailer={duration,ready,seek,audio:()=>soundtrack(duration)};
  window.addEventListener("keydown",keys);
  return ()=>{active=false;pause();delete window.__trailer;window.removeEventListener("keydown",keys);window.removeEventListener("resize",fit)};
 },[]);
 return <main className="tcPlayer"><div className="tcScale" style={{transform:"translate(-50%,-50%) scale("+scale+")"}}><Cut key={frame.t} {...frame}/></div></main>;
}
