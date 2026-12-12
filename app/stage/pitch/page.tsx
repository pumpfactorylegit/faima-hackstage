// Ecranul pitch-urilor. Partea de server află adresa la care telefonul găsește aplicația
// (IP-ul laptopului în rețeaua locală sau hotspot), ca s-o arătăm pe proiector.
import os from "node:os";
import { headers } from "next/headers";
import { PitchScreen } from "./PitchScreen";

function lanAddress(): string | null {
  const all = os.networkInterfaces();
  const names = Object.keys(all).sort((a, b) => Number(b.startsWith("en")) - Number(a.startsWith("en")) || a.localeCompare(b));
  for (const name of names) {
    for (const i of all[name] ?? []) if (i.family === "IPv4" && !i.internal) return i.address;
  }
  return null;
}

export default async function PitchPage() {
  const host = (await headers()).get("host") ?? "";
  const [, name = host, port = ""] = host.match(/^(.*?)(?::(\d+))?$/) ?? [];
  const local = ["localhost", "127.0.0.1", "0.0.0.0", "[::1]"].includes(name);
  const ip = local ? lanAddress() : null;
  return <PitchScreen phoneHost={ip ? `${ip}${port ? `:${port}` : ""}` : host} />;
}
