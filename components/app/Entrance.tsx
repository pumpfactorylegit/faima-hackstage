"use client";

import { useState, type CSSProperties } from "react";
import type { ArtistApp } from "@/lib/artistApp";
import { appFont } from "@/lib/fonts";
import s from "./Entrance.module.css";

export function Entrance({app, compact=false, play=true}:{app:ArtistApp;compact?:boolean;play?:boolean}) {
  const [replay,setReplay]=useState(0);
  const vars={"--act":app.theme.primary,"--light":app.theme.accent,"--stage":app.theme.surface,
    "--title":appFont(app.id).fontFamily,"--incline":app.id==="lia"?"italic":"normal"} as CSSProperties;
  return <>
    {(play||replay>0) && <div key={replay} data-act={app.id} data-compact={compact} className={s.entrance} style={vars} aria-hidden="true">
      <div className={s.backdrop}>
        <div className={s.lighting}/>
        <div className={s.floor}/>
      </div>
      <div className={s.beam}/><div className={s.beam}/>
      <div className={s.particles}>{Array.from({length:32},(_,i)=>
        <i key={i} style={{left:(i*17.65)%100+"%",animationDelay:170+(i*135)%1430+"ms"}}/>)}</div>
      {app.id==="mara" && <div className={s.mic}/>}
      <div className={s.artist}>
        <span>{app.headline}</span>
        <strong>{app.name}</strong>
        <div>{Array.from({length:32},(_,i)=><i key={i} style={{height:10+Math.abs(Math.sin(i*.68)*Math.cos(i*.32))*90+"%",animationDelay:420+(i%7)*50+"ms"}}/>)}</div>
      </div>
      <small>vizual generat cu AI · simulare</small>
    </div>}
    <button className={s.replay} data-compact={compact} style={vars} type="button" onClick={()=>setReplay(n=>n+1)}
      title={"Reia intrarea · "+app.name} aria-label={"Reia intrarea "+app.name}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" aria-hidden>
        <path d="M4 3v6h6M4 9a9 9 0 1 1 0 7"/><path d="M11 8.5v7l5-3.5Z" fill="currentColor" stroke="none"/>
      </svg>
      {!compact&&<span>Reia intrarea</span>}
    </button>
  </>;
}
