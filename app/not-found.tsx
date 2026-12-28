import Link from "next/link";
import { HandRing } from "./proof-marks";

export default function Missing() {
  return (
    <div className="wrap nf-page">
      <div className="numwrap nf-num">
        <h1 className="big">404</h1>
        <HandRing />
      </div>
      <p className="hand nf-note">wrong turn — this page isn’t here</p>
      <div className="nf-links">
        <Link href="/">Back home →</Link>
        <Link href="/work">Explore all 13 projects →</Link>
      </div>
    </div>
  );
}
