import { body, display } from "@/lib/fonts";
import { Session } from "@/components/beta/session";
import "./beta.css";
import "./r2.css";
import "./r3.css";
import "./multi.css";
import "./brief.css";
import "./finish.css";
import "./studio.css";
import "./phones.css";
import "./artist-alfa.css";
import "./gala.css";
import "./projector.css";
import type { Viewport } from "next";
import type { CSSProperties } from "react";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

export const metadata = {
  title: "FAIMA · Live",
  description: "Campionatul artiștilor. Branduri, artiști și dueluri pe TikTok, Instagram și YouTube.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="fb" style={{ ...body.style, "--title": display.style.fontFamily } as CSSProperties}>
      <Session>{children}</Session>
    </div>
  );
}
