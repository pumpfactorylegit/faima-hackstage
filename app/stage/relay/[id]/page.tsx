"use client";
// Releul: cele trei acte, cele două benzi cu pragul lor, fluxul live (GET /api/feed) și finalul comun. Totul e simulat.
// Adresa pentru telefoanele fanilor vine din GET /api/fan-link.
// Taste de demo: 1 = +3 RO→IT, 2 = +3 IT→RO, 3 = o contribuție încrucișată, 4 = o contribuție cu link greșit, R = resetare.
import { useEffect } from "react";
import { useParams } from "next/navigation";
import { useStage } from "@/components/stage/StageData";
import { useJson } from "@/components/stage/useJson";
import type { Direction, FaimaState, Launch, TeamSlot } from "@/lib/types";
import { RelayDeck } from "@/components/stage/RelayDeck";
import { Tag } from "@/components/stage/Tag";
import "./relay.css";

const ACTS = [
  { n: 1, title: "Începutul", text: "Artistul începe 15 secunde cu final deschis. Partenerul din Italia continuă, la ore convenite, și întoarce provocarea." },
  { n: 2, title: "Schimbul", text: "Fanii continuă materialul celeilalte comunități, cu link și referință la ce continuă." },
  { n: 3, title: "Finalul comun", text: "Când ambele benzi ating pragul, se deblochează reacția comună și montajul final." },
];

interface FeedItem {
  at: string;
  kind: "contributie" | "respinsa" | "pitch" | "brief";
  text: string;
  flag: string;
}
const MARK: Record<FeedItem["kind"], string> = { contributie: "✓", respinsa: "✕", pitch: "✎", brief: "→" };

/** Steagurile din flux, scrise cu litere („RO → IT”), ca să arate la fel pe orice proiector. */
function flagCode(item: FeedItem): string {
  if (item.kind === "pitch") return "pitch";
  const code = Array.from(item.flag)
    .map((ch) => {
      const c = ch.codePointAt(0) ?? 0;
      return c >= 0x1f1e6 && c <= 0x1f1ff ? String.fromCharCode(c - 0x1f1e6 + 65) : ch;
    })
    .join("")
    .replace("→", " → ");
  return item.kind === "brief" ? `brief ${code}` : code === "•" ? "local" : code;
}

function names(state: FaimaState, launch: Launch, slots: TeamSlot["slot"][]) {
  return slots
    .map((slot) => state.talents.find((t) => t.id === launch.team.find((s) => s.slot === slot)?.talentId)?.name)
    .filter(Boolean)
    .join(" · ");
}

export default function RelayScreen() {
  const { id } = useParams<{ id: string }>();
  const { state, error, post } = useStage();
  const launch = state?.launches.find((l) => l.id === id) ?? state?.launches[0];
  const launchId = launch?.id;
  const artistId = launch?.team.find((s) => s.slot === "artist_ro")?.talentId;
  const total = launch?.contributions.length ?? 0;
  const feed = useJson<{ items: FeedItem[] }>("/api/feed?limit=5", 1000)?.items ?? [];
  const fanLink = useJson<{ urls: string[]; local: string }>("/api/fan-link", 30000);
  const fanUrl = (fanLink?.urls[0] ?? fanLink?.local ?? "").replace(/^https?:\/\//, "");

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!launchId || e.metaKey || e.ctrlKey || e.altKey) return;
      const dir: Direction | null = e.key === "1" ? "RO_IT" : e.key === "2" ? "IT_RO" : null;
      if (dir) post("/api/demo/boost", { launchId, direction: dir, count: 3 });
      if (e.key === "3" || e.key === "4") {
        post(`/api/launches/${launchId}/contributions`, {
          fanName: `fan_fictiv_${total + 1}`,
          url: e.key === "3" ? `https://www.youtube.com/shorts/fictiv${total + 1}` : "https://exemplu.ro/clip",
          direction: "RO_IT",
          continuesTalentId: artistId ?? "necunoscut",
        });
      }
      if (e.key.toLowerCase() === "r") post("/api/reset");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [launchId, artistId, total, post]);

  if (!state || !launch) return <div className="rl-empty">{error ?? "Se încarcă…"}</div>;

  const { counts, unlocked } = launch.relay;
  const act = unlocked ? 3 : counts.RO_IT + counts.IT_RO > 0 ? 2 : 1;
  const accepted = launch.contributions.filter((c) => c.status === "acceptat").length;

  return (
    <div className="rl">
      <section className="rl-head">
        <div>
          <div className="rl-kicker">
            <span className="st-label">Motorul · {launch.title}</span>
            <Tag kind={launch.provenance} />
          </div>
          <h1 className="st-display rl-title">Releul</h1>
        </div>
        <div className="rl-window">
          <span className="st-label">Intră ca fan, de pe telefon</span>
          <span className="st-mono">{fanUrl || "…/fan"}</span>
          <p>alegi țara și continui materialul celeilalte comunități</p>
        </div>
      </section>

      <section className="rl-acts">
        {ACTS.map((a) => {
          const s = a.n < act || (a.n === 3 && unlocked) ? "gata" : a.n === act ? "acum" : "urmeaza";
          return (
            <div key={a.n} className="st-card rl-act" data-state={s}>
              <div className="rl-act-top">
                <span className="st-label">Actul {a.n}</span>
                <span className="rl-act-state">{s === "gata" ? "✓ făcut" : s === "acum" ? "● acum" : "urmează"}</span>
              </div>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </div>
          );
        })}
      </section>

      <section className="rl-main">
        <div className="st-card rl-bridge">
          <div className="rl-ends">
            <div className="rl-end">
              <h2 className="st-display">România</h2>
              <p>{names(state, launch, ["artist_ro", "streamer_ro", "youtuber_ro"])}</p>
            </div>
            <svg className="rl-arc" viewBox="0 0 400 56" preserveAspectRatio="none" aria-hidden>
              <path d="M8 48 Q200 -28 392 48" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="rl-end" data-side="right">
              <h2 className="st-display">Italia</h2>
              <p>{names(state, launch, ["partner_it"]) || "lipsește partenerul"}</p>
            </div>
          </div>
          <RelayDeck relay={launch.relay} />
        </div>

        <div className="st-card rl-feed">
          <div className="rl-feed-head">
            <span className="st-label">Fluxul live</span>
            <Tag kind="simulat">fani simulați</Tag>
          </div>
          {feed.length === 0 ? (
            <p className="rl-feed-empty">Încă nimic. Un fan trimite linkul și spune ce material continuă.</p>
          ) : (
            <ul>
              {feed.map((item) => (
                <li key={`${item.at}-${item.text}`} data-kind={item.kind}>
                  <span className="rl-mark">{MARK[item.kind]}</span>
                  <span className="rl-what">{item.text}</span>
                  <span className="rl-dir">{flagCode(item)}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="rl-feed-foot">
            acceptate {accepted} · respinse {launch.contributions.length - accepted} · una pe cont
          </p>
        </div>
      </section>
    </div>
  );
}
