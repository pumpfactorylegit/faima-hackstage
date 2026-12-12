import type { State, Talent } from "./session";
const scenes: Record<string, string> = { mara: "mara", lia: "lia", elia: "elia", vlad: "vlad" };
export function artistScene(id: string) {
  const slot = Array.from(id).reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 4, 0);
  return scenes[id] ?? ["elia", "vlad", "lia", "mara"][slot];
}
export function matches(name: string, query: string) {
  const fold = (v: string) => v.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
  return fold(name).includes(fold(query));
}
export function lookup(s: State, id: string): Talent | undefined {
  const member = s.artists.find((a) => a.id === id);
  if (member) return member;
  const row = s.roster.find((a) => a.id === id);
  if (row?.season) return { ...row, season: row.season, invite: "none" };
}
export function lineup(s: State) {
  if (!s.campaign && s.brand.wishlist.length)
    return s.brand.wishlist.map((id) => lookup(s, id)!).filter(Boolean);
  return s.artists;
}
export function currentOrder(s: State) {
  const start = s.duel?.startedAt;
  return start && s.duel?.winner
    ? s.orders.find((o) => o.at >= start && o.artistId === s.duel?.winner?.id)
    : undefined;
}
