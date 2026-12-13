"use client";
import { useEffect } from "react";

// A lock belongs to a visible document. The OS may decline it or revoke it at any time.
export function useDuelScreen(live: boolean) {
  useEffect(() => {
    if (!live || !window.isSecureContext || !navigator.wakeLock?.request) return;
    let active = true;
    let pending = false;
    let lock: WakeLockSentinel | undefined;
    const release = () => {
      const current = lock;
      lock = undefined;
      if (current && !current.released) void current.release().catch(() => {});
    };
    const sync = async () => {
      if (document.hidden) return release();
      if (!active || pending || (lock && !lock.released)) return;
      pending = true;
      try {
        const acquired = await navigator.wakeLock.request("screen");
        if (!active || document.hidden) {
          await acquired.release();
          return;
        }
        lock = acquired;
        acquired.addEventListener("release", () => {
          if (lock === acquired) lock = undefined;
        }, { once: true });
      } catch {
        // Power saving, permissions and HTTP on a hotspot must never interrupt a race.
      } finally {
        pending = false;
      }
    };
    void sync();
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pageshow", sync);
    window.addEventListener("focus", sync);
    window.addEventListener("pagehide", release);
    return () => {
      active = false;
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pageshow", sync);
      window.removeEventListener("focus", sync);
      window.removeEventListener("pagehide", release);
      release();
    };
  }, [live]);
}

// iOS pans the visual viewport with the keyboard. Android may resize the page itself.
export function usePhoneViewport() {
  useEffect(() => {
    const viewport = window.visualViewport;
    const root = document.documentElement;
    let frame = 0;
    let settle = 0;
    const measure = () => {
      const top = viewport?.offsetTop ?? 0;
      const height = viewport?.height ?? window.innerHeight;
      const inset = Math.max(0, window.innerHeight - height - top);
      root.style.setProperty("--fb-visible", height + "px");
      root.style.setProperty("--fb-bottom", inset + "px");
    };
    const align = () => {
      measure();
      const field = document.activeElement;
      if (!(field instanceof HTMLTextAreaElement || field instanceof HTMLInputElement)) return;
      if (!field.closest(".fb") || field.closest(".handset") || (viewport && viewport.scale > 1.05)) return;
      const dialog = field.closest("dialog");
      const action = field.closest(".stack")?.querySelector(".editAction");
      const top = dialog ? dialog.getBoundingClientRect().top : viewport?.offsetTop ?? 0;
      const height = dialog?.clientHeight ?? viewport?.height ?? window.innerHeight;
      const header = dialog ? 0 : field.closest(".phone")?.querySelector(".top")?.clientHeight ?? 0;
      const box = field.getBoundingClientRect();
      const clearance = (action?.clientHeight ?? 0) + 22;
      const upper = top + Math.min(header, Math.max(0, height - clearance - box.height)) + 8;
      const lower = top + height - clearance;
      const delta = box.top < upper ? box.top - upper : Math.max(0, Math.min(box.top - upper, box.bottom - lower));
      if (Math.abs(delta) > 1) (dialog ?? window).scrollBy({ top: delta, behavior: "instant" });
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(align);
      window.clearTimeout(settle);
      settle = window.setTimeout(align, 330);
    };
    measure();
    document.addEventListener("focusin", schedule);
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    viewport?.addEventListener("resize", schedule);
    viewport?.addEventListener("scroll", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      document.removeEventListener("focusin", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
      viewport?.removeEventListener("resize", schedule);
      viewport?.removeEventListener("scroll", measure);
      root.style.removeProperty("--fb-visible");
      root.style.removeProperty("--fb-bottom");
    };
  }, []);
}
