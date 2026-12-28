import Collection from "./collection";
import Link from "next/link";
import { CutEdge } from "../proof-marks";

export const metadata = {
  title: "Selected work",
  description:
    "Four UI/UX case studies and nine visual design projects for mobile and web.",
};

export default function Page() {
  return (
    <>
      <section className="wl-hero-band">
        <div className="band-fill band-paper">
          <div className="wrap wk-band-inner">
            <p className="p-tag">Archive · 2020–2026</p>
            <div className="wk-title-row">
              <h1 className="wk-h">
                Work<span className="dot-red">.</span>
              </h1>
              <p className="hand wk-note">four deep stories + nine showcases</p>
            </div>
            <p className="wk-lead">
              13 projects spanning 4 UI/UX case studies and 9 visual design
              showcases across mobile and web — built on clear structure and
              scalable design systems.
            </p>
            <div className="wl-nums wk-nums" aria-label="Archive summary">
              <div className="wl-stat">
                <span className="wl-stat-n">13</span>
                <span className="wl-stat-l">
                  shipped &amp; showcased projects
                </span>
              </div>
              <div className="wl-stat">
                <span className="wl-stat-n">4</span>
                <span className="wl-stat-l">
                  in-depth UI/UX case studies
                </span>
              </div>
              <div className="wl-stat">
                <span className="wl-stat-n">9</span>
                <span className="wl-stat-l">
                  visual design showcases across mobile &amp; web
                </span>
              </div>
            </div>
          </div>
        </div>
        <CutEdge fill="#161616" flip />
      </section>
      <Collection />
      <div className="wrap wk-cross">
        <p className="hand">want the systems behind the screens?</p>
        <Link href="/expertise">Explore design systems &amp; process →</Link>
      </div>
    </>
  );
}
