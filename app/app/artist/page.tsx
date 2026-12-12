"use client";
// /app/artist: ce vede talentul pe telefon. Oferta primită, Accept sau Refuz, brief-ul în limba lui, pitch-ul.
// „Talentul alege ce acceptă.” Talentele din scenariu sunt fictive.
// Cine ești stă în adresa paginii (#vlad), ca să poți da linkul direct unui om.
import { Suspense, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { ArtistDemo } from "./Phone";
import { useApp } from "@/components/app/AppData";
import { Stamp, Tag, Version } from "@/components/app/ui";
import { SLOT_LABEL } from "@/lib/logic";
import type { Pitch } from "@/lib/types";

const PITCH_STATUS: Record<Pitch["status"], string> = { trimis: "trimis, așteaptă răspuns", acceptat: "acceptat de manager", modificari: "managerul cere modificări" };

function onHash(cb: () => void) {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
}
const readHash = () => window.location.hash.slice(1);

export default function ArtistPage() {
  return <Suspense fallback={<p className="fa-empty">Se deschide FAIMA…</p>}><ArtistRoute /></Suspense>;
}

function ArtistRoute() {
  const search = useSearchParams();
  return search.get("demo") === "1" ? <ArtistDemo /> : <ArtistWorkspace />;
}

function ArtistWorkspace() {
  const { state, error, post } = useApp();
  const hash = useSyncExternalStore(onHash, readHash, () => "");
  const [idea, setIdea] = useState("");
  const [ideaSource, setIdeaSource] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const launch = state?.launches[0];
  if (!state || !launch) return <p className="fa-empty">{error ?? "Se încarcă…"}</p>;

  // Cine poate intra: echipa de acum și oricine a primit deja o ofertă (și cel care a refuzat).
  const ids = [...new Set([...launch.team.map((s) => s.talentId).filter((id): id is string => !!id), ...Object.keys(launch.invites ?? {})])];
  const people = ids.map((id) => state.talents.find((t) => t.id === id)).filter((t) => !!t);
  const firstOpen = people.find((t) => launch.invites?.[t.id]?.status === "trimisa");
  const me = people.find((t) => t.id === hash) ?? firstOpen ?? people[0];
  if (!me) return <p className="fa-empty">Echipa nu are încă pe nimeni.</p>;

  const brand = state.brands.find((b) => b.id === launch.brandId);
  const invite = launch.invites?.[me.id];
  const slot = launch.team.find((s) => s.talentId === me.id)?.slot;
  const brief = launch.briefs?.[me.id];
  const mine = launch.pitches.filter((p) => p.talentId === me.id);
  const accepted = invite?.status === "acceptata";
  const usage = launch.usage === "paid" ? "reclamă plătită, 14 zile" : "postare organică";

  const answer = async (a: "accept" | "refuz") => {
    setBusy(a);
    try {
      await post(`/api/launches/${launch.id}/respond`, { talentId: me.id, answer: a });
    } finally {
      setBusy(null);
    }
  };
  const askBrief = async () => {
    setBusy("brief");
    try {
      await post(`/api/launches/${launch.id}/brief`, { talentId: me.id });
    } finally {
      setBusy(null);
    }
  };
  const askIdea = async () => {
    setBusy("idee");
    try {
      const r = (await post(`/api/launches/${launch.id}/pitch-idea`, { talentId: me.id })) as { text?: string; source?: string };
      if (r.text) {
        setIdea(r.text);
        setIdeaSource(r.source ?? null);
      }
    } finally {
      setBusy(null);
    }
  };
  const send = async () => {
    if (!idea.trim()) return;
    setBusy("pitch");
    try {
      await post(`/api/launches/${launch.id}/pitches`, { talentId: me.id, idea: idea.trim() });
      setIdea("");
      setIdeaSource(null);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="fa-step">
      <div className="fa-who" role="group" aria-label="Cine ești">
        {people.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={t.id === me.id}
            onClick={() => {
              window.location.hash = t.id;
              setIdea("");
              setIdeaSource(null);
            }}
          >
            {t.name}
          </button>
        ))}
      </div>

      <header className="fa-step-head">
        <div className="fa-step-kicker">
          {me.name}, {me.role} <Tag kind="fictiv">talent fictiv</Tag>
        </div>
        <h1 className="fa-h1">Tu alegi ce accepți</h1>
      </header>

      <div className="fa-cols" data-even="true">
        <div className="fa-card fa-stack">
          <span className="fa-sub">
            Oferta de la {brand?.name ?? "brand"} <Tag kind="simulat" />
          </span>
          {!invite ? (
            <p className="fa-note">Nicio ofertă încă. Când brandul o trimite, apare aici.</p>
          ) : (
            <>
              <h2 className="fa-h2">{launch.title}</h2>
              <p className="fa-note">
                Rolul tău: {slot ? SLOT_LABEL[slot] : "nu mai ești în echipă"}. Brandul cere: <b style={{ color: "var(--ink)" }}>{usage}</b>, înregistrarea {launch.track}.
              </p>
              <div>
                <Version version={launch.version} />
              </div>
              {invite.replaces && <p className="fa-note">Intri în locul lui {state.talents.find((t) => t.id === invite.replaces)?.name ?? "altcuiva"}, care a refuzat.</p>}
              {invite.status === "trimisa" && (
                <div className="fa-answer">
                  <button type="button" className="fa-btn" data-tone="primary" disabled={!!busy} onClick={() => answer("accept")}>
                    Accept
                  </button>
                  <button type="button" className="fa-btn" disabled={!!busy} onClick={() => answer("refuz")}>
                    Refuz
                  </button>
                </div>
              )}
              {invite.status !== "trimisa" && (
                <div style={{ minHeight: 60, display: "flex", alignItems: "center" }}>
                  <Stamp key={invite.status} tone={accepted ? "ok" : "no"} size="big">
                    {accepted ? "Ai acceptat" : "Ai refuzat"}
                  </Stamp>
                </div>
              )}
              {invite.status === "refuzata" && <p className="fa-note">Echipa s-a refăcut fără tine. Contractele tale rămân cum erau.</p>}
            </>
          )}
        </div>

        <div className="fa-stack">
          <div className="fa-card fa-stack">
            <span className="fa-sub">
              Brief-ul tău {brief && <Tag kind={brief.source === "ai" ? "AI live" : brief.source} />}
            </span>
            {brief ? (
              <p className="fa-brief" lang={brief.lang}>
                {brief.text}
              </p>
            ) : accepted ? (
              <>
                <p className="fa-note">Brief-ul vine în limba ta, pe faptele lansării.</p>
                <button type="button" className="fa-btn" disabled={!!busy} onClick={askBrief}>
                  Cere brief-ul
                </button>
              </>
            ) : (
              <p className="fa-note">Brief-ul apare după ce accepți oferta.</p>
            )}
          </div>

          <div className="fa-card fa-stack">
            <span className="fa-sub">Ideea ta {ideaSource && <Tag kind={ideaSource === "ai" ? "AI live" : "exemplu pregătit"} />}</span>
            {accepted ? (
              <>
                <textarea className="fa-textarea" value={idea} onChange={(e) => setIdea(e.target.value)} placeholder="Scrie în două rânduri ce ai face în cele 15 secunde." aria-label="Ideea ta de pitch" />
                <div className="fa-answer">
                  <button type="button" className="fa-btn" disabled={!!busy} onClick={askIdea}>
                    Idee de la AI
                  </button>
                  <button type="button" className="fa-btn" data-tone="primary" disabled={!!busy || !idea.trim()} onClick={send}>
                    Trimite pitch-ul
                  </button>
                </div>
              </>
            ) : (
              <p className="fa-note">Poți trimite un pitch după ce accepți oferta.</p>
            )}
            {mine.length > 0 && (
              <ol className="fa-log">
                {[...mine].reverse().map((p, i) => (
                  <li key={p.id} data-new={i === 0}>
                    „{p.idea.length > 90 ? `${p.idea.slice(0, 90)}…` : p.idea}” · {PITCH_STATUS[p.status]}
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
