import QRCode from "qrcode";
import { publicOrigin } from "@/lib/betaOrigin";
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-z0-9-]+$/.test(id)) return new Response(null, { status: 400 });
  const target = publicOrigin(req) + "/beta/artist/" + id;
  const svg = await QRCode.toString(target, { type: "svg", margin: 2, errorCorrectionLevel: "M" });
  return new Response(svg, {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "no-store", "X-FAIMA-URL": target },
  });
}
