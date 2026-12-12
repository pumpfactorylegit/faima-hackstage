// Adresa la care intră telefoanele: dacă laptopul e deschis pe localhost, telefoanele au nevoie de IP-ul din rețea.
import { networkInterfaces } from "node:os";

export function publicOrigin(req: Request): string {
  const url = new URL(req.url);
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? url.host;
  const proto = req.headers.get("x-forwarded-proto") ?? url.protocol.replace(":", "");
  const [name, port] = host.split(":");
  if (name !== "localhost" && name !== "127.0.0.1") return `${proto}://${host}`;
  const lan = Object.values(networkInterfaces()).flat().find((i) => i && i.family === "IPv4" && !i.internal)?.address;
  return `${proto}://${lan ?? name}${port ? `:${port}` : ""}`;
}
