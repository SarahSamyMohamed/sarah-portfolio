import { about, career } from "@/data/content";
import { MetricStrip, AssetFrame } from "../ui";
import JourneyTimeline from "../journey-timeline";
export const metadata = {
  title: "About Sarah Samy Mohamed",
  description: about,
};
export default function About() {
  return (
    <div className="wrap blockspace">
      <div className="split about-hero">
        <div>
          <h1>Sarah Samy Mohamed</h1>
          <p>{about}</p>
        </div>
        <div className="about-portrait">
          <AssetFrame id="sarah/portrait" />
        </div>
      </div>
      <h2 className="mt-20">Career highlights</h2>
      <MetricStrip full />
      <p>
        Time savings reflect my experience using reusable systems, tokens and AI
        compared with earlier work.
      </p>
      <section className="blockspace career-section">
        <h2>Career</h2>
        <JourneyTimeline items={career} />
      </section>
      <section className="colleagues">
        <h2 className="sr-only">From colleagues</h2>
        <figure className="colleague-quote-figure">
          <blockquote className="colleague-quote">
            The office Wikipedia<span aria-hidden="true">.</span>
          </blockquote>
          <figcaption>From colleagues</figcaption>
        </figure>
        <div className="colleague-quotes-grid">
          <figure className="colleague-subquote">
            <blockquote>
              A loyal and reliable team member<span aria-hidden="true">.</span>
            </blockquote>
            <figcaption>Former manager</figcaption>
          </figure>
          <figure className="colleague-subquote">
            <blockquote>
              A go-to person for Figma, structure and workflow clarity
              <span aria-hidden="true">.</span>
            </blockquote>
            <figcaption>Design lead</figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
