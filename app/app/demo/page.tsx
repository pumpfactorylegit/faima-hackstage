"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { useApp } from "@/components/app/AppData";
import { DemoProvider, Presentation, type DemoContext } from "@/components/app/Demo";
import { LiveDemo, calm, readScript, useRace, type Script } from "@/components/app/DemoData";
import f from "@/components/app/Handsets.module.css";
import { body, display } from "@/lib/fonts";
import s from "@/components/app/Show.module.css";
import Tutorial, {useControlHints} from "./Tutorial";
import t from "./Tutorial.module.css";

const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));
type Move = { to: number } | { reset:true };

export default function DemoPage() {
  const { state, refresh } = useApp();
  const launch = state?.launches[0];
  const [script, setScript] = useState<Script | null>(null);
  const [lost, setLost] = useState(false);
  const [preview, setPreview] = useState<number | null>(null);
  const [pending, setPending] = useState(false);
  const [typing, setTyping] = useState<string | null>(null);
  const [pressed, setPressed] = useState<string | null>(null);
  const [cursor, setCursor] = useState({ x: 1130, y: 780, show: false });
  const [bar, setBar] = useState<number | null>(null);
  const [run, setRun] = useState(0);
  const {visible:hints,hide:hideHints,toggle:toggleHints}=useControlHints();
  const [review,setReview]=useState(false);
  const root = useRef<HTMLDivElement>(null);
  const action = useRef<AbortController | null>(null);
  const resetAfterMove = useRef(false);
  const resetting = useRef(false);
  const poll = useRef<AbortController | null>(null);
  const hideTimer = useRef<number | undefined>(undefined);
  const at = script?.current ?? 0;
  const shown = preview ?? at;
  const frame = useRace(script?.steps[at]?.id === "duelul", (script?.duel.frames.length ?? 1)-1);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      if (action.current || poll.current) return;
      const c = new AbortController();
      poll.current = c;
      const timeout = setTimeout(()=>c.abort(), 9000);
      try {
        const d = await readScript(c.signal);
        if (alive && !action.current && !c.signal.aborted) {
          setScript(d);
          setLost(false);
        }
      } catch {
        if (alive && !action.current && poll.current === c) setLost(true);
      } finally {
        clearTimeout(timeout);
        if (poll.current === c) poll.current = null;
      }
    };
    void load();
    const id = setInterval(load, 1000);
    window.addEventListener("online",load);
    return () => {
      alive=false;
      window.removeEventListener("online",load);
      clearInterval(id);
      clearTimeout(hideTimer.current);
      poll.current?.abort();
      poll.current=null;
      action.current?.abort();
    };
  }, []);

  useEffect(()=>{
    const timer=setTimeout(()=>setBar(shown),calm()?0:200);
    return ()=>clearTimeout(timer);
  },[shown]);

  const press = useCallback(async (label:string) => {
    const box=root.current;
    const el=box?.querySelector<HTMLElement>('[data-demo-press="'+CSS.escape(label)+'"]');
    if (!box || !el) return;
    const a=box.getBoundingClientRect(), b=el.getBoundingClientRect();
    const scale=box.offsetWidth/a.width;
    setCursor({x:(b.left-a.left+b.width*.5)*scale,y:(b.top-a.top+b.height*.55)*scale,show:true});
    await wait(450);
    setPressed(label);
    await wait(150);
    setPressed(null);
    await wait(100);
  },[]);

  const move = useCallback(async (body:Move, play=false) => {
    if (!script || action.current) return;
    const step = "to" in body ? script.steps[body.to] : undefined;
    if ("to" in body && !step) return;
    hideHints();
    const c=new AbortController();
    action.current=c;
    resetting.current="reset" in body;
    poll.current?.abort();
    poll.current=null;
    clearTimeout(hideTimer.current);
    const timeout=window.setTimeout(()=>c.abort(), "reset" in body ? 45000 : 20000);
    setPending(true);
    try {
      if (play && step && "to" in body && !calm()) {
        setPreview(body.to);
        await wait(430);
        if (step.type) {
          const text=step.type.text;
          const start=performance.now(), duration=step.id==="organic"?1120:Math.min(1500,text.length*30);
          while (!c.signal.aborted && performance.now()-start < duration) {
            setTyping(text.slice(0,Math.ceil(text.length*(performance.now()-start)/duration)));
            await wait(16);
          }
          setTyping(text);
          await wait(step.id==="ideile" ? 2050 : step.id==="organic" ? 350 : 160);
        }
        if (step.press && !c.signal.aborted) await press(step.press.label);
      }
      // Ținta explicită previne avansarea dublă dacă artistul apasă de pe dispozitivul lui.
      const d=await readScript(c.signal,body);
      if (c.signal.aborted) return;
      setScript(d);
      setPreview(null);
      setLost(false);
      if ("reset" in body) {setReview(false);setRun(n=>n+1)}
      void refresh();
    } catch {
      setLost(true);
    } finally {
      clearTimeout(timeout);
      setPreview(null);
      setTyping(null);
      setPressed(null);
      setPending(false);
      action.current=null;
      resetting.current=false;
      hideTimer.current=window.setTimeout(()=>setCursor(v=>({...v,show:false})),340);
    }
  },[script,press,refresh,hideHints]);
  const next=useCallback(()=>void move({to:at+1},true),[at,move]);
  const back=useCallback(()=>void move({to:at-1}),[at,move]);
  const restart=useCallback(()=>{
    if (resetting.current) return;
    if (action.current) { resetAfterMove.current=true; return; }
    resetAfterMove.current=false;
    void move({reset:true});
  },[move]);
  // O apăsare pe R în timpul tranziției se execută după răspunsul motorului.
  useEffect(()=>{
    if(pending || !resetAfterMove.current) return;
    const id=window.setTimeout(restart,0);
    return ()=>window.clearTimeout(id);
  },[pending,restart]);
  useEffect(()=>{
    function key(e:KeyboardEvent) {
      if(e.metaKey||e.ctrlKey||e.altKey||e.repeat)return;
      if(e.key==="Escape"){hideHints();return;}
      if(e.key===" " && e.target instanceof HTMLButtonElement) return;
      if(["ArrowRight"," ","PageDown"].includes(e.key)) { e.preventDefault(); next(); }
      else if(["ArrowLeft","PageUp"].includes(e.key)) { e.preventDefault(); back(); }
      else if(e.key.toLowerCase()==="r") restart();
    }
    window.addEventListener("keydown",key);
    return ()=>window.removeEventListener("keydown",key);
  },[next,back,restart,hideHints]);

  if (!script || !state || !launch) return <div className={s.wait} role="status">{lost ? "Reconectare la FAIMA…" : "Se deschide FAIMA…"}</div>;
  const step = script.steps[shown];
  const text = script.steps[bar ?? shown] ?? step;
  const last = script.steps.length-1;
  const ready = shown===at;
  const replay=(id:string)=>{
    const to=script.steps.findIndex(s=>s.id===id);
    if(to<0 || pending)return;
    setReview(id!=="urmeaza");
    void move({to},id!=="urmeaza");
  };
  const context: DemoContext = { script, step, state, launch, ready, typing, pressed, next, replay };
  const progress = (shown+1)+"/"+script.steps.length;
  const fonts={"--display":display.style.fontFamily+", Anton, sans-serif","--body":body.style.fontFamily+", Figtree, sans-serif"} as CSSProperties;
  return <LiveDemo.Provider value={{data:script,frame,lost}}>
    <DemoProvider value={context}>
      <div ref={root} className={s.show+" "+f.showcase} data-scene={step.id} data-ready={ready} style={fonts}>
        <header className={s.header}>
          <div className={s.disclaimer}><b>{script.label.split(" · ")[0]}</b> · {script.label.split(" · ").slice(1).join(" · ")}</div>
          {(!review||step.id==="urmeaza")&&<button type="button" className={t.help} disabled={pending} aria-pressed={hints} onClick={toggleHints}>Comenzi</button>}
          {review && step.id!=="urmeaza" && <button className={f.returnToEnd} disabled={pending} onClick={()=>replay("urmeaza")}>Înapoi la pilot</button>}
          <div className={s.progress} aria-label={"Pasul "+progress}>
            {step.brandView.startsWith("epilog-")&&<small>Întrebări</small>}
            {lost ? <b role="status">Reconectare…</b> : <span>{step.time}</span>}
            <b>{progress}</b>
          </div>
        </header>
        <Presentation key={run}/>
        <footer className={s.footer}>
          <div className={s.rail} aria-label="Navigare prin scenariu">
            {script.steps.map((item,i)=><button type="button" key={item.id} disabled={pending || i>at} onClick={()=>void move({to:i})}
              title={item.title} aria-label={"Pasul "+(i+1)+" · "+item.title} aria-current={i===shown?"step":undefined}
              data-epilogue={item.brandView.startsWith("epilog-")} data-on={i<=shown}><i/></button>)}
          </div>
          <div className={s.notes} key={text.id} data-out={bar!=null && bar!==shown} aria-live="polite">
            <h2>{text.title.split(" ").map((word,i)=><span key={i} style={{animationDelay:i*40+"ms"}}>{word} </span>)}</h2>
            <p>{text.caption}</p>
            <p><b>De ce FAIMA</b> {text.why}</p>
          </div>
          <div className={s.controls+" "+t.buttons} data-hints={hints}>
            <button type="button" onClick={back} disabled={pending||!at} aria-label="Pasul anterior" title="Pasul anterior (←)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
            <button type="button" aria-describedby={hints?"demo-next-hint":undefined} onClick={next} disabled={pending||at>=last}>{pending && preview===null ? "Se pregătește…" : at>=last ? "Sfârșit" : "Următorul →"}</button>
            <button type="button" onClick={restart} disabled={pending} aria-label="De la capăt" title="De la capăt (R)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3v6h6M4 9a9 9 0 1 1 0 7"/></svg></button>
            {hints&&<Tutorial last={at>=last}/>}
          </div>
        </footer>
        <div className={f.tap} data-show={cursor.show} data-pressed={!!pressed} style={{transform:"translate3d("+cursor.x+"px,"+cursor.y+"px,0)"}} aria-hidden="true"><i/></div>
      </div>
    </DemoProvider>
  </LiveDemo.Provider>;
}
