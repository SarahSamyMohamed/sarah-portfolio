"use client";

import { useEffect, useRef, useState } from "react";

export default function JourneyTimeline({
  items,
}: {
  items: readonly string[][];
}) {
  const listRef = useRef<HTMLDListElement>(null);
  const markerRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [fillHeight, setFillHeight] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const updateFill = () => {
      if (activeIndex === null) {
        setFillHeight(0);
        return;
      }
      const marker = markerRefs.current[activeIndex];
      if (!marker) return;
      const listRect = list.getBoundingClientRect();
      const markerRect = marker.getBoundingClientRect();
      setFillHeight(
        Math.round(markerRect.top + markerRect.height / 2 - listRect.top),
      );
    };

    updateFill();
    window.addEventListener("resize", updateFill, { passive: true });
    return () => window.removeEventListener("resize", updateFill);
  }, [activeIndex]);

  return (
    <dl
      ref={listRef}
      className="journey"
      style={{ "--journey-fill": `${fillHeight}px` } as React.CSSProperties}
      onMouseLeave={() => setActiveIndex(null)}
    >
      {items.map(([name, copy, date], i) => {
        const state =
          activeIndex === null
            ? "upcoming"
            : i < activeIndex
              ? "passed"
              : i === activeIndex
                ? "active"
                : "upcoming";
        return (
          <div
            className="journey-step"
            key={name}
            data-state={state}
            onMouseEnter={() => setActiveIndex(i)}
          >
            <span
              ref={(el) => {
                markerRefs.current[i] = el;
              }}
              className="journey-marker"
              aria-hidden="true"
            />
            <div className="journey-card">
              <span className="journey-index">{date}</span>
              <dt>{name}</dt>
              <dd>{copy}</dd>
            </div>
          </div>
        );
      })}
    </dl>
  );
}
