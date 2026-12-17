"use client";

import { useEffect, useRef, useState } from "react";

const LINES = ["hi!", "psst…", "over here!", "nice site!", "click me!", "scroll on ↓"];
const POKE_LINES = ["hey!", "boing!", "haha!", "careful!"];
const DRAG_LINES = ["whoa!", "put me down!", "wheee!", "where are we going?"];
const STARTLE_LINES = ["eek!", "hey!", "over here!", "catch me!"];
const SECTION_LINES: Record<string, string> = {
  top: "back to the top!",
  work: "ooh, check these out!",
  experience: "years of shipping!",
  skills: "full stack, huh?",
  certifications: "so many badges!",
  education: "back to school?",
  contact: "say hi! don't be shy.",
};
const REACT_SECTIONS = ["top", "work", "experience", "skills", "certifications", "education", "contact"];

const THROW_LINES = ["hey!!", "ow!", "not cool!", "rude!"];
const WAKE_LINES = ["that was a good nap!", "huh? i wasn't sleeping!", "morning already?"];

// Nap cycle: roam this long, sleep this long, repeat.
const ROAM_BEFORE_NAP = 30000;
const NAP_MS = 60000;

type Mode = "fall" | "perch" | "walk" | "hop" | "idle" | "drag" | "thrown" | "sleep";
type Emotion = "normal" | "happy" | "angry" | "excited" | "amused" | "sleepy";

const FACES: Record<Emotion, string> = {
  normal: "O",
  happy: "^_^",
  angry: ">:(",
  excited: "*o*",
  amused: "xD",
  sleepy: "-_-",
};

const HEAD_TONE: Record<Emotion, string> = {
  normal: "",
  happy: "",
  angry: "text-red-500 dark:text-red-400",
  excited: "text-amber-500 dark:text-amber-400",
  amused: "",
  sleepy: "opacity-60",
};

/**
 * ASCII stickman (head `O`, body `<>`). Falls onto the hero name on load,
 * stands there, then hops around the viewport looking for attention.
 * Position is written straight to the DOM from one rAF loop; React only
 * re-renders for the occasional speech bubble.
 */
