"use client";
// Ghidul de pe proiector (Fable, alfa): aplicația REALĂ, prezentată ca un tutorial de joc.
// Un mesaj mare în chenar deschide prezentarea („Bun. Hai să alegem un brand.”). Apoi un reflector sare,
// pas cu pas, exact pe lucrul care trebuie apăsat, iar titlul pasului apare mare pe ecran.
// Săgeata dreapta sau Enter apasă pasul. Fiecare pas e o acțiune adevărată, prin același API ca telefoanele.
import { useEffect, useRef, useState } from "react";
import { useShow } from "./session";
import { currentOrder } from "./identity";
import { Arrow, Mark, euros } from "./ui";

const ROLE: Record<string, string> = { brand: "Brandul", manager: "Managerul", partener: "Partenerul", titular: "Titularul drepturilor" };
type Spot = { side: "brand" | "artist" | "core" | "page"; text?: string; sel?: string; stay?: boolean; soft?: boolean; free?: boolean };
type Step = { n: number; title: string; line: string; spot?: Spot; here?: string; label?: string; go?: () => void; choices?: { label: string; go: () => void }[] };
type Box = { x: number; y: number; w: number; h: number };

/** Ținta pasului, pe ecran: butonul sau câmpul din telefon, ori toată zona, dacă nu-l găsim. */
function target(spot: Spot): Element | null {
  const root = document.querySelector(
    spot.side === "page" ? ".theatre" : spot.side === "core" ? ".theatre .trio .core" : ".theatre .handset[data-side=" + spot.side + "]",
  );
  if (!root) return null;
  if (spot.sel) return root.querySelector(spot.sel) ?? (spot.side === "page" ? null : root);
  if (spot.text) return [...root.querySelectorAll("button, a, textarea")].find((e) => (e.textContent ?? "").includes(spot.text!)) ?? root;
  return root;
}

