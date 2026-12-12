import Link from "next/link";

const screens = [
  { href: "/brand", title: "Consola brandului", note: "Echipa propusă, condițiile, bugetul, aprobările, releul, Radarul" },
  { href: "/artist", title: "Telefonul talentului", note: "Brief-ul și pitch-ul, live pe ecranul brandului" },
];

export default function Home() {
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "48px 16px", fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ fontSize: 40, margin: 0 }}>FAIMA</h1>
      <p style={{ color: "#666" }}>Un brief. Mai multe lumi. Un final construit împreună.</p>
      <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 12 }}>
        {screens.map((s) => (
          <li key={s.href} style={{ border: "1px solid #ddd", borderRadius: 10, padding: 16 }}>
            <Link href={s.href} style={{ fontWeight: 600 }}>{s.title}</Link>
            <div style={{ color: "#666", fontSize: 14 }}>{s.note}</div>
          </li>
        ))}
      </ul>
      <p style={{ color: "#888", fontSize: 13 }}>Ecranele de scenă (/stage/...) vin de pe laptopul B. Brandul, talentele și fanii din demo sunt fictivi. Radarul folosește date publice reale.</p>
    </main>
  );
}
