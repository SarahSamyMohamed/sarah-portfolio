"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Heading from "./heading";
import type { Project } from "@/data/projects";
import { art, media } from "@/data/media";

function getCardImage(p: Project) {
  const cover = media[p.slug + "/cover"];
  if (cover && cover.status === "available") return cover;
  const file = p.premise
    ? "cover"
    : p.slug === "orbion-ai"
      ? "dark-01"
      : art[p.slug][0];
  return media[p.slug + "/" + file];
}

function getCircularOffset(index: number, active: number, total: number) {
  let diff = index - active;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export default function ProjectCarousel({
  id,
  title,
  summary,
  items,
  ctaLabel,
  archiveHref,
  archiveLabel,
}: {
  id: string;
  title: string;
  summary: string;
  items: Project[];
  ctaLabel: string;
  archiveHref?: string;
  archiveLabel?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStartX = useRef<number | null>(null);
  const total = items.length;
  const active = items[activeIndex];

  const step = (delta: number) => {
    setActiveIndex((current) => (current + delta + total) % total);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    pointerStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) > 42) {
      step(dx < 0 ? 1 : -1);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    }
  };

  const summaryText = active.premise || active.description.split(". ")[0] + ".";

  return (
    <section
      className="wrap blockspace carousel-section"
      id={id}
      onKeyDown={onKeyDown}
    >
      <div className="carousel-header">
        <Heading>{title}</Heading>
        <p>{summary}</p>
      </div>

      <div
        className="carousel-stage"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          pointerStartX.current = null;
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label={title}
      >
        <button
          type="button"
          className="carousel-arrow prev"
          aria-label={`Previous ${title.toLowerCase()} item`}
          onClick={() => step(-1)}
        >
          <span aria-hidden="true">‹</span>
        </button>

        <div className="carousel-viewport">
          <div className="carousel-track">
            {items.map((p, i) => {
              const rawDiff = getCircularOffset(i, activeIndex, total);
              const absDiff = Math.abs(rawDiff);
              const isActive = rawDiff === 0;
              const isBackCenter = total === 4 && rawDiff === 2;
              const isVisible = isBackCenter || absDiff <= 2;

              const spread = total <= 4 ? 330 : 295;
              const translateX = isBackCenter
                ? 0
                : Math.sign(rawDiff) *
                  (absDiff === 0
                    ? 0
                    : absDiff === 1
                      ? spread
                      : absDiff === 2
                        ? spread * 1.82
                        : spread * 2.45);
              const translateY = isBackCenter
                ? -18
                : absDiff === 0
                  ? 0
                  : absDiff === 1
                    ? 14
                    : absDiff === 2
                      ? 32
                      : 54;
              const translateZ = isBackCenter
                ? -320
                : -absDiff * 135;
              const rotateY = isBackCenter ? 0 : -rawDiff * 24;
              const rotateZ = isActive
                ? 0
                : isBackCenter
                  ? 0
                  : (absDiff % 2 === 1 ? -4.5 : 3.2) * Math.sign(rawDiff);
              const scale = isBackCenter
                ? 0.68
                : Math.max(0.62, 1 - absDiff * 0.13);
              const opacity = !isVisible
                ? 0
                : isBackCenter
                  ? 0.24
                  : Math.max(0.24, 1 - absDiff * 0.25);

              const img = getCardImage(p);
              const hasFullCover = Boolean(
                media[p.slug + "/cover"] &&
                  media[p.slug + "/cover"].status === "available",
              );
              const isPhoneMockup = !hasFullCover && !p.premise && p.mobile;
              const isWebsiteMockup = !hasFullCover && !p.premise && !p.mobile;

              const cardInner = (
                <>
                  <div
                    className={
                      "fan-card-media" +
                      (isPhoneMockup ? " is-phone" : "") +
                      (isWebsiteMockup ? " is-website" : "")
                    }
                  >
                    {img && img.status === "available" ? (
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        draggable={false}
                        sizes="(max-width:700px) 78vw, 420px"
                      />
                    ) : (
                      <span className="fan-card-fallback">{p.name}</span>
                    )}
                  </div>
                  <div className="fan-card-footer">
                    <span className="fan-card-title">{p.name}</span>
                    <small>{p.mobile ? "Mobile app" : "Website"}</small>
                  </div>
                </>
              );

              const style: React.CSSProperties = {
                transform: `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
                opacity,
                zIndex: isBackCenter ? 2 : 20 - absDiff,
                pointerEvents: isVisible ? "auto" : "none",
              };

              return isActive ? (
                <Link
                  key={p.slug}
                  href={"/work/" + p.slug}
                  className="fan-card is-active"
                  style={style}
                  aria-current="true"
                >
                  {cardInner}
                </Link>
              ) : (
                <button
                  key={p.slug}
                  type="button"
                  className="fan-card"
                  style={style}
                  tabIndex={isVisible && !isBackCenter ? 0 : -1}
                  aria-hidden={!isVisible || undefined}
                  aria-label={`Show ${p.name}`}
                  onClick={() => setActiveIndex(i)}
                >
                  {cardInner}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          className="carousel-arrow next"
          aria-label={`Next ${title.toLowerCase()} item`}
          onClick={() => step(1)}
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>

      <div className="carousel-meta" aria-live="polite">
        <span className="carousel-count tabular-nums">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </span>
        <h3>{active.name}</h3>
        <p>{summaryText}</p>
        {active.role && <p className="carousel-role">{active.role}</p>}
        <div className="carousel-actions">
          <Link className="cta" href={"/work/" + active.slug}>
            {ctaLabel} ↗
          </Link>
          {archiveHref && archiveLabel && (
            <Link className="carousel-archive-link" href={archiveHref}>
              {archiveLabel} ↗
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
