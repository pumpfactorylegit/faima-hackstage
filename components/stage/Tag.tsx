import type { ReactNode } from "react";
import type { Provenance } from "@/lib/types";

export type TagKind = Provenance | "exemplu" | "fictiv" | "propunere";

/** Eticheta de proveniență. Regula FAIMA: nicio cifră pe ecran fără ea. */
export function Tag({ kind, children }: { kind: TagKind; children?: ReactNode }) {
  return (
    <span className="st-tag" data-kind={kind}>
      {children ?? kind}
    </span>
  );
}
