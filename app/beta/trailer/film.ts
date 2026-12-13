import {position} from "./timeline";
import {display,body} from "@/lib/fonts";
import raw from "./season.json";
import {localCopy} from "./covers";
import a0 from "./screens/a0.jpg";
import a1 from "./screens/a1.jpg";
import a2 from "./screens/a2.jpg";
import a3 from "./screens/a3.jpg";
import k0 from "./screens/key0.jpg";
import k1 from "./screens/key1.jpg";
import k2 from "./screens/key2.jpg";
import k3 from "./screens/key3.jpg";
import k4 from "./screens/key4.jpg";
import k5 from "./screens/key5.jpg";
import k6 from "./screens/key6.jpg";
import k7 from "./screens/key7.jpg";
import k8 from "./screens/key8.jpg";
import k9 from "./screens/key9.jpg";
import income from "./screens/revenue.jpg";
import cola from "@/components/beta/cola.webp";
import mic from "@/components/beta/mic.webp";
import beach from "@/components/beta/beach.webp";
import stadium from "@/components/beta/stadium.webp";
import gala from "@/components/beta/gala.webp";
import venues from "@/components/beta/venues.webp";
import brief from "@/docs/prezentare/capturi/03-telefon-brand-brief.jpg";
import quote from "@/docs/prezentare/capturi/05-telefon-brand-buget.jpg";
import fix from "@/docs/prezentare/capturi/06-telefon-brand-solutii.jpg";
import invite from "@/docs/prezentare/capturi/10-telefon-artist-oferta.jpg";
import yes from "@/docs/prezentare/capturi/11-telefon-artist-acceptat.jpg";
import board from "@/docs/prezentare/capturi/13-scena-duel.jpg";
import order from "@/docs/prezentare/capturi/17-telefon-artist-contract-nou.jpg";
import radar from "@/docs/prezentare/capturi/21-global-records-radar.jpg";
// REFRENUL VERII • One exposure clock for type, lights, camera and the race.
const {cos,sin,abs,pow,floor,round,min,max,PI}=Math,turn=PI*2;
const clip01=(x:number)=>max(0,min(1,x)),range=(v:number,a:number,b:number)=>clip01((v-a)/(b-a));
const go=(t:number,a=0,len=.48)=>1-pow(1-range(t,a,a+len),4);
const curve=(t:number,a:number,b:number)=>{const u=range(t,a,b);return u*u*(3-2*u)};
const rand=(i:number)=>abs((sin(i*71.954+14.672)*99136.51)%1);
const white="#fffaf0",black="#060509",gold="#ffcb64",ruby="#ff2148",mint="#4cffce",blue="#89ddff";
const fmt=(x:number)=>round(x).toLocaleString("ro-RO"),serial=(x:number)=>String(x).padStart(2,"0");
const season=localCopy(raw),cast=season.intro.roster,ids=[0,4,5,1],names=ids.map(i=>cast[i].name),tones=ids.map(i=>cast[i].app.theme.primary);
type Ink=string|CanvasGradient|CanvasPattern;
type Img=HTMLImageElement|HTMLCanvasElement;
function surface(w:number,h:number){const a=document.createElement("canvas");a.width=w;a.height=h;return a}
function graphic(path:string){const img=new Image();img.src=path;return img.decode().then(()=>img)}
export async function createFilm(target:HTMLCanvasElement){
 const headline=display.style.fontFamily,copy=body.style.fontFamily;
 const [photos,coke,apps,keys,images]=await Promise.all([
  Promise.all(cast.map(p=>graphic(p.thumbnail))),
  graphic("/demo/coca-cola-logo.svg"),
  Promise.all([a0,a1,a2,a3].map(p=>graphic(p.src))),
  Promise.all([k0,k1,k2,k3,k4,k5,k6,k7,k8,k9].map(p=>graphic(p.src))),
  Promise.all([cola,mic,beach,stadium,gala,venues,brief,quote,fix,invite,yes,board,order,radar,income].map(p=>graphic(p.src))),
  document.fonts.load("400 160px "+headline,"Ă Î Ș Ț Â"),document.fonts.load("700 64px "+copy,"Ă Î Ș Ț Â"),document.fonts.ready
 ]);
 const [can,micro,sea,stage,cup,studios,phone,rawBudget,rawOptions,rawOffer,accepted,duel,contract,global,ledger]=images;
 // Keep the selected concept title consistent across the three demo screens.
 function namedScreen(source:Img,variant:number){
  const film=c,p=surface(800,1720);
  c=p.getContext("2d")!;c.drawImage(source,0,0);
  if(variant===0){
   box(17,663,766,127,grad(17,0,783,0,"#230e10","#180c10","#0e0b0f"),14);
   type("Refrenul verii",40,722,82,712,white,true,"left")
  } else if(variant===1){
   box(23,197,754,58,"#180c10",5);
   type("REFRENUL VERII     VERSIUNEA 2",38,227,25,715,white,true,"left")
  } else {
   box(64,593,672,217,grad(69,0,732,0,"#10121c","#151625","#0a1018ff"),16);
   type("Refrenul",88,643,85,606,white,true,"left");
   type("verii",88,737,87,606,white,true,"left")
  }
  c=film;
  return p
 }
 
 const word=surface(1800,565),wc=word.getContext("2d")!;wc.drawImage(coke,0,0,1800,565);wc.globalCompositeOperation="source-in";wc.fillStyle="white";wc.fillRect(0,0,1800,565);
 const ctx=target.getContext("2d",{alpha:false,willReadFrequently:true})!;
 let c=ctx,q=0,t=0,b=0,s=0,hit=0;
 const dust=surface(270,270),dc=dust.getContext("2d")!,d=dc.createImageData(270,270);
 for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=rand(i)*255;d.data[i+3]=9}
 dc.putImageData(d,0,0);const grain=c.createPattern(dust,"repeat")!;
 function stack(x:number,y:number,z:number,r:number,draw:()=>void,alpha=1){
  if(alpha<=0||z<.0001)return;
  c.save();c.globalAlpha*=clip01(alpha);c.translate(x,y);c.rotate(r);c.scale(z,z);draw();c.restore()
 }
 function fade(alpha:number,draw:()=>void){stack(0,0,1,0,draw,alpha)}
 function grad(x:number,y:number,X:number,Y:number,...cols:string[]){
  const p=c.createLinearGradient(x,y,X,Y);cols.forEach((v,j)=>p.addColorStop(j/(cols.length-1),v));return p
 }
 function box(x:number,y:number,w:number,h:number,col:Ink,r=0,stroke=0){
  if(!r&&!stroke){c.fillStyle=col;c.fillRect(x,y,w,h);return}
  c.beginPath();c.roundRect(x,y,w,h,r);
  if(stroke){c.lineWidth=stroke;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}
 }
 function mask(x:number,y:number,w:number,h:number,r:number,draw:()=>void){c.save();c.beginPath();c.roundRect(x,y,w,h,r);c.clip();draw();c.restore()}
 function back(col:Ink){box(-1150,-780,2300,1560,col)}
 function path(x:number,y:number,X:number,Y:number,col:Ink,w:number){
  c.strokeStyle=col;c.lineWidth=w;c.lineCap="round";c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
 }
 function circle(x:number,y:number,r:number,col:Ink,w=0){
  if(r<=0)return;c.beginPath();c.arc(x,y,r,0,turn);
  if(w){c.strokeStyle=col;c.lineWidth=w;c.stroke()}else{c.fillStyle=col;c.fill()}
 }
 function light(x:number,y:number,w:number,h:number,col:string,op=1){
  stack(x,y,1,0,()=>{c.scale(1,h/w);c.globalCompositeOperation="lighter";
   const g=c.createRadialGradient(0,0,0,0,0,w);g.addColorStop(0,col);g.addColorStop(1,col+"00");box(-w,-w,2*w,2*w,g)
  },op)
 }
 function flare(x:number,y:number,col:string,p=1){
  if(p<=0)return;light(x,y,635,28,col,.39*p);light(x,y,181,160,col,.61*p);light(x,y,150,6,"#fffde8",p);light(x,y,23,36,"#fffde8",p)
 }
 function image(im:Img,x:number,y:number,w:number,h:number,fx=.5,fy=.5,z=1,ax=.5,ay=.5){
  const k=max(w/im.width,h/im.height)*z,sw=w/k,sh=h/k;
  c.drawImage(im,max(0,min(im.width-sw,im.width*fx-ax*sw)),max(0,min(im.height-sh,im.height*fy-ay*sh)),sw,sh,x,y,w,h)
 }
 function portrait(i:number,x:number,y:number,w:number,h:number,z=1,anchor=.5){
  const [fx,fy,width]=[[.55,.517,.29],[.455,.399,.224],[.707,.512,.565],[.576,.214,.534]][i];
  const im=photos[ids[i]],sw=min(im.width*width/z,im.height*w/h);
  image(im,x,y,w,h,fx,fy,(w/sw)/max(w/im.width,h/im.height),anchor,.39)
 }
 function type(a:string,x:number,y:number,size:number,width:number,fill:Ink=white,ui=false,align:CanvasTextAlign="center",stroke=0){
  c.font=(ui?"700 ":"400 ")+size+"px "+(ui?copy:headline);
  c.textAlign=align;c.textBaseline="middle";
  if(stroke){c.lineWidth=stroke;c.strokeStyle=fill;c.strokeText(a,x,y,width)}
  else{c.fillStyle=fill;c.fillText(a,x,y,width)}
 }
 // Individual letter lifts, in a moving rectangular aperture.
 function lift(a:string,x:number,y:number,size:number,width:number,age:number,fill:Ink=white,span=.23){
  c.font="400 "+size+"px "+headline;
  const w=c.measureText(a).width,k=min(1,width/w);let dx=-w/2;
  stack(x,y,1,0,()=>{c.scale(k,1);
   mask(-w/2-22,-size*.72,w+44,size*1.41,0,()=>{
    Array.from(a).forEach((letter,j)=>{
     const l=c.measureText(letter).width,p=1-go(age,span*j/a.length,.36);
     if(p<1)stack(dx+l/2,p*size*1.35,1,-.16*p,()=>type(letter,0,0,size,l+1,fill),1-p);
     dx+=l
    })
   })
  })
 }
 function wave(x:number,y:number,w:number,h:number,color:Ink,count=5){
  for(let i=0;i<count;i++){
   const a=i/(count-1),v=(a-.5)*w;
   const val=count===5?[.2,.53,.9,.51,.22][i]:.14+.7*pow(abs(sin(i*1.82+q*.72)*cos(i*.47-q*.49)),1.28);
   const m=(.86+.14*sin(i+q*4))*h*.5*val;
   path(x+v,y-m,x+v,y+m,color,w/(count*1.66))
  }
 }
 function sparks(age:number,x:number,y:number,col:string,n=93,dist=1){
  if(age<0)return;
  for(let i=0;i<n;i++){
   const theta=i*2.39997,depth=rand(i*2+9),u=clip01(age/(1.13+4.4*depth)),r=(1-pow(1-u,3))*(442+1090*rand(i))*dist;
   const X=x+cos(theta)*r,Y=y+sin(theta)*r*.78+395*u*u;
   if(abs(X)>1003||abs(Y)>570||u>=1)continue;
   const l=(4+110*pow(1-u,9))*depth;
   fade((1-u)*(.27+.66*rand(i+8)),()=>path(X,Y,X+cos(theta)*l,Y+sin(theta)*l,col,1+3.3*depth))
  }
 }
 function ring(x:number,y:number,r:number,p:number,col:Ink,w:number){
  c.beginPath();c.arc(x,y,r,-PI*.5,turn*clip01(p)-PI*.5);c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 function check(x:number,y:number,r:number,p:number,col:Ink){
  if(p<=0)return;stack(x,y,r,0,()=>{
   path(-.47,-.02,-.47+.34*min(1,p*3),-.02+.34*min(1,p*3),col,.16);
   const v=range(p,.32,1);if(v)path(-.13,.32,-.13+.65*v,.32-.72*v,col,.16)
  })
 }
 function metal(x:number,y:number,w:number){return grad(x-w,y-225,x+w,y+140,"#a36622","#ffe59c","#fffced","#db9937","#ffe7a7","#fff6d8","#b97617")}
 function crown(x:number,y:number,z:number,age:number){
  const p=go(age,0,.68);
  stack(x,y-245*(1-p),z*(1+(1-p)*2),-.17*(1-p),()=>{
   const line=new Path2D("M-126 -66 L-65 -13 L0 -94 L65 -13 L126 -66 L101 41 Q0 24 -101 41 Z M-95 73 Q0 57 95 73");
   c.strokeStyle=metal(0,0,144);c.lineWidth=16;c.lineJoin=c.lineCap="round";c.stroke(line);
   flare(0,-92,gold,.78+.23*sin(q*3))
  },p)
 }
 function theatre(col:string,strength=1){
  back("#050508");
  light(547,-383,1310,1290,col,.17*strength);
  light(-681,45,893,930,col,.17*strength);
  // Rim of the stage, seen from below, with the lights sweeping through the haze.
  for(let i=0;i<8;i++){
   const k=i<4?-1:1, z=i%4, x=k*(666+93*z);
   stack(x,-630,1,k*(.61*sin(t*.71+z*.44)+.81),()=>{
    c.beginPath();c.moveTo(-2,0);c.lineTo(-125,1800);c.lineTo(115,1800);c.lineTo(3,0);
    c.fillStyle=grad(-36,0,35,1110,col,col+"00");c.fill();
    path(0,0,0,1500,col+"66",1.33)
   },strength*(.108+.028*sin(i*1.6+t)))
  }
  for(const z of [-1,1]){
   const y=351+z*48;
   for(let j=0;j<68;j++){
    const x=(j-34)*30,yy=y+.000089*x*x+24*sin(.05*j+.6*t);
    const k=pow(rand(j+331+41*z),4);
    circle(x,yy,1+k*3,col+"38")
   }
  }
  light(0,627,1468,351,col,.28);
 }
 function lens(col:string,mag=1){
  for(let j=0;j<71;j++){
   const u=rand(j*7), x=((rand(j*5)*2170+99*u*t)%2170)-1085;
   const y=659-(rand(j*17+10)*1239+(37+u*95)*t)%1280;
   const z=pow(u,3);
   fade(.16+.27*z,()=>circle(x,y,.76+z*3.71*mag,col))
  }
 }
 function punch(a:string,x:number,y:number,size:number,width:number,age:number,fill:Ink=white){
  const u=go(age,0,.49);
  if(!u)return;
  stack(x,y+size*(1-u),1+.47*(1-u),-.042*(1-u),()=>{
   if(u<1)type(a,0,-38*(1-u),size,width,"#ffffff32",false,"center",3);
   type(a,0,0,size,width,fill)
  },u)
 }
 function marker(text:string,x:number,y:number,width:number,col:string=white){
  type(text,x,y,35,width,col,true)
 }
 function slice(age:number,col:string){
  const u=range(age,0,.57);
  if(u>=1||!u)return;
  const x=-1300+2760*u;
  stack(x,0,1,.273,()=>{
   box(-71,-846,142,1692,col);box(105,-846,7,1692,col);box(-178,-846,41,1692,col);
  },sin(PI*u)*.79)
 }
 function faceting(x:number,y:number,len:number,age:number,col:string){
  for(let i=0;i<34;i++){
   const p=i/33,cx=x+p*len, h=10+93*pow(abs(sin(i*1.7+age*2)*cos(p*PI*3-age)),1.54);
   const v=go(age,p*.55,.36);
   path(cx,y-v*h*.49,cx,y+v*h*.49,col,len/60)
  }
 }

 // Project one continuous mobile surface by perspective-correct vertical strips.
 const panel=surface(856,1776),pc=panel.getContext("2d")!;
 function handset(im:Img,x:number,y:number,z:number,roll:number,yaw:number,assemble=6){
  const old=c;c=pc;pc.setTransform(1,0,0,1,428,888);pc.clearRect(-428,-888,856,1776);
  box(-426,-886,852,1772,grad(-420,-816,406,867,"#67646b","#fffcf6","#47434a","#0b0c0f","#fff6ee","#8b8790"),85);
  box(-419,-879,838,1758,"#050507",81);
  mask(-400,-860,800,1720,68,()=>{
   box(-400,-860,800,1720,"#110910");
   if(assemble<6){
    // The light guide and grey placeholders disappear as the actual screen docks.
    const red=curve(b,4.7,7.85);
    for(let i=0;i<13;i++)path(i*64-384,-860,i*64-384,860,"#fff1",1);
    for(let i=0;i<27;i++)path(-400,i*64-840,400,i*64-840,"#fff1",1);
    for(const [x,y,w,h] of [[-357,-815,184,47],[130,-815,227,47],[-357,-660,714,12],[-357,-552,714,342],[-357,-112,610,66],[-357,0,500,24],[-357,56,425,24],[-357,267,714,197],[-357,497,714,97],[-357,623,714,97]]){
     box(x,y,w,h,"#211e27",min(27,h/2));box(x,y,w,h,"#fff3",min(27,h/2),2);
    }
    fade(red,()=>{
     box(-357,-552,714,342,grad(-357,-490,353,-268,"#68010f","#F40009","#510306"),27);
     box(-357,497,714,97,"#F40009",41);
     c.drawImage(word,-255,-460,510,160);
    });
    fade(1-red,()=>wave(0,-381,409,186,white,53));
    const y=-824+1660*((b*.46)%1);
    box(-400,y-190,800,193,grad(0,y-190,0,y,"#fff0","#fff2"));box(-400,y,800,3,"#fff8")
   }
   const cuts=[0,296,654,972,1126,1320,1720];
   for(let i=0;i<6;i++){
    const v=assemble>=6?1:go(assemble-i,0,1.13),top=cuts[i],h=cuts[i+1]-top;
    if(v>0)c.drawImage(im,0,top,800,h,-400+851*(1-v)*(i%2?1:-1),top-860,800,h+.55)
   }
   if(im===phone&&assemble>3.18){
    const u=t<8.30||q>=60?-1:q>=26.5?4.6:b;
    fade(go(assemble,3.18,.75),()=>{
     box(-376,148,752,437,"#160d13",22);
     type("Brief de campanie",-354,194,41,656,white,true,"left");
     box(-360,254,720,199,"#1b171e",28);
     box(-360,254,720,199,"#ffffff76",28,2);
     const first="Vrem un hit de vară",second="creat împreună cu fanii.";
     const head=first.slice(0,round(range(u,.18,1.54)*first.length));
     const tail=second.slice(0,round(range(u,1.54,3.16)*second.length));
     type(head+(u<1.54?"│":""),-331,313,51,666,white,true,"left");
     type(tail+(u>=1.54?"│":""),-331,389,51,666,white,true,"left");
     box(-360,478,720,96,u<0?"#6a191c":"#d50710",47);
     type("Generează idei",0,522,47,660,white,true);
     if(u>3.36&&u<4.38){
      const a=range(u,3.36,4.38);
      circle(112,518,9+136*a,white,8-7*a);flare(112,518,white,.78*sin(a*PI))
     }
    })
   }
   const a=sin(q*.88)*1220;box(-400,-860,800,1720,grad(a-446,-140,a+475,137,"#ffffff00","#ffffff1c","#ffffff00"))
  });
  c=old;
  stack(x,y,z,roll,()=>{
   const n=abs(yaw)<.01?1:82;
   const edge=sin(yaw)*42;
   if(abs(edge)>.9){
    for(let i=0;i<5;i++){
     stack(-edge*(5-i)/5,2,.997,0,()=>{
      box(-425*cos(yaw),-879,850*cos(yaw),1758,grad(0,-879,0,879,"#171717","#969695","#363633","#eee8d7","#050506"),74)
     })
    }
   }
   for(let j=0;j<n;j++){
    const x0=856*j/n-428,x1=856*(j+1)/n-428,k=1/(1+x0*sin(yaw)/2340),X=cos(yaw)*x0*k,R=cos(yaw)*x1/(1+x1*sin(yaw)/2340);
    c.drawImage(panel,x0+428,0,856/n,1776,X,-888*k,R-X+.72,1776*k)
   }
  })
 }
 const budget=namedScreen(rawBudget,0),options=namedScreen(rawOptions,1),offer=namedScreen(rawOffer,2);
 // An illuminated floor in perspective. A single physical runway leads to the five-bar insignia.
 function runway(horizon:number,offset:number,tint:string,phase:number,strength=1){
  const vanish=offset*154;
  stack(0,0,1,0,()=>{
   box(-1100,horizon,2200,1064,grad(0,horizon,0,550,"#020308e5","#080812f2","#04040a"));
   for(let j=0;j<19;j++){
    const u=((j+phase)%19)/19,d=pow(u,2.38),y=horizon+(608-horizon)*d;
    path(-1100,y,1100,y,tint+"34",.41+1.4*d)
   }
   for(let j=-13;j<=13;j++){
    const x=(j*171+offset*313);
    path(vanish+(x-vanish)*.19,horizon,x,602,j%4?tint+"32":tint+"9c",j%4?1:2.5);
    if(j%4===0){
     const u=((j+16)*.51+phase*.6)%1;
     const l=.19+.81*u;
     flare(vanish+(x-vanish)*l,horizon+(602-horizon)*u,tint,.22*u)
    }
   }
   light(0,horizon,1512,57,tint,.218);
  },strength)
 }
 // Reproduce the app's six-bar Mark vector, Anton lettering and tracking.
 const officialWave=new Path2D("M2 9v6M6 4v16m4-13v10m4-15v20m4-17v14m4-10v6");
 function marquee(age:number,close=false){
  const progress=go(age,-.18,.92),f=1-progress,size=431;
  c.save();
  c.font="400 "+size+"px "+headline;c.letterSpacing=(-.04*size)+"px";
  const label=c.measureText("FAIMA").width,full=label+size*1.16;
  const scale=1510/full;
  stack(0,0,scale*(1+.073*f),-.008*f,()=>{
   const X=-full*.5;
   light(X+.48*size,-24,650,418,"#f50a48",.207+.157*f+.032*hit);
   const shift=close?-4:2;
   stack(X,-size*.5+shift,size/24,0,()=>{
    c.lineWidth=2;c.lineCap="round";c.lineJoin="round";
    c.strokeStyle="#ff4162";c.stroke(officialWave)
   });
   c.fillStyle="#ffffff";c.textBaseline="alphabetic";c.textAlign="left";
   const m=c.measureText("FAIMA");
   c.fillText("FAIMA",X+size*1.16,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)*.5);
   const shine=range(age,.27,2.38);
   if(shine>0&&shine<1)flare(X+full*shine,188,white,sin(PI*shine)*.41)
  });
  c.restore()
 }
 // The crystal of the countdown and its hands are on different focal planes.
 // Time slows to a halt on the same six-point gap we'll revisit after the brief.
 function coldOpen(t:number){
  const punch=go(t,-.026,.86),ease=curve(t,.79,1.71), rewind=curve(t,3.10,3.84);
  const xrot=-.176+.176*punch, d=.955*(1-punch)+.126*(1-ease)+.018*t;
  const pink="#ff2456",cyan="#74f6ff";
  const blink=(time:number,len:number)=>Math.exp(-pow((t-time)/len,2));
  const A=blink(.135,.064)+.65*blink(1.63,.085);
  back("#020307");
  for(const side of [-1,1]){
   const neg=side<0,col=neg?cyan:pink;
   const reveal=go(t,neg?.28:.65,.91);
   stack(0,0,1.02+.1*(1-punch)+.054*t,0,()=>{
    mask(neg?-1100:0,-610,1100,1220,0,()=>{
     const slot=neg?0:3;
     const xx=(neg?-1123:-26)+side*46*(1-reveal);
     portrait(slot,xx,neg?-746:-495,1145,1368,neg?1.43:1.02,neg?.467:.516);
     box(-1160,-697,2320,1512,grad(0,-551,0,462,"#02040ecf","#05071205","#08081209","#03050a9e","#020308"));
     box(-1160,-642,2320,1342,grad(0,0,side*1001,0,"#020308","#020308f7","#03040c74","#0405061c","#040408ac"));
     c.save();c.globalCompositeOperation="color";box(-1170,-620,2340,1240,neg?"#5188a098":"#ae475e9b");c.restore();
     light(side*(936-71*t),-138,470,892,col,.16+.15*A);
     for(let i=0;i<69;i++){
      const v=rand(i+16),y=-548+1090*rand(i*7+1),x=side*(431+613*v-84*(.61+v)*t);
      circle(x,y,1+1.9*v,i%4?"#ffffff68":col)
     }
    })
   },(.03+.96*reveal)*(1-rewind));
   stack(side*(659+77*(1-reveal)),157+31*(1-ease),.94+.026*ease,0,()=>{
    const r=go(t,.83+(neg?0:.19),.54);
    path(-183,55,183,55,grad(-183,0,183,0,col+"00",col,col+"00"),2.8);
    type(neg?"ALEX VELEA":"AMI",0,-11,75,469,white);
    type(neg?"2.426":"2.432",0,119,63,321,col,true);
    flare(136-272*r,55,col,.44*(1-r))
   },go(t,.82+(neg?0:.16),.39)*(1-rewind));
  }
  const clockZ=1.06+d-.289*ease;
  stack(0,-21-46*ease,clockZ,xrot,()=>{
   const p=(.978-.172*curve(t,.12,3.05))*(1-rewind);
   const v=357,hand=-PI*.5-.51*sin(.6*t)-rewind*21.75;
   light(0,0,462,511,pink,.41+.25*A);
   circle(0,0,v+8,grad(-292,-187,331,117,"#17242e","#445b73","#090c12","#2b2838","#0b0c12"));
   circle(0,0,v+7,grad(103,-440,-85,442,"#ffb4a1","#101724","#b4cde8","#172c40","#7b89a0"),2.7);
   circle(0,0,v-1,"#040711");circle(0,0,v-56,"#fbdde52d",1.3);
   circle(0,0,v-67,"#161a22",1);
   for(let j=0;j<180;j++){
    const a=turn*j/180-PI/2-.022*t-rewind*PI*1.13;
    const h=j%15===0?37:j%3===0?22:9,r=342;
    path((r-h)*cos(a),(r-h)*sin(a),r*cos(a),r*sin(a),j%15===0?white:j%3===0?"#fb98a9":"#cfeaff57",j%15===0?5:1.96)
   }
   ring(0,0,v-9,p,pink,6);
   for(let j=0;j<11;j++){
    const a=hand+.0039*j;
    path(353*cos(a),353*sin(a),375*cos(a),375*sin(a),j%2?pink:white,1.4)
   }
   light(351*cos(hand),351*sin(hand),122,135,pink,.95);
   flare(351*cos(hand),351*sin(hand),pink,.95+.35*A);
   const local=1+round(59*rewind);
   type("00:"+serial(min(59,local)),0,3,200,507,silver(-14));
   stack(0,-161,.182,0,()=>marquee(t*1.73));
   fade(1-rewind,()=>type("ULTIMA SECUNDĂ",0,174,36,449,"#ff6e87",true));
   if(rewind>0)fade(rewind,()=>wave(0,179,340,97,pink,31));
   const phase=-764+t*545;
   mask(-357,-357,714,714,357,()=>box(-370,-376,744,752,grad(phase-120,-10,phase+219,98,"#fffeef00","#bbdfff17","#fffeef00")))
  },1-curve(rewind,.33,.92));
  stack(0,386+.4*(1-ease)*262,1+.28*(1-ease),0,()=>{
   lift("CINE IA CONTRACTUL?",0,0,119,1390,t-1.534,white,.264)
  },ease*(1-rewind));
  if(t>3.1){
   const f=range(t,3.11,3.84);
   // Vanishing-point fly-through. Real thumbnails rewind like strips of film.
   for(let m=35;m>=0;m--){
    const theta=(m%6+.5)*turn/6+.41*f-.46;
    const distance=2.61+floor(m/6)*.59-6.1*f;
    if(distance<=.13)continue;
    const z=1/distance;
    stack(cos(theta)*651*z,sin(theta)*549*z,z,-.064+.16*f,()=>{
     image(photos[m],-219,-124,438,248);
     box(-219,-124,438,248,"#ea286d51");
     path(-219,-124,219,-124,pink,4)
    },go(f,0,.24)*.87*clip01(z*1.62))
   }
   for(let j=0;j<81;j++){
    const a=j*2.399963+rndDrift(j,f),v=rand(j)*1231*pow(f,.62),l=139*f+v*.39;
    path(v*cos(a),v*sin(a),(v+l)*cos(a),(v+l)*sin(a),j%2?"#ffd1df80":"#ff124b70",1.2+f*2.3)
   }
   light(0,0,1380*f+1,952*f+1,pink,.86*pow(f,4));flare(0,0,white,.69*rewind)
  }
  function rndDrift(j:number,f:number){return (j%3)*.035+f*.42}
 }
 // Lenses, a row of illuminated consoles and the visual beat linking each act.
 function filmLight(t:number){
  if(t>84.9)return;
  // Refraction across the display, triggered by a real press in the application.
  const burns=[8.295,9.91,14.874,20.046,21.779,25.016,29.692,32.744,35.764,38.797,48.759,52.208,57.692,61.867,68.221,74.001];
  for(const [id,at] of burns.entries()){
   const dt=t-at;
   if(dt<-.191||dt>.238)continue;
   const tint=id<3?"#ff4a59":id<7?"#ffce7b":id<10?"#74ecd4":id===14?"#79daff":"#ffce87";
   const z=range(dt,-.191,.238),power=sin(z*PI),front=(id%2?-1:1)*(z*2921-1460);
   stack(front,0,1,(id%2?-1:1)*.243,()=>{
    const band=grad(-351,0,448,0,tint+"00",tint+"1b",tint+"66","#fff8e83f",tint+"00");
    box(-353,-910,804,1820,band);
    for(let i=0;i<9;i++){
     const x=181*rand(i*17)-122;
     path(x,-890,x,890,tint,1+2*rand(i+6))
    }
    light(-28,-83,111,1339,tint,.49);
    flare(-26,184-638*z,"#fff4d2",1.3)
   },power*.275)
  }
  // Focus the spectator on the centre, preserving editorial whites and the phone glass.
  const vignette=c.createRadialGradient(0,-30,509,0,0,1110);
  vignette.addColorStop(0,"#01000700");vignette.addColorStop(.71,"#03000613");vignette.addColorStop(1,"#01000569");
  back(vignette);
  if(t>14.86&&t<20.04){
   const u=b%2/2;
   for(const dir of [-1,1]){
    for(let j=0;j<15;j++){
     const h=6+124*pow(abs(sin(1.48*j+u*5.34)*cos(j*.143+u*7.61)),2);
     const x=dir*(939-6*abs(7-j));
     const y=(j-7)*58;
     path(x,y,x-dir*h,y,grad(x,y,x-dir*h,y,white,"#fff0"),1.9)
    }
   }
  }
  // The press turns into a brilliant metallic pulse and draws the 24 ideas.
  if(t>9.44&&t<10.88){
   const p=range(t,9.44,10.88),z=range(t,9.54,10.33);
   const cx=-427*(1-z),cy=201*(1-z);
   const travel=pow(z,1.65);
   for(let j=0;j<4;j++){
    const r=(14+travel*1796)/(1+.4*j);
    circle(cx,cy,r,j%2?"#ff21565f":"#ffecbc53",2.3+6*(1-z))
   }
   for(let j=0;j<86;j++){
    const a=2.39996323*j+1.6*p,r=pow(p,1.34)*(1440+rand(j)*2499);
    const px=cx+cos(a)*r,py=cy+sin(a)*r;
    if(abs(px)>1027||abs(py)>616)continue;
    path(px,py,px+r*.19*cos(a),py+r*.19*sin(a),j%3?"#ff878c87":"#fff7e2bb",2.97)
   }
  }
  // When the timer stops the energy on the screen collapses into the last reaction.
  if(t>=44.37&&t<45.865){
   const u=range(t,44.37,45.865),r=220+243*(1-go(u,0,.4));
   const phase=turn*(1.02-u*.976)-PI*.5;
   fade(.77*sin(u*PI),()=>{
    for(let i=0;i<34;i++){
     const a=phase+i*.0048;
     circle(r*cos(a),-270+r*sin(a),(1-i/34)*5,i%2?white:ruby)
    }
    light(r*cos(phase),-270+r*sin(phase),88,88,ruby,.87)
   })
  }
  if(t>45.865&&t<46.413){
   const u=range(t,45.865,46.413);
   fade(.78*pow(1-u,1.2),()=>{
    circle(0,-206,48+1464*pow(u,.63),"#ffebc579",7+11*(1-u));
    for(let i=0;i<73;i++){
     const a=i*2.3999632,dist=157+2120*u*rand(i+45),h=29+dist*(.13+.48*rand(i));
     path(dist*cos(a),-206+dist*sin(a),(dist+h)*cos(a),-206+(dist+h)*sin(a),i%2?"#ffde829b":"#fff9",2.1)
    }
   })
  }
  if(t>=53.88&&t<57.67){
   // A single ribbon opens into three cash flows, exactly in the proportions of the example.
   const u=range(t,53.88,57.67),tip=curve(u,.02,.28),end=curve(u,.87,1);
   const x0=-818,ww=1636,y=368;
   const joints=[0,.95,.98,1];
   fade(1-end,()=>{
    for(let i=0;i<3;i++){
     const left=x0+joints[i]*ww,right=x0+ww*min(joints[i+1],tip);
     if(right>left)box(left,y,max(.1,right-left-3),11,[white,gold,ruby][i],3);
    }
    flare(x0+ww*tip,y+4,gold,.82*(1-go(u,.31,.23)));
   })
  }
 }

 function start(t:number){
  if(t<3.834){coldOpen(t);return}
  if(t<5.2){
   const u=range(t,3.834,5.2),bomb=1-go(u,0,.41);
   b=.46+3.36*u;
   stack(0,0,1+.28*bomb,0,()=>open());
   if(bomb)fade(.39*bomb,()=>back("#fffbf6"));
  }else if(t<8.30){
   b=3.861+8.13*range(t,5.20,8.30);open()
  }else if(t<9.91){
   q=12.01;b=4.529*range(t,8.30,9.91);briefRoom()
  }else{
   b=4.53+9.95*range(t,9.91,14.874);briefRoom()
  }
 }

 function open(){
  if(b<3.86){
   const zoom=1-go(b,-.148,1.68),leave=curve(b,3.48,3.86);
   const pan=88*sin(b*.8-1.42),base=1+.09*zoom+.26*leave;
   back("#05060b");
   stack(0,-11,base,0,()=>{
    const order=[0,2,3,1];
    // Four concert screens travel on independent vertical rails.
    for(let j=0;j<4;j++){
     const dir=j<2?-1:1, outer=j===0||j===3;
     const x=(j-1.5)*483+(outer?pan*.34:pan*.16),y=(outer?-337:-313)+86*zoom;
     const alpha=go(b,-.31+.075*j,1.13);
     stack(x,y,1,0,()=>{
      c.transform(1,.052*dir,0,1,0,0);
      mask(-234,-354,468,691,0,()=>{
       const f=order[j];
       portrait(f,-329,[-329,-421,-269,-318][j]-6*b,658,840,[1.44,.85,.85,1.12][j]);
       box(-258,-380,516,802,grad(0,-254,0,292,"#06060a7e","#10101c24","#15122173","#040410fa"));
       for(let n=-122;n<102;n++)path(-241,n*3,241,n*3,"#02030947",.87);
       box(-234,-329,468,665,grad(-234,0,234,0,"#0008","#0000","#0000","#0006"));
       path(-232,-283,-232,292,"#efab584d",3)
      });
      const y=-300+820*((.29*b+j*.38)%1);
      path(-230,y-242,-230,y,gold,2.4)
     },.26+.73*alpha)
    }
    runway(170,pan*.004,"#ff4162",1.3*b);
    light(0,39,1091,424,"#9f123e",.24);
    for(const dir of [-1,1]){
     for(let j=0;j<8;j++){
      const xx=dir*(111+j*121),yy=157;
      stack(xx,yy,1,dir*(.31+.41*sin(.61*b+j*.39)),()=>{
       c.beginPath();c.moveTo(-2,1);c.lineTo(-144,-992);c.lineTo(140,-992);c.lineTo(2,1);
       c.fillStyle=grad(0,0,-23,-911,"#ffca65","#ffe4cd00");c.fill()
      },.124+.076*hit);
      flare(xx,yy,gold,.24+.17*hit)
     }
    }
   });
   box(-989,-180,1978,648,grad(0,-180,0,437,"#05050800","#0a0613d6","#0a0613bc","#09060b71"));
   sparks(b+.28,-543,67,gold,84,.87);sparks(b+.09,466,83,gold,106,.9);
   stack(0,13,.958-.012*b+.97*leave,0,()=>{
    marquee(b);
    const h=go(b,-.23,.69);
    stack(0,286+48*(1-h),1,0,()=>{
     type("PLATFORMA GLOBAL RECORDS",0,0,55,960,white,true);
     for(const side of [-1,1])path(side*470,1,side*(470+124*h),1,"#ff4162",4)
    },h);
    lift("CAMPIONATUL ANUAL AL ARTIȘTILOR",0,413,93,1590,b-.33,white,.31)
   },1-leave);
   if(leave)fade(leave,()=>back(black));
   return
  }
  const a=b-3.86;
  const assemble=b-7.19,settle=curve(b,7.17,7.89),roll=curve(b,11.29,11.76),exit=curve(b,11.52,12);
  back("#0b0305");
  fade(.18+.17*settle,()=>image(stage,-1034,-630,2068,1260,.82,.39,1.25+.15*cos(b*.46)));
  box(-991,-572,1982,1144,grad(-732,0,809,180,"#0c0207b9","#7b000672","#280008c9"));
  runway(335,-.43+.06*a,"#ff3248",a,.81);
  const xp=-521-(1-go(a,0,1))*968+537*exit;
  light(xp,-191,913,991,"#ff1c29",.64);
  if(settle<1)stack(324,0,1.125+.023*a,.012-.006*a,()=>{
   const step=max(0,min(9,1+floor((b-4.75)/.21)));
   punch("Înscriere în FAIMA",0,-309,130,902,a);
   stack(0,75+466*(1-go(a,.08,.51)),1.023,.014,()=>{
    mask(-400,-284,800,568,32,()=>c.drawImage(keys[step],-400,-284,800,568));
    box(-400,-284,800,568,step===9?"#ffdb85":"#fff7",32,2.4);
    const p=range(b,7.08,7.66);
    if(p){circle(26,214,11+115*p,white,6*(1-p)+.12);flare(26,214,white,1-p)}
   });
   if(step>0)for(let j=0;j<9;j++)box(-389+86*j,396,76,5,j<step?white:"#fff3")
  },1-settle);
  // The actual mobile screen fills six moving depth planes, then closes into one phone.
  const z=.498+.071*settle+.018*sin(.65*a)+2.17*exit;
  const py=-19+39*settle-852*exit;
  const yaw=.79-.59*go(a,.16,2.56)+.24*sin(assemble*.55);
  handset(phone,xp,py,z,-.112+.097*settle+.041*sin(a*.61),yaw,assemble*1.69);
  if(settle&&roll<1){
   const f=season.intro.brand.app;
   stack(339+437*roll,-24,1+.011*assemble,0,()=>{
    fade(go(assemble,.12),()=>type("APLICAȚIE PERSONALIZATĂ",0,-353,48,922,white,true));
    lift("Coca-Cola",0,-172,181,968,assemble-.22,white,.37);
    const palette=[f.theme.primary,f.theme.ink,f.theme.surface,f.theme.accent];
    for(let i=0;i<4;i++){
     const v=go(assemble,.69+i*.18,.85),xx=-348+i*232;
     stack(xx-844*(1-v),40+53*(1-v),v*.995,-.51*(1-v),()=>{
      box(-107,-66,214,132,palette[i],21);
      box(-107,-66,214,132,"#ffffff76",21,2.3);
      const shine=-207+464*curve(assemble,.91+i*.164,1.86+i*.164);
      mask(-107,-66,214,132,21,()=>box(-107,-66,214,132,grad(shine-64,-40,shine+64,44,"#ffffff00","#ffffff50","#ffffff00")))
     },v)
    }
    const lab=go(assemble,1.47,.54);
    fade(lab,()=>{
     type("Identitatea brandului",0,196,55,872,white,true);
     path(-431,266,431,266,"#fff6",1.5)
    });
    fade(go(assemble,2.04,.47),()=>type("Culori. Stil. Ton.",0,350,68,894,"#ffe7a4",true))
   },settle*(1-roll));
   for(let i=0;i<5;i++){
    const h=range(assemble-i*.61,.17,1.01);
    if(h>0&&h<1)flare(xp+269-477*h,-296+i*139,white,sin(h*PI))
   }
  }
  lens("#fff6e2",.7);
  if(a<.61)slice(a,"#ef0616")
 }
 const spectra=[[64, 96, 55, 35, 38, 39, 55, 75, 57, 42, 42, 60, 40, 35, 46, 54, 62, 43, 33, 39, 43, 40, 37, 38, 41, 37, 36, 28, 27, 29, 18, 0, 40, 79, 79, 91, 47, 45, 72, 100, 67, 56, 37, 33, 45, 50, 33, 36, 46, 40, 51, 38, 31, 27, 31, 29, 28, 35, 34, 25, 25, 31, 23, 14, 18, 19, 31, 30, 34, 37, 47, 34, 36, 40, 41, 32, 31, 25, 22, 32, 33, 34, 32, 64, 87, 94, 43, 72, 53, 76, 67, 46, 21, 24, 41, 41], [25, 32, 37, 34, 27, 26, 34, 37, 32, 24, 30, 27, 34, 34, 36, 40, 39, 38, 22, 36, 38, 30, 34, 37, 22, 22, 21, 12, 18, 13, 18, 16, 22, 28, 38, 61, 53, 48, 39, 29, 40, 39, 45, 29, 33, 35, 31, 41, 28, 37, 36, 27, 46, 29, 42, 29, 33, 27, 32, 37, 20, 29, 21, 26, 32, 31, 27, 40, 32, 37, 51, 36, 38, 33, 35, 31, 35, 27, 33, 30, 20, 24, 14, 28, 100, 66, 53, 44, 52, 26, 15, 21, 27, 32, 20, 0], [77, 81, 87, 87, 89, 91, 100, 91, 92, 92, 50, 21, 7, 0, 3, 7, 20, 47, 47, 53, 49, 41, 47, 34, 36, 31, 38, 39, 39, 45, 56, 61, 66, 65, 66, 72, 70, 89, 74, 94, 83, 91, 89, 86, 88, 85, 86, 80, 90, 73, 91, 74, 52, 4, 10, 29, 27, 33, 38, 38, 35, 42, 38, 43, 45, 48, 55, 52, 57, 55, 62, 57, 71, 63, 75, 74, 81, 80, 84, 87, 82, 87, 78, 89, 81, 94, 81, 87, 79, 23, 9, 18, 34, 34, 37, 31], [33, 16, 10, 1, 0, 4, 7, 4, 18, 15, 10, 7, 6, 10, 1, 6, 40, 39, 53, 51, 31, 42, 42, 26, 23, 32, 37, 24, 27, 17, 25, 28, 29, 18, 21, 28, 21, 89, 83, 53, 52, 36, 19, 21, 36, 42, 45, 37, 28, 28, 35, 32, 33, 38, 37, 39, 44, 36, 33, 32, 26, 21, 25, 25, 26, 46, 100, 75, 70, 43, 38, 24, 19, 13, 9, 88, 60, 27, 26, 29, 23, 24, 20, 23, 25, 40, 29, 29, 29, 29, 27, 30, 33, 27, 74, 92]];
 function lineup(){
  if(b>=8){
   const a=(b-8)*2.25/3.25;
   back(black);
   stack(0,0,1.028+2.52*(1-go(a,0,1.29))+.6*pow(range(a,1.81,2.25),3),.084*(1-go(a,.05,1)),()=>{
    photos.forEach((im,j)=>{
     const y=floor(j/6)-2.5,x=j%6-2.5;
     stack(x*320+591*(1-go(a,.03*(j%3),1.17))*(j%12<6?1:-1),y*181,1,0,()=>{
      image(im,-158,-88,316,176);
      box(-158,-88,316,176,grad(0,0,0,88,"#0000","#020312ed"));
      type(cast[j].name,0,54,30,288,white,true)
     })
    })
   });
   const u=go(a,.134,.36)*(1-curve(a,1.97,2.25));
   stack(0,-4,.948+.045*u,0,()=>{
    box(-666,-171,1332,342,grad(-666,0,666,0,"#07070dfd","#100d10fe","#07070dfd"),8);
    const r=go(a,.15,.61);
    const line=grad(-643,0,643,0,"#ffbe5200","#ffcd7b","#fff3cd","#ffcd7b","#ffbe5200");
    for(const dir of [-1,1])path(-642*r,dir*170,642*r,dir*170,line,2);
    type("ARTIȘTII GLOBAL",0,-61,148,1218,white);
    type("ACCEPTĂ PROVOCAREA",0,95,67,1136,gold,true)
   },u);return
  }
  const i=min(3,floor(b/2)),age=b-2*i,col=tones[i],side=i%2?-1:1;
  const enter=go(age,-.041,.58),exit=curve(age,1.77,2);
  back(black);
  const x=-side*480;
  // Album cover and artist app move in separate planes. Spectra use the actual four excerpts.
  stack(side*(19*age-16),0,1.088-.035*age+.125*(1-enter),0,()=>{
   portrait(i,-969,-555,1938,1110,[.99,.968,.837,.846][i],side>0?.733:.271);
   back(grad(-side*814,0,side*644,0,"#04040af7","#06040dc0","#03061110"));
   box(-990,79,1980,481,grad(0,102,0,549,"#05030800","#050408de"))
  });
  light(x,-228,938,959,col,.34);
  const name=names[i].toUpperCase().split(" ");
  stack(x,-19,.969+.021*age,0,()=>{
   type("GLOBAL RECORDS",0,-390,38,690,white,true);
   const color=grad(-151,-18,302,103,white,col,col);
   if(name.length===2){
    lift(name[0],0,-232,209,837,age+.165,white,.14);
    lift(name[1],0,-1,244,860,age+.067,color,.164)
   }else lift(name[0],0,-95,310,862,age+.085,white,.21);
   stack(0,304+319*(1-enter),.788-.021*age,-side*(.04-.023*age+.248*(1-enter)),()=>{
    box(-415,-234,830,468,"#030307",44);
    mask(-399,-223,798,446,36,()=>c.drawImage(apps[i],0,201,800,446,-398,-223,796,446));
    box(-403,-227,806,454,grad(-260,-200,328,135,col,white,col),39,4)
   },enter)
  });
  const str=["DIN VINA TA","O CRIMĂ","VISELE","NOSTALGIA"][i];
  stack(side*486,331,1,0,()=>{
   const bars=spectra[i],cur=round(clip01(age/2)*93);
   for(let j=0;j<52;j++){
    const x=(j-25.5)*11,h=5+51*bars[(cur+j+70)%96]/100;
    path(x,-44-h,x,-44+h,j/52<age/2?col:white,5.6)
   }
   type(str,0,66,50,640,white,true)
  },enter);
  if(exit)fade(exit*.39,()=>back(col));
  const beamX=side*(994-2144*range(age,0,.49));
  if(age<.49)stack(beamX,0,1,.197*side,()=>box(-246,-720,492,1440,grad(-246,0,246,0,col+"00",col,col+"00")),.64*(1-enter));
  flare(x+side*(713*range(age,.07,1.21)-399),128,col,.57)
 }

 function briefRoom(){
  const u=b;
  theatre("#ff2542",.9);
  if(u<4.53){
   const push=curve(u,3.98,4.53),h=go(u,.02,.72);
   const p=1+push*1.17;
   stack(-483+485*push,-86-361*push,.76+.037*sin(u)+1.15*push,.047-.023*u,()=>{
    handset(phone,0,-94,1.04,0,-.246+.052*u);
   });
   stack(373+735*(1-h),-14,p,-.021,()=>{
    c.drawImage(word,-219,-417,438,137);
    punch("cere un hit",0,-116,191,861,u);
    punch("de vară.",0,107,213,862,u-.14,gold);
    type("BRIEFUL ÎN FAIMA",0,330,49,848,white,true)
   },1-curve(push,0,.32));
   return
  }
  const a=u-4.53,select=curve(a,4.53,5.63);
  const items=season.ideas.ideas.list;
  for(let j=23;j>=0;j--){
   const ix=(j%8)-3.5,iy=floor(j/8)-1,h=go(a,j*.029,.93),pick=j===0;
   const X=ix*231+23*sin(.86*a+iy),Y=iy*325+13*cos(j*.39+a*1.1);
   const factor=pick?1-select:1+.83*select;
   stack(X*factor*h+(pick?-505*select:0),Y*factor*h+(1-h)*460-4*select,.15+.66*h+(pick?1.67*select:0),ix*.018*factor+.6*(1-h)-(pick?.047*select:0),()=>{
    mask(-132,-169,264,338,15,()=>{
     image([can,micro,stage,sea,studios][j%5],-132,-169,264,338,j%5===0?.81:.52);
     box(-132,-169,264,338,grad(0,-168,0,168,"#0d030430","#0e030510","#050207ed"))
    });
    box(-132,-169,264,338,pick&&select?gold:"#fff7",15,2);
    type(serial(j+1),-85,-126,49,67);
    const title=items[j].title.replace(" × "," cu ").replace(":",""),words=title.split(" "),split=words.length<3?1:Math.floor(words.length/2);
    if(pick){
     type("Refrenul verii",0,80,43,229);
     type("15 SECUNDE",0,137,19,220,gold,true);
     if(select>.66){circle(85,-124,24,gold);check(85,-124,22,go(select,.66,.28),black)}
    }else{
     type(words.slice(0,split).join(" "),0,77,32,237);
     type(words.slice(split).join(" "),0,119,32,237)
    }
   },pick?1:1-select)
  }
  if(select<1)stack(0,-4,1+.012*a,-.026,()=>{
   box(-1127,-198,2254,396,"#07070bf5");
   punch("FAIMA GENEREAZĂ",0,-121,84,1196,a+.04,gold);
   punch("24 DE IDEI.",0,56,211,1489,a-.11);
   flare(-960+a*697,194,ruby,.91)
  },(1-curve(a,3.54,4.38)));
  if(select){
   const p=a-4.95;
   stack(361,0,1+.007*p,0,()=>{
    punch("Coca-Cola alege",0,-315,108,833,p-.05);
    punch("Refrenul",0,-93,207,926,p-.35,gold);
    punch("verii.",0,138,237,811,p-.48,gold);
    type("Fanii cântă ultimele 3 secunde.",0,358,51,934,white,true)
   },curve(select,.39,1));
   if(p>0&&p<1.37)flare(-889+582*range(p,0,1.37),282,gold,sin(PI*p/1.37))
  }
 }
 function rightToUse(k:number){
  const over=k===4,solution=k===5,solved=solution&&b>=3.06;
  const col=over?"#ff203c":solved?mint:solution?gold:mint;
  theatre(col,.86);
  if(solution&&!solved){
   const phase=curve(b,2.21,3.06);
   fade(.064,()=>image(options,-1120,-676,2240,1352,.5,.518,1.12));
   punch("3 soluții.",0,-316,197,1010,b);
   for(let i=2;i>=0;i--){
    const v=go(b,.089*i,.66);
    stack(0,-67+i*179+(1-v)*421+(i?870*phase:0),.99+(!i?.23*phase:0),-.037+.023*i,()=>{
     const ink=i?white:black;
     box(-807,-81,1614,162,i?"#100f16fa":phase>.57?mint:gold,26);
     box(-807,-81,1614,162,"#ffffff63",26,2);
     type(serial(i+1),-694,1,78,129,ink);
     type(["Altă înregistrare","Mărești bugetul","Doar postarea"][i],-551,0,84,782,ink,false,"left");
     type(i===1?"52.000 €":"50.000 €",731,1,93,363,ink,false,"right");
     if(i===0)check(263,0,72,phase,black)
    },v*(i?1-phase:1))
   }
   return
  }
  if(over&&b<2.13){
   const u=curve(b,1.69,2.13);
   back(grad(-680,-331,663,520,"#240006","#930016","#35000b"));
   fade(.085,()=>image(budget,-1072,-566,2144,1132,.36,.51));
   stack(0,-21,1+.029*b+.35*u,-.05,()=>{
    type("Aprobările se pierd în chat.",-813,-304,89,1451,white,false,"left");
    box(-813,-181,1626,328,white,72);
    c.beginPath();c.moveTo(-750,90);c.lineTo(-849,224);c.lineTo(-581,117);c.fillStyle=white;c.fill();
    type("Și reclama plătită?".slice(0,round(range(b,0,.81)*19))+(b<.87?"│":""),-711,-16,160,1434,"#9d0b1c",false,"left");
    type("14 ZILE",566,266,72,421,white)
   },1-u);
   return
  }
  const a=over?b-2.13:solved?b-3.06:b;
  const f=go(a,0,.57),X=334;
  const kick=1-f;
  const money=over?52000:50000;
  const xTel=-538-554*(1-f);
  light(-473,13,738,765,col,.23);
  handset(over||solved?options:budget,xTel,64+43*sin(a),.633+.02*a,-.075-.04*sin(a),.56-.14*a);
  stack(X+(over?kick*43*sin(a*79):0),-35,1+.24*kick,0,()=>{
   type("CAMPANIA COCA-COLA",0,-366,45,893,white,true);
   marker(over?"14 ZILE DE RECLAMĂ PLĂTITĂ":solved?"ÎNREGISTRAREA B":"POSTARE ORGANICĂ",0,-271,1000,col);
   type(fmt(money)+" €",0,-46,262,1053,over?"#ff3e55":white);
   const h=go(a,.31,.49);
   stack(0,209,1+.67*(1-h),-.022,()=>{
    box(-484,-93,968,186,col,15);
    type(over?"APROBARE ANULATĂ":solved?"DREPTURI INCLUSE":"APROBATĂ",0,0,94,880,black)
   },h);
   if(solved)sparks(a-.48,0,245,mint,95,.78);
   if(over)type("Drepturi suplimentare de 2.000 €",0,372,47,865,white,true)
  });
  flare(X-528+1059*range(a,.22,1.44),99,col,.71);
  if(over||solved)slice(a,col)
 }
 function delivery(k:number){
  const a=k===6?b:b+5.25;
  theatre("#ec263b",.85);
  if(a<5.25){
   const travel=curve(a,.79,2.65),focus=curve(a,2.29,3.18),accept=curve(a,4.52,5.25);
   const x=-592-707*focus;
   handset(phone,x,-106,.606,-.087,.41);
   handset(offer,608-591*focus,-180-162*focus,.61+.604*focus,.075-.09*focus,-.38+.39*focus);
   if(focus<1)stack(0,-20,1,0,()=>{
    wave(0,-267,143,169,ruby);
    punch("De la brand",0,-84,104,550,a);
    punch("la artist.",0,53,128,498,a-.07,gold);
    marker("REFRENUL VERII",0,244,497)
   },1-focus);
   const fx=x+180+travel*862;
   if(focus<1)for(let j=0;j<52;j++){
    const u=j/52,yy=297+61*cos(u*18-4*travel)*sin(u*PI);
    if(travel>u)path(-427+u*865,yy-17*sin(u*43),-427+u*865,yy+17*sin(u*43),white,6)
   }
   if(travel>0&&travel<1)flare(fx,272,ruby,1.29);
   if(focus)stack(0,-8,1,0,()=>{
    back("#040509e8");
    box(-557,-401,1114,142,"#090710",26);
    type("OFERTĂ PENTRU ALEX VELEA",0,-330,53,973,gold,true);
    mask(-577,-228,1154,622,44,()=>c.drawImage(offer,0,1033,800,504,-577,-228,1154,622));
    box(-577,-228,1154,622,"#ffe4a8",44,4);
    if(accept){circle(61,299,143*accept,white,7);flare(54,291,gold,1-accept)}
   },focus);
   return
  }
  const u=a-5.25;
  for(let i=0;i<4;i++){
   const age=u-i,ok=go(age,0,.32),x=(i-1.5)*461;
   stack(x,-19+466*(1-go(u,i*.052,.55)),1,0,()=>{
    mask(-219,-440,438,811,15,()=>{
     portrait(i,-219,-440,438,811,[1.95,2.06,1.23,2.47][i]);
     box(-219,-440,438,811,grad(0,-440,0,371,"#03020e3e","#0c041024","#040208a2","#050308ff"));
     if(!ok)box(-219,-440,438,811,"#0006");
     type(names[i],0,81,90,407);
     if(ok)stack(0,-336-(1-ok)*182,1+.22*(1-ok),-.055,()=>{
      box(-246,-63,492,126,mint);
      check(-140,0,65,ok,black);type("ACCEPT",46,2,70,260,black)
     },ok);
     if(ok)mask(-195,164,390,131,12,()=>c.drawImage(accepted,0,626,800,274,-195,164,390,131))
    });
    box(-219,-440,438,811,ok?mint:"#ffffff44",15,2.1);
    sparks(age,0,-328,mint,44,.48)
   })
  }
  type("Un duel. Un singur contract.",0,415,60,1504,white,true);
 }
 function approvals(){
  theatre("#02c495",1.01);
  fade(.18,()=>image(studios,-1010,-620,2020,1240,.5,.52,1.09+.018*b));
  const seal=curve(b,3.59,4.04);
  stack(0,0,.995+.016*b+.51*seal,0,()=>{
   marker("ÎNREGISTRAREA B     VERSIUNEA 3",0,-394,1179,mint);
   punch("Aceeași versiune.",0,-202,177,1548,b);
   for(let i=0;i<4;i++){
    const u=go(b,1.5+i*.625,.38),x=(i-1.5)*414;
    const h=go(b,.13*i,.61);
    stack(x,131+572*(1-h),1,0,()=>{
     circle(0,0,118,u?mint:"#101d22");
     ring(0,0,118,h,u?white:"#ffffff58",3);
     if(u){check(0,0,119,u,black);sparks(b-1.5-i*.625,0,0,mint,44,.41)}
     else type(serial(i+1),0,0,86,161,"#dff6e9");
     if(i<3)path(121,0,292,0,u?mint:"#fff6",6);
     type(["Brand","Manager","Partener","Drepturi"][i],0,207,69,385,u?mint:white)
    })
   }
  },1-seal);
  if(seal)stack(0,0,1+.63*(1-seal),-.035,()=>{
   back("#092621");
   for(let i=1;i<=9;i++)circle(0,0,145+i*57+159*(b-4),"#83ffd132",3);
   marker("LANSARE",0,-247,1001,mint);
   punch("CONFIRMATĂ.",0,0,251,1648,b-3.8,mint);
   faceting(-260,267,520,b-3.58,white);
   flare(-829+1581*range(b,3.87,4.94),161,mint,1.23)
  },seal)
 }

 const reactions=[new Path2D("M0 42C-16 32 -68 -7 -40 -35Q-20 -54 0 -29Q20 -54 40 -35C68 -7 16 32 0 42Z"),new Path2D("M-39 40L-32 19C-80 -64 55 -66 48 -3Q41 44 -12 32Z"),new Path2D("M-47 34Q-44 -9 5 -19L4 -48L51 -6L4 36L5 12Q-22 8 -47 34")];
 function icon(i:number,x:number,y:number,r:number,col:string){stack(x,y,r/100,0,()=>{c.fillStyle=col;c.fill(reactions[i])})}
 const touch=[2,3.25,4.5,5.25,5.75,6.25,6.75,7.25,7.75,8.25,8.5,8.75,9,9.25,9.5,9.75,10,10.25];
 function feed(id:number){
  const u=id?(b*(.8+1.65*rand(id))+6*rand(46+id))%6:b;
  box(-232,-472,464,944,grad(-231,-432,230,448,"#ece4d8","#23202a","#909498","#201f28","#eddfd7"),65);
  box(-227,-467,454,934,"#030306",62);
  mask(-216,-456,432,912,55,()=>{
   const step=curve(u,.81,1.52)+curve(u,4.94,5.74);
   for(let i=0;i<3;i++){
    const y=912*(i-step);if(abs(y)>912)continue;
    image([sea,stage,studios][(i+id)%3],-216,y-457,432,914,.46+.1*sin(t+id),.5,1.12);
    if((i+id)%3===1){
     const heat=sin((u+id)*3);
     light(-89+93*heat,y-84,163,393,"#0edbff",.21);
     light(103-91*heat,y+124,176,257,"#ff9b0a",.19);
    }
    box(-216,y-460,432,920,grad(0,y-457,0,y+456,"#0008","#0000","#000c"));
    type("Urmărești    Pentru tine",0,y-348,24,370,white,true);
    type(["Apus de vară","Alex Velea","Din studio"][(i+id)%3],-177,y+358,30,287,white,true,"left");
    if(i===1)type("Refrenul verii",-177,y+397,23,248,white,true,"left");
    wave(-89,y+293,170,57,white,23);
    for(let j=0;j<3;j++){
     const a=u-touch[j],on=i===1&&a>=0,size=58+24*sin(PI*range(a,0,.36));
     icon(j,159,y+7+116*j,size,on?[ruby,mint,gold][j]:white);
     type(String([942,72,86][j]+Number(on)),159,y+59+116*j,22,82,white,true);
     if(on&&a<.49){
      const pop=range(a,0,.49);
      fade(1-pop,()=>circle(159,y+7+116*j,35+52*pop,[ruby,mint,gold][j],3))
     }
     if(on&&a<.83)stack(-5,y-138*a,go(a,0,.24),-.15*(1-a),()=>{
      if(j===1){box(-118,-51,236,102,white,34);type("Încă o dată!",0,0,31,216,black,true)}
      else icon(j,0,0,158,j?gold:ruby)
     },1-curve(a,.4,.83))
    }
   }
   box(-67,-437,134,32,"#07070a",22);box(-68,428,136,6,white,4)
  })
 }
 // Physical lighting rig for the field of phones and the two final score lanes.
 function raceLights(px:number,py:number,age:number,weight:number,shade:string,dir:number){
  const u=dir*.41+.14*sin(age*1.31+px);
  stack(px,py,1,u,()=>{
   c.globalCompositeOperation="lighter";
   for(let j=0;j<3;j++){
    const w=17+j*72;
    const beam=grad(0,0,0,1280,shade,shade+"68",shade+"00");
    c.beginPath();c.moveTo(-12,0);c.lineTo(-w,1280);c.lineTo(w,1280);c.lineTo(12,0);
    c.fillStyle=beam;c.fill()
   }
   path(0,0,0,1130,grad(0,0,0,1130,white,shade+"00"),2.6)
  },.137*weight);
  flare(px,py,shade,weight*.67)
 }
 function raceStadium(){
  back("#040509");
  const push=1-go(b,0,1.08),roll=curve(b,4.87,8.48);
  stack(0,0,1.11+.28*push-.087*roll,-.052*push,()=>{
   fade(.93,()=>image(stage,-980,-554,1960,1108,.43+.05*sin(.45*b),.53+.052*roll,1.13));
   back(grad(-960,0,960,0,"#05020c42","#03070ebe","#10050593"));
   for(let j=0;j<10;j++)raceLights(-908+203*j,-458+37*cos(j),b,.53+.11*hit,j%2?"#58d8ff":"#ffb964",j<5?-1:1)
  });
  // Rows of lights skim the floor in perspective.
  for(let j=0;j<7;j++){
   const h=(b*.54+j/7)%1,y=322+199*h*h;
   path(-960,y,960,y,grad(-960,y,960,y,"#79d7ff00","#95d8ff47","#ffefac00"),.8+1.6*h)
  }
  for(const side of [-1,1])for(let i=0;i<6;i++){
   path(side*(390+i*98),398,side*(650+i*278),565,"#ffd58844",1.3)
  }
  lens("#b9efff")
 }
 // The same two lanes span the final second and the downbeat. They move on
 // opposite arcs, keeping the names, ranks and live scores attached to the photos.
 function raceBreak(left:number,right:number){
  const u=b-9.64,entry=curve(u,0,.52),age=b-12.25;
  if(u<=0)return;
  const wall=curve(b,9.79,11.38),swap=curve(age,-.08,.88);
  const pivot=sin(PI*swap),hold=1-curve(b,10.96,12.25);
  const crash=age<0?0:1-go(age,0,.7),advance=curve(age,.45,1.26);
  const lean=1-entry;
  stack(0,0,1+.18*lean+.021*crash,.041*lean-.005*crash,()=>{
   back("#030407");
   // Two stills on the LED wings. The light on each wing is driven by rank.
   for(const side of [-1,1]){
    const slot=side<0?0:3,leading=side<0?left>right:right>=left;
    const accent=leading?gold:slot?"#ec8dbf":"#75ebff";
    const dx=side*(589+74*lean);
    stack(side*524*lean,0,1,0,()=>{
     mask(side===-1?-1010:0,-594,1010,1188,0,()=>{
      const widen=1+.101*wall+.038*crash;
      stack(dx,-270,widen,0,()=>{
       const x=side<0?-980:-22;
       portrait(slot,x-dx,slot?-325:-399,1002,935,slot?1.33:1.55,side<0?.35:.632)
      });
      box(-981,-570,1962,1140,grad(0,-554,0,80,"#05040a31","#03050a00","#03040714","#030407e9","#030407"));
      box(-981,-570,1962,1140,grad(0,0,side*512,0,"#030407","#030407c6","#04070b00"));
      light(side*924,-503,632,577,accent,.37);
      for(let j=0;j<3;j++)raceLights(side*(242+j*61),-504,b,.54,accent,-side*.75);
      for(let i=0;i<5;i++){
       stack(side*(883+i*36),-248,1,.125,()=>{
        box(-3,-397,i===2?11:3,824,grad(0,-340,0,319,accent+"00",accent,accent+"00"))
       },.74-i*.086)
      }
     });
     light(side*736,354,551,338,accent,.11);
     type(names[slot].toUpperCase(),side*615,-107,76,492,white);
     path(side*390,-56,side*839,-56,grad(side*390,0,side*839,0,accent+"00",accent,accent+"00"),5)
    });
   }
   // The final six-point margin remains legible while the music is held.
   stack(0,-274-15*curve(age,0,1),.93+.055*wall+.032*crash,0,()=>{
    const radius=216,phase=.06+.75*curve(u,0,.94)+.19*curve(age,-.37,.04);
    circle(0,0,radius+10,"#020308cc");
    circle(0,0,radius+2,"#f4eed76e",1);
    for(let i=0;i<72;i++){
     const theta=i*turn/72-PI*.5,r=i%6?radius-9:radius-22;
     path(r*cos(theta),r*sin(theta),radius*cos(theta),radius*sin(theta),i<72*phase?"#fff4":gold,i%6?2:4)
    }
    const hue=age<0?ruby:gold;
    ring(0,0,radius+9,1-phase,hue,7);
    if(age<0)flare(226*sin(turn*(1-phase)),-226*cos(turn*(1-phase)),ruby,.45);
    type(age<0?"00:01":"00:00",0,-64,118,323,silver(-64));
    type(age<0?"ULTIMA SECUNDĂ":"FINAL",0,-154,26,272,hue,true);
    const gap=abs(round(right)-round(left));
    if(age<0){
     type(fmt(gap),0,59,103,269,gold);
     type("PUNCTE DIFERENȚĂ",0,146,24,297,white,true)
    }else{
     crown(0,89,.63,age+.18)
    }
   });
   const high=max(left,right);
   const pylon=curve(age,.22,.93);
   for(const side of [-1,1]){
    stack(side*(940+19*sin(age*3)),208,1,0,()=>{
     for(let i=0;i<7;i++){
      const v=rand(i*19+153)*.7+.3;
      path(side*12*i,284,side*12*i,284-624*v,grad(0,285,0,-411,gold,gold+"00"),2.8)
     }
    },pylon)
   }
   const drawLane=(i:number)=>{
    const hero=i===0,side=hero?-1:1,score=hero?left:right;
    const lead=hero?left>right:right>=left,tint=lead?gold:hero?"#80f2ff":"#e7abcb";
    const lane=i===0?1-swap:swap;
    const cy=105+221*lane+(1-entry)*439;
    const height=1-.472*pivot+(hero?.039:.012)*advance;
    const cx=side*479*pivot;
    stack(cx,cy,height,side*.037*pivot,()=>{
     const r=825,progress=1642*score/high;
     box(-r,-94,r*2,188,"#080b13",13);
     box(-r,-94,r*2,188,grad(-r,0,r,0,tint+(lead?"69":"31"),"#151520","#0d0f18",tint+(lead?"2e":"15")),13);
     box(-r,-94,r*2,188,tint+(lead?"ed":"72"),13,lead?3:2);
     const stripe=grad(-834,0,-684,80,tint,white,tint);
     box(-824,-93,140,183,stripe,11);
     type(lead?"1":"2",-754,-1,124,97,"#09090e");
     type((hero?names[0]:names[3]).toUpperCase(),-621,-6,121,699,white,false,"left");
     // Short optical streaks travel with the counter only during the bass hit.
     if(hero&&age>0&&age<1.17){
      for(let j=0;j<9;j++){
       const v=((age*2.39+rand(j*7))%1),x=87+677*v;
       const y=-71+131*rand(j*19);
       path(x-145,y,x,y,grad(x-145,y,x,y,tint+"00",tint+"6a"),1+2*rand(j))
      }
     }
     type(fmt(score),779,-1,142,486,lead?metal(521,0,338):white,false,"right");
     box(-681,76,1495,11,"#414450",5);
     const length=1495*progress/1642;
     box(-681,75,length,13,grad(-681,75,-681+length,75,tint+"98",tint,white),6);
     flare(-681+length,81,tint,.58+.21*crash);
     if(lead&&hero&&age>0){
      const x=-816+1627*curve(age,.47,1.25);
      flare(x,-92,gold,.78*advance);
      box(-r,-94,1650,188,"#ffe9a40f",13)
     }
    })
   };
   drawLane(1);drawLane(0);
   if(age>0){
    sparks(age,-131,-64,gold,146,.92);
    flare(785-1669*range(age,.01,.64),-39+34*crash,gold,1.03*crash);
    fade(.35*crash,()=>back("#ffcd84"))
   }
   if(hold>0)fade(.21*hold,()=>lens("#dffbff"))
  },go(entry,0,.46))
 }
 function showDuel(){
  const A=season.race[43].rows,W=season.won.duel.rows;
  const h=touch.reduce((acc,v,j)=>acc+go(b,v+.21,.34)*(j<3?1.86:1),0)/20.58;
  const values=A.map(row=>{
   const to=W.find(r=>r.id===row.id)!,focus=row.id==="mara";
   let score=row.score+((focus?2320:to.score)-row.score)*(focus?h:curve(b,3.33,10.07));
   if(focus)score+=106*curve(b,9.02,10.12);
   const p=(score-row.score)/(to.score-row.score),slot=ids.indexOf(cast.findIndex(a=>a.id===row.id));
   return {score,focus,slot,id:row.id,name:row.name,eng:row.engagement+(to.engagement-row.engagement)*p,cont:row.continuations+p*(to.continuations-row.continuations),metrics:(["tiktok","instagram","youtube"] as const).map(tag=>row.platforms[tag]+(to.platforms[tag]-row.platforms[tag])*p)}
  });
  const hi=max(...values.map(r=>r.score));
  const rank=(r:typeof values[number])=>values.reduce((sum,z)=>sum+(z.id===r.id?0:curve(z.score-r.score,-7,7)),0);

  const hero=values.find(v=>v.slot===0)!,rival=values.find(v=>v.slot===3)!;
  if(b>=10.16){raceBreak(rival.score-6,rival.score);return}
  raceStadium();
  const open=curve(b,1.07,1.78),ten=curve(b,4.94,5.61),wall=curve(b,7.06,7.92),rush=curve(b,9.18,10.12);
  const pane=319+1103*(1-open)-310*rush;
  const px=-575-13*open-875*rush;
  // The spectator has a normal feed. Zoom out to ten independent feeds and then to a wall.
  const scale=(1.06-.17*open-.602*ten-.117*wall)+.62*(1-go(b,0,.83));
  mask(-960,-540,796+291*(1-open),1080,0,()=>{
   const tilt=-.16+.163*open-.109*wall;
   stack(px,-18,scale,tilt,()=>{
    for(let j=-4;j<=4;j++)for(let i=-6;i<=6;i++){
     const on=(!i&&!j)?1:abs(i)<3&&j>=0&&j<2?ten:wall;
     if(!on)continue;
     const id=i||j?1+(j+4)*13+i+6:0;
     const edge=abs(i)/7,depth=1/(1+.49*edge*edge*wall);
     const xx=(i*498+212*sin(b*1.35)*wall)*depth,yy=(((j-.5*ten*(1-wall))*969)+234*wall*cos(1.7*i+1.62*b))*depth;
     if(abs(xx*scale)>600||abs(yy*scale)>775)continue;
     stack(xx,yy,depth,wall*.029*i,()=>{c.scale(depth,1);feed(id)},on)
    }
   })
  });
  if(b<1.78)stack(236+500*open,-3,1+.018*b,0,()=>{
   punch("Fanii nu știu",0,-162,210,1137,b+.08);
   punch("de FAIMA.",0,69,235,1104,b-.045,metal(0,60,472));
   fade(go(b,.26,.38),()=>type("Nimic de instalat.  0 €.",0,271,60,971,white,true))
  },1-curve(open,.06,.65));
  if(!open)return;
  if(ten>0)fade(ten*(1-.35*wall),()=>box(-965,-540,763,1080,grad(0,-540,0,540,"#050609fa","#03030620","#00000025","#040309ef")));
  fade(open*(1-rush),()=>{
   box(-955,-535,744,137,grad(0,-531,0,-398,"#010306ee","#06070a00"));
   type("TikTok     Instagram     YouTube",-586,-460,42,661,white,true)
  });
  if(b>4.95&&b<7.24)stack(-591,-13,1+.025*sin(b*6),-.045,()=>{
   box(-368,-103,736,206,grad(-368,0,368,0,"#1b1407e8","#090807ff","#1a1204df"));
   box(-368,-105,736,3,gold);
   lift("Ei decid.",0,-4,168,594,b-4.95,white);
   box(-368,103,736,3,gold)
  },1-curve(b,6.51,7.22));
  const lane=(place:number)=>-170+171*place;
  const heighten=touch.reduce((h,v)=>max(h,sin(PI*range(b,v+.17,v+.6))),0);
  stack(pane,-15,.981+.018*open+.206*rush,-.078*(1-open)+.022*rush,()=>{
   box(-552,-473,1140,945,grad(-553,0,588,0,"#020308e6","#040811e9","#03050882"),14);
   box(-560,-479,1139,6,grad(-560,0,579,0,"#fff0",gold,"#fff0"));
   const shine=((b*.23)%1)*1288-706;
   flare(shine,-475,gold,.57);
   path(-556,-468,-556,451,grad(0,-492,0,451,"#fff0",gold,"#fff0"),2);
   // Broadcast lower thirds follow the actual order and platform counts from the game engine.
   type("DUEL",-512,-393,149,327,white,false,"left");
   c.drawImage(duel,655,77,132,51,-149,-463,210,81);
   circle(-134,-338,9+3*hit,ruby);
   type("LIVE",-108,-338,32,89,white,true,"left");
   type("SIMULAT",-15,-338,26,159,"#dbe1ef",true,"left");
   type("00:"+serial(max(1,Math.ceil(max(0,(12.01-b)*.65)))),531,-386,154,352,b>8.3?ruby:gold,false,"right");
   path(-513,-278,530,-278,"#ffffff32",4);
   const needle=-513+1043*range(b,0,12.25);
   path(-513,-278,needle,-278,gold,4);
   flare(needle,-278,gold,.42);
   for(const row of [...values].sort((a,z)=>Number(a.focus)-Number(z.focus))){
    const place=rank(row),y=lane(place),crownNow=row.score===hi;
    const col=crownNow?gold:row.focus?"#79efef":tones[row.slot],pulse=row.focus?heighten:0;
    const lead=1045*row.score/hi;
    const w=sin(PI*(place%1));
    stack((row.focus?-111:96)*w,y,1+.016*pulse-.088*w,0,()=>{
     box(-515,-79,1046,153,"#080c12",7);
     box(-515,-79,74,153,col,7);
     box(-440,-79,971,153,grad(-440,0,531,-91,col+(crownNow?"6f":"45"),"#111626ec","#151624a1",col+"26"),5);
     if(crownNow||row.focus)box(-515,-79,1046,153,col+"96",8,1.5);
     box(-514,67,1043,7,"#27323b",3);
     box(-514,66,lead,8,grad(-514,0,-514+lead,0,col+"af",col,white),3);
     box(-516+lead,61,4,18,white);
     if(pulse)flare(-514+lead,70,col,.73*pulse);
     type(String(round(place)+1),-478,-5,67,49,black);
     mask(-434,-66,124,122,5,()=>portrait(row.slot,-434,-66,124,122));
     type(row.name,-282,-27,62,284,white,false,"left");
     type(fmt(row.cont)+" continuări  ·  "+row.eng.toFixed(1).replace(".",",")+"%",-282,31,23,286,crownNow?gold:white,true,"left");
     // Use the actual platform legend from the product.
     c.drawImage(duel,710,305,216,22,26,-42,304,31);
     row.metrics.forEach((v,j)=>type(fmt(v),74+j*103,19,35,91,white));
     type(fmt(row.score),510,-6,91+6*pulse,164,crownNow||row.focus?col:white,false,"right")
    })
   }
  },curve(open,.12,.87));
  touch.forEach((at,i)=>{
   const u=range(b,at,at+.39);if(u<=0||u>=1||rush>.94)return;
   for(let j=0;j<(i<3?1:4);j++){
    const y0=i<3?-12+103*i:-389+803*rand(i*6+j),x0=i<3?-449:-840+561*rand(i*3+j);
    const targetY=-15+lane(rank(hero)),col=[ruby,mint,gold][i<3?i:0];
    const xy=(v:number)=>[x0+(pane-491-x0)*v,y0+(targetY-y0)*v-104*sin(PI*v)];
    for(let m=0;m<11;m++){
     const [xa,ya]=xy(max(0,u-m*.035)),[xb,yb]=xy(max(0,u-(m+1)*.035));
     fade((1-m/11)*(1-rush),()=>path(xa,ya,xb,yb,col,(10-m)*.77+.3))
    }
    const [ex,ey]=xy(u);
    fade((1-rush)*(1-curve(u,.74,1)),()=>icon(i<3?i:0,ex,ey,86/(1+j*.35),col));
   }
  });
  if(b>9.64)raceBreak(hero.score+(rival.score-6-hero.score)*curve(b,9.64,10.16),rival.score)
 }
 function winner(){
  const age=b-12.25,hero=season.won.duel.rows.find(r=>r.id==="mara")!;
  const rival=season.won.duel.rows.find(r=>r.id==="elia")!;
  const settle=curve(age,0,.81),sweep=curve(age,1.07,1.49);
  // From 2,426 to 5,225. Show the actual lane exchange before the hero frame.
  if(sweep<1)raceBreak(rival.score-6+(hero.score-rival.score+6)*settle,rival.score);
  if(sweep===0)return;
  const u=age-1.11,hitIn=go(u,0,.72),drift=curve(u,.14,3.98);
  const x=1260-2590*sweep;
  c.save();
  if(sweep<1){
   c.beginPath();c.moveTo(x+181,-552);c.lineTo(x-181,552);c.lineTo(1190,552);c.lineTo(1190,-552);c.closePath();c.clip()
  }
  back("#06060b");
  image(stage,-982,-555,1964,1110,.53,.42,1.11+.17*drift);
  back("#08060ede");
  // A full-size photographic stage wing carried by three offset LED blades.
  const shift=353*(1-hitIn);
  const panorama=(pad:number,alpha:number,extra:number)=>{
   const X=-66+shift+pad+39*drift;
   stack(0,0,1,0,()=>{
    c.beginPath();c.moveTo(X+188,-560);c.lineTo(X-99,555);c.lineTo(1450,555);c.lineTo(1450,-560);c.closePath();c.clip();
    portrait(0,-342+shift+pad,-587,1758,1204,1.01+.138*drift+extra,.469);
    box(-718,-551,2245,1102,grad(0,-528,0,532,"#1c100853","#0c0b1700","#0c0b1700","#07091318","#0a080bd3"));
    path(X+188,-560,X-99,555,grad(0,-546,0,526,"#e4b35a48",white,gold,"#572508"),5)
   },alpha)
  };
  panorama(-153,.19,.4);panorama(-74,.44,.17);panorama(0,1,0);
  back(grad(-923,0,225,0,"#070509bf","#0a0608b8","#12090778","#00000000"));
  for(let i=0;i<8;i++){
   const k=i%4,side=i<4?-1:1;
   raceLights(side*(872-71*k),-532+22*k,u,.53+.11*sin(k+u*5),"#ffcc7c",side*(.66+.77*sin(1.63*u+.37*k)))
  }
  const shine=51+136*sin(1.94*u);
  light(shine,-505,619,525,gold,.3);
  light(-557,486,813,245,"#ff8800",.154);
  for(let i=0;i<6;i++){
   const a=range(u-.07*i,0,2.1);
   if(a>0&&a<1){
    const from=-928+i*32,to=from+1160+sin(i+u*.44)*648;
    path(from,532,to,-587,grad(from,521,to,-577,"#ffca5a5a","#ffbd4500"),1.4)
   }
  }
  // Score and name stay fixed in the reader's field during the moving lights.
  stack(-453-340*(1-hitIn),-26,.967+.043*drift,-.022*(1-hitIn),()=>{
   const title=metal(-321+571*drift,-121,578);
   crown(-4,-356,.98,u+.24);
   punch("ALEX",0,-103,245,773,u+.18,title);
   punch("VELEA",0,160,262,816,u+.095,silver(166));
   stack(0,365,1,0,()=>{
    path(-416,-67,416,-67,grad(-416,0,416,0,"#fff0",gold,"#fff0"),2);
    type("CÂȘTIGĂTOR",0,-12,56,710,gold,true);
    type(fmt(hero.score)+" PUNCTE",0,55,47,764,white,true)
   },go(u,.24,.46))
  });
  const jets=[[-901,439],[-75,437],[889,443]];
  // A pair of concert fountains flare with the name reveal, then break into cooling trails.
  for(let i=0;i<jets.length;i++){
   const [ox,oy]=jets[i],ageJet=u-.17*i;
   if(ageJet<0)continue;
   const brightness=go(ageJet,0,.19)*(1-curve(ageJet,1.86,3.55));
   if(brightness){
    light(ox,oy-63,155,515,"#ff9907",.35*brightness);
    for(let k=0;k<16;k++){
     const rad=rand(k*61+i*4),temp=rand(k*22+i*33),height=(51+484*rad)*brightness;
     const xx=ox+(temp-.5)*122+23*sin(13*u+1.93*k);
     const yy=oy-height*(.91+.108*cos(u*18+k));
     path(ox,oy,xx,yy,grad(ox,oy,xx,yy,"#fff9eede","#ffbc3359","#ffb41900"),1.1+k*.21)
    }
   }
   for(let j=0;j<86;j++){
    const seed=100*i+j,k=rand(seed*5+12),h=rand(seed+56),life=.71+.58*h;
    const a=ageJet*(.84+.39*k)-rand(seed+3)*2.65;
    if(a<0||a>life)continue;
    const vel=765+856*k,dx=(rand(34+seed)-.5)*513;
    const ex=ox+dx*a,ey=oy-vel*a+617*a*a;
    if((ex<-90&&ex>-839&&ey>213)||(ex>301&&ex<735&&ey<-16))continue;
    const spark=.011+.024*h;
    fade((1-a/life)*.88,()=>path(ex,ey,ex-dx*spark,ey+(vel-1234*a)*spark,j%3?gold:white,1.8+h*2.7))
   }
   light(ox,oy,75,37,gold,.85*brightness);light(ox,oy-5,140,6,white,.77*brightness)
  }
  sparks(u-.13,-455,-352,gold,148,.84);
  for(let i=0;i<114;i++){
   const depth=.34+rand(i*2),x=-1120+2240*rand(i+61)+depth*78*sin(u*3.1+i);
   const y=-595-1149*rand(i+6)+u*(320+171*depth);
   if((x>259&&x<681&&y>-374&&y<157)||(x<-58&&x>-817&&y>251&&y<463)||y<-550||y>550)continue;
   stack(x,y,depth*.94,u*4.3+i,()=>box(-4,-12,3+9*abs(sin(i+u*7)),19,i%2?gold:"#fff7dd"))
  }
  flare(-961+1237*range(u,.18,1.34),281,gold,.89*(1-curve(u,1.05,1.48)));
  c.restore();
  if(sweep<1){
   stack(x,0,1,.309,()=>{
    box(-25,-778,58,1556,silver(93));
    box(-141,-778,75,1556,gold);
    path(57,-795,57,795,white,8);
    flare(0,-458+924*sweep,gold,1.73)
   })
  }
 }

 // A pair of lit stage rails. The tangent follows a moving reflection.

 function rail(y:number,depth:number,phase:number,tint:string,power=1){
  const u=phase%1,x=2380*u-1190,h=y+depth*(1-x*x/1416100);
  fade(power,()=>{
   for(let j=0;j<3;j++){
    const Y=y+j*13,D=depth+j*5;
    c.beginPath();c.moveTo(-1190,Y);c.quadraticCurveTo(0,Y+2*D,1190,Y);
    c.strokeStyle=grad(x-1030,0,x+1030,0,tint+"05",tint+"76","#fff9d9",tint+"64",tint+"0a");
    c.lineWidth=j?1.1:3.1;c.stroke()
   }
   stack(x,h,1,-2*x*depth/1416100,()=>flare(0,0,tint,.69))
  })
 }
 function embers(time:number,tint:string,count=128){
  for(let i=0;i<count;i++){
   const k=rand(7+i*17),x=-1120+2240*rand(i+484)+k*87*sin(i*.27+time*.4);
   const y=610-((rand(i+338)*1300+time*(28+137*k*k))%1300),sz=.9+4.4*k*k*k;
   const pulse=pow(.5+.5*cos(i*61+time*2.7),2);
   fade(.16+.51*pulse,()=>{
    if(k>.88)light(x,y,sz*5,sz*5,tint,.25);
    path(x,y,x+1.6*k,y-2.8*k,tint,sz)
   })
  }
 }
 function silver(y:number){
  return grad(0,y-185,0,y+182,"#92969f","#fbfbf5","#fffdf9","#c2c2bf","#f7eee3")
 }
 // The campaign total stays in shot while it separates into three payees.
 function split(){
  const top=curve(b,3.18,4.23),rise=go(b,.01,1.04),focus=curve(b,8.04,8.54);
  theatre("#bf6e25",.67);
  fade(.22,()=>image(stage,-990,-590,1980,1180,.5,.75,1.07+b*.014));
  back(grad(0,-540,0,490,"#040406a0","#03030738","#020205ca"));
  light(0,226-495*top,1298,423,"#e78e2b",.12);
  embers(b,gold,87);
  rail(67+219*top,169-88*top,.12+b*.19,gold,.91);
  stack(0,-14-313*top,1.02+.025*b*(1-top)-.66*top+.52*(1-rise),0,()=>{
   type("BUGETUL CAMPANIEI COCA-COLA",0,-285,65,1362,gold,true);
   type("50.000 €",0,-6,391,1522,silver(4));
   if(top<.38)fade(.18*(1-top*2.5)*(1-curve(b,1.31,1.66)),()=>{
    c.scale(1,-.38);type("50.000 €",0,-810,391,1522,white)
   })
  },.3+.7*rise);
  if(top<1)fade(1-top,()=>{
   lift("Fanii plătesc 0 €.",0,361,84,1080,b-1.42,white);
   flare(-885+1770*range(b,.48,2.77),209,gold,.88)
  });
  const shares=[["95%","Creatori","47.500 €"],["3%","Producție","1.500 €"],["2%","FAIMA","1.000 €"]];
  for(let j=0;j<3;j++){
   const k=go(b,3.52+.19*j,1.14),x=(j-1)*568,active=[1-focus,focus,0][j];
   stack(x,31+267*(1-k),.94+.073*active,0,()=>{
    light(0,30,366,670,"#ffac34",.033+.18*active);
    type(shares[j][1].toUpperCase(),0,-190,47,471,white,true);
    type(shares[j][0],0,-19,236,460,j===2?metal(14,0,173):silver(-30));
    type(shares[j][2],0,192,103,452,active>.4?gold:white);
    if(active)flare(-200+400*range(b,j?8.21:4.29,j?10.26:7.81),293,gold,.68*active)
   },k);
   if(j<2)fade(k,()=>box(x+284,-160,2,435,grad(0,-160,0,275,"#ffedcd00","#ffedcd78","#ffedcd00")))
  }
 }
 function encore(){
  const press=curve(b,2.16,2.45),pass=curve(b,2.66,3.38),outro=curve(b,6.69,7.25);
  theatre("#b20719",.8);
  if(pass<1){
   light(0,-120,1320,970,"#fc0012",.64);
   for(let n=0;n<3;n++)rail(113+n*65,209+n*24,.3*n+.16*b,"#ff554c",.62);
   stack(0,-91,.94+.051*b+.7*(1-go(b,0,.68))+.55*pass,0,()=>{
    c.drawImage(word,-480,-231,960,301);
    stack(0,247,.999-.041*press,0,()=>{
     box(-602,-76,1204,152,press>.6?"#ffd98b":white,77);
     type("Comandă campania următoare",-53,0,62,972,"#14070a",true);
     path(463,0,532,0,black,7);path(504,-28,532,0,black,7);path(504,28,532,0,black,7);
     const r=range(b,2.02,2.88);
     if(r>0)fade(1-r,()=>{circle(500,0,31+290*r,white,6);light(500,0,170,170,white,.77)})
    },go(b,.29,.58))
   },1-pass);
   embers(b,"#ffafa3",66)
  }
  if(pass>0)fade(pass,()=>{
   back("#060608");
   const u=go(b,2.88,1.63),zoom=.926+.019*(b-3)+1.2*(1-u)+2.96*outro;
   light(510,-59,843,948,"#d18b3b",.35);
   rail(250,193,.54+b*.11,gold,.71);
   embers(b,gold);
   // Track the photographed crown as the lens passes through the display.
   const x=477*u*(1-outro),y=390+343*(zoom-1)+250*(1-u);
   handset(contract,x,y,zoom,-.128*(1-u)+(.046-.022*(b-3))*(1-outro),(.31-.098*(b-3))*(1-outro));
   stack(-444,0,1.025-.009*(b-3),0,()=>{
    type("CÂȘTIGĂTORUL DUELULUI",0,-335,44,735,gold,true);
    lift("ALEX",0,-142,230,775,b-3.10,silver(-101));
    lift("VELEA",0,108,230,775,b-3.16,silver(102));
    lift("ia noul contract.",0,353,85,716,b-3.32,metal(0,309,441))
   },u*(1-outro));
   flare(x-205+396*curve(b,3.21,6.02),y-394*zoom,gold,.42+.45*outro)
  });
  if(pass>0&&pass<1)flare(582-1052*pass,150-115*pass,white,sin(pass*PI)*2.12)
 }

 function revenue(){
  if(b<5.4){
   const repeat=curve(b,2.01,2.64),open=go(b,.045,1.02);
   theatre("#d68122",.52);
   light(-538,45,623,736,"#d38931",.21);
   embers(b,gold,87);
   rail(141,197,.16+b*.113,gold);
   stack(-541,-43,.942+.018*b+.91*(1-open),0,()=>{
    stack(0,-318,.278,0,()=>marquee(b));
    type("2%",0,28,338,635,metal(-80+99*sin(b),20,285));
    type("VENIT BRUT PE COMANDĂ",0,276,43,657,gold,true)
   },open);
   stack(380,-33+86*(1-open),1,0,()=>{
    type("EXEMPLUL COCA-COLA",0,-307,43,926,gold,true);
    if(repeat<1)fade(1-curve(repeat,0,.49),()=>{
     type("O campanie de 50.000 €",0,-186,68,901,white,true);
     type("1.000 €",0,58-211*repeat,244,953,silver(4))
    });
    if(repeat>0)fade(curve(repeat,.49,1),()=>{
     type("2 campanii de 50.000 €",0,-186,68,901,white,true);
     type("2.000 €",0,58+214*(1-repeat),244,953,silver(4));
     type("venit cumulat",0,263,51,896,gold,true)
    });
   },open);
   if(repeat>0&&repeat<1)flare(380,-108+297*repeat,gold,1.3*sin(PI*repeat));
   return
  }
  // Three possible business lines, deliberately separated from earned fees.
  const a=b-5.4;
  back("#050508");
  const extra=[
   ["CLUB FAIMA","Abonamente","pentru branduri","#ff8c78"],
   ["GALA FAIMA","Sponsori","ai Galei",gold],
   ["RADAR","Rapoarte","pentru case de discuri","#98d8eb"]
  ];
  for(let i=0;i<3;i++){
   const k=go(a,.17+i*.78,.94),x=(i-1)*628,tint=extra[i][3];
   stack(x,66,1,0,()=>{
    mask(-304,339-678*k,608,678*k,0,()=>{
     if(i===1)image(cup,-304,-339,608,678,.738,.42,1.17+.027*a);
     else {
      const strip=i===0?0:1;
      const w=studios.width/3,scale=.99+.022*a;
      stack(0,-72,scale,0,()=>{
       const h=studios.height*612/w;
       c.drawImage(studios,strip*w,0,w,studios.height,-306,-h*.5,612,h)
      })
     }
     box(-304,-339,608,678,grad(0,-340,0,339,"#04040824","#0606092f","#070709ed","#040405"));
     light(0,-207,365,293,tint,.136);
     type(extra[i][0],0,58,102,556,tint);
     type(extra[i][1],0,189,56,542,white,true);
     type(extra[i][2],0,255,48,553,white,true)
    });
    path(-303,339-678*k,303,339-678*k,tint,3);
    flare(-286+572*k,339-678*k,tint,.78*(1-k))
   },k)
  }
  lift("VENITURI PROPUSE",0,-398,134,1575,a,silver(-384))
 }
 function seasonRun(){
  const drift=curve(b,0,5.51),pulse=go(b,.07,.85),switchOn=go(b,1.14,.86);
  const a=1-pulse,x=-461-286*a,y=86;
  back("#030911");
  light(-681,-262,1153,788,"#3385be",.24);
  light(693,258,892,656,"#ffb457",.12*switchOn);
  for(let i=0;i<35;i++){
   const h=356+53*pow(1-i%4*.2,1.8);
   path(-932+i*55,h-212,-932+i*55,h+158,grad(0,h-212,0,h+158,"#91ddff00","#91ddff1a","#53559f00"),1.4)
  }
  stack(0,-328+42*a,.941+.048*drift,0,()=>{
   type("GLOBAL RECORDS",0,6,171,1497,silver(4));
   type("RADAR FAIMA",0,-136,42,841,"#88e2ff",true)
  });
  const register=(cx:number,angle:number,amount:number,tint:string,head:string,v:string,foot:string,im:Img,rev:boolean)=>{
   stack(cx,y-122*(1-amount),.963+.044*drift+.11*(1-amount),0,()=>{
    c.transform(1,angle*(1.01-drift),0,1,0,0);
    light(0,0,453,395,tint,.1);
    type(head,0,-184,48,811,tint,true);
    type(v,0,-21,203,803,white);
    type(foot,0,133,48,772,tint,true);
    const p=curve(b,rev?1.38:.31,rev?3.94:2.96);
    mask(-382,198,764,137,8,()=>{
     if(!rev)c.drawImage(im,425,293,418,157,-383,196,768,140);
     else c.drawImage(im,86,850,1218,210,-383,196,768,140);
     const ax=-382+764*p;
     box(ax,195,769,144,"#06121aca");path(ax,196,ax,337,tint,2.4)
    });
    path(-381,349,-381+762*p,349,tint,2.7);flare(-381+762*p,349,tint,.48)
   },amount)
  }
  register(x,.051,pulse,"#80ecff","ALEX VELEA PE YOUTUBE","2.732","vizualizări pe oră",global,false);
  register(461+428*(1-switchOn),-.051,switchOn,"#ffce7e","VENIT BRUT FAIMA","2.000 €","din două campanii",ledger,true);
  const wipe=curve(b,4.87,5.55);
  const qx=2+1054*wipe;
  path(0,-172,0,428,grad(0,-170,0,425,"#ffffff00","#f0f9ff8a","#ffeccb00"),1.62);
  if(wipe>0){
   for(const side of [-1,1]){
    box(side<0?-qx:0,-550,qx,1100,grad(0,0,qx*side,0,"#030911","#080911","#091923"));
    path(qx*side,-550,qx*side,550,"#c4f6ff6e",4);flare(qx*side,126-262*wipe,blue,.83)
   }
  }
 }

 function ask(){
  back("#040405");
  if(b<4){
   const enter=go(b,0,.43);
   light(0,30,1580,521,"#a86519",.11);
   embers(b*.71,gold,61);
   type("PLATFORMA GLOBAL RECORDS",0,-411,47,1234,white,true);
   type("Narațiune generată cu inteligență artificială",0,459,31,1510,"#d1cbc6",true);
   stack(0,-96,.932+.009*b+.12*(1-enter),0,()=>{
    marquee(b,true);
    type("Orice brand. Orice artist. Aceeași platformă.",0,340,65,1740,white,true)
   },enter);
   fade(go(b,.56),()=>faceting(-257,365,514,b,"#ff4162"));
  }else{
   const a=b-4;
   back("#010102");
   stack(0,0,.969+.014*a,0,()=>{
    type("Cu ce brief",0,-119,224,1424,white);
    lift("începem?",0,145,253,1309,a+.05,metal(0,163,685),.135)
   })
  }
 }

 function audience(){
  // Counts of continuations and views are separate measures in the demo.
  const row=season.won.duel.rows;
  const total=row.reduce((acc,r)=>acc+r.views,0),created=row.reduce((acc,r)=>acc+r.continuations,0);
  const a=b,turnOver=curve(a,3.54,4.14);
  const side=turnOver>.5, p=side?b-3.83:b;
  const tint=side?"#ff1834":"#5ecaff";
  theatre(tint,.79);
  fade(.22,()=>image(side?can:stage,-996,-591,1992,1182,side?.74:.55,.52,1.05+.016*b));
  light(0,104,999,577,tint,.169);
  for(let n=0;n<63;n++){
   const h=rand(n*11+45);
   const x=(rand(n+48)-.5)*2054+74*sin(t+n);
   const y=748-(h*1486+t*(112+249*rand(n*23)))%1450;
   fade(.09+.2*rand(n),()=>icon(n%3,x,y,h*83+21,[ruby,mint,blue][n%3]))
  }
  stack(0,-17,.998+.012*p,-.017+.01*turnOver,()=>{
   marker(side?"VIZIBILITATE PENTRU BRAND":"INTERACȚIUNI PE PLATFORME",0,-353,1276,white);
   punch(fmt(side?total:created),0,-82,351,1506,p+.03,side?white:silver(-39));
   punch(side?"vizualizări":"continuări ale refrenului",0,189,131,1525,p-.12,side?"#ffb69e":blue);
   type("TikTok     Instagram     YouTube",0,372,47,1147,white,true)
  },1-sin(PI*turnOver));
  if(turnOver>0&&turnOver<1)slice(turnOver*.57,white);
  flare(-809+1603*range(p,0,2.1),90,tint,.79)
 }
 // Competition triptych, filmed through a lens that dives towards the
 // central seam. Its slits become the gold curtain in the next shot.
 function contenders(){
  const top=season.final.roster.slice().sort((x,y)=>x.season.rank-y.season.rank);
  const dive=curve(b,3.54,4.52),fold=curve(b,3.31,4.08);
  back("#050508");
  if(b<4.52)stack(0,-8,1+.013*b+dive*.84,-.09*dive,()=>{
   const rank=[1,0,2];
   rank.forEach((i,j)=>{
    const on=go(b,.093*abs(j-1),.79),x=(j-1)*635,w=321;
    const a=top[i],lightHue=[gold,"#dbe6ff","#ffc181"][i];
    const y=(1-on)*(i?552:-400)+fold*(i?-720:801);
    stack(x,y,1,0,()=>{
     c.save();
     c.beginPath();c.moveTo(j===0?-471:-w+87,-640);c.lineTo(j===2?471:w+87,-640);c.lineTo(j===2?471:w-87,640);c.lineTo(-w-87,640);c.closePath();c.clip();
     const z=.981+.016*b+.13*(1-on);
     if(!i)portrait(0,-438,-540,891,1080,z*1.74,.47);
     else if(i===1)portrait(3,-427,-516,874,1117,z*1.58,.51);
     else image(photos[cast.findIndex(v=>v.id===a.id)],-410,-528,850,1166,.536,.432,2.01*z,.52,.426);
     box(-479,-645,960,1290,grad(0,-553,0,520,"#050206","#080309af","#00010011","#09040835","#060206eb","#05050a"));
     box(-479,-645,960,1290,grad(-343,0,345,0,"#0000088a","#07000700","#00000600",lightHue+"63"));
     light(221,-51,310,451,lightHue,.13);
     if(j!==2)path(w+78,-600,w-78,600,lightHue,10);
     c.restore();
     const y0=i?205:184;
     const shine=i?silver(y0):metal(56+97*sin(b),y0,299);
     stack(i===1?36:-16,y0,on,0,()=>{
      type(String(i+1),i===1?-183:-212,-14,149,92,"#0904078f");
      type(String(i+1),i===1?-183:-212,-19,149,92,i?silver(-121):metal(-228,-94,164));
      lift(a.name.toUpperCase(),i===1?-5:i===2?26:46,-8,i?127:111,403,b-.12,white);
      type(fmt(a.season.points)+" PCT.",i===1?-27:i===2?-13:23,109,57,334,shine,true);
     });
    },.45+.55*on)
   });
   box(-1020,-590,2040,355,grad(0,-570,0,-227,"#030306df","#070206a8","#04050500"));
   fade(1-curve(b,3.2,3.6),()=>{
   lift("365 DE ZILE DE COMPETIȚIE",0,-381,146,1669,b+.09,metal(-706+320*b,-368,1192));
   fade(go(b,.22,.46),()=>type("Punctele din dueluri se adună tot anul.",0,435,45,1207,white,true));
   });
   embers(b*.83,gold,87);
  },1-dive);
  // A stage-sized heliostat with 365 illuminated fins rotates in depth.
  // The lens accelerates into it as the lights turn towards the audience.
  const a=b-3.36;
  if(a<0)return;
  const charge=pow(range(b,6.69,8.05),4),settle=go(a,0,1.3);
  const u=curve(a,.025,.62);
  fade(u,()=>{
   back(grad(0,-550,0,550,"#060309","#210d05","#150906","#050307"));
   fade(.36,()=>image(cup,-1030,-617,2060,1234,.745,.435,1.4+.12*a));
   light(0,-57,946,803,"#de7809",.22);
   stack(0,-38,.41+settle*.61+.04*a+charge*2.35,.032*(a-2)+.55*charge,()=>{
    const r=448+52*(1-settle)+37*sin(a*.74);
    for(let i=0;i<365;i++){
     const v=i*turn/365+a*.097,h=sin(v*4+1.94*a),glow=pow(.5+.5*cos(v*5-.94*a),6);
     const z=r/(1+.08*h+.27*cos(v-.72*a));
     const w=2.1+3.1*pow(.5+.5*sin(v*7+a*2),3);
     const y=z+35+66*glow+64*pow(.5+.5*sin(v*11+.89*a),2)+37*rand(i);
     path(z*cos(v),z*sin(v),(y+5)*cos(v+.006),(y+5)*sin(v+.006),glow>.72?"#ffedbd":glow>.41?"#ffbc4b":i%5?"#b5742cad":"#fff7e2bb",w);
     if(i%5===0)path((y+13)*cos(v),(y+13)*sin(v),(y+33)*cos(v),(y+33)*sin(v),white,2.2);
     if(i%73===0)flare(z*cos(v),z*sin(v),gold,.52)
    }
   });
   light(0,0,834,645,"#ffbe41",.17);
   const shade=c.createRadialGradient(0,0,130,0,0,615);
   shade.addColorStop(0,"#070304e6");shade.addColorStop(.51,"#080305b7");shade.addColorStop(1,"#07030200");
   box(-963,-545,1926,1090,shade);
   stack(0,2,.921+.02*a+charge*1.35,0,()=>{
    fade(1-curve(charge,.03,.13),()=>crown(0,-349,.7,a-.11));
    lift("PREMIILE",0,-96,270,1121,a-.19,metal(258*sin(a),-95,664));
    lift("ANULUI",0,156,241,1009,a-.36,silver(166));
    fade(go(a,.57)*(1-curve(charge,.03,.13)),()=>type("GALA FAIMA",0,357,47,903,gold,true));
    flare(-823+1764*range(a,.55,3.63),31,gold,.82)
   },1-curve(charge,.09,.59));
   embers(b,gold,263);
   if(charge>0)light(0,-37,2350,1407,"#ffcf6a",charge*1.31)
  });
 }
 function prizeNight(){
  // Camera travels over the spectators, drops to the height of the raised
  // stage, then wheels left to reveal the artist on the curved LED wall.
  const pan=curve(b,3.54,4.88),pull=go(b,.075,2.95),flight=1-pull;
  const X=505*pan+flight*105,Y=-38-119*flight-7*sin(b*.53);
  const lens=1210,D=663+1454*flight+20*sin(.74*b)-59*pan;
  const az=.112*sin(b*.67)-.34*flight+.42*pan,co=cos(az),si=sin(az);
  const project=(x:number,y:number,z:number)=>{
   const k=lens/max(32,D+si*x+co*z);
   return [X+(co*x-si*z)*k,Y+y*k,k]
  };
  const amber="#ffab42",ivory="#fff7df";
  const luma=(h:number)=>pow(.5+.5*cos(h),7);
  back(grad(0,-540,0,540,"#070509","#0a080c","#261107","#080508"));
  const beatLights=.23+.77*go(b,.13,.71);
  fade(.25+.35*flight,()=>{
   image(stage,-1062,-741,2124,1550,.5,.5,1.08+pull*.23);
   box(-1020,-558,2040,1120,grad(0,-538,0,540,"#190506b7","#0604094e","#110505db"))
  });
  light(X,-121,1020,790,"#ff8624",.124);
  light(X,134,1150,267,amber,.12+.03*hit);
  // Upper bowl. Four moving rows of audience wristbands. Light sweeps the
  // venue in bands from the stage to the crowd. Project every seating row.
  for(let bank=0;bank<4;bank++){
   const radius=2160+bank*135;
   const height=91-bank*285+flight*36;
   const lamps=219;
   for(let j=0;j<lamps;j++){
    const a=2.69*(j/(lamps-1)-.5),u=sin(a)*radius,w=cos(a)*radius;
    const [x,y,z]=project(u,height,w);
    if(abs(x)>1035)continue;
    const wave=luma(a*6+b*2.7+bank*.26);
    const v=.23+.69*wave;
    const px=radius*z*.019;
    box(x-px*.51,y,px,6*z,j%5===1?"#ffeca994":"#ffa43d74");
    box(x-px*.51,y+7*z,px,9*z,j%5===1?"#b55c1759":"#f5a6573f");
    for(let i=0;i<5;i++){
     const n=bank*7000+j*13+i,tau=rand(n);
     const xx=x+px*(tau-.5),yy=y-z*(24+178*rand(n+2305));
     const sparkle=luma(b*3.4+rand(n+8847)*56);
     const size=(1.68+2.8*sparkle+wave*1.95)*z;
     circle(xx,yy,size,tau>.88?"#d0ecffbf":sparkle>.5?"#fff4d5":v>.54?"#ffd076de":"#db893679");
     if(i===2&&j%9===1)light(xx,yy,(31+26*wave)*z,23*z,amber,.13+.37*sparkle)
    }
   }
  }
  // Heat shimmer above the stepped, backlit stage.
  for(let bank=0;bank<2;bank++){
   const radius=955-bank*212;
   for(let j=-54;j<=54;j++){
    const a=j*.031+.015*bank,u=sin(a)*radius,w=cos(a)*radius;
    const h=161+517*pow(.5+.5*cos(j*.164+b*.57+bank*2),1.2)+121*rand(j+64);
    const [x,y,z]=project(u,209,w);
    if(abs(x)>1035)continue;
    const H=h*z,glow=luma(j*.13+b*1.25+bank*.84);
    const v=(.052+.118*rand(j+101)+.29*glow)*(.64+bank*.36);
    const W=z*(bank?7.2:3.3);
    fade(v,()=>{
     box(x-W*.5,y-H,W,H,grad(0,y-H,0,y,"#ffa7360a",amber,"#793609",ivory));
     box(x-W*.5,y,W,H*.75,grad(0,y,0,y+H*.75,"#f7b75587","#ac540900"));
     if(bank)path(x-W*.5,y-H,x-W*.5,y,ivory,.75)
    });
    if(bank){
     const bar=H*(.07+.8*pow(.5+.5*sin(.243*j-b*1.39),2));
     path(x,y-bar,x,y-bar-27*z,ivory,1.67*z);
     for(let i=0;i<4;i++){
      const m=1.1+1.6*rand(j*i+10);
      circle(x,y-8-i*11*z,m*z,i===1?"#fff0c8b3":"#ffba605c")
     }
    }
   }
  }
  // Crossing elliptical trusses above the stage, every bulb individually
  // suspended from the projected steelwork. Rings pass overhead on entry.
  for(let bank=0;bank<3;bank++){
   const radius=545+bank*144, y=-349-58*bank;
   let x0=0,y0=0;
   for(let j=0;j<=138;j++){
    const a=(j-69)*.038,w=cos(a)*radius,u=sin(a)*radius;
    const [x,v,k]=project(u,y+76*sin(a*3+bank*.52),w+266);
    if(j&&abs(x)<1420&&v>-850){
     path(x0,y0,x,v,"#ffc1758e",4.9*k);
     path(x0,y0-7*k,x,v-7*k,"#ad570f8a",2*k);
     const h=luma(j*.59+b*3.82-bank);
     circle(x,v+9*k,(3.4+4.4*h)*k,h>.46?ivory:"#fbba698c");
     if(h>.77)light(x,v+8*k,54*k,68*k,amber,h*.48)
    }
    x0=x;y0=v
   }
  }
  if(b<1.6)light(X,-94,1582,1071,ivory,.53*pow(1-range(b,0,.81),2));
  light(X,134,1510,187,amber,.29*beatLights);
  // Motorised spotlights fan out from the backline and sweep across haze.
  for(const side of [-1,1])for(let i=0;i<6;i++){
   const [x,y,z]=project(side*(213+114*i),210,510-71*i);
   const shift=side*(.21+.53*sin(.75*b+i*.32+2.35)+i*.048);
   const width=63+15*(i%3);
   stack(x,y,1,shift,()=>{
    c.beginPath();c.moveTo(-2,0);c.lineTo(-width,-1209);c.lineTo(width,-1209);c.lineTo(3,0);
    c.fillStyle=grad(0,0,0,-1185,"#ffd273","#ffbb5967","#ffb33a00");c.fill();
    path(0,0,0,-1084,grad(0,0,0,-1042,"#fffde6","#ffe89800"),2.6)
   },.33+.13*sin(b*.9+i));
   light(x,y,89*z,28*z,amber,.34);circle(x,y,4.2*z,ivory)
  }
  // Fine willow fireworks. Gravity bends each gold spark down at the
  // end of its arc; the delayed trail follows the same ballistic curve.
  const bloom=(ox:number,oy:number,age:number,span:number,seed:number)=>{
   if(age<=0||age>3.32||abs(ox)>1350)return;
   const blast=1-go(age,0,.68);
   light(ox,oy,span*.89,span*.82,amber,.09+.29*blast);
   flare(ox,oy,ivory,.88*blast);
   for(let j=0;j<97;j++){
    const id=seed+j*13,a=2.399963*j+.096*rand(id),speed=.49+.58*rand(id+1);
    const life=1.39+1.93*rand(id+3),v=age/life;
    if(v>=1)continue;
    const dist=span*speed,ux=sin(a)*dist,uy=cos(a)*dist;
    const p=(u:number)=>1-Math.exp(-1.37*u);
    const old=max(0,age-.173-.046*rand(id+4));
    const x=ox+ux*p(age),y=oy+uy*p(age)+29*age*age;
    const trailX=ox+ux*p(old),trailY=oy+uy*p(old)+29*old*old;
    fade((1-v)*(.72+.28*luma(11*age+id)),()=>{
     path(trailX,trailY,x,y,j%4?gold:ivory,2+rand(id+9));
     circle(x,y,2.64,ivory)
    })
   }
  };
  for(const side of [-1,1]){
   bloom(X+side*698,-342,b-.315-(side>0?.19:0),502,35+side);
   bloom(X+side*413,-414,b-1.83-(side>0?0:.26),341,161+side);
   bloom(X+side*354,-274,b-4.39,262,357+side);
   bloom(X+side*292,-349,b-8.16,282,475+side)
  }
  // Obsidian floor with perspective rays and a rippling skirt of light.
  const floorY=Y+209*lens/(D+760);
  box(-995,floorY,1990,671,grad(0,floorY,0,577,"#09050741","#0403087e","#030309cf"));
  for(let j=-19;j<=19;j++){
   const [x,y]=project(j*74,210,660),[xx,yy]=project(j*74,210,-375);
   path(x,y,xx,yy,j%4?"#f4af5829":"#f4ba6554",1.3)
  }
  // The gold rims are actual projected circles. As the eye moves toward
  // the stage, the front lips reveal more of the dark bevel beneath them.
  const deck=(radius:number,elevation:number,rise:number,index:number)=>{
   const near=max(26,D-radius),far=D+radius;
   const cy=Y+elevation*lens*.5*(1/near+1/far);
   const ry=elevation*lens*.5*(1/near-1/far);
   const rx=radius*lens/Math.sqrt(near*far);
   const spec=X+rx*sin(.88*b+.83*index),goldEdge=grad(spec-rx*1.38,0,spec+rx*1.39,0,"#321904","#e0922e","#ffe3af","#fffafa","#f3ac3a","#62300b","#ffdfa1");
   for(const drop of [rise,rise-3,3,0]){
    c.beginPath();c.ellipse(X,cy+drop,rx,ry,0,0,turn);
    c.fillStyle=drop===0?grad(X,cy-ry,X,cy+ry,"#12090a","#5b3416","#170f0b","#060409","#291509"):drop===rise-3?grad(spec-342,0,spec+400,0,"#10080a","#39220b","#080507","#6d4322","#11080a"):goldEdge;
    c.fill()
   }
   const a=sin(.93*b-index*.6)*.92;
   light(X+a*rx,cy+ry*Math.sqrt(1-a*a)+2,160,14,amber,.78)
  };
  deck(331,219,28,0);deck(227,204,21,1);deck(137,191,19,2);
  const scale=lens/D,baseY=Y+190*scale;
  light(X,baseY,384,49,amber,.4);
  // Trace the photograph in source pixels so the illuminated fins stand
  // clear of the set. All material detail comes from the original trophy.
  const outline=new Path2D("M940 797V786H945V711H955V701H988L990 675L999 670L1002 686L1005 655L1015 650L1018 644L1025 638L1026 673L1033 665L1034 628L1047 619L1048 651L1056 638V605L1074 594L1077 615Q1086 561 1043 534Q969 490 963 459Q923 418 924 354L929 351L928 328L934 326L938 362L940 302L946 293L949 277L955 277V337L961 336L964 248L976 240L978 344L985 338L988 212L1000 204L1003 288L1011 282L1014 176L1025 171L1028 274L1034 267L1038 129L1051 125L1053 233L1059 226V172L1072 163L1075 74L1089 65L1091 172L1097 166V99L1111 92L1112 31L1126 22L1128 189L1132 182V133L1145 128L1149 206L1151 158L1163 155L1167 211L1169 174L1179 174L1182 215L1183 189L1193 191L1194 201L1200 201L1204 212Q1213 256 1074 370L1078 385L1080 436L1087 441L1088 406L1100 414L1103 459L1109 458L1110 427L1123 437L1125 476L1133 478L1135 451L1145 455L1147 500L1153 501L1154 470L1166 480L1167 524L1171 492L1180 505L1185 516Q1190 558 1164 608Q1135 671 1133 701H1169V711H1176V786H1181V797Q1066 809 940 797Z");
  const statuette=(mirror:boolean)=>{
   stack(X,Y,scale*.5,0,()=>{
    if(mirror){c.translate(0,760);c.scale(1,-1)}
    c.translate(-1062,-420);c.clip(outline);
    c.drawImage(cup,0,0,1440,960);
    const band=1125-1190*((.187*b+.273)%1);
    c.globalCompositeOperation="screen";
    box(905,0,324,820,grad(983,band,1119,band+229,"#ffcb5400","#ffcd5047","#fff6d880","#fdbe510f","#fdb23a00"))
   },mirror?.37:1)
  };
  // The mirrored base ends precisely at the front bevel of the first step.
  fade(.93,()=>{
   const factor=D*D-137*137;
   c.beginPath();
   c.ellipse(X,Y+191*lens*D/factor,137*lens/Math.sqrt(factor),191*lens*137/factor,0,0,turn);
   c.clip();statuette(true)
  });
  statuette(false);
  flare(X+31*scale,Y-197*scale,gold,.57+.31*sin(b*3.1));
  flare(X+63*scale*cos(2.49*b),Y+142*scale,gold,.48+.41*luma(b*3.3));
  // A pair of liquid-gold streaks pass in front only on the near half
  // of their projected helix, tracing the twist of the award.
  for(let j=0;j<2;j++){
   const a=b-(j?4.16:.31);
   if(a<0||a>3.26)continue;
   for(let i=1;i<=53;i++){
    const time=a-i*.009,r=max(0,time/2.63),angle=r*turn*1.72+3.43;
    if(time<0||r>=1||sin(angle)>-.025)continue;
    const R=116-56*r,x=X+R*cos(angle)*scale,y=baseY-(r*391+9)*scale;
    const power=sin(PI*r)*(1-i/54);
    fade(power,()=>{
     path(x,y,x+R*sin(angle)*.037*scale,y+1.34*scale,i<9?ivory:gold,2.35+power*3.7);
     if(i===1)flare(x,y,gold,.91)
    })
   }
  }
  embers(b,gold,144);
  // Lightsticks and phones in front of the stage, individually projected.
  // Never draw faces or silhouettes of real people in the audience.
  const auditorium=(yy:number,z:number,first:boolean)=>{
   const rz=lens/max(D+z,61);
   const v=Y+yy*rz,reach=1295/rz;
   if(v>754||v<4)return;
   const cnt=first?47:115;
   const n=floor(z*83);
   box(-977,v-47,1954,195,grad(0,v-47,0,v+148,"#08030800","#050307de","#030207"));
   for(let j=0;j<cnt;j++){
    const seed=n+j*76;
    const px=((-1+(j+rand(seed+2))*2/cnt)*reach)*rz+X*.75+61*flight*sin(z);
    if(abs(px)>1088)continue;
    const wobble=sin(b*3.09+rand(seed+88)*turn);
    const y=v+rand(j+Number(first)+n)*17*rz+6*wobble;
    const size=(first?6:3.1)*rz;
    const strength=pow(rand(seed+6),4);
    circle(px,y,size*(1+rand(seed+77)),"#060408");
    const l=(first?17:5)+rand(seed+4)*(first?56:33);
    const x=px+8*rz*wobble,m=y-l*rz;
    const col=strength>.3?"#ffedc8":strength>.13?"#8fc5ff":"#ffba61";
    if(rand(seed+55)>.27){
     if(first)path(px,y+9,x,m,"#090409",size*.65);
     const pulse=pow(.5+.5*cos(b*2.9+seed),6);
     if(first&&strength>.18){
      stack(x,m,rz,wobble*.29,()=>{
       box(-4,-9,8,13,"#160d08",1);
       box(-2.8,-7,5.6,9,col,.67);
       path(-1.5,-5,1.58,-5,ivory,.83)
      })
     }else circle(x,m,(.71+strength*2.3+pulse)*rz,col);
     if((strength>.14||pulse>.81)&&first)light(x,m,17*rz,16*rz,col,.39*pulse+.19);
     if(strength>.86&&pulse>.55)flare(x,m,ivory,pulse*.24)
    }
   }
  };
  for(let i=0;i<16;i++)auditorium(292+i*9,-171-i*73,i>4);
  // Two golden particle fountains from the outside wings, then an inner
  // pair on the piano hit. Each spark's parabola leaves a short tail.
  for(const side of [-1,1])for(let n=0;n<3;n++){
   const [x0,y0,k]=project(side*(403+n*231),201,387+n*68);
   if(abs(x0)>1120)continue;
   const time=b-.29-.116*n;
   const age=time>5.46?time-5.46:time;
   if(age>3.64||age<=0)continue;
   const power=curve(age,0,.2)*(1-curve(age,1.85,3.54));
   light(x0,y0,173*k,83*k,amber,power*.76);
   flare(x0,y0,ivory,power*.39);
   for(let j=0;j<81;j++){
    const seed=j*37+n*957+side*7;
    const life=age-1.6*rand(seed);
    if(life<0||life>1.92)continue;
    const speed=(229+358*rand(seed+91)),p=(.12+rand(seed+27)*.18)*side,
     u=speed*life,oldSpeed=life*.03+max(.03,life-.066)*.97;
    const y=y0-k*(u-204*life*life),x=x0+k*(p*u+life*78*(rand(seed+18)-.45));
    if(y>y0+27)continue;
    fade(1-curve(life,.9,1.87),()=>{
     path(x,y,x-5*p*k,y+k*(speed*(life-oldSpeed)-204*(life*life-oldSpeed*oldSpeed)),j%3?gold:ivory,(.62+rand(seed+111)*1.46)*k);
     circle(x,y,1.61*k,ivory)
    })
   }
  }
  // Distinct wing titles clear the moving lights. Photo and set remain
  // on the same uninterrupted camera take as the award text arrives.
  if(pan<.38)fade(1-curve(pan,.015,.38),()=>{
   for(const side of [-1,1]){
    stack(side*(556-61*flight),-18,.943+.014*b,0,()=>{
     const shine=metal(-269+537*curve(b,.31,3.88),-45,388);
     fade(.85,()=>{
      const shadow=c.createRadialGradient(0,0,121,0,0,414);
      shadow.addColorStop(0,"#090308");shadow.addColorStop(1,"#07040400");
      box(-418,-414,836,828,shadow)
     });
     const title=side===-1?"GALA":"FAIMA";
     lift(title,0,-38,253,610,b-.22,"#84420f");
     lift(title,0,-44,253,610,b-.22,shine);
     const line=go(b,.43,1.14)*251;
     path(-line,125,line,125,grad(-260,0,260,0,"#ffcf6a00",gold,"#ffcf6a00"),2);
     fade(go(b,.67,.64),()=>type(side===-1?"365 DE ZILE":"O SINGURĂ FINALĂ",0,194,46,544,white,true))
    })
   }
  });
  if(pan>.1&&pan<.95)flare(-889+1888*pan,144-355*pan,amber,sin(PI*range(pan,.1,.95)));
  if(pan>0){
   fade(pan,()=>{
    const edge=-41+pan*252;
    box(-974,-551,1475,1102,grad(-893,0,391,0,"#080407fa","#090506fa","#0d0607f9","#090405ef","#13070800"));
    mask(-994,-566,edge+994,1121,0,()=>{
     const z=1.68+.037*(b-4.1);
     fade(.96,()=>portrait(0,-1090,-603,813,1000,z,.445));
     box(-1099,-596,832,1060,grad(0,-583,0,433,"#0a040886","#1607010a","#09030668","#040305fc","#050405fe"));
     box(-1099,-587,955,1136,grad(-805,0,-288,0,"#07060400","#11080514","#100503a6","#0a0507"));
     box(-283,-554,803,1110,grad(-290,0,265,0,"#0a0507","#0e0705","#140904"));
     light(-873,-151,441,503,amber,.12);
     light(-91,-204,438,493,"#bb6f1a",.14);
    });
    path(edge,-552,edge,550,grad(0,-526,0,541,"#ffdf7200","#f1b147c7","#b85f1822"),2.1);
    flare(edge,-526+926*range(b,4.76,9.42),amber,.35)
   });
   stack(-366,-8,.976+.0043*(b-4.9),0,()=>{
    const shine=metal(-191+749*curve(b,4.6,10.36),-185,555);
    type("ARTISTUL ANULUI FAIMA",193,-393,57,646,white);
    lift("ALEX",193,-239,172,637,b-4.09,"#7e440b");
    lift("ALEX",193,-244,172,637,b-4.09,shine);
    lift("VELEA",193,-64,169,625,b-4.17,shine);
    fade(go(b,4.31,.36),()=>type("1.990 de puncte în sezon",193,73,42,648,white,true));
    const rest=go(b,4.59,.62);
    fade(rest,()=>{
     type("PREMIILE ANULUI",0,177,38,443,gold,true);
     for(const side of [-1,1]){
      const x=side*203;
      path(x,177,side*489,177,grad(x,0,side*489,0,gold,"#ffcb6400"),1.8)
     }
    });
    const awards=["Brandul anului","Duelul anului","Engagementul anului","Comunitatea anului"];
    awards.forEach((name,j)=>{
     const r=go(b,4.69+j*.12,.69),y=276+floor(j/2)*97;
     stack(j%2?272:-251,y+39*(1-r),1,0,()=>type(name,0,0,56,466,"#fff4de"),r)
    });
    if(rest>.1)path(20,250,20,401,"#ffe7b84a",1.3);
   },curve(pan,.43,.98))
  }
  // Folded foil falls through three depth planes. Each strip rotates
  // around its long axis so flashes are brief, with dark backs.
  for(let j=0;j<231;j++){
   const id=763+j*51,depth=rand(id+4),start=rand(id+1)*4.3+.38,age=b-start;
   if(age<0)continue;
   const y=-614+age*(85+93*depth)+8*age*age+48*sin(age*2+id);
   if(y>568)continue;
   const x=(rand(id+10)-.5)*2126+sin(id+1.6*age)*137+88*depth*cos(id+.95*b)+X*depth*.38;
   if(abs(x)>1035)continue;
   const scale=.46+1.76*depth*depth;
   const angle=age*(3.25+3.99*depth)+id*.392;
   const strength=.5+.5*cos(angle*.72);
   const alpha=(x<210&&pan>.59 ? .31 : .85)*(.27+.6*strength);
   stack(x,y,scale,angle*.68,()=>{
    c.scale(sin(angle),1);
    box(-2.8,-6,5.6,12,strength>.88?ivory:strength>.46?"#ffbf43":"#b06517");
    box(-2.8,-6,1.2,12,"#fff6b8");
   },alpha)
  }
  flare(X+165*sin(.937*b),baseY,gold,.42+.25*hit);
 }

 function labelStory(){
  const u=curve(b,3.04,3.77);
  theatre("#299fc4",.9);
  fade(.19,()=>image(stage,-1010,-620,2020,1240,.43,.42,1.19));
  const parts=["Artistul","potrivit."];
  stack(417,0,.98+.009*b,0,()=>{
   if(!u)handset(apps[0],0,18,.567,.062,.1+.24*sin(b));
   else handset(phone,0,-312,.852,-.062,.17*sin(b))
  });
  stack(-381,-13,.979+.01*b,0,()=>{
   type("GLOBAL RECORDS",0,-361,62,802,blue,true);
   if(u<1)fade(1-u,()=>{
    punch(parts[0],0,-114,213,864,b);
    punch(parts[1],0,113,193,839,b-.1,gold);
    marker("RADAR FAIMA",0,349,818)
   });
   if(u)fade(u,()=>{
    punch("Următorul",0,-114,188,897,b-3.02);
    punch("brief.",0,108,193,839,b-3.16,gold);
    marker("O NOUĂ CAMPANIE",0,349,826)
   })
  });
  if(u>0&&u<1)slice(u*.57,blue);
  if(b>7.44)fade(curve(b,7.44,8),()=>back(black))
 }

 return (ms:number)=>{
  const pos=position(ms);q=pos.pulse;t=ms*.001;s=pos.sec;b=pos.local;hit=pow(1-q%1,4);
  const k=pos.k;c=ctx;
  c.save();c.scale(target.width/1920,target.height/1080);c.translate(960,540);back(black);
  if(t<14.874)start(t);
  else if(t<21.7788){b=t<20.045?8*range(t,14.874,20.045):8+3.25*range(t,20.045,21.77885);lineup()}
  else if(k<=5)rightToUse(k);
  else if(k<=7)delivery(k);
  else if(k===8)approvals();
  else if(k===9){if(b<12.25)showDuel();else winner()}
  else if(k===10){if(b<6){b*=8/6;audience()}else{b=(b-6)*11/9.5;split()}}
  else if(k===11)encore();
  else if(k===12)revenue();
  else if(k===13){if(b<5.5)seasonRun();else{b=(b-5.5)*8/4.5;labelStory()}}
  else if(k===14){if(b<8)contenders();else{b-=8;prizeNight()}}
  else {b=b<5.75?b*4/5.75:b-1.75;ask()}
  filmLight(t);
  if(k<15){
   const flash=1-go(b,0,.20);
   if(t>14.874&&flash>0)fade(.156*flash,()=>back("#fff5d0"));
   box(-960,-540,1920,1080,grad(0,-540,0,540,"#07031230","#0000","#0000","#0000","#07030b25"));
   c.save();c.translate(floor(s*760)%270,floor(s*211)%270);box(-1300,-864,2340,1610,grain);c.restore();
   box(-960,449,1920,91,grad(0,449,0,540,"#0000","#000e"));
   if(t>=5.2||t<3.15)type("SCENARIU DEMONSTRATIV",-890,493,25,1140,white,true,"left");
   type(t<3.15?"SIMULAT":k===12&&b>=5.4?"PROPUNERI":(k===10&&pos.local>=6)||k===12?"EXEMPLU":k>=9?"SIMULAT":k>=3&&k<6?"EXEMPLU":"",890,493,25,415,white,true,"right")
  }
  c.restore()
 }
}
