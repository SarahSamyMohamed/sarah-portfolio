import Link from "next/link";
import { CutEdge } from "../proof-marks";
import ExpertiseShowcase from "./expertise-showcase";
import FooterDotCanvas from "../footer-dot-canvas";

export const metadata = {
  title: "Expertise — Beyond the UI",
  description:
    "Design systems, a flexible 19-step design process, mentoring and workflow ownership.",
};

export default function Expertise() {
  return (
    <>
      <section className="wl-hero-band">
        <div className="band-fill band-paper kp-dot-host">
          <FooterDotCanvas
            spacing={22}
            baseAlpha={0.14}
            maxExtraAlpha={0.46}
            maxExtraRadius={4.0}
          />
          <div className="wrap wk-band-inner">
            <p className="p-tag">Beyond the UI</p>
            <div className="wk-title-row">
              <h1 className="wk-h">
                Expertise<span className="dot-red">.</span>
              </h1>
              <p className="hand wk-note">systems, process &amp; craft</p>
            </div>
            <p className="wk-lead">
              Design systems, a flexible 19-step design process, mentoring, and
              workflow ownership — reusable foundations that hold up across
              products, teams, and launches.
            </p>
            <div className="wl-nums wk-nums" aria-label="Measured impact">
              <div className="wl-stat">
                <span className="wl-stat-n">50%+</span>
                <span className="wl-stat-l">
                  less development time from reusable systems
                </span>
              </div>
              <div className="wl-stat">
                <span className="wl-stat-n">~80%</span>
                <span className="wl-stat-l">
                  less initial project setup time
                </span>
              </div>
              <div className="wl-stat">
                <span className="wl-stat-n">10+</span>
                <span className="wl-stat-l">
                  designers mentored across visual strategy &amp; craft
                </span>
              </div>
            </div>
          </div>
        </div>
        <CutEdge fill="#161616" flip />
      </section>

      <ExpertiseShowcase />

      <div className="wrap wk-cross">
        <p className="hand">want to see these systems in shipped products?</p>
        <Link href="/work">Explore all 13 projects →</Link>
      </div>
    </>
  );
}
