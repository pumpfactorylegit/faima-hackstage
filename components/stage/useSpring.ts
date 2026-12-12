"use client";
import { useEffect, useRef } from "react";

interface SpringOptions {
  /** Cât de repede ajunge la țintă, în secunde. Nu e o durată fixă. */
  response?: number;
  /** 1 = amortizare critică, fără depășire. Sub 1 apare un mic salt. */
  damping?: number;
  /** Sub această distanță față de țintă, arcul se oprește. */
  precision?: number;
  /** Valoarea din care pornește la prima apariție. Fără ea, apare direct la țintă. */
  from?: number;
}

/**
 * Un arc pentru o valoare numerică. Pornește mereu din valoarea și viteza de pe ecran,
 * deci o țintă nouă venită în mijlocul mișcării nu produce niciun salt.
 * Scrie direct în DOM prin `onFrame`, fără să re-randeze React la fiecare cadru.
 */
export function useSpring(target: number, onFrame: (value: number) => void, options: SpringOptions = {}) {
  const { response = 0.55, damping = 1, precision = 0.002, from } = options;
  const sim = useRef({ x: from ?? target, v: 0, raf: 0, last: 0, mounted: from !== undefined });
  const frame = useRef(onFrame);

  useEffect(() => {
    frame.current = onFrame;
  }, [onFrame]);

  useEffect(() => {
    const s = sim.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!s.mounted || still) {
      s.mounted = true;
      s.x = target;
      s.v = 0;
      frame.current(target);
      return;
    }
    const omega = (2 * Math.PI) / response;
    const tick = (now: number) => {
      const dt = Math.min(0.034, (now - s.last) / 1000);
      s.last = now;
      const h = dt / 4;
      for (let i = 0; i < 4; i++) {
        const a = -omega * omega * (s.x - target) - 2 * damping * omega * s.v;
        s.v += a * h;
        s.x += s.v * h;
      }
      if (Math.abs(s.x - target) < precision && Math.abs(s.v) < precision) {
        s.x = target;
        s.v = 0;
        s.raf = 0;
        frame.current(target);
        return;
      }
      frame.current(s.x);
      s.raf = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(s.raf);
    s.last = performance.now();
    s.raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(s.raf);
  }, [target, response, damping, precision]);
}
