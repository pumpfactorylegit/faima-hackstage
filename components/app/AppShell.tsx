"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AppDataProvider, useApp } from "./AppData";

const ROLES = [
  { href: "/app/brand", label: "Brand" },
  { href: "/app/artist", label: "Artist" },
  { href: "/app/label", label: "Casa de discuri" },
  { href: "/app/fan", label: "Fan" },
];

function Day() {
  const { state } = useApp();
  return <span className="fa-day">{state ? `Ziua ${state.season.day} din ${state.season.total}` : " "}</span>;
}

/** Scheletul aplicației: antetul FAIMA, ziua din sezon și navigarea pe roluri. */
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const demo = pathname.startsWith("/app/demo");
  return (
    <AppDataProvider>
      <div className="fa" data-demo={demo}>
        <header className="fa-top">
          <div className="fa-top-in">
            <Link href="/app" className="fa-logo" aria-label="FAIMA, pagina de start">
              FAIMA<i>.</i>
            </Link>
            <Day />
            <nav className="fa-nav" aria-label="Roluri">
              {ROLES.map((r) => (
                <Link key={r.href} href={r.href} aria-current={pathname === r.href || pathname.startsWith(`${r.href}/`) ? "page" : undefined}>
                  {r.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="fa-main">{children}</main>
      </div>
    </AppDataProvider>
  );
}
