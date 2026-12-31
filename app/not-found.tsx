import Link from "next/link";
import FooterDotCanvas from "./footer-dot-canvas";

export default function Missing() {
  return (
    <div className="wrap nf-page kp-dot-host">
      <FooterDotCanvas
        spacing={22}
        baseAlpha={0.14}
        maxExtraAlpha={0.46}
        maxExtraRadius={4.0}
      />
      <div className="numwrap nf-num">
        <h1 className="big">
          404<em className="accent-red">.</em>
        </h1>
      </div>
      <p className="nf-note">wrong turn — this page isn’t here</p>
      <div className="nf-links">
        <Link href="/">Back home →</Link>
        <Link href="/work">Explore all 13 projects →</Link>
      </div>
    </div>
  );
}
