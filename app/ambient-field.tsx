"use client";

import { useEffect, useRef } from "react";

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  baseAlpha: number;
  warm: boolean;
}

export default function AmbientField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let dots: Dot[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const initDots = () => {
      const count = Math.min(Math.max(Math.floor((width * height) / 18000), 28), 85);
      dots = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.14,
        vy: (Math.random() - 0.5) * 0.14,
        r: Math.random() * 1.15 + 0.55,
        baseAlpha: Math.random() * 0.12 + 0.05,
        warm: i % 5 === 0,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initDots();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const radius = 170;

      for (const dot of dots) {
        if (!reduced.matches) {
          dot.x += dot.vx;
          dot.y += dot.vy;
          if (dot.x < -10) dot.x = width + 10;
          if (dot.x > width + 10) dot.x = -10;
          if (dot.y < -10) dot.y = height + 10;
          if (dot.y > height + 10) dot.y = -10;
        }

        let proximity = 0;
        let offsetX = 0;
        let offsetY = 0;

        if (pointer.active && !reduced.matches) {
          const dx = dot.x - pointer.x;
          const dy = dot.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius && dist > 0.1) {
            proximity = 1 - dist / radius;
            const push = proximity * proximity * 14;
            offsetX = (dx / dist) * push;
            offsetY = (dy / dist) * push;
          }
        }

        const alpha = dot.baseAlpha + proximity * (dot.warm ? 0.42 : 0.24);
        ctx.fillStyle = dot.warm
          ? `rgba(234, 184, 85, ${alpha.toFixed(3)})`
          : `rgba(244, 243, 239, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(dot.x + offsetX, dot.y + offsetY, dot.r + proximity * 0.85, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      drawFrame();
      if (!reduced.matches) {
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    const onReducedChange = () => {
      cancelAnimationFrame(raf);
      drawFrame();
      if (!reduced.matches) raf = requestAnimationFrame(tick);
    };

    resize();
    if (reduced.matches) {
      drawFrame();
    } else {
      raf = requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    reduced.addEventListener("change", onReducedChange);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      reduced.removeEventListener("change", onReducedChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="ambient-field"
    />
  );
}
