import Link from "next/link";
import HomeMotion from "./home-motion";
import HeroGreeting from "./hero-greeting";
import RoleRotator from "./role-rotator";
import MetricCounter from "./metric-counter";
import Glyph from "./glyphs";
import CapabilitySwitcher from "./capability-switcher";
import WorkMarquee from "./work-marquee";
import { AssetFrame } from "./ui";
import { projects } from "@/data/projects";
import { about, career } from "@/data/content";

const skills = [
  "Figma",
  "Design systems",
  "RTL / LTR",
  "Breakpoint tokens",
  "Language tokens",
  "Theme tokens",
  "UX & visual audit",
  "User research",
  "Information architecture",
  "AI wireframing",
  "Prototyping",
  "Developer handoff",
  "Design QA",
  "ClickUp",
  "Jira",
];

export default function Home() {
  const rowOne = [...projects.slice(0, 4), ...projects.slice(4, 7)];
  const rowTwo = projects.slice(7);

  return (
    <>
      <HomeMotion />

      <section className="jab-hero" aria-labelledby="hero-h">
        <div className="wrap">
          <div className="intro">
            <p className="intro-who">
              <b>Sarah Samy Mohamed</b>{" "}
              <span className="intro-role">
                Senior UI/UX Designer &amp; Design Systems Expert
              </span>
            </p>
          </div>

          <div className="jab-hero-main">
            <div className="jab-hero-copy">
              <h1 className="jab-disp" id="hero-h">
                <span className="ln">
                  <HeroGreeting /> I’m Sarah
                  <Glyph name="spark" spin className="gl-mustard" />
                </span>
                <span className="ln ln-ind">
                  Clear systems
                  <span className="dot-red">.</span>
                  <Glyph name="burst" spin className="gl-mustard" />
                </span>
                <span className="ln">
                  A real <RoleRotator />
                  <span className="sr-only">
                    designer, builder, mentor, and partner
                  </span>
                  <span className="dot-mustard">.</span>
                  <Glyph name="clover" className="gl-red" />
                </span>
              </h1>

              <p className="jab-say">
                Creating clear, brand-aligned digital experiences{" "}
                <Glyph name="cross" className="gl-mustard" />, scalable design
                systems <Glyph name="orbit" spin className="gl-mustard" />, and
                the foundations that help teams deliver consistently{" "}
                <Glyph name="tri" className="gl-red" />.
              </p>

              <div className="jab-hero-cta">
                <a className="pill pill-mustard pill-lg" href="#work">
                  Explore my works <span aria-hidden="true">↓</span>
                </a>
                <Link className="pill pill-ghost pill-lg" href="/about">
                  About Sarah <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>

            <div className="jab-portrait-card">
              <div className="jab-portrait-inner">
                <AssetFrame id="sarah/portrait" />
              </div>
              <span className="jab-portrait-badge" aria-hidden="true">
                <i className="mm-dot" />
                5+ years · 55+ projects
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="jab-statement" aria-labelledby="statement-h">
        <div className="wrap">
          <div className="statement-band">
            <h2 id="statement-h" className="statement-q">
              I design what slows teams down{" "}
              <Glyph name="burst" spin className="gl-dark" />, build the{" "}
              <mark className="st-hl">systems</mark> that scale it, and craft
              experiences built to{" "}
              <mark className="st-hl st-red">last.</mark>
            </h2>
          </div>
        </div>
      </section>

      <section className="jab-sec" id="about-preview" aria-labelledby="story-h">
        <div className="wrap jab-story-grid">
          <div className="jab-sec-head">
            <span className="sec-kicker">About</span>
            <h2 id="story-h" className="jab-h2">
              Design systems, then polish
            </h2>
          </div>
          <div className="jab-story">
            <p>
              {about} <Glyph name="sqcirc" className="gl-mustard" />
            </p>
            <p>
              From Figma organization and reusable token libraries to localized
              RTL/LTR flows and design QA, I build clear structure that lets
              designers, developers, and testers move faster together.{" "}
              <Glyph name="globe" className="gl-mustard" />
            </p>
            <Link className="pill pill-line" href="/about">
              Read full story <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="jab-sec jab-state" aria-labelledby="state-h">
        <div className="wrap">
          <h2 id="state-h" className="state-disp">
            <span className="ln">
              <MetricCounter value="5+" delay={0} /> years
              <span className="dot-mustard">.</span>{" "}
              <Glyph name="dots" className="gl-mustard" />
            </span>
            <span className="ln">
              <MetricCounter value="55+" delay={120} /> shipped
            </span>
            <span className="ln">
              projects<span className="dot-red">.</span>{" "}
              <Glyph name="spark" spin className="gl-red" />
            </span>
          </h2>

          <p className="state-aside">
            Across <b>10+ industries</b> including fintech, healthcare,
            education, community living, real estate, insurance, AI, and
            automotive — plus <b>10+ designers mentored</b>,{" "}
            <b>50%+ less development time</b>, and{" "}
            <b>~80% less initial project setup time</b> through reusable systems
            and tokens.
          </p>
        </div>
      </section>

      <section className="jab-marks" aria-labelledby="marks-h">
        <div className="wrap">
          <div className="marks-head">
            <p id="marks-h">Teams &amp; studios I’ve worked with</p>
            <span className="pill pill-ghost marks-count">
              <i className="mm-dot" aria-hidden="true" />5 roles · 2020 to 2026
            </span>
          </div>
          <div className="marks-slots">
            {career.map(([company, , dates]) => (
              <div className="marks-slot" key={company}>
                <span className="marks-wm">{company}</span>
                <span className="marks-date">{dates}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="jab-sec" id="capabilities" aria-labelledby="cap-h">
        <div className="wrap">
          <div className="jab-sec-row">
            <div>
              <span className="sec-kicker">Expertise</span>
              <h2 id="cap-h" className="jab-h2">
                What I build
              </h2>
            </div>
            <Link className="pill pill-line" href="/expertise">
              Full expertise <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <CapabilitySwitcher />
        </div>
      </section>

      <section
        className="jab-skills"
        aria-label={"Tools and focus areas: " + skills.join(", ")}
      >
        <div className="skills-row">
          <ul className="skills-track">
            {[...skills, ...skills].map((s, i) => (
              <li
                key={s + "-" + i}
                aria-hidden={i >= skills.length || undefined}
              >
                <Glyph
                  name={i % 3 === 0 ? "spark" : i % 3 === 1 ? "dots" : "cross"}
                  className={i % 4 === 0 ? "gl-red" : "gl-mustard"}
                />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="jab-sec jab-work" id="work" aria-labelledby="work-h">
        <div className="wrap">
          <div className="jab-sec-row">
            <div>
              <span className="sec-kicker">Selected work</span>
              <h2 id="work-h" className="jab-h2">
                My works
              </h2>
            </div>
            <Link className="pill pill-mustard" href="/work">
              All 13 projects <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <WorkMarquee rowOne={rowOne} rowTwo={rowTwo} />
      </section>
    </>
  );
}
