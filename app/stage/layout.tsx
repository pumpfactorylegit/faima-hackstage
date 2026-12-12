import type { Metadata } from "next";
import type { ReactNode } from "react";
import { StageFrame } from "@/components/stage/StageFrame";
import "./stage.css";

export const metadata: Metadata = { title: "FAIMA · scena" };

// Fonturile principale se încarcă din prima, ca titlurile să nu clipească pe proiector.
const PRELOAD = ["anton-400-latin", "anton-400-latin-ext", "figtree-400-800-latin", "figtree-400-800-latin-ext"];

export default function StageLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {PRELOAD.map((f) => (
        <link key={f} rel="preload" href={`/stage/fonts/${f}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
      ))}
      <StageFrame>{children}</StageFrame>
    </>
  );
}
