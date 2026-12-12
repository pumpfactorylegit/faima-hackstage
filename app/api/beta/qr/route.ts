import QRCode from "qrcode";
import { publicOrigin } from "@/lib/betaOrigin";

// GET /api/beta/qr?for=fan|brand|artist|duel|label: codul QR (SVG) al ecranului, pentru telefoane.
const PATHS: Record<string, string> = { fan: "/beta/fan", brand: "/beta/brand", artist: "/beta/artist/mara", duel: "/beta/duel", label: "/beta/label" };

export async function GET(req: Request) {
  const what = new URL(req.url).searchParams.get("for") ?? "fan";
  const target = `${publicOrigin(req)}${PATHS[what] ?? PATHS.fan}`;
  const svg = await QRCode.toString(target, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#000000", light: "#ffffff" } });
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml", "Cache-Control": "no-store", "X-FAIMA-URL": target } });
}
