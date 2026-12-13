import { view } from "@/lib/beta";
import { publicOrigin } from "@/lib/betaOrigin";
import { stageKey, type Cue } from "@/components/beta/ceremony";

// Only the stage cursor is shared. The season and winners always come from the engine.
let cursor: Cue = { key: "", step: -1, serial: 0 };
function reply(status = 200) {
  return Response.json(cursor, { status, headers: { "Cache-Control": "no-store" } });
}
export async function GET() { return reply(); }
export async function POST(request: Request) {
  const cmd = await request.json().catch(() => null);
  const s = await view(publicOrigin(request));
  const key = stageKey(s);
  if (cmd?.reset && cmd.rev === s.rev && cmd.phase === s.phase && s.phase === "inscriere" && !s.history.length) {
    cursor = { key: "", step: -1, serial: cursor.serial + 1 };
    return reply();
  }
  const last = 2 * s.gala.awards.length;
  if (cmd?.key !== key || s.duel?.status === "live" || cmd.serial !== (cursor.key === key ? cursor.serial : 0)) return reply(409);
  if (!Number.isInteger(cmd.step) || cmd.step < -1 || cmd.step > last) return reply(400);
  cursor = { key, step: cmd.step, serial: cursor.serial + 1 };
  return reply();
}
