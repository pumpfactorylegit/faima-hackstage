import { getState } from "@/lib/store";
import { moneySummary } from "@/lib/money";

// Banii (FAIMA-Master): unde merg banii fiecărei lansări, venitul FAIMA (brut) separat de bugetele administrate,
// brandurile care revin (abonamentul la Club). Toate sumele sunt exemple.
export async function GET() {
  return Response.json(moneySummary(getState()));
}
