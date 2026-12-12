import { useId, type CSSProperties } from "react";
import s from "./Phone.module.css";

const lines = {
  star: "M12 2 15 8.6 22 9.5 17 14.5 18.3 22 12 18.4 5.7 22 7 14.5 2 9.5 9 8.6Z",
  fire: "M11 2c1 5-6 7-6 13a7 7 0 0 0 14 0c0-3-1-5-3-7l-1 4c1-5-1-8-4-10Zm1 12c-1 2-3 3-3 5a3 3 0 0 0 6 0c0-2-2-3-3-5Z",
  sheet: "M5 2h10l4 4v16H5ZM14 2v5h5M9 10h6M9 14h6M9 18h3",
  medal: "M8 14 6 22l6-3 6 3-2-8M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM9.5 9l2 2 3.5-4",
  wave: "M2 10v4m4-8v12m4-15v18m4-13v8m4-11v14m4-9v4",
  check: "m4 12 5 5L20 6",
  crown: "m2 6 5.5 5L12 3l4.5 8L22 6l-2.5 11h-15ZM5 21h14",
};
export function Icon({ name }: { name: keyof typeof lines }) {
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeLinecap="round" strokeLinejoin="round" strokeWidth={name === "check" ? 2.8 : 1.8}>
    <path d={lines[name]} />
  </svg>;
}

export function Sound() {
  return <svg className={s.sound} viewBox="0 0 300 38" preserveAspectRatio="none" aria-hidden="true">
    {[12,22,10,26,34,14,24,12,30,20,36,16,24,34,14].map((h,i) =>
      <rect key={i} x={i*20+2} y={19-h/2} width="16" height={h} rx="3" fill="currentColor"
        fillOpacity={i < 12 ? 1 : .15} stroke={i < 12 ? "none" : "currentColor"} strokeWidth="1.8"
        style={{ animationDelay: 40*i+"ms" }} />)}
  </svg>;
}

const symbols = [
  "M18 10H46V20C46 29 40 36 32 36S18 29 18 20ZM18 14H9C9 26 15 30 22 30M46 14H55C55 26 49 30 42 30",
  "M30 7 14 25H25L21 38 41 18H29ZM44 10 54 21H46L36 33",
  "M32 6 38 18 52 20 42 30 45 42 32 36 19 42 22 30 12 20 26 18Z",
  "M32 39 15 23C4 10 23 0 32 14 41 0 60 10 49 23Z",
];

export function Award({ index }: { index: number }) {
  const id = useId();
  return <svg viewBox="0 0 64 62" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id={id} x2="1" y2=".3">
        <stop stopColor="#d59232" /><stop offset=".34" stopColor="#fff1b1" />
        <stop offset=".66" stopColor="#cd8731" /><stop offset="1" stopColor="#ffdc72" />
      </linearGradient>
    </defs>
    <g stroke={"url(#"+id+")"} strokeWidth="3.3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M32 36V46M24 47H40M20 53H44L46 58H18Z" />
      <path d={symbols[index % symbols.length]} fill="#e2b54a" fillOpacity=".14" />
    </g>
  </svg>;
}

export function Ribbons() {
  return <div className={s.confetti} aria-hidden="true">
    {Array.from({ length: 28 }, (_,i) => <i key={i} style={{
      "--dx": ((i*11)%29 - 14)*3.3+"cqw", "--dy": ((i*17)%19 - 8)*2.1+"cqh",
      animationDelay: (i%6)*.045+"s",
    } as CSSProperties} />)}
  </div>;
}
