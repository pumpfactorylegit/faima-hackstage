// Ordinea ecranelor de scenă în demo. Săgețile sar peste ecranele care nu sunt gata.
// `keys` sunt tastele de demo ale fiecărui ecran, afișate cu tasta H.
export interface StageScreen {
  href: string;
  label: string;
  ready: boolean;
  keys?: [string, string][];
}

export const SCREENS: StageScreen[] = [
  {
    href: "/stage/bridge",
    label: "Podul de azi",
    ready: true,
    keys: [
      ["1", "+3 contribuții România → Italia"],
      ["2", "+3 contribuții Italia → România"],
      ["R", "resetează demo-ul"],
    ],
  },
  { href: "/stage/intro", label: "Începutul", ready: true },
  { href: "/stage/brief", label: "Brief-ul și echipa", ready: true, keys: [["R", "resetează demo-ul"]] },
  {
    href: "/stage/offer",
    label: "Oferta",
    ready: true,
    keys: [
      ["O", "brandul trimite oferta fiecărui talent"],
      ["X", "un artist refuză (ceilalți acceptă) și intră înlocuitorul"],
      ["Y", "toți cei cu oferta deschisă acceptă"],
      ["R", "resetează demo-ul"],
    ],
  },
  {
    href: "/stage/pitch",
    label: "Pitch-urile",
    ready: true,
    keys: [
      ["A", "acceptă cel mai nou pitch trimis"],
      ["M", "cere modificări"],
      ["D", "pitch de rezervă, dacă telefonul nu merge"],
      ["B", "cere brief-urile în română și italiană"],
      ["R", "resetează demo-ul"],
    ],
  },
  {
    href: "/stage/relay/nova-1",
    label: "Releul",
    ready: true,
    keys: [
      ["1", "+3 contribuții România → Italia"],
      ["2", "+3 contribuții Italia → România"],
      ["3", "o contribuție încrucișată acceptată"],
      ["4", "o contribuție cu link greșit, respinsă"],
      ["R", "resetează demo-ul"],
    ],
  },
  { href: "/stage/result/nova-1", label: "Rezultatul", ready: true },
  { href: "/stage/radar", label: "Radarul", ready: true },
  {
    href: "/stage/bursa",
    label: "Bursa",
    ready: true,
    keys: [
      ["F", "încheie lansarea: Radarul propune continuarea"],
      ["N", "mută propunerea la starea următoare"],
      ["R", "resetează demo-ul"],
    ],
  },
  { href: "/stage/loop", label: "Ecosistemul", ready: true },
  { href: "/stage/gala", label: "Gala", ready: true },
];

export const READY_SCREENS = SCREENS.filter((s) => s.ready);

/** Tastele care merg pe orice ecran de scenă. */
export const GLOBAL_KEYS: [string, string][] = [
  ["→  PageDown", "ecranul următor"],
  ["←  PageUp", "ecranul anterior"],
  ["Home", "pregătește demo-ul de la zero și mergi la primul ecran"],
  ["End", "ultimul ecran"],
  ["H", "arată sau ascunde această listă"],
];
