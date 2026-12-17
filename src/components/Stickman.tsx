"use client";

import { useEffect, useRef, useState } from "react";

const LINES = ["hi!", "psst…", "over here!", "nice site!", "click me!", "scroll on ↓"];
const POKE_LINES = ["hey!", "boing!", "haha!", "careful!"];

type Mode = "fall" | "perch" | "walk" | "hop" | "idle";

/**
 * ASCII stickman (head `O`, body `<>`). Falls onto the hero name on load,
 * stands there, then hops around the viewport looking for attention.
 * Position is written straight to the DOM from one rAF loop; React only
 * re-renders for the occasional speech bubble.
 */
export function Stickman() {
  const charRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const pokeRef = useRef<() => void>(() => {});
  const [bubble, setBubble] = useState<string | null>(null);

  useEffect(() => {
    const el = charRef.current;
    const bub = bubbleRef.current;
    if (!el || !bub) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const W = el.offsetWidth;
    const H = el.offsetHeight;
    const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const rand = (lo: number, hi: number) => lo + Math.random() * (hi - lo);

    // Feet position of the top line of the hero name.
    const perch = () => {
      const h1 = document.getElementById("hero-name");
      const r = h1?.getBoundingClientRect();
      if (!h1 || !r) return { x: window.innerWidth / 2, y: 150 };
      const range = document.createRange();
      range.selectNodeContents(h1);
      const line = range.getClientRects()[0] ?? r;
      return { x: line.left + line.width / 2, y: line.top + line.height * 0.16 };
    };

    // If the name is off-screen (reload mid-page, deep link), skip the perch
    // landing and just drop to the floor.
    const startPerch = perch();
    const canPerch =
      startPerch.y > 80 && startPerch.y < window.innerHeight - 100;
    let x = canPerch ? startPerch.x : window.innerWidth / 2;
    let y = reduced ? (canPerch ? startPerch.y : window.innerHeight - 18) : -70;
    let rot = 0;
    let sx = 1;
    let sy = 1;
    let vy = 0;
    let dir = 1;
    let targetX = x;
    let mode: Mode = reduced ? "perch" : "fall";
    let modeStart = performance.now();
    let landAt = -1e9;
    let hop = { x0: 0, y0: 0, x1: 0, y1: 0, T: 1, peak: 0, spin: false };
    let nextLineAt = performance.now() + 3400;
    let lineIx = 0;

    const draw = () => {
      el.style.transform = `translate3d(${x - W / 2}px, ${y - H}px, 0) rotate(${rot}deg) scale(${sx}, ${sy})`;
      bub.style.transform = `translate3d(${x}px, ${y - H - 8}px, 0) translate(-50%, -100%)`;
    };
    el.style.transformOrigin = "50% 100%";
    el.style.opacity = "1";
    draw();

    if (reduced) {
      // Static perch; re-measure once webfonts settle.
      document.fonts?.ready.then(() => {
        const p = perch();
        x = p.x;
        y = p.y;
        draw();
      });
      return;
    }

    let bubbleTimer = 0;
    const say = (text: string, ms = 1700) => {
      setBubble(text);
      window.clearTimeout(bubbleTimer);
      bubbleTimer = window.setTimeout(() => setBubble(null), ms);
    };

    const ground = () => window.innerHeight - 18;
    const vw = () => window.innerWidth;
    const pickX = () => rand(22, vw() - 22);

    const startHop = (tx: number, ty: number, T: number, peak: number, spin = false) => {
      mode = "hop";
      modeStart = performance.now();
      hop = { x0: x, y0: y, x1: clamp(tx, 22, vw() - 22), y1: ty, T, peak, spin };
    };

    const chooseNext = () => {
      const now = performance.now();
      const g = ground();
      const r = Math.random();
      if (r < 0.5) {
        mode = "walk";
        modeStart = now;
        targetX = pickX();
        dir = targetX >= x ? 1 : -1;
        if (Math.abs(targetX - x) < 90) targetX = clamp(x - dir * 150, 22, vw() - 22);
        dir = targetX >= x ? 1 : -1;
        y = g;
      } else if (r < 0.85) {
        const inPlace = Math.random() < 0.4;
        const tx = inPlace ? x : pickX();
        startHop(tx, g, rand(600, 980), rand(48, 130));
      } else {
        mode = "idle";
        modeStart = now;
        y = g;
      }
    };

    pokeRef.current = () => {
      if (mode === "fall") return;
      const onPerch = mode === "perch";
      const ty = onPerch ? y : ground();
      startHop(x, ty, 520, 54);
      say(POKE_LINES[Math.floor(Math.random() * POKE_LINES.length)], 1100);
      nextLineAt = performance.now() + 4500;
    };

    const onResize = () => {
      x = clamp(x, 22, vw() - 22);
    };
    window.addEventListener("resize", onResize);

    let raf = 0;
    let last = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      sx = 1;
      sy = 1;

      if (mode === "fall") {
        const p = canPerch ? perch() : { x: window.innerWidth / 2, y: ground() };
        x = p.x;
        vy += 2600 * dt;
        y += vy * dt;
        sy = 1.08;
        sx = 0.94;
        if (y >= p.y) {
          y = p.y;
          landAt = now;
          if (canPerch) {
            mode = "perch";
            modeStart = now;
            say("hi!", 2000);
            nextLineAt = now + 3600;
          } else {
            chooseNext();
          }
        }
      } else if (mode === "perch") {
        const p = perch();
        x = p.x;
        y = p.y + Math.sin((now - modeStart) / 260) * 1.6;
        rot = Math.sin((now - modeStart) / 420) * 5;
        if (now - modeStart > 2600) {
          // Dismount: a flipping leap down to the floor.
          startHop(pickX(), ground(), 950, 80, true);
        }
      } else if (mode === "hop") {
        const t = clamp((now - modeStart) / hop.T, 0, 1);
        x = lerp(hop.x0, hop.x1, t);
        y = lerp(hop.y0, hop.y1, t) - Math.sin(t * Math.PI) * hop.peak;
        rot = hop.spin ? t * 360 : Math.sin(t * Math.PI) * -8 * dir;
        if (t >= 1) {
          x = hop.x1;
          y = hop.y1;
          rot = 0;
          landAt = now;
          chooseNext();
        }
      } else if (mode === "walk") {
        const g = ground();
        const speed = 95;
        x += dir * speed * dt;
        const phase = (now - modeStart) * 0.011;
        rot = Math.sin(phase) * 8 * dir;
        y = g - Math.abs(Math.sin(phase)) * 4;
        if (dir * (targetX - x) <= 0 || now - modeStart > 6500) {
          x = targetX;
          mode = "idle";
          modeStart = now;
          y = g;
        }
      } else {
        // idle
        y = ground();
        rot = Math.sin((now - modeStart) / 340) * 4;
        if (now - modeStart > 600 && Math.random() < 0.035) chooseNext();
      }

      // Landing squash-and-stretch.
      const lp = (now - landAt) / 260;
      if (lp >= 0 && lp < 1) {
        const s = Math.sin(lp * Math.PI);
        sy = 1 - 0.24 * s;
        sx = 1 + 0.16 * s;
      }

      if (now >= nextLineAt) {
        say(LINES[lineIx++ % LINES.length], 1600);
        nextLineAt = now + rand(4200, 7600);
      }

      draw();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(bubbleTimer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <div
        ref={bubbleRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-30 whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono text-[11px] font-medium text-[var(--foreground)] shadow-sm transition-opacity duration-200 ${
          bubble ? "opacity-100" : "opacity-0"
        }`}
      >
        {bubble}
      </div>
      <div
        ref={charRef}
        aria-hidden="true"
        onClick={() => pokeRef.current()}
        className="fixed left-0 top-0 z-30 cursor-pointer select-none font-mono text-[17px] font-semibold leading-[0.85] tracking-[-0.08em] text-[var(--accent)] will-change-transform"
        style={{ opacity: 0 }}
      >
        <span className="block text-center">O</span>
        <span className="block">&lt;&gt;</span>
      </div>
    </>
  );
}
