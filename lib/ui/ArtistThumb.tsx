"use client";
// Imaginea unui artist Global real în Radar: miniatura oficială a videoclipului lui, de pe YouTube (publică, încărcată direct).
// Doar în Radar / casa de discuri (BRAIN.md: artiștii reali apar doar aici). Fără internet, dispare curat.
import { useState } from "react";

export function ArtistThumb({ src, alt, width = 96, radius = 12 }: { src?: string; alt: string; width?: number; radius?: number }) {
  const [ok, setOk] = useState(true);
  if (!src || !ok) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} width={width} height={Math.round((width * 9) / 16)} loading="lazy" referrerPolicy="no-referrer" onError={() => setOk(false)}
      style={{ width, height: Math.round((width * 9) / 16), objectFit: "cover", borderRadius: radius, display: "block", background: "#2E2A3A" }} />
  );
}
