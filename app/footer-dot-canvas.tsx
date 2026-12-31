"use client";

import { useEffect, useRef } from "react";

/**
 * Interactive Konpo-style halftone dot-matrix canvas for the footer banner.
 * Draws an architectural orthogonal grid where dots swell smoothly around a
 * focal point that drifts gently when idle and glides to follow the pointer.
 */
export default function FooterDotCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const host = canvas.parentElement;
    if (!host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let inView = true;
    let hovering = false;

    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let currentRadiusScale = 1;
    let targetRadiusScale = 1;
    let startTime = performance.now();

    const SPACING = 16;
    const BASE_RADIUS = 1.05;
    const MAX_EXTRA_RADIUS = 4.65;

    const drawFrame = (now: number) => {
      if (width <= 0 || height <= 0) return;

      const baseInfluence = Math.min(Math.max(width * 0.14, 118), 185);
      const radius = baseInfluence * currentRadiusScale;
      const radiusSq = radius * radius;

      if (!prefersReduced) {
        if (!hovering) {
          const elapsed = (now - startTime) * 0.001;
          const ampX = Math.min(width * 0.18, 220);
          const ampY = Math.min(height * 0.18, 28);
          targetX = width * 0.5 + Math.sin(elapsed * 0.48) * ampX;
          targetY = height * 0.5 + Math.cos(elapsed * 0.34) * ampY;
          targetRadiusScale = 0.96 + Math.sin(elapsed * 0.72) * 0.06;
        }

        const ease = hovering ? 0.11 : 0.045;
        currentX += (targetX - currentX) * ease;
        currentY += (targetY - currentY) * ease;
        currentRadiusScale += (targetRadiusScale - currentRadiusScale) * 0.08;
      }

      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const offsetX = (width - (cols - 1) * SPACING) * 0.5;
      const offsetY = (height - (rows - 1) * SPACING) * 0.5;

      // Batch baseline resting dots for crisp performance
      ctx.fillStyle = "rgba(20, 20, 20, 0.22)";
      ctx.beginPath();

      const activeDots: { x: number; y: number; r: number; alpha: number }[] =
        [];

      for (let row = 0; row < rows; row++) {
        const y = offsetY + row * SPACING;
        const dy = y - currentY;
        const dySq = dy * dy;

        for (let col = 0; col < cols; col++) {
          const x = offsetX + col * SPACING;
          const dx = x - currentX;
          const dSq = dx * dx + dySq;

          if (dSq >= radiusSq) {
            ctx.moveTo(x + BASE_RADIUS, y);
            ctx.arc(x, y, BASE_RADIUS, 0, Math.PI * 2);
          } else {
            const dist = Math.sqrt(dSq);
            const t = 1 - dist / radius;
            const smooth = t * t * (3 - 2 * t);
            const r = BASE_RADIUS + Math.pow(smooth, 1.25) * MAX_EXTRA_RADIUS;
            const alpha = 0.22 + smooth * 0.58;
            activeDots.push({ x, y, r, alpha });
          }
        }
      }
      ctx.fill();

      for (let i = 0; i < activeDots.length; i++) {
        const dot = activeDots[i];
        ctx.fillStyle = `rgba(20, 20, 20, ${dot.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const nextW = Math.max(0, Math.round(rect.width));
      const nextH = Math.max(0, Math.round(rect.height));
      if (nextW === 0 || nextH === 0) return;

      const isFirst = width === 0;
      width = nextW;
      height = nextH;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (isFirst) {
        currentX = width * 0.5;
        currentY = height * 0.5;
        targetX = currentX;
        targetY = currentY;
      }

      drawFrame(performance.now());
    };

    const tick = (now: number) => {
      if (!inView || prefersReduced) {
        rafId = 0;
        return;
      }
      drawFrame(now);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && inView && !prefersReduced) {
        startTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      if (!hovering) {
        hovering = true;
        targetRadiusScale = 1.14;
      }
    };

    const onPointerLeave = () => {
      hovering = false;
      targetRadiusScale = 1;
    };

    resize();

    const ro = new ResizeObserver(() => resize());
    ro.observe(host);

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        inView = Boolean(entry?.isIntersecting);
        if (inView) {
          drawFrame(performance.now());
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 },
    );
    io.observe(host);

    if (!prefersReduced) {
      host.addEventListener("pointermove", onPointerMove);
      host.addEventListener("pointerenter", onPointerMove);
      host.addEventListener("pointerleave", onPointerLeave);
      startLoop();
    }

    return () => {
      stopLoop();
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerenter", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="kp-foot-canvas" aria-hidden="true" />;
}
