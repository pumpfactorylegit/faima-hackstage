import { body, display } from "@/lib/fonts";
import { Session } from "@/components/beta/session";
import "./beta.css";
import "./r2.css";
import "./r3.css";
import "./multi.css";
import "./brief.css";
import "./finish.css";
import type { CSSProperties } from "react";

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
