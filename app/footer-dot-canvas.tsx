"use client";

import { useEffect, useRef } from "react";

type FooterDotCanvasProps = {
  spacing?: number;
  baseRadius?: number;
  maxExtraRadius?: number;
  baseAlpha?: number;
  maxExtraAlpha?: number;
};

/**
 * Interactive Konpo-style halftone dot-matrix canvas.
 * Pre-renders the resting orthogonal grid onto an offscreen canvas, copies it
 * 1:1 each frame, and only replaces dots strictly inside the moving sphere.
 */
export default function FooterDotCanvas({
  spacing = 16,
  baseRadius = 1.05,
  maxExtraRadius = 4.65,
  baseAlpha = 0.22,
  maxExtraAlpha = 0.58,
}: FooterDotCanvasProps) {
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

    const bgCanvas = document.createElement("canvas");
    const bgCtx = bgCanvas.getContext("2d");

    let width = 0;
    let height = 0;
    let dpr = 1;
    let offsetX = 0;
    let offsetY = 0;
    let rafId = 0;
    let inView = false;
    let hovering = false;

    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let currentRadiusScale = 1;
    let targetRadiusScale = 1;

    const startTime = performance.now();

    // Subtle deterministic phase offset so multiple visible bands don't move in lockstep
    const rect0 = host.getBoundingClientRect();
    const phaseOffset = ((rect0.top + window.scrollY) % 970) * 0.004;

    const buildBackgroundGrid = () => {
      if (!bgCtx || width <= 0 || height <= 0) return;

      bgCanvas.width = canvas.width;
      bgCanvas.height = canvas.height;
      bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bgCtx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      offsetX = (width - (cols - 1) * spacing) * 0.5;
      offsetY = (height - (rows - 1) * spacing) * 0.5;

      bgCtx.fillStyle = `rgba(20, 20, 20, ${baseAlpha})`;
      bgCtx.beginPath();
      for (let row = 0; row < rows; row++) {
        const y = offsetY + row * spacing;
        for (let col = 0; col < cols; col++) {
          const x = offsetX + col * spacing;
          bgCtx.moveTo(x + baseRadius, y);
          bgCtx.arc(x, y, baseRadius, 0, Math.PI * 2);
        }
      }
      bgCtx.fill();

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bgCanvas, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const BUCKETS = 10;

    const drawFrame = (now: number) => {
      if (width <= 0 || height <= 0 || !bgCtx) return;

      const baseInfluence = Math.min(Math.max(width * 0.14, 120), 195);
      const radius = baseInfluence * currentRadiusScale;
      const radiusSq = radius * radius;

      if (!prefersReduced) {
        if (!hovering) {
          const elapsed = (now - startTime) * 0.001 + phaseOffset;
          const ampX = Math.min(width * 0.22, 260);
          const ampY = Math.min(height * 0.2, 46);
          targetX = width * 0.5 + Math.sin(elapsed * 0.48) * ampX;
          targetY = height * 0.5 + Math.cos(elapsed * 0.34) * ampY;
          targetRadiusScale = 0.96 + Math.sin(elapsed * 0.72) * 0.06;
        }

        const ease = hovering ? 0.11 : 0.045;
        currentX += (targetX - currentX) * ease;
        currentY += (targetY - currentY) * ease;
        currentRadiusScale += (targetRadiusScale - currentRadiusScale) * 0.08;
      }

      // Exact 1:1 pixel copy of the resting dot grid (zero resampling seams)
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bgCanvas, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const pad = maxExtraRadius + baseRadius + 2;
      const colStart = Math.max(
        0,
        Math.floor((currentX - radius - offsetX) / spacing),
      );
      const colEnd = Math.ceil((currentX + radius - offsetX) / spacing);
      const rowStart = Math.max(
        0,
        Math.floor((currentY - radius - offsetY) / spacing),
      );
      const rowEnd = Math.ceil((currentY + radius - offsetY) / spacing);

      const buckets: { x: number; y: number; r: number }[][] = Array.from(
        { length: BUCKETS },
        () => [],
      );
      const activeDots: { x: number; y: number }[] = [];

      for (let row = rowStart; row <= rowEnd; row++) {
        const y = offsetY + row * spacing;
        if (y < -pad || y > height + pad) continue;
        const dy = y - currentY;
        const dySq = dy * dy;

        for (let col = colStart; col <= colEnd; col++) {
          const x = offsetX + col * spacing;
          if (x < -pad || x > width + pad) continue;
          const dx = x - currentX;
          const dSq = dx * dx + dySq;

          if (dSq < radiusSq) {
            const dist = Math.sqrt(dSq);
            const t = 1 - dist / radius;
            const smooth = t * t * (3 - 2 * t);
            const r = baseRadius + Math.pow(smooth, 1.25) * maxExtraRadius;
            const bucketIdx = Math.min(
              BUCKETS - 1,
              Math.floor(smooth * BUCKETS),
            );
            buckets[bucketIdx].push({ x, y, r });
            activeDots.push({ x, y });
          }
        }
      }

      if (activeDots.length === 0) return;

      // Erase only the resting dots inside the active circle so opacities never double up
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "#000";
      ctx.beginPath();
      const eraseR = baseRadius + 1.25;
      for (let i = 0; i < activeDots.length; i++) {
        const d = activeDots[i];
        ctx.moveTo(d.x + eraseR, d.y);
        ctx.arc(d.x, d.y, eraseR, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";

      // Paint magnified dots in alpha buckets for smooth shading with minimal fill calls
      for (let b = 0; b < BUCKETS; b++) {
        const list = buckets[b];
        if (list.length === 0) continue;
        const smoothMid = (b + 0.5) / BUCKETS;
        const alpha = baseAlpha + smoothMid * maxExtraAlpha;
        ctx.fillStyle = `rgba(20, 20, 20, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        for (let i = 0; i < list.length; i++) {
          const dot = list[i];
          ctx.moveTo(dot.x + dot.r, dot.y);
          ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
        }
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
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);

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

      buildBackgroundGrid();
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
      { threshold: 0.02 },
    );
    io.observe(host);

    if (!prefersReduced) {
      host.addEventListener("pointermove", onPointerMove);
      host.addEventListener("pointerenter", onPointerMove);
      host.addEventListener("pointerleave", onPointerLeave);
    }

    return () => {
      stopLoop();
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerenter", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [spacing, baseRadius, maxExtraRadius, baseAlpha, maxExtraAlpha]);

  return (
    <canvas ref={canvasRef} className="kp-foot-canvas" aria-hidden="true" />
  );
}
