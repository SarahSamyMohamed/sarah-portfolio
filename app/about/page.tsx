import Image from "next/image";
import Link from "next/link";
import { about } from "@/data/content";
import { media } from "@/data/media";
import { CutEdge } from "../proof-marks";
import PathTimeline from "../path-timeline";
import FooterDotCanvas from "../footer-dot-canvas";

export const metadata = {
  title: "About Sarah Samy Mohamed",
  description: about,
};

const stats = [
  ["5+", "years of experience"],
  ["55+", "projects shipped"],
  ["10+", "industries covered"],
  ["10+", "designers mentored"],
  ["50%+", "less development time"],
  ["~80%", "less initial project setup time"],
];

export default function About() {
  const portrait = media["sarah/portrait"];

  return (
    <div className="about-page">
      <section className="wrap about-top">
        <div className="about-copy">
          <p className="p-tag">About</p>
          <h1 className="about-h">
            Sarah Samy
            <br />
            Mohamed<em className="accent-red">.</em>
          </h1>
          <p className="about-lead">{about}</p>
          <div className="vd about-note">
            <span className="life-note">what I focus on</span>
            <p>
              Reusable design systems<i aria-hidden="true">·</i> RTL/LTR
              localization<i aria-hidden="true">·</i> token architecture
              <i aria-hidden="true">·</i> Figma ops &amp; handoff clarity
            </p>
          </div>
          <p className="go about-go">
            <Link href="/expertise">Explore full expertise →</Link>
          </p>
        </div>

        <div className="about-photo">
          {portrait?.status === "available" && (
            <Image
              src={portrait.src}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              priority
              sizes="(max-width:900px) 84vw, 420px"
              className="me-inline"
            />
          )}
        </div>
      </section>

      <section className="band" aria-labelledby="highlights-h">
        <CutEdge fill="#eab855" />
        <div className="band-fill band-mustard kp-dot-host">
          <FooterDotCanvas
            spacing={22}
            baseAlpha={0.13}
            maxExtraAlpha={0.44}
            maxExtraRadius={4.0}
          />
          <div className="wrap about-band-inner">
            <div className="about-band-head">
              <h2 id="highlights-h">
                Career highlights<em className="accent-red">.</em>
              </h2>
              <span className="about-ring-num">
                <span className="big">~80%</span>
                <span className="about-ring-sub">setup time saved</span>
              </span>
            </div>

            <div className="about-stat-grid">
              {stats.map(([num, label]) => (
                <div key={label} className="about-stat">
                  <span className="big">{num}</span>
                  <span className="about-stat-l">{label}</span>
                </div>
              ))}
            </div>

            <p className="about-disclaimer">
              Time savings reflect my experience using reusable systems, tokens
              and AI compared with earlier work.
            </p>
          </div>
        </div>
        <CutEdge fill="#eab855" flip />
      </section>

      <section className="wrap path about-path" aria-labelledby="career-h">
        <h2 id="career-h">Path</h2>
        <p className="path-hint">
          Move across the timeline to inspect dates from 2020 to 2026, or open
          any role for details.
        </p>
        <PathTimeline />
      </section>

      <section
        className="wrap about-quotes"
        aria-label="Feedback from colleagues"
      >
        <figure className="aq-main">
          <blockquote>
            “The <strong>office Wikipedia</strong>
            <em className="accent-red">.</em>”
          </blockquote>
          <figcaption className="hand">from colleagues</figcaption>
        </figure>
        <div className="aq-grid">
          <figure className="aq-card">
            <blockquote>“A loyal and reliable team member.”</blockquote>
            <figcaption>Former manager</figcaption>
          </figure>
          <figure className="aq-card">
            <blockquote>
              “A go-to person for Figma, structure and workflow clarity.”
            </blockquote>
            <figcaption>Design lead</figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