export function Guide({ gallery, openGallery }: { gallery: boolean; openGallery: () => void }) {
  const { s, act, busy, ceremony } = useShow();
  const [run, setRun] = useState(false);
  const [off, hide] = useState(false);
  const [opened, open] = useState(false);
  const [moved, move] = useState(false);
  const c = s.campaign, d = s.duel, order = currentOrder(s);
  const working = s.brand.joined && !d?.winner;
  useEffect(() => {
    if (!working || run) return;
    const id = requestAnimationFrame(() => setRun(true));
    return () => cancelAnimationFrame(id);
  }, [working, run]);

  const pending = !!c && c.status === "trimisa" && s.artists.some((a) => a.invite === "trimisa");
  useEffect(() => {
    if (pending || (!opened && !moved)) return;
    const id = requestAnimationFrame(() => { open(false); move(false); });
    return () => cancelAnimationFrame(id);
  }, [pending, opened, moved]);
  const signed = c ? Object.values(c.approvals).filter(Boolean).length : 0;
  const role = c ? Object.keys(c.approvals).find((r) => !c.approvals[r as keyof typeof c.approvals]) : undefined;
  const accepted = s.artists.length > 0 && s.artists.every((a) => a.invite === "acceptata");
  const start = !s.brand.joined || (!!d?.winner && !run);
  let step: Step;
  if (start)
    step = gallery
      ? { n: 1, spot: { side: "page", sel: ".gallery .sleeves" }, here: "Alege un brand", title: "Bun. Hai să alegem un brand.", line: "Oricare de aici. Sau „Brand nou”, creat pe loc." }
      : { n: 1, title: "Bun. Hai să alegem un brand.", line: "Oricare de pe ecran. Sau unul nou, creat pe loc.", label: "Arată brandurile", go: openGallery };
  else if (!s.ideas && !c)
    step = { n: 2, spot: { side: "brand", text: "Vezi" }, here: "vezi ideile", title: s.brand.name + " intră în FAIMA.", line: "Scrie în telefon ce vrea brandul (sau lasă brief-ul lui), apoi apasă pe chenar.", label: "Vezi 24 de idei", go: () => act("brand/ideas", { brief: document.querySelector<HTMLTextAreaElement>(".theatre .handset[data-side=brand] textarea")?.value ?? "" }) };
  else if (s.ideas && !c)
    step = { n: 3, spot: { side: "brand", stay: true, soft: true, free: true }, here: "Citește-le și alege una, din telefon", title: "24 de idei, din brief-ul lui.", line: "Derulează în telefon și apasă pe ideea aleasă. Săgeata dreapta o ia pe prima.", label: "Ia prima idee", go: () => act("campaign", { ideaTitle: s.ideas?.list[0]?.title ?? "", budget: 0 }) };
  else if (c && !d) {
    if (c.overBudget)
      step = { n: 5, spot: { side: "brand", text: c.solutions[0]?.title ?? "", stay: true, soft: true }, here: "soluția recomandată", title: "Peste buget: " + euros(c.total) + ".", line: "FAIMA propune trei soluții. Chenarul o alege pe cea recomandată; celelalte două sunt aici, jos.", label: c.solutions[0]?.title, go: () => act("campaign/solve", { id: c.solutions[0]?.id ?? "" }), choices: c.solutions.slice(1).map((x) => ({ label: x.title, go: () => act("campaign/solve", { id: x.id }) })) };
    else if (c.status === "draft" && c.usage !== "paid" && c.version === 1)
      step = { n: 4, spot: { side: "brand", text: "Reclamă plătită" },  here: "reclamă plătită", title: "Buget: " + euros(c.budget) + ".", line: "Postare organică. Acum brandul vrea și reclamă plătită.", label: "Adaugă reclamă plătită", go: () => act("campaign/terms", { usage: "paid", track: "A" }) };
    else if (c.status === "draft")
      step = { n: 6, spot: { side: "brand", text: "Trimite provocarea" },  here: "trimite oferta", title: "În buget: " + euros(c.total) + ".", line: "Oferta pleacă spre artiști.", label: "Trimite provocarea", go: () => act("campaign/send") };
    else if (!accepted && !moved)
      step = { n: 7, spot: { side: "artist", stay: true }, here: "treci la telefonul artistului", title: "Oferta a plecat. Acum, artistul.", line: "Brandul a terminat. Ne mutăm pe telefonul artistului.", label: "La telefonul artistului", go: () => move(true) };
    else if (!accepted && !opened)
      step = { n: 7, spot: { side: "artist", sel: "button.notification" }, here: "deschide oferta", title: "Oferta a ajuns la artist.", line: "Pe telefonul lui, în aceeași secundă.", label: "Deschide oferta", go: () => {
        // Apăsăm chiar notificarea din telefonul artistului de pe ecran, ca oferta să se deschidă acolo.
        document.querySelector<HTMLElement>(".theatre .handset[data-side=artist] button.notification")?.click();
        open(true);
      } };
    else if (!accepted)
      step = { n: 8, spot: { side: "artist", text: "Accept participarea" }, here: "artistul acceptă", title: "Știe exact ce are de făcut.", line: "Filmează, postează, cheamă fanii. Acceptă.", label: "Acceptă", go: () => act("auto", { to: "accepted" }) };
    else if (role)
      step = { n: 9, spot: { side: "brand", text: "Aprobă" }, here: (ROLE[role] ?? role).toLowerCase() + " aprobă", title: "Patru roluri, aceeași versiune.", line: signed + " din 4 aprobări.", label: "Aprobă: " + (ROLE[role] ?? role), go: () => act("campaign/approve", { role }) };
    else step = { n: 10, spot: { side: "brand", text: "Pornește duelul" }, here: "pornește duelul", title: "Campanie confirmată.", line: "Artiștii postează. Fanii decid.", label: "Pornește duelul", go: () => act("duel/start", { seconds: 25 }) };
  } else if (d && !d.winner) step = { n: 11, spot: { side: "core" }, here: "Ce aduce fiecare artist, live", title: "Duelul e live.", line: "Fanii nici nu știu de FAIMA. Engagement-ul lor decide." };
  else if (d?.winner && !order)
    step = { n: 12, title: d.winner.name + " câștigă.", line: "Brandul vede ce a adus fiecare artist. Fanii au plătit 0 €.", label: "Comandă campania următoare", go: () => act("campaign/next") };
  else step = { n: 13, spot: { side: "brand", text: "Deschide Gala FAIMA" }, here: "deschide Gala", title: "Banii revin. În fiecare zi.", line: "Câștigătorul are contractul următor. Rămâne Gala.", label: "Deschide Gala FAIMA", go: () => ceremony.move(0) };

  // Reflectorul: măsurăm ținta pe ecran și îl ținem lipit de ea; la schimbarea pasului o aducem în vedere în telefon.
  const [ring, setRing] = useState<Box | null>(null);
  const shown = off || ceremony.active ? undefined : step.spot;
  const key = shown ? step.n + shown.side + (shown.text ?? shown.sel ?? "") : "";
  const seen = useRef("");
  useEffect(() => {
    const measure = () => {
      const el = shown ? target(shown) : null;
      if (!el) return setRing(null);
      if (seen.current !== key) {
        seen.current = key;
        // Nu derulăm pagina spre țintă: ar urca toată scena și ar tăia telefonul. O ținem sus, la locul ei.
        window.scrollTo(0, 0);
        document.querySelector(".theatre")?.scrollTo?.(0, 0);
      }
      // Dacă ținta e mai jos decât se vede în telefon, derulăm DOAR conținutul telefonului până ajunge la vedere.
      const seenNow = el.getBoundingClientRect();
      if (shown && shown.side !== "core" && shown.side !== "page" && (seenNow.bottom > window.innerHeight - 110 || seenNow.top < 60)) {
        let box: HTMLElement | null = el.parentElement;
        while (box && !box.classList.contains("handset")) {
          const flow = getComputedStyle(box).overflowY;
          if ((flow === "auto" || flow === "scroll") && box.scrollHeight > box.clientHeight + 4) break;
          box = box.parentElement;
        }
        if (box && !box.classList.contains("handset")) {
          const frame = box.getBoundingClientRect();
          const scale = frame.height / box.clientHeight || 1;
          box.scrollTop += (seenNow.top + seenNow.height / 2 - (frame.top + frame.height * 0.45)) / scale;
        }
      }
      const r = el.getBoundingClientRect();
      const top = Math.max(r.top, 44), bottom = Math.min(r.bottom, window.innerHeight - 96);
      // Dacă ținta tot nu încape deasupra benzii, nu desenăm un chenar pe care nu se poate apăsa: rămâne „Apasă aici” de pe bandă.
      if (shown && (shown.text || shown.sel) && shown.side !== "page" && r.bottom > window.innerHeight - 92) return setRing(null);
      setRing(r.width > 0 && bottom - top > 12 ? { x: Math.round(r.left), y: Math.round(top), w: Math.round(r.width), h: Math.round(bottom - top) } : null);
    };
    const first = requestAnimationFrame(measure);
    const timer = setInterval(measure, 350);
    window.addEventListener("resize", measure);
    return () => { cancelAnimationFrame(first); clearInterval(timer); window.removeEventListener("resize", measure); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // Scena se mută pe telefonul despre care e vorba: cel activ vine în față, celălalt se retrage.
  const stage = shown && !shown.stay && (shown.side === "brand" || shown.side === "artist") ? shown.side : "";
  const at = off || ceremony.active ? 0 : step.n;
  useEffect(() => {
    const el = document.querySelector(".theatre");
    el?.setAttribute("data-stage", stage);
    el?.setAttribute("data-step", String(at));
    return () => { el?.removeAttribute("data-stage"); el?.removeAttribute("data-step"); };
  }, [stage, at]);

  const next = useRef<(() => void) | undefined>(undefined);
  useEffect(() => { next.current = busy || off ? undefined : step.go; });
  useEffect(() => {
    const press = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA");
      if ((e.key === "ArrowRight" && !typing) || (e.key === "Enter" && (!typing || !!t?.closest(".guide")))) {
        if (next.current) { e.preventDefault(); next.current(); }
      }
    };
    window.addEventListener("keydown", press);
    return () => window.removeEventListener("keydown", press);
  }, []);

  if (ceremony.active) return null;
  if (off) return <button className="guidePill" onClick={() => hide(false)}>Ghid</button>;
  const pad = step.spot && (step.spot.text || step.spot.sel) && step.spot.side !== "page" ? 10 : 8;
  return (
    <>
      {start && !gallery && (
        <div className="guideHero">
          <div className="guideLogo" aria-hidden><Mark type="wave" /><b>FAIMA</b></div>
          <div className="guideCard">
            <small>FAIMA · prezentarea live</small>
            <h1>Bun. Hai să alegem un brand.</h1>
            <p>Oricare de pe ecran. Sau unul nou, creat pe loc.</p>
            <button onClick={openGallery}>Arată brandurile <kbd>→</kbd></button>
          </div>
        </div>
      )}
      {!(start && !gallery) && (
        <div className="guideBam" key={"bam" + step.n + (gallery ? "g" : "")} aria-hidden>
          <h1>{step.title}</h1>
        </div>
      )}
 {step.n === 7 && !moved && !off && <div className="guideFly" aria-hidden><i /><b>oferta</b></div>}
      {ring && step.here && (
        <button className="guideRing" data-tight={pad === 10} data-soft={!!step.spot?.soft} data-sweep={!!step.spot?.free} data-press={!!step.go && !step.spot?.free} disabled={!step.go || busy || !!step.spot?.free} onClick={step.go} style={{ left: ring.x - pad, top: ring.y - pad, width: ring.w + pad * 2, height: ring.h + pad * 2 }}>
          <span>{step.spot?.free ? <b>{step.here}</b> : step.go ? <><b>Apasă aici</b> · {step.here}</> : step.n === 1 ? <b>{step.here}</b> : <>Privește · {step.here}</>}</span>
        </button>
      )}
      {!ring && !!step.go && !(start && !gallery) && <div className="guideHere" aria-hidden><b>Apasă aici</b></div>}
      <div className="guide" role="region" aria-label="Ghidul prezentării">
        <b>{String(step.n).padStart(2, "0")}</b>
        <div>
          <h2>{step.title}</h2>
          <p>{step.line}{step.go && !step.spot?.free && <strong className="guideHint"> Apasă pe chenar sau pe săgeata dreapta.</strong>}</p>
          <small>Scenariu demonstrativ · fără acord comercial atribuit · Vizual AI</small>
        </div>
        <div className="guideGo">
          {step.choices?.map((x) => <button key={x.label} className="alt" disabled={busy} onClick={x.go}>{x.label}</button>)}
          {step.label && <button className="main" disabled={busy} onClick={step.go}>{step.label} <kbd>→</kbd><Arrow /></button>}
          <button className="guideHide" onClick={() => hide(true)} aria-label="Ascunde ghidul">Ascunde</button>
        </div>
      </div>
    </>
  );
}
