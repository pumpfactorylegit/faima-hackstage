"use client";
import {useEffect,useRef} from "react";
import {createFilm} from "./film";
import {soundtrack} from "./audio";
import "./screen.css";

declare global {
 interface Window {__trailer?:{duration:number;ready:Promise<void>;seek:(ms:number)=>Promise<void>;audio:()=>Promise<Blob>}}
}
const duration=2700*1000/30;
const paint=()=>new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));
export default function Trailer(){
 const canvas=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  let active=true,id=0,start=0,loaded=false;
  const q=new URLSearchParams(location.search);
  let t=Number(q.get("t"))||0,playing=!q.has("t");
  let film:((ms:number)=>void)|undefined;
  const el=canvas.current!;
  let track:HTMLAudioElement|undefined,url="";
  function draw(ms:number){
   t=Math.max(0,Math.min(duration,Number.isFinite(ms)?ms:0));
   if(active)film?.(t)
  }
  function tick(now:number){
   if(!playing||!active)return;
   draw(track&&!track.paused?track.currentTime*1000:now-start);
   if(t<duration)id=requestAnimationFrame(tick);
   else playing=false;
  }
  function play(){
   if(!loaded||!active)return;
   if(t>=duration)t=0;
   start=performance.now()-t;
   if(track){track.currentTime=t/1000;void track.play().catch(()=>{})}
   playing=true;cancelAnimationFrame(id);id=requestAnimationFrame(tick);
  }
  function pause(){playing=false;cancelAnimationFrame(id);track?.pause()}
  const ready=createFilm(el).then(async render=>{
   if(!active)return;
   film=render;draw(t);await paint();loaded=true;
   if(playing)play()
  });
  async function seek(ms:number){pause();await ready;draw(ms);await paint()}
  async function listen(){
   if(!track){
    const wav=await soundtrack();if(!active)return;
    url=URL.createObjectURL(wav);track=new Audio(url);
   }
   pause();t=0;play()
  }
  function keys(e:KeyboardEvent){
   if(e.repeat)return;
   if(e.code==="KeyM")void listen();
   if(e.code==="Space"){e.preventDefault();if(playing)pause();else play()}
   if(e.code==="ArrowRight"||e.code==="ArrowLeft"){
    e.preventDefault();draw(t+(e.code==="ArrowRight"?5000:-5000));start=performance.now()-t;
    if(track)track.currentTime=t/1000;
   }
  }
  window.__trailer={duration,ready,seek,audio:soundtrack};
  window.addEventListener("keydown",keys);el.addEventListener("click",listen);
  return ()=>{active=false;pause();if(url)URL.revokeObjectURL(url);delete window.__trailer;window.removeEventListener("keydown",keys);el.removeEventListener("click",listen)}
 },[]);
 return <main className="film45"><canvas width={2560} height={1440} ref={canvas} aria-label="FAIMA · YouTube · 90 s. Clic sau M pentru redare cu sunet. Spațiu pentru pauză."/></main>
}
