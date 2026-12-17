"use client";

import { useEffect, useRef } from "react";

const SPACING = 28; // must match the dot grid in globals.css
const LIFE = 600; // ms a ripple lives
const SPEED = 200; // px/s the ring expands (max reach ~120px)
const BAND = 14; // px thickness of the lit ring

/**
 * Draws one expanding ring of accent dots over the CSS dot grid on each click,
 * snapped to the same 28px lattice and centred on the clicked dot. Canvas is
 * cleared and the loop stops when no ripple is alive.
 */
export function DotRipple() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    let dpr = 1;
    let vw = 1;
    let vh = 1;
    // Size to the canvas' own CSS box, not window.innerWidth: the fixed layer
    // excludes the scrollbar gutter, so using the window width would scale the
    // drawn dots and knock them off the CSS lattice.
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      vw = cv.clientWidth || window.innerWidth;
      vh = cv.clientHeight || window.innerHeight;
      cv.width = Math.round(vw * dpr);
      cv.height = Math.round(vh * dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    type Ripple = { x: number; y: number; t: number; rgb: string; power: number };
    const ripples: Ripple[] = [];
    const started = performance.now();
    let raf = 0;

    const accentRgb = () => {
      const v = getComputedStyle(document.documentElement)
        .getPropertyValue("--accent")
        .trim();
      // #rrggbb -> "r,g,b" (the site only ever sets hex accents).
      const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(v);
      return m ? `${parseInt(m[1], 16)},${parseInt(m[2], 16)},${parseInt(m[3], 16)}` : "45,212,191";
    };

    const draw = (now: number) => {
      raf = 0;
      while (ripples.length && now - ripples[0].t > LIFE) ripples.shift();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);
      if (!ripples.length) return;

      // Match the CSS layer's drift: one tile per 44s along both axes.
      const p = ((now - started) / 44000) % 1;
      const ox = (((-SPACING * p) % SPACING) + SPACING) % SPACING;

      for (const r of ripples) {
        const age = (now - r.t) / 1000;
        const radius = age * SPEED;
        const fade = Math.max(0, 1 - age * (1000 / LIFE)) * r.power;
        if (fade <= 0) continue;
        const lo = Math.max(0, Math.floor((r.x - radius - BAND - ox) / SPACING));
        const hi = Math.ceil((r.x + radius + BAND - ox) / SPACING);
        const loY = Math.max(0, Math.floor((r.y - radius - BAND - ox) / SPACING));
        const hiY = Math.ceil((r.y + radius + BAND - ox) / SPACING);
        for (let i = lo; i <= hi; i++) {
          const x = ox + 1 + i * SPACING;
          for (let j = loY; j <= hiY; j++) {
            const y = ox + 1 + j * SPACING;
            const d = Math.hypot(x - r.x, y - r.y);
            const band = 1 - Math.abs(d - radius) / BAND;
            if (band <= 0) continue;
            const a = band * fade * 0.8;
            ctx.fillStyle = `rgba(${r.rgb},${a.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, 1.2 + band * 1.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };

    // Snap the ripple origin to the nearest dot so the first dots to light up
    // sit exactly under the click.
    const spawn = (cx: number, cy: number, power: number) => {
      const p = ((performance.now() - started) / 44000) % 1;
      const ox = (((-SPACING * p) % SPACING) + SPACING) % SPACING;
      const x = ox + 1 + Math.round((cx - ox - 1) / SPACING) * SPACING;
      const y = ox + 1 + Math.round((cy - ox - 1) / SPACING) * SPACING;
      ripples.push({ x, y, t: performance.now(), rgb: accentRgb(), power });
      if (ripples.length > 4) ripples.shift();
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const onDown = (e: PointerEvent) => spawn(e.clientX, e.clientY, 1.4);
    window.addEventListener("pointerdown", onDown, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[-2] h-full w-full"
    />
  );
}
