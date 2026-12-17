"use client";

import { useEffect } from "react";

/**
 * Wheel smoothing: interpolate the page toward the accumulated wheel delta
 * instead of jumping. Native scrolling stays in charge of touch, keyboard,
 * anchors, the scrollbar and any nested scroll container.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");
    if (reduce.matches || !fine.matches) return;

    let target = window.scrollY;
    let current = target;
    let raf = 0;
    let running = false;
    let last = 0;

    const maxTop = () => document.documentElement.scrollHeight - window.innerHeight;

    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 48) : 16.7;
      last = now;
      // Exponential ease toward the target, frame-rate independent.
      current += (target - current) * (1 - Math.pow(0.88, dt / 16.7));
      if (Math.abs(target - current) < 0.5) {
        current = target;
        running = false;
        last = 0;
        window.scrollTo({ top: current, behavior: "instant" });
        return;
      }
      window.scrollTo({ top: current, behavior: "instant" });
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(tick);
    };

    // Leave anything that scrolls on its own (gallery, code blocks, dropdowns) alone.
    const nested = (node: Element | null) => {
      for (let el = node; el && el !== document.body; el = el.parentElement) {
        const overflowY = getComputedStyle(el).overflowY;
        if ((overflowY === "auto" || overflowY === "scroll") && el.scrollHeight > el.clientHeight) {
          return true;
        }
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.deltaMode !== 0) return;
      if (document.body.style.overflow === "hidden") return;
      if (e.target instanceof Element && nested(e.target)) return;
      e.preventDefault();
      if (!running) {
        current = target = window.scrollY;
      }
      target = Math.min(Math.max(target + e.deltaY, 0), maxTop());
      start();
    };

    const onScroll = () => {
      if (!running) target = current = window.scrollY;
    };

    // Keyboard, scrollbar, resize and the browser's own anchor scrolling win.
    const stop = () => {
      cancelAnimationFrame(raf);
      running = false;
      last = 0;
      target = current = window.scrollY;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", stop);
    window.addEventListener("resize", stop);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", stop);
      window.removeEventListener("resize", stop);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