export function Stickman() {
  const charRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const [bubble, setBubble] = useState<string | null>(null);
  const [emotion, setEmotion] = useState<Emotion>("normal");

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
    let vx = 0;
    let spinVel = 0;
    let dir = 1;
    let targetX = x;
    let mode: Mode = reduced ? "perch" : "fall";
    let modeStart = performance.now();
    let landAt = -1e9;
    let hop = { x0: 0, y0: 0, x1: 0, y1: 0, T: 1, peak: 0, spin: false };
    let nextLineAt = performance.now() + 3400;
    let lineIx = 0;
    let awakeSince = performance.now();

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

    // Emotions: `ms` = auto-revert to normal after that long; 0 = hold until changed.
    let emotionTimer = 0;
    let curEmotion: Emotion = "normal";
    const feel = (em: Emotion, ms = 0) => {
      curEmotion = em;
      setEmotion(em);
      window.clearTimeout(emotionTimer);
      if (ms > 0) {
        emotionTimer = window.setTimeout(() => {
          curEmotion = "normal";
          setEmotion("normal");
        }, ms);
      }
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

    const poke = () => {
      if (mode === "fall") return;
      awakeSince = performance.now();
      const onPerch = mode === "perch";
      const ty = onPerch ? y : ground();
      startHop(x, ty, 520, 54);
      feel("amused", 2000);
      say(POKE_LINES[Math.floor(Math.random() * POKE_LINES.length)], 1100);
      nextLineAt = performance.now() + 4500;
    };

    // Nap cycle. While asleep he ignores scroll and chatter; only a click or a
    // drag wakes him (see `onPointerDown`), otherwise he stirs after NAP_MS.
    const goToSleep = (now: number) => {
      mode = "sleep";
      modeStart = now;
      y = ground();
      rot = 0;
      feel("sleepy");
      say("zzz…", NAP_MS);
      nextLineAt = now + NAP_MS + 1500;
    };

    const wake = (text?: string) => {
      const now = performance.now();
      awakeSince = now;
      mode = "idle";
      modeStart = now;
      y = ground();
      feel("happy", 2400);
      if (text) {
        say(text, 1600);
        nextLineAt = now + 4600;
      }
    };

    const onResize = () => {
      x = clamp(x, 22, vw() - 22);
    };
    window.addEventListener("resize", onResize);

    // ── Pointer awareness ──
    const ptr = { x: -9999, y: -9999, t: -1e9 };
    let startleAt = -1e9;
    const onWindowPointerMove = (e: PointerEvent) => {
      ptr.x = e.clientX;
      ptr.y = e.clientY;
      ptr.t = performance.now();
    };
    window.addEventListener("pointermove", onWindowPointerMove, { passive: true });
    window.addEventListener("pointerdown", onWindowPointerMove, { passive: true });

    // ── Section awareness: hop toward the side of the section you scrolled to ──
    const currentSection = () => {
      let id = "top";
      const line = window.innerHeight * 0.45;
      for (const s of REACT_SECTIONS) {
        const node = document.getElementById(s);
        if (node && node.getBoundingClientRect().top <= line) id = s;
      }
      return id;
    };
    let lastSection = currentSection();
    const onScroll = () => {
      const id = currentSection();
      if (id === lastSection) return;
      lastSection = id;
      if (mode === "fall" || mode === "drag" || mode === "thrown" || mode === "sleep") return;
      const now = performance.now();
      const ix = REACT_SECTIONS.indexOf(id);
      const side = ix % 2 === 0 ? rand(60, 150) : vw() - rand(60, 150);
      if (mode === "perch") {
        startHop(x, y, 620, 46);
      } else {
        startHop(side, ground(), 760, 120);
      }
      feel("excited", 2200);
      say(SECTION_LINES[id] ?? id, 2200);
      nextLineAt = now + 5000;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // ── Drag & throw ──
    let grab = { dx: 0, dy: 0, lx: 0, ly: 0, lt: 0, pvx: 0, pvy: 0, moved: 0, wasPerch: false, id: -1 };
    let jumped = false;

    const onPointerDown = (e: PointerEvent) => {
      if (mode === "fall" || e.button !== 0) return;
      // Only a click or drag gets him out of a nap.
      if (mode === "sleep") wake();
      jumped = false;
      grab = {
        dx: x - e.clientX,
        dy: y - e.clientY,
        lx: e.clientX,
        ly: e.clientY,
        lt: performance.now(),
        pvx: 0,
        pvy: 0,
        moved: 0,
        wasPerch: mode === "perch",
        id: e.pointerId,
      };
      try {
        el.setPointerCapture(e.pointerId);
      } catch {
        // Older browsers: window-level move/up listeners still track the drag.
      }
      mode = "drag";
      vx = 0;
      vy = 0;
      spinVel = 0;
      feel("excited");
      say(DRAG_LINES[Math.floor(Math.random() * DRAG_LINES.length)], 1400);
      nextLineAt = performance.now() + 4500;
      e.preventDefault();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (mode !== "drag" || e.pointerId !== grab.id) return;
      e.preventDefault();
      const now = performance.now();
      const dt = Math.max(8, now - grab.lt) / 1000;
      const mx = e.clientX - grab.lx;
      const my = e.clientY - grab.ly;
      grab.moved += Math.abs(mx) + Math.abs(my);
      // Smoothed release velocity.
      grab.pvx = grab.pvx * 0.55 + (mx / dt) * 0.45;
      grab.pvy = grab.pvy * 0.55 + (my / dt) * 0.45;
      grab.lx = e.clientX;
      grab.ly = e.clientY;
      grab.lt = now;
      x = clamp(e.clientX + grab.dx, 12, vw() - 12);
      y = clamp(e.clientY + grab.dy, H + 6, window.innerHeight - 4);
    };

    const endDrag = (e: PointerEvent, cancelled: boolean) => {
      if (mode !== "drag" || e.pointerId !== grab.id) return;
      grab.id = -1;
      awakeSince = performance.now();
      if (jumped) {
        jumped = false;
        return;
      }
      if (grab.moved < 8 && !cancelled) {
        // It was a tap, not a drag.
        if (grab.wasPerch) {
          mode = "perch";
          modeStart = performance.now();
        } else {
          y = ground();
        }
        poke();
        return;
      }
      const speed = Math.hypot(grab.pvx, grab.pvy);
      const k = speed > 2400 ? 2400 / speed : 1;
      vx = grab.pvx * k;
      vy = grab.pvy * k;
      spinVel = clamp(vx * 0.55, -900, 900);
      mode = "thrown";
      modeStart = performance.now();
      if (cancelled) {
        vx *= 0.2;
        vy *= 0.2;
      } else {
        feel("angry", 4200);
        say(THROW_LINES[Math.floor(Math.random() * THROW_LINES.length)], 1600);
        nextLineAt = performance.now() + 5200;
      }
    };
    const onPointerUp = (e: PointerEvent) => endDrag(e, false);
    const onPointerCancel = (e: PointerEvent) => endDrag(e, true);

    const onJumpKey = (e: KeyboardEvent) => {
      if (mode !== "drag" || e.key !== " ") return;
      jumped = true;
      mode = "thrown";
      modeStart = performance.now();
      vx = rand(-160, 160);
      vy = -rand(900, 1150);
      spinVel = rand(-360, 360);
      feel("excited", 1600);
      e.preventDefault();
    };

    el.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerCancel);
    window.addEventListener("keydown", onJumpKey);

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
            feel("happy", 2600);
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
      } else if (mode === "drag") {
        grab.pvx *= Math.exp(-7 * dt);
        grab.pvy *= Math.exp(-7 * dt);
        rot = clamp(-grab.pvx * 0.022, -26, 26);
        sy = 0.96;
        sx = 1.04;
      } else if (mode === "thrown") {
        const g = ground();
        vy += 2400 * dt;
        x += vx * dt;
        y += vy * dt;
        rot += spinVel * dt;
        spinVel *= Math.exp(-0.5 * dt);
        if (x < 12) {
          x = 12;
          vx = Math.abs(vx) * 0.6;
          spinVel = Math.abs(spinVel) * 0.6;
        } else if (x > vw() - 12) {
          x = vw() - 12;
          vx = -Math.abs(vx) * 0.6;
          spinVel = -Math.abs(spinVel) * 0.6;
        }
        if (y < H + 4) {
          y = H + 4;
          vy = Math.abs(vy) * 0.45;
        }
        if (y >= g) {
          y = g;
          landAt = now;
          if (Math.abs(vy) > 190) {
            vy = -Math.abs(vy) * 0.52;
            vx *= 0.72;
          } else {
            vy = 0;
            vx = 0;
            rot = 0;
            chooseNext();
          }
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
      } else if (mode === "sleep") {
        y = ground();
        const b = Math.sin((now - modeStart) / 700);
        sy = 1 + b * 0.035;
        sx = 1 - b * 0.02;
        rot = 2.5 * Math.sin((now - modeStart) / 1100);
        if (now - modeStart > NAP_MS) {
          wake(WAKE_LINES[Math.floor(Math.random() * WAKE_LINES.length)]);
        }
      } else {
        // idle
        y = ground();
        rot = Math.sin((now - modeStart) / 340) * 4;
        if (now - modeStart > 600 && Math.random() < 0.035) chooseNext();
      }

      // After a stretch of roaming he curls up for a minute, then wakes and roams again.
      if ((mode === "idle" || mode === "walk") && now - awakeSince > ROAM_BEFORE_NAP) {
        goToSleep(now);
      }

      // React to the pointer: lean toward it, and hop away if it gets too close.
      const pointerFresh = now - ptr.t < 2000;
      if (pointerFresh && (mode === "idle" || mode === "walk" || mode === "perch")) {
        rot += clamp((ptr.x - x) * 0.045, -16, 16);
      }
      if (
        (mode === "idle" || mode === "walk") &&
        now - ptr.t < 400 &&
        now - startleAt > 1500 &&
        Math.hypot(ptr.x - x, ptr.y - (y - H / 2)) < 78
      ) {
        startleAt = now;
        const away = x >= ptr.x ? 1 : -1;
        startHop(x + away * rand(70, 130), ground(), 560, 70);
        feel("excited", 1400);
        say(STARTLE_LINES[Math.floor(Math.random() * STARTLE_LINES.length)], 1100);
        nextLineAt = now + 4500;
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
        if (curEmotion === "normal") feel("amused", 1800);
      }

      draw();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(bubbleTimer);
      window.clearTimeout(emotionTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("pointerdown", onWindowPointerMove);
      window.removeEventListener("keydown", onJumpKey);
      el.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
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
        className="fixed left-0 top-0 z-30 w-[3ch] cursor-grab touch-none select-none text-center font-mono text-[17px] font-semibold leading-[0.85] tracking-[-0.08em] text-[var(--accent)] will-change-transform active:cursor-grabbing"
        style={{ opacity: 0 }}
      >
        <span className={`block text-center ${HEAD_TONE[emotion]}`}>
          {FACES[emotion]}
        </span>
        <span className="block text-center">&lt;&gt;</span>
      </div>
    </>
  );
}
