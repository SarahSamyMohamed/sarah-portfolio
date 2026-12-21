export type GlyphName =
  | "spark"
  | "burst"
  | "clover"
  | "orbit"
  | "tri"
  | "pinwheel"
  | "globe"
  | "cross"
  | "dots"
  | "sqcirc";

export function GlyphSprite() {
  return (
    <svg className="glyph-sprite" aria-hidden="true" focusable="false">
      <defs>
        <symbol id="g-spark" viewBox="0 0 100 100">
          <path d="M50 0 C53 33 67 47 100 50 C67 53 53 67 50 100 C47 67 33 53 0 50 C33 47 47 33 50 0Z" />
        </symbol>
        <symbol id="g-burst" viewBox="0 0 100 100">
          <path d="M50 2 L57 34 L82 14 L67 42 L98 50 L67 58 L82 86 L57 66 L50 98 L43 66 L18 86 L33 58 L2 50 L33 42 L18 14 L43 34Z" />
        </symbol>
        <symbol id="g-clover" viewBox="0 0 100 100">
          <circle cx="50" cy="24" r="21" />
          <circle cx="76" cy="50" r="21" />
          <circle cx="50" cy="76" r="21" />
          <circle cx="24" cy="50" r="21" />
          <circle cx="50" cy="50" r="16" />
        </symbol>
        <symbol id="g-orbit" viewBox="0 0 100 100">
          <g stroke="currentColor" strokeWidth="4.5" fill="none">
            <ellipse cx="50" cy="50" rx="46" ry="17" />
            <ellipse
              cx="50"
              cy="50"
              rx="46"
              ry="17"
              transform="rotate(60 50 50)"
            />
            <ellipse
              cx="50"
              cy="50"
              rx="46"
              ry="17"
              transform="rotate(120 50 50)"
            />
          </g>
          <circle cx="50" cy="50" r="9" />
        </symbol>
        <symbol id="g-tri" viewBox="0 0 100 100">
          <path d="M4 4 L50 50 L4 50Z M50 4 L96 4 L50 50Z M96 50 L96 96 L50 50Z M50 96 L4 96 L50 50Z" />
        </symbol>
        <symbol id="g-pinwheel" viewBox="0 0 100 100">
          <path d="M50 50 L50 4 A46 46 0 0 1 82 18Z M50 50 L96 50 A46 46 0 0 1 82 82Z M50 50 L50 96 A46 46 0 0 1 18 82Z M50 50 L4 50 A46 46 0 0 1 18 18Z" />
        </symbol>
        <symbol id="g-globe" viewBox="0 0 100 100">
          <g stroke="currentColor" strokeWidth="4.5" fill="none">
            <circle cx="50" cy="50" r="45" />
            <ellipse cx="50" cy="50" rx="22" ry="45" />
            <line x1="50" y1="5" x2="50" y2="95" />
            <line x1="5" y1="50" x2="95" y2="50" />
            <path d="M10 29 Q50 38 90 29 M10 71 Q50 62 90 71" />
          </g>
        </symbol>
        <symbol id="g-cross" viewBox="0 0 100 100">
          <path d="M30 4 H70 L62 30 L70 38 L96 30 V70 L70 62 L62 70 L70 96 H30 L38 70 L30 62 L4 70 V30 L30 38 L38 30Z" />
        </symbol>
        <symbol id="g-dots" viewBox="0 0 100 100">
          <circle cx="24" cy="24" r="14" />
          <circle cx="76" cy="24" r="14" />
          <circle cx="24" cy="76" r="14" />
          <circle cx="76" cy="76" r="14" />
          <circle cx="50" cy="50" r="14" />
        </symbol>
        <symbol id="g-sqcirc" viewBox="0 0 100 100">
          <rect x="6" y="6" width="88" height="88" rx="18" fill="none" stroke="currentColor" strokeWidth="7" />
          <circle cx="50" cy="50" r="22" />
        </symbol>
      </defs>
    </svg>
  );
}

export default function Glyph({
  name,
  spin = false,
  className = "",
}: {
  name: GlyphName;
  spin?: boolean;
  className?: string;
}) {
  return (
    <span
      className={"glyph-inline" + (className ? " " + className : "")}
      aria-hidden="true"
    >
      <svg
        className={"gl" + (spin ? " gl-spin" : "")}
        viewBox="0 0 100 100"
        focusable="false"
      >
        <use href={"#g-" + name} />
      </svg>
    </span>
  );
}
