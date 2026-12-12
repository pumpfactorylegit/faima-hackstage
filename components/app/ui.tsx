// Piesele comune ale aplicației /app. Ecranele lui A (/app/label, /app/fan) le pot folosi la fel:
// import { Tag, Stamp, Version } from "@/components/app/ui";
import type { ReactNode } from "react";

export type TagKind = "observat" | "estimat" | "simulat" | "exemplu" | "fictiv" | "AI live" | "reguli" | "exemplu pregătit" | "propunere";

/** Eticheta unei cifre sau a unui text: de unde vine. Nicio cifră fără ea. */
export function Tag({ kind, children }: { kind: TagKind; children?: ReactNode }) {
  return (
    <span className="fa-tag" data-kind={kind}>
      {children ?? kind}
    </span>
  );
}

/** Ștampila. Se joacă din nou la fiecare `key` nou (de exemplu key={status}). */
export function Stamp({ children, tone = "ok", size }: { children: ReactNode; tone?: "ok" | "no" | "wait" | "gold" | "ink"; size?: "big" }) {
  return (
    <span className="fa-stamp" data-tone={tone} data-size={size}>
      {children}
    </span>
  );
}

/** Versiunea ofertei. Chip-ul se întoarce când versiunea se schimbă. */
export function Version({ version }: { version: number }) {
  return (
    <span className="fa-version">
      <span key={version}>versiunea {version}</span>
    </span>
  );
}
