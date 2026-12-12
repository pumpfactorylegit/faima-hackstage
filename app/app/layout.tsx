import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppShell } from "@/components/app/AppShell";
import "@/components/app/app.css";

export const metadata: Metadata = { title: "FAIMA", description: "Cât valorează un „da”? Brandul trimite oferta, artistul alege, iar aprobarea ține de o versiune." };

// Fonturile principale se încarcă din prima, din fișierele locale.
const PRELOAD = ["anton-400-latin", "anton-400-latin-ext", "figtree-400-800-latin", "figtree-400-800-latin-ext"];

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {PRELOAD.map((f) => (
        <link key={f} rel="preload" href={`/stage/fonts/${f}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
      ))}
      <AppShell>{children}</AppShell>
    </>
  );
}
