import os from "node:os";

// Adresa la care intră telefoanele (hotspot / Wi-Fi): IP-ul laptopului din rețeaua locală + portul serverului.
export async function GET(req: Request) {
  const host = req.headers.get("host") ?? "localhost:3000";
  const port = host.includes(":") ? host.split(":").pop() : "80";
  const ips: string[] = [];
  for (const [name, list] of Object.entries(os.networkInterfaces())) {
    for (const a of list ?? []) {
      if (a.family !== "IPv4" || a.internal) continue;
      // Wi-Fi și hotspot întâi (en0 pe Mac), restul după.
      if (name === "en0") ips.unshift(a.address);
      else ips.push(a.address);
    }
  }
  const urls = ips.map((ip) => `http://${ip}${port === "80" ? "" : `:${port}`}/fan`);
  return Response.json({ urls, local: `http://${host}/fan` });
}
