import { getState, stateEpoch } from "@/lib/store";
import { getBrandApp } from "@/lib/brandApp";
import { getArtistApps } from "@/lib/artistApp";
import { EPILOGUE } from "@/lib/epilogue";
import { DEMO_BRAND, DEMO_BRAND_PROFILE, DEMO_CAST, DEMO_LABEL, duel, DEMO_STEPS, runStep, seasonView } from "@/lib/demo";

// Motorul demo-ului din /app (modul demo cu prezentarea pe ecran). Pasul curent stă pe server, ca brandul (laptopul)
// și telefonul artistului să meargă sincron. Vezi lib/demo.ts pentru pași, texte și acțiuni.
type G = typeof globalThis & { __faimaDemoStep?: number; __faimaDemoDone?: number; __faimaDemoEpoch?: string };
const g = globalThis as G;

/** Distribuția reală: numele + poza oficială a clipului (din Radar) + cifra observată. Fără nicio sumă pe artist. */
function cast() {
  const entries = getState().radar?.entries ?? [];
  return Object.fromEntries(Object.entries(DEMO_CAST).map(([id, c]) => {
    const e = entries.find((x) => x.artist === c.name);
    return [id, { ...c, thumbnail: e?.thumbnail ?? null, video: e?.title ?? null, viewsPerHour: e?.viewsPerHour ?? null }];
  }));
}

/** Tot ce desenează /app/demo și telefonul artistului, pentru pasul `current`. */
async function payload(current: number) {
  const c = cast();
  return { steps: DEMO_STEPS, current, brand: DEMO_BRAND, brandProfile: DEMO_BRAND_PROFILE, brandApp: await getBrandApp(), artistApps: await getArtistApps(c), cast: c, duel: duel(c), season: seasonView(c, current), epilogue: EPILOGUE, label: DEMO_LABEL };
}

/** Dacă starea a fost resetată din altă parte (/api/reset, /operator), demo-ul o ia și el de la pasul 0: pașii se refac la „Următorul”. */
function syncEpoch() {
  if (g.__faimaDemoEpoch !== stateEpoch()) {
    g.__faimaDemoEpoch = stateEpoch();
    g.__faimaDemoStep = 0;
    g.__faimaDemoDone = 0;
  }
}

export async function GET() {
  syncEpoch();
  return Response.json(await payload(g.__faimaDemoStep ?? 0));
}

export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as { to?: number; reset?: boolean };
  const origin = new URL(req.url).origin;
  const post = async (path: string, body?: unknown) => {
    const r = await fetch(origin + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body ?? {}) });
    return { status: r.status, data: await r.json().catch(() => null) };
  };
  if (b.reset) {
    await post("/api/demo/prepare");
    await Promise.all([getBrandApp(true), getArtistApps(cast(), true)]); // AI-ul creează din nou aplicațiile brandului și ale artiștilor (sau reguli)
    g.__faimaDemoEpoch = stateEpoch();
    g.__faimaDemoStep = 0;
    g.__faimaDemoDone = 0;
    return Response.json(await payload(0));
  }
  syncEpoch();
  const to = typeof b.to === "number" ? Math.max(0, Math.min(DEMO_STEPS.length - 1, b.to)) : (g.__faimaDemoStep ?? 0) + 1;
  const target = Math.min(DEMO_STEPS.length - 1, to);
  // Înainte: face, în ordine, acțiunile pașilor încă nefăcuți de la ultimul reset (o singură dată fiecare).
  // Înapoi și apoi iar înainte: doar se arată, starea nu se mai schimbă (problema 2 din verificarea Astrei, 17:42).
  const done = Math.max(g.__faimaDemoDone ?? 0, g.__faimaDemoStep ?? 0);
  if (target > done) {
    for (let i = done + 1; i <= target; i++) await runStep(DEMO_STEPS[i].id, getState(), post);
    g.__faimaDemoDone = target;
  }
  g.__faimaDemoStep = target;
  return Response.json(await payload(target));
}
