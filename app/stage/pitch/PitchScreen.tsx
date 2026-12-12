"use client";
// Pitch-urile trimise de pe telefon (/artist) apar aici live. Managerul le acceptă sau cere modificări.
// Un pitch se referă mereu la o versiune anume a ofertei.
// În stânga apar brief-urile adaptate: în română pentru artist, în italiană pentru partener (launch.briefs).
// Taste: A = acceptă cel mai nou pitch trimis, M = cere modificări, D = pitch de rezervă, B = cere brief-urile, R = resetare.
import { useEffect } from "react";
import { useStage } from "@/components/stage/StageData";
import type { Pitch, TalentBrief } from "@/lib/types";
import { Tag } from "@/components/stage/Tag";
import "./pitch.css";

const STATUS: Record<Pitch["status"], string> = { trimis: "● trimis", acceptat: "✓ acceptat", modificari: "↺ modificări cerute" };

export function PitchScreen({ phoneHost }: { phoneHost: string }) {
  const { state, error, post } = useStage();
  const launch = state?.launches[0];
  const launchId = launch?.id;
  const artistId = launch?.team.find((s) => s.slot === "artist_ro")?.talentId;
  const partnerId = launch?.team.find((s) => s.slot === "partner_it")?.talentId;
  const pendingId = launch ? [...launch.pitches].reverse().find((p) => p.status === "trimis")?.id : undefined;

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!launchId || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === "a" && pendingId) post(`/api/launches/${launchId}/pitches/${pendingId}`, { status: "acceptat" });
      if (k === "m" && pendingId) post(`/api/launches/${launchId}/pitches/${pendingId}`, { status: "modificari" });
      if (k === "d" && artistId) {
        post(`/api/launches/${launchId}/pitches`, { talentId: artistId, idea: "Încep cu sunetul unui tramvai din București, 15 secunde, și las ultima notă deschisă. Partenerul din Italia o continuă pe o stradă din Milano." });
      }
      if (k === "b") {
        for (const talentId of [artistId, partnerId]) if (talentId) post(`/api/launches/${launchId}/brief`, { talentId });
      }
      if (k === "r") post("/api/reset");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [launchId, pendingId, artistId, partnerId, post]);

  if (!state || !launch) return <div className="pt-empty">{error ?? "Se încarcă…"}</div>;

  const pitches = [...launch.pitches].reverse().slice(0, 3);
  const accepted = launch.pitches.filter((p) => p.status === "acceptat").length;
  const briefs = [artistId, partnerId].map((tid) => (tid ? launch.briefs?.[tid] : undefined)).filter((b): b is TalentBrief => !!b);

  return (
    <div className="pt">
      <section className="pt-head">
        <div>
          <div className="pt-kicker">
            <span className="st-label">Ușa · {launch.title}</span>
            <Tag kind={launch.provenance} />
          </div>
          <h1 className="st-display pt-title">Pitch-uri live</h1>
        </div>
        <div className="pt-phone">
          <span className="st-label">Telefonul talentului</span>
          <span className="st-mono">{phoneHost}/artist</span>
          <p>talentul scrie ideea pe telefon, iar ea apare aici</p>
        </div>
      </section>

      <section className="pt-main">
        <div className="st-card pt-brief">
          <span className="st-label">Brief-ul · versiunea {launch.version}</span>
          {briefs.length > 0 ? (
            briefs.map((b) => (
              <div key={b.talentId} className="pt-lang">
                <div className="pt-lang-head">
                  <b>
                    {state.talents.find((t) => t.id === b.talentId)?.name ?? "—"} · {b.lang === "it" ? "în italiană" : "în română"}
                  </b>
                  <Tag kind={b.source === "ai" ? "observat" : "fictiv"}>{b.source === "ai" ? "AI live" : b.source}</Tag>
                </div>
                <p lang={b.lang}>{b.text}</p>
              </div>
            ))
          ) : (
            <>
              <h2>România ↔ Italia</h2>
              <p>Începi 15 secunde cu un final deschis. Partenerul din cealaltă țară continuă și întoarce provocarea.</p>
              <p className="st-muted">Fiecare talent primește brief-ul în limba lui. Talentul alege ce acceptă.</p>
            </>
          )}
          <div className="pt-count">
            <div>
              <span className="st-display">{launch.pitches.length}</span>
              <span>primite</span>
            </div>
            <div>
              <span className="st-display">{accepted}</span>
              <span>acceptate</span>
            </div>
          </div>
        </div>

        <div className="pt-list">
          {pitches.length === 0 && (
            <div className="pt-wait">
              <b>Aștept primul pitch</b>
              <span>Deschide {phoneHost}/artist pe telefon și trimite o idee.</span>
            </div>
          )}
          {pitches.map((p) => {
            const talent = state.talents.find((t) => t.id === p.talentId);
            return (
              <div key={p.id} className="st-card pt-card" data-status={p.status}>
                <div className="pt-who">
                  <span className="st-display">{talent?.name ?? "—"}</span>
                  <span>
                    {talent?.role ?? ""} · fictiv · pentru versiunea {p.version}
                  </span>
                  {p.version !== launch.version && <Tag kind="estimat">versiune veche</Tag>}
                </div>
                <p className="pt-idea">{p.idea}</p>
                <div className="pt-side">
                  <span className="pt-state">{STATUS[p.status]}</span>
                  {p.status !== "acceptat" && (
                    <button type="button" className="st-btn" data-tone="ruby" onClick={() => post(`/api/launches/${launch.id}/pitches/${p.id}`, { status: "acceptat" })}>
                      Acceptă
                    </button>
                  )}
                  {p.status === "trimis" && (
                    <button type="button" className="st-btn" onClick={() => post(`/api/launches/${launch.id}/pitches/${p.id}`, { status: "modificari" })}>
                      Cere modificări
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
