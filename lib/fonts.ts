// Fonturile FAIMA (ca în FAIMA-Master): Anton pentru titluri, Figtree pentru text. Fără internet, cad pe fontul sistemului.
// 18:45: fiecare aplicație personalizată are fontul ei (brandul și fiecare artist), din Google Fonts (licență liberă, cu diacritice).
// Fonturile și logourile OFICIALE ale brandurilor și artiștilor nu se folosesc fără kitul de brand dat de ei (licență / marcă).
import { Anton, Bricolage_Grotesque, Figtree, Pacifico, Playfair_Display, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";

export const display = Anton({ weight: "400", subsets: ["latin", "latin-ext"] });
export const body = Figtree({ weight: ["400", "600", "700"], subsets: ["latin", "latin-ext"] });

const brandFont = Plus_Jakarta_Sans({ weight: ["600", "800"], subsets: ["latin", "latin-ext"] });
const solar = Bricolage_Grotesque({ weight: ["700", "800"], subsets: ["latin", "latin-ext"] });
const pop = Pacifico({ weight: "400", subsets: ["latin", "latin-ext"] });
const urban = Space_Grotesk({ weight: ["500", "700"], subsets: ["latin", "latin-ext"] });
const poetic = Playfair_Display({ weight: ["700"], style: ["italic"], subsets: ["latin", "latin-ext"] });

/**
 * Fontul aplicației personalizate: `appFont("brand")` sau `appFont("mara")` (cheia artistului din cast/season/artistApps).
 * Folosire: <h1 style={appFont(artistId)}>…</h1>. Fontul se încarcă doar dacă e folosit pe pagină.
 */
const FONTS: Record<string, { fontFamily: string }> = {
  brand: { fontFamily: brandFont.style.fontFamily },
  mara: { fontFamily: solar.style.fontFamily }, // Alex Velea: solar, dansant
  elia: { fontFamily: pop.style.fontFamily }, // AMI: pop, luminos
  vlad: { fontFamily: urban.style.fontFamily }, // Zodier: urban, live
  lia: { fontFamily: poetic.style.fontFamily }, // Irina Rimes: intim, poetic
};
// Și după numele fontului din aplicația artistului (`app.font`), pentru toți cei 36 de artiști: appFont(app.font).
const BY_NAME: Record<string, { fontFamily: string }> = {
  "Plus Jakarta Sans": FONTS.brand, "Bricolage Grotesque": FONTS.mara, Pacifico: FONTS.elia, "Space Grotesk": FONTS.vlad, "Playfair Display Italic": FONTS.lia,
};
export function appFont(key: string): { fontFamily: string } {
  return FONTS[key] ?? BY_NAME[key] ?? { fontFamily: display.style.fontFamily };
}
