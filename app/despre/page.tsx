"use client";
// „Ce e FAIMA”: ecranul care stă mereu deschis lângă echipă. Elementul central e podul: România în stânga,
// Italia în dreapta, iar cele două bare live ale releului sunt arcadele dintre ele. Restul e liniștit.
// Fiecare cifră își arată eticheta: observat (date reale) sau simulat (brand, talente, fani fictivi).
import { useEffect, useState } from "react";
import { Anton, Figtree } from "next/font/google";
import { useFaimaState } from "@/lib/useFaimaState";
import Sparkline from "@/lib/Sparkline";

const display = Anton({ weight: "400", subsets: ["latin", "latin-ext"] });
const body = Figtree({ weight: ["400", "600", "700"], subsets: ["latin", "latin-ext"] });
const C = { bg: "#121019", ink: "#EEEBF4", muted: "#A49FB3", faint: "#5E586E", line: "#2E2A3A", ro: "#FF4D61", it: "#E2B54A", ok: "#7FD497" };

type FeedItem = { at: string; flag: string; text: string };

/** Eticheta de proveniență: text mic, colorat, fără pastilă. */
function Prov({ k }: { k: "observat" | "simulat" | "AI live" }) {
  const color = k === "observat" ? C.ok : k === "AI live" ? C.it : C.ro;
  return <span style={{ color, fontSize: "0.72em", fontWeight: 600, marginLeft: 6 }}>{k}</span>;
}

/** O arcadă a podului: bara live a unei direcții, cu săgeata în sensul în care circulă materialul. */
function Span({ n, max, color, dir }: { n: number; max: number; color: string; dir: "right" | "left" }) {
  const pct = Math.min(100, (n / max) * 100);
  return (
    <div style={{ position: "relative", height: 14, background: C.line, borderRadius: 7 }}>
      <div
        className="faima-span"
        style={{ position: "absolute", top: 0, bottom: 0, [dir === "right" ? "left" : "right"]: 0, width: `${pct}%`, background: pct >= 100 ? C.ok : color, borderRadius: 7 }}
      />
      <div style={{ position: "absolute", [dir === "right" ? "right" : "left"]: -4, top: -10, color, fontSize: 22, lineHeight: 1 }}>{dir === "right" ? "›" : "‹"}</div>
    </div>
  );
}

function Layer({ name, line, children }: { name: string; line: string; children: React.ReactNode }) {
  return (
    <div style={{ minWidth: 0 }}>
      <div className={display.className} style={{ fontSize: "1.6em", lineHeight: 1, letterSpacing: 0.3 }}>{name}</div>
      <p style={{ color: C.muted, margin: "0.3em 0 0.4em", lineHeight: 1.35, maxWidth: "26em", fontSize: "0.92em" }}>{line}</p>
      <div style={{ lineHeight: 1.45 }}>{children}</div>
    </div>
  );
}

