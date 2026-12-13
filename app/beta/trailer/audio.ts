// Film score at 120 BPM. All oscillators, transients, filtered noise and delays
// are synthesized offline. The screen and the score use the same time origin.
export async function soundtrack(duration:number){
 const rate=48000, length=Math.round(duration*rate/1000);
 const ctx=new OfflineAudioContext(2,length,rate);
 const out=ctx.createGain(),room=ctx.createDelay(),echo=ctx.createGain();
 room.delayTime.value=.375;echo.gain.value=.225;
 room.connect(echo);echo.connect(room);echo.connect(out);out.connect(ctx.destination);
 const noise=ctx.createBuffer(1,rate*4,rate), samples=noise.getChannelData(0);
 let seed=381;
 for(let i=0;i<samples.length;i++){seed=seed*16807%2147483647;samples[i]=seed/1073741824-1}
 function pan(node:AudioNode,x:number,send=false){
  const pos=ctx.createStereoPanner();pos.pan.value=x;node.connect(pos);pos.connect(out);if(send)pos.connect(room);
 }
 function note(at:number,hz:number,seconds:number,gain:number,to=hz,shape:OscillatorType="sine",x=0,send=false,attack=.006){
  if(at>=duration/1000)return;
  const osc=ctx.createOscillator(),v=ctx.createGain();
  osc.type=shape;osc.frequency.setValueAtTime(hz,at);osc.frequency.exponentialRampToValueAtTime(to,at+seconds*.7);
  v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(gain,at+attack);
  v.gain.exponentialRampToValueAtTime(.0001,at+seconds);
  osc.connect(v);pan(v,x,send);osc.start(at);osc.stop(at+seconds);
 }
 function air(at:number,seconds:number,volume:number,hz:number,end:number,up=false,x=0){
  if(at>=duration/1000)return;
  const src=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),v=ctx.createGain();
  src.buffer=noise;bp.type='bandpass';bp.Q.value=1.05;bp.frequency.setValueAtTime(hz,at);bp.frequency.exponentialRampToValueAtTime(end,at+seconds);
  v.gain.setValueAtTime(.00001,at);v.gain.linearRampToValueAtTime(volume,at+(up?seconds-.022:.003));
  v.gain.exponentialRampToValueAtTime(.0001,at+seconds);
  src.connect(bp).connect(v);pan(v,x);src.start(at);src.stop(at+seconds);
 }
 const kick=(t:number)=>{note(t,173,.41,.58,39);note(t,68,.64,.31,38);air(t,.036,.16,2200,320)};
 const slam=(t:number)=>{
  kick(t);note(t,94,2.1,.42,28);air(t,1.8,.69,1600,75);air(t,1.6,.18,9300,1500,false,.55);
  note(t,117,.85,.155,55,"triangle",-.4,true);note(t,230,1.35,.067,58,"triangle",.4,true);
 };
 function pad(t:number,f:number,triumph:boolean){
  for(const [j,k] of (triumph?[2,3,4,5,6,8]:[2,3,4,4.7568,6]).entries()){
   const p=j%2?.66:-.66;
   note(t,f*k*.997,3.8,.08,f*k,"triangle",p,true,.39);
   note(t,f*k*1.004,3.5,.047,f*k,"sine",-p,true,.35);
  }
 }
 [0.48,1.52,2.19,3.51,4.42].forEach((at,i)=>{
   note(at,659,.28,.14,626);note(at+.086,i<2?988:523,.39,.1);
   if(i>=2)note(at,72,.72,.24,41);
 });
 air(3.9,1.22,.3,110,3300,true);
 for(const t of [5.5,9,13.5,14.25,15,15.75,20.5,22,26,28,33,36,38,39.5,43.5,46.5,48,50,54.46,56.25,58.2,61.5,63.5,65.5,67.5,70.5,73,76.5,79.5,83,85.5]){
   slam(t);
   if([9,13.5,20.5,22,26,33,36,43.5,46.5,50,54.46,56.25,70.5,73,76.5].includes(t))air(t-(t===6?.44:1.28),t===6?.44:1.28,.4,125,8400,true,-.32);
 }
 for(let i=0;i<220;i++){
  const t=6+i*.25;if(t>=59||t<9||t<13.5&&i%4!==0)continue;
  const f=[55,43.654,65.406,48.999][Math.floor(i/8)%4];
  const wide=t<28||t>43, build=t>46;
  if(i%8===0)pad(t,f,false);
  if(i%4===0||wide&&i%2===0)kick(t);
  if(i%2===0)note(t,f,.5,.195,f,"triangle",0);
  if(i%4===2){air(t,.23,.47,1700,600);air(t+.02,.13,.31,5400,1800,false,-.32);note(t,183,.22,.115,143)}
  if(i%2||build)air(t,.08,.096,8500,5900,false,i%4===1?.7:-.55);
  const a=f*[4,6,8,6,9,8,12,6][i%8];
  if(wide||i%4===1)note(t,a,.435,.109,a,"triangle",i%2?.38:-.38,true);
  if(build)note(t+.125,a*2,.24,.055,a*2,"sine",-.3,true);
 }
 air(56.5,2.88,.53,120,6700,true);
 for(let i=0;i<32;i++)note(16.5+i*.125,330*[1,1.5,2,2.5][i%4],.26,.092,330,"triangle",i%2?.6:-.6);
 [51.46,52.31,53.01,54.47,54.94,55.42,55.82,56.25,56.51,56.77,57.02,57.22,57.4,57.56,57.71,57.85,57.97].forEach((t,i)=>{
   note(t,290+i*47,.34,.19,620+i*62,"sine",i%2?.4:-.4);
   kick(t)
 });
 for(const t of [59.6,60.22,60.94]){note(t,80,.23,.31,42);note(t+.14,68,.18,.21,39)}
 for(let i=0;i<13;i++){
  const t=61.5+i*2,f=[55,65.406,43.654,48.999,55,43.654,48.999,65.406,43.654,65.406,48.999,55,65.406][i];
  pad(t,f,true);
  for(let j=0;j<4;j++){
   const h=t+j*.5, melody=f*[8,12,10,12][j];
   if(t<79){kick(h);if(j%2)air(h,.54,.39,1700,390)}
   note(h,f,.85,.208,f,"triangle");note(h,melody,1.85,.136,melody,"triangle",.32,true,.05);
   note(h+.25,melody*1.5,.87,.065,melody*1.5,"sine",-.64,true);
  }
 }
 for(const t of [61.5,73,73.875,74.75,75.625,76.5,83,85.5,85.825,86.15]){
  [660,990,1320,1680,2390].forEach((h,i)=>note(t+i*.012,h,2.3,.105/(i+1),h,"sine",i%2?.65:-.65,true));kick(t)
 }
 const rendered=await ctx.startRendering(),l=rendered.getChannelData(0),r=rendered.getChannelData(1);
 const buffer=new ArrayBuffer(44+length*4),data=new DataView(buffer);
 function put(i:number,v:string){for(let j=0;j<v.length;j++)data.setUint8(i+j,v.charCodeAt(j))}
 put(0,"RIFF");data.setUint32(4,36+length*4,true);put(8,"WAVEfmt ");data.setUint32(16,16,true);
 data.setUint16(20,1,true);data.setUint16(22,2,true);data.setUint32(24,rate,true);data.setUint32(28,rate*4,true);
 data.setUint16(32,4,true);data.setUint16(34,16,true);put(36,"data");data.setUint32(40,length*4,true);
 for(let i=0;i<length;i++){
  const t=i/rate,vol=29190*Math.max(0,Math.min(1,(length-i)/24000,(88-t)*1.6,t>=59.5&&t<61.5?(61.33-t)*11:1));
  data.setInt16(44+4*i,Math.tanh(l[i]*1.18)*vol,true);data.setInt16(46+4*i,Math.tanh(r[i]*1.18)*vol,true)
 }
 return new Blob([buffer],{type:"audio/wav"});
}
