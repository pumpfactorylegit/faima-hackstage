import type { State } from "./session";

export type Award = State["gala"]["awards"][number];
export type Cue = { key: string; step: number; serial: number };
export function stageKey(s: State) {
  return [s.brand.id, s.rev, s.duel?.startedAt ?? s.activity[0]?.at ?? "start"].join("/");
}
