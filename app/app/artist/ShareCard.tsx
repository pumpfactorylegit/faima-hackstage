"use client";

import { useEffect, useState } from "react";
import type { Script } from "@/components/app/DemoData";
import type { SeasonRow } from "@/lib/demo";
import { appFont } from "@/lib/fonts";
import { Icon } from "./Artwork";
import s from "./Phone.module.css";

type Story = { data:Script; artist:SeasonRow };

// Export local 1080 × 1920. Imaginea oficială rămâne statică.
// Dacă gazda nu permite exportul în canvas, păstrăm cardul tipografic.
async function poster({data,artist}:Story) {
  const app=data.artistApps[artist.id], image=data.cast[artist.id].thumbnail;
  const canvas=document.createElement("canvas");
  canvas.width=1080;
  canvas.height=1920;
  const ctx=canvas.getContext("2d");
  if (!ctx) throw Error("Canvas indisponibil");
  const {primary,accent,surface}=app.theme;
  const font=appFont(artist.id).fontFamily;
  ctx.fillStyle=surface;
  ctx.fillRect(0,0,1080,1920);
  let photo=false;
  if (image) {
    const pic=new Image();
    pic.crossOrigin="anonymous";
    pic.referrerPolicy="no-referrer";
    pic.src=image;
    try {
      await pic.decode();
      const f=Math.max(1080/pic.width,1100/pic.height);
      ctx.drawImage(pic,(1080-pic.width*f)/2,(1100-pic.height*f)/2,pic.width*f,pic.height*f);
      photo=true;
    } catch { /* Identitatea artistului se păstrează în varianta fără copertă. */ }
  }
  await document.fonts.ready;
  const shade=ctx.createLinearGradient(0,0,0,1100);
  shade.addColorStop(0,"#0009");
  shade.addColorStop(.42,"transparent");
  shade.addColorStop(1,surface);
  ctx.fillStyle=shade;
  ctx.fillRect(0,0,1080,1100);
  ctx.fillStyle="#fff"; ctx.font="800 46px "+font;
  ctx.fillText("FAIMA.   /   SCENARIU SIMULAT",70,115);
  const logo=new Image();
  logo.src=data.brandProfile.logo;
  try {
    await logo.decode();
    ctx.fillStyle="#fff";ctx.beginPath();ctx.roundRect(756,54,258,94,15);ctx.fill();
    ctx.drawImage(logo,777,67,216,68);
  } catch { /* La lipsa siglei, numele sponsorului rămâne în text. */ }
  ctx.fillStyle=primary; ctx.font="800 96px "+font;
  ctx.fillText(artist.name,70,945,940);
  ctx.fillRect(70,1010,940,5);
  const lines = (text:string,y:number,size:number,color:string) => {
    ctx.fillStyle=color;
    ctx.font="800 "+size+"px "+font;
    let line="";
    for(const word of text.split(" ")) {
      if(line && ctx.measureText(line+" "+word).width>935) {
        ctx.fillText(line,70,y);
        y+=size*1.07;
        line="";
      }
      line+=(line?" ":"")+word;
    }
    ctx.fillText(line,70,y);
    return y;
  };
  const last=lines(app.shareCard.title,1170,112,"#ffffff");
  lines(app.shareCard.line,last+129,57,accent);
  ctx.fillStyle=primary;ctx.font="800 70px "+font;
  ctx.fillText(app.shareCard.hashtag,70,1800);
  const blob=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,"image/png"));
  if(!blob)throw Error("Export indisponibil");
  return {file:new File([blob],"FAIMA-story.png",{type:"image/png"}),photo};
}

export function ShareCard({data,artist}:Story) {
  const app=data.artistApps[artist.id], image=data.cast[artist.id].thumbnail;
  const [asset,setAsset]=useState<Awaited<ReturnType<typeof poster>>|null>(null);
  const [message,setMessage]=useState("");
  const [lost,setLost]=useState(false);
  const {title,line,hashtag}=app.shareCard;
  useEffect(()=>{
    let active=true;
    poster({data,artist}).then(out=>{if(active)setAsset(out)}).catch(()=>{if(active)setMessage("Export indisponibil")});
    return ()=>{active=false};
    // Datele se recitesc la 1 s. Regenerăm doar dacă s-a schimbat conținutul exportat.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[artist.id,artist.name,image,data.brandProfile.logo,title,line,hashtag,app.theme.primary,app.theme.accent,app.theme.surface]);

  async function share() {
    if(!asset)return;
    const files=[asset.file];
    if(navigator.canShare?.({files})) {
      try { await navigator.share({files,title}); return }
      catch(error) { if(error instanceof Error && error.name==="AbortError")return }
    }
    const href=URL.createObjectURL(asset.file);
    const link=document.createElement("a");
    link.href=href;
    link.download=asset.file.name;
    link.click();
    window.setTimeout(()=>URL.revokeObjectURL(href),30000);
    setMessage(asset.photo?"PNG 9:16 pregătit":"PNG 9:16 fără copertă");
  }
  return <div className={s.share}>
    <div className={s.storyCard}>
      {image&&!lost && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} width={480} height={360} alt={artist.name+" · clip oficial"} referrerPolicy="no-referrer" onError={()=>setLost(true)}/>
      )}
      <div className={s.posterTop}><b>FAIMA.</b><span>Simulat</span><i role="img" aria-label={data.brand} style={{maskImage:"url("+data.brandProfile.logo+")"}}/></div>
      <div className={s.storyInfo}>
        <b>{artist.name}</b>
        <h3>{title}</h3>
        <p>{line}</p>
        <strong>{hashtag} <Icon name="crown"/></strong>
      </div>
    </div>
    <button type="button" onClick={share} disabled={!asset}>Distribuie pe story <span aria-hidden>↗</span></button>
    <small role="status">{message||"Story 9:16 · "+app.source}</small>
  </div>;
}