export default function Despre() {
  const { state } = useFaimaState(2000);
  const [fanUrl, setFanUrl] = useState<string | null>(null);
  const [feed, setFeed] = useState<FeedItem[]>([]);

  useEffect(() => {
    fetch("/api/fan-link", { cache: "no-store" }).then((r) => r.json()).then((d) => setFanUrl((d.urls?.[0] ?? d.local ?? "").replace(/^http:\/\//, ""))).catch(() => {});
    const loadFeed = () => fetch("/api/feed?limit=1", { cache: "no-store" }).then((r) => r.json()).then((d) => setFeed(d.items ?? [])).catch(() => {});
    loadFeed();
    const t = setInterval(loadFeed, 3000);
    return () => clearInterval(t);
  }, []);

  const l = state?.launches[0];
  const r = l?.relay;
  const name = (slot: string) => state?.talents.find((t) => t.id === l?.team.find((s) => s.slot === slot)?.talentId)?.name;
  const top = state?.radar?.entries[0];
  const club = state?.club ?? [];
  const next = state?.season.upcoming[0];
  const aiChecked = l?.contributions.filter((c) => c.judge?.source === "ai").length ?? 0;
  const host = fanUrl?.replace(/\/fan$/, "") ?? "…";

  return (
    <main
      className={body.className}
      style={{ background: C.bg, color: C.ink, minHeight: "100vh", fontSize: "clamp(13px, 1.05vw, 21px)", padding: "clamp(16px,2vw,40px) clamp(22px,3vw,60px)", display: "grid", gridTemplateRows: "auto 1fr auto auto auto", gap: "clamp(10px,1.3vw,28px)", boxSizing: "border-box" }}
    >
      <style>{`
        .faima-span { transition: width .8s cubic-bezier(.2,.8,.2,1); }
        @keyframes faima-pulse { 0%,100% { opacity: 1 } 50% { opacity: .35 } }
        .faima-live { animation: faima-pulse 2s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .faima-span { transition: none } .faima-live { animation: none } }
      `}</style>

      {/* Numele și promisiunea */}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 32 }}>
        <div>
          <div className={display.className} style={{ fontSize: "4.2em", lineHeight: 0.85, letterSpacing: 1 }}>FAIMA<span style={{ color: C.ro }}>.</span></div>
          <div style={{ fontSize: "1.4em", fontWeight: 600, marginTop: "0.4em", maxWidth: "30em" }}>Un brief. Mai multe lumi. Un final construit împreună.</div>
          <div style={{ color: C.muted, fontSize: "1.1em", marginTop: "0.35em", maxWidth: "40em" }}>
            Brandurile, talentele și fanii din țări diferite creează împreună, coordonați din România.
          </div>
        </div>
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div className={display.className} style={{ fontSize: "2.9em", lineHeight: 0.9, color: C.it }}>Ziua {state?.season.day ?? 1}</div>
          <div style={{ color: C.muted, marginTop: 6 }}>din 365, în fiecare zi o lansare între țări</div>
        </div>
      </header>

      {/* Podul: elementul central */}
      <section style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,2.4fr) minmax(0,1fr)", alignItems: "center", gap: "clamp(16px,2vw,40px)" }}>
        <div>
          <div className={display.className} style={{ fontSize: "3.3em", lineHeight: 0.9, color: C.ro }}>România</div>
          <div style={{ marginTop: 10, fontSize: "1.1em" }}><b>{name("artist_ro") ?? "Talentul român"}</b> începe: 15 secunde, final deschis</div>
          <div style={{ color: C.muted, marginTop: 4 }}>fanii români continuă materialul italian</div>
        </div>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", color: C.muted, marginBottom: 8 }}>
            <span>materialul românesc pleacă spre Italia</span>
            <b style={{ color: C.ink, fontSize: "1.3em" }}>{r ? `${r.counts.RO_IT} / ${r.thresholds.RO_IT}` : "…"}</b>
          </div>
          {r && <Span n={r.counts.RO_IT} max={r.thresholds.RO_IT} color={C.ro} dir="right" />}
          <div style={{ textAlign: "center", margin: "clamp(8px,1vw,20px) 0" }}>
            <div className={display.className} style={{ fontSize: "2em", lineHeight: 1, color: r?.unlocked ? C.ok : C.ink }}>
              {r?.unlocked ? "Finalul comun e deblocat" : "Finalul comun"}
            </div>
            <div style={{ color: C.muted, marginTop: 6 }}>
              {r?.unlocked ? "ambele comunități au ajuns la prag" : "se deblochează când ambele bare ating pragul"} <Prov k="simulat" />
            </div>
          </div>
          {r && <Span n={r.counts.IT_RO} max={r.thresholds.IT_RO} color={C.it} dir="left" />}
          <div style={{ display: "flex", justifyContent: "space-between", color: C.muted, marginTop: 8 }}>
            <b style={{ color: C.ink, fontSize: "1.3em" }}>{r ? `${r.counts.IT_RO} / ${r.thresholds.IT_RO}` : "…"}</b>
            <span>materialul italian vine spre România</span>
          </div>
        </div>

        <div style={{ textAlign: "right" }}>
          <div className={display.className} style={{ fontSize: "3.3em", lineHeight: 0.9, color: C.it }}>Italia</div>
          <div style={{ marginTop: 10, fontSize: "1.1em" }}><b>{name("partner_it") ?? "Partenerul"}</b> continuă și întoarce provocarea</div>
          <div style={{ color: C.muted, marginTop: 4 }}>fanii italieni continuă materialul românesc</div>
        </div>
      </section>

      {/* Pentru branduri: ce primesc și de ce plătesc (din FAIMA-Master) */}
      <section style={{ display: "grid", gridTemplateColumns: "auto minmax(0,1fr) minmax(0,1fr) minmax(0,1fr) auto", gap: "clamp(16px,2.2vw,44px)", alignItems: "start", background: "#1B1824", borderRadius: 16, padding: "clamp(14px,1.4vw,26px) clamp(18px,1.8vw,34px)" }}>
        <div className={display.className} style={{ fontSize: "2.1em", lineHeight: 0.95, color: C.it }}>Pentru<br />branduri</div>
        <div><b>Ambele publicuri, o singură campanie.</b><div style={{ color: C.muted, marginTop: 4, lineHeight: 1.4 }}>Talente din mai multe țări printr-o singură ușă, un format participativ cu livrabile clare.</div></div>
        <div><b>De la brief la raport.</b><div style={{ color: C.muted, marginTop: 4, lineHeight: 1.4 }}>AI-ul propune echipa în plafon, aprobările merg pe versiuni, fiecare cifră are sursă.</div></div>
        <div><b>Raportul îți vinde lansarea următoare.</b><div style={{ color: C.muted, marginTop: 4, lineHeight: 1.4 }}>Ofertă per lansare (Nova: {l ? l.cap.toLocaleString("ro-RO") : "50.000"} €, exemplu). Abonamentul la Club, când revii.</div></div>
        <div style={{ textAlign: "right" }}>
          <div className={display.className} style={{ fontSize: "2em", lineHeight: 1 }}>121 M €</div>
          <div style={{ color: C.muted, fontSize: "0.85em" }}>piața de influencer marketing<br />din România, 2026 (estimat)</div>
          <div style={{ color: C.faint, fontSize: "0.7em", marginTop: 4 }}>sursa: studiul MOCAPP și HypeAuditor</div>
        </div>
      </section>

      {/* Ce face podul posibil: cele patru straturi, ca text liniștit */}
      <section style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0,1fr))", gap: "clamp(18px,2.4vw,48px)", borderTop: `1px solid ${C.line}`, paddingTop: "clamp(10px,1.1vw,22px)" }}>
        <Layer name="Ușa" line="Brandurile și talentele intră ca să ajungă unele la altele. Talentul alege ce acceptă.">
          <b>{club.length}</b> au intrat azi în Club{club.length > 0 && <span style={{ color: C.muted }}>, ultimul: {club[club.length - 1].name}</span>}
          <Prov k="simulat" />
          <div style={{ color: C.muted }}>intră pe {host}/club</div>
        </Layer>
        <Layer name="Releul" line="Un talent începe, partenerul din cealaltă țară continuă, fanii trec în lumea celuilalt.">
          {aiChecked > 0 ? <><b>{aiChecked}</b> contribuții verificate de arbitru</> : "Arbitrul verifică fiecare contribuție"}
          <Prov k="AI live" />
          <div style={{ color: C.muted }}>brief-uri scrise în română și italiană</div>
        </Layer>
        <Layer name="Radarul" line="Ce funcționează, pe date reale de la canalele Global Records, și ce propune mai departe.">
          {top ? (
            <>
              <b>{top.artist}</b>, ≈{top.viewsPerHour.toLocaleString("ro-RO")} vizualizări pe oră <Prov k="observat" />
              {top.series && <div style={{ marginTop: 6 }}><Sparkline series={top.series} width={150} height={22} color={C.ok} /></div>}
            </>
          ) : "…"}
        </Layer>
        <Layer name="Sezonul" line="Bursa transformă rezultatul în lansarea următoare. Gala, în decembrie.">
          {next ? <>Mâine: <b>{next.title}</b> <span style={{ color: C.muted }}>({next.note})</span></> : "…"}
          <Prov k="simulat" />
        </Layer>
      </section>

      {/* Invitația și fraza de final */}
      <footer style={{ display: "grid", gridTemplateColumns: "auto minmax(0,1fr)", gap: "clamp(20px,3vw,64px)", alignItems: "end" }}>
        <div>
          <div style={{ color: C.muted }}>Încearcă acum, de pe telefon, în aceeași rețea Wi-Fi</div>
          <div className={display.className} style={{ fontSize: "2.4em", lineHeight: 1.05, color: C.ro, marginTop: 2 }}>{fanUrl ?? "…/fan"}</div>
          <div style={{ color: C.muted, marginTop: 6, fontSize: "0.9em", minHeight: "1.4em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "36em" }}>
            Aplicația întreagă: <b style={{ color: C.ink }}>{host}/app</b>{" "}
            {feed[0] ? <><span className="faima-live" style={{ color: C.ro }}>●</span> {feed[0].flag} {feed[0].text}</> : "Fanii nu plătesc niciodată."}
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div className={display.className} style={{ fontSize: "1.8em", lineHeight: 1.12 }}>
            Beach, Please! aduce lumea în România 5 zile pe an.
            <br />
            NIBIRU, 74 de zile. <span style={{ color: C.ro }}>FAIMA, în fiecare zi.</span>
          </div>
          <div style={{ color: C.faint, fontSize: "0.75em", marginTop: 10 }}>
            Brandul, talentele din scenariu și fanii sunt fictivi (simulat). Radarul folosește date publice YouTube (observat).
          </div>
        </div>
      </footer>
    </main>
  );
}
