"use client";

import { useEffect, useRef } from "react";

type Fiber = {
  offset: number;
  bend: number;
  variation: number;
  width: number;
  alpha: number;
  hue: number;
  speed: number;
  phase: number;
};

export default function FiberField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;
    const ctx = context;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seed = 94713;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const fibers: Fiber[] = Array.from({ length: 86 }, (_, i) => ({
      offset: (i - 42.5) / 42.5,
      bend: (random() - .5) * 0.23,
      variation: random(),
      width: .42 + random() * .8,
      alpha: .07 + random() * .25,
      hue: 205 + random() * 29,
      speed: .045 + random() * .12,
      phase: random(),
    }));
    let w = 1;
    let h = 1;
    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let last = 0;
    let scrollBend = 0;
    let visible = true;
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      // A fixed viewport buffer keeps rendering cost independent of the page length.
      const pixelBudget = 2_600_000;
      const dpr = Math.min(window.devicePixelRatio || 1, w < 650 ? 1.25 : 1.75, Math.sqrt(pixelBudget / Math.max(1, w * h)));
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };
    const point = (f: Fiber, t: number, seconds: number) => {
      // Cubic curves fan outward from a shared optical core, with gentle parallax.
      const s = 1 - t;
      const drift = motion.matches ? 0 : Math.sin(seconds * .19 + f.variation * 8) * h * .009;
      const x0 = -w * .18, y0 = h * (.89 + f.offset * .37);
      const x1 = w * .28, y1 = h * (1.02 + f.offset * .10 + f.bend);
      const x2 = w * .54 + px * 34, y2 = h * (.03 + f.offset * .20 + scrollBend * .14) + py * 36;
      const x3 = w * 1.10, y3 = h * (.22 + f.offset * .49 + f.bend * .2);
      return {
        x: s*s*s*x0 + 3*s*s*t*x1 + 3*s*t*t*x2 + t*t*t*x3,
        y: s*s*s*y0 + 3*s*s*t*y1 + 3*s*t*t*y2 + t*t*t*y3 + drift,
      };
    };
    function draw(now: number) {
      ctx.clearRect(0, 0, w, h);
      px += (tx - px) * .055;
      py += (ty - py) * .055;
      const targetBend = motion.matches ? 0 : Math.sin(window.scrollY / Math.max(h, 1) * .55);
      scrollBend += (targetBend - scrollBend) * .045;
      const seconds = motion.matches ? 0 : now / 1000;
      const count = w < 650 ? 48 : fibers.length;
      const gradient = ctx.createLinearGradient(0, h * .7, w, h * .15);
      gradient.addColorStop(0, "rgba(26,73,185,.15)");
      gradient.addColorStop(.28, "rgba(55,123,255,.35)");
      gradient.addColorStop(.65, "rgba(51,161,255,.65)");
      gradient.addColorStop(1, "rgba(37,83,221,.14)");
      ctx.lineCap = "round";
      for (let i = 0; i < count; i++) {
        const f = fibers[Math.floor(i * fibers.length / count)];
        ctx.beginPath();
        for (let j = 0; j <= 30; j++) {
          const p = point(f, j / 30, seconds);
          if (j === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = gradient;
        ctx.globalAlpha = f.alpha * 1.85;
        ctx.lineWidth = f.width;
        ctx.stroke();
        // Individual light pulses are short, tapered streaks, not random particles.
        const progress = (seconds * f.speed + f.phase) % 1;
        if (i % 3 === 0 && progress > .06 && progress < .97) {
          for (let j = 0; j < 11; j++) {
            const a = point(f, progress - .055 + j * .005, seconds);
            const b = point(f, progress - .055 + (j + 1) * .005, seconds);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.globalAlpha = .075 + j / 11 * .76;
            ctx.strokeStyle = `hsl(${f.hue}, 100%, ${63 + j * 2}%)`;
            ctx.lineWidth = f.width + j / 11 * 1.25;
            ctx.stroke();
          }
          const head = point(f, progress, seconds);
          ctx.globalAlpha = .74;
          ctx.fillStyle = "#b9eaff";
          ctx.beginPath();
          ctx.arc(head.x, head.y, 1.25, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }
    const tick = (now: number) => {
      if (!visible || document.hidden || motion.matches) { raf = 0; return; }
      if (now - last >= (w < 650 ? 40 : 25)) { draw(now); last = now; }
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (visible && !document.hidden && !motion.matches) raf = requestAnimationFrame(tick);
      else draw(performance.now());
    };
    const pointer = (e: PointerEvent) => {
      if (motion.matches || e.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, (e.clientX - rect.left) / w * 2 - 1));
      ty = Math.max(-1, Math.min(1, (e.clientY - rect.top) / h * 2 - 1));
    };
    const leave = () => { tx = 0; ty = 0; };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); });
    observer.observe(canvas);
    window.addEventListener("pointermove", pointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", start);
    motion.addEventListener("change", start);
    resize();
    start();
    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      observer.disconnect();
      window.removeEventListener("pointermove", pointer);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", start);
      motion.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={ref} className="fiber-field" aria-hidden="true" />;
}
