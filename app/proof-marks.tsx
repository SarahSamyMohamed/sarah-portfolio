export function CutEdge({
  fill,
  flip = false,
  className = "",
}: {
  fill: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      className={"cut" + (flip ? " cut-flip" : "") + (className ? " " + className : "")}
      viewBox="0 0 1440 44"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polygon
        fill={fill}
        points={
          flip
            ? "0,0 1440,0 1440,18 1340,30 1220,14 1090,34 950,18 820,38 690,16 550,32 410,14 275,36 140,20 0,32"
            : "0,24 125,8 260,30 390,10 535,28 670,6 810,26 955,12 1085,32 1215,10 1345,28 1440,14 1440,44 0,44"
        }
      />
    </svg>
  );
}

export function HandRing({ className = "" }: { className?: string }) {
  return (
    <svg
      className={"hand-ring" + (className ? " " + className : "")}
      viewBox="0 0 260 150"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        pathLength={1}
        d="M128,12 C62,8 10,38 12,78 C14,120 72,140 136,136 C204,132 250,102 246,66 C242,30 184,8 112,18 C88,21 68,28 56,36"
      />
    </svg>
  );
}

export function HandArrow({ className = "" }: { className?: string }) {
  return (
    <svg
      className={"h-arrow" + (className ? " " + className : "")}
      viewBox="0 0 110 46"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4,34 C30,10 72,8 102,24"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M90,12 L103,24 L86,29"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
