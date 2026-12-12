"use client";
// Ușa (Clubul) pe telefon: un talent sau un brand intră și află unde se potrivește în ecosistem.
// Un brand creează o cerere în Bursă. Profilurile sunt neverificate în demo (simulat). Talentul alege ce acceptă.
import { useState } from "react";
import { useFaimaState } from "@/lib/useFaimaState";
import { body, display } from "@/lib/fonts";
import type { ClubCountry, ClubMember } from "@/lib/types";

const C = { bg: "#121019", panel: "#1B1824", line: "#2E2A3A", ink: "#EEEBF4", muted: "#A49FB3", red: "#FF4D61", redSoft: "#3A1820", gold: "#E2B54A", green: "#7FD497" };
const COUNTRIES: { id: ClubCountry; label: string }[] = [
  { id: "RO", label: "🇷🇴 România" }, { id: "IT", label: "🇮🇹 Italia" }, { id: "ES", label: "🇪🇸 Spania" }, { id: "MD", label: "🇲🇩 Moldova" }, { id: "DE", label: "🇩🇪 Germania" },
];
const FLAG: Record<ClubCountry, string> = { RO: "🇷🇴", IT: "🇮🇹", ES: "🇪🇸", MD: "🇲🇩", DE: "🇩🇪" };
const ROLES = ["artist", "streamer", "youtuber", "creator"];

const input: React.CSSProperties = { width: "100%", fontSize: 16, padding: "10px 12px", borderRadius: 10, border: `1px solid ${C.line}`, background: "#0f0d15", color: C.ink, marginTop: 4, boxSizing: "border-box" };
const label: React.CSSProperties = { display: "block", fontSize: 14, color: C.muted, marginTop: 12 };
const pill = (on: boolean): React.CSSProperties => ({ flex: 1, padding: 12, fontSize: 16, fontWeight: 700, borderRadius: 12, border: `2px solid ${on ? C.red : C.line}`, background: on ? C.redSoft : "transparent", color: C.ink });

