import type { ArtistApp } from "@/lib/artistApp";
import type { State, Talent } from "./session";

// The demo cache can still contain only the original cast after a brand change.
const palettes = [
  ["#ff94bf", "#ffd6ea", "#241020", "elia", "Pop", "Un refren scurt, cu ecou din public."],
  ["#8bc8ff", "#71fff2", "#0b1830", "vlad", "Electric", "Un mix live, urmat de versul publicului."],
  ["#c59bff", "#9affea", "#201130", "lia", "Acustic", "O strofă acustică, apoi o pauză pentru public."],
  ["#ffca65", "#8adeff", "#221909", "mara", "Solar", "Un refren de stadion în duet cu fanii."],
] as const;
const scenes: Record<string, number> = {
  mara: 3,
  lia: 2,
  elia: 0,
  vlad: 1,
  "nicole-cherry": 0,
  roxen: 2,
  "killa-fonic": 1,
  "florian-rus": 3,
};
export function styleIndex(id: string) {
  return scenes[id] ?? Array.from(id).reduce((a, c) => a * 31 + c.charCodeAt(0), 0) % 4;
}
export function artistScene(id: string) {
  return palettes[styleIndex(id)]?.[3] ?? "vlad";
}
export function artistApp(id: string, name: string, app?: ArtistApp): ArtistApp {
  if (app && (["mara", "lia", "vlad", "elia"].includes(id) || app.source === "AI live")) return app;
  const [primary, accent, surface, scene, headline, challengeSpin] = palettes[styleIndex(id)] ?? palettes[1];
  return {
    id,
    name,
    theme: { primary, accent, surface, ink: "#fff" },
    font: scene,
    vibe: [headline, "Live"],
    headline: "Sezonul " + headline.toLowerCase(),
    challengeSpin,
    shareCard: { title: name, line: headline, hashtag: "#FAIMA" },
    source: "reguli",
  };
}
export function lookup(s: State, id: string): Talent | undefined {
  const member = s.artists.find((a) => a.id === id);
  if (member) return member;
  const row = s.roster.find((a) => a.id === id);
  if (row?.season) return { ...row, season: row.season, app: artistApp(id, row.name), invite: "none" };
}
export function lineup(s: State) {
  if (s.campaign) return s.artists;
  if (s.brand.wishlist.length) return s.brand.wishlist.map((id) => lookup(s, id)!).filter(Boolean);
  if (s.brand.id !== "beach-please") return s.artists;
  return s.roster
    .filter((a) => !s.artists.some((b) => a.id === b.id))
    .sort((a, b) => (a.viewsPerHour ?? 0) - (b.viewsPerHour ?? 0))
    .slice(0, 4)
    .map((a) => lookup(s, a.id)!)
    .filter(Boolean);
}
export function normalize(s: State) {
  s.artists = s.artists.map((a) => ({ ...a, app: artistApp(a.id, a.name, a.app) }));
  return s;
}
export function currentOrder(s: State) {
  const start = s.duel?.startedAt;
  return start && s.duel?.winner
    ? s.orders.find((o) => o.at >= start && o.artistId === s.duel?.winner?.id)
    : undefined;
}
