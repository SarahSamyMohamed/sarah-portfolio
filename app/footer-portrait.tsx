"use client";

import { useState } from "react";
import Image from "next/image";

const NOTES = [
  "Hi there!",
  "Let’s build something clear.",
  "Say hello anytime.",
];

export default function FooterPortrait({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  const [idx, setIdx] = useState(0);

  return (
    <figure className="jb-foot-portrait">
      <button
        type="button"
        className="jb-foot-avatar-btn"
        onClick={() => setIdx((n) => (n + 1) % NOTES.length)}
        aria-label="Say hi to Sarah"
      >
        <div className="jb-foot-portrait-frame">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="(max-width: 900px) 78vw, 340px"
            className="jb-foot-img"
          />
        </div>
      </button>
      <figcaption className="jb-foot-bubble" role="status" aria-live="polite">
        <span>{NOTES[idx]}</span>
        <span className="jb-foot-spark" aria-hidden="true">
          ✦
        </span>
      </figcaption>
    </figure>
  );
}