export default function Club() {
  const { state, post } = useFaimaState(3000);
  const [kind, setKind] = useState<"talent" | "brand">("talent");
  const [name, setName] = useState("");
  const [country, setCountry] = useState<ClubCountry>("RO");
  const [role, setRole] = useState("creator");
  const [product, setProduct] = useState("");
  const [offer, setOffer] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [me, setMe] = useState<ClubMember | null>(null);

  const members = state?.club ?? [];
  const page: React.CSSProperties = { minHeight: "100dvh", background: C.bg, color: C.ink, padding: "20px 16px 40px", maxWidth: 480, margin: "0 auto", width: "100%", boxSizing: "border-box" };

  async function join() {
    setBusy(true);
    setError(null);
    const r = (await post("/api/club", { kind, name, country, role: kind === "brand" ? product : role, offer })) as { member?: ClubMember; error?: string };
    setBusy(false);
    if (r.member) setMe(r.member);
    else setError(r.error ?? "Nu a mers. Încearcă din nou.");
  }

  const ready = name.trim() && offer.trim().length >= 5 && (kind === "talent" || product.trim());

  return (
    <main className={body.className} style={page}>
      <p style={{ color: C.muted, margin: 0, fontSize: 13 }}>FAIMA · Ușa</p>
      <h1 className={display.className} style={{ fontSize: 40, lineHeight: 1, fontWeight: 400, margin: "4px 0 8px" }}>Intră în Club</h1>
      <p style={{ margin: "0 0 16px", color: C.muted }}>Brandurile și talentele intră ca să ajungă unele la altele. Talentul alege ce acceptă. Fără prețuri pe oameni.</p>

      {!me && (
        <section style={{ background: C.panel, borderRadius: 16, padding: 16 }}>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => setKind("talent")} style={pill(kind === "talent")}>Sunt talent</button>
            <button onClick={() => setKind("brand")} style={pill(kind === "brand")}>Sunt brand</button>
          </div>

          <label style={label}>{kind === "brand" ? "Numele brandului (fictiv)" : "Numele tău de scenă (pseudonim)"}</label>
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} style={input} placeholder={kind === "brand" ? "Zest" : "Giulia"} />

          <label style={label}>{kind === "brand" ? "Țara cu care vrei podul" : "Țara ta"}</label>
          <select value={country} onChange={(e) => setCountry(e.target.value as ClubCountry)} style={input}>
            {COUNTRIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>

          {kind === "talent" ? (
            <>
              <label style={label}>Ce faci</label>
              <select value={role} onChange={(e) => setRole(e.target.value)} style={input}>
                {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </>
          ) : (
            <>
              <label style={label}>Ce vinzi</label>
              <input value={product} onChange={(e) => setProduct(e.target.value)} maxLength={30} style={input} placeholder="băuturi" />
            </>
          )}

          <label style={label}>{kind === "brand" ? "Ce cauți (o propoziție)" : "Ce aduci (o propoziție)"}</label>
          <textarea value={offer} onChange={(e) => setOffer(e.target.value)} maxLength={200} rows={2} style={{ ...input, resize: "vertical" }}
            placeholder={kind === "brand" ? "O lansare de vară cu creatori din ambele țări" : "Video de dans în piețele din Roma"} />

          <button disabled={busy || !ready} onClick={join}
            style={{ width: "100%", marginTop: 14, padding: 14, fontSize: 18, fontWeight: 700, borderRadius: 12, border: "none", background: C.red, color: "#fff", opacity: busy || !ready ? 0.5 : 1 }}>
            {busy ? "AI-ul caută locul tău…" : "Intră în Club"}
          </button>
          {error && <p style={{ color: C.red }}>{error}</p>}
          <p style={{ color: C.muted, fontSize: 12, marginBottom: 0 }}>Profil neverificat (demo, simulat). Nu folosi date personale reale.</p>
        </section>
      )}

      {me && (
        <section style={{ background: "#14301f", border: `1px solid ${C.green}`, borderRadius: 16, padding: 16 }}>
          <b style={{ color: C.green, fontSize: 18 }}>✓ {me.name}, ai intrat în Club {FLAG[me.country]}</b>
          <div style={{ marginTop: 10, fontSize: 13, color: C.muted }}>Locul tău în ecosistem</div>
          <div style={{ fontWeight: 700 }}>{me.fits}</div>
          <p style={{ margin: "10px 0 0", lineHeight: 1.45 }}>{me.match}</p>
          <div style={{ fontSize: 12, color: C.muted, marginTop: 6 }}>{me.matchSource === "ai" ? "scris de AI" : "după reguli"} · simulat</div>
          {me.offerId && <p style={{ marginBottom: 0, color: C.gold }}>Cererea ta e acum în Bursă. Dacă toate părțile confirmă, devine o zi din sezonul de 365 de zile.</p>}
          <button onClick={() => { setMe(null); setName(""); setOffer(""); setProduct(""); }} style={{ marginTop: 12, background: "none", border: "none", color: C.muted, textDecoration: "underline", padding: 0 }}>Mai adaugă pe cineva</button>
        </section>
      )}

      <section style={{ marginTop: 16, background: C.panel, borderRadius: 16, padding: 16 }}>
        <div style={{ color: C.muted, fontSize: 14 }}>Au intrat azi în Club: <b style={{ color: C.ink }}>{members.length}</b> <span style={{ color: C.red }}>simulat</span></div>
        {[...members].reverse().slice(0, 6).map((m) => (
          <div key={m.id} style={{ borderTop: `1px solid ${C.line}`, padding: "8px 0", fontSize: 14 }}>
            {FLAG[m.country]} <b>{m.name}</b> · {m.kind === "brand" ? `brand de ${m.role}` : m.role}
            <div style={{ color: C.muted, fontSize: 13 }}>{m.fits}</div>
          </div>
        ))}
      </section>
      <a href="/app" style={{ display: "block", textAlign: "center", color: "#A49FB3", fontSize: 13, marginTop: 18, textDecoration: "underline" }}>Tot ecosistemul, în aplicația FAIMA</a>
    </main>
  );
}
