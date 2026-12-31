import Link from "next/link";
import HomeMotion from "./home-motion";
import TallyProof from "./tally-proof";
import ExpertiseTabs from "./expertise-tabs";
import WorkMarquee from "./work-marquee";
import FooterDotCanvas from "./footer-dot-canvas";
import { about } from "@/data/content";
import { projects } from "@/data/projects";

export default function Home() {

  const metrics = [
    { label: "Experience", value: "5+", sub: "Years designing digital products" },
    { label: "Shipped", value: "55+", sub: "Web & mobile projects delivered" },
    { label: "Industries", value: "10+", sub: "Fintech, edtech, health & more" },
    { label: "Mentorship", value: "10+", sub: "Designers coached & supported" },
  ];

  return (
    <>
      <HomeMotion />

      {/* ---------- Konpo-Inspired Centered Hero + Strikethrough Twist ---------- */}
      <section className="proof-hero kp-hero" aria-labelledby="hero-h">
        <div className="kp-hero-inner">
          <h1 id="hero-h" className="kp-hero-h1">
            <span>Turning</span>
            <span>
              <s className="kp-strike">messy</s>{" "}
              <span className="kp-accent-word">
                clear<em className="kp-red">.</em>
              </span>
            </span>
          </h1>

          <div className="kp-hero-subblock">
            <svg
              className="kp-globe"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2" />
              <ellipse cx="12" cy="12" rx="4" ry="9" stroke="currentColor" strokeWidth="1.2" />
              <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="1.2" />
              <line x1="4.5" y1="7.5" x2="19.5" y2="7.5" stroke="currentColor" strokeWidth="1" />
              <line x1="4.5" y1="16.5" x2="19.5" y2="16.5" stroke="currentColor" strokeWidth="1" />
            </svg>
            <p className="kp-hero-sub">
              Senior Visual Designer &amp; Design Systems Expert building clear,
              scalable products across mobile and web.
            </p>
          </div>
        </div>

        {/* Dotted Showcase Strip — All 13 case studies & projects in 2 opposite-direction rows */}
        <div className="kp-dot-band kp-dot-host kp-hero-cards-band kp-hero-marquee-band">
          <FooterDotCanvas />
          <WorkMarquee items={projects} />
        </div>
      </section>

      {/* ---------- Asymmetric Editorial Intro + Crisp White Metric Cards ---------- */}
      <section className="kp-editorial" aria-label="About and highlights">
        <div className="kp-editorial-grid">
          <div className="kp-editorial-spacer" aria-hidden="true" />
          <div className="kp-editorial-copy">
            <p className="kp-editorial-lead">
              Clear structure, strong visual craft, and scalable systems built
              for teams that move fast.
            </p>
            <p className="kp-editorial-body">{about}</p>
            <div className="kp-editorial-actions">
              <Link href="/work" className="kp-pill-dark">
                <span aria-hidden="true">↗</span> Explore all work
              </Link>
              <Link href="/expertise" className="kp-pill-outline">
                See expertise
              </Link>
            </div>
          </div>
        </div>

        <div className="kp-metric-strip">
          {metrics.map((m) => (
            <div key={m.label} className="kp-metric-card">
              <div className="kp-metric-top">
                <span className="kp-metric-label">{m.label}</span>
                <span className="kp-metric-plus" aria-hidden="true">
                  +
                </span>
              </div>
              <p className="kp-metric-val">{m.value}</p>
              <p className="kp-metric-sub">{m.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Konpo Dot-Matrix Capabilities / Services Section ---------- */}
      <section className="kp-services-sec" id="how" aria-labelledby="how-h">
        <ExpertiseTabs />
        <div className="kp-tally-frame">
          <TallyProof />
        </div>
      </section>
    </>
  );
}
