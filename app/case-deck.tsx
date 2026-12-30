"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import type { media } from "@/data/media";

type DeckItem = {
  project: Project;
  cover?: (typeof media)[string];
  index: number;
};

type Offset = { x: number; y: number };

const REST_ANGLES = [-2.6, -0.8, 0.9, 2.6];
const REST_SHIFTS = [12, -4, 4, 14];

export default function CaseDeck({ items }: { items: DeckItem[] }) {
  const [offsets, setOffsets] = useState<Offset[]>(() =>
    items.map(() => ({ x: 0, y: 0 }))
  );
  const [order, setOrder] = useState<number[]>(() => items.map((_, i) => i));
  const [draggingIdx, setDraggingIdx] = useState<number | null>(null);

  const dragRef = useRef<{
    idx: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);

  const hasMoved = offsets.some((o) => o.x !== 0 || o.y !== 0);

  const handlePointerDown = (
    idx: number,
    e: React.PointerEvent<HTMLAnchorElement>
  ) => {
    // Only drag with primary button on desktop/tablet wide layouts
    if (e.button !== 0 || window.innerWidth <= 900) return;
    dragRef.current = {
      idx,
      startX: e.clientX,
      startY: e.clientY,
      originX: offsets[idx].x,
      originY: offsets[idx].y,
      moved: false,
    };
    setOrder((prev) => [...prev.filter((n) => n !== idx), idx]);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (
    idx: number,
    e: React.PointerEvent<HTMLAnchorElement>
  ) => {
    const state = dragRef.current;
    if (!state || state.idx !== idx) return;
    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    if (Math.hypot(dx, dy) > 6) {
      state.moved = true;
      setDraggingIdx(idx);
    }
    if (!state.moved) return;
    setOffsets((prev) =>
      prev.map((item, i) =>
        i === idx
          ? { x: state.originX + dx, y: state.originY + dy }
          : item
      )
    );
  };

  const handlePointerUp = (idx: number) => {
    const state = dragRef.current;
    if (!state || state.idx !== idx) return;
    setDraggingIdx(null);
    // Keep moved flag briefly so click handler suppresses navigation after drag
    window.setTimeout(() => {
      if (dragRef.current && dragRef.current.idx === idx) {
        dragRef.current = null;
      }
    }, 60);
  };

  const handleClick = (
    idx: number,
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    const state = dragRef.current;
    if (state && state.idx === idx && state.moved) {
      e.preventDefault();
    }
  };

  const resetDeck = () => {
    setOffsets(items.map(() => ({ x: 0, y: 0 })));
    setOrder(items.map((_, i) => i));
  };

  return (
    <div className="deck-wrap">
      <div
        className="case-strip deck-stage"
        aria-label="Draggable case study cards"
      >
        {items.map(({ project: p, cover, index: idx }) => {
          const zIndex = order.indexOf(idx) + 1;
          const off = offsets[idx];
          const isDragging = draggingIdx === idx;
          const style = {
            "--rest-rot": `${REST_ANGLES[idx] ?? 0}deg`,
            "--rest-y": `${REST_SHIFTS[idx] ?? 0}px`,
            "--dx": `${off.x}px`,
            "--dy": `${off.y}px`,
            zIndex: isDragging ? 20 : zIndex,
          } as React.CSSProperties;

          return (
            <Link
              key={p.slug}
              href={"/work/" + p.slug}
              className={
                "deck-card deck-card-" + idx + (isDragging ? " is-dragging" : "")
              }
              style={style}
              draggable={false}
              onPointerDown={(e) => handlePointerDown(idx, e)}
              onPointerMove={(e) => handlePointerMove(idx, e)}
              onPointerUp={() => handlePointerUp(idx)}
              onPointerCancel={() => handlePointerUp(idx)}
              onClick={(e) => handleClick(idx, e)}
            >
              <div className="deck-cv">
                {cover?.status === "available" && (
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    width={cover.width}
                    height={cover.height}
                    sizes="(max-width:900px) 92vw, 28vw"
                    draggable={false}
                  />
                )}
              </div>
              <div className="deck-ct">
                <p className="deck-tg">
                  {p.mobile ? "Mobile app" : "Website"} · Case study 0{idx + 1}
                </p>
                <h3>{p.name}</h3>
                <p className="deck-pr">{p.premise}</p>
                <span className="deck-go">
                  Read case study <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="deck-hint">
        <span>Drag the cards around, or click one to open the case study.</span>
        <button
          type="button"
          className="deck-reset"
          onClick={resetDeck}
          disabled={!hasMoved}
        >
          Tuck them back in
        </button>
      </div>
    </div>
  );
}
