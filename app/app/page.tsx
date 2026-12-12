"use client";
// /app: alegi rolul. Povestea aplicației, într-o frază, și cele patru intrări.
import Link from "next/link";
import { useApp } from "@/components/app/AppData";
import { Tag } from "@/components/app/ui";
import { fmt } from "@/lib/logic";

const ROLES = [
  { href: "/app/brand", name: "Brand", what: "Trimiți oferta, vezi cine acceptă și aprobi o versiune anume.", go: "Deschide campania" },
  { href: "/app/artist", name: "Artist", what: "Primești oferta. Tu alegi ce accepți, apoi trimiți ideea ta.", go: "Vezi oferta" },
  { href: "/app/label", name: "Casa de discuri", what: "Vezi ce artiști au ritm acum, pe date publice reale.", go: "Deschide Radarul" },
  { href: "/app/fan", name: "Fan", what: "Continui materialul unui artist și miști bara. Nu plătești nimic.", go: "Intră ca fan" },
];

export default function AppHome() {
  const { state } = useApp();
  const launch = state?.launches[0];
  const brand = state?.brands.find((b) => b.id === launch?.brandId);

  return (
    <div className="fa-home">
      <section>
        <h1 className="fa-h1">Cât valorează un „da”?</h1>
        <p className="fa-lede">
          „Da, puteți posta piesa mea” nu înseamnă și reclamă plătită. În FAIMA, managerul campaniei vede <b>cine a acceptat</b>, <b>ce drepturi cere brandul</b> și <b>dacă oferta încape în buget</b>.
        </p>
      </section>

      <nav className="fa-roles" aria-label="Alege rolul">
        {ROLES.map((r) => (
          <Link key={r.href} href={r.href} className="fa-role">
            <b>{r.name}</b>
            <span>{r.what}</span>
            <em>{r.go} →</em>
          </Link>
        ))}
      </nav>

      <p className="fa-note">
        <Link href="/app/demo" className="fa-btn">
          Demo-ul de 3 minute →
        </Link>
      </p>

      {launch && (
        <p className="fa-today">
          <span>
            Campania de azi: <b>{launch.title}</b>
          </span>
          <span>
            {brand?.name ?? "brand"}, {brand?.product ?? "produs"} <Tag kind="fictiv">brand fictiv</Tag>
          </span>
          <span>
            versiunea {launch.version} · {fmt(launch.total)} € <Tag kind="exemplu" />
          </span>
        </p>
      )}
    </div>
  );
}
