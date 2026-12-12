"use client";
import { useCallback, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { GLOBAL_KEYS, READY_SCREENS } from "./screens";
import { StageDataProvider } from "./StageData";

const W = 1920;
const H = 1080;

function onResize(cb: () => void) {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
}
const fitScale = () => Math.min(window.innerWidth / W, window.innerHeight / H);

function onSecond(cb: () => void) {
  const t = setInterval(cb, 1000);
  return () => clearInterval(t);
}
const clockNow = () => new Date().toLocaleTimeString("ro-RO", { hour: "2-digit", minute: "2-digit" });

/**
 * Cadrul comun al ecranelor de scenă: pânză 16:9 (1920×1080) scalată la fereastră,
 * logo, poziția în demo, ora. Navigare: ← →, PageUp, PageDown (telecomanda de prezentare)
 * sau marginile ecranului. Modul repetiție: Home pregătește demo-ul de la zero și duce la primul ecran, End duce la ultimul.
 * H arată tastele de demo ale ecranului. Cursorul dispare după 3 secunde fără mișcare.
 */
export function StageFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const scale = useSyncExternalStore<number | null>(onResize, fitScale, () => null);
  const clock = useSyncExternalStore(onSecond, clockNow, () => "");

  const index = READY_SCREENS.findIndex((s) => pathname === s.href || pathname.startsWith(`${s.href}/`));
  const prev = index > 0 ? READY_SCREENS[index - 1] : undefined;
  const next = index === -1 ? READY_SCREENS[0] : READY_SCREENS[index + 1];

  const [notice, setNotice] = useState("");
  const [help, setHelp] = useState(false);
  const [idle, setIdle] = useState(false);

  const go = useCallback(
    (href: string | undefined) => {
      if (href) router.push(href);
    },
    [router],
  );

  // Modul repetiție: demo-ul pornește curat, de la primul ecran.
  // „Pregătește demo-ul” resetează pe loc și apoi scrie din timp brief-urile și insight-ul Radarului.
  const rehearse = useCallback(async () => {
    try {
      sessionStorage.removeItem("faima-brief-excluded");
    } catch {}
    go(READY_SCREENS[0]?.href);
    setNotice("se pregătește demo-ul…");
    try {
      const r = await fetch("/api/demo/prepare", { method: "POST" });
      if (!r.ok) throw new Error("prepare");
      setNotice("demo pregătit");
    } catch {
      try {
        await fetch("/api/reset", { method: "POST" });
        setNotice("demo resetat");
      } catch {
        setNotice("resetarea a eșuat");
      }
    }
    setTimeout(() => setNotice(""), 2500);
  }, [go]);

  useEffect(() => {
    let t = setTimeout(() => setIdle(true), 3000);
    function onMove() {
      setIdle(false);
      clearTimeout(t);
      t = setTimeout(() => setIdle(true), 3000);
    }
    window.addEventListener("mousemove", onMove);
    return () => {
      clearTimeout(t);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        go(next?.href);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        go(prev?.href);
      } else if (e.key === "Home") {
        e.preventDefault();
        rehearse();
      } else if (e.key === "End") {
        e.preventDefault();
        go(READY_SCREENS[READY_SCREENS.length - 1]?.href);
      } else if (e.key.toLowerCase() === "h" || e.key === "?") {
        setHelp((v) => !v);
      } else if (e.key === "Escape") {
        setHelp(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, next, prev, rehearse]);

  // În `pnpm dev` fiecare ecran se compilează la prima deschidere. Le încălzim din timp,
  // ca pe scenă trecerea la ecranul următor să fie instantanee.
  useEffect(() => {
    const t = setTimeout(() => {
      for (const s of READY_SCREENS) fetch(s.href).catch(() => {});
    }, 1500);
    return () => clearTimeout(t);
  }, []);

  const position = index === -1 ? "" : `${String(index + 1).padStart(2, "0")} / ${String(READY_SCREENS.length).padStart(2, "0")}`;

  return (
    <div className="st-root" data-idle={idle}>
      <div className="st-canvas" data-ready={scale !== null} style={{ transform: `scale(${scale ?? 1})` }}>
        <header className="st-bar">
          <div className="st-logo">
            FAIMA<i>.</i>
          </div>
          <div className="st-meta">
            {notice && <span className="st-notice">{notice}</span>}
            <span>{position}</span>
            <span suppressHydrationWarning>{clock}</span>
          </div>
        </header>
        <div className="st-body">
          <StageDataProvider>{children}</StageDataProvider>
        </div>
        {help && (
          <div className="st-help" role="dialog" aria-label="Tastele de demo">
            <div className="st-card st-help-panel">
              <span className="st-label">Tastele de demo · {READY_SCREENS[index]?.label ?? "scenă"}</span>
              <dl>
                {(READY_SCREENS[index]?.keys ?? []).map(([k, text]) => (
                  <div key={k} data-own="true">
                    <dt>{k}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
                {GLOBAL_KEYS.map(([k, text]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}
      </div>
      <button type="button" className="st-nav" data-side="prev" aria-label="Ecranul anterior" disabled={!prev} onClick={() => go(prev?.href)}>
        ‹
      </button>
      <button type="button" className="st-nav" data-side="next" aria-label="Ecranul următor" disabled={!next} onClick={() => go(next?.href)}>
        ›
      </button>
    </div>
  );
}
