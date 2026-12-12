import { getLaunch, getState, saveLaunch } from "@/lib/store";
import { sendInvites } from "@/lib/invites";

// Brandul trimite oferta către fiecare talent din echipă (versiunea curentă).
export async function POST(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const launch = getLaunch(id);
  if (!launch) return Response.json({ error: "Lansarea nu există." }, { status: 404 });
  return Response.json(saveLaunch(sendInvites(launch, getState().talents)));
}
