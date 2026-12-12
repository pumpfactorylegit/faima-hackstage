import { getState } from "@/lib/store";

// Starea curentă prin POST (folosită de motorul demo-ului între doi pași, fără cache).
export async function POST() {
  return Response.json(getState());
}
